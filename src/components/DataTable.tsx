import React, { useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TablePagination,
    TableSortLabel,
    Chip,
    Box,
    Typography
} from '@mui/material';
import { Employee } from '../types';

interface DataTableProps {
    data: Employee[];
}

type Order = 'asc' | 'desc';

interface HeadCell {
    id: keyof Employee | 'address.city';
    label: string;
    numeric: boolean;
    sortable: boolean;
    render?: (row: Employee) => React.ReactNode;
}

const headCells: HeadCell[] = [
    { id: 'id', label: 'ID', numeric: true, sortable: true },
    { id: 'name', label: 'Name', numeric: false, sortable: true },
    { id: 'department', label: 'Department', numeric: false, sortable: true },
    { id: 'role', label: 'Role', numeric: false, sortable: true },
    {
        id: 'salary',
        label: 'Salary',
        numeric: true,
        sortable: true,
        render: (row) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(row.salary)
    },
    {
        id: 'joinDate',
        label: 'Join Date',
        numeric: false,
        sortable: true,
        render: (row) => new Date(row.joinDate).toLocaleDateString()
    },
    {
        id: 'isActive',
        label: 'Status',
        numeric: false,
        sortable: true,
        render: (row) => (
            <Chip
                label={row.isActive ? 'Active' : 'Inactive'}
                color={row.isActive ? 'success' : 'default'}
                size="small"
            />
        )
    },
    {
        id: 'skills',
        label: 'Skills',
        numeric: false,
        sortable: false,
        render: (row) => (
            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                {row.skills.slice(0, 3).map(skill => (
                    <Chip key={skill} label={skill} size="small" variant="outlined" />
                ))}
                {row.skills.length > 3 && <Chip label={`+${row.skills.length - 3}`} size="small" variant="outlined" />}
            </Box>
        )
    },
    {
        id: 'address.city',
        label: 'Location',
        numeric: false,
        sortable: true,
        render: (row) => `${row.address.city}, ${row.address.country}`
    }
];

function descendingComparator(a: any, b: any, orderBy: string) {
    let aValue: any;
    let bValue: any;

    if (orderBy === 'address.city') {
        aValue = a.address.city;
        bValue = b.address.city;
    } else {
        aValue = a[orderBy];
        bValue = b[orderBy];
    }

    if (bValue < aValue) {
        return -1;
    }
    if (bValue > aValue) {
        return 1;
    }
    return 0;
}

function getComparator<Key extends keyof any>(
    order: Order,
    orderBy: Key,
): (a: any, b: any) => number {
    return order === 'desc'
        ? (a, b) => descendingComparator(a, b, orderBy as string)
        : (a, b) => -descendingComparator(a, b, orderBy as string);
}

export const DataTable: React.FC<DataTableProps> = ({ data }) => {
    const [order, setOrder] = useState<Order>('asc');
    const [orderBy, setOrderBy] = useState<string>('id');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const handleRequestSort = (property: string) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handleChangePage = (_event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    // Sort and paginate
    const visibleRows = React.useMemo(() => {
        return [...data]
            .sort(getComparator(order, orderBy))
            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
    }, [data, order, orderBy, page, rowsPerPage]);

    return (
        <Paper sx={{ width: '100%', mb: 2 }}>
            <Box sx={{ p: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                    Showing {data.length} records
                </Typography>
            </Box>
            <TableContainer>
                <Table sx={{ minWidth: 750 }} size="medium">
                    <TableHead>
                        <TableRow>
                            {headCells.map((headCell) => (
                                <TableCell
                                    key={headCell.id}
                                    sortDirection={orderBy === headCell.id ? order : false}
                                >
                                    {headCell.sortable ? (
                                        <TableSortLabel
                                            active={orderBy === headCell.id}
                                            direction={orderBy === headCell.id ? order : 'asc'}
                                            onClick={() => handleRequestSort(headCell.id)}
                                        >
                                            {headCell.label}
                                        </TableSortLabel>
                                    ) : (
                                        headCell.label
                                    )}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {visibleRows.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={headCells.length} align="center" sx={{ py: 4 }}>
                                    <Typography variant="body1">No results found</Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            visibleRows.map((row) => (
                                <TableRow
                                    hover
                                    key={row.id}
                                >
                                    {headCells.map((cell) => (
                                        <TableCell key={`${row.id}-${cell.id}`}>
                                            {cell.render ? cell.render(row) : (row as any)[cell.id]}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={data.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </Paper>
    );
};
