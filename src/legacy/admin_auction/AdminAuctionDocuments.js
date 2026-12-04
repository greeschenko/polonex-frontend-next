import React, { useEffect, useState } from "react";
import {
    Typography,
    Grid,
    Card,
    CardContent,
    CardActions,
    IconButton,
    CircularProgress,
} from "@material-ui/core";
import DescriptionIcon from "@material-ui/icons/Description";
import GetAppIcon from "@material-ui/icons/GetApp";

const isImage = (mime) => mime?.startsWith("image/");
const isPDF = (mime) => mime === "application/pdf";

const AdminAuctionDocumentsView = ({ lotNumber }) => {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadDocuments = async () => {
        setLoading(true);
        try {
            const res = await fetch(
                `/api/adminauction/one/${lotNumber}/documents`
            );
            const data = await res.json();
            setDocuments(data.data || []);
        } catch {
            setError("Не вдалося завантажити документи");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (lotNumber) loadDocuments();
    }, [lotNumber]);

    return (
        <div style={{ padding: 24 }}>
            <Typography variant="h6" gutterBottom>
                Документи аукціону
            </Typography>

            {loading && <CircularProgress />}
            {error && (
                <Typography color="error" gutterBottom>
                    {error}
                </Typography>
            )}

            <Grid container spacing={2}>
                {documents.map((doc) => (
                    <Grid item key={doc.id}>
                        <Card style={{ width: 200 }}>
                            <CardContent style={{ padding: 8 }}>
                                {isImage(doc.mime_type) && (
                                    <img
                                        src={`/api/adminauction/documents/${doc.ID}`}
                                        alt={doc.original_name}
                                        style={{
                                            width: "100%",
                                            height: 120,
                                            objectFit: "cover",
                                        }}
                                    />
                                )}

                                {isPDF(doc.mime_type) && (
                                    <iframe
                                        title={doc.original_name}
                                        src={`/api/adminauction/documents/${doc.ID}`}
                                        style={{
                                            width: "100%",
                                            height: 120,
                                            border: "none",
                                        }}
                                    />
                                )}

                                {!isImage(doc.mime_type) && !isPDF(doc.mime_type) && (
                                    <div
                                        style={{
                                            height: 120,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <DescriptionIcon fontSize="large" />
                                    </div>
                                )}

                                <Typography
                                    variant="body2"
                                    noWrap
                                    title={doc.original_name}
                                >
                                    {doc.original_name}
                                </Typography>

                                <Typography variant="caption">
                                    {(doc.size / 1024).toFixed(1)} KB
                                </Typography>
                            </CardContent>

                            <CardActions>
                                <IconButton
                                    size="small"
                                    href={`/api/adminauction/documents/${doc.ID}?download=1`}
                                >
                                    <GetAppIcon />
                                </IconButton>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </div>
    );
};

export default AdminAuctionDocumentsView;
