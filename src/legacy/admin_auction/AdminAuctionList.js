import React, { useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TablePagination,
    Paper,
    Button,
    TextField,
    Chip,
} from "@material-ui/core";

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

/**
 * Формат дати (Київ)
 */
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

const AdminAuctionList = (props) => {
    const [auctions, setAuctions] = useState([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);

    const fetchAuctions = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            params.append("limit", rowsPerPage);
            params.append("offset", page * rowsPerPage);
            params.append("search", search);
            params.append("state", "all");

            const res = await fetch(
                `/api/adminauction/all?${params.toString()}`,
                {
                    headers: {
                        id: "1", // TODO auth
                    },
                }
            );

            const data = await res.json();
            setAuctions(data?.data || []);
            setTotal(data?.count || 0);
        } catch (err) {
            console.error("Помилка завантаження аукціонів:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAuctions();
    }, [page, rowsPerPage, search]);

    /**
     * Відкриття аукціону в новій вкладці
     */
    const handleRowClick = (auction) => {
        if (!auction.lot_number) return;

        const url = `/site/cdb3/auctions/${auction.lot_number}`;
        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <Paper style={{ padding: 16 }}>
            {/* === Пошук === */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: 16,
                    width: "100%",
                }}
            >
                <TextField
                    label="Пошук"
                    variant="outlined"
                    size="small"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ flexGrow: 1, marginRight: 16 }}
                />
                <Button
                    variant="contained"
                    color="primary"
                    onClick={fetchAuctions}
                    disabled={loading}
                >
                    Пошук
                </Button>
            </div>

            {/* === Створення === */}
            {props.config?.PROUSERROLE === "admin" && (
                <div
                    style={{
                        marginBottom: 16,
                        display: "flex",
                        justifyContent: "flex-end",
                    }}
                >
                    <Button
                        variant="outlined"
                        size="small"
                        color="primary"
                        onClick={() =>
                            props.setPage("polonexauctionscreate")
                        }
                    >
                        Створити аукціон
                    </Button>
                </div>
            )}

            {/* === Таблиця === */}
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Номер лота</TableCell>
                        <TableCell>Назва</TableCell>
                        <TableCell>Стартова ціна</TableCell>
                        <TableCell>Крок</TableCell>
                        <TableCell>Гарантійний внесок</TableCell>
                        <TableCell>Статус</TableCell>
                        <TableCell>Відкриття пропозицій</TableCell>
                        <TableCell>Початок торгів</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {auctions.length === 0 && !loading && (
                        <TableRow>
                            <TableCell colSpan={8} align="center">
                                Аукціони не знайдені
                            </TableCell>
                        </TableRow>
                    )}

                    {auctions.map((auction) => (
                        <TableRow
                            key={auction.ID}
                            hover
                            onClick={() => handleRowClick(auction)}
                            style={{ cursor: "pointer" }}
                        >
                            <TableCell>
                                {auction.lot_number || "—"}
                            </TableCell>
                            <TableCell>
                                {auction.title || "—"}
                            </TableCell>
                            <TableCell>
                                {auction.start_price}
                            </TableCell>
                            <TableCell>
                                {auction.min_increment}
                            </TableCell>
                            <TableCell>
                                {auction.guarantee_amount ?? "—"}
                            </TableCell>
                            <TableCell>
                                <Chip
                                    size="small"
                                    label={
                                        AUCTION_STATE_LABELS[auction.state] ||
                                        auction.state
                                    }
                                    color={
                                        AUCTION_STATE_COLORS[auction.state] ||
                                        "default"
                                    }
                                />
                            </TableCell>
                            <TableCell>
                                {formatDate(auction.prebid_deadline)}
                            </TableCell>
                            <TableCell>
                                {formatDate(
                                    auction.open_bidding_started_at
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {/* === Пагінація === */}
            <TablePagination
                component="div"
                count={total}
                page={page}
                onPageChange={(_, newPage) => setPage(newPage)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));
                    setPage(0);
                }}
                labelRowsPerPage="Рядків на сторінці"
            />
        </Paper>
    );
};

export default AdminAuctionList;
