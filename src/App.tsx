import {
    Container,
    CssBaseline,
    ThemeProvider,
    createTheme,
    Box,
    Typography,
    AppBar,
    Toolbar,
    Paper,
    Stack
} from '@mui/material';
import { FilterBuilder } from './components/FilterBuilder';
import { DataTable } from './components/DataTable';
import { useDynamicFilter } from './hooks/useDynamicFilter';
import { MOCK_DATA } from './data/mockData';
import { FieldDefinition } from './types';
import { Filter } from 'lucide-react';

const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#90caf9',
        },
        secondary: {
            main: '#f48fb1',
        },
        background: {
            default: '#121212',
            paper: '#1e1e1e',
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                }
            }
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                }
            }
        }
    }
});

const FIELD_DEFINITIONS: FieldDefinition[] = [
    { id: 'name', label: 'Name', type: 'text' },
    { id: 'role', label: 'Role', type: 'text' },
    {
        id: 'department', label: 'Department', type: 'select', options: [
            { value: 'Engineering', label: 'Engineering' },
            { value: 'Product', label: 'Product' },
            { value: 'Sales', label: 'Sales' },
            { value: 'Marketing', label: 'Marketing' },
            { value: 'HR', label: 'HR' },
            { value: 'Finance', label: 'Finance' },
            { value: 'Legal', label: 'Legal' },
        ]
    },
    {
        id: 'skills', label: 'Skills', type: 'multiselect', options: [
            { value: 'React', label: 'React' },
            { value: 'TypeScript', label: 'TypeScript' },
            { value: 'Node.js', label: 'Node.js' },
            { value: 'Python', label: 'Python' },
            { value: 'AWS', label: 'AWS' },
            { value: 'Docker', label: 'Docker' },
            { value: 'GraphQL', label: 'GraphQL' },
        ]
    },
    { id: 'salary', label: 'Salary', type: 'number' },
    { id: 'joinDate', label: 'Join Date', type: 'date' },
    { id: 'isActive', label: 'Is Active', type: 'boolean' },
    { id: 'address.city', label: 'City', type: 'text' },
    { id: 'projects', label: 'Projects Count', type: 'number' },
    { id: 'performanceRating', label: 'Performance', type: 'number' },
];

function App() {
    const {
        filters,
        filteredData,
        addFilter,
        updateFilter,
        removeFilter,
        clearFilters
    } = useDynamicFilter(MOCK_DATA);

    return (
        <ThemeProvider theme={darkTheme}>
            <CssBaseline />

            <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <Toolbar>
                    <Filter size={24} style={{ marginRight: 12 }} />
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
                        Dynamic Filter System
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="xl" sx={{ mt: 4, pb: 4 }}>
                <Stack spacing={3}>
                    <Box>
                        <FilterBuilder
                            fields={FIELD_DEFINITIONS}
                            filters={filters}
                            onAdd={addFilter}
                            onUpdate={updateFilter}
                            onRemove={removeFilter}
                            onClear={clearFilters}
                        />
                    </Box>

                    <Box>
                        <Paper sx={{ p: 0, overflow: 'hidden' }}>
                            <Box sx={{ p: 2, borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between' }}>
                                <Typography variant="h6">Employee Directory</Typography>
                                <Box>
                                    <Typography variant="body2" color="text.secondary" component="span" sx={{ mr: 2 }}>
                                        Total: {MOCK_DATA.length}
                                    </Typography>
                                    <Typography variant="body2" color="primary" component="span" fontWeight="bold">
                                        Filtered: {filteredData.length}
                                    </Typography>
                                </Box>
                            </Box>
                            <DataTable data={filteredData} />
                        </Paper>
                    </Box>
                </Stack>
            </Container>
        </ThemeProvider>
    );
}

export default App;
