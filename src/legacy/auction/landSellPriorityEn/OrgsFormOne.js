import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import Grid from "@material-ui/core/Grid";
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

export default function OrgsFormOne(props) {
    const classes = useStyles();

    const handleAddressIDChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "currentTenants.0.address.addressID.id";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[0],
        });
    };

    return (
        <div className={classes.root}>
            <div>
                <div style={{ paddingLeft: "1em" }}>
                    {/*<TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants.0.name.uk_UA"}
                        name={"currentTenants.0.name.uk_UA"}
                        value={
                            props.formdata.currentTenants[0] && props.formdata.currentTenants[0].name ? props.formdata.currentTenants[0].name.uk_UA : ""
                        }
                        onChange={props.handleChange}
                        label="Найменування"
                        error={props.formdataerrs.currentTenants[0].name.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.currentTenants[0].name.uk_UA}
                        disabled={!props.isUpdate}
                    />*/}
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants.0.identifier.scheme"}
                        name={"currentTenants.0.identifier.scheme"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        select
                        value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].identifier.scheme : ""}
                        onChange={props.handleChange}
                        label="Тип ідентифікації"
                        error={props.formdataerrs.currentTenants[0].identifier.scheme == "" ? false : true}
                        helperText={props.formdataerrs.currentTenants[0].identifier.scheme}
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
                        id={"currentTenants.0.identifier.id"}
                        name={"currentTenants.0.identifier.id"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].identifier.id : ""}
                        onChange={props.handleChange}
                        label="Ідентифікатор"
                        error={props.formdataerrs.currentTenants[0].identifier.id == "" ? false : true}
                        helperText={props.formdataerrs.currentTenants[0].identifier.id}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants.0.identifier.legalName.uk_UA"}
                        name={"currentTenants.0.identifier.legalName.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].identifier.legalName.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Повна юридична назва"
                        error={props.formdataerrs.currentTenants[0].identifier.legalName.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.currentTenants[0].identifier.legalName.uk_UA}
                        disabled={!props.isUpdate}
                    />
                    <TreeSelect
                        onChange={handleAddressIDChange}
                        url="/api/cdb3/getdict/koatuu"
                        label="Код об’єктів адміністративно-територіального устрою України"
                        value={
                            props.formdata.currentTenants[0] && props.formdata.currentTenants[0].address.addressID
                                ? props.formdata.currentTenants[0].address.addressID.id
                                : ""
                        }
                        index={props.orgType}
                        error={
                            !props.formdataerrs.currentTenants[0].address.addressID ||
                                props.formdataerrs.currentTenants[0].address.addressID.id == ""
                                ? false
                                : true
                        }
                        helperText={
                            props.formdataerrs.currentTenants[0].address.addressID ? props.formdataerrs.currentTenants[0].address.addressID.id : ""
                        }
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants.0.address.streetAddress.uk_UA"}
                        name={"currentTenants.0.address.streetAddress.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].address.streetAddress.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Адреса"
                        error={props.formdataerrs.currentTenants[0].address.streetAddress.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.currentTenants[0].address.streetAddress.uk_UA}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants.0.address.locality.uk_UA"}
                        name={"currentTenants.0.address.locality.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].address.locality.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Населений пункт"
                        error={props.formdataerrs.currentTenants[0].address.locality.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.currentTenants[0].address.locality.uk_UA}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants.0.address.region.uk_UA"}
                        name={"currentTenants.0.address.region.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].address.region.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Область"
                        error={props.formdataerrs.currentTenants[0].address.region.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.currentTenants[0].address.region.uk_UA}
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
                        id={"currentTenants.0.address.postalCode"}
                        name={"currentTenants.0.address.postalCode"}
                        value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].address.postalCode : ""}
                        onChange={props.handleChange}
                        label="Поштовий індекс"
                        error={props.formdataerrs.currentTenants[0].address.postalCode == "" ? false : true}
                        helperText={props.formdataerrs.currentTenants[0].address.postalCode}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants.0.address.countryName.uk_UA"}
                        name={"currentTenants.0.address.countryName.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].address.countryName.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Країна"
                        disabled={!props.isUpdate}
                    //error={props.formdataerrs.currentTenants[0].address.countryName.uk_UA == "" ? false : true}
                    //helperText={props.formdataerrs.currentTenants[0].address.countryName.uk_UA}
                    />
                    {/*<div>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"currentTenants.0.contactPoint.name.uk_UA"}
                            name={"currentTenants.0.contactPoint.name.uk_UA"}
                            required={props.orgType != "governer" && props.orgType != "currentTenant"}
                            value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].contactPoint.name.uk_UA : ""}
                            onChange={props.handleChange}
                            label="Представник ПІБ"
                            error={props.formdataerrs.currentTenants[0].contactPoint.name.uk_UA == "" ? false : true}
                            helperText={props.formdataerrs.currentTenants[0].contactPoint.name.uk_UA}
                            disabled={!props.isUpdate}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"currentTenants.0.contactPoint.email"}
                            name={"currentTenants.0.contactPoint.email"}
                            required={props.orgType != "governer" && props.orgType != "currentTenant"}
                            value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].contactPoint.email : ""}
                            onChange={props.handleChange}
                            label="Представник Email"
                            error={props.formdataerrs.currentTenants[0].contactPoint.email == "" ? false : true}
                            helperText={props.formdataerrs.currentTenants[0].contactPoint.email}
                            disabled={!props.isUpdate}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"currentTenants.0.contactPoint.telephone"}
                            name={"currentTenants.0.contactPoint.telephone"}
                            required={props.orgType != "governer" && props.orgType != "currentTenant"}
                            value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].contactPoint.telephone : ""}
                            onChange={props.handleChange}
                            label="Представник Телефон"
                            error={props.formdataerrs.currentTenants[0].contactPoint.telephone == "" ? false : true}
                            helperText={props.formdataerrs.currentTenants[0].contactPoint.telephone}
                            disabled={!props.isUpdate}
                        />
                    </div>*/}
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"currentTenants.0.representativeInfo"}
                        name={"currentTenants.0.representativeInfo"}
                        value={props.formdata.currentTenants[0] ? props.formdata.currentTenants[0].representativeInfo : ""}
                        onChange={props.handleChange}
                        label="Інформація щодо підтвердження повноважень"
                        error={props.formdataerrs.currentTenants[0].representativeInfo == "" ? false : true}
                        helperText={props.formdataerrs.currentTenants[0].representativeInfo}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="currentTenants.0.currentTenantValue.amount"
                        name="currentTenants.0.currentTenantValue.amount"
                        required
                        value={
                            props.formdata.currentTenants[0] && props.formdata.currentTenants[0].currentTenantValue
                                ? props.formdata.currentTenants[0].currentTenantValue.amount
                                : 0
                        }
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
                                        props.formdata.currentTenants[0].currentContractTime &&
                                            props.formdata.currentTenants[0].currentContractTime.dateFrom &&
                                            props.formdata.currentTenants[0].currentContractTime.dateFrom != ""
                                            ? props.formdata.currentTenants[0].currentContractTime.dateFrom
                                            : null
                                    }
                                    onChange={(date) => {
                                        const name = "currentTenants.0.currentContractTime.dateFrom";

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
                                    error={props.formdataerrs.currentTenants[0].currentContractTime.dateFrom == "" ? false : true}
                                    helperText={props.formdataerrs.currentTenants[0].currentContractTime.dateFrom}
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
                                        props.formdata.currentTenants[0].currentContractTime &&
                                            props.formdata.currentTenants[0].currentContractTime.dateTill &&
                                            props.formdata.currentTenants[0].currentContractTime.dateTill != ""
                                            ? props.formdata.currentTenants[0].currentContractTime.dateTill
                                            : null
                                    }
                                    onChange={(date) => {
                                        const name = "currentTenants.0.currentContractTime.dateTill";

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
                                    error={props.formdataerrs.currentTenants[0].currentContractTime.dateTill == "" ? false : true}
                                    helperText={props.formdataerrs.currentTenants[0].currentContractTime.dateTill}
                                />
                            </MuiPickersUtilsProvider>
                        </div>
                    ) : (
                        ""
                    )}
                </div>
            </div>
        </div>
    );
}
