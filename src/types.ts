export type FilterType = 'text' | 'number' | 'date' | 'boolean' | 'select' | 'multiselect';

export type Operator =
    | 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'doesNotContain'
    | 'gt' | 'lt' | 'gte' | 'lte' | 'between'
    | 'is' | 'isNot' | 'in' | 'notIn';

export interface FilterOption {
    value: string | number;
    label: string;
}

export interface FieldDefinition {
    id: string; // path to field (e.g., 'address.city')
    label: string;
    type: FilterType;
    options?: FilterOption[]; // For select/multiselect
}

export interface FilterRule {
    id: string;
    fieldId: string;
    operator: Operator;
    value: any; // string, number, [date, date], string[], etc.
}

export interface Address {
    city: string;
    state: string;
    country: string;
}

export interface Employee {
    id: number;
    name: string;
    email: string;
    department: string;
    role: string;
    salary: number;
    joinDate: string; // ISO Date string
    isActive: boolean;
    skills: string[];
    address: Address;
    projects: number;
    lastReview: string;
    performanceRating: number;
}
