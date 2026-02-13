import React from 'react';
import {
    TextField,
    Select,
    MenuItem,
    FormControl,
    Checkbox,
    ListItemText,
    Switch,
    FormControlLabel,
    Stack,
    OutlinedInput
} from '@mui/material';
import { Operator } from '../types';

// --- Text Input ---
interface TextInputProps {
    value: string;
    onChange: (value: string) => void;
}
export const TextInput: React.FC<TextInputProps> = ({ value, onChange }) => (
    <TextField
        size="small"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Value..."
        fullWidth
    />
);

// --- Number Input ---
interface NumberInputProps {
    value: number | [number, number];
    operator: Operator;
    onChange: (value: number | [number, number]) => void;
}
export const NumberInput: React.FC<NumberInputProps> = ({ value, operator, onChange }) => {
    if (operator === 'between') {
        const [min, max] = Array.isArray(value) ? value : [0, 0];
        return (
            <Stack direction="row" spacing={1}>
                <TextField
                    size="small"
                    type="number"
                    label="Min"
                    value={min}
                    onChange={(e) => onChange([parseFloat(e.target.value) || 0, max])}
                />
                <TextField
                    size="small"
                    type="number"
                    label="Max"
                    value={max}
                    onChange={(e) => onChange([min, parseFloat(e.target.value) || 0])}
                />
            </Stack>
        );
    }
    return (
        <TextField
            size="small"
            type="number"
            value={value ?? ''}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            fullWidth
        />
    );
};

// --- Date Input ---
interface DateInputProps {
    value: string | [string, string] | [Date, Date];
    operator: Operator;
    onChange: (value: any) => void;
}
export const DateInput: React.FC<DateInputProps> = ({ value, operator, onChange }) => {
    const formatDate = (d: Date | string) => {
        if (d instanceof Date) return d.toISOString().split('T')[0];
        return d || '';
    };

    if (operator === 'between') {
        const valArray = Array.isArray(value) ? value : [new Date(), new Date()];
        const [start, end] = valArray.map(v => typeof v === 'string' ? v : formatDate(v));

        return (
            <Stack direction="row" spacing={1}>
                <TextField
                    size="small"
                    type="date"
                    label="Start"
                    InputLabelProps={{ shrink: true }}
                    value={start}
                    onChange={(e) => {
                        const newStart = e.target.value ? new Date(e.target.value) : new Date();
                        const currentEnd = end ? new Date(end) : new Date();
                        onChange([newStart, currentEnd]);
                    }}
                />
                <TextField
                    size="small"
                    type="date"
                    label="End"
                    InputLabelProps={{ shrink: true }}
                    value={end}
                    onChange={(e) => {
                        const currentStart = start ? new Date(start) : new Date();
                        const newEnd = e.target.value ? new Date(e.target.value) : new Date();
                        onChange([currentStart, newEnd]);
                    }}
                />
            </Stack>
        );
    }

    return (
        <TextField
            size="small"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={formatDate(value as any)}
            onChange={(e) => onChange(e.target.value ? new Date(e.target.value) : null)}
        />
    );
};

// --- Select Input ---
interface SelectInputProps {
    value: string;
    options: { value: string | number; label: string }[];
    onChange: (value: string) => void;
}
export const SelectInput: React.FC<SelectInputProps> = ({ value, options, onChange }) => (
    <FormControl size="small" fullWidth>
        <Select value={value || ''} onChange={(e) => onChange(e.target.value)}>
            {options.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                </MenuItem>
            ))}
        </Select>
    </FormControl>
);

// --- Multi Select Input ---
interface MultiSelectInputProps {
    value: string[];
    options: { value: string | number; label: string }[];
    onChange: (value: string[]) => void;
}
export const MultiSelectInput: React.FC<MultiSelectInputProps> = ({ value, options, onChange }) => {
    const selected = Array.isArray(value) ? value : [];

    const handleChange = (event: any) => {
        const {
            target: { value },
        } = event;
        onChange(typeof value === 'string' ? value.split(',') : value);
    };

    return (
        <FormControl size="small" fullWidth>
            <Select
                multiple
                value={selected}
                onChange={handleChange}
                input={<OutlinedInput label="Tag" />}
                renderValue={(selected) => selected.join(', ')}
            >
                {options.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                        <Checkbox checked={selected.indexOf(String(opt.value)) > -1} />
                        <ListItemText primary={opt.label} />
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
};

// --- Boolean Input ---
interface BooleanInputProps {
    value: boolean;
    onChange: (value: boolean) => void;
}
export const BooleanInput: React.FC<BooleanInputProps> = ({ value, onChange }) => (
    <FormControlLabel
        control={<Switch checked={!!value} onChange={(e) => onChange(e.target.checked)} />}
        label={value ? "True" : "False"}
    />
);
