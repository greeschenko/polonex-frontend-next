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
    "commercialSell-english": "commercialSell-english",
    "commercialSell-english-fast": "commercialSell-english-fast",
    "commercialSell-english-fast-manual": "commercialSell-english-fast-manual",
    "commercialSell-english-fast-auction-manual-qualification": "commercialSell-english-fast-auction-manual-qualification",
    "commercialSell-english-initial-auction": "commercialSell-english-initial-auction",
    "commercialSell-english-initial-auction-manual": "commercialSell-english-initial-auction-manual",
    "commercialSell-english-initial-qualification": "commercialSell-english-initial-qualification",
    "commercialSell-english-initial-qualification-prod": "commercialSell-english-initial-qualification-prod",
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

    /*React.useEffect(() => {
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
    }, [props.formdata.tenderAttempts]);*/

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        var requiredList = [
            "guarantee.amount",
            "accessDetails.uk_UA",
            //"title.uk_UA",
            //"description.uk_UA",
            //"leaseType",
            //"lotId",
            //"value.amount",
            //"minimalStep.amount",
            //"auctionPeriod.startDate",
            //"tenderAttempts",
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

        /*if (props.formdata.tenderAttempts > 1 && props.formdata.previousAuctionId == "") {
            const name = "previousAuctionId";
            const updatePath = name.split(".");
            const [key] = updatePath;

            props.setFormdataerrs({
                [key]: "Поле обовʼязкове при повторній публікації аукціону",
            });
            haserr = true;
        }*/

        /*if (props.formdata.tenderAttempts > 1) {
            //var re = /^CSE[0-9]{3}-UA-[0-9]{8}-[0-9]{5}$/;
            var re = /^(CS[ED][0-9]{3}-UA-[0-9]{8}-[0-9]{5}|[a-zA-Z]{2}-[a-zA-Z]{2}-[0-9]{4}-[0-9]{2}-[0-9]{2}-[0-9]{6}-[0-9])$/;

            if (!re.test(props.formdata.previousAuctionId)) {
                const name = "previousAuctionId";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "Значення має відповідати формату CSE000-UA-YYYYMMDD-00000 або UA-PS-YYYY-MM-DD-000000-0",
                });
                haserr = true;
            }
        }*/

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

        props.setFormStep("accounts");
        setTimeout(function() {
            window.scrollTo(0, 0);
        }, 300);
    };

    React.useEffect(() => {
        //
    }, [props.formdata]);

    return (
        <div className={classes.root}>
            <div>
                {props.clarificationPeriodDontEnd() ? (
                    <TextField
                        margin="normal"
                        fullWidth
                        id="guarantee.amount"
                        name="guarantee.amount"
                        value={props.formdata.guarantee.amount}
                        onChange={props.handleChange}
                        label="Гарантійний внесок"
                        type="number"
                        disabled={props.formdata.tenderAttempts == 1}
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
                        error={props.formdataerrs.guarantee.amount == "1" || props.formdataerrs.guarantee.amount == "" ? false : true}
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
                ) : (
                    ""
                )}
                <TextField
                    required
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
            </div>
            <div className={classes.bottombtn}>
                <Btn onClick={handleNext} variant="outlined" color="default">
                    Далі
                </Btn>
            </div>
        </div>
    );
}
