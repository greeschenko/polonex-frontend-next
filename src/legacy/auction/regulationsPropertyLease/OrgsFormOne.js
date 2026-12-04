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
        legalNameUa: "ІПН",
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

        const name = "relatedOrganizations." + index + ".address.addressID.id";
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
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + props.orgType + ".name.uk_UA"}
                        name={"relatedOrganizations." + props.orgType + ".name.uk_UA"}
                        value={
                            props.formdata.relatedOrganizations[props.orgType] && props.formdata.relatedOrganizations[props.orgType].name
                                ? props.formdata.relatedOrganizations[props.orgType].name.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Найменування"
                        error={props.formdataerrs.relatedOrganizations[props.orgType].name.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[props.orgType].name.uk_UA}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + props.orgType + ".identifier.scheme"}
                        name={"relatedOrganizations." + props.orgType + ".identifier.scheme"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        select
                        value={
                            props.formdata.relatedOrganizations[props.orgType]
                                ? props.formdata.relatedOrganizations[props.orgType].identifier.scheme
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Тип ідентифікації"
                        error={props.formdataerrs.relatedOrganizations[props.orgType].identifier.scheme == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[props.orgType].identifier.scheme}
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
                        id={"relatedOrganizations." + props.orgType + ".identifier.id"}
                        name={"relatedOrganizations." + props.orgType + ".identifier.id"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[props.orgType]
                                ? props.formdata.relatedOrganizations[props.orgType].identifier.id
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Ідентифікатор"
                        error={props.formdataerrs.relatedOrganizations[props.orgType].identifier.id == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[props.orgType].identifier.id}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + props.orgType + ".identifier.legalName.uk_UA"}
                        name={"relatedOrganizations." + props.orgType + ".identifier.legalName.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[props.orgType]
                                ? props.formdata.relatedOrganizations[props.orgType].identifier.legalName.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Повна юридична назва"
                        error={props.formdataerrs.relatedOrganizations[props.orgType].identifier.legalName.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[props.orgType].identifier.legalName.uk_UA}
                        disabled={!props.isUpdate}
                    />
                    <TreeSelect
                        onChange={handleAddressIDChange}
                        url="/api/cdb3/getdict/koatuu"
                        label="Код об’єктів адміністративно-територіального устрою України"
                        value={
                            props.formdata.relatedOrganizations[props.orgType] &&
                                props.formdata.relatedOrganizations[props.orgType].address &&
                                props.formdata.relatedOrganizations[props.orgType].address.addressID
                                ? props.formdata.relatedOrganizations[props.orgType].address.addressID.id
                                : ""
                        }
                        index={props.orgType}
                        error={
                            !props.formdataerrs.relatedOrganizations[props.orgType].address.addressID ||
                                props.formdataerrs.relatedOrganizations[props.orgType].address.addressID.id == ""
                                ? false
                                : true
                        }
                        helperText={
                            props.formdataerrs.relatedOrganizations[props.orgType].address.addressID
                                ? props.formdataerrs.relatedOrganizations[props.orgType].address.addressID.id
                                : ""
                        }
                    //disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + props.orgType + ".address.streetAddress.uk_UA"}
                        name={"relatedOrganizations." + props.orgType + ".address.streetAddress.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[props.orgType]
                                && props.formdata.relatedOrganizations[props.orgType].address
                                && props.formdata.relatedOrganizations[props.orgType].address.streetAddress
                                ? props.formdata.relatedOrganizations[props.orgType].address.streetAddress.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Адреса"
                        error={props.formdataerrs.relatedOrganizations[props.orgType].address.streetAddress.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[props.orgType].address.streetAddress.uk_UA}
                    //disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + props.orgType + ".address.locality.uk_UA"}
                        name={"relatedOrganizations." + props.orgType + ".address.locality.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[props.orgType]
                                && props.formdata.relatedOrganizations[props.orgType].address
                                && props.formdata.relatedOrganizations[props.orgType].address.locality
                                ? props.formdata.relatedOrganizations[props.orgType].address.locality.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Населений пункт"
                        error={props.formdataerrs.relatedOrganizations[props.orgType].address.locality.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[props.orgType].address.locality.uk_UA}
                    //disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        required
                        id={"relatedOrganizations." + props.orgType + ".address.region.uk_UA"}
                        name={"relatedOrganizations." + props.orgType + ".address.region.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[props.orgType]
                                && props.formdata.relatedOrganizations[props.orgType].address
                                && props.formdata.relatedOrganizations[props.orgType].address.region
                                ? props.formdata.relatedOrganizations[props.orgType].address.region.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Область"
                        error={props.formdataerrs.relatedOrganizations[props.orgType].address.region.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[props.orgType].address.region.uk_UA}
                        select
                    //disabled={!props.isUpdate}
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
                        id={"relatedOrganizations." + props.orgType + ".address.postalCode"}
                        name={"relatedOrganizations." + props.orgType + ".address.postalCode"}
                        value={
                            props.formdata.relatedOrganizations[props.orgType]
                                && props.formdata.relatedOrganizations[props.orgType].address
                                ? props.formdata.relatedOrganizations[props.orgType].address.postalCode
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Поштовий індекс"
                        error={props.formdataerrs.relatedOrganizations[props.orgType].address.postalCode == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[props.orgType].address.postalCode}
                    //disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + props.orgType + ".address.countryName.uk_UA"}
                        name={"relatedOrganizations." + props.orgType + ".address.countryName.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[props.orgType]
                                && props.formdata.relatedOrganizations[props.orgType].address
                                && props.formdata.relatedOrganizations[props.orgType].address.countryName
                                ? props.formdata.relatedOrganizations[props.orgType].address.countryName.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Країна"
                        //disabled={!props.isUpdate}
                        error={props.formdataerrs.relatedOrganizations[props.orgType].address.countryName.uk_UA == ""
                        || props.formdataerrs.relatedOrganizations[props.orgType].address.countryName.uk_UA == "Україна" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[props.orgType].address.countryName.uk_UA}
                    />
                    {!props.showContractTime ? (
                        <div>
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"relatedOrganizations." + props.orgType + ".contactPoint.name.uk_UA"}
                                name={"relatedOrganizations." + props.orgType + ".contactPoint.name.uk_UA"}
                                required={props.orgType != "governer" && props.orgType != "currentTenant"}
                                value={
                                    props.formdata.relatedOrganizations[props.orgType]
                                        ? props.formdata.relatedOrganizations[props.orgType].contactPoint.name.uk_UA
                                        : ""
                                }
                                onChange={props.handleChange}
                                label="Представник ПІБ"
                                error={props.formdataerrs.relatedOrganizations[props.orgType].contactPoint.name.uk_UA == "" ? false : true}
                                helperText={props.formdataerrs.relatedOrganizations[props.orgType].contactPoint.name.uk_UA}
                                disabled={!props.isUpdate}
                            />
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"relatedOrganizations." + props.orgType + ".contactPoint.email"}
                                name={"relatedOrganizations." + props.orgType + ".contactPoint.email"}
                                required={props.orgType != "governer" && props.orgType != "currentTenant"}
                                value={
                                    props.formdata.relatedOrganizations[props.orgType]
                                        ? props.formdata.relatedOrganizations[props.orgType].contactPoint.email
                                        : ""
                                }
                                onChange={props.handleChange}
                                label="Представник Email"
                                error={props.formdataerrs.relatedOrganizations[props.orgType].contactPoint.email == "" ? false : true}
                                helperText={props.formdataerrs.relatedOrganizations[props.orgType].contactPoint.email}
                                disabled={!props.isUpdate}
                            />
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"relatedOrganizations." + props.orgType + ".contactPoint.telephone"}
                                name={"relatedOrganizations." + props.orgType + ".contactPoint.telephone"}
                                required={props.orgType != "governer" && props.orgType != "currentTenant"}
                                value={
                                    props.formdata.relatedOrganizations[props.orgType]
                                        ? props.formdata.relatedOrganizations[props.orgType].contactPoint.telephone
                                        : ""
                                }
                                onChange={props.handleChange}
                                label="Представник Телефон"
                                error={props.formdataerrs.relatedOrganizations[props.orgType].contactPoint.telephone == "" ? false : true}
                                helperText={props.formdataerrs.relatedOrganizations[props.orgType].contactPoint.telephone}
                                disabled={!props.isUpdate}
                            />
                        </div>
                    ) : (
                        ""
                    )}
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + props.orgType + ".representativeInfo"}
                        name={"relatedOrganizations." + props.orgType + ".representativeInfo"}
                        value={
                            props.formdata.relatedOrganizations[props.orgType]
                                ? props.formdata.relatedOrganizations[props.orgType].representativeInfo
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Інформація щодо підтвердження повноважень"
                        error={props.formdataerrs.relatedOrganizations[props.orgType].representativeInfo == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[props.orgType].representativeInfo}
                        disabled={!props.isUpdate}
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
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={
                                        props.formdata.relatedOrganizations[props.orgType].currentContractTime &&
                                            props.formdata.relatedOrganizations[props.orgType].currentContractTime.dateFrom &&
                                            props.formdata.relatedOrganizations[props.orgType].currentContractTime.dateFrom != ""
                                            ? props.formdata.relatedOrganizations[props.orgType].currentContractTime.dateFrom
                                            : null
                                    }
                                    onChange={(date) => {
                                        const name = "relatedOrganizations." + props.orgType + ".currentContractTime.dateFrom";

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
                                        props.formdataerrs.relatedOrganizations[props.orgType].currentContractTime.dateFrom == ""
                                            ? false
                                            : true
                                    }
                                    helperText={props.formdataerrs.relatedOrganizations[props.orgType].currentContractTime.dateFrom}
                                />
                            </MuiPickersUtilsProvider>
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label="Дата закінчення договору оренди"
                                    fullWidth
                                    ampm={false}
                                    autoOk={true}
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={
                                        props.formdata.relatedOrganizations[props.orgType].currentContractTime &&
                                            props.formdata.relatedOrganizations[props.orgType].currentContractTime.dateTill &&
                                            props.formdata.relatedOrganizations[props.orgType].currentContractTime.dateTill != ""
                                            ? props.formdata.relatedOrganizations[props.orgType].currentContractTime.dateTill
                                            : null
                                    }
                                    onChange={(date) => {
                                        const name = "relatedOrganizations." + props.orgType + ".currentContractTime.dateTill";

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
                                        props.formdataerrs.relatedOrganizations[props.orgType].currentContractTime.dateTill == ""
                                            ? false
                                            : true
                                    }
                                    helperText={props.formdataerrs.relatedOrganizations[props.orgType].currentContractTime.dateTill}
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
