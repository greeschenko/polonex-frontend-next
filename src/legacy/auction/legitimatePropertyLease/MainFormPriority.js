import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import InputAdornment from "@material-ui/core/InputAdornment";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import MenuItem from "@material-ui/core/MenuItem";

import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "2em",
    },
    bottombtn: {
        paddingTop: "2em",
        textAlign: "right",
    },
    formControl: {
        margin: theme.spacing(1),
    },
}));

const sellingMethodList = {
    "legitimatePropertyLease-priorityEnglish": "legitimatePropertyLease-priorityEnglish",
    "legitimatePropertyLease-priorityEnglish-fast": "legitimatePropertyLease-priorityEnglish-fast",
    "legitimatePropertyLease-priorityEnglish-fast-manual": "legitimatePropertyLease-priorityEnglish-fast-manual",
    "legitimatePropertyLease-priorityEnglish-fast-auction-manual-qualification":
        "legitimatePropertyLease-priorityEnglish-fast-auction-manual-qualification",
    "legitimatePropertyLease-priorityEnglish-initial-auction": "legitimatePropertyLease-priorityEnglish-initial-auction",
    "legitimatePropertyLease-priorityEnglish-initial-auction-manual": "legitimatePropertyLease-priorityEnglish-initial-auction-manual",
    "legitimatePropertyLease-priorityEnglish-initial-qualification": "legitimatePropertyLease-priorityEnglish-initial-qualification",
    "legitimatePropertyLease-priorityEnglish-initial-qualification-prod":
        "legitimatePropertyLease-priorityEnglish-initial-qualification-prod",
};

const valuePeriodList = {
    month: {
        en_US: "Starting value per month",
        uk_UA: "Стартова вартість за місяць",
    },
    day: {
        en_US: "Starting value per day",
        uk_UA: "Стартова вартість за день",
    },
    hour: {
        en_US: "Starting value per hour",
        uk_UA: "Стартова вартість за годину",
    },
};

const parseISO8601Duration = (iso8601Duration) => {
    var iso8601DurationRegex = /P([\d]+)Y([\d]+)M([\d]+)D/;
    var matches = iso8601Duration.match(iso8601DurationRegex);

    return {
        years: matches[1] === undefined ? 0 : matches[1],
        months: matches[2] === undefined ? 0 : matches[2],
        days: matches[3] === undefined ? 0 : matches[3],
    };
};

export default function MainForm(props) {
    const classes = useStyles();

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [init, setInit] = React.useState(0);
    const [showPreviousAuctionId, setShowPreviousAuctionId] = React.useState(false);
    const [showDiscont, setShowDiscont] = React.useState(false);

    const [leaseDurationYear, setLeaseDurationYear] = React.useState(0);
    const [leaseDurationMonth, setLeaseDurationMonth] = React.useState(0);
    const [leaseDurationDay, setLeaseDurationDay] = React.useState(0);

    const [leaseDurationErr, setLeaseDurationErr] = React.useState("");

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    React.useEffect(() => {
        console.log(props.formdata.tenderAttempts);
        if (props.formdata.tenderAttempts > 1) {
            setShowPreviousAuctionId(true);
            if (props.formdata.discount.discount) {
                setShowDiscont(true);
            }
        } else {
            const name = "previousAuctionId";
            const updatePath = name.split(".");
            const [key] = updatePath;

            props.setFormdata({
                [key]: "",
            });

            props.setFormdataerrs({
                [key]: "",
            });
            setShowPreviousAuctionId(false);
            setShowDiscont(false);
        }
    }, [props.formdata.tenderAttempts]);

    React.useEffect(() => {
        if (props.formdata.leaseDuration != "" && leaseDurationYear == 0 && leaseDurationMonth == 0 && leaseDurationDay == 0) {
            var dur = parseISO8601Duration(props.formdata.leaseDuration);
            setLeaseDurationYear(dur.years);
            setLeaseDurationMonth(dur.months);
            setLeaseDurationDay(dur.days);
        }
    }, [props.formdata.leaseDuration]);

    React.useEffect(() => {
        const name = "leaseDuration";
        const updatePath = name.split(".");
        const [key] = updatePath;

        props.setFormdata({
            [key]: "P" + leaseDurationYear + "Y" + leaseDurationMonth + "M" + leaseDurationDay + "D",
        });
        setLeaseDurationErr("");
    }, [leaseDurationYear, leaseDurationMonth, leaseDurationDay]);

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        var requiredList = ["valuePeriod", "title.uk_UA", "description.uk_UA", "lotId", "auctionPeriod.startDate"];

        for (var prop in requiredList) {
            var e = requiredList[prop];
            var v = e.split(".").reduce((o, i) => o[i], props.formdata);
            if (v == "") {
                var updatePath = e.split(".");

                if (updatePath.length === 1) {
                    const [key] = updatePath;

                    props.setFormdataerrs({
                        [key]: "Поле обовʼязкове для заповнення",
                    });
                }

                if (updatePath.length >= 2) {
                    props.setFormdataerrs({
                        _path: updatePath,
                        _value: "Поле обовʼязкове для заповнення",
                    });
                }
                haserr = true;
            }
        }

        if (props.formdata.tenderAttempts > 1 && props.formdata.previousAuctionId == "") {
            const name = "previousAuctionId";
            const updatePath = name.split(".");
            const [key] = updatePath;

            props.setFormdataerrs({
                [key]: "Поле обовʼязкове при повторній публікації аукціону",
            });
            haserr = true;
        }

        /*if (parseFloat((props.formdata.value.amount / 100).toFixed(2)) > props.formdata.minimalStep.amount) {
            const name = "minimalStep.amount";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "величина кроку аукціону має бути не менша 1% від початкової вартості лоту",
            });
            haserr = true;
        }*/

        if (leaseDurationYear == 0 && leaseDurationMonth == 0 && leaseDurationDay == 0) {
            setLeaseDurationErr("Строк оренди має бути мінімум 1 день");
            haserr = true;
        }

        if (haserr) {
            return false;
        } else {
            props.setFormStep("item");
        }
    };

    React.useEffect(() => {
        const name = "auctionPeriod.startDate";

        const updatePath = name.split(".");

        if (selectedDate != null && selectedDate != "") {
            var date = selectedDate.toISOString();
            if (props.formdata.sellingMethod == "railwayCargo-english") {
                const datelist = date.split("T");
                date = datelist[0];
            }

            props.setFormdata({
                _path: updatePath,
                _value: date,
            });

            props.setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }

        console.log(selectedDate);
    }, [selectedDate]);

    React.useEffect(() => {
        if (selectedDate == null && props.formdata.auctionPeriod.startDate != "") {
            console.log("DATE DATE");
            console.log(new Date(props.formdata.auctionPeriod.startDate));
            setSelectedDate(new Date(props.formdata.auctionPeriod.startDate));
        }
    }, [props.formdata]);

    return (
        <div className={classes.root}>
            <div>
                {props.config.PROISTEST ? (
                    <TextField
                        id="sellingMethod"
                        name="sellingMethod"
                        margin="normal"
                        fullWidth
                        select
                        label="Тип процедури"
                        value={props.formdata.sellingMethod}
                        onChange={props.handleChange}
                        disabled={props.isUpdate}
                    >
                        {Object.keys(sellingMethodList).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {sellingMethodList[index]}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                ) : (
                    ""
                )}
                <TextField
                    margin="normal"
                    fullWidth
                    id="registryId"
                    name="registryId"
                    required
                    disabled
                    value={props.formdata.registryId}
                    onChange={props.handleChange}
                    label="Ідентифікатор об'єкта"
                    error={props.formdataerrs.registryId == "" ? false : true}
                    helperText={props.formdataerrs.registryId}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="title.uk_UA"
                    name="title.uk_UA"
                    required
                    value={props.formdata.title.uk_UA}
                    onChange={props.handleChange}
                    label="Назва аукціону"
                    error={props.formdataerrs.title.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.title.uk_UA}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="description.uk_UA"
                    name="description.uk_UA"
                    required
                    value={props.formdata.description.uk_UA}
                    onChange={props.handleChange}
                    label="Опис аукціону"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                    error={props.formdataerrs.description.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.description.uk_UA}
                />
                <Grid container spacing={4}>
                    <Grid xs={6} item>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="lotId"
                            name="lotId"
                            required
                            value={props.formdata.lotId}
                            onChange={props.handleChange}
                            label="Номер лота"
                            error={props.formdataerrs.lotId == "" ? false : true}
                            helperText={props.formdataerrs.lotId}
                        />
                    </Grid>
                    <Grid xs={6} item>
                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                            <DateTimePicker
                                margin="normal"
                                label="Дата проведення аукціону"
                                fullWidth
                                required
                                ampm={false}
                                autoOk={true}
                                disabled={props.isUpdate}
                                //inputVariant="outlined"
                                //value={null}
                                value={selectedDate}
                                onChange={handleDateChange}
                                format="yyyy/MM/dd HH:mm"
                                cancelLabel="Відміна"
                                error={props.formdataerrs.auctionPeriod.startDate == "" ? false : true}
                                helperText={props.formdataerrs.auctionPeriod.startDate}
                            />
                        </MuiPickersUtilsProvider>
                    </Grid>
                </Grid>
                <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                    <Grid md={4} item>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="leaseDurationYear"
                            name="leaseDurationYear"
                            required
                            value={leaseDurationYear}
                            onChange={(e) => {
                                setLeaseDurationYear(Number(e.target.value));
                            }}
                            onKeyUp={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            onClick={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            type="number"
                            label="Строк оренди, років"
                            error={leaseDurationErr == "" ? false : true}
                            helperText={leaseDurationErr}
                            onWheel={(e) => e.target.blur()}
                        />
                    </Grid>
                    <Grid md={4} item>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="leaseDurationMonth"
                            name="leaseDurationMonth"
                            required
                            value={leaseDurationMonth}
                            onChange={(e) => {
                                setLeaseDurationMonth(Number(e.target.value));
                            }}
                            onKeyUp={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            onClick={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            type="number"
                            label="Строк оренди, місяців"
                            onWheel={(e) => e.target.blur()}
                        />
                    </Grid>
                    <Grid md={4} item>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="leaseDurationDay"
                            name="leaseDurationDay"
                            required
                            value={leaseDurationDay}
                            onChange={(e) => {
                                setLeaseDurationDay(Number(e.target.value));
                            }}
                            onKeyUp={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            onClick={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            type="number"
                            label="Строк оренди, днів"
                            onWheel={(e) => e.target.blur()}
                        />
                    </Grid>
                </Grid>
                <TextField
                    id="valuePeriod"
                    name="valuePeriod"
                    margin="normal"
                    fullWidth
                    select
                    label="Стартова вартість за"
                    value={props.formdata.valuePeriod}
                    onChange={props.handleChange}
                    required
                    error={props.formdataerrs.valuePeriod == "" ? false : true}
                    helperText={props.formdataerrs.valuePeriod}
                >
                    {Object.keys(valuePeriodList).map((index) => {
                        return (
                            <MenuItem key={index} value={index}>
                                {valuePeriodList[index].uk_UA}
                            </MenuItem>
                        );
                    })}
                </TextField>
                <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                    <Grid xs={8} item>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="value.amount"
                            name="value.amount"
                            required
                            value={props.formdata.value.amount}
                            onChange={props.handleChange}
                            label="Стартова орендна плата за період"
                            type="number"
                            InputProps={{
                                endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                            }}
                            onKeyUp={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            onClick={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            onWheel={(e) => e.target.blur()}
                        />
                    </Grid>
                    <Grid xs={4} item>
                        <FormControlLabel
                            value={props.formdata.value.valueAddedTaxIncluded}
                            control={
                                <Checkbox
                                    id="value.valueAddedTaxIncluded"
                                    name="value.valueAddedTaxIncluded"
                                    value={props.formdata.value.valueAddedTaxIncluded}
                                    checked={props.formdata.value.valueAddedTaxIncluded}
                                    onChange={() => {
                                        const name = "value.valueAddedTaxIncluded";
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata.value.valueAddedTaxIncluded,
                                        });
                                    }}
                                    color="primary"
                                />
                            }
                            label="з ПДВ"
                            labelPlacement="end"
                        />
                    </Grid>
                </Grid>
                <FormControlLabel
                    value={props.formdata.valueAddedTaxCharged}
                    control={
                        <Checkbox
                            id="valueAddedTaxCharged"
                            name="valueAddedTaxCharged"
                            value={props.formdata.valueAddedTaxCharged}
                            checked={props.formdata.valueAddedTaxCharged}
                            onChange={() => {
                                const name = "valueAddedTaxCharged";
                                const updatePath = name.split(".");
                                props.setFormdata({
                                    _path: updatePath,
                                    _value: !props.formdata.valueAddedTaxCharged,
                                });
                            }}
                            color="primary"
                        />
                    }
                    label="На фінальну суму нараховується ПДВ"
                    labelPlacement="end"
                />
                <FormControlLabel
                    value={props.formdata.calcOnBookValue}
                    control={
                        <Checkbox
                            id="calcOnBookValue"
                            name="calcOnBookValue"
                            value={props.formdata.calcOnBookValue}
                            checked={props.formdata.calcOnBookValue}
                            onChange={() => {
                                const name = "calcOnBookValue";
                                const updatePath = name.split(".");
                                props.setFormdata({
                                    _path: updatePath,
                                    _value: !props.formdata.calcOnBookValue,
                                });
                            }}
                            color="primary"
                        />
                    }
                    label="Стартова орендна плата розрахована з урахуванням балансової вартості"
                    labelPlacement="end"
                />
                <Grid container spacing={4}>
                    <Grid xs={6} item>
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={8} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="minimalStep.amount"
                                    name="minimalStep.amount"
                                    required
                                    value={props.formdata.minimalStep.amount}
                                    onChange={props.handleChange}
                                    label="Розмір кроку аукціону"
                                    type="number"
                                    error={
                                        props.formdataerrs.minimalStep.amount == "1" || props.formdataerrs.minimalStep.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.minimalStep.amount == "1" || props.formdataerrs.minimalStep.amount == ""
                                            ? ""
                                            : props.formdataerrs.minimalStep.amount
                                    }
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                    }}
                                    onKeyUp={(e) => {
                                        if (e.target.value == 0) {
                                            e.target.select();
                                        }
                                    }}
                                    onClick={(e) => {
                                        if (e.target.value == 0) {
                                            e.target.select();
                                        }
                                    }}
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                            <Grid xs={4} item>
                                <FormControlLabel
                                    value={props.formdata.minimalStep.valueAddedTaxIncluded}
                                    control={
                                        <Checkbox
                                            disabled
                                            id="minimalStep.valueAddedTaxIncluded"
                                            name="minimalStep.valueAddedTaxIncluded"
                                            value={props.formdata.minimalStep.valueAddedTaxIncluded}
                                            checked={props.formdata.minimalStep.valueAddedTaxIncluded}
                                            onChange={() => {
                                                const name = "minimalStep.valueAddedTaxIncluded";
                                                const updatePath = name.split(".");
                                                props.setFormdata({
                                                    _path: updatePath,
                                                    _value: !props.formdata.minimalStep.valueAddedTaxIncluded,
                                                });
                                            }}
                                            color="primary"
                                        />
                                    }
                                    label="з ПДВ"
                                    labelPlacement="end"
                                />
                            </Grid>
                        </Grid>
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="currentTenantGuaranteeFee.amount"
                                    name="currentTenantGuaranteeFee.amount"
                                    required
                                    value={props.formdata.currentTenantGuaranteeFee.amount}
                                    onChange={props.handleChange}
                                    label="Гарантійний внесок чинного орендаря"
                                    type="number"
                                    error={
                                        props.formdataerrs.currentTenantGuaranteeFee.amount == "1" ||
                                            props.formdataerrs.currentTenantGuaranteeFee.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.currentTenantGuaranteeFee.amount == "1" ||
                                            props.formdataerrs.currentTenantGuaranteeFee.amount == ""
                                            ? ""
                                            : props.formdataerrs.currentTenantGuaranteeFee.amount
                                    }
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                    }}
                                    onKeyUp={(e) => {
                                        if (e.target.value == 0) {
                                            e.target.select();
                                        }
                                    }}
                                    onClick={(e) => {
                                        if (e.target.value == 0) {
                                            e.target.select();
                                        }
                                    }}
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                        </Grid>
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={8} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="registrationFee.amount"
                                    name="registrationFee.amount"
                                    value={props.formdata.registrationFee.amount}
                                    onChange={props.handleChange}
                                    label="Реєстраційний внесок"
                                    type="number"
                                    error={
                                        props.formdataerrs.registrationFee.amount == "1" || props.formdataerrs.registrationFee.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.registrationFee.amount == "1" || props.formdataerrs.registrationFee.amount == ""
                                            ? ""
                                            : props.formdataerrs.registrationFee.amount
                                    }
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                    }}
                                    onKeyUp={(e) => {
                                        if (e.target.value == 0) {
                                            e.target.select();
                                        }
                                    }}
                                    onClick={(e) => {
                                        if (e.target.value == 0) {
                                            e.target.select();
                                        }
                                    }}
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                            <Grid xs={4} item>
                                <FormControlLabel
                                    value={props.formdata.registrationFee.valueAddedTaxIncluded}
                                    control={
                                        <Checkbox
                                            disabled
                                            id="registrationFee.valueAddedTaxIncluded"
                                            name="registrationFee.valueAddedTaxIncluded"
                                            value={props.formdata.registrationFee.valueAddedTaxIncluded}
                                            checked={props.formdata.registrationFee.valueAddedTaxIncluded}
                                            onChange={() => {
                                                const name = "registrationFee.valueAddedTaxIncluded";
                                                const updatePath = name.split(".");
                                                props.setFormdata({
                                                    _path: updatePath,
                                                    _value: !props.formdata.registrationFee.valueAddedTaxIncluded,
                                                });
                                            }}
                                            color="primary"
                                        />
                                    }
                                    label="з ПДВ"
                                    labelPlacement="end"
                                />
                            </Grid>
                        </Grid>
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={8} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="guarantee.amount"
                                    name="guarantee.amount"
                                    value={props.formdata.guarantee.amount}
                                    onChange={props.handleChange}
                                    label="Гарантійний внесок"
                                    type="number"
                                    error={
                                        props.formdataerrs.guarantee.amount == "1" || props.formdataerrs.guarantee.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.guarantee.amount == "1" || props.formdataerrs.guarantee.amount == ""
                                            ? ""
                                            : props.formdataerrs.guarantee.amount
                                    }
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                    }}
                                    onKeyUp={(e) => {
                                        if (e.target.value == 0) {
                                            e.target.select();
                                        }
                                    }}
                                    onClick={(e) => {
                                        if (e.target.value == 0) {
                                            e.target.select();
                                        }
                                    }}
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                            <Grid xs={4} item>
                                <FormControlLabel
                                    value={props.formdata.guarantee.valueAddedTaxIncluded}
                                    control={
                                        <Checkbox
                                            disabled
                                            id="guarantee.valueAddedTaxIncluded"
                                            name="guarantee.valueAddedTaxIncluded"
                                            value={props.formdata.guarantee.valueAddedTaxIncluded}
                                            checked={props.formdata.guarantee.valueAddedTaxIncluded}
                                            onChange={() => {
                                                const name = "guarantee.valueAddedTaxIncluded";
                                                const updatePath = name.split(".");
                                                props.setFormdata({
                                                    _path: updatePath,
                                                    _value: !props.formdata.guarantee.valueAddedTaxIncluded,
                                                });
                                            }}
                                            color="primary"
                                        />
                                    }
                                    label="з ПДВ"
                                    labelPlacement="end"
                                />
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid xs={6} item>
                        {
                            //<TextField
                            //margin="normal"
                            //fullWidth
                            //id="auctionPeriod.startDate"
                            //name="auctionPeriod.startDate"
                            //required
                            //value={props.formdata.auctionPeriod.startDate}
                            //onChange={props.handleChange}
                            //label="Дата та час проведення аукціону"
                            ///>
                        }

                        <TextField
                            id="tenderAttempts"
                            name="tenderAttempts"
                            margin="normal"
                            fullWidth
                            select
                            label="Лот виставляється"
                            value={props.formdata.tenderAttempts}
                            onChange={props.handleChange}
                        >
                            <MenuItem value={1}>Вперше</MenuItem>
                            <MenuItem value={2}>Вдруге</MenuItem>
                            <MenuItem value={3}>Втретє</MenuItem>
                            <MenuItem value={4}>Вчетверте</MenuItem>
                            <MenuItem value={5}>5й раз</MenuItem>
                            <MenuItem value={6}>6й раз</MenuItem>
                            <MenuItem value={7}>7й раз</MenuItem>
                            <MenuItem value={8}>8й раз</MenuItem>
                            <MenuItem value={9}>9й раз</MenuItem>
                            <MenuItem value={10}>10й раз</MenuItem>
                        </TextField>
                        {/*<TextField
                            id="minNumberOfQualifiedBids"
                            name="minNumberOfQualifiedBids"
                            margin="normal"
                            fullWidth
                            select
                            label="Мінімальна кількість заяв"
                            value={props.formdata.minNumberOfQualifiedBids}
                            onChange={props.handleChange}
                        >
                            <MenuItem value={1}>1</MenuItem>
                            <MenuItem value={2}>2</MenuItem>
                        </TextField>*/}
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            style={{ display: showPreviousAuctionId ? "block" : "none" }}
                            id="previousAuctionId"
                            name="previousAuctionId"
                            value={props.formdata.previousAuctionId}
                            onChange={props.handleChange}
                            label="Номер попереднього аукціону"
                            error={props.formdataerrs.previousAuctionId == "" ? false : true}
                            helperText={props.formdataerrs.previousAuctionId}
                        />
                        <FormControlLabel
                            value={props.formdata.discount.discount}
                            style={{ display: showPreviousAuctionId ? "block" : "none" }}
                            control={
                                <Checkbox
                                    id="discount.discount"
                                    name="discount.discount"
                                    value={props.formdata.discount.discount}
                                    checked={props.formdata.discount.discount}
                                    onChange={() => {
                                        const name = "discount.discount";
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata.discount.discount,
                                        });
                                        setShowDiscont(!showDiscont);
                                    }}
                                    color="primary"
                                />
                            }
                            label="додати знижку"
                            labelPlacement="end"
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            type="number"
                            style={{ display: showDiscont ? "block" : "none" }}
                            id="discount.previousAuctionValue.amount"
                            name="discount.previousAuctionValue.amount"
                            value={props.formdata.discount.previousAuctionValue.amount}
                            onChange={props.handleChange}
                            label="Стартова вартість попереднього аукціону"
                            onKeyUp={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            onClick={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            onWheel={(e) => e.target.blur()}
                        //error={props.formdataerrs.discount.previousAuctionValue.amount == "" ? false : true}
                        //helperText={
                        //props.formdataerrs.discount.previousAuctionValue.amount == 0
                        //? ""
                        //: props.formdataerrs.discount.previousAuctionValue.amount
                        //}
                        />
                        <FormControlLabel
                            value={props.formdata.discount.previousAuctionValue.valueAddedTaxIncluded}
                            style={{ display: showDiscont ? "block" : "none" }}
                            control={
                                <Checkbox
                                    id="discount.previousAuctionValue.valueAddedTaxIncluded"
                                    name="discount.previousAuctionValue.valueAddedTaxIncluded"
                                    value={props.formdata.discount.previousAuctionValue.valueAddedTaxIncluded}
                                    checked={props.formdata.discount.previousAuctionValue.valueAddedTaxIncluded}
                                    onChange={() => {
                                        const name = "discount.previousAuctionValue.valueAddedTaxIncluded";
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata.discount.previousAuctionValue.valueAddedTaxIncluded,
                                        });
                                    }}
                                    color="primary"
                                />
                            }
                            label="з ПДВ"
                            labelPlacement="end"
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            type="number"
                            style={{ display: showDiscont ? "block" : "none" }}
                            id="discount.discountPercent"
                            name="discount.discountPercent"
                            value={props.formdata.discount.discountPercent}
                            onChange={props.handleChange}
                            label="Розмір знижки від попереднього аукціону, %"
                            onKeyUp={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            onClick={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            onWheel={(e) => e.target.blur()}
                        //error={props.formdataerrs.discount.discountPercent == "" ? false : true}
                        //helperText={props.formdataerrs.discount.discountPercent == 0 ? "" : props.formdataerrs.discount.discountPercent}
                        />
                    </Grid>
                </Grid>
                <TextField
                    margin="normal"
                    fullWidth
                    id="accessDetails.uk_UA"
                    name="accessDetails.uk_UA"
                    value={props.formdata.accessDetails.uk_UA}
                    onChange={props.handleChange}
                    label="Порядок ознайомлення з майном, час і місце проведення огляду об’єкта"
                    variant="outlined"
                    rows={2}
                    multiline
                    rowsMax={6}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="x_additionalInformation.uk_UA"
                    name="x_additionalInformation.uk_UA"
                    value={props.formdata.x_additionalInformation.uk_UA}
                    onChange={props.handleChange}
                    label="Додаткові відомості"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                    error={props.formdataerrs.x_additionalInformation.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.x_additionalInformation.uk_UA}
                />
            </div>
            <FormControlLabel
                value={props.formdata.martialLawDisclaimer}
                control={
                    <Checkbox
                        id="martialLawDisclaimer"
                        name="martialLawDisclaimer"
                        value={props.formdata.martialLawDisclaimer}
                        checked={props.formdata.martialLawDisclaimer}
                        onChange={() => {
                            const name = "martialLawDisclaimer";
                            const updatePath = name.split(".");
                            props.setFormdata({
                                _path: updatePath,
                                _value: !props.formdata.martialLawDisclaimer,
                            });
                        }}
                        color="primary"
                    />
                }
                label="Строк оренди - 12 місяців після припинення чи скасування воєнного стану (виключно для оренди державного майна)"
                labelPlacement="end"
            />
            <div className={classes.bottombtn}>
                <Btn onClick={handleNext} variant="outlined" color="default">
                    Далі
                </Btn>
            </div>
        </div>
    );
}
