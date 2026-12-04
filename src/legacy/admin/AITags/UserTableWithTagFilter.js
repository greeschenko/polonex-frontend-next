import React, { useState, useEffect } from 'react';
import {
    Chip,
    Box,
    CircularProgress,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
    MenuItem,
    Select,
    FormControl,
    InputLabel
} from '@material-ui/core';
import Autocomplete from '@material-ui/lab/Autocomplete';
import Pagination from '@material-ui/lab/Pagination';
import Btn from "../../components/Btn.js";

const UserTableWithTagFilter = () => {
    const [users, setUsers] = useState([]);
    const [allTags, setAllTags] = useState([]);
    const [selectedTags, setSelectedTags] = useState([]);
    const [operator, setOperator] = useState('OR');
    const [examples, setExamples] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [totalCount, setTotalCount] = useState(0);

    // Завантаження всіх тегів
    useEffect(() => {
        const fetchTags = async () => {
            try {
                const res = await fetch('/api/cdb3/tags/all');
                const data = await res.json();
                setAllTags(data.data || []);
            } catch (err) {
                console.error(err);
                setError('Не вдалося завантажити теги');
            }
        };
        fetchTags();
    }, []);

    // Окремий пошук
    const fetchUsers = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                limit: limit.toString(),
                offset: ((page - 1) * limit).toString()
            });

            params.set('all', selectedTags.join(','));
            params.set('operator', operator);

            const res = await fetch(`/api/cdb3/aitags/all?${params.toString()}`);
            const data = await res.json();

            if (data.errors) throw new Error('Помилка у відповіді');

            setUsers(data.data || []);
            setTotalCount(data.count || 0);
        } catch (err) {
            console.error(err);
            setError('Не вдалося завантажити користувачів');
        } finally {
            setLoading(false);
        }
    };

    const handleChipClick = (tag) => {
        let newTags;

        if (selectedTags.includes(tag)) {
            newTags = selectedTags.filter(t => t !== tag);
        } else {
            newTags = [...selectedTags, tag];
        }

        setSelectedTags(newTags);
        setPage(1);

        // дати React оновитись
        setTimeout(() => {
            fetchUsers();
        }, 0);
    };

    const pageCount = Math.ceil(totalCount / limit);

    const handleTagChange = (event, newValue) => {
        setSelectedTags(newValue);
        setPage(1);
    };

    const handleOperatorChange = (event) => {
        setOperator(event.target.value);
        setPage(1);
    };

    const handleLimitChange = (event) => {
        setLimit(parseInt(event.target.value, 10));
        setPage(1);
    };

    const handlePageChange = (event, value) => {
        setPage(value);
        fetchUsers();
    };

    // При зміні ID аукціону – запит на procedure
    const handleExamplesChange = async (event) => {
        const value = event.target.value;
        setExamples(value);

        if (value.trim() !== '') {
            try {
                const res = await fetch(`/api/cdb3/aitags/procedure?examples=${value.trim()}`);
                const data = await res.json();

                if (Array.isArray(data.data)) {
                    setSelectedTags(data.data);
                }
            } catch (err) {
                console.error(err);
                setError('Не вдалося завантажити теги для прикладу');
            }
        } else {
            setSelectedTags([]);
        }
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" mt={4}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Box display="flex" justifyContent="center" mt={4}>
                <Typography color="error">{error}</Typography>
            </Box>
        );
    }

    return (
        <Box p={2}>
            <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Autocomplete
                    options={allTags}
                    value={selectedTags}
                    onChange={handleTagChange}
                    renderInput={(params) => (
                        <TextField {...params} variant="outlined" label="Фільтрувати за тегом" />
                    )}
                    style={{ width: '40%' }}
                    multiple
                    disableCloseOnSelect
                />

                <FormControl variant="outlined" style={{ width: 120, marginRight: 16 }}>
                    <InputLabel id="operator-label">Оператор</InputLabel>
                    <Select
                        labelId="operator-label"
                        value={operator}
                        onChange={handleOperatorChange}
                        label="Оператор"
                    >
                        <MenuItem value="AND">AND</MenuItem>
                        <MenuItem value="OR">OR</MenuItem>
                    </Select>
                </FormControl>

                <FormControl variant="outlined" style={{ width: 120, marginRight: 16 }}>
                    <InputLabel id="limit-label">Кількість</InputLabel>
                    <Select
                        labelId="limit-label"
                        value={limit}
                        onChange={handleLimitChange}
                        label="Кількість"
                    >
                        {[10, 25, 50].map((val) => (
                            <MenuItem key={val} value={val}>
                                {val}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <TextField
                    variant="outlined"
                    label="ID аукціону"
                    value={examples}
                    onChange={handleExamplesChange}
                    style={{ width: '25%' }}
                />

                <Btn
                    id="searchbtn"
                    size="small"
                    variant="contained"
                    color="primary"
                    onClick={fetchUsers}
                    style={{ marginLeft: 16 }}
                >
                    ПОШУК
                </Btn>
            </Box>

            <Btn
                id="exportsearchresultsbtn"
                size="small"
                variant="outlined"
                color="default"
                onClick={() => {
                    const params = new URLSearchParams({
                        limit: limit.toString(),
                        offset: ((page - 1) * limit).toString()
                    });

                    params.set('all', selectedTags.join(','));
                    params.set('operator', operator);

                    var url = `/api/cdb3/aitags/all?${params.toString()}` + "&export=1";
                    window.open(url);
                }}
            >
                Експорт результатів пошуку
            </Btn>

            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>№</TableCell>
                        <TableCell>ID</TableCell>
                        <TableCell>Найменування</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Телефон</TableCell>
                        <TableCell>Теги</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {users.map((user, index) => (
                        <TableRow key={user.ID}>
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{user.uid}</TableCell>
                            <TableCell>{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.phone}</TableCell>
                            <TableCell>
                                {user.tags.split(',').map((tag) => {
                                    const trimmedTag = tag.trim();
                                    const isSelected = selectedTags.includes(trimmedTag);

                                    return (
                                        <Chip
                                            key={trimmedTag}
                                            label={trimmedTag}
                                            onClick={() => handleChipClick(trimmedTag)}
                                            style={{
                                                margin: 2,
                                                backgroundColor: isSelected ? '#4caf50' : undefined,
                                                color: isSelected ? 'white' : undefined,
                                                cursor: 'pointer'
                                            }}
                                        />
                                    );
                                })}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            <Box mt={2} display="flex" justifyContent="center">
                <Pagination
                    count={pageCount}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                />
            </Box>
        </Box>
    );
};

export default UserTableWithTagFilter;
