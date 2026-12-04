import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import MenuItem from "@material-ui/core/MenuItem";
import InputAdornment from "@material-ui/core/InputAdornment";
import Typography from "@material-ui/core/Typography";

import DateFnsUtils from "@date-io/date-fns";
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import TreeSelect from "../../components/TreeSelect.js";
import Btn from "../../components/Btn.js";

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

const RegionList = {
    "Автономна Республіка Крим": "Автономна Республіка Крим",
    "Вінницька область": "Вінницька область",
    "Волинська область": "Волинська область",
    "Дніпропетровська область": "Дніпропетровська область",
    "Донецька область": "Донецька область",
    "Житомирська область": "Житомирська область",
    "Закарпатська область": "Закарпатська область",
    "Запорізька область": "Запорізька область",
    "Івано-Франківська область": "Івано-Франківська область",
    "Київська область": "Київська область",
    Київ: "Київ",
    "Кіровоградська область": "Кіровоградська область",
    "Луганська область": "Луганська область",
    "Львівська область": "Львівська область",
    "Миколаївська область": "Миколаївська область",
    "Одеська область": "Одеська область",
    "Полтавська область": "Полтавська область",
    "Рівненська область": "Рівненська область",
    Севастополь: "Севастополь",
    "Сумська область": "Сумська область",
    "Тернопільська область": "Тернопільська область",
    "Харківська область": "Харківська область",
    "Херсонська область": "Херсонська область",
    "Хмельницька область": "Хмельницька область",
    "Черкаська область": "Черкаська область",
    "Чернівецька область": "Чернівецька область",
    "Чернігівська область": "Чернігівська область",
};

const ua_identifiersList = {
    "UA-EDR": {
        country: "Ukraine",
        legalNameEn: "EDRPOU",
        legalNameUa: "ЄДРПОУ",
        pattern: "[0-9]{8}$",
    },
    "UA-IPN": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН",
        pattern: "[0-9]{10}$",
    },
    "UA-PASSPORT": {
        country: "Ukraine",
        legalNameEn: "Passport",
        legalNameUa: "Паспорт",
        pattern: "[А-ЯA-Z]{2}[0-9]{6}$",
    },
    "UA-ID-CARD": {
        country: "Ukraine",
        legalNameEn: "ID Card",
        legalNameUa: "ID-карта",
        pattern: "[0-9]{9}$",
    },
    "UA-IPN-FOP": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН (ФОП)",
        pattern: "[0-9]{10}$",
    },
};

const prefix = "initialProps.currentTenants.0";

export default function FormCurrentTenant(props) {
    const classes = useStyles();

    const getChainValue = (obj, names) => {
        var res = "";
        if (obj != undefined) {
            var tmpobj = obj;
            for (let prop in names) {
                var e = names[prop];
                if (tmpobj[e] != undefined) {
                    tmpobj = tmpobj[e];
                } else {
                    return "";
                }
            }
            res = tmpobj;
        }
        return res;
    };

    const getVal = (path) => {
        var updatePath = (prefix + "." + path).split(".");
        return updatePath.reduce((o, i) => (o && o[i] !== undefined ? o[i] : ""), props.formdata);
    };

    const getErr = (path) => {
        var updatePath = (prefix + "." + path).split(".");
        return updatePath.reduce((o, i) => (o && o[i] !== undefined ? o[i] : ""), props.formdataerrs);
    };

    const getValChain = (...names) => {
        return getChainValue(props.formdata.initialProps.currentTenants[0], names);
    };

    const getErrChain = (...names) => {
        return getChainValue(props.formdataerrs.initialProps.currentTenants[0], names);
    };

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        var requiredList = [
            prefix + ".identifier.scheme",
            prefix + ".identifier.id",
            prefix + ".contract.currentContractTime.dateFrom",
            prefix + ".contract.currentContractTime.dateTill",
            prefix + ".contract.monthlyRentSum.amount",
            prefix + ".essentialImprovements.essentialCost.amount",
            prefix + ".essentialImprovements.improvementsTime.dateTill",
            prefix + ".essentialImprovements.compensationTerms",
            prefix + ".essentialImprovements.essentialConsent",
            prefix + ".essentialImprovements.orderCost",
            prefix + ".address.postalCode",
        ];

        for (var prop in requiredList) {
            var e = requiredList[prop];
            var v = e.split(".").reduce((o, i) => (o && o[i] !== undefined ? o[i] : ""), props.formdata);
            if (v === "" || v === undefined || v === null || v === 0) {
                var updatePath = e.split(".");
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

        var postalCode = getChainValue(props.formdata.initialProps.currentTenants[0], ["address", "postalCode"]);
        if (postalCode && !/^[0-9]{5}$/.test(postalCode)) {
            props.setFormdataerrs({
                _path: (prefix + ".address.postalCode").split("."),
                _value: "Поштовий індекс має містити 5 цифр",
            });
            return false;
        }

        var dateFrom = getChainValue(props.formdata.initialProps.currentTenants[0], ["contract", "currentContractTime", "dateFrom"]);
        var dateTill = getChainValue(props.formdata.initialProps.currentTenants[0], ["contract", "currentContractTime", "dateTill"]);
        if (dateFrom && dateTill && new Date(dateTill) <= new Date(dateFrom)) {
            props.setFormdataerrs({
                _path: (prefix + ".contract.currentContractTime.dateTill").split("."),
                _value: "Дата закінчення має бути пізніше дати укладення",
            });
            return false;
        }

        props.setFormStep("accounts");
        setTimeout(function () {
            window.scrollTo(0, 0);
        }, 500);
    };

    return (
        <div className={classes.root}>
            <Typography variant="h6">Дані про чинного орендаря</Typography>
            <div style={{ paddingLeft: "1em" }}>
                <TextField
                    margin="normal"
                    fullWidth
                    id={prefix + ".name.uk_UA"}
                    name={prefix + ".name.uk_UA"}
                    value={getValChain("name", "uk_UA")}
                    onChange={props.handleChange}
                    label="Найменування"
                    error={getErrChain("name", "uk_UA") == "" ? false : true}
                    helperText={getErrChain("name", "uk_UA")}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={prefix + ".identifier.scheme"}
                    name={prefix + ".identifier.scheme"}
                    required
                    select
                    value={getValChain("identifier", "scheme")}
                    onChange={props.handleChange}
                    label="Тип ідентифікації"
                    error={getErrChain("identifier", "scheme") == "" ? false : true}
                    helperText={getErrChain("identifier", "scheme")}
                >
                    {Object.keys(ua_identifiersList).map((index) => {
                        return (
                            <MenuItem key={index} value={index}>
                                {ua_identifiersList[index].legalNameUa}
                            </MenuItem>
                        );
                    })}
                </TextField>
                <TextField
                    margin="normal"
                    fullWidth
                    id={prefix + ".identifier.id"}
                    name={prefix + ".identifier.id"}
                    required
                    value={getValChain("identifier", "id")}
                    onChange={props.handleChange}
                    label="Ідентифікатор"
                    error={getErrChain("identifier", "id") == "" ? false : true}
                    helperText={getErrChain("identifier", "id")}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={prefix + ".identifier.legalName.uk_UA"}
                    name={prefix + ".identifier.legalName.uk_UA"}
                    value={getValChain("identifier", "legalName", "uk_UA")}
                    onChange={props.handleChange}
                    label="Повна юридична назва"
                    error={getErrChain("identifier", "legalName", "uk_UA") == "" ? false : true}
                    helperText={getErrChain("identifier", "legalName", "uk_UA")}
                />
                <TreeSelect
                    onChange={(v) => {
                        var list = [];
                        if (v != "") {
                            list = v.split(" - ");
                        }
                        const name = prefix + ".address.addressID.id";
                        const updatePath = name.split(".");
                        props.setFormdata({
                            _path: updatePath,
                            _value: list[0],
                        });
                    }}
                    url="/api/cdb3/getdict/koatuu"
                    label="Код об'єктів адміністративно-територіального устрою України"
                    value={getValChain("address", "addressID", "id")}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={prefix + ".address.streetAddress.uk_UA"}
                    name={prefix + ".address.streetAddress.uk_UA"}
                    value={getValChain("address", "streetAddress", "uk_UA")}
                    onChange={props.handleChange}
                    label="Адреса"
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={prefix + ".address.locality.uk_UA"}
                    name={prefix + ".address.locality.uk_UA"}
                    value={getValChain("address", "locality", "uk_UA")}
                    onChange={props.handleChange}
                    label="Населений пункт"
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={prefix + ".address.region.uk_UA"}
                    name={prefix + ".address.region.uk_UA"}
                    value={getValChain("address", "region", "uk_UA")}
                    onChange={props.handleChange}
                    label="Область"
                    select
                >
                    {Object.keys(RegionList).map((index) => {
                        return (
                            <MenuItem key={index} value={index}>
                                {RegionList[index]}
                            </MenuItem>
                        );
                    })}
                </TextField>
                <TextField
                    margin="normal"
                    fullWidth
                    id={prefix + ".address.postalCode"}
                    name={prefix + ".address.postalCode"}
                    value={getValChain("address", "postalCode")}
                    onChange={props.handleChange}
                    label="Поштовий індекс"
                    error={!!getErrChain("address", "postalCode")}
                    helperText={getErrChain("address", "postalCode") || ""}
                    inputProps={{ pattern: "[0-9]{5}" }}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={prefix + ".address.countryName.uk_UA"}
                    name={prefix + ".address.countryName.uk_UA"}
                    value={getValChain("address", "countryName", "uk_UA")}
                    onChange={props.handleChange}
                    label="Країна"
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={prefix + ".representativeInfo"}
                    name={prefix + ".representativeInfo"}
                    value={getValChain("representativeInfo")}
                    onChange={props.handleChange}
                    label="Інформація щодо підтвердження повноважень"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                />
            </div>

            <div style={{ paddingLeft: "1em" }}>
                <Typography variant="h6">Інформація про договір</Typography>
                <div style={{ paddingLeft: "1em" }}>
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Дата укладення договору оренди"
                            fullWidth
                            ampm={false}
                            autoOk={true}
                            maxDate={new Date(2200, 1, 1)}
                            value={
                                getValChain("contract", "currentContractTime", "dateFrom") &&
                                getValChain("contract", "currentContractTime", "dateFrom") != ""
                                    ? getValChain("contract", "currentContractTime", "dateFrom")
                                    : null
                            }
                            onChange={(date) => {
                                const name = prefix + ".contract.currentContractTime.dateFrom";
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
                                getErrChain("contract", "currentContractTime", "dateFrom") == "" ? false : true
                            }
                            helperText={getErrChain("contract", "currentContractTime", "dateFrom")}
                        />
                    </MuiPickersUtilsProvider>
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Дата закінчення договору оренди"
                            fullWidth
                            ampm={false}
                            autoOk={true}
                            maxDate={new Date(2200, 1, 1)}
                            value={
                                getValChain("contract", "currentContractTime", "dateTill") &&
                                getValChain("contract", "currentContractTime", "dateTill") != ""
                                    ? getValChain("contract", "currentContractTime", "dateTill")
                                    : null
                            }
                            onChange={(date) => {
                                const name = prefix + ".contract.currentContractTime.dateTill";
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
                                getErrChain("contract", "currentContractTime", "dateTill") == "" ? false : true
                            }
                            helperText={getErrChain("contract", "currentContractTime", "dateTill")}
                        />
                    </MuiPickersUtilsProvider>
                    <TextField
                        margin="normal"
                        fullWidth
                        id={prefix + ".contract.monthlyRentSum.amount"}
                        name={prefix + ".contract.monthlyRentSum.amount"}
                        value={getValChain("contract", "monthlyRentSum", "amount")}
                        onChange={props.handleChange}
                        label="Місячна орендна плата"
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
                        error={
                            !!getErrChain("contract", "monthlyRentSum", "amount")
                        }
                        helperText={getErrChain("contract", "monthlyRentSum", "amount") || ""}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={prefix + ".contract.rentedArea"}
                        name={prefix + ".contract.rentedArea"}
                        value={getValChain("contract", "rentedArea")}
                        onChange={props.handleChange}
                        label="Орендована площа"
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
                        onWheel={(e) => e.target.blur()}
                    />
                </div>
            </div>

            <div style={{ paddingLeft: "1em" }}>
                <Typography variant="h6">Інформація про невід'ємні поліпшення</Typography>
                <div style={{ paddingLeft: "1em" }}>
                    <TextField
                        margin="normal"
                        fullWidth
                        id={prefix + ".essentialImprovements.essentialCost.amount"}
                        name={prefix + ".essentialImprovements.essentialCost.amount"}
                        value={getValChain("essentialImprovements", "essentialCost", "amount")}
                        onChange={props.handleChange}
                        label="Вартість невід'ємних поліпшень"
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
                        error={
                            !!getErrChain("essentialImprovements", "essentialCost", "amount")
                        }
                        helperText={getErrChain("essentialImprovements", "essentialCost", "amount") || ""}
                    />
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Період початку поліпшень"
                            fullWidth
                            ampm={false}
                            autoOk={true}
                            maxDate={new Date(2200, 1, 1)}
                            value={
                                getValChain("essentialImprovements", "improvementsTime", "dateFrom") &&
                                getValChain("essentialImprovements", "improvementsTime", "dateFrom") != ""
                                    ? getValChain("essentialImprovements", "improvementsTime", "dateFrom")
                                    : null
                            }
                            onChange={(date) => {
                                const name =
                                    prefix + ".essentialImprovements.improvementsTime.dateFrom";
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
                        />
                    </MuiPickersUtilsProvider>
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Період завершення поліпшень"
                            fullWidth
                            ampm={false}
                            autoOk={true}
                            maxDate={new Date(2200, 1, 1)}
                            value={
                                getValChain("essentialImprovements", "improvementsTime", "dateTill") &&
                                getValChain("essentialImprovements", "improvementsTime", "dateTill") != ""
                                    ? getValChain("essentialImprovements", "improvementsTime", "dateTill")
                                    : null
                            }
                            onChange={(date) => {
                                const name =
                                    prefix + ".essentialImprovements.improvementsTime.dateTill";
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
                                getErrChain("essentialImprovements", "improvementsTime", "dateTill") == ""
                                    ? false
                                    : true
                            }
                            helperText={getErrChain("essentialImprovements", "improvementsTime", "dateTill")}
                        />
                    </MuiPickersUtilsProvider>
                    <TextField
                        margin="normal"
                        fullWidth
                        id={prefix + ".essentialImprovements.compensationTerms"}
                        name={prefix + ".essentialImprovements.compensationTerms"}
                        value={getValChain("essentialImprovements", "compensationTerms")}
                        onChange={props.handleChange}
                        label="Умови компенсації"
                        variant="outlined"
                        multiline
                        rows={2}
                        rowsMax={6}
                        error={
                            getErrChain("essentialImprovements", "compensationTerms") == ""
                                ? false
                                : true
                        }
                        helperText={getErrChain("essentialImprovements", "compensationTerms")}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={prefix + ".essentialImprovements.essentialConsent"}
                        name={prefix + ".essentialImprovements.essentialConsent"}
                        value={getValChain("essentialImprovements", "essentialConsent")}
                        onChange={props.handleChange}
                        label="Рішення про згоду на невід'ємні поліпшення"
                        variant="outlined"
                        multiline
                        rows={2}
                        rowsMax={6}
                        error={
                            getErrChain("essentialImprovements", "essentialConsent") == ""
                                ? false
                                : true
                        }
                        helperText={getErrChain("essentialImprovements", "essentialConsent")}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={prefix + ".essentialImprovements.orderCost"}
                        name={prefix + ".essentialImprovements.orderCost"}
                        value={getValChain("essentialImprovements", "orderCost")}
                        onChange={props.handleChange}
                        label="Наказ про затвердження висновку про вартість об'єкта приватизації"
                        variant="outlined"
                        multiline
                        rows={2}
                        rowsMax={6}
                        error={
                            getErrChain("essentialImprovements", "orderCost") == "" ? false : true
                        }
                        helperText={getErrChain("essentialImprovements", "orderCost")}
                    />
                </div>
            </div>

            <br />
            <br />
            <Grid container direction="row" spacing={2}>
                <Grid item xs={6}>
                    <Btn
                        variant="outlined"
                        color="default"
                        size="small"
                        onClick={() => {
                            props.setFormStep("main");
                            setTimeout(function () {
                                window.scrollTo(0, 0);
                            }, 500);
                        }}
                    >
                        Назад
                    </Btn>
                </Grid>
                <Grid item xs={6} className={classes.bottombtn}>
                    <Btn variant="outlined" color="default" size="small" onClick={handleNext}>
                        Далі
                    </Btn>
                </Grid>
            </Grid>
        </div>
    );
}
