// AuctionLive.js
import React, { useEffect, useState, useMemo } from "react";
import {
    Box,
    Paper,
    Typography,
    Button,
    List,
    ListItem,
    ListItemText,
    CircularProgress,
    Divider,
} from "@material-ui/core";

import md5 from "md5";

const publicUserId = (id) => {
    if (!id) return "";
    return md5(String(id)).slice(0, 8); // короткий, читабельний
};

const formatTime = (totalSeconds) => {
    if (!totalSeconds || totalSeconds <= 0) return "00:00:00";

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (n) => String(n).padStart(2, "0");

    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
};

const AuctionLive = ({ auction, config }) => {
    const [auctionState, setAuctionState] = useState(null);
    const [log, setLog] = useState([]);
    const [timeLeft, setTimeLeft] = useState(0);
    const [error, setError] = useState("");
    const [waiting, setWaiting] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [hasBidThisTurn, setHasBidThisTurn] = useState(false);

    const isParticipant =
        auctionState &&
        auctionState.bidders_queue.includes(Number(config.PROUSERID));

    useEffect(() => {
        if (!auctionState) return;

        setHasBidThisTurn(
            auctionState.last_turn_bidder === Number(config.PROUSERID)
        );
    }, [auctionState?.last_turn_bidder, auctionState?.current_turn_bidder]);

    const formatUser = (id) =>
        id === Number(config.PROUSERID)
            ? `#${publicUserId(id)}` + " (ВИ)"
            : `#${publicUserId(id)}`;

    if (!auction || !config) return null;

    const allowedStates = ["ORDER_CALCULATED", "OPEN_BIDDING"];
    if (!allowedStates.includes(auction.state)) return null;

    // === POLLING STATE ===
    useEffect(() => {
        const fetchState = async () => {
            try {
                const res = await fetch(`/api/adminauction/state/${auction.ID}`);

                if (res.status === 404) {
                    setWaiting(true);
                    setAuctionState(null);
                    return;
                }

                if (!res.ok) {
                    setError("Не вдалося отримати стан аукціону");
                    return;
                }

                const data = await res.json();
                setAuctionState(data);
                setWaiting(false);

                const newLog = (data.bid_log || []).map(
                    (b) => `Користувач ${formatUser(b.user_id)} зробив ставку ${b.amount}`
                );

                setLog(newLog);
                setError("");
            } catch (e) {
                setError(e.message);
            }
        };

        fetchState();
        const interval = setInterval(fetchState, 1000);
        return () => clearInterval(interval);
    }, [auction.ID]);

    useEffect(() => {
        if (!auctionState) return;
        if (auctionState.status === "finished") {
            setError("Аукціон завершено");
            window.location.reload();
        }
    }, [auctionState?.status]);

    // === TIMER ===
    useEffect(() => {
        const interval = setInterval(() => {
            if (!auctionState) return;
            const expiresAt = new Date(auctionState.turn_expires_at).getTime();
            const diff = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
            setTimeLeft(diff);
        }, 500);

        return () => clearInterval(interval);
    }, [auctionState]);

    // === BID CALCULATION ===
    const nextBid = useMemo(() => {
        if (!auctionState) return null;

        const bids = Object.values(auctionState.bids || {}).map(Number);
        const maxBid = bids.length ? Math.max(...bids) : Number(auction.start_price);
        const step = Number(auction.min_increment);

        if (isNaN(maxBid) || isNaN(step)) return null;

        return maxBid + step;
    }, [auctionState, auction]);

    const isMyTurn =
        auctionState &&
        auctionState.current_turn_bidder === Number(config.PROUSERID);

    const handleMakeBid = async () => {
        if (!nextBid || hasBidThisTurn) return;

        const confirmed = window.confirm(
            `Підтвердити ставку ${nextBid}?`
        );
        if (!confirmed) return;

        try {
            setSubmitting(true);

            const res = await fetch(
                `/api/adminauction/one/${auction.ID}/bid`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + config.PROUSERTOCKEN,
                    },
                    body: JSON.stringify({
                        "amount": nextBid,
                        "user_id": Number(config.PROUSERID),
                        "user_name": config.PROUSERINFO.identifier.legalName.uk_UA,
                        "auction_id": auction.ID,
                    }),
                }
            );

            if (!res.ok) {
                const data = await res.json();
                throw new Error(
                    data?.errors?.[0]?.message || "Не вдалося зробити ставку"
                );
            }

            // Після успішної ставки блокуємо подальші ставки в цьому ході
            setHasBidThisTurn(true);
        } catch (e) {
            setError(e.message);
        } finally {
            setSubmitting(false);
        }
    };

    // === RENDER STATES ===
    if (waiting) {
        return (
            <Paper style={{ padding: 24, marginTop: 24, marginBottom: 24 }}>
                <Typography variant="h6">Очікування початку аукціону...</Typography>
                <CircularProgress size={24} />
            </Paper>
        );
    }

    if (!auctionState) {
        return (
            <Paper style={{ padding: 16, marginTop: 24, marginBottom: 24 }}>
                <CircularProgress size={24} />
            </Paper>
        );
    }

    return (
        <Paper style={{ padding: 24, marginTop: 24, marginBottom: 24 }}>
            <Typography variant="h6">
                Проведення відкритих торгів
            </Typography>

            {error && (
                <Typography color="error" style={{ marginBottom: 16 }}>
                    {error}
                </Typography>
            )}

            <Box mb={2}>
                <Typography>
                    Поточний хід: користувач #{publicUserId(auctionState.current_turn_bidder)}{" "}
                    {isMyTurn && "(ВИ)"}
                </Typography>
                <Typography
                    variant="subtitle2"
                    style={{
                        color: timeLeft <= 10 ? "#d32f2f" : undefined,
                        fontWeight: timeLeft <= 10 ? "bold" : "normal",
                    }}
                >
                    Залишилось часу: {formatTime(timeLeft)}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    Раунд: {auctionState.round} · Ставок у цьому раунді: {auctionState.bids_this_round}
                </Typography>
            </Box>

            <Typography variant="subtitle1">Черга учасників:</Typography>
            <List dense>
                {auctionState.bidders_queue.map((u) => (
                    <ListItem key={u}>
                        <ListItemText
                            primary={`Користувач ${formatUser(u)}`}
                            secondary={u === auctionState.current_turn_bidder ? "Поточний хід" : ""}
                        />
                    </ListItem>
                ))}
            </List>

            <Typography variant="subtitle1">Журнал ставок:</Typography>
            <List dense>
                {log.length === 0 && (
                    <Typography color="textSecondary">
                        Ставок поки немає
                    </Typography>
                )}
                {log.map((l, i) => (
                    <ListItem key={i}>
                        <ListItemText primary={l} />
                        {i < log.length - 1 && <Divider />}
                    </ListItem>
                ))}
            </List>

            {hasBidThisTurn && isMyTurn && (
                <Typography variant="body2" color="textSecondary" style={{ marginTop: 8 }}>
                    Ви вже зробили ставку в цьому ході
                </Typography>
            )}

            {isParticipant && (
                <Box mt={3}>
                    <Button
                        variant="contained"
                        color="primary"
                        disabled={
                            !isMyTurn ||
                            timeLeft === 0 ||
                            submitting ||
                            hasBidThisTurn
                        }
                        onClick={handleMakeBid}
                        fullWidth
                    >
                        Зробити пропозицію {nextBid}
                    </Button>
                </Box>
            )}

            {!isParticipant && (
                <Typography variant="body2" color="textSecondary" style={{ marginTop: 16 }}>
                    Ви не берете участі в цих торгах
                </Typography>
            )}
        </Paper>
    );
};

export default AuctionLive;
