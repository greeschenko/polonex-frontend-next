import React, { useEffect, useState } from "react";
import {
    Paper,
    Typography,
    Grid,
    Chip,
    CircularProgress,
    Button,
} from "@material-ui/core";

import {
    Dialog,
    DialogContent,
    DialogTitle,
} from "@material-ui/core";

import AdminAuctionForm from "./AdminAuctionForm";

import AdminAuctionDocuments from "./AdminAuctionDocuments.js";

import AuctionPrebid from "./AuctionPrebid.js";

import AuctionPrebidAdminBids from "./AuctionPrebidAdminBids.js";

import AuctionLive from "./AuctionLive.js";

import AuctionResults from "./AuctionResults.js";

import { Box } from "@material-ui/core";

import Btn from "../components/Btn.js";

import writtenNumber from 'written-number';

/**
 * Українські назви статусів
 */
const AUCTION_STATE_LABELS = {
    DRAFT: "Чернетка",
    PREBID_PHASE: "Прийом закритих пропозицій",
    ORDER_CALCULATED: "Очікування торгів",
    OPEN_BIDDING: "Відкриті торги",
    SETTLEMENT: "Оформлення результатів",
    COMPLETED: "Аукціон завершено",
    CLOSED: "Закрито",
    FAILED: "Аукціон не відбувся",
};

/**
 * Кольори статусів
 */
const AUCTION_STATE_COLORS = {
    DRAFT: "default",
    PREBID_PHASE: "primary",
    ORDER_CALCULATED: "default",
    OPEN_BIDDING: "primary",
    SETTLEMENT: "primary",
    COMPLETED: "primary",
    CLOSED: "default",
    FAILED: "secondary",
};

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

const Field = ({ label, value }) => (
    <Grid item xs={12} sm={6}>
        <Typography variant="body2" color="textSecondary">
            {label}
        </Typography>
        <Typography variant="body1">
            {value ?? "—"}
        </Typography>
    </Grid>
);

const AdminAuctionOne = (props) => {
    const { id, config } = props;

    const [auction, setAuction] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState(false);

    const [editOpen, setEditOpen] = useState(false);

    useEffect(() => {
        const fetchAuction = async () => {
            try {
                const res = await fetch(`/api/adminauction/one/${id}`, {
                    headers: { id: "1" }, // TODO: auth
                });

                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data?.message || "Помилка завантаження аукціону");
                }

                setAuction(data?.data || data);
            } catch (err) {
                console.error(err);
                setError("Не вдалося завантажити аукціон");
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchAuction();
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm("Ви впевнені, що хочете видалити цей аукціон?")) return;

        setDeleting(true);
        try {
            const res = await fetch(`/api/adminauction/one/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + config?.PROUSERTOCKEN,
                },
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data?.message || "Помилка видалення аукціону");
            }

            alert("Аукціон успішно видалено");
            // Повертаємо на список аукціонів
            //props.setPage?.("polonexauctionslist");
            window.location.reload();
        } catch (err) {
            console.error(err);
            alert(err.message || "Не вдалося видалити аукціон");
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <Paper style={{ padding: 32, textAlign: "center" }}>
                <CircularProgress />
            </Paper>
        );
    }

    if (error) {
        return (
            <Paper style={{ padding: 16 }}>
                <Typography color="error">{error}</Typography>
            </Paper>
        );
    }

    if (!auction) {
        return (
            <Paper style={{ padding: 16 }}>
                <Typography>Аукціон не знайдено</Typography>
            </Paper>
        );
    }

    return (
        <Paper style={{ padding: 24 }}>
            {/* === Заголовок === */}
            <Typography variant="h5" gutterBottom>
                Аукціон № {auction.lot_number}
            </Typography>

            <Chip
                size="small"
                label={AUCTION_STATE_LABELS[auction.state] || auction.state}
                color={AUCTION_STATE_COLORS[auction.state] || "default"}
                style={{ marginBottom: 16 }}
            />

            <AuctionPrebidAdminBids auction={auction} config={config} />
            <AuctionPrebid auction={auction} config={config} />
            <AuctionLive auction={auction} config={config} />
            <AuctionResults auction={auction} config={config} />

            <Box display="flex" justifyContent="flex-end" mb={2} gap={2}>
                <Btn
                    variant="outlined"
                    color="default"
                    style={{ marginBottom: "0.5em" }}
                    //fullWidth
                    onClick={(e) => {
                        const amount = 1600;
                        const [hryvnias, kopecks] = amount.toFixed(2).split('.');
                        const amountText = `${amount} (${writtenNumber(parseInt(hryvnias), { lang: 'uk' })} грн. ${writtenNumber(parseInt(kopecks), { lang: 'uk' })} коп.)`;

                        var tmpurl =
                            "/api/cdb3/gen-reg-bill-cdb3?auctionID=" +
                            auction.lot_number +
                            "&regFee=" +
                            amountText +
                            "&user_id=" +
                            props.config.PROUSERID +
                                        "&token=" +
                                        props.config.PROUSERTOCKEN;

                        tmpurl = tmpurl + "&pdv=1";

                        tmpurl = tmpurl + "&iban=UA933348510000000026000159751";
                        tmpurl = tmpurl + '&bankname=АТ «ПУМБ»';

                        //console.log(tmpurl);

                        window.open(tmpurl);
                    }}
                >
                    Оплатити реєстраційний внесок
                </Btn>
                <Btn
                    variant="outlined"
                    color="default"
                    style={{ marginBottom: "0.5em", marginLeft: 8 }}
                    //fullWidth
                    onClick={(e) => {
                        const amount = auction.guarantee_amount;
                        const [hryvnias, kopecks] = amount.toFixed(2).split('.');
                        const amountText = `${amount} (${writtenNumber(parseInt(hryvnias), { lang: 'uk' })} грн. ${writtenNumber(parseInt(kopecks), { lang: 'uk' })} коп.)`;

                        var tmpurl =
                            "/api/cdb3/gen-bill-cdb3?auctionID=" +
                            auction.lot_number +
                            "&sum=" +
                            amountText +
                            "&user_id=" +
                            props.config.PROUSERID +
                                        "&token=" +
                                        props.config.PROUSERTOCKEN;

                        tmpurl = tmpurl + "&pdv=1";

                        tmpurl = tmpurl + "&iban=UA933348510000000026000159751";
                        tmpurl = tmpurl + '&bankname=АТ «ПУМБ»';

                        //console.log(tmpurl);

                        window.open(tmpurl);
                    }}
                >
                    Оплатити гарантійний внесок
                </Btn>
            </Box>

            {/* === Кнопка видалення для адміна === */}
            {config?.PROUSERROLE === "admin" && (
                <Box display="flex" justifyContent="flex-end" mb={2} gap={2}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() => setEditOpen(true)}
                    >
                        Редагувати аукціон
                    </Button>

                    <Button
                        variant="contained"
                        color="secondary"
                        onClick={handleDelete}
                        disabled={deleting}
                        style={{ marginLeft: 8 }}
                    >
                        {deleting ? "Видалення..." : "Видалити"}
                    </Button>
                </Box>
            )}

            <Dialog
                open={editOpen}
                onClose={() => setEditOpen(false)}
                maxWidth="md"
                fullWidth
            >
                <DialogTitle>Редагування аукціону</DialogTitle>
                <DialogContent>
                    <AdminAuctionForm
                        config={config}
                        id={id}
                        onSuccess={() => {
                            setEditOpen(false);
                            window.location.reload();
                        }}
                    />
                </DialogContent>
            </Dialog>

            {/* === Основна інформація === */}
            <Grid container spacing={3}>
                <Field label="Назва" value={auction.title} />
                <Field label="Стартова ціна" value={auction.start_price} />
                <Field label="Мінімальний крок" value={auction.min_increment} />
                <Field label="Гарантійний внесок" value={auction.guarantee_amount} />

                <Field label="Дедлайн закритих ставок" value={formatDate(auction.prebid_deadline)} />
                <Field label="Початок відкритих торгів" value={formatDate(auction.open_bidding_started_at)} />
            </Grid>

            <AdminAuctionDocuments config={config} lotNumber={id} />

            {/* === Опис === */}
            {auction.description && (
                <>
                    <Typography variant="h6" style={{ marginTop: 24 }}>
                        Опис
                    </Typography>
                    <Typography variant="body1">
                        {auction.description.split("\n").map((line, index) => (
                            <span key={index}>
                                {line}
                                <br />
                            </span>
                        ))}
                    </Typography>
                </>
            )}
        </Paper>
    );
};

export default AdminAuctionOne;
