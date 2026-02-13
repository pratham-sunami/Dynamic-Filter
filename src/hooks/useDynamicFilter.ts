import { useState, useMemo } from 'react';
import { Employee, FilterRule } from '../types';
import { applyFilters } from '../utils/filterUtils';

export const useDynamicFilter = (data: Employee[]) => {
    const [filters, setFilters] = useState<FilterRule[]>([]);

    const filteredData = useMemo(() => {
        return applyFilters(data, filters);
    }, [data, filters]);

    const addFilter = (rule: FilterRule) => {
        setFilters(prev => [...prev, rule]);
    };

    const updateFilter = (id: string, updates: Partial<FilterRule>) => {
        setFilters(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
    };

    const removeFilter = (id: string) => {
        setFilters(prev => prev.filter(f => f.id !== id));
    };

    const clearFilters = () => {
        setFilters([]);
    };

    return {
        filters,
        filteredData,
        addFilter,
        updateFilter,
        removeFilter,
        clearFilters
    };
};
