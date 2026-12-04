import React, { useEffect, useState } from "react";
import {
    Box,
    Button,
    Checkbox,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    Paper,
    TextField,
    Typography,
    CircularProgress,
} from "@material-ui/core";

const AuctionPrebid = ({ auction, config }) => {
    const [loading, setLoading] = useState(true);
    const [myBid, setMyBid] = useState(null);
    const [amount, setAmount] = useState("");
    const [agree, setAgree] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");
    const [open, setOpen] = useState(false);

    const lotNumber = auction.lot_number;
    const minPrice = Number(auction.start_price);

    // === LOAD MY BID ===
    useEffect(() => {
        const loadMyBid = async () => {
            try {
                const res = await fetch(
                    `/api/adminauction/one/${lotNumber}/my-prebid`,
                    {
                        headers: {
                            id: config.PROUSERID,
                            Authorization: "Bearer " + config?.PROUSERTOCKEN,
                        },
                    }
                );

                const data = await res.json();

                if (res.ok && data?.data?.ID) {
                    setMyBid(data.data);
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };

        loadMyBid();
    }, [lotNumber, config.PROUSERID]);

    // === SUBMIT BID ===
    const submitBid = async () => {
        const bidAmount = Number(amount);

        if (!bidAmount || bidAmount <= 0) {
            setError("Вкажіть коректну суму");
            return;
        }

        if (bidAmount < minPrice) {
            setError(
                `Сума не може бути меншою за стартову ціну ${minPrice.toLocaleString(
                    "uk-UA"
                )} грн.`
            );
            return;
        }

        if (!agree) {
            setError("Потрібно погодитись з обробкою персональних даних");
            return;
        }

        setSubmitting(true);
        setError("");

        try {
            const res = await fetch(
                `/api/adminauction/one/${lotNumber}/prebid`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + config?.PROUSERTOCKEN,
                    },
                    body: JSON.stringify({
                        amount: bidAmount,
                        userId: Number(config.PROUSERID),
                        userName: config.PROUSERINFO.identifier.legalName.uk_UA,
                    }),
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(
                    data?.errors?.[0]?.message ||
                    "Не вдалося подати пропозицію"
                );
            }

            setMyBid(data.data);
            setOpen(false);
            setAmount("");
            setAgree(false);
        } catch (e) {
            setError(e.message);
        } finally {
            setSubmitting(false);
        }
    };

    // === DELETE BID ===
    const deleteBid = async () => {
        if (!myBid?.ID) return;

        const confirmed = window.confirm(
            `Ви дійсно хочете відкликати свою закриту пропозицію 
${Number(myBid.amount).toLocaleString("uk-UA")} грн?`
        );

        if (!confirmed) return;

        setDeleting(true);
        setError("");

        try {
            const res = await fetch(
                `/api/adminauction/bid/${myBid.ID}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: "Bearer " + config?.PROUSERTOCKEN,
                        id: config.PROUSERID,
                    },
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(
                    data?.errors?.[0]?.message ||
                    "Не вдалося відкликати пропозицію"
                );
            }

            setMyBid(null);
        } catch (e) {
            setError(e.message);
        } finally {
            setDeleting(false);
        }
    };

    // === GUARDS ===
    if (config.PROUSERROLE !== "memb") return null;
    if (auction.state !== "PREBID_PHASE") return null;

    if (loading) {
        return (
            <Paper style={{ padding: 16, marginTop: 24 }}>
                <CircularProgress size={24} />
            </Paper>
        );
    }

    // === MAIN VIEW ===
    return (
        <Box display="flex" justifyContent="flex-end" mb={2} gap={2}>
            {myBid ? (
                <>
                    <Typography variant="h6" color="primary">
                        Ваша закрита пропозиція:
                    </Typography>

                    <Typography variant="h5" style={{ marginLeft: 8 }}>
                        {Number(myBid.amount).toLocaleString("uk-UA")} грн.
                    </Typography>

                    <Button
                        variant="outlined"
                        color="secondary"
                        size="small"
                        onClick={deleteBid}
                        disabled={deleting}
                        style={{ marginLeft: 8 }}
                    >
                        {deleting
                            ? "Відкликання..."
                            : "Відкликати"}
                    </Button>
                </>
            ) : (
                <Button
                    variant="contained"
                    color="primary"
                    onClick={() => setOpen(true)}
                >
                    Взяти участь у аукціоні
                </Button>
            )}

            {/* === MODAL === */}
            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>Подати закриту пропозицію</DialogTitle>

                <DialogContent>
                    <TextField
                        label={`Сума пропозиції (мін. ${minPrice.toLocaleString(
                            "uk-UA"
                        )} грн.)`}
                        type="number"
                        fullWidth
                        variant="outlined"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        style={{ marginBottom: 16 }}
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={agree}
                                onChange={(e) =>
                                    setAgree(e.target.checked)
                                }
                                color="primary"
                            />
                        }
                        label="Я погоджуюсь на обробку персональних даних"
                    />

                    {error && (
                        <Typography color="error" style={{ marginTop: 8 }}>
                            {error}
                        </Typography>
                    )}
                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setOpen(false)} disabled={submitting}>
                        Скасувати
                    </Button>
                    <Button
                        color="primary"
                        variant="contained"
                        onClick={submitBid}
                        disabled={submitting}
                    >
                        {submitting
                            ? "Відправлення..."
                            : "Подати пропозицію"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default AuctionPrebid;
