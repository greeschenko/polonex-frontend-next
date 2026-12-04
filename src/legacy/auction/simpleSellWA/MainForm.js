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
    "simpleSell-withoutAuction": "simpleSell-withoutAuction",
    "simpleSell-withoutAuction-fast-manual": "simpleSell-withoutAuction-fast-manual",
    "simpleSell-withoutAuction-initial-qualification-prod": "simpleSell-withoutAuction-initial-qualification-prod",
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

export default function MainForm(props) {
    const classes = useStyles();

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [init, setInit] = React.useState(0);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        var requiredList = ["title.uk_UA", "description.uk_UA", "value.amount", "guarantee.amount", "tenderAttempts"];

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

        if (props.formdata.value.amount / 100 < props.formdata.guarantee.amount) {
            const name = "guarantee.amount";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "величина гарантійного внеску має бути до 1% від початкової вартості лоту",
            });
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
        /*} else if (selectedDate == null && props.formdata.tenderPeriod.endDate != "") {
            console.log("DATE DATE");
            console.log(new Date(props.formdata.tenderPeriod.endDate));
            setSelectedDate(new Date(props.formdata.tenderPeriod.endDate));
        }*/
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
                    </Grid>

                    <Grid xs={6} item>
                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                            <DateTimePicker
                                margin="normal"
                                label="Дата закінчення періоду подання заяви на участь"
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
                            disabled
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
            </div>
            <div className={classes.bottombtn}>
                <Btn onClick={handleNext} variant="outlined" color="default">
                    Далі
                </Btn>
            </div>
        </div>
    );
}
