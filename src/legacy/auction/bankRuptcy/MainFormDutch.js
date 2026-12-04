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
    "bankRuptcy-dutch": "bankRuptcy-dutch",
    "bankRuptcy-dutch-fast": "bankRuptcy-dutch-fast",
    "bankRuptcy-dutch-fast-manual": "bankRuptcy-dutch-fast-manual",
    "bankRuptcy-dutch-fast-auction-manual-qualification": "bankRuptcy-dutch-fast-auction-manual-qualification",
    "bankRuptcy-dutch-initial-auction": "bankRuptcy-dutch-initial-auction",
    "bankRuptcy-dutch-initial-auction-manual": "bankRuptcy-dutch-initial-auction-manual",
    "bankRuptcy-dutch-initial-qualification": "bankRuptcy-dutch-initial-qualification",
    "bankRuptcy-dutch-initial-qualification-prod": "bankRuptcy-dutch-initial-qualification-prod",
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
    const [showPreviousAuctionId, setShowPreviousAuctionId] = React.useState(false);
    const [showDiscont, setShowDiscont] = React.useState(false);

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
        if (!props.formdata.extComitet) {
            const name = "tenderAttempts";
            const updatePath = name.split(".");
            props.setFormdata({
                _path: updatePath,
                _value: props.formdata.extType,
            });
        }
    }, [props.formdata.extType]);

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
            "guarantee.amount",
            "tenderAttempts",
            "x_documentRequirements.uk_UA",
            "bankruptcyCaseNumber.uk_UA",
            "economicCourtName.uk_UA",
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
            var re = /^(BRE[0-9]{3}-UA-[0-9]{8}-[0-9]{5}|BRD[0-9]{3}-UA-[0-9]{8}-[0-9]{5}|[a-zA-Z]{2}-[a-zA-Z]{2}-[0-9]{4}-[0-9]{2}-[0-9]{2}-[0-9]{6}-[0-9])$/;

            if (!re.test(props.formdata.previousAuctionId)) {
                const name = "previousAuctionId";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "Значення має відповідати формату BRE000-UA-YYYYMMDD-00000, BRD000-UA-YYYYMMDD-00000 або UA-PS-YYYY-MM-DD-000000-0.",
                });
                haserr = true;
            }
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

                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="dutchStep.dutchStepQuantity"
                                    name="dutchStep.dutchStepQuantity"
                                    required
                                    value={props.formdata.dutchStep.dutchStepQuantity}
                                    onChange={props.handleChange}
                                    label="Кількість кроків"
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
                                        props.formdataerrs.dutchStep.dutchStepQuantity == "99" ||
                                            props.formdataerrs.dutchStep.dutchStepQuantity == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.dutchStep.dutchStepQuantity == "99" ||
                                            props.formdataerrs.dutchStep.dutchStepQuantity == ""
                                            ? ""
                                            : props.formdataerrs.dutchStep.dutchStepQuantity
                                    }
                                    onWheel={(e) => e.target.blur()}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="dutchStep.dutchStepPercent"
                                    name="dutchStep.dutchStepPercent"
                                    required
                                    disabled
                                    value={props.formdata.dutchStep.dutchStepPercent}
                                    onChange={props.handleChange}
                                    label="Відсоток зниження, %"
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
                                        endAdornment: <InputAdornment position="end">%</InputAdornment>,
                                    }}
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                        </Grid>

                        {/* <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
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
                                />
                            </Grid>
                        </Grid> */}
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
                                label="Дата проведення аукціону"
                                fullWidth
                                required
                                ampm={false}
                                autoOk={true}
                                disabled={(props.isUpdate)}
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
                            id="minNumberOfQualifiedBids"
                            name="minNumberOfQualifiedBids"
                            margin="normal"
                            disabled
                            fullWidth
                            select
                            label="Мінімальна кількість заяв"
                            value={props.formdata.minNumberOfQualifiedBids}
                            onChange={props.handleChange}
                        >
                            <MenuItem value={1}>1</MenuItem>
                            <MenuItem value={2}>2</MenuItem>
                        </TextField>

                        {/*
                        <TextField
                            id="extType"
                            name="extType"
                            margin="normal"
                            fullWidth
                            select
                            label="Тип аукціону"
                            value={props.formdata.extType}
                            onChange={props.handleChange}
                        >
                            <MenuItem value={1}>Аукціон без можливості зниження початкової ціни</MenuItem>
                            <MenuItem value={2}>Перший повторний аукціон без можливості зниження початкової ціни</MenuItem>
                        </TextField>

                        <FormControlLabel
                            value={props.formdata.extComitet}
                            control={
                                <Checkbox
                                    id="extComitet"
                                    name="extComitet"
                                    value={props.formdata.extComitet}
                                    checked={props.formdata.extComitet}
                                    onChange={() => {
                                        const name = "extComitet";
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata.extComitet,
                                        });
                                    }}
                                    color="primary"
                                />
                            }
                            label="Оголосити аукціон за рішенням Комітету кредиторів"
                            labelPlacement="end"
                        />
                        */}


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
                        </TextField>
                        {
                            props.formdata.tenderAttempts == 2 ?
                                <div>Підтип аукціону: Перший повторний аукціон - з можливістю зниження початкової ціни</div>
                                : props.formdata.tenderAttempts == 3 ? <div>Підтип аукціону: Другий повторний аукціон - з можливістю зниження початкової ціни</div>
                                    : <div>Aукціон - з можливістю зниження початкової ціни</div>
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
                <TextField
                    margin="normal"
                    fullWidth
                    id="restrictions.uk_UA"
                    name="restrictions.uk_UA"
                    value={props.formdata.restrictions.uk_UA}
                    onChange={props.handleChange}
                    label="Обмеження"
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
                    required
                    id="bankruptcyCaseNumber.uk_UA"
                    name="bankruptcyCaseNumber.uk_UA"
                    value={props.formdata.bankruptcyCaseNumber.uk_UA}
                    onChange={props.handleChange}
                    label="№ справи про банкрутство"
                    error={props.formdataerrs.bankruptcyCaseNumber.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.bankruptcyCaseNumber.uk_UA}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    required
                    id="economicCourtName.uk_UA"
                    name="economicCourtName.uk_UA"
                    value={props.formdata.economicCourtName.uk_UA}
                    onChange={props.handleChange}
                    label="Найменування господарського суду"
                    error={props.formdataerrs.economicCourtName.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.economicCourtName.uk_UA}
                />
                <FormControlLabel
                    value={props.formdata.isTaxInvoiceProvided}
                    control={
                        <Checkbox
                            id="isTaxInvoiceProvided"
                            name="isTaxInvoiceProvided"
                            value={props.formdata.isTaxInvoiceProvided}
                            checked={props.formdata.isTaxInvoiceProvided}
                            onChange={() => {
                                const name = "isTaxInvoiceProvided";
                                const updatePath = name.split(".");
                                props.setFormdata({
                                    _path: updatePath,
                                    _value: !props.formdata.isTaxInvoiceProvided,
                                });
                            }}
                            color="primary"
                        />
                    }
                    label="Податкова накладна надається?"
                    labelPlacement="end"
                />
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
            </div>
            <div className={classes.bottombtn}>
                <Btn onClick={handleNext} variant="outlined" color="default">
                    Далі
                </Btn>
            </div>
        </div>
    );
}
