import React, { useEffect, useState, useMemo } from "react";
import {
    Paper,
    Typography,
    List,
    ListItem,
    ListItemText,
    Divider,
    Box,
    CircularProgress,
} from "@material-ui/core";

const ALLOWED_STATES = ["SETTLEMENT", "COMPLETED"];

const formatDate = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    if (isNaN(date.getTime())) return "—";

    return new Intl.DateTimeFormat("uk-UA", {
        timeZone: "Europe/Kyiv",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
    }).format(date);
};

const formatAmountUA = (amount) =>
    new Intl.NumberFormat("uk-UA", {
        style: "currency",
        currency: "UAH",
        minimumFractionDigits: 2,
    }).format(amount);

const AuctionResults = ({ auction, config }) => {
    if (!auction) return null;

    if (!ALLOWED_STATES.includes(auction.state)) {
        return null;
    }

    const lotNumber = auction.lot_number || auction.LotNumber;

    const [bids, setBids] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!lotNumber) return;

        const fetchBids = async () => {
            try {
                const res = await fetch(
                    `/api/adminauction/one/${lotNumber}/bids`
                );

                const data = await res.json();

                if (!res.ok || data?.errors?.length) {
                    throw new Error(
                        data?.errors?.[0]?.message ||
                        "Не вдалося отримати ставки"
                    );
                }

                setBids(data.data || []);
                setError("");
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBids();
    }, [lotNumber]);

    const winner = useMemo(() => {
        if (!bids.length) return null;

        return [...bids].sort(
            (a, b) => Number(b.amount) - Number(a.amount)
        )[0];
    }, [bids]);

    // === STATES ===
    if (loading) {
        return (
            <Paper style={{ padding: 24, marginTop: 24 }}>
                <CircularProgress size={24} />
                <Typography variant="body2" style={{ marginTop: 8 }}>
                    Завантаження результатів торгів…
                </Typography>
            </Paper>
        );
    }

    if (error) {
        return (
            <Paper style={{ padding: 24, marginTop: 24 }}>
                <Typography color="error">{error}</Typography>
            </Paper>
        );
    }

    if (!bids.length) {
        return (
            <Paper style={{ padding: 24, marginTop: 24 }}>
                <Typography color="textSecondary">
                    Ставок немає
                </Typography>
            </Paper>
        );
    }

    return (
        <Paper style={{ padding: 24, marginTop: 24, marginBottom: 24 }}>
            <Typography variant="h6" gutterBottom>
                Результати торгів
            </Typography>

            {winner && (
                <Box mb={2}>
                    <Typography variant="subtitle1">
                        <strong>Переможець:</strong>{" "}
                        {winner.user_name}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        {formatAmountUA(winner.amount)}
                    </Typography>
                </Box>
            )}

            <Divider style={{ marginBottom: 16 }} />

            <List dense>
                {bids.map((b, i) => {
                    const isWinner =
                        winner && b.amount === winner.amount;

                    return (
                        <React.Fragment key={i}>
                            <ListItem>
                                <ListItemText
                                    primary={
                                        <Typography
                                            style={{
                                                fontWeight: isWinner
                                                    ? 600
                                                    : 400,
                                            }}
                                        >
                                            {b.user_name}
                                            {isWinner && " 🏆"}
                                        </Typography>
                                    }
                                    secondary={
                                        <>
                                            {formatDate(b.CreatedAt)} —{" "}
                                            {formatAmountUA(b.amount)}
                                        </>
                                    }
                                />
                            </ListItem>
                            {i < bids.length - 1 && <Divider />}
                        </React.Fragment>
                    );
                })}
            </List>
        </Paper>
    );
};

export default AuctionResults;
