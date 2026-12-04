import React, { useEffect, useRef, useState } from "react";
import {
    Button,
    Typography,
    Paper,
    LinearProgress,
    List,
    ListItem,
    ListItemText,
    IconButton,
    Divider,
} from "@material-ui/core";

import CloudUploadIcon from "@material-ui/icons/CloudUpload";
import DeleteIcon from "@material-ui/icons/Delete";

const AdminAuctionDocumentsUpload = ({ config, lotNumber }) => {
    const inputRef = useRef(null);

    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // ===== LOAD DOCUMENTS =====
    const loadDocuments = async () => {
        if (!lotNumber) return;

        try {
            const res = await fetch(
                `/api/adminauction/one/${lotNumber}/documents`
            );

            const data = await res.json();
            setDocuments(data.data || []);
        } catch {
            setError("Не вдалося завантажити документи");
        }
    };

    useEffect(() => {
        loadDocuments();
    }, [lotNumber]);

    // ===== UPLOAD =====
    const uploadFile = async (file) => {
        setLoading(true);
        setError("");

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch(
                `/api/adminauction/one/${lotNumber}/documents`,
                {
                    method: "POST",
                    headers: {
                        id: "1",
                        Authorization: "Bearer " + config.PROUSERTOCKEN,
                    },
                    body: formData,
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data?.message || "Помилка завантаження");
            }

            await loadDocuments();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) uploadFile(file);
        e.target.value = "";
    };

    // ===== DELETE =====
    const deleteDocument = async (docId) => {
        if (!window.confirm("Видалити документ?")) return;

        try {
            const res = await fetch(
                `/api/adminauction/documents/${docId}`,
                {
                    method: "DELETE",
                    headers: {
                        id: "1",
                        Authorization: "Bearer " + config.PROUSERTOCKEN,
                    },
                }
            );

            if (!res.ok) {
                throw new Error("Помилка видалення");
            }

            setDocuments((prev) => prev.filter((d) => d.id !== docId));
        } catch (err) {
            setError(err.message);
        }
    };

    const formatSize = (bytes) => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024)
            return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    return (
        <Paper style={{ padding: 16, marginTop: 24 }}>
            <Typography variant="h6" gutterBottom>
                Документи аукціону
            </Typography>

            <input
                ref={inputRef}
                type="file"
                hidden
                onChange={handleFileChange}
            />

            <Button
                variant="contained"
                color="primary"
                startIcon={<CloudUploadIcon />}
                onClick={() => inputRef.current.click()}
                disabled={loading || !lotNumber}
            >
                Завантажити документ
            </Button>

            {loading && <LinearProgress style={{ marginTop: 12 }} />}

            {error && (
                <Typography color="error" style={{ marginTop: 8 }}>
                    {error}
                </Typography>
            )}

            <List dense>
                {documents.map((doc) => (
                    <React.Fragment key={doc.id}>
                        <ListItem>
                            <ListItemText
                                primary={doc.original_name}
                                secondary={formatSize(doc.size)}
                            />
                            <IconButton
                                edge="end"
                                onClick={() => deleteDocument(doc.ID)}
                            >
                                <DeleteIcon />
                            </IconButton>
                        </ListItem>
                        <Divider />
                    </React.Fragment>
                ))}

                {documents.length === 0 && (
                    <Typography
                        variant="body2"
                        color="textSecondary"
                        style={{ marginTop: 12 }}
                    >
                        Документи ще не додані
                    </Typography>
                )}
            </List>
        </Paper>
    );
};

export default AdminAuctionDocumentsUpload;
