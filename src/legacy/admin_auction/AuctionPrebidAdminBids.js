import React, { useEffect, useState } from "react";
import {
    Box,
    Paper,
    Typography,
    CircularProgress,
    Divider,
} from "@material-ui/core";

const AuctionPrebidAdminBids = ({ auction, config }) => {
    const [loading, setLoading] = useState(true);
    const [bids, setBids] = useState([]);
    const [error, setError] = useState("");

    const lotNumber = auction.lot_number;

    useEffect(() => {
        const loadBids = async () => {
            try {
                const res = await fetch(
                    `/api/adminauction/one/${lotNumber}/bids/admin`,
                    {
                        headers: {
                            Authorization:
                                "Bearer " + config?.PROUSERTOCKEN,
                        },
                    }
                );

                const data = await res.json();

                if (!res.ok) {
                    throw new Error(
                        data?.errors?.[0]?.message ||
                        "Не вдалося отримати список ставок"
                    );
                }

                setBids(data.data || []);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };

        loadBids();
    }, [lotNumber]);

    // === GUARD ===
    if (config.PROUSERROLE !== "admin") return null;

    if (loading) {
        return (
            <Paper style={{ padding: 16, marginTop: 24 }}>
                <CircularProgress size={24} />
            </Paper>
        );
    }

    return (
        <Paper style={{ padding: 24, marginTop: 24, marginBottom: 24 }}>
            <Typography variant="h6" gutterBottom>
                Пропозиції учасників
            </Typography>

            {error && (
                <Typography color="error" style={{ marginBottom: 16 }}>
                    {error}
                </Typography>
            )}

            {bids.length === 0 ? (
                <Typography color="textSecondary">
                    Пропозицій ще немає
                </Typography>
            ) : (
                <Box>
                    {bids.map((bid, index) => (
                        <Box key={bid.ID}>
                            <Box
                                display="flex"
                                justifyContent="space-between"
                                alignItems="center"
                                py={1}
                            >
                                <Typography>
                                    {bid.user_name || "—"}
                                </Typography>

                                <Typography variant="h6">
                                    {Number(bid.amount).toLocaleString(
                                        "uk-UA"
                                    )}{" "}
                                    грн
                                </Typography>
                            </Box>

                            {index < bids.length - 1 && <Divider />}
                        </Box>
                    ))}
                </Box>
            )}
        </Paper>
    );
};

export default AuctionPrebidAdminBids;

