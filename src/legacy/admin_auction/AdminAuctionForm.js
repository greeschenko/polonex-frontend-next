import React, { useEffect, useState } from "react";
import {
    TextField,
    Button,
    MenuItem,
    Paper,
    Typography,
    CircularProgress,
} from "@material-ui/core";

import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import DateFnsUtils from "@date-io/date-fns";
import ukLocale from "date-fns/locale/uk";

import AdminAuctionDocumentsUpload from "./AdminAuctionDocumentsUpload.js";

// ===== Генерація lot number на фронтенді =====
function generateAuctionLotNumber() {
    const datePart = new Date().toLocaleDateString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "2-digit",
    }).replace(/\//g, ""); // mmddyy

    const b = new Uint8Array(3);
    window.crypto.getRandomValues(b); // рандом 3 байти
    const hashPart = Array.from(b).map(x => x.toString(16).padStart(2, "0")).join("");

    return `PNX-${datePart}-${hashPart}`;
}

/** * Статуси аукціону (укр) */
const AUCTION_STATES = [
    { value: "DRAFT", label: "Чернетка" },
    { value: "PREBID_PHASE", label: "Прийом закритих ставок" },
    { value: "ORDER_CALCULATED", label: "Розрахунок черги" },
    { value: "OPEN_BIDDING", label: "Відкриті торги" },
    { value: "SETTLEMENT", label: "Розрахунок результатів" },
    { value: "COMPLETED", label: "Аукціон завершено" },
    { value: "CLOSED", label: "Закрито" },
    { value: "FAILED", label: "Аукціон не відбувся" }
];

const AdminAuctionForm = ({ config, id, onSuccess }) => {
    const isEdit = Boolean(id);

    const [lotNumber, setLotNumber] = useState(isEdit ? id : generateAuctionLotNumber());
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [startPrice, setStartPrice] = useState("");
    const [minIncrement, setMinIncrement] = useState("");
    const [guaranteeAmount, setGuaranteeAmount] = useState("");
    const [state, setState] = useState("DRAFT");

    const [prebidDeadline, setPrebidDeadline] = useState(null);
    const [openBiddingStartedAt, setOpenBiddingStartedAt] = useState(null);

    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(false);
    const [error, setError] = useState("");

    // ===== LOAD DATA FOR EDIT =====
    useEffect(() => {
        if (!isEdit) return;

        const loadAuction = async () => {
            setInitialLoading(true);
            try {
                const res = await fetch(`/api/adminauction/one/${id}`, {
                    headers: { id: "1" },
                });
                const data = await res.json();
                const a = data.data || data;

                setLotNumber(a.lot_number);
                setTitle(a.title || "");
                setDescription(a.description || "");
                setStartPrice(a.start_price || "");
                setMinIncrement(a.min_increment || "");
                setGuaranteeAmount(a.guarantee_amount || "");
                setState(a.state || "DRAFT");

                setPrebidDeadline(a.prebid_deadline ? new Date(a.prebid_deadline) : null);
                setOpenBiddingStartedAt(
                    a.open_bidding_started_at
                        ? new Date(a.open_bidding_started_at)
                        : null
                );
            } catch {
                setError("Не вдалося завантажити аукціон");
            } finally {
                setInitialLoading(false);
            }
        };

        loadAuction();
    }, [id, isEdit]);

    // ===== SUBMIT =====
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch(
                isEdit
                    ? `/api/adminauction/one/${id}`
                    : "/api/adminauction/one",
                {
                    method: isEdit ? "PATCH" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + config.PROUSERTOCKEN,
                    },
                    body: JSON.stringify({
                        lot_number: lotNumber, // передаємо lot_number
                        title,
                        description,
                        start_price: Number(startPrice),
                        min_increment: Number(minIncrement),
                        guarantee_amount: Number(guaranteeAmount),
                        state,
                        prebid_deadline: prebidDeadline?.toISOString() || null,
                        open_bidding_started_at:
                            openBiddingStartedAt?.toISOString() || null,
                    }),
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data?.message || "Помилка збереження");
            } else {
                alert(isEdit ? "Аукціон оновлено" : "Аукціон створено");

                // reset
                setTitle("");
                setDescription("");
                setStartPrice("");
                setMinIncrement("");
                setGuaranteeAmount("");
                setState("DRAFT");
                setPrebidDeadline(null);
                setOpenBiddingStartedAt(null);
                window.location.reload();
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (initialLoading) {
        return <CircularProgress />;
    }

    return (
        <Paper style={{ padding: 24, maxWidth: 600, margin: "0 auto" }}>
            <Typography variant="h6" gutterBottom>
                {isEdit ? "Редагування аукціону" : "Створення аукціону"}
            </Typography>

            {error && (
                <Typography color="error" gutterBottom>
                    {error}
                </Typography>
            )}

            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                <form onSubmit={handleSubmit} noValidate>
                    <TextField
                        label="Номер аукціону"
                        value={lotNumber}
                        fullWidth
                        margin="normal"
                        InputProps={{ readOnly: true }}
                    />

                    <TextField
                        label="Назва"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        fullWidth
                        required
                        margin="normal"
                    />

                    <TextField
                        label="Опис"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        fullWidth
                        multiline
                        rows={4}
                        margin="normal"
                    />

                    <TextField
                        label="Стартова ціна"
                        type="number"
                        value={startPrice}
                        onChange={(e) => setStartPrice(e.target.value)}
                        fullWidth
                        required
                        margin="normal"
                    />

                    <TextField
                        label="Мінімальний крок"
                        type="number"
                        value={minIncrement}
                        onChange={(e) => setMinIncrement(e.target.value)}
                        fullWidth
                        required
                        margin="normal"
                    />

                    <TextField
                        label="Гарантійний внесок"
                        type="number"
                        value={guaranteeAmount}
                        onChange={(e) => setGuaranteeAmount(e.target.value)}
                        fullWidth
                        margin="normal"
                        helperText="Сума гарантійного внеску для участі в аукціоні"
                    />

                    <TextField
                        label="Статус"
                        select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        fullWidth
                        margin="normal"
                    >
                        {AUCTION_STATES.map((s) => (
                            <MenuItem key={s.value} value={s.value}>
                                {s.label}
                            </MenuItem>
                        ))}
                    </TextField>

                    <DateTimePicker
                        label="Дедлайн закритих ставок"
                        ampm={false}
                        autoOk
                        value={prebidDeadline}
                        onChange={setPrebidDeadline}
                        format="yyyy/MM/dd HH:mm"
                        margin="normal"
                        fullWidth
                        cancelLabel="Скасувати"
                        clearable
                    />

                    <DateTimePicker
                        label="Початок відкритих торгів"
                        ampm={false}
                        autoOk
                        value={openBiddingStartedAt}
                        onChange={setOpenBiddingStartedAt}
                        format="yyyy/MM/dd HH:mm"
                        margin="normal"
                        fullWidth
                        cancelLabel="Скасувати"
                        clearable
                    />

                    {/* Upload documents */}
                    {lotNumber && (
                        <AdminAuctionDocumentsUpload
                            config={config}
                            lotNumber={lotNumber}
                            onUploaded={() => alert("Документ завантажено")}
                        />
                    )}

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        disabled={loading}
                        style={{ marginTop: 24 }}
                    >
                        {loading
                            ? "Збереження..."
                            : isEdit
                                ? "Зберегти зміни"
                                : "Створити аукціон"}
                    </Button>
                </form>
            </MuiPickersUtilsProvider>
        </Paper>
    );
};

export default AdminAuctionForm;
