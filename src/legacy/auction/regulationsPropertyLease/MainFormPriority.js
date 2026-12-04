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

import ShedulePerionds from "./ShedulePerionds.js";

import MuiAlert from "@material-ui/lab/Alert";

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

const hoursByList = {
    day: "на день",
    week: "на тиждень",
    month: "на місяць",
};

const daysByList = {
    week: "на тиждень",
    month: "на місяць",
};

const sellingMethodList = {
    "regulationsPropertyLease-priorityEnglish": "regulationsPropertyLease-priorityEnglish",
    "regulationsPropertyLease-priorityEnglish-ultra-fast": "regulationsPropertyLease-priorityEnglish-ultra-fast",
    "regulationsPropertyLease-priorityEnglish-fast": "regulationsPropertyLease-priorityEnglish-fast",
    "regulationsPropertyLease-priorityEnglish-fast-manual": "regulationsPropertyLease-priorityEnglish-fast-manual",
    "regulationsPropertyLease-priorityEnglish-fast-auction-manual-qualification": "regulationsPropertyLease-priorityEnglish-fast-auction-manual-qualification",
    "regulationsPropertyLease-priorityEnglish-fast-auction-prod": "regulationsPropertyLease-priorityEnglish-fast-auction-prod",
    "regulationsPropertyLease-priorityEnglish-initial-auction": "regulationsPropertyLease-priorityEnglish-initial-auction",
    "regulationsPropertyLease-priorityEnglish-initial-auction-manual": "regulationsPropertyLease-priorityEnglish-initial-auction-manual",
    "regulationsPropertyLease-priorityEnglish-initial-qualification": "regulationsPropertyLease-priorityEnglish-initial-qualification",
    "regulationsPropertyLease-priorityEnglish-initial-qualification-prod": "regulationsPropertyLease-priorityEnglish-initial-qualification-prod",
};

const saleTypeList = {
    landSale: {
        en_US: null,
        uk_UA: "Продаж земельних ділянок",
    },
    superficiesSale: {
        en_US: null,
        uk_UA: "Продаж прав суперфіцію",
    },
    emphyteusisSale: {
        en_US: null,
        uk_UA: "Продаж прав емфітевзису",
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

        console.log([leaseDurationYear, leaseDurationMonth, leaseDurationDay]);

        props.setFormdata({
            [key]: "P" + Number(leaseDurationYear) + "Y" + Number(leaseDurationMonth) + "M" + Number(leaseDurationDay) + "D",
        });
        setLeaseDurationErr("");
    }, [leaseDurationYear, leaseDurationMonth, leaseDurationDay]);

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

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        var requiredList = [
            "valuePeriod",
            "title.uk_UA",
            "description.uk_UA",
            //"leaseType",
            "lotId",
            "value.amount",
            "minimalStep.amount",
            "guarantee.amount",
            "currentTenantGuaranteeFee.amount",
            "tenderAttempts",
            "x_documentRequirements.uk_UA",
        ];

        if (!props.formdata.isPerishable) {
            requiredList.push("auctionPeriod.startDate");
        }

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

        if (props.formdata.tenderAttempts > 1) {
            var re = /^RL[EDP][0-9]{3}-UA-[0-9]{8}-[0-9]{5}$/;

            if (!re.test(props.formdata.previousAuctionId)) {
                const name = "previousAuctionId";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "Значення має відповідати формату RLE000-UA-YYYYMMDD-00000/UA-PS-YYYY-MM-DD-000000-0.",
                });
                haserr = true;
            }
        }

        if (parseFloat((props.formdata.value.amount / 100).toFixed(2)) > props.formdata.minimalStep.amount) {
            const name = "minimalStep.amount";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "величина кроку аукціону має бути не менша 1% від початкової вартості лоту",
            });
            haserr = true;
        }

        if (leaseDurationYear == 0 && leaseDurationMonth == 0 && leaseDurationDay == 0) {
            setLeaseDurationErr("Строк оренди має бути мінімум 1 день");
            haserr = true;
        }

        if (haserr) {
            return false;
        }

        props.setFormStep("item");
        setTimeout(function() {
            window.scrollTo(0, 0);
        }, 300);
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
                                    label="Стартова ціна"
                                    type="number"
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
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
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
                            <Grid xs={12} item>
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
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                        </Grid>
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="guarantee.amount"
                                    name="guarantee.amount"
                                    value={props.formdata.guarantee.amount}
                                    onChange={props.handleChange}
                                    label="Гарантійний внесок"
                                    type="number"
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
                                    required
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
                                    onWheel={(e) => e.target.blur()}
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
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="registrationFee.amount"
                                    name="registrationFee.amount"
                                    value={props.formdata.registrationFee.amount}
                                    onChange={props.handleChange}
                                    label="Реєстраційний внесок"
                                    type="number"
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
                                    onWheel={(e) => e.target.blur()}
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

                        {props.formdata.isPerishable ? (
                            <MuiAlert className={classes.alert} severity="info" elevation={0} variant="outlined">
                                Увага! Дата аукціону буде запланована автоматично: через 1 повний робочий день з моменту публікації
                                <br />
                                Класифікатори об'єкту продажу будуть обмежені наступними групами:
                                <br />
                                03000000-1 – Сільськогосподарська, фермерська продукція, продукція рибальства, лісівництва та супутня
                                продукція
                                <br />
                                15000000-8 – Продукти харчування, напої, тютюн та супутня продукція та всіх вкладених
                                <br />
                            </MuiAlert>
                        ) : (
                            ""
                        )}

                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                            <DateTimePicker
                                margin="normal"
                                label="Дата проведення аукціону"
                                fullWidth
                                required
                                ampm={false}
                                autoOk={true}
                                disabled={props.formdata.isPerishable}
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
                        {
                            <TextField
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
                            </TextField>
                        }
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
                            error={props.formdataerrs.discount.previousAuctionValue.amount == "" ? false : true}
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
                            helperText={
                                props.formdataerrs.discount.previousAuctionValue.amount == 0
                                    ? ""
                                    : props.formdataerrs.discount.previousAuctionValue.amount
                            }
                            onWheel={(e) => e.target.blur()}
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
                            label="Розмір знижки від попереднього аукціону, %"
                            error={props.formdataerrs.discount.discountPercent == "" ? false : true}
                            helperText={props.formdataerrs.discount.discountPercent == 0 ? "" : props.formdataerrs.discount.discountPercent}
                            onWheel={(e) => e.target.blur()}
                        />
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
                    margin="normal"
                    fullWidth
                    id="accessDetails.uk_UA"
                    name="accessDetails.uk_UA"
                    value={props.formdata.accessDetails.uk_UA}
                    onChange={props.handleChange}
                    label="Порядок та можливий час ознайомлення з лотом"
                    variant="outlined"
                    rows={2}
                    multiline
                    rowsMax={6}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    required
                    id="x_documentRequirements.uk_UA"
                    name="x_documentRequirements.uk_UA"
                    value={props.formdata.x_documentRequirements.uk_UA}
                    onChange={props.handleChange}
                    label="Перелік та вимоги до оформлення документів"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                    error={props.formdataerrs.x_documentRequirements.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.x_documentRequirements.uk_UA}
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
                <p>Пропонований графік оренди</p>
                <div style={{ paddingLeft: "1em" }}>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="schedule.hoursBy.value"
                        name="schedule.hoursBy.value"
                        value={props.formdata.schedule && props.formdata.schedule.hoursBy ? props.formdata.schedule.hoursBy.value : ""}
                        type="number"
                        onChange={props.handleChange}
                        label="Годин"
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
                    //error={props.formdataerrs.schedule.hoursBy.value == "" ? false : true}
                    //helperText={
                    //props.formdataerrs.schedule.hoursBy.value != 0
                    //? props.formdataerrs.schedule.hoursBy.value
                    //: ""
                    //}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="schedule.hoursBy.by"
                        name="schedule.hoursBy.by"
                        select
                        value={props.formdata.schedule && props.formdata.schedule.hoursBy ? props.formdata.schedule.hoursBy.by : ""}
                        onChange={props.handleChange}
                        label="За період"
                    //error={props.formdataerrs.schedule.hoursBy.by == "" ? false : true}
                    //helperText={props.formdataerrs.schedule.hoursBy.by}
                    >
                        {Object.keys(hoursByList).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {hoursByList[index]}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="schedule.daysBy.value"
                        name="schedule.daysBy.value"
                        value={props.formdata.schedule && props.formdata.schedule.daysBy ? props.formdata.schedule.daysBy.value : ""}
                        type="number"
                        onChange={props.handleChange}
                        label="Днів"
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
                    //error={props.formdataerrs.schedule.daysBy.value == "" ? false : true}
                    //helperText={
                    //props.formdataerrs.schedule.daysBy.value != 0 ? props.formdataerrs.schedule.daysBy.value : ""
                    //}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="schedule.daysBy.by"
                        name="schedule.daysBy.by"
                        select
                        value={props.formdata.schedule && props.formdata.schedule.daysBy ? props.formdata.schedule.daysBy.by : ""}
                        onChange={props.handleChange}
                        label="За період"
                    //error={props.formdataerrs.schedule.daysBy.by == "" ? false : true}
                    //helperText={props.formdataerrs.schedule.daysBy.by}
                    >
                        {Object.keys(daysByList).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {daysByList[index]}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                    <ShedulePerionds
                        formdata={props.formdata}
                        formdataerrs={props.formdataerrs}
                        setFormdata={props.setFormdata}
                        setFormdataerrs={props.setFormdataerrs}
                        initialState={props.initialState}
                        handleChange={props.handleChange}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="schedule.other"
                        name="schedule.other"
                        value={props.formdata.schedule && props.formdata.schedule.other}
                        onChange={props.handleChange}
                        label="Інший графік використання"
                    //error={props.formdataerrs.schedule.other == "" ? false : true}
                    //helperText={props.formdataerrs.schedule.other != 0 ? props.formdataerrs.schedule.other : ""}
                    />
                </div>
            </div>
            <div className={classes.bottombtn}>
                <Btn onClick={handleNext} variant="outlined" color="default">
                    Далі
                </Btn>
            </div>
        </div>
    );
}
