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
    "landRental-english": "landRental-english",
    "landRental-english-fast": "landRental-english-fast",
    "landRental-english-fast-manual": "landRental-english-fast-manual",
    "landRental-english-fast-auction-manual-qualification": "landRental-english-fast-auction-manual-qualification",
    "landRental-english-initial-auction": "landRental-english-initial-auction",
    "landRental-english-initial-auction-manual": "landRental-english-initial-auction-manual",
    "landRental-english-initial-qualification": "landRental-english-initial-qualification",
    "landRental-english-initial-qualification-prod": "landRental-english-initial-qualification-prod",
};

const leaseTypeList = {
    landSale: {
        en_US: null,
        uk_UA: "Продаж земельних ділянок",
    },
    landRental: {
        en_US: null,
        uk_UA: "Оренда земельних ділянок",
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

        props.setFormdata({
            [key]: "P" + leaseDurationYear + "Y" + leaseDurationMonth + "M" + leaseDurationDay + "D",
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
            "title.uk_UA",
            "description.uk_UA",
            //"leaseType",
            "lotId",
            "value.amount",
            //"minimalStep.amount",
            "auctionPeriod.startDate",
            "guarantee.amount",
            "registrationFee.amount",
            "tenderAttempts",
            //"x_documentRequirements.uk_UA",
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

        if (props.formdata.registrationFee.amount < 864.7) {
            const name = "registrationFee.amount";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "Значення поля має бути більшим або дорівнювати 864 грн. 70 коп.",
            });
            haserr = true;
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
            var re = /^LRE[0-9]{3}-UA-[0-9]{8}-[0-9]{5}$/;

            if (!re.test(props.formdata.previousAuctionId)) {
                const name = "previousAuctionId";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "Значення має відповідати формату LRE000-UA-YYYYMMDD-00000.",
                });
                haserr = true;
            }
        }

        //        if (parseFloat((props.formdata.value.amount / 100).toFixed(2)) > props.formdata.minimalStep.amount) {
        //            const name = "minimalStep.amount";
        //            const updatePath = name.split(".");
        //
        //            props.setFormdataerrs({
        //                _path: updatePath,
        //                _value: "величина кроку аукціону має бути не менша 1% від початкової вартості лоту",
        //            });
        //            haserr = true;
        //        }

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
                {/*
                <TextField
                    id="leaseType"
                    name="leaseType"
                    margin="normal"
                    fullWidth
                    select
                    required
                    label="Тип оренди"
                    value={props.formdata.leaseType}
                    onChange={props.handleChange}
                    disabled={props.isUpdate}
                    error={props.formdataerrs.leaseType == "" ? false : true}
                    helperText={props.formdataerrs.leaseType}
                >
                    {Object.keys(leaseTypeList).map((index) => {
                        return (
                            <MenuItem key={index} value={index}>
                                {leaseTypeList[index].uk_UA}
                            </MenuItem>
                        );
                    })}
                </TextField>
                */}
                <TextField
                    margin="normal"
                    fullWidth
                    id="restrictions.uk_UA"
                    name="restrictions.uk_UA"
                    value={props.formdata.restrictions.uk_UA}
                    onChange={props.handleChange}
                    label="Обтяження прав на земельну ділянку, обмеження у використанні земель"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                    error={props.formdataerrs.restrictions.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.restrictions.uk_UA}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="conditions.uk_UA"
                    name="conditions.uk_UA"
                    value={props.formdata.conditions.uk_UA}
                    onChange={props.handleChange}
                    label="Містобудівні умови земельної ділянки"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                    error={props.formdataerrs.conditions.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.conditions.uk_UA}
                />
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

                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="minimalStep.amount"
                                    name="minimalStep.amount"
                                    //required
                                    value={props.formdata.minimalStep.amount}
                                    onChange={props.handleChange}
                                    label="Розмір кроку аукціону"
                                    type="number"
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
                                />
                            </Grid>
                        </Grid>
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    required
                                    id="registrationFee.amount"
                                    name="registrationFee.amount"
                                    value={props.formdata.registrationFee.amount}
                                    onChange={props.handleChange}
                                    label="Реєстраційний внесок"
                                    type="number"
                                    onClick={(e) => {
                                        if (e.target.value == 0) {
                                            e.target.select();
                                        }
                                    }}
                                    error={
                                        props.formdataerrs.registrationFee.amount == "1" || props.formdataerrs.registrationFee.amount == "" || props.formdataerrs.registrationFee.amount == 864.7
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.registrationFee.amount == "1" || props.formdataerrs.registrationFee.amount == "" || props.formdataerrs.registrationFee.amount == 864.7
                                            ? ""
                                            : props.formdataerrs.registrationFee.amount
                                    }
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                    }}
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
                                />
                            </Grid>
                        </Grid>
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="normativeMonetaryValuation.amount"
                                    name="normativeMonetaryValuation.amount"
                                    value={props.formdata.normativeMonetaryValuation.amount}
                                    onChange={props.handleChange}
                                    label="Нормативна грошова оцінка"
                                    type="number"
                                    onClick={(e) => {
                                        if (e.target.value == 0) {
                                            e.target.select();
                                        }
                                    }}
                                    error={
                                        props.formdataerrs.normativeMonetaryValuation.amount == "1" ||
                                            props.formdataerrs.normativeMonetaryValuation.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.normativeMonetaryValuation.amount == "1" ||
                                            props.formdataerrs.normativeMonetaryValuation.amount == ""
                                            ? ""
                                            : props.formdataerrs.normativeMonetaryValuation.amount
                                    }
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                    }}
                                />
                            </Grid>
                        </Grid>
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="expertMonetaryValuation.amount"
                                    name="expertMonetaryValuation.amount"
                                    value={props.formdata.expertMonetaryValuation.amount}
                                    onChange={props.handleChange}
                                    label="Експертна грошова оцінка"
                                    type="number"
                                    onClick={(e) => {
                                        if (e.target.value == 0) {
                                            e.target.select();
                                        }
                                    }}
                                    error={
                                        props.formdataerrs.expertMonetaryValuation.amount == "1" ||
                                            props.formdataerrs.expertMonetaryValuation.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.expertMonetaryValuation.amount == "1" ||
                                            props.formdataerrs.expertMonetaryValuation.amount == ""
                                            ? ""
                                            : props.formdataerrs.expertMonetaryValuation.amount
                                    }
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                    }}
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
                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                            <DateTimePicker
                                margin="normal"
                                label="Дата проведення аукціону"
                                fullWidth
                                required
                                ampm={false}
                                autoOk={true}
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
                            <MenuItem value={11}>11й раз</MenuItem>
                            <MenuItem value={12}>12й раз</MenuItem>
                            <MenuItem value={13}>13й раз</MenuItem>
                            <MenuItem value={14}>14й раз</MenuItem>
                            <MenuItem value={15}>15й раз</MenuItem>
                            <MenuItem value={16}>16й раз</MenuItem>
                            <MenuItem value={17}>17й раз</MenuItem>
                            <MenuItem value={18}>18й раз</MenuItem>
                            <MenuItem value={19}>19й раз</MenuItem>
                            <MenuItem value={20}>20й раз</MenuItem>
                            <MenuItem value={21}>21й раз</MenuItem>
                            <MenuItem value={22}>22й раз</MenuItem>
                            <MenuItem value={23}>23й раз</MenuItem>
                            <MenuItem value={24}>24й раз</MenuItem>
                            <MenuItem value={25}>25й раз</MenuItem>
                        </TextField>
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
                        {/*<FormControlLabel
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
                        />*/}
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
                            helperText={
                                props.formdataerrs.discount.previousAuctionValue.amount == 0
                                    ? ""
                                    : props.formdataerrs.discount.previousAuctionValue.amount
                            }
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
                            onClick={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            label="Розмір знижки від попереднього аукціону, %"
                            error={props.formdataerrs.discount.discountPercent == "" ? false : true}
                            helperText={props.formdataerrs.discount.discountPercent == 0 ? "" : props.formdataerrs.discount.discountPercent}
                        />
                    </Grid>
                </Grid>
                <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                    <Grid xs={8} item>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="budgetSpent.amount"
                            name="budgetSpent.amount"
                            value={props.formdata.budgetSpent.amount}
                            onChange={props.handleChange}
                            label="Сума витрат (видатків), здійснених на підготовку лота"
                            type="number"
                            onClick={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            error={
                                props.formdataerrs.budgetSpent.amount == "1" || props.formdataerrs.budgetSpent.amount == "" ? false : true
                            }
                            helperText={
                                props.formdataerrs.budgetSpent.amount == "1" || props.formdataerrs.budgetSpent.amount == ""
                                    ? ""
                                    : props.formdataerrs.budgetSpent.amount
                            }
                            InputProps={{
                                endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                            }}
                        />
                    </Grid>
                    <Grid xs={4} item>
                        <FormControlLabel
                            value={props.formdata.budgetSpent.valueAddedTaxIncluded}
                            control={
                                <Checkbox
                                    id="budgetSpent.valueAddedTaxIncluded"
                                    name="budgetSpent.valueAddedTaxIncluded"
                                    value={props.formdata.budgetSpent.valueAddedTaxIncluded}
                                    checked={props.formdata.budgetSpent.valueAddedTaxIncluded}
                                    onChange={() => {
                                        const name = "budgetSpent.valueAddedTaxIncluded";
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata.budgetSpent.valueAddedTaxIncluded,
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
            </div>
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
            <div className={classes.bottombtn}>
                <Btn onClick={handleNext} variant="outlined" color="default">
                    Далі
                </Btn>
            </div>
        </div>
    );
}
