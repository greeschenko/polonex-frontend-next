import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import InputAdornment from "@material-ui/core/InputAdornment";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import MenuItem from "@material-ui/core/MenuItem";

import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Typography from "@material-ui/core/Typography";

import Btn from "../../components/Btn.js";

import IconButton from "@material-ui/core/IconButton";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";

import Tooltip from "@material-ui/core/Tooltip";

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

const pipelineMethodList = {
    redemption: "redemption",
    "redemption-fast": "redemption-fast",
    "redemption-manual": "redemption-manual",
    "redemption-ultrafast": "redemption-ultrafast",
};

const ownershipTypeList = {
    state: {
        en_US: "State",
        uk_UA: "Державна",
    },
    municipal: {
        en_US: "municipal",
        uk_UA: "Комунальна",
    },
    //private: {
    //en_US: "Private",
    //uk_UA: "Приватна",
    //},
    //compatible: {
    //en_US: "compatible",
    //uk_UA: "Сумісна",
    //},
    //unknown: {
    //en_US: "Unknown",
    //uk_UA: "Невідомо",
    //},
};

const durationUnitList = {
    b_day: "робочих днів",
    c_day: "календарних днів",
    hour: "годин",
    minute: "хвилин",
    second: "секунд",
};

const periodNameList = {
    auctionPeriod: "auctionPeriod",
    tenderPeriod: "tenderPeriod",
    clarificationPeriod: "clarificationPeriod",
    qualificationPeriod: "qualificationPeriod",
};

const typeList = {
    otherProperty: "Інше окреме індивідуально визначене майно",
    vehicle: "Транспортний засіб",
    jointPropertyComplex: "ЄМК",
    realEstate: "Нерухоме майно",
};

export default function ROFMain(props) {
    const classes = useStyles();

    const [typeerror, setTypeError] = React.useState("");

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [init, setInit] = React.useState(0);
    const [showPreviousAuctionId, setShowPreviousAuctionId] = React.useState(false);
    const [showDiscont, setShowDiscont] = React.useState(false);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    React.useEffect(() => {
        //lsjflsdf
    }, [props.formdata]);

    const handleNext = (e) => {
        e.preventDefault();

        var haserr = false;

        var requiredList = [
            //"title.uk_UA",
            //"description.uk_UA",
            "pipelineMethod",
            "decisions.0.decisionTitle",
            "decisions.0.decisionNumber",
            "decisions.0.decisionDate",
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

        props.setFormStep("accounts");
    };

    return (
        <div className={classes.root}>
            <TextField
                margin="normal"
                fullWidth
                id="relatedEntities.0.objectId"
                name="relatedEntities.0.objectId"
                required
                value={props.formdata.relatedEntities[0].objectId}
                onChange={props.handleChange}
                label="Ідентифікатор повʼязаного обʼєкту"
                disabled
                InputProps={{
                    endAdornment: (
                        <InputAdornment position="end">
                            <Tooltip title="перейти до обʼєкту">
                                <IconButton
                                    aria-label="перейти до обʼєкту"
                                    onClick={() => {
                                        window.open("/site/cdb3/registry/asset/" + props.formdata.relatedEntities[0]._id);
                                    }}
                                    //onMouseDown={handleMouseDownPassword}
                                >
                                    <ArrowForwardIcon />
                                </IconButton>
                            </Tooltip>
                        </InputAdornment>
                    ),
                }}
            />
            <TextField
                id="pipelineMethod"
                name="pipelineMethod"
                margin="normal"
                fullWidth
                select
                label="pipelineMethod"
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
            <TextField
                id="saleCondition"
                name="saleCondition"
                margin="normal"
                fullWidth
                select
                label="Наявність умов продажу"
                value={props.formdata.saleCondition}
                onChange={props.handleChange}
                disabled={props.isUpdate}
            >
                {Object.keys({ yes: "Так", no: "Ні" }).map((index) => {
                    return (
                        <MenuItem key={index} value={index}>
                            {{ yes: "Так", no: "Ні" }[index]}
                        </MenuItem>
                    );
                })}
            </TextField>
            <TextField
                margin="normal"
                fullWidth
                id="title.uk_UA"
                name="title.uk_UA"
                //required
                value={props.formdata.title.uk_UA}
                onChange={props.handleChange}
                label="Назва"
                error={props.formdataerrs.title.uk_UA == "" ? false : true}
                helperText={props.formdataerrs.title.uk_UA}
            />
            <TextField
                margin="normal"
                fullWidth
                id="description.uk_UA"
                name="description.uk_UA"
                //required
                value={props.formdata.description.uk_UA}
                onChange={props.handleChange}
                label="Опис"
                variant="outlined"
                multiline
                rows={2}
                rowsMax={6}
                error={props.formdataerrs.description.uk_UA == "" ? false : true}
                helperText={props.formdataerrs.description.uk_UA}
            />
            <div style={{ paddingLeft: "1em" }}>
                <p>Рішення про затвердження переліку об'єктів або про включення нового об'єкта до переліку</p>
                <TextField
                    margin="normal"
                    fullWidth
                    id="decisions.0.decisionTitle"
                    name="decisions.0.decisionTitle"
                    value={props.formdata.decisions[0].decisionTitle}
                    onChange={props.handleChange}
                    label="Найменування рішення"
                    error={props.formdataerrs.decisions[0].decisionTitle == "" ? false : true}
                    helperText={props.formdataerrs.decisions[0].decisionTitle}
                    required
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="decisions.0.decisionNumber"
                    name="decisions.0.decisionNumber"
                    value={props.formdata.decisions[0].decisionNumber}
                    onChange={props.handleChange}
                    label="Номер рішення"
                    error={props.formdataerrs.decisions[0].decisionNumber == "" ? false : true}
                    helperText={props.formdataerrs.decisions[0].decisionNumber}
                    required
                />
                <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                    <DateTimePicker
                        required
                        margin="normal"
                        label="Дата рішення"
                        fullWidth
                        ampm={false}
                        autoOk={true}
                        //inputVariant="outlined"
                        //value={null}
                        value={
                            props.formdata.decisions &&
                            props.formdata.decisions[0] &&
                            props.formdata.decisions[0].decisionDate &&
                            props.formdata.decisions[0].decisionDate != ""
                                ? props.formdata.decisions[0].decisionDate
                                : null
                        }
                        onChange={(date) => {
                            const name = "decisions.0.decisionDate";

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
                            !props.formdataerrs.decisions[0].decisionDate || props.formdataerrs.decisions[0].decisionDate == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.decisions[0].decisionDate}
                    />
                </MuiPickersUtilsProvider>
            </div>
            <br />
            <br />
            <Grid container direction="row" spacing={2}>
                <Grid item xs={6}></Grid>
                <Grid item xs={6} className={classes.bottombtn}>
                    <Btn
                        //onClick={handleNext}
                        variant="outlined"
                        color="default"
                        size="small"
                        onClick={handleNext}
                        //onClick={() => {
                        //if (props.objtype != null) {
                        //setTypeError("");
                        //props.setFormStep("items");
                        //} else {
                        //setTypeError("Поле обовʼязкове для заповнення");
                        //}
                        //}}
                    >
                        Далі
                    </Btn>
                </Grid>
            </Grid>
        </div>
    );
}
