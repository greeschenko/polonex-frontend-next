import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import InputAdornment from "@material-ui/core/InputAdornment";

import DateFnsUtils from "@date-io/date-fns";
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
    compensation_announcement: "compensation_announcement",
    "compensation_announcement-fast": "compensation_announcement-fast",
    "compensation_announcement-manual": "compensation_announcement-manual",
    "compensation_announcement-ultrafast": "compensation_announcement-ultrafast",
};

const durationUnitList = {
    b_day: "робочих днів",
    c_day: "календарних днів",
    hour: "годин",
    minute: "хвилин",
    second: "секунд",
};

export default function ROFMain(props) {
    const classes = useStyles();

    const handleNext = (e) => {
        e.preventDefault();

        var haserr = false;

        var requiredList = [
            "pipelineMethod",
            "initialProps.value.amount",
            "initialProps.guarantee.amount",
            "initialProps.registrationFee.amount",
            "initialProps.minimalStep.amount",
            "initialProps.accessDetails.uk_UA",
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

        var minBounds = { 1: 10, 2: 3, 3: 3, 4: 3, 5: 3 };
        for (var idx in minBounds) {
            var dur =
                props.formdata.extraSpecs &&
                props.formdata.extraSpecs[idx] &&
                props.formdata.extraSpecs[idx].periods &&
                props.formdata.extraSpecs[idx].periods[0] &&
                props.formdata.extraSpecs[idx].periods[0].duration &&
                props.formdata.extraSpecs[idx].periods[0].duration[0] &&
                props.formdata.extraSpecs[idx].periods[0].duration[0]
                    ? props.formdata.extraSpecs[idx].periods[0].duration[0]
                    : null;
            var durpath = ["extraSpecs", String(idx), "periods", "0", "duration", "0", "quantity"];
            if (!dur || !dur.quantity || dur.quantity === 0) {
                props.setFormdataerrs({
                    _path: durpath,
                    _value: "Поле обовʼязкове для заповнення",
                });
                haserr = true;
            } else if (dur.unit == "b_day" && Number(dur.quantity) < minBounds[idx]) {
                props.setFormdataerrs({
                    _path: durpath,
                    _value: "Тривалість не може бути меншою за " + minBounds[idx] + (Number(idx) == 1 ? " днів" : " робочих днів"),
                });
                haserr = true;
            } else {
                props.setFormdataerrs({
                    _path: durpath,
                    _value: "",
                });
            }
        }

        if (haserr) {
            return false;
        }

        props.setFormStep("currentTenant");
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
                label="Наявність умов продажу"
                value="Так"
                disabled
            />
            <TextField
                margin="normal"
                fullWidth
                id="title.uk_UA"
                name="title.uk_UA"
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
                        error={
                            props.formdataerrs.initialProps.value.amount == "1" || props.formdataerrs.initialProps.value.amount == ""
                                ? false
                                : true
                        }
                        helperText={
                            props.formdataerrs.initialProps.value.amount == "1" || props.formdataerrs.initialProps.value.amount == ""
                                ? ""
                                : props.formdataerrs.initialProps.value.amount
                        }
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
                        required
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
                            props.formdataerrs.initialProps.registrationFee.amount == "1" ||
                                props.formdataerrs.initialProps.registrationFee.amount == ""
                                ? false
                                : true
                        }
                        helperText={
                            props.formdataerrs.initialProps.registrationFee.amount == "1" ||
                                props.formdataerrs.initialProps.registrationFee.amount == ""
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
                            props.formdataerrs.initialProps.guarantee.amount == "1" ||
                                props.formdataerrs.initialProps.guarantee.amount == ""
                                ? false
                                : true
                        }
                        helperText={
                            props.formdataerrs.initialProps.guarantee.amount == "1" ||
                                props.formdataerrs.initialProps.guarantee.amount == ""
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
                            props.formdataerrs.initialProps.minimalStep.amount == "1" ||
                                props.formdataerrs.initialProps.minimalStep.amount == ""
                                ? false
                                : true
                        }
                        helperText={
                            props.formdataerrs.initialProps.minimalStep.amount == "1" ||
                                props.formdataerrs.initialProps.minimalStep.amount == ""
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
                        id="initialProps.currentTenantGuaranteeFee.amount"
                        name="initialProps.currentTenantGuaranteeFee.amount"
                        value={props.formdata.initialProps.currentTenantGuaranteeFee.amount}
                        onChange={props.handleChange}
                        label="Гарантійний внесок чинного орендаря"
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
            </Grid>
            <Grid direction="row" justifyContent="flex-start" alignItems="flex-end" container spacing={4}>
                <Grid item xs={12}>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="initialProps.minNumberOfQualifiedBids"
                        name="initialProps.minNumberOfQualifiedBids"
                        value={props.formdata.initialProps.minNumberOfQualifiedBids || 1}
                        label="Мінімальна кількість заяв"
                        disabled
                    />
                </Grid>
            </Grid>
            <Grid direction="row" justifyContent="flex-start" alignItems="flex-end" container spacing={4}>
                <Grid item xs={12}>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="initialProps.numberOfCurrentTenants"
                        name="initialProps.numberOfCurrentTenants"
                        value={props.formdata.initialProps.numberOfCurrentTenants || 1}
                        label="Кількість учасників з переважним правом"
                        disabled
                    />
                </Grid>
            </Grid>
            <TextField
                margin="normal"
                fullWidth
                required
                id="initialProps.accessDetails.uk_UA"
                name="initialProps.accessDetails.uk_UA"
                value={props.formdata.initialProps.accessDetails.uk_UA}
                onChange={props.handleChange}
                label="Порядок та можливий час ознайомлення з лотом"
                variant="outlined"
                rows={2}
                multiline
                rowsMax={6}
                error={props.formdataerrs.initialProps.accessDetails.uk_UA == "" ? false : true}
                helperText={
                    props.formdataerrs.initialProps.accessDetails.uk_UA == "" ? "" : props.formdataerrs.initialProps.accessDetails.uk_UA
                }
            />
            <TextField
                margin="normal"
                fullWidth
                id="presentationUrl"
                name="presentationUrl"
                value={props.formdata.presentationUrl || ""}
                onChange={props.handleChange}
                label="Презентація об’єкта"
            />
            <TextField
                margin="normal"
                fullWidth
                id="presentationUrlEN"
                name="presentationUrlEN"
                value={props.formdata.presentationUrlEN || ""}
                onChange={props.handleChange}
                label="Англомовна презентація об'єкта"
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
            <div style={{ paddingLeft: "1em" }}>
                <p>Інформація про уточнення базових специфікацій</p>
                <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                    <DateTimePicker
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
                        helperText={
                            props.formdataerrs.extraSpecs[0].periods[0].startDate == ""
                                ? ""
                                : props.formdataerrs.extraSpecs[0].periods[0].startDate
                        }
                    />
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
                                label="Тривалість періоду подачі пропозицій для 2-го аукціону"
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
                                error={
                                    typeof props.formdataerrs?.extraSpecs?.[1]?.periods?.[0]?.duration?.[0]
                                        ?.quantity == "string" &&
                                        props.formdataerrs?.extraSpecs?.[1]?.periods?.[0]?.duration?.[0]
                                            ?.quantity != ""
                                        ? true
                                        : false
                                }
                                helperText={
                                    typeof props.formdataerrs?.extraSpecs?.[1]?.periods?.[0]?.duration?.[0]
                                        ?.quantity == "string" &&
                                        props.formdataerrs?.extraSpecs?.[1]?.periods?.[0]?.duration?.[0]
                                            ?.quantity != ""
                                        ? props.formdataerrs?.extraSpecs?.[1]?.periods?.[0]?.duration?.[0]
                                              ?.quantity
                                        : "Підказка: Повторний англійський аукціон — не раніше ніж 10 та не пізніше ніж 15 днів з дати оголошення (стандарт)"
                                }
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
                                        : "b_day"
                                }
                                onChange={props.handleChange}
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
                                label="Тривалість періоду подачі пропозицій для 3-го аукціону"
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
                                error={
                                    typeof props.formdataerrs?.extraSpecs?.[2]?.periods?.[0]?.duration?.[0]
                                        ?.quantity == "string" &&
                                        props.formdataerrs?.extraSpecs?.[2]?.periods?.[0]?.duration?.[0]
                                            ?.quantity != ""
                                        ? true
                                        : false
                                }
                                helperText={
                                    typeof props.formdataerrs?.extraSpecs?.[2]?.periods?.[0]?.duration?.[0]
                                        ?.quantity == "string" &&
                                        props.formdataerrs?.extraSpecs?.[2]?.periods?.[0]?.duration?.[0]
                                            ?.quantity != ""
                                        ? props.formdataerrs?.extraSpecs?.[2]?.periods?.[0]?.duration?.[0]
                                              ?.quantity
                                        : "Підказка: Англійський аукціон — не раніше ніж 3 р.д. та не пізніше ніж 18 р.д. з дати оголошення (воєнний стан)"
                                }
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
                                        : "b_day"
                                }
                                onChange={props.handleChange}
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
                                label="Тривалість періоду подачі пропозицій для 4-го аукціону"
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
                                error={
                                    typeof props.formdataerrs?.extraSpecs?.[3]?.periods?.[0]?.duration?.[0]
                                        ?.quantity == "string" &&
                                        props.formdataerrs?.extraSpecs?.[3]?.periods?.[0]?.duration?.[0]
                                            ?.quantity != ""
                                        ? true
                                        : false
                                }
                                helperText={
                                    typeof props.formdataerrs?.extraSpecs?.[3]?.periods?.[0]?.duration?.[0]
                                        ?.quantity == "string" &&
                                        props.formdataerrs?.extraSpecs?.[3]?.periods?.[0]?.duration?.[0]
                                            ?.quantity != ""
                                        ? props.formdataerrs?.extraSpecs?.[3]?.periods?.[0]?.duration?.[0]
                                              ?.quantity
                                        : "Підказка: Англійський аукціон зі зниженням — не раніше ніж 3 р.д. та не пізніше ніж 6 р.д. з дня оголошення (воєнний стан)"
                                }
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
                                        : "b_day"
                                }
                                onChange={props.handleChange}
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
                        <Grid item sm={9}>
                            <TextField
                                fullWidth
                                margin="normal"
                                id="extraSpecs.4.periods.0.duration.0.quantity"
                                name="extraSpecs.4.periods.0.duration.0.quantity"
                                value={
                                    props.formdata.extraSpecs &&
                                        props.formdata.extraSpecs[4] &&
                                        props.formdata.extraSpecs[4].periods[0] &&
                                        props.formdata.extraSpecs[4].periods[0].duration &&
                                        props.formdata.extraSpecs[4].periods[0].duration[0] &&
                                        props.formdata.extraSpecs[4].periods[0].duration[0].quantity
                                        ? props.formdata.extraSpecs[4].periods[0].duration[0].quantity
                                        : 0
                                }
                                onChange={props.handleChange}
                                label="Тривалість періоду подачі пропозицій для 5-го аукціону"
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
                                error={
                                    typeof props.formdataerrs?.extraSpecs?.[4]?.periods?.[0]?.duration?.[0]
                                        ?.quantity == "string" &&
                                        props.formdataerrs?.extraSpecs?.[4]?.periods?.[0]?.duration?.[0]
                                            ?.quantity != ""
                                        ? true
                                        : false
                                }
                                helperText={
                                    typeof props.formdataerrs?.extraSpecs?.[4]?.periods?.[0]?.duration?.[0]
                                        ?.quantity == "string" &&
                                        props.formdataerrs?.extraSpecs?.[4]?.periods?.[0]?.duration?.[0]
                                            ?.quantity != ""
                                        ? props.formdataerrs?.extraSpecs?.[4]?.periods?.[0]?.duration?.[0]
                                              ?.quantity
                                        : "Підказка: Голландський аукціон зі зниженням від стартової — не раніше ніж 3 р.д. та не пізніше ніж 6 р.д. з дня оголошення (воєнний стан)"
                                }
                            />
                        </Grid>
                        <Grid item sm={3}>
                            <TextField
                                fullWidth
                                id="extraSpecs.4.periods.0.duration.0.unit"
                                name="extraSpecs.4.periods.0.duration.0.unit"
                                margin="normal"
                                select
                                label=" "
                                value={
                                    props.formdata.extraSpecs &&
                                        props.formdata.extraSpecs[4] &&
                                        props.formdata.extraSpecs[4].periods[0] &&
                                        props.formdata.extraSpecs[4].periods[0].duration &&
                                        props.formdata.extraSpecs[4].periods[0].duration[0] &&
                                        props.formdata.extraSpecs[4].periods[0].duration[0].unit
                                        ? props.formdata.extraSpecs[4].periods[0].duration[0].unit
                                        : "b_day"
                                }
                                onChange={props.handleChange}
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
                        <Grid item sm={9}>
                            <TextField
                                fullWidth
                                margin="normal"
                                id="extraSpecs.5.periods.0.duration.0.quantity"
                                name="extraSpecs.5.periods.0.duration.0.quantity"
                                value={
                                    props.formdata.extraSpecs &&
                                        props.formdata.extraSpecs[5] &&
                                        props.formdata.extraSpecs[5].periods[0] &&
                                        props.formdata.extraSpecs[5].periods[0].duration &&
                                        props.formdata.extraSpecs[5].periods[0].duration[0] &&
                                        props.formdata.extraSpecs[5].periods[0].duration[0].quantity
                                        ? props.formdata.extraSpecs[5].periods[0].duration[0].quantity
                                        : 0
                                }
                                onChange={props.handleChange}
                                label="Тривалість періоду подачі пропозицій для 6-го аукціону"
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
                                error={
                                    typeof props.formdataerrs?.extraSpecs?.[5]?.periods?.[0]?.duration?.[0]
                                        ?.quantity == "string" &&
                                        props.formdataerrs?.extraSpecs?.[5]?.periods?.[0]?.duration?.[0]
                                            ?.quantity != ""
                                        ? true
                                        : false
                                }
                                helperText={
                                    typeof props.formdataerrs?.extraSpecs?.[5]?.periods?.[0]?.duration?.[0]
                                        ?.quantity == "string" &&
                                        props.formdataerrs?.extraSpecs?.[5]?.periods?.[0]?.duration?.[0]
                                            ?.quantity != ""
                                        ? props.formdataerrs?.extraSpecs?.[5]?.periods?.[0]?.duration?.[0]
                                              ?.quantity
                                        : "Підказка: Повторний голландський аукціон зі зниженням від стартової — не раніше ніж 3 р.д. та не пізніше ніж 6 р.д. з дня оголошення (воєнний стан)"
                                }
                            />
                        </Grid>
                        <Grid item sm={3}>
                            <TextField
                                fullWidth
                                id="extraSpecs.5.periods.0.duration.0.unit"
                                name="extraSpecs.5.periods.0.duration.0.unit"
                                margin="normal"
                                select
                                label=" "
                                value={
                                    props.formdata.extraSpecs &&
                                        props.formdata.extraSpecs[5] &&
                                        props.formdata.extraSpecs[5].periods[0] &&
                                        props.formdata.extraSpecs[5].periods[0].duration &&
                                        props.formdata.extraSpecs[5].periods[0].duration[0] &&
                                        props.formdata.extraSpecs[5].periods[0].duration[0].unit
                                        ? props.formdata.extraSpecs[5].periods[0].duration[0].unit
                                        : "b_day"
                                }
                                onChange={props.handleChange}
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
                        <Grid item sm={6}>
                            <TextField
                                fullWidth
                                id="extraSpecs.4.dutchStep.dutchStepQuantity"
                                name="extraSpecs.4.dutchStep.dutchStepQuantity"
                                margin="normal"
                                select
                                label="Кількість кроків для 5-го аукціону"
                                value={
                                    props.formdata.extraSpecs &&
                                        props.formdata.extraSpecs[4] &&
                                        props.formdata.extraSpecs[4].dutchStep &&
                                        props.formdata.extraSpecs[4].dutchStep.dutchStepQuantity
                                        ? props.formdata.extraSpecs[4].dutchStep.dutchStepQuantity
                                        : 0
                                }
                                onChange={props.handleChange}
                            >
                                {Array.from({ length: 99 }, (v, i) => i + 1).map((index) => {
                                    return (
                                        <MenuItem key={index} value={index}>
                                            {index}
                                        </MenuItem>
                                    );
                                })}
                            </TextField>
                        </Grid>
                        <Grid item sm={6}>
                            <TextField
                                fullWidth
                                id="extraSpecs.5.dutchStep.dutchStepQuantity"
                                name="extraSpecs.5.dutchStep.dutchStepQuantity"
                                margin="normal"
                                select
                                label="Кількість кроків для 6-го аукціону"
                                value={
                                    props.formdata.extraSpecs &&
                                        props.formdata.extraSpecs[5] &&
                                        props.formdata.extraSpecs[5].dutchStep &&
                                        props.formdata.extraSpecs[5].dutchStep.dutchStepQuantity
                                        ? props.formdata.extraSpecs[5].dutchStep.dutchStepQuantity
                                        : 0
                                }
                                onChange={props.handleChange}
                            >
                                {Array.from({ length: 99 }, (v, i) => i + 1).map((index) => {
                                    return (
                                        <MenuItem key={index} value={index}>
                                            {index}
                                        </MenuItem>
                                    );
                                })}
                            </TextField>
                        </Grid>
                    </Grid>
                </div>
            </div>
            <br />
            <br />
            <Grid container direction="row" spacing={2}>
                <Grid item xs={6}></Grid>
                <Grid item xs={6} className={classes.bottombtn}>
                    <Btn
                        variant="outlined"
                        color="default"
                        size="small"
                        onClick={handleNext}
                    >
                        Далі
                    </Btn>
                </Grid>
            </Grid>
        </div>
    );
}
