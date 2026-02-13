import React from 'react';
import { Box, Button, Typography, Paper, Stack } from '@mui/material';
import { Plus, X } from 'lucide-react';
import { FilterRow } from './FilterRow';
import { FieldDefinition, FilterRule } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface FilterBuilderProps {
    fields: FieldDefinition[];
    filters: FilterRule[];
    onAdd: (rule: FilterRule) => void;
    onUpdate: (id: string, updates: Partial<FilterRule>) => void;
    onRemove: (id: string) => void;
    onClear: () => void;
}

export const FilterBuilder: React.FC<FilterBuilderProps> = ({
    fields,
    filters,
    onAdd,
    onUpdate,
    onRemove,
    onClear
}) => {

    const handleAddFilter = () => {
        if (!fields.length) return;
        const defaultField = fields[0];

        // Determine default operator for the type
        let defaultOp: any = 'contains';
        if (defaultField.type === 'number') defaultOp = 'equals';
        if (defaultField.type === 'date') defaultOp = 'between';
        if (defaultField.type === 'boolean') defaultOp = 'is';
        if (defaultField.type === 'select') defaultOp = 'is';
        if (defaultField.type === 'multiselect') defaultOp = 'in';

        onAdd({
            id: uuidv4(),
            fieldId: defaultField.id,
            operator: defaultOp,
            value: defaultField.type === 'boolean' ? true : ''
        });
    };

    return (
        <Paper sx={{ p: 3, mb: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Filters</Typography>
                {filters.length > 0 && (
                    <Button
                        startIcon={<X size={16} />}
                        color="inherit"
                        onClick={onClear}
                        size="small"
                    >
                        Clear all
                    </Button>
                )}
            </Stack>

            {filters.length === 0 ? (
                <Typography color="text.secondary" variant="body2" sx={{ mb: 2, fontStyle: 'italic' }}>
                    No filters applied. Add a filter to narrow down results.
                </Typography>
            ) : (
                <Box sx={{ mb: 2 }}>
                    {filters.map((rule) => (
                        <FilterRow
                            key={rule.id}
                            rule={rule}
                            fields={fields}
                            onUpdate={onUpdate}
                            onRemove={onRemove}
                        />
                    ))}
                </Box>
            )}

            <Button
                variant="outlined"
                startIcon={<Plus size={18} />}
                onClick={handleAddFilter}
            >
                Add Filter
            </Button>
        </Paper>
    );
};
