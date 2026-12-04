import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Grid,
    Button,
    CircularProgress,
    Typography,
} from "@material-ui/core";
import Btn from "../components/Btn.js";

const durationUnitList = {
    b_day: "робочих днів",
    c_day: "календарних днів",
    hour: "годин",
    minute: "хвилин",
    second: "секунд",
};

export default function ChainDurationDialog(props) {
    const entity = props.data?.relatedEntities?.[0];

    const chainId =
        entity?.type === "sanctionedAuction_chain"
            ? (entity.url || "").split("/").pop()
            : null;

    const [open, setOpen] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState(null);

    const [formdata, setFormdata] = React.useState(null);

    React.useEffect(() => {
        if (!chainId) return;

        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);

                const res = await fetch(
                    `/api/cdb3/jobber/chains/timelines/${chainId}`
                );

                const json = await res.json();

                if (json.errors) {
                    setError(JSON.stringify(json.errors));
                    return;
                }

                const extraSpecs = json?.data?.extraSpecs;
                const procedureCount = extraSpecs?.length ?? 2;

                const getDuration = (index) => {
                    const d =
                        extraSpecs?.[index]?.periods?.[0]?.duration?.[0];

                    return {
                        quantity: d?.quantity ?? 0,
                        unit: d?.unit ?? "c_day",
                    };
                };

                const getDutchStepQuantity = (index, fallback) => {
                    return extraSpecs?.[index]?.dutchStep?.dutchStepQuantity ?? fallback;
                };

                var newExtraSpecs = [
                    {
                        periods: [
                            {
                                periodName: "auctionPeriod",
                                startDate: null,
                            },
                        ],
                    },
                    {
                        periods: [
                            {
                                periodName: "tenderPeriod",
                                duration: [getDuration(1)],
                            },
                        ],
                    },
                ];

                if (procedureCount > 2) {
                    newExtraSpecs.push({
                        periods: [
                            {
                                periodName: "tenderPeriod",
                                duration: [getDuration(2)],
                            },
                        ],
                        dutchStep: { dutchStepQuantity: getDutchStepQuantity(2, 50) },
                    });
                }

                if (procedureCount > 3) {
                    newExtraSpecs.push({
                        periods: [
                            {
                                periodName: "tenderPeriod",
                                duration: [getDuration(3)],
                            },
                        ],
                        dutchStep: { dutchStepQuantity: getDutchStepQuantity(3, 99) },
                    });
                }

                setFormdata({ extraSpecs: newExtraSpecs });
            } catch (e) {
                setError(e.message || "Unknown error");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [chainId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const path = name.split(".");
        const newData = { ...formdata };

        let ref = newData;
        for (let i = 0; i < path.length - 1; i++) {
            ref = ref[path[i]];
        }

        ref[path[path.length - 1]] = Number(value) || value;

        setFormdata(newData);
    };

    const handleSave = () => {
        fetch(`/api/cdb3/jobber/chains/dur/${chainId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            body: JSON.stringify({
                extraSpecs: formdata.extraSpecs,
            }),
        })
            .then((res) => res.json())
            .then((res) => {
                if (res.errors) {
                    alert("Error: " + JSON.stringify(res.errors));
                } else {
                    alert("Оновлено успішно");
                    window.location.reload();
                    setOpen(false);
                }
            })
            .catch((err) => alert(err.message));
    };

    return (
        <>
            {props.data.tenderAttempts < 4 && (
                <Btn
                    fullWidth
                    variant="outlined"
                    color="primary"
                    onClick={() => setOpen(true)}
                >
                    Редагувати періоди аукціонів
                </Btn>
            )}

            <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
                <DialogTitle>Редагування періодів</DialogTitle>

                <DialogContent>

                    {/* 🔥 LOADING */}
                    {loading && (
                        <div style={{ display: "flex", justifyContent: "center", padding: "2em" }}>
                            <CircularProgress size={28} />
                        </div>
                    )}

                    {/* ❌ ERROR */}
                    {error && (
                        <Typography style={{ color: "red" }}>
                            {error}
                        </Typography>
                    )}

                    {/* ❗ NO DATA YET */}
                    {!loading && !formdata && !error && (
                        <Typography>Немає даних</Typography>
                    )}

                    {/* ✅ FORM */}
                    {!loading && formdata && (
                        <>
                            <div style={{ paddingLeft: "1em" }}>
                                <Grid container spacing={4}>
                                    <Grid item sm={9}>
                                        <TextField
                                            fullWidth
                                            name="extraSpecs.1.periods.0.duration.0.quantity"
                                            value={
                                                formdata.extraSpecs[1]
                                                    .periods[0]
                                                    .duration[0]
                                                    .quantity
                                            }
                                            onChange={handleChange}
                                            label="Тривалість першого повторного аукціону"
                                            type="number"
                                            disabled={props.data.tenderAttempts > 1}
                                        />
                                    </Grid>

                                    <Grid item sm={3}>
                                        <TextField
                                            fullWidth
                                            select
                                            name="extraSpecs.1.periods.0.duration.0.unit"
                                            value={
                                                formdata.extraSpecs[1]
                                                    .periods[0]
                                                    .duration[0]
                                                    .unit
                                            }
                                            onChange={handleChange}
                                            disabled={props.data.tenderAttempts > 1}
                                        >
                                            {Object.keys(durationUnitList).map((key) => (
                                                <MenuItem key={key} value={key}>
                                                    {durationUnitList[key]}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </Grid>
                                </Grid>
                            </div>

                            <div style={{ paddingLeft: "1em", marginTop: "1em" }}>
                                <Grid container spacing={4}>
                                    <Grid item sm={9}>
                                        <TextField
                                            fullWidth
                                            name="extraSpecs.2.periods.0.duration.0.quantity"
                                            value={
                                                formdata.extraSpecs[2]
                                                    .periods[0]
                                                    .duration[0]
                                                    .quantity
                                            }
                                            onChange={handleChange}
                                            label="Тривалість другого повторного аукціону"
                                            type="number"
                                            disabled={props.data.tenderAttempts > 2}
                                        />
                                    </Grid>

                                    <Grid item sm={3}>
                                        <TextField
                                            fullWidth
                                            select
                                            name="extraSpecs.2.periods.0.duration.0.unit"
                                            value={
                                                formdata.extraSpecs[2]
                                                    .periods[0]
                                                    .duration[0]
                                                    .unit
                                            }
                                            onChange={handleChange}
                                            disabled={props.data.tenderAttempts > 2}
                                        >
                                            {Object.keys(durationUnitList).map((key) => (
                                                <MenuItem key={key} value={key}>
                                                    {durationUnitList[key]}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </Grid>
                                </Grid>
                                <Grid container spacing={4} style={{ marginTop: "0.5em" }}>
                                    <Grid item sm={12}>
                                        <TextField
                                            fullWidth
                                            name="extraSpecs.2.dutchStep.dutchStepQuantity"
                                            value={
                                                formdata.extraSpecs[2].dutchStep
                                                    ? formdata.extraSpecs[2].dutchStep.dutchStepQuantity
                                                    : 50
                                            }
                                            onChange={handleChange}
                                            label="Кількість кроків голландського раунду"
                                            type="number"
                                            inputProps={{ min: 1, max: 99 }}
                                            disabled={props.data.tenderAttempts > 2}
                                        />
                                    </Grid>
                                </Grid>
                            </div>

                            {formdata.extraSpecs.length > 3 && (
                            <div style={{ paddingLeft: "1em", marginTop: "1em" }}>
                                <Grid container spacing={4}>
                                    <Grid item sm={9}>
                                        <TextField
                                            fullWidth
                                            name="extraSpecs.3.periods.0.duration.0.quantity"
                                            value={
                                                formdata.extraSpecs[3]
                                                    .periods[0]
                                                    .duration[0]
                                                    .quantity
                                            }
                                            onChange={handleChange}
                                            label="Тривалість третього повторного аукціону"
                                            type="number"
                                            disabled={props.data.tenderAttempts > 3}
                                        />
                                    </Grid>

                                    <Grid item sm={3}>
                                        <TextField
                                            fullWidth
                                            select
                                            name="extraSpecs.3.periods.0.duration.0.unit"
                                            value={
                                                formdata.extraSpecs[3]
                                                    .periods[0]
                                                    .duration[0]
                                                    .unit
                                            }
                                            onChange={handleChange}
                                            disabled={props.data.tenderAttempts > 3}
                                        >
                                            {Object.keys(durationUnitList).map((key) => (
                                                <MenuItem key={key} value={key}>
                                                    {durationUnitList[key]}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </Grid>
                                </Grid>
                                <Grid container spacing={4} style={{ marginTop: "0.5em" }}>
                                    <Grid item sm={12}>
                                        <TextField
                                            fullWidth
                                            name="extraSpecs.3.dutchStep.dutchStepQuantity"
                                            value={
                                                formdata.extraSpecs[3].dutchStep
                                                    ? formdata.extraSpecs[3].dutchStep.dutchStepQuantity
                                                    : 99
                                            }
                                            onChange={handleChange}
                                            label="Кількість кроків голландського раунду"
                                            type="number"
                                            inputProps={{ min: 1, max: 99 }}
                                            disabled={props.data.tenderAttempts > 3}
                                        />
                                    </Grid>
                                </Grid>
                            </div>
                            )}
                        </>
                    )}
                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setOpen(false)}>
                        Скасувати
                    </Button>
                    <Button
                        onClick={handleSave}
                        color="primary"
                        variant="contained"
                        disabled={loading || !formdata}
                    >
                        Зберегти
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
