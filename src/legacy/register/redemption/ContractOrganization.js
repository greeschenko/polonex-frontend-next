import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";

import MenuItem from "@material-ui/core/MenuItem";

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
    /*"UA-PASSPORT": {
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
    },*/
};

export default function ROFMain(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <div>
                <Typography variant="h6">{props.title != undefined ? props.title : "Орендар"}</Typography>
                <div style={{ paddingLeft: "1em" }}>
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"contracts." + props.cid + ".buyers." + 0 + ".identifier.scheme"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".identifier.scheme"}
                        required={0 != "governer" && 0 != "currentTenant"}
                        select
                        value={
                            props.formdata.contracts[props.cid].buyers[0]
                                ? props.formdata.contracts[props.cid].buyers[0].identifier.scheme
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Тип ідентифікації"
                        error={
                            !props.formdataerrs.contracts[props.cid].buyers[0] ||
                            props.formdataerrs.contracts[props.cid].buyers[0].identifier.scheme == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0]?.identifier.scheme || ""}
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
                        id={"contracts." + props.cid + ".buyers." + 0 + ".identifier.id"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".identifier.id"}
                        required={0 != "governer" && 0 != "currentTenant"}
                        value={
                            props.formdata.contracts[props.cid].buyers[0] ? props.formdata.contracts[props.cid].buyers[0].identifier.id : ""
                        }
                        onChange={props.handleChange}
                        label="Ідентифікатор"
                        error={
                            !props.formdataerrs.contracts[props.cid].buyers[0] ||
                            props.formdataerrs.contracts[props.cid].buyers[0].identifier.id == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0]?.identifier.id || ""}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"contracts." + props.cid + ".buyers." + 0 + ".identifier.legalName.uk_UA"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".identifier.legalName.uk_UA"}
                        required={0 != "governer" && 0 != "currentTenant"}
                        value={
                            props.formdata.contracts[props.cid].buyers[0]
                                ? props.formdata.contracts[props.cid].buyers[0].identifier.legalName.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Повна юридична назва"
                        error={
                            !props.formdataerrs.contracts[props.cid].buyers[0] ||
                            props.formdataerrs.contracts[props.cid].buyers[0].identifier.legalName.uk_UA == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0]?.identifier.legalName.uk_UA || ""}
                    />
                    {/*<TreeSelect
                        onChange={handleAddressIDChange}
                        url="/api/cdb3/getdict/koatuu"
                        label="Код об’єктів адміністративно-територіального устрою України"
                        value={props.formdata.contracts[props.cid].buyers[0].address.addressID ? props.formdata.contracts[props.cid].buyers[0].address.addressID.id : ""}
                        index={0}
                    />*/}
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"contracts." + props.cid + ".buyers." + 0 + ".address.streetAddress.uk_UA"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".address.streetAddress.uk_UA"}
                        required={0 != "governer" && 0 != "currentTenant"}
                        value={
                            props.formdata.contracts[props.cid].buyers[0]
                                ? props.formdata.contracts[props.cid].buyers[0].address.streetAddress.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Адреса"
                        error={
                            !props.formdataerrs.contracts[props.cid].buyers[0] ||
                            props.formdataerrs.contracts[props.cid].buyers[0].address.streetAddress.uk_UA == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0]?.address.streetAddress.uk_UA || ""}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"contracts." + props.cid + ".buyers." + 0 + ".address.locality.uk_UA"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".address.locality.uk_UA"}
                        required={0 != "governer" && 0 != "currentTenant"}
                        value={
                            props.formdata.contracts[props.cid].buyers[0]
                                ? props.formdata.contracts[props.cid].buyers[0].address.locality.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Населений пункт"
                        error={
                            !props.formdataerrs.contracts[props.cid].buyers[0] ||
                            props.formdataerrs.contracts[props.cid].buyers[0].address.locality.uk_UA == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0]?.address.locality.uk_UA || ""}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        required
                        id={"contracts." + props.cid + ".buyers." + 0 + ".address.region.uk_UA"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".address.region.uk_UA"}
                        //required={0 != "governer" && 0 != "currentTenant"}
                        value={
                            props.formdata.contracts[props.cid].buyers[0]
                                ? props.formdata.contracts[props.cid].buyers[0].address.region.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Область"
                        error={
                            !props.formdataerrs.contracts[props.cid].buyers[0] ||
                            props.formdataerrs.contracts[props.cid].buyers[0].address.region.uk_UA == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0]?.address.region.uk_UA || ""}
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
                        id={"contracts." + props.cid + ".buyers." + 0 + ".address.postalCode"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".address.postalCode"}
                        value={
                            props.formdata.contracts[props.cid].buyers[0]
                                ? props.formdata.contracts[props.cid].buyers[0].address.postalCode
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Поштовий індекс"
                        error={
                            !props.formdataerrs.contracts[props.cid].buyers[0] ||
                            props.formdataerrs.contracts[props.cid].buyers[0].address.postalCode == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0]?.address.postalCode || ""}
                    />
                    {/*<TextField
                        margin="normal"
                        fullWidth
                        id={"contracts." + props.cid + ".buyers." + 0 + ".address.countryName.uk_UA"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".address.countryName.uk_UA"}
                        required={0 != "governer" && 0 != "currentTenant"}
                        value={props.formdata.contracts[props.cid].buyers[0] ? props.formdata.contracts[props.cid].buyers[0].address.countryName.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Країна"
                        error={props.formdataerrs.contracts[props.cid].buyers[0].address.countryName.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0].address.countryName.uk_UA}
                    />*/}
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"contracts." + props.cid + ".buyers." + 0 + ".contactPoint.name.uk_UA"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".contactPoint.name.uk_UA"}
                        required={0 != "governer" && 0 != "currentTenant"}
                        value={
                            props.formdata.contracts[props.cid].buyers[0]
                                ? props.formdata.contracts[props.cid].buyers[0].contactPoint.name.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Представник ПІБ"
                        error={
                            !props.formdataerrs.contracts[props.cid].buyers[0] ||
                            props.formdataerrs.contracts[props.cid].buyers[0].contactPoint.name.uk_UA == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0]?.contactPoint.name.uk_UA || ""}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"contracts." + props.cid + ".buyers." + 0 + ".contactPoint.email"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".contactPoint.email"}
                        required={0 != "governer" && 0 != "currentTenant"}
                        value={
                            props.formdata.contracts[props.cid].buyers[0]
                                ? props.formdata.contracts[props.cid].buyers[0].contactPoint.email
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Представник Email"
                        error={
                            !props.formdataerrs.contracts[props.cid].buyers[0] ||
                            props.formdataerrs.contracts[props.cid].buyers[0].contactPoint.email == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0]?.contactPoint.email || ""}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"contracts." + props.cid + ".buyers." + 0 + ".contactPoint.telephone"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".contactPoint.telephone"}
                        required={0 != "governer" && 0 != "currentTenant"}
                        value={
                            props.formdata.contracts[props.cid].buyers[0]
                                ? props.formdata.contracts[props.cid].buyers[0].contactPoint.telephone
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Представник Телефон"
                        error={
                            !props.formdataerrs.contracts[props.cid].buyers[0] ||
                            props.formdataerrs.contracts[props.cid].buyers[0].contactPoint.telephone == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0]?.contactPoint.telephone || ""}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"contracts." + props.cid + ".buyers." + 0 + ".representativeInfo"}
                        name={"contracts." + props.cid + ".buyers." + 0 + ".representativeInfo"}
                        value={
                            props.formdata.contracts[props.cid].buyers[0]
                                ? props.formdata.contracts[props.cid].buyers[0].representativeInfo
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Інформація щодо підтвердження повноважень"
                        error={
                            !props.formdataerrs.contracts[props.cid].buyers[0] ||
                            props.formdataerrs.contracts[props.cid].buyers[0].representativeInfo == ""
                                ? false
                                : true
                        }
                        helperText={props.formdataerrs.contracts[props.cid].buyers[0]?.representativeInfo || ""}
                    />
                </div>
            </div>
        </div>
    );
}
