import React from 'react';
import { Box, IconButton, MenuItem, Select, FormControl, InputLabel, Paper, Stack } from '@mui/material';
import { Trash2 } from 'lucide-react';
import { FieldDefinition, FilterRule, Operator } from '../types';
import {
    TextInput,
    NumberInput,
    DateInput,
    SelectInput,
    MultiSelectInput,
    BooleanInput
} from './FilterInputs';

interface FilterRowProps {
    rule: FilterRule;
    fields: FieldDefinition[];
    onUpdate: (id: string, updates: Partial<FilterRule>) => void;
    onRemove: (id: string) => void;
}

const OPERATORS_BY_TYPE: Record<string, { value: Operator; label: string }[]> = {
    text: [
        { value: 'contains', label: 'Contains' },
        { value: 'equals', label: 'Equals' },
        { value: 'startsWith', label: 'Starts with' },
        { value: 'endsWith', label: 'Ends with' },
        { value: 'doesNotContain', label: 'Does not contain' },
    ],
    number: [
        { value: 'equals', label: '=' },
        { value: 'gt', label: '>' },
        { value: 'lt', label: '<' },
        { value: 'gte', label: '>=' },
        { value: 'lte', label: '<=' },
        { value: 'between', label: 'Between' },
    ],
    date: [
        { value: 'between', label: 'Between' },
    ],
    select: [
        { value: 'is', label: 'Is' },
        { value: 'isNot', label: 'Is not' },
    ],
    multiselect: [
        { value: 'in', label: 'In' },
        { value: 'notIn', label: 'Not in' },
    ],
    boolean: [
        { value: 'is', label: 'Is' },
    ]
};

export const FilterRow: React.FC<FilterRowProps> = ({ rule, fields, onUpdate, onRemove }) => {
    const fieldDef = fields.find(f => f.id === rule.fieldId);

    if (!fieldDef) return null;

    const operators = OPERATORS_BY_TYPE[fieldDef.type] || [];

    const handleFieldChange = (fieldId: string) => {
        const newFieldDef = fields.find(f => f.id === fieldId);
        if (!newFieldDef) return;

        const newType = newFieldDef.type;
        const defaultOp = OPERATORS_BY_TYPE[newType][0].value;

        onUpdate(rule.id, {
            fieldId,
            operator: defaultOp,
            value: newType === 'boolean' ? true : ''
        });
    };

    const renderInput = () => {
        switch (fieldDef.type) {
            case 'text':
                return <TextInput value={rule.value} onChange={(val) => onUpdate(rule.id, { value: val })} />;
            case 'number':
                return <NumberInput value={rule.value} operator={rule.operator} onChange={(val) => onUpdate(rule.id, { value: val })} />;
            case 'date':
                return <DateInput value={rule.value} operator={rule.operator} onChange={(val) => onUpdate(rule.id, { value: val })} />;
            case 'select':
                return <SelectInput value={rule.value} options={fieldDef.options || []} onChange={(val) => onUpdate(rule.id, { value: val })} />;
            case 'multiselect':
                return <MultiSelectInput value={rule.value} options={fieldDef.options || []} onChange={(val) => onUpdate(rule.id, { value: val })} />;
            case 'boolean':
                return <BooleanInput value={rule.value} onChange={(val) => onUpdate(rule.id, { value: val })} />;
            default:
                return null;
        }
    };

    return (
        <Paper elevation={0} variant="outlined" sx={{ p: 2, mb: 1, backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
            <Stack direction="row" spacing={2} alignItems="center">
                <Box sx={{ width: '25%' }}>
                    <FormControl fullWidth size="small">
                        <InputLabel>Field</InputLabel>
                        <Select
                            label="Field"
                            value={rule.fieldId}
                            onChange={(e) => handleFieldChange(e.target.value)}
                        >
                            {fields.map(f => (
                                <MenuItem key={f.id} value={f.id}>{f.label}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Box>

                <Box sx={{ width: '25%' }}>
                    <FormControl fullWidth size="small">
                        <InputLabel>Operator</InputLabel>
                        <Select
                            label="Operator"
                            value={rule.operator}
                            onChange={(e) => onUpdate(rule.id, { operator: e.target.value as Operator })}
                        >
                            {operators.map(op => (
                                <MenuItem key={op.value} value={op.value}>{op.label}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Box>

                <Box sx={{ width: '40%' }}>
                    {renderInput()}
                </Box>

                <Box sx={{ width: '10%', display: 'flex', justifyContent: 'flex-end' }}>
                    <IconButton onClick={() => onRemove(rule.id)} color="error" size="small">
                        <Trash2 size={18} />
                    </IconButton>
                </Box>
            </Stack>
        </Paper>
    );
};
