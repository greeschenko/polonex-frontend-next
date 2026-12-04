import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

import MenuItem from "@material-ui/core/MenuItem";

import TreeSelect from "../../components/TreeSelect.js";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import InputAdornment from "@material-ui/core/InputAdornment";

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

const ua_priorityTransferInfosList = {
    "": {
        "en_US": "Tenant",
        "uk_UA": "Не вказано"
    },
    "0": {
        "en_US": "Tenant",
        "uk_UA": "Орендаря"
    },
    "1": {
        "en_US": "Subsurface user",
        "uk_UA": "Надрокористувача"
    }
}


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
    "": {
        legalNameUa: "Не вказано"
    },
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

export default function OrgsFormOne(props) {
    const classes = useStyles();

    const handleAddressIDChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "currentTenants." + props.index + ".address.addressID.id";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[props.index],
        });
    };

    const getChainValue = (obj, names) => {
        var res = "";
        if (obj != undefined) {
            var tmpobj = obj
            for (let prop in names) {
                var e = names[prop];
                console.log(e, tmpobj[e]);
                if (tmpobj[e] != undefined) {
                    tmpobj = tmpobj[e];
                } else {
                    return "";
                }
            }
            res = tmpobj
        }

        return res;
    }

    return (
        <div className={classes.root}>
            <div>
                <div style={{ paddingLeft: "1em" }}>
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants." + props.index + ".identifier.scheme"}
                        name={"currentTenants." + props.index + ".identifier.scheme"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        select
                        value={getChainValue(props.formdata.currentTenants[props.index], ["identifier", "scheme"])}
                        onChange={props.handleChange}
                        label="Тип ідентифікації"
                        error={getChainValue(props.formdataerrs.currentTenants[props.index], ["identifier", "scheme"]) == "" ? false : true}
                        helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["identifier", "scheme"])}
                        disabled={!props.isUpdate}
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
                        id={"currentTenants." + props.index + ".identifier.id"}
                        name={"currentTenants." + props.index + ".identifier.id"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={getChainValue(props.formdata.currentTenants[props.index], ["identifier", "id"])}
                        onChange={props.handleChange}
                        label="Ідентифікатор"
                        error={getChainValue(props.formdataerrs.currentTenants[props.index], ["identifier", "id"]) == "" ? false : true}
                        helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["identifier", "id"])}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants." + props.index + ".identifier.legalName.uk_UA"}
                        name={"currentTenants." + props.index + ".identifier.legalName.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={getChainValue(props.formdata.currentTenants[props.index], ["identifier", "legalName", "uk_UA"])}
                        onChange={props.handleChange}
                        label="Повна юридична назва"
                        error={getChainValue(props.formdataerrs.currentTenants[props.index], ["identifier", "legalName", "uk_UA"]) == "" ? false : true}
                        helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["identifier", "legalName", "uk_UA"])}
                        disabled={!props.isUpdate}
                    />
                    <TreeSelect
                        onChange={handleAddressIDChange}
                        url="/api/cdb3/getdict/koatuu"
                        label="Код об’єктів адміністративно-територіального устрою України"
                        value={getChainValue(props.formdata.currentTenants[props.index], ["address", "addressID", "id"])}
                        index={props.orgType}
                        error={getChainValue(props.formdataerrs.currentTenants[props.index], ["address", "addressID", "id"]) == "" ? false : true}
                        helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["address", "addressID", "id"])}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants." + props.index + ".address.streetAddress.uk_UA"}
                        name={"currentTenants." + props.index + ".address.streetAddress.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={getChainValue(props.formdata.currentTenants[props.index], ["address", "streetAddress", "uk_UA"])}
                        onChange={props.handleChange}
                        label="Адреса"
                        error={getChainValue(props.formdataerrs.currentTenants[props.index], ["address", "streetAddress", "uk_UA"]) == "" ? false : true}
                        helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["address", "streetAddress", "uk_UA"])}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants." + props.index + ".address.locality.uk_UA"}
                        name={"currentTenants." + props.index + ".address.locality.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={getChainValue(props.formdata.currentTenants[props.index], ["address", "locality", "uk_UA"])}
                        onChange={props.handleChange}
                        label="Населений пункт"
                        error={getChainValue(props.formdataerrs.currentTenants[props.index], ["address", "locality", "uk_UA"]) == "" ? false : true}
                        helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["address", "locality", "uk_UA"])}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants." + props.index + ".address.region.uk_UA"}
                        name={"currentTenants." + props.index + ".address.region.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={getChainValue(props.formdata.currentTenants[props.index], ["address", "region", "uk_UA"])}
                        onChange={props.handleChange}
                        label="Область"
                        error={getChainValue(props.formdataerrs.currentTenants[props.index], ["address", "region", "uk_UA"]) == "" ? false : true}
                        helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["address", "region", "uk_UA"])}
                        select
                        disabled={!props.isUpdate}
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
                        id={"currentTenants." + props.index + ".address.postalCode"}
                        name={"currentTenants." + props.index + ".address.postalCode"}
                        value={getChainValue(props.formdata.currentTenants[props.index], ["address", "postalCode"])}
                        onChange={props.handleChange}
                        label="Поштовий індекс"
                        error={getChainValue(props.formdataerrs.currentTenants[props.index], ["address", "postalCode"]) == "" ? false : true}
                        helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["address", "postalCode"])}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants." + props.index + ".address.countryName.uk_UA"}
                        name={"currentTenants." + props.index + ".address.countryName.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={getChainValue(props.formdata.currentTenants[props.index], ["address", "countryName", "uk_UA"])}
                        onChange={props.handleChange}
                        label="Країна"
                        disabled={!props.isUpdate}
                    />
                    {/*<div>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"currentTenants."+props.index+".contactPoint.name.uk_UA"}
                            name={"currentTenants."+props.index+".contactPoint.name.uk_UA"}
                            required={props.orgType != "governer" && props.orgType != "currentTenant"}
                            value={props.formdata.currentTenants[props.index] ? props.formdata.currentTenants[props.index].contactPoint.name.uk_UA : ""}
                            onChange={props.handleChange}
                            label="Представник ПІБ"
                            error={props.formdataerrs.currentTenants[props.index].contactPoint.name.uk_UA == "" ? false : true}
                            helperText={props.formdataerrs.currentTenants[props.index].contactPoint.name.uk_UA}
                            disabled={!props.isUpdate}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"currentTenants."+props.index+".contactPoint.email"}
                            name={"currentTenants."+props.index+".contactPoint.email"}
                            required={props.orgType != "governer" && props.orgType != "currentTenant"}
                            value={props.formdata.currentTenants[props.index] ? props.formdata.currentTenants[props.index].contactPoint.email : ""}
                            onChange={props.handleChange}
                            label="Представник Email"
                            error={props.formdataerrs.currentTenants[props.index].contactPoint.email == "" ? false : true}
                            helperText={props.formdataerrs.currentTenants[props.index].contactPoint.email}
                            disabled={!props.isUpdate}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"currentTenants."+props.index+".contactPoint.telephone"}
                            name={"currentTenants."+props.index+".contactPoint.telephone"}
                            required={props.orgType != "governer" && props.orgType != "currentTenant"}
                            value={props.formdata.currentTenants[props.index] ? props.formdata.currentTenants[props.index].contactPoint.telephone : ""}
                            onChange={props.handleChange}
                            label="Представник Телефон"
                            error={props.formdataerrs.currentTenants[props.index].contactPoint.telephone == "" ? false : true}
                            helperText={props.formdataerrs.currentTenants[props.index].contactPoint.telephone}
                            disabled={!props.isUpdate}
                        />
                    </div>*/}
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants." + props.index + ".representativeInfo"}
                        name={"currentTenants." + props.index + ".representativeInfo"}
                        value={getChainValue(props.formdata.currentTenants[props.index], ["representativeInfo"])}
                        onChange={props.handleChange}
                        label="Інформація щодо підтвердження повноважень"
                        error={getChainValue(props.formdataerrs.currentTenants[props.index], ["representativeInfo"]) == "" ? false : true}
                        helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["representativeInfo"])}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants." + props.index + ".currentTenantValue.amount"}
                        name={"currentTenants." + props.index + ".currentTenantValue.amount"}
                        required
                        value={getChainValue(props.formdata.currentTenants[props.index], ["currentTenantValue", "amount"])}
                        onChange={props.handleChange}
                        label="Орендна ставка (сума на рік)"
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
                    {props.showContractTime ? (
                        <div>
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label="Дата укладення договору оренди"
                                    fullWidth
                                    ampm={false}
                                    autoOk={true}
                                    maxDate={new Date(2200, 1, 1)}
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={
                                        props.formdata.currentTenants[props.index] &&
                                            props.formdata.currentTenants[props.index].currentContractTime &&
                                            props.formdata.currentTenants[props.index].currentContractTime.dateFrom &&
                                            props.formdata.currentTenants[props.index].currentContractTime.dateFrom != ""
                                            ? props.formdata.currentTenants[props.index].currentContractTime.dateFrom
                                            : null
                                    }
                                    onChange={(date) => {
                                        const name = "currentTenants." + props.index + ".currentContractTime.dateFrom";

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
                                    error={getChainValue(props.formdataerrs.currentTenants[props.index], ["currentContractTime", "dateFrom"]) == "" ? false : true}
                                    helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["currentContractTime", "dateFrom"])}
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
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={
                                        props.formdata.currentTenants[props.index] &&
                                            props.formdata.currentTenants[props.index].currentContractTime &&
                                            props.formdata.currentTenants[props.index].currentContractTime.dateTill &&
                                            props.formdata.currentTenants[props.index].currentContractTime.dateTill != ""
                                            ? props.formdata.currentTenants[props.index].currentContractTime.dateTill
                                            : null
                                    }
                                    onChange={(date) => {
                                        const name = "currentTenants." + props.index + ".currentContractTime.dateTill";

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
                                    error={getChainValue(props.formdataerrs.currentTenants[props.index], ["currentContractTime", "dateTill"]) == "" ? false : true}
                                    helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["currentContractTime", "dateTill"])}
                                />
                            </MuiPickersUtilsProvider>
                        </div>
                    ) : (
                        ""
                    )}
                    {
                        !props.noInfo && <div>
                            <p>Інформація про передачу переважного права</p>
                            <div style={{ paddingLeft: "2em" }}>

                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"currentTenants." + props.index + ".priorityTransferInfo.transferredFrom"}
                                    name={"currentTenants." + props.index + ".priorityTransferInfo.transferredFrom"}
                                    required={props.orgType != "governer" && props.orgType != "currentTenant"}
                                    select
                                    value={getChainValue(props.formdata.currentTenants[props.index], ["priorityTransferInfo", "transferredFrom"])}
                                    onChange={props.handleChange}
                                    label="Право передано від"
                                    error={getChainValue(props.formdataerrs.currentTenants[props.index], ["priorityTransferInfo", "transferredFrom"]) == "" ? false : true}
                                    helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["priorityTransferInfo", "transferredFrom"])}
                                    disabled={!props.isUpdate}
                                >
                                    {Object.keys(ua_priorityTransferInfosList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={index}>
                                                {ua_priorityTransferInfosList[index].uk_UA}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"currentTenants." + props.index + ".priorityTransferInfo.identifier.scheme"}
                                    name={"currentTenants." + props.index + ".priorityTransferInfo.identifier.scheme"}
                                    required={props.orgType != "governer" && props.orgType != "currentTenant"}
                                    select
                                    value={getChainValue(props.formdata.currentTenants[props.index], ["priorityTransferInfo", "identifier", "scheme"])}
                                    onChange={props.handleChange}
                                    label="Тип ідентифікації"
                                    error={getChainValue(props.formdataerrs.currentTenants[props.index], ["priorityTransferInfo", "identifier", "scheme"]) == "" ? false : true}
                                    helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["priorityTransferInfo", "identifier", "scheme"])}
                                    disabled={!props.isUpdate}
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
                                    id={"currentTenants." + props.index + ".priorityTransferInfo.identifier.id"}
                                    name={"currentTenants." + props.index + ".priorityTransferInfo.identifier.id"}
                                    required={props.orgType != "governer" && props.orgType != "currentTenant"}
                                    value={getChainValue(props.formdata.currentTenants[props.index], ["priorityTransferInfo", "identifier", "id"])}
                                    onChange={props.handleChange}
                                    label="Ідентифікатор"
                                    error={getChainValue(props.formdataerrs.currentTenants[props.index], ["priorityTransferInfo", "identifier", "id"]) == "" ? false : true}
                                    helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["priorityTransferInfo", "identifier", "id"])}
                                    disabled={!props.isUpdate}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"currentTenants." + props.index + ".priorityTransferInfo.identifier.legalName.uk_UA"}
                                    name={"currentTenants." + props.index + ".priorityTransferInfo.identifier.legalName.uk_UA"}
                                    required={props.orgType != "governer" && props.orgType != "currentTenant"}
                                    value={getChainValue(props.formdata.currentTenants[props.index], ["priorityTransferInfo", "identifier", "legalName", "uk_UA"])}
                                    onChange={props.handleChange}
                                    label="Повна юридична назва"
                                    error={getChainValue(props.formdataerrs.currentTenants[props.index], ["priorityTransferInfo", "identifier", "legalName", "uk_UA"]) == "" ? false : true}
                                    helperText={getChainValue(props.formdataerrs.currentTenants[props.index], ["priorityTransferInfo", "identifier", "legalName", "uk_UA"])}
                                    disabled={!props.isUpdate}
                                />
                            </div>
                        </div>
                    }

                </div>
            </div>
        </div>
    );
}
