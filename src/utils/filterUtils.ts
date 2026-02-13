import { Employee, FilterRule, Operator } from '../types';
import { isWithinInterval, parseISO, startOfDay, endOfDay } from 'date-fns';

export const getValueByPath = (obj: any, path: string): any => {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
};

const checkTextCondition = (value: string, operator: Operator, filterValue: string): boolean => {
    const normalize = (val: string) => val?.toString().toLowerCase() || '';
    const val = normalize(value);
    const filterVal = normalize(filterValue);

    switch (operator) {
        case 'equals': return val === filterVal;
        case 'contains': return val.includes(filterVal);
        case 'startsWith': return val.startsWith(filterVal);
        case 'endsWith': return val.endsWith(filterVal);
        case 'doesNotContain': return !val.includes(filterVal);
        case 'is': return val === filterVal; // For single select treated as text
        case 'isNot': return val !== filterVal;
        default: return true;
    }
};

const checkNumberCondition = (value: number, operator: Operator, filterValue: number | [number, number]): boolean => {
    if (value === undefined || value === null) return false;

    if (operator === 'between' && Array.isArray(filterValue)) {
        const [min, max] = filterValue;
        return value >= min && value <= max;
    }

    const numFilterVal = filterValue as number;

    switch (operator) {
        case 'equals': return value === numFilterVal;
        case 'gt': return value > numFilterVal;
        case 'lt': return value < numFilterVal;
        case 'gte': return value >= numFilterVal;
        case 'lte': return value <= numFilterVal;
        default: return true;
    }
};

const checkDateCondition = (value: string, operator: Operator, filterValue: [Date, Date] | Date | string[] | any): boolean => {
    if (!value) return false;
    const dateVal = parseISO(value);

    if (operator === 'between' && Array.isArray(filterValue)) {
        // Ensure we have Date objects
        const start = filterValue[0] instanceof Date ? filterValue[0] : new Date(filterValue[0]);
        const end = filterValue[1] instanceof Date ? filterValue[1] : new Date(filterValue[1]);

        // Ensure inclusive comparison by setting start to 00:00 and end to 23:59
        return isWithinInterval(dateVal, { start: startOfDay(start), end: endOfDay(end) });
    }

    return true;
};

const checkArrayCondition = (value: string[], operator: Operator, filterValue: string[]): boolean => {
    if (!Array.isArray(value)) return false;

    // For "In": pass if ANY of the selected values match ANY of the item's values?
    // Usually "In" for multiselect means "Value is one of these". 
    // But if the FIELD is an array (Skills), "In" might mean "Has any of these skills".
    // Requirements: "Multi-Select Fields: Operators: In, Not In. Input: Multi-select dropdown".
    // Requirements also said: "Array filtering for multi-select fields (IN/NOT IN operations)"
    // And "Array fields: Contains any, contains all, does not contain" in 'Data Filtering Requirements' section.

    // Let's implement intersection logic.
    const intersection = value.filter(v => filterValue.includes(v));

    switch (operator) {
        case 'in': return intersection.length > 0; // Contains Any
        case 'notIn': return intersection.length === 0; // Does not contain any
        default: return true;
    }
};

const checkBooleanCondition = (value: boolean, operator: Operator, filterValue: boolean): boolean => {
    if (operator === 'is') return value === filterValue;
    return true;
};

export const applyFilters = (data: Employee[], filters: FilterRule[]): Employee[] => {
    if (!filters.length) return data;

    return data.filter(item => {
        // AND logic between different fields (or even same field, usually AND)
        // Requirements: "Multiple filter logic: AND between different fields, OR within same field"

        const filtersByField = filters.reduce((acc, filter) => {
            if (!acc[filter.fieldId]) acc[filter.fieldId] = [];
            acc[filter.fieldId].push(filter);
            return acc;
        }, {} as Record<string, FilterRule[]>);

        return Object.keys(filtersByField).every(fieldId => {
            const fieldFilters = filtersByField[fieldId];
            // Rules for the same field are ORed
            return fieldFilters.some(filter => {
                const value = getValueByPath(item, filter.fieldId);

                if (typeof value === 'string') {
                    // Heuristic: check if operator is date-specific
                    if (filter.operator === 'between') {
                        return checkDateCondition(value, filter.operator, filter.value);
                    }
                    return checkTextCondition(value, filter.operator, filter.value);
                }
                if (typeof value === 'number') {
                    return checkNumberCondition(value, filter.operator, filter.value);
                }
                if (typeof value === 'boolean') {
                    return checkBooleanCondition(value, filter.operator, filter.value);
                }
                if (Array.isArray(value)) {
                    return checkArrayCondition(value, filter.operator, filter.value);
                }
                return true;
            });
        });
    });
};
