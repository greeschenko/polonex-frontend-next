import React, { useState, useEffect } from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Table, TableBody, TableCell, TableHead, TableRow,
    Typography, CircularProgress, Box
} from '@material-ui/core';
import Btn from "../../components/Btn.js";

const AuditLogsTrace = ({ requestId, onClose, token }) => {
    const [trace, setTrace] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [expandedRow, setExpandedRow] = useState(null);

    useEffect(() => {
        if (!requestId) return;
        setLoading(true);
        fetch(`/api/cdb3/auditlogs/one/${requestId}`, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + token,
                },
                credentials: "same-origin",
            })
            .then(res => res.json())
            .then(data => {
                if (data.errors) {
                    setError('Помилка завантаження');
                } else {
                    setTrace(data.data);
                }
            })
            .catch(() => setError('Не вдалося завантажити дані'))
            .finally(() => setLoading(false));
    }, [requestId]);

    return (
        <Dialog open={Boolean(requestId)} onClose={onClose} maxWidth="lg" fullWidth>
            <DialogTitle>Трейс запиту: {requestId}</DialogTitle>
            <DialogContent>
                {loading && (
                    <Box display="flex" justifyContent="center" p={4}>
                        <CircularProgress />
                    </Box>
                )}
                {error && <Typography color="error">{error}</Typography>}
                {!loading && !error && trace && (
                    <>
                    {trace.backend.id !== 0 ? (
                        <>
                            <Typography variant="h6" gutterBottom>Backend лог</Typography>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Поле</TableCell>
                                        <TableCell>Значення</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {[
                                        ['ID', trace.backend.id],
                                        ['ID запиту', trace.backend.request_id],
                                        ['Створено', trace.backend.created_at],
                                        ['Метод', trace.backend.method],
                                        ['URI', trace.backend.uri],
                                        ['Код статусу', trace.backend.status_code],
                                        ['IP', trace.backend.ip],
                                        ['User Agent', trace.backend.user_agent],
                                        ['Реферер', trace.backend.referer],
                                        ['ID користувача', trace.backend.user_id],
                                        ['Email користувача', trace.backend.user_email],
                                        ['Створення користувача', trace.backend.user_created_at],
                                        ['Вхід користувача', trace.backend.user_login_at],
                                    ].map(([label, value]) => (
                                        <TableRow key={label}>
                                            <TableCell component="th" scope="row" style={{ fontWeight: 600, width: 200 }}>{label}</TableCell>
                                            <TableCell>{value != null ? String(value) : '—'}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </>
                    ) : (
                        <Typography variant="body1" color="textSecondary" style={{ padding: '16px 0' }}>
                            Backend лог відсутній (автоматичний запит)
                        </Typography>
                    )}

                        {trace.external && trace.external.length > 0 && (
                            <>
                                <Box mt={3}>
                                    <Typography variant="h6" gutterBottom>Зовнішні логи ({trace.external.length})</Typography>
                                </Box>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell style={{ width: 30 }}></TableCell>
                                            <TableCell>#</TableCell>
                                            <TableCell>Створено</TableCell>
                                            <TableCell>Метод</TableCell>
                                            <TableCell>URI</TableCell>
                                            <TableCell>Код статусу</TableCell>
                                            <TableCell>Тривалість (мс)</TableCell>
                                            <TableCell>Помилка</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {trace.external.map((log, idx) => (
                                            <React.Fragment key={log.id || idx}>
                                                <TableRow
                                                    onClick={() => setExpandedRow(expandedRow === idx ? null : idx)}
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    <TableCell>{expandedRow === idx ? '▼' : '▶'}</TableCell>
                                                    <TableCell>{idx + 1}</TableCell>
                                                    <TableCell>{log.created_at}</TableCell>
                                                    <TableCell>{log.method}</TableCell>
                                                    <TableCell style={{ maxWidth: 400, wordBreak: 'break-all' }}>{log.uri}</TableCell>
                                                    <TableCell>{log.status_code}</TableCell>
                                                    <TableCell>{log.duration_ms}</TableCell>
                                                    <TableCell>{log.error || '—'}</TableCell>
                                                </TableRow>
                                                {expandedRow === idx && (
                                                    <TableRow>
                                                        <TableCell colSpan={8} style={{ padding: 12, backgroundColor: '#f9f9f9' }}>
                                                            <Box>
                                                                <Typography variant="caption" style={{ fontWeight: 600 }}>ID запиту:</Typography>
                                                                <Typography variant="body2">{log.request_id}</Typography>
                                                            </Box>
                                                            {log.request_body && (
                                                                <Box mt={1}>
                                                                    <Typography variant="caption" style={{ fontWeight: 600 }}>Request Body:</Typography>
                                                                    <pre style={{
                                                                        maxHeight: 200, overflow: 'auto', whiteSpace: 'pre-wrap',
                                                                        wordBreak: 'break-all', backgroundColor: '#fff', padding: 8,
                                                                        borderRadius: 4, border: '1px solid #ddd', fontSize: 12,
                                                                    }}>
                                                                        {(() => {
                                                                            try {
                                                                                return JSON.stringify(JSON.parse(log.request_body), null, 2);
                                                                            } catch {
                                                                                return log.request_body;
                                                                            }
                                                                        })()}
                                                                    </pre>
                                                                </Box>
                                                            )}
                                                        </TableCell>
                                                    </TableRow>
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </TableBody>
                                </Table>
                            </>
                        )}
                    </>
                )}
            </DialogContent>
            <DialogActions>
                <Btn onClick={onClose} color="primary">Закрити</Btn>
            </DialogActions>
        </Dialog>
    );
};

export default AuditLogsTrace;
