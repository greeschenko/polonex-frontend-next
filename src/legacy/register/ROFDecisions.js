import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../components/Btn.js";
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

const listTypeList = {
    First: {
        en_US: "First type list",
        uk_UA: "Перелік першого типу",
    },
    Second: {
        en_US: "Second type list",
        uk_UA: "Перелік другого типу",
    },
    Undefined: {
        en_US: "Undefined",
        uk_UA: "Не визначено",
    },
};

const verification3List = {
    present: {
        en_US: "Present",
        uk_UA: "Присутня",
    },
    absent: {
        en_US: "Absent",
        uk_UA: "Відсутня",
    },
    notRequired: {
        en_US: "Not required,",
        uk_UA: "Не вимагається",
    },
};

const registrationStateList = {
    properlyRegistered: {
        en_US: "Properly registered",
        uk_UA: "Зареєстровано належним чином",
    },
    oldRegistration: {
        en_US: "Old registration",
        uk_UA: "Давно зареєстровано",
    },
    notRegistered: {
        en_US: "Not registered",
        uk_UA: "Не зареєстровано",
    },
    registrationIsNotRequired: {
        en_US: "Registration is not required",
        uk_UA: "Реєстрація не потрібна",
    },
};

const statusInListList = {
    "waiting": {
        "en_US": "Waiting",
        "uk_UA": "Очікує включення в перелік"
    },
    "approved": {
        "en_US": "Approved",
        "uk_UA": "Включено в перелік"
    },
    "inactive": {
        "en_US": "Inactive",
        "uk_UA": "Неактивний"
    },
    "active": {
        "en_US": "Active",
        "uk_UA": "Опубліковано оголошення"
    },
    "qualification": {
        "en_US": "Qualification",
        "uk_UA": "Визначення орендаря"
    },
    "sold": {
        "en_US": "Rented",
        "uk_UA": "Орендовано"
    },
    "deleted": {
        "en_US": "Deleted",
        "uk_UA": "Видалено"
    }
};

export default function ROFMain(props) {
    const classes = useStyles();

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [init, setInit] = React.useState(0);
    const [showPreviousAuctionId, setShowPreviousAuctionId] = React.useState(false);
    const [showDiscont, setShowDiscont] = React.useState(false);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    const handleNext = (e) => {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/rovalidate/decisions";

        fetch(url, {
            method: method,
            body: JSON.stringify(props.formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            console.log(res.errors);
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert("Помилка JSON: " + one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    const updatePath = one.item.split(".");

                                    if (updatePath.length === 1) {
                                        const [key] = updatePath;

                                        props.setFormdataerrs({
                                            [key]: one.msg,
                                        });
                                    }

                                    if (updatePath.length === 2) {
                                        props.setFormdataerrs({
                                            _path: updatePath,
                                            _value: one.msg,
                                        });
                                    }
                                }
                            }
                        } else {
                            props.setFormStep("propertyOwner");
                        }
                    });
                } else {
                    //TODO dont work!!!
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message); //=> String
            }
        );
    };

    return (
        <div className={classes.root}>
            <div>
                <Typography component="p">Стан погоджень та рішень</Typography>
                <div style={{ paddingLeft: "1em" }}>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.listType"
                        name="statusesDecisions.listType"
                        select
                        value={props.formdata.statusesDecisions.listType}
                        onChange={props.handleChange}
                        label="Тип переліку, до якого віднесено об'єкт"
                    //error={props.formdataerrs.statusesDecisions.listType == "" ? false : true}
                    //helperText={props.formdataerrs.statusesDecisions.listType}
                    >
                        {Object.keys(listTypeList).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {listTypeList[index].uk_UA}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.statusInList"
                        name="statusesDecisions.statusInList"
                        select
                        value={props.formdata.statusesDecisions.statusInList}
                        onChange={props.handleChange}
                        label="Статус об'єкту в переліку"
                        error={props.formdataerrs.statusesDecisions.statusInList == "" ? false : true}
                        helperText={props.formdataerrs.statusesDecisions.statusInList}
                    >
                        {Object.keys(statusInListList).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {statusInListList[index].uk_UA}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                    <FormControlLabel
                        control={
                            <Checkbox
                                id="statusesDecisions.propertyOwnerApproval.verificationPresence"
                                name="statusesDecisions.propertyOwnerApproval.verificationPresence"
                                value={props.formdata.statusesDecisions.propertyOwnerApproval.verificationPresence}
                                checked={props.formdata.statusesDecisions.propertyOwnerApproval.verificationPresence}
                                onChange={() => {
                                    const name = "statusesDecisions.propertyOwnerApproval.verificationPresence";
                                    const updatePath = name.split(".");
                                    props.setFormdata({
                                        _path: updatePath,
                                        _value: !props.formdata.statusesDecisions.propertyOwnerApproval.verificationPresence,
                                    });
                                }}
                                color="primary"
                            />
                        }
                        label="Погодження балансоутримувача Наявність рішення"
                        labelPlacement="end"
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.propertyOwnerApproval.x_verificationDocuments"
                        name="statusesDecisions.propertyOwnerApproval.x_verificationDocuments"
                        value={props.formdata.statusesDecisions.propertyOwnerApproval.x_verificationDocuments}
                        onChange={props.handleChange}
                        label="Погодження балансоутримувача Реквізити підтверджуючого документу"
                        error={props.formdataerrs.statusesDecisions.propertyOwnerApproval.x_verificationDocuments == "" ? false : true}
                        helperText={props.formdataerrs.statusesDecisions.propertyOwnerApproval.x_verificationDocuments}
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                id="statusesDecisions.sellingEntityApproval.verificationPresence"
                                name="statusesDecisions.sellingEntityApproval.verificationPresence"
                                value={props.formdata.statusesDecisions.sellingEntityApproval.verificationPresence}
                                checked={props.formdata.statusesDecisions.sellingEntityApproval.verificationPresence}
                                onChange={() => {
                                    const name = "statusesDecisions.sellingEntityApproval.verificationPresence";
                                    const updatePath = name.split(".");
                                    props.setFormdata({
                                        _path: updatePath,
                                        _value: !props.formdata.statusesDecisions.sellingEntityApproval.verificationPresence,
                                    });
                                }}
                                color="primary"
                            />
                        }
                        label="Погодження орендодавця Наявність рішення"
                        labelPlacement="end"
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.sellingEntityApproval.x_verificationDocuments"
                        name="statusesDecisions.sellingEntityApproval.x_verificationDocuments"
                        value={props.formdata.statusesDecisions.sellingEntityApproval.x_verificationDocuments}
                        onChange={props.handleChange}
                        label="Погодження орендодавця Реквізити підтверджуючого документу"
                        error={props.formdataerrs.statusesDecisions.sellingEntityApproval.x_verificationDocuments == "" ? false : true}
                        helperText={props.formdataerrs.statusesDecisions.sellingEntityApproval.x_verificationDocuments}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        select
                        id="statusesDecisions.governingEntityApproval.verificationPresence"
                        name="statusesDecisions.governingEntityApproval.verificationPresence"
                        value={props.formdata.statusesDecisions.governingEntityApproval.verificationPresence}
                        onChange={props.handleChange}
                        label="Погодження органу управління Наявність та необхідність рішення"
                    >
                        {Object.keys(verification3List).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {verification3List[index].uk_UA}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.governingEntityApproval.x_verificationDocuments"
                        name="statusesDecisions.governingEntityApproval.x_verificationDocuments"
                        value={props.formdata.statusesDecisions.governingEntityApproval.x_verificationDocuments}
                        onChange={props.handleChange}
                        label="Погодження органу управління Реквізити підтверджуючого документу"
                        error={props.formdataerrs.statusesDecisions.governingEntityApproval.x_verificationDocuments == "" ? false : true}
                        helperText={props.formdataerrs.statusesDecisions.governingEntityApproval.x_verificationDocuments}
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                id="statusesDecisions.maintenanceRepairAgreement.verificationPresence"
                                name="statusesDecisions.maintenanceRepairAgreement.verificationPresence"
                                value={props.formdata.statusesDecisions.maintenanceRepairAgreement.verificationPresence}
                                checked={props.formdata.statusesDecisions.maintenanceRepairAgreement.verificationPresence}
                                onChange={() => {
                                    const name = "statusesDecisions.maintenanceRepairAgreement.verificationPresence";
                                    const updatePath = name.split(".");
                                    props.setFormdata({
                                        _path: updatePath,
                                        _value: !props.formdata.statusesDecisions.maintenanceRepairAgreement.verificationPresence,
                                    });
                                }}
                                color="primary"
                            />
                        }
                        label="Інформація про згоду на здійснення поточного та/або капітального ремонту орендованого майна Наявність"
                        labelPlacement="end"
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.maintenanceRepairAgreement.x_verificationDocuments"
                        name="statusesDecisions.maintenanceRepairAgreement.x_verificationDocuments"
                        value={props.formdata.statusesDecisions.maintenanceRepairAgreement.x_verificationDocuments}
                        onChange={props.handleChange}
                        label="Інформація про згоду на здійснення поточного та/або капітального ремонту орендованого майна Реквізити"
                        error={props.formdataerrs.statusesDecisions.maintenanceRepairAgreement.x_verificationDocuments == "" ? false : true}
                        helperText={props.formdataerrs.statusesDecisions.maintenanceRepairAgreement.x_verificationDocuments}
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                id="statusesDecisions.privatizationDecision.verificationPresence"
                                name="statusesDecisions.privatizationDecision.verificationPresence"
                                value={props.formdata.statusesDecisions.privatizationDecision.verificationPresence}
                                checked={props.formdata.statusesDecisions.privatizationDecision.verificationPresence}
                                onChange={() => {
                                    const name = "statusesDecisions.privatizationDecision.verificationPresence";
                                    const updatePath = name.split(".");
                                    props.setFormdata({
                                        _path: updatePath,
                                        _value: !props.formdata.statusesDecisions.privatizationDecision.verificationPresence,
                                    });
                                }}
                                color="primary"
                            />
                        }
                        label="Рішення про передачу об'єкта на приватизацію Наявність рішення"
                        labelPlacement="end"
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.privatizationDecision.x_verificationDocuments"
                        name="statusesDecisions.privatizationDecision.x_verificationDocuments"
                        value={props.formdata.statusesDecisions.privatizationDecision.x_verificationDocuments}
                        onChange={props.handleChange}
                        label="Рішення про передачу об'єкта на приватизацію Реквізити підтверджуючого документу"
                        error={props.formdataerrs.statusesDecisions.privatizationDecision.x_verificationDocuments == "" ? false : true}
                        helperText={props.formdataerrs.statusesDecisions.privatizationDecision.x_verificationDocuments}
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                id="statusesDecisions.investmentDecision.verificationPresence"
                                name="statusesDecisions.investmentDecision.verificationPresence"
                                value={props.formdata.statusesDecisions.investmentDecision.verificationPresence}
                                checked={props.formdata.statusesDecisions.investmentDecision.verificationPresence}
                                onChange={() => {
                                    const name = "statusesDecisions.investmentDecision.verificationPresence";
                                    const updatePath = name.split(".");
                                    props.setFormdata({
                                        _path: updatePath,
                                        _value: !props.formdata.statusesDecisions.investmentDecision.verificationPresence,
                                    });
                                }}
                                color="primary"
                            />
                        }
                        label="Рішення про передачу проведення інвестиційного конкурсу Наявність"
                        labelPlacement="end"
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.investmentDecision.x_verificationDocuments"
                        name="statusesDecisions.investmentDecision.x_verificationDocuments"
                        value={props.formdata.statusesDecisions.investmentDecision.x_verificationDocuments}
                        onChange={props.handleChange}
                        label="Рішення про передачу проведення інвестиційного конкурсу Реквізити"
                        error={props.formdataerrs.statusesDecisions.investmentDecision.x_verificationDocuments == "" ? false : true}
                        helperText={props.formdataerrs.statusesDecisions.investmentDecision.x_verificationDocuments}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        select
                        id="statusesDecisions.heritageApproval.verificationPresence"
                        name="statusesDecisions.heritageApproval.verificationPresence"
                        value={props.formdata.statusesDecisions.heritageApproval.verificationPresence}
                        onChange={props.handleChange}
                        label="Погодження органу управління Наявність та необхідність рішення"
                    >
                        {Object.keys(verification3List).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {verification3List[index].uk_UA}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.heritageApproval.x_verificationDocuments"
                        name="statusesDecisions.heritageApproval.x_verificationDocuments"
                        value={props.formdata.statusesDecisions.heritageApproval.x_verificationDocuments}
                        onChange={props.handleChange}
                        label="Погодження органу охорони культурної спадщини Реквізити"
                        error={props.formdataerrs.statusesDecisions.heritageApproval.x_verificationDocuments == "" ? false : true}
                        helperText={props.formdataerrs.statusesDecisions.heritageApproval.x_verificationDocuments}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.culturalHeritageCondition"
                        name="statusesDecisions.culturalHeritageCondition"
                        value={props.formdata.statusesDecisions.culturalHeritageCondition}
                        onChange={props.handleChange}
                        label="Стан пам'ятки культурної спадщини"
                        error={props.formdataerrs.statusesDecisions.culturalHeritageCondition == "" ? false : true}
                        helperText={props.formdataerrs.statusesDecisions.culturalHeritageCondition}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.registrationState"
                        name="statusesDecisions.registrationState"
                        select
                        value={props.formdata.statusesDecisions.registrationState}
                        onChange={props.handleChange}
                        label="Стан державної реєстрації об'єкту"
                        error={props.formdataerrs.statusesDecisions.registrationState == "" ? false : true}
                        helperText={props.formdataerrs.statusesDecisions.registrationState}
                    >
                        {Object.keys(registrationStateList).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {registrationStateList[index].uk_UA}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="statusesDecisions.registrationRequisites"
                        name="statusesDecisions.registrationRequisites"
                        value={props.formdata.statusesDecisions.registrationRequisites}
                        onChange={props.handleChange}
                        label="Реквізити державної реєстрації об'єкту"
                        error={props.formdataerrs.statusesDecisions.registrationRequisites == "" ? false : true}
                        helperText={props.formdataerrs.statusesDecisions.registrationRequisites}
                    />
                </div>
                <Typography component="p">
                    Рішення про затвердження переліку об’єктів, або про включення нового об’єкта до переліку
                </Typography>
                <div style={{ paddingLeft: "1em" }}>
                    <FormControlLabel
                        control={
                            <Checkbox
                                id="statusesDecisions.propertyOwnerApproval.verificationPresence"
                                name="statusesDecisions.propertyOwnerApproval.verificationPresence"
                                value={props.formdata.statusesDecisions.propertyOwnerApproval.verificationPresence}
                                checked={props.formdata.statusesDecisions.propertyOwnerApproval.verificationPresence}
                                onChange={() => {
                                    const name = "statusesDecisions.propertyOwnerApproval.verificationPresence";
                                    const updatePath = name.split(".");
                                    props.setFormdata({
                                        _path: updatePath,
                                        _value: !props.formdata.statusesDecisions.propertyOwnerApproval.verificationPresence,
                                    });
                                }}
                                color="primary"
                            />
                        }
                        label="Наявність рішення"
                        labelPlacement="end"
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="registryDecision.x_verificationDocuments"
                        name="registryDecision.x_verificationDocuments"
                        value={props.formdata.registryDecision.x_verificationDocuments}
                        onChange={props.handleChange}
                        label="Реквізити підтверджуючого документу"
                        error={props.formdataerrs.registryDecision.x_verificationDocuments == "" ? false : true}
                        helperText={props.formdataerrs.registryDecision.x_verificationDocuments}
                    />
                </div>
            </div>
            <br />
            <br />
            <Grid container direction="row" spacing={2}>
                <Grid item xs={6}>
                    <Btn
                        //onClick={handleNext}
                        variant="outlined"
                        color="default"
                        size="small"
                        onClick={() => {
                            props.setFormStep("rules");
                            setTimeout(function() {
                                window.scrollTo(0, 0);
                            }, 500);
                        }}
                    >
                        Назад
                    </Btn>
                </Grid>
                <Grid item xs={6} className={classes.bottombtn}>
                    <Btn
                        //onClick={handleNext}
                        variant="outlined"
                        color="default"
                        size="small"
                        onClick={() => {
                            props.setFormStep("propertyOwner");
                            setTimeout(function() {
                                window.scrollTo(0, 0);
                            }, 500);
                        }}
                    >
                        Далі
                    </Btn>
                </Grid>
            </Grid>
        </div>
    );
}
