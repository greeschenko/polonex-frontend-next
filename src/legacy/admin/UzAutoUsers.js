import React, { useState, useEffect } from "react";
import {
    Container,
    Button,
    CircularProgress,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    TextField,
    Paper,
    Box,
    Typography
} from "@material-ui/core";
import CloudUploadIcon from "@material-ui/icons/CloudUpload";

export default function DocumentTable(props) {
    const [data, setData] = useState([]);
    const [reloaddata, setReloadData] = useState(0);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);

    const rowsPerPage = 10;

    // URL до статичного JSON (заміни на свій)
    const DATA_URL = "/api/cdb3/uzautouser/data";
    // URL бекенду для завантаження файлу (заміни на свій)
    const UPLOAD_URL = "/api/cdb3/uzautouser/upload";

    // Завантаження даних
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const res = await fetch(DATA_URL);
                const json = await res.json();
                setData(json);
                setFiltered(json);
            } catch (err) {
                console.error("Помилка завантаження JSON:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [reloaddata]);

    // Пошук по number
    useEffect(() => {
        const filteredData = data.filter(item =>
            item.number.toString().includes(search)
        );
        setFiltered(filteredData);
        setPage(0);
    }, [search, data]);

    // Обробка завантаження файлу
    const handleUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        setUploading(true);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch(UPLOAD_URL, {
                method: "POST",
                body: formData,
                headers: {
                    // ❌ НЕ встановлюємо Content-Type вручну
                    Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
            });

            if (!res.ok) {
                const errText = await res.text();
                throw new Error(errText || "Upload failed");
            }

            // Опціонально: після успішного завантаження оновити дані
            alert("✅ Файл успішно завантажено!");
        } catch (err) {
            console.error("Помилка завантаження файлу:", err);
            alert("❌ Не вдалося завантажити файл");
        } finally {
            setUploading(false);
            setReloadData(reloaddata + 1)
        }
    };

    return (
        <Container maxWidth="md">
            <Box display="flex" justifyContent="space-between" alignItems="center" my={4}>
                <Typography variant="h5">Список документів</Typography>

                <input
                    accept=".json,.csv,.xlsx"
                    style={{ display: "none" }}
                    id="upload-file"
                    type="file"
                    onChange={handleUpload}
                />
                <label htmlFor="upload-file">
                    <Button
                        variant="contained"
                        color="primary"
                        component="span"
                        startIcon={<CloudUploadIcon />}
                        disabled={uploading}
                    >
                        {uploading ? <CircularProgress size={24} color="inherit" /> : "Завантажити новий список"}
                    </Button>
                </label>
            </Box>

            <TextField
                label="Пошук по number"
                variant="outlined"
                size="small"
                fullWidth
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ marginBottom: 16 }}
            />

            {loading ? (
                <Box display="flex" justifyContent="center" alignItems="center" py={5}>
                    <CircularProgress />
                </Box>
            ) : (
                <Paper>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell><b>Number</b></TableCell>
                                    <TableCell><b>Date</b></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filtered
                                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    .map((row, idx) => (
                                        <TableRow key={idx}>
                                            <TableCell>{row.number}</TableCell>
                                            <TableCell>{row.date}</TableCell>
                                        </TableRow>
                                    ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <TablePagination
                        rowsPerPageOptions={[10]}
                        component="div"
                        count={filtered.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={(e, newPage) => setPage(newPage)}
                    />
                </Paper>
            )}
        </Container>
    );
}
