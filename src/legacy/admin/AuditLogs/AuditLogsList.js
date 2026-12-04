import React, { useState, useEffect } from 'react';
import {
    Box, Chip, CircularProgress, Table, TableBody, TableCell, TableHead,
    TableRow, TextField, Typography, MenuItem, Select, FormControl, InputLabel
} from '@material-ui/core';
import Pagination from '@material-ui/lab/Pagination';
import Btn from "../../components/Btn.js";
import AuditLogsTrace from './AuditLogsTrace';

const AuditLogsList = ({ config }) => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [type, setType] = useState('backend');
    const [method, setMethod] = useState('');
    const [requestId, setRequestId] = useState('');
    const [userId, setUserId] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [statusCode, setStatusCode] = useState('');
    const [uri, setUri] = useState('');
    const [ip, setIp] = useState('');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [limit, setLimit] = useState(10);
    const [page, setPage] = useState(1);
    const [totalCount, setTotalCount] = useState(0);

    const [traceRequestId, setTraceRequestId] = useState(null);

    const fetchLogs = async (overridePage, overrideLimit) => {
        const p = overridePage || page;
        const l = overrideLimit || limit;
        setLoading(true);
        setError('');
        try {
            const params = new URLSearchParams({
                limit: l.toString(),
                offset: ((p - 1) * l).toString(),
                type: type,
            });
            if (method) params.set('method', method);
            if (requestId.trim()) params.set('request_id', requestId.trim());
            if (userId.trim()) params.set('user_id', userId.trim());
            if (userEmail.trim()) params.set('user_email', userEmail.trim());
            if (statusCode) params.set('status_code', statusCode);
            if (uri.trim()) params.set('uri', uri.trim());
            if (ip.trim()) params.set('ip', ip.trim());
            if (dateFrom) params.set('date_from', dateFrom);
            if (dateTo) params.set('date_to', dateTo);

            const res = await fetch(`/api/cdb3/auditlogs/all?${params.toString()}`, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            });
            const data = await res.json();
            if (data.errors) throw new Error('Помилка у відповіді');
            setLogs(data.data || []);
            setTotalCount(data.count || 0);
        } catch (err) {
            console.error(err);
            setError('Не вдалося завантажити логи');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLogs();
    }, []);

    const handleSearch = () => {
        setPage(1);
        fetchLogs(1);
    };

    const handleKeyDown = (e) => {
        if (e.keyCode === 13) {
            handleSearch();
        }
    };

    const handleExport = async () => {
        const params = new URLSearchParams({
            type: type,
        });
        if (method) params.set('method', method);
        if (requestId.trim()) params.set('request_id', requestId.trim());
        if (userId.trim()) params.set('user_id', userId.trim());
        if (userEmail.trim()) params.set('user_email', userEmail.trim());
        if (statusCode) params.set('status_code', statusCode);
        if (uri.trim()) params.set('uri', uri.trim());
        if (ip.trim()) params.set('ip', ip.trim());
        if (dateFrom) params.set('date_from', dateFrom);
        if (dateTo) params.set('date_to', dateTo);
        params.set('export', '1');

        const res = await fetch(`/api/cdb3/auditlogs/all?${params.toString()}`, {
            headers: {
                Authorization: "Bearer " + config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        });
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'audit-logs-export.xlsx';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const pageCount = Math.ceil(totalCount / limit);

    const handlePageChange = (event, value) => {
        setPage(value);
        fetchLogs(value);
    };

    const handleLimitChange = (event) => {
        const newLimit = parseInt(event.target.value, 10);
        setLimit(newLimit);
        setPage(1);
        fetchLogs(1, newLimit);
    };

    return (
        <Box p={2}>
            <Typography variant="h5" gutterBottom>Журнали аудиту</Typography>

            <Box display="flex" alignItems="center" flexWrap="wrap" mb={2} gridGap={12}>
                <FormControl variant="outlined" style={{ width: 140 }}>
                    <InputLabel id="type-label">Тип</InputLabel>
                    <Select
                        labelId="type-label"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        label="Тип"
                    >
                        <MenuItem value="all">Всі</MenuItem>
                        <MenuItem value="backend">Backend</MenuItem>
                        <MenuItem value="external">External</MenuItem>
                    </Select>
                </FormControl>

                <FormControl variant="outlined" style={{ width: 120 }}>
                    <InputLabel id="method-label">Метод</InputLabel>
                    <Select
                        labelId="method-label"
                        value={method}
                        onChange={(e) => setMethod(e.target.value)}
                        label="Метод"
                    >
                        <MenuItem value="">Всі</MenuItem>
                        <MenuItem value="GET">GET</MenuItem>
                        <MenuItem value="POST">POST</MenuItem>
                        <MenuItem value="PUT">PUT</MenuItem>
                        <MenuItem value="PATCH">PATCH</MenuItem>
                        <MenuItem value="DELETE">DELETE</MenuItem>
                        <MenuItem value="HEAD">HEAD</MenuItem>
                        <MenuItem value="OPTIONS">OPTIONS</MenuItem>
                    </Select>
                </FormControl>

                <FormControl variant="outlined" style={{ width: 140 }}>
                    <InputLabel id="status-label">Код статусу</InputLabel>
                    <Select
                        labelId="status-label"
                        value={statusCode}
                        onChange={(e) => setStatusCode(e.target.value)}
                        label="Код статусу"
                    >
                        <MenuItem value="">Всі</MenuItem>
                        <MenuItem value="200">200</MenuItem>
                        <MenuItem value="201">201</MenuItem>
                        <MenuItem value="204">204</MenuItem>
                        <MenuItem value="301">301</MenuItem>
                        <MenuItem value="302">302</MenuItem>
                        <MenuItem value="304">304</MenuItem>
                        <MenuItem value="400">400</MenuItem>
                        <MenuItem value="401">401</MenuItem>
                        <MenuItem value="403">403</MenuItem>
                        <MenuItem value="404">404</MenuItem>
                        <MenuItem value="405">405</MenuItem>
                        <MenuItem value="409">409</MenuItem>
                        <MenuItem value="422">422</MenuItem>
                        <MenuItem value="429">429</MenuItem>
                        <MenuItem value="500">500</MenuItem>
                        <MenuItem value="502">502</MenuItem>
                        <MenuItem value="503">503</MenuItem>
                    </Select>
                </FormControl>

                <TextField
                    variant="outlined"
                    label="ID запиту"
                    value={requestId}
                    onChange={(e) => setRequestId(e.target.value)}
                    onKeyDown={handleKeyDown}
                    style={{ width: 240 }}
                />

                <TextField
                    variant="outlined"
                    label="ID користувача"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    onKeyDown={handleKeyDown}
                    style={{ width: 140 }}
                />

                <TextField
                    variant="outlined"
                    label="Email користувача"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    onKeyDown={handleKeyDown}
                    style={{ width: 200 }}
                />

                <TextField
                    variant="outlined"
                    label="URI"
                    value={uri}
                    onChange={(e) => setUri(e.target.value)}
                    onKeyDown={handleKeyDown}
                    style={{ width: 240 }}
                />

                <TextField
                    variant="outlined"
                    label="IP"
                    value={ip}
                    onChange={(e) => setIp(e.target.value)}
                    onKeyDown={handleKeyDown}
                    style={{ width: 160 }}
                />

                <TextField
                    variant="outlined"
                    label="Дата від"
                    type="datetime-local"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    style={{ width: 220 }}
                />

                <TextField
                    variant="outlined"
                    label="Дата до"
                    type="datetime-local"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    style={{ width: 220 }}
                />

                <FormControl variant="outlined" style={{ width: 120 }}>
                    <InputLabel id="limit-label">Кількість</InputLabel>
                    <Select
                        labelId="limit-label"
                        value={limit}
                        onChange={handleLimitChange}
                        label="Кількість"
                    >
                        {[10, 25, 50, 100].map((val) => (
                            <MenuItem key={val} value={val}>{val}</MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Btn
                    size="small"
                    variant="contained"
                    color="primary"
                    onClick={handleSearch}
                >
                    ПОШУК
                </Btn>
                <Btn
                    size="small"
                    variant="contained"
                    color="default"
                    onClick={handleExport}
                >
                    Експорт
                </Btn>
            </Box>

            {loading && (
                <Box display="flex" justifyContent="center" mt={4}>
                    <CircularProgress />
                </Box>
            )}

            {error && (
                <Box display="flex" justifyContent="center" mt={4}>
                    <Typography color="error">{error}</Typography>
                </Box>
            )}

            {!loading && !error && (
                <>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>#</TableCell>
                                <TableCell>Тип</TableCell>
                                <TableCell>ID запиту</TableCell>
                                <TableCell>Створено</TableCell>
                                <TableCell>Метод</TableCell>
                                <TableCell>URI</TableCell>
                                <TableCell>IP</TableCell>
                                <TableCell>Код статусу</TableCell>
                                <TableCell>Користувач</TableCell>
                                <TableCell>Тривалість</TableCell>
                                <TableCell>Помилка</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {logs.map((log, index) => (
                                <TableRow key={`${log.type}-${log.request_id}-${index}`}>
                                    <TableCell>{(page - 1) * limit + index + 1}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={log.type}
                                            size="small"
                                            style={{
                                                backgroundColor: log.type === 'backend' ? '#e3f2fd' : '#fce4ec',
                                                fontWeight: 600,
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <span
                                            onClick={() => setTraceRequestId(log.request_id)}
                                            style={{ cursor: 'pointer', color: '#666fef', textDecoration: 'underline' }}
                                        >
                                            {log.request_id}
                                        </span>
                                    </TableCell>
                                    <TableCell>{log.created_at}</TableCell>
                                    <TableCell>{log.method}</TableCell>
                                    <TableCell style={{ maxWidth: 300, wordBreak: 'break-all' }}>{log.uri}</TableCell>
                                    <TableCell>{log.ip || '—'}</TableCell>
                                    <TableCell>{log.status_code}</TableCell>
                                    <TableCell>
                                        {log.user_id ? `${log.user_id}${log.user_email ? ` (${log.user_email})` : ''}` : '—'}
                                    </TableCell>
                                    <TableCell>{log.duration_ms != null ? `${log.duration_ms}ms` : '—'}</TableCell>
                                    <TableCell>{log.error || '—'}</TableCell>
                                </TableRow>
                            ))}
                            {logs.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={11} align="center">
                                        <Typography color="textSecondary">Немає даних</Typography>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>

                    {pageCount > 1 && (
                        <Box mt={2} display="flex" justifyContent="center">
                            <Pagination
                                count={pageCount}
                                page={page}
                                onChange={handlePageChange}
                                color="primary"
                            />
                        </Box>
                    )}

                    <Box mt={1} display="flex" justifyContent="center">
                        <Typography variant="caption" color="textSecondary">
                            Всього: {totalCount}
                        </Typography>
                    </Box>
                </>
            )}

            <AuditLogsTrace
                requestId={traceRequestId}
                onClose={() => setTraceRequestId(null)}
                token={config.PROUSERTOCKEN}
            />
        </Box>
    );
};

export default AuditLogsList;
