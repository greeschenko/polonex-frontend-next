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

import MuiAlert from "@material-ui/lab/Alert";

import { addDays, isWeekend } from 'date-fns'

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

const durationUnitList = {
    b_day: "робочих днів",
    c_day: "календарних днів",
    hour: "годин",
    minute: "хвилин",
    second: "секунд",
};

const pipelineMethodList = {
    "sanctionedAuctionChain": "sanctionedAuctionChain",
    "sanctionedAuctionChain-fast": "sanctionedAuctionChain-fast",
    "sanctionedAuctionChain-manual": "sanctionedAuctionChain-manual",
    "sanctionedAuctionChain-ultrafast": "sanctionedAuctionChain-ultrafast",
    "sanctionedAuctionChain-fast-prod": "sanctionedAuctionChain-fast-prod",
    "sanctionedAuctionChain-fast-prod-fast-first": "sanctionedAuctionChain-fast-prod-fast-first",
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

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    React.useEffect(() => {
        console.log(props.formdata.initialProps.tenderAttempts);
        if (props.formdata.initialProps.tenderAttempts > 1) {
            setShowPreviousAuctionId(true);
            if (props.formdata.initialProps.discount.discount) {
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
    }, [props.formdata.initialProps.tenderAttempts]);

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        var requiredList = [
            "pipelineMethod",
            "initialProps.title.uk_UA",
            "initialProps.description.uk_UA",
            "initialProps.lotId",
            "initialProps.value.amount",
            "initialProps.minimalStep.amount",
            "initialProps.guarantee.amount",
            "initialProps.tenderAttempts",
            //"initialProps.accessDetails.uk_UA",
        ];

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

        if (haserr) {
            return false;
        }

        props.setFormStep("item");
        setTimeout(function() {
            window.scrollTo(0, 0);
        }, 300);
    };

    function dateIsValid(date) {
        return !Number.isNaN(new Date(date).getTime());
    }

    React.useEffect(() => {
        const name = "extraSpecs.0.periods.0.startDate"
        const updatePath = name.split(".")

        if (selectedDate && dateIsValid(selectedDate)) {
            props.setFormdata({
                _path: updatePath,
                _value: selectedDate.toISOString(),
            })

            props.setFormdataerrs({
                _path: updatePath,
                _value: "",
            })
        }

        console.log(selectedDate)
    }, [selectedDate])

    const HOLIDAYS = [
        '2026-01-01',
        '2026-01-07',
        '2026-03-08',
        '2026-05-01',
    ]

    const isHoliday = (date) => {
        const formatted = date.toISOString().split('T')[0]
        return HOLIDAYS.includes(formatted)
    }

    function getAuctionStartDateConstraints(formdata) {
        const pipelineMethod = formdata.pipelineMethod

        if (pipelineMethod !== "sanctionedAuctionChain") {
            return {
                disablePast: true,
            }
        }

        const amount = Number(formdata.initialProps.value?.amount || 0)
        const isHighAmount = amount >= 250_000_000

        const minDays = isHighAmount ? 60 : 25
        const maxDays = isHighAmount ? 90 : 35

        const now = new Date()
        now.setHours(0, 0, 0, 0)

        const minDate = addDays(new Date(now), minDays)
        minDate.setHours(0, 0, 0, 0)

        const maxDate = addDays(new Date(now), maxDays)
        maxDate.setHours(0, 0, 0, 0)

        return {
            disablePast: true,
            minDate,
            maxDate,
            shouldDisableDate: (date) => {
                return isWeekend(date) || isHoliday(date)
            },
        }
    }

    const dateConstraints = React.useMemo(() => {
        const constraints = getAuctionStartDateConstraints(props.formdata)

        console.group('🗓 Auction date constraints')
        console.log('pipelineMethod:', props.formdata.initialProps.pipelineMethod)
        console.log('amount:', props.formdata.initialProps.value?.amount)
        console.log('result:', constraints)
        console.groupEnd()

        return constraints
    }, [
        props.formdata.initialProps.pipelineMethod,
        props.formdata.initialProps.value?.amount
    ])

    return (
        <div className={classes.root}>
            <div>
                {props.config.PROISTEST ? (
                    <TextField
                        id="pipelineMethod"
                        name="pipelineMethod"
                        margin="normal"
                        fullWidth
                        select
                        label="Тип ланцюжка процедур"
                        value={props.formdata.pipelineMethod}
                        onChange={props.handleChange}
                        disabled={props.isUpdate}
                    >
                        {Object.keys(pipelineMethodList).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {pipelineMethodList[index]}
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
                    id="initialProps.title.uk_UA"
                    name="initialProps.title.uk_UA"
                    required
                    value={props.formdata.initialProps.title.uk_UA}
                    onChange={props.handleChange}
                    label="Назва аукціону"
                    error={props.formdataerrs.initialProps.title.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.initialProps.title.uk_UA}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="initialProps.description.uk_UA"
                    name="initialProps.description.uk_UA"
                    required
                    value={props.formdata.initialProps.description.uk_UA}
                    onChange={props.handleChange}
                    label="Опис аукціону"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                    error={props.formdataerrs.initialProps.description.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.initialProps.description.uk_UA}
                />
                <Grid container spacing={4}>
                    <Grid xs={6} item>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="initialProps.lotId"
                            name="initialProps.lotId"
                            required
                            value={props.formdata.initialProps.lotId}
                            onChange={props.handleChange}
                            label="Номер лота"
                            error={props.formdataerrs.initialProps.lotId == "" ? false : true}
                            helperText={props.formdataerrs.initialProps.lotId}
                        />
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={8} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="initialProps.value.amount"
                                    name="initialProps.value.amount"
                                    required
                                    value={props.formdata.initialProps.value.amount}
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
                                    value={props.formdata.initialProps.value.valueAddedTaxIncluded}
                                    control={
                                        <Checkbox
                                            id="initialProps.value.valueAddedTaxIncluded"
                                            name="initialProps.value.valueAddedTaxIncluded"
                                            value={props.formdata.initialProps.value.valueAddedTaxIncluded}
                                            checked={props.formdata.initialProps.value.valueAddedTaxIncluded}
                                            onChange={() => {
                                                const name = "initialProps.value.valueAddedTaxIncluded";
                                                const updatePath = name.split(".");
                                                props.setFormdata({
                                                    _path: updatePath,
                                                    _value: !props.formdata.initialProps.value.valueAddedTaxIncluded,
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
                                    id="initialProps.minimalStep.amount"
                                    name="initialProps.minimalStep.amount"
                                    required
                                    value={props.formdata.initialProps.minimalStep.amount}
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
                                        props.formdataerrs.initialProps.minimalStep.amount == "1" || props.formdataerrs.initialProps.minimalStep.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.initialProps.minimalStep.amount == "1" || props.formdataerrs.initialProps.minimalStep.amount == ""
                                            ? ""
                                            : props.formdataerrs.initialProps.minimalStep.amount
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
                                    id="initialProps.guarantee.amount"
                                    name="initialProps.guarantee.amount"
                                    value={props.formdata.initialProps.guarantee.amount}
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
                                        props.formdataerrs.initialProps.guarantee.amount == "1" || props.formdataerrs.initialProps.guarantee.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.initialProps.guarantee.amount == "1" || props.formdataerrs.initialProps.guarantee.amount == ""
                                            ? ""
                                            : props.formdataerrs.initialProps.guarantee.amount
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
                                    id="initialProps.registrationFee.amount"
                                    name="initialProps.registrationFee.amount"
                                    value={props.formdata.initialProps.registrationFee.amount}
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
                                        props.formdataerrs.initialProps.registrationFee.amount == "1" || props.formdataerrs.initialProps.registrationFee.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.initialProps.registrationFee.amount == "1" || props.formdataerrs.initialProps.registrationFee.amount == ""
                                            ? ""
                                            : props.formdataerrs.initialProps.registrationFee.amount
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
                            //id="initialProps.auctionPeriod.startDate"
                            //name="initialProps.auctionPeriod.startDate"
                            //required
                            //value={props.formdata.initialProps.auctionPeriod.startDate}
                            //onChange={props.handleChange}
                            //label="Дата та час проведення аукціону"
                            ///>
                        }

                        {/*<FormControlLabel
                            value={props.formdata.initialProps.isPerishable}
                            control={
                                <Checkbox
                                    id="initialProps.isPerishable"
                                    name="initialProps.isPerishable"
                                    value={props.formdata.initialProps.isPerishable}
                                    checked={props.formdata.initialProps.isPerishable}
                                    onChange={() => {
                                        const name = "isPerishable";
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata.initialProps.isPerishable,
                                        });
                                    }}
                                    color="primary"
                                />
                            }
                            label="Майно, що швидко псується"
                            labelPlacement="end"
                        />*/}

                        {props.formdata.initialProps.isPerishable ? (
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
                                33600000-6 - Фармацевтична продукція та всі вкладені коди
                            </MuiAlert>
                        ) : (
                            ""
                        )}
                        {
                            <TextField
                                id="initialProps.minNumberOfQualifiedBids"
                                name="initialProps.minNumberOfQualifiedBids"
                                margin="normal"
                                fullWidth
                                select
                                label="Мінімальна кількість заяв"
                                value={props.formdata.initialProps.minNumberOfQualifiedBids}
                                onChange={props.handleChange}
                            >
                                <MenuItem value={1}>1</MenuItem>
                                <MenuItem value={2}>2</MenuItem>
                            </TextField>
                        }
                    </Grid>
                </Grid>
                <TextField
                    margin="normal"
                    fullWidth
                    //required
                    id="initialProps.accessDetails.uk_UA"
                    name="initialProps.accessDetails.uk_UA"
                    value={props.formdata.initialProps.accessDetails.uk_UA}
                    onChange={props.handleChange}
                    label="Порядок ознайомлення з майном, час і місце проведення огляду об’єкта"
                    variant="outlined"
                    rows={2}
                    multiline
                    rowsMax={6}
                    error={props.formdataerrs.initialProps.accessDetails.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.initialProps.accessDetails.uk_UA}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    //required
                    id="initialProps.x_documentRequirements.uk_UA"
                    name="initialProps.x_documentRequirements.uk_UA"
                    value={props.formdata.initialProps.x_documentRequirements.uk_UA}
                    onChange={props.handleChange}
                    label="Перелік та вимоги до оформлення документів"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                    error={props.formdataerrs.initialProps.x_documentRequirements.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.initialProps.x_documentRequirements.uk_UA}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="initialProps.x_additionalInformation.uk_UA"
                    name="initialProps.x_additionalInformation.uk_UA"
                    value={props.formdata.initialProps.x_additionalInformation.uk_UA}
                    onChange={props.handleChange}
                    label="Додаткові відомості"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                    error={props.formdataerrs.initialProps.x_additionalInformation.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.initialProps.x_additionalInformation.uk_UA}
                />
                <FormControlLabel
                    value={props.formdata.initialProps.valueAddedTaxCharged}
                    control={
                        <Checkbox
                            id="initialProps.valueAddedTaxCharged"
                            name="initialProps.valueAddedTaxCharged"
                            value={props.formdata.initialProps.valueAddedTaxCharged}
                            checked={props.formdata.initialProps.valueAddedTaxCharged}
                            onChange={() => {
                                const name = "initialProps.valueAddedTaxCharged";
                                const updatePath = name.split(".");
                                props.setFormdata({
                                    _path: updatePath,
                                    _value: !props.formdata.initialProps.valueAddedTaxCharged,
                                });
                            }}
                            color="primary"
                        />
                    }
                    label="На фінальну суму нараховується ПДВ"
                    labelPlacement="end"
                />
                <TextField
                    id="initialProps.saleCondition"
                    name="initialProps.saleCondition"
                    margin="normal"
                    fullWidth
                    select
                    label="Наявність умов продажу*"
                    value={props.formdata.initialProps.saleCondition}
                    onChange={props.handleChange}
                >
                    <MenuItem value={"yes"}>Так</MenuItem>
                    <MenuItem value={"no"}>Ні</MenuItem>
                </TextField>

                <div style={{ paddingLeft: "1em" }}>
                    <p>Інформація про уточнення базових специфікацій</p>
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            key={props.formdata.pipelineMethod}
                            margin="normal"
                            label="Дата та час початку"
                            fullWidth
                            required
                            ampm={false}
                            autoOk={true}
                            disabled={props.formdata.isPerishable || props.isUpdate}
                            value={selectedDate}
                            onChange={handleDateChange}
                            format="yyyy/MM/dd HH:mm"
                            cancelLabel="Відміна"
                            {...dateConstraints}
                            error={
                                !props.formdataerrs.extraSpecs[0].periods[0].startDate ||
                                    props.formdataerrs.extraSpecs[0].periods[0].startDate == ""
                                    ? false
                                    : true
                            }
                            helperText={props.formdataerrs.extraSpecs[0].periods[0].startDate}
                        />
                        {/*<DateTimePicker
                            required
                            margin="normal"
                            label="Дата та час початку"
                            fullWidth
                            ampm={false}
                            autoOk={true}
                            value={
                                props.formdata.extraSpecs &&
                                    props.formdata.extraSpecs[0] &&
                                    props.formdata.extraSpecs[0].periods[0] &&
                                    props.formdata.extraSpecs[0].periods[0].startDate &&
                                    props.formdata.extraSpecs[0].periods[0].startDate != ""
                                    ? props.formdata.extraSpecs[0].periods[0].startDate
                                    : null
                            }
                            onChange={(date) => {
                                const name = "extraSpecs.0.periods.0.startDate";

                                console.log(date);

                                const updatePath = name.split(".");

                                props.setFormdata({
                                    _path: updatePath,
                                    _value: date.toISOString(),
                                });

                                props.setFormdataerrs({
                                    _path: updatePath,
                                    _value: "",
                                });
                            }}
                            format="yyyy/MM/dd HH:mm"
                            cancelLabel="Відміна"
                            error={
                                !props.formdataerrs.extraSpecs[0].periods[0].startDate ||
                                    props.formdataerrs.extraSpecs[0].periods[0].startDate == ""
                                    ? false
                                    : true
                            }
                            helperText={props.formdataerrs.extraSpecs[0].periods[0].startDate}
                        />*/}
                    </MuiPickersUtilsProvider>
                    <div style={{ paddingLeft: "1em" }}>
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid item sm={9}>
                                <TextField
                                    fullWidth
                                    margin="normal"
                                    id="extraSpecs.1.periods.0.duration.0.quantity"
                                    name="extraSpecs.1.periods.0.duration.0.quantity"
                                    value={
                                        props.formdata.extraSpecs &&
                                            props.formdata.extraSpecs[1] &&
                                            props.formdata.extraSpecs[1].periods[0] &&
                                            props.formdata.extraSpecs[1].periods[0].duration &&
                                            props.formdata.extraSpecs[1].periods[0].duration[0] &&
                                            props.formdata.extraSpecs[1].periods[0].duration[0].quantity
                                            ? props.formdata.extraSpecs[1].periods[0].duration[0].quantity
                                            : 0
                                    }
                                    onChange={props.handleChange}
                                    label="Тривалість першого повторного аукціону"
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
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                            <Grid item sm={3}>
                                <TextField
                                    fullWidth
                                    id="extraSpecs.1.periods.0.duration.0.unit"
                                    name="extraSpecs.1.periods.0.duration.0.unit"
                                    margin="normal"
                                    select
                                    label=" "
                                    value={
                                        props.formdata.extraSpecs &&
                                            props.formdata.extraSpecs[1] &&
                                            props.formdata.extraSpecs[1].periods[0] &&
                                            props.formdata.extraSpecs[1].periods[0].duration &&
                                            props.formdata.extraSpecs[1].periods[0].duration[0] &&
                                            props.formdata.extraSpecs[1].periods[0].duration[0].unit
                                            ? props.formdata.extraSpecs[1].periods[0].duration[0].unit
                                            : null
                                    }
                                    onChange={props.handleChange}
                                    disabled={props.isUpdate}
                                >
                                    {Object.keys(durationUnitList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={index}>
                                                {durationUnitList[index]}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                            </Grid>
                        </Grid>
                    </div>
                    <div style={{ paddingLeft: "1em" }}>
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid item sm={9}>
                                <TextField
                                    fullWidth
                                    margin="normal"
                                    id="extraSpecs.2.periods.0.duration.0.quantity"
                                    name="extraSpecs.2.periods.0.duration.0.quantity"
                                    value={
                                        props.formdata.extraSpecs &&
                                            props.formdata.extraSpecs[2] &&
                                            props.formdata.extraSpecs[2].periods[0] &&
                                            props.formdata.extraSpecs[2].periods[0].duration &&
                                            props.formdata.extraSpecs[2].periods[0].duration[0] &&
                                            props.formdata.extraSpecs[2].periods[0].duration[0].quantity
                                            ? props.formdata.extraSpecs[2].periods[0].duration[0].quantity
                                            : 0
                                    }
                                    onChange={props.handleChange}
                                    label="Тривалість другого повторного аукціону"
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
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                            <Grid item sm={3}>
                                <TextField
                                    fullWidth
                                    id="extraSpecs.2.periods.0.duration.0.unit"
                                    name="extraSpecs.2.periods.0.duration.0.unit"
                                    margin="normal"
                                    select
                                    label=" "
                                    value={
                                        props.formdata.extraSpecs &&
                                            props.formdata.extraSpecs[2] &&
                                            props.formdata.extraSpecs[2].periods[0] &&
                                            props.formdata.extraSpecs[2].periods[0].duration &&
                                            props.formdata.extraSpecs[2].periods[0].duration[0] &&
                                            props.formdata.extraSpecs[2].periods[0].duration[0].unit
                                            ? props.formdata.extraSpecs[2].periods[0].duration[0].unit
                                            : null
                                    }
                                    onChange={props.handleChange}
                                    disabled={props.isUpdate}
                                >
                                    {Object.keys(durationUnitList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={index}>
                                                {durationUnitList[index]}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                            </Grid>
                        </Grid>
                        <Grid direction="row" container spacing={4}>
                            <Grid item sm={12}>
                                <TextField
                                    fullWidth
                                    margin="normal"
                                    id="extraSpecs.2.dutchStep.dutchStepQuantity"
                                    name="extraSpecs.2.dutchStep.dutchStepQuantity"
                                    value={
                                        props.formdata.extraSpecs &&
                                            props.formdata.extraSpecs[2] &&
                                            props.formdata.extraSpecs[2].dutchStep
                                            ? props.formdata.extraSpecs[2].dutchStep.dutchStepQuantity
                                            : 50
                                    }
                                    onChange={props.handleChange}
                                    label="Кількість кроків голландського раунду"
                                    type="number"
                                    inputProps={{ min: 1, max: 99 }}
                                />
                            </Grid>
                        </Grid>
                    </div>
                    <div style={{ paddingLeft: "1em" }}>
                        <p>Третій повторний аукціон</p>
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid item sm={9}>
                                <TextField
                                    fullWidth
                                    margin="normal"
                                    id="extraSpecs.3.periods.0.duration.0.quantity"
                                    name="extraSpecs.3.periods.0.duration.0.quantity"
                                    value={
                                        props.formdata.extraSpecs &&
                                            props.formdata.extraSpecs[3] &&
                                            props.formdata.extraSpecs[3].periods[0] &&
                                            props.formdata.extraSpecs[3].periods[0].duration &&
                                            props.formdata.extraSpecs[3].periods[0].duration[0] &&
                                            props.formdata.extraSpecs[3].periods[0].duration[0].quantity
                                            ? props.formdata.extraSpecs[3].periods[0].duration[0].quantity
                                            : 0
                                    }
                                    onChange={props.handleChange}
                                    label="Тривалість третього повторного аукціону"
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
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                            <Grid item sm={3}>
                                <TextField
                                    fullWidth
                                    id="extraSpecs.3.periods.0.duration.0.unit"
                                    name="extraSpecs.3.periods.0.duration.0.unit"
                                    margin="normal"
                                    select
                                    label=" "
                                    value={
                                        props.formdata.extraSpecs &&
                                            props.formdata.extraSpecs[3] &&
                                            props.formdata.extraSpecs[3].periods[0] &&
                                            props.formdata.extraSpecs[3].periods[0].duration &&
                                            props.formdata.extraSpecs[3].periods[0].duration[0] &&
                                            props.formdata.extraSpecs[3].periods[0].duration[0].unit
                                            ? props.formdata.extraSpecs[3].periods[0].duration[0].unit
                                            : null
                                    }
                                    onChange={props.handleChange}
                                    disabled={props.isUpdate}
                                >
                                    {Object.keys(durationUnitList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={index}>
                                                {durationUnitList[index]}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                            </Grid>
                        </Grid>
                        <Grid direction="row" container spacing={4}>
                            <Grid item sm={12}>
                                <TextField
                                    fullWidth
                                    margin="normal"
                                    id="extraSpecs.3.dutchStep.dutchStepQuantity"
                                    name="extraSpecs.3.dutchStep.dutchStepQuantity"
                                    value={
                                        props.formdata.extraSpecs &&
                                            props.formdata.extraSpecs[3] &&
                                            props.formdata.extraSpecs[3].dutchStep
                                            ? props.formdata.extraSpecs[3].dutchStep.dutchStepQuantity
                                            : 99
                                    }
                                    onChange={props.handleChange}
                                    label="Кількість кроків голландського раунду"
                                    type="number"
                                    inputProps={{ min: 1, max: 99 }}
                                />
                            </Grid>
                        </Grid>
                    </div>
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
