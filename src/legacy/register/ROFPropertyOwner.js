import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../components/Btn.js";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";

import MenuItem from "@material-ui/core/MenuItem";

import Typography from "@material-ui/core/Typography";

import TreeSelect from "../components/TreeSelect.js";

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
        pattern: "^[0-9]{8}$",
        exmpl: "12345678",
    },
    /*"UA-IPN": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН",
        pattern: "^[0-9]{10}$",
        exmpl: "1234567890",
    },*/
    /*"UA-PASSPORT": {
        country: "Ukraine",
        legalNameEn: "Passport",
        legalNameUa: "Паспорт",
        pattern: "^[А-ЯA-Z]{2}[0-9]{6}$",
        exmpl: "АА123456",
    },
    "UA-ID-CARD": {
        country: "Ukraine",
        legalNameEn: "ID Card",
        legalNameUa: "ID-карта",
        pattern: "^[0-9]{9}$",
        exmpl: "АА123456",
    },*/
    "UA-IPN-FOP": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН",
        pattern: "^[0-9]{10}$",
        exmpl: "1234567890",
    },
};

export default function ROFMain(props) {
    const classes = useStyles();

    const orgType = "propertyOwner";

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [init, setInit] = React.useState(0);
    const [showPreviousAuctionId, setShowPreviousAuctionId] = React.useState(false);
    const [showDiscont, setShowDiscont] = React.useState(false);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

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

    const NotEmpty = () => {
        console.log(props.formdata.relatedOrganizations[orgType]);

        if (props.formdata.relatedOrganizations[orgType]) {
            if (
                props.formdata.relatedOrganizations[orgType].name &&
                props.formdata.relatedOrganizations[orgType].name.uk_UA &&
                props.formdata.relatedOrganizations[orgType].name.uk_UA != ""
            ) {
                console.log("debug 1");
                return true;
            }
            if (props.formdata.relatedOrganizations[orgType].identifier) {
                if (
                    (props.formdata.relatedOrganizations[orgType].identifier.scheme &&
                        props.formdata.relatedOrganizations[orgType].identifier.scheme != "") ||
                    (props.formdata.relatedOrganizations[orgType].identifier.id &&
                        props.formdata.relatedOrganizations[orgType].identifier.id != "") ||
                    (props.formdata.relatedOrganizations[orgType].identifier.legalName &&
                        props.formdata.relatedOrganizations[orgType].identifier.legalName.uk_UA &&
                        props.formdata.relatedOrganizations[orgType].identifier.legalName.uk_UA != "")
                ) {
                    console.log("debug 2");
                    return true;
                }
            }
            if (props.formdata.relatedOrganizations[orgType].address) {
                if (
                    props.formdata.relatedOrganizations[orgType].address.addressID &&
                    props.formdata.relatedOrganizations[orgType].address.addressID.id &&
                    props.formdata.relatedOrganizations[orgType].address.addressID.id != ""
                ) {
                    console.log("debug 3");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType].address.streetAddress &&
                    props.formdata.relatedOrganizations[orgType].address.streetAddress.uk_UA &&
                    props.formdata.relatedOrganizations[orgType].address.streetAddress.uk_UA != ""
                ) {
                    console.log("debug 4");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType].address.locality &&
                    props.formdata.relatedOrganizations[orgType].address.locality.uk_UA &&
                    props.formdata.relatedOrganizations[orgType].address.locality.uk_UA != ""
                ) {
                    console.log("debug 5");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType].address.region &&
                    props.formdata.relatedOrganizations[orgType].address.region.uk_UA &&
                    props.formdata.relatedOrganizations[orgType].address.region.uk_UA != ""
                ) {
                    console.log("debug 6");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType].address.postalCode &&
                    props.formdata.relatedOrganizations[orgType].address.postalCode != ""
                ) {
                    console.log("debug 7");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType].address.countryName &&
                    props.formdata.relatedOrganizations[orgType].address.countryName.uk_UA &&
                    props.formdata.relatedOrganizations[orgType].address.countryName.uk_UA != ""
                ) {
                    console.log("debug 8");
                    return true;
                }
            }
            if (props.formdata.relatedOrganizations[orgType].contactPoint) {
                if (
                    props.formdata.relatedOrganizations[orgType].contactPoint.name &&
                    props.formdata.relatedOrganizations[orgType].contactPoint.name.uk_UA &&
                    props.formdata.relatedOrganizations[orgType].contactPoint.name.uk_UA != ""
                ) {
                    console.log("debug 9");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType].contactPoint &&
                    props.formdata.relatedOrganizations[orgType].contactPoint.email &&
                    props.formdata.relatedOrganizations[orgType].contactPoint.email != ""
                ) {
                    console.log("debug 10");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType].contactPoint &&
                    props.formdata.relatedOrganizations[orgType].contactPoint.telephone &&
                    props.formdata.relatedOrganizations[orgType].contactPoint.telephone != ""
                ) {
                    console.log("debug 11");
                    return true;
                }
            }
            if (
                props.formdata.relatedOrganizations[orgType].representativeInfo &&
                props.formdata.relatedOrganizations[orgType].representativeInfo != ""
            ) {
                console.log("debug 12");
                return true;
            }
        }

        return false;
    };

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        if (NotEmpty()) {
            console.log("form not empty");
            var requiredList = [
                "relatedOrganizations." + orgType + ".identifier.scheme",
                "relatedOrganizations." + orgType + ".identifier.id",
                "relatedOrganizations." + orgType + ".identifier.legalName.uk_UA",
                "relatedOrganizations." + orgType + ".address.streetAddress.uk_UA",
                "relatedOrganizations." + orgType + ".address.locality.uk_UA",
                "relatedOrganizations." + orgType + ".address.region.uk_UA",
                "relatedOrganizations." + orgType + ".address.countryName.uk_UA",

                "relatedOrganizations." + orgType + ".contactPoint.name.uk_UA",
                "relatedOrganizations." + orgType + ".contactPoint.email",
                "relatedOrganizations." + orgType + ".contactPoint.telephone",
            ];

            for (var prop in requiredList) {
                var e = requiredList[prop];
                var v = e.split(".").reduce((o, i) => (o ? o[i] : ""), props.formdata);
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

            if (props.formdata.relatedOrganizations[orgType].identifier.scheme != "") {
                var rnm = "relatedOrganizations." + orgType + ".identifier.id";
                var re = new RegExp(ua_identifiersList[props.formdata.relatedOrganizations[orgType].identifier.scheme].pattern);
                var v = rnm.split(".").reduce((o, i) => o[i], props.formdata);

                if (!re.test(v)) {
                    const updatePath = rnm.split(".");

                    props.setFormdataerrs({
                        _path: updatePath,
                        _value:
                            "поле має мати значення у форматі " +
                            ua_identifiersList[props.formdata.relatedOrganizations[orgType].identifier.scheme].exmpl,
                    });
                    haserr = true;
                }
            }

            var rnm = "relatedOrganizations." + orgType + ".contactPoint.telephone";
            var re = /^[+][0-9]+$/;
            var v = rnm.split(".").reduce((o, i) => o[i], props.formdata);

            if (!re.test(v)) {
                const updatePath = rnm.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "поле має мати значення у форматі +380991112233",
                });
                haserr = true;
            }
        }

        if (!haserr) {
            props.setFormStep("sellingEntity");
            setTimeout(function () {
                window.scrollTo(0, 0);
            }, 500);
        }
    };

    return (
        <div className={classes.root}>
            <div>
                <Grid container direction="row" spacing={2}>
                    <Grid item xs={6}>
                        <Typography component="p">{props.relatedOrganizationsList[orgType]}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                        {orgType != "propertyOwner" ? (
                            <Btn
                                variant="outlined"
                                size="small"
                                color="default"
                                className={classes.btn}
                                onClick={props.copyFromPropertyOwner.bind(this, orgType)}
                            >
                                Копіювати з балансоутримувача
                            </Btn>
                        ) : (
                            ""
                        )}{" "}
                        {orgType != "sellingEntity" ? (
                            <Btn
                                variant="outlined"
                                size="small"
                                color="default"
                                className={classes.btn}
                                onClick={props.copyFromSellingEntity.bind(this, orgType)}
                            >
                                Копіювати з орендодавця
                            </Btn>
                        ) : (
                            ""
                        )}
                    </Grid>
                </Grid>
                <div style={{ paddingLeft: "1em" }}>
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + orgType + ".name.uk_UA"}
                        name={"relatedOrganizations." + orgType + ".name.uk_UA"}
                        value={
                            props.formdata.relatedOrganizations[orgType] && props.formdata.relatedOrganizations[orgType].name
                                ? props.formdata.relatedOrganizations[orgType].name.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Найменування"
                        error={props.formdataerrs.relatedOrganizations[orgType].name.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].name.uk_UA}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + orgType + ".identifier.scheme"}
                        name={"relatedOrganizations." + orgType + ".identifier.scheme"}
                        required={orgType != "governer" && orgType != "currentTenant"}
                        select
                        value={
                            props.formdata.relatedOrganizations[orgType]
                                ? props.formdata.relatedOrganizations[orgType].identifier.scheme
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Тип ідентифікації"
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
                        id={"relatedOrganizations." + orgType + ".identifier.id"}
                        name={"relatedOrganizations." + orgType + ".identifier.id"}
                        required={orgType != "governer" && orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[orgType] ? props.formdata.relatedOrganizations[orgType].identifier.id : ""
                        }
                        onChange={props.handleChange}
                        label="Ідентифікатор"
                        error={props.formdataerrs.relatedOrganizations[orgType].identifier.id == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].identifier.id}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + orgType + ".identifier.legalName.uk_UA"}
                        name={"relatedOrganizations." + orgType + ".identifier.legalName.uk_UA"}
                        required={orgType != "governer" && orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[orgType]
                                ? props.formdata.relatedOrganizations[orgType].identifier.legalName.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Повна юридична назва"
                        error={props.formdataerrs.relatedOrganizations[orgType].identifier.legalName.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].identifier.legalName.uk_UA}
                    />
                    <TreeSelect
                        onChange={handleAddressIDChange}
                        url="/api/cdb3/getdict/koatuu"
                        label="Код об’єктів адміністративно-територіального устрою України"
                        value={
                            props.formdata.relatedOrganizations[orgType].address.addressID
                                ? props.formdata.relatedOrganizations[orgType].address.addressID.id
                                : ""
                        }
                        index={orgType}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + orgType + ".address.streetAddress.uk_UA"}
                        name={"relatedOrganizations." + orgType + ".address.streetAddress.uk_UA"}
                        required={orgType != "governer" && orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[orgType]
                                ? props.formdata.relatedOrganizations[orgType].address.streetAddress.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Адреса"
                        error={props.formdataerrs.relatedOrganizations[orgType].address.streetAddress.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].address.streetAddress.uk_UA}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + orgType + ".address.locality.uk_UA"}
                        name={"relatedOrganizations." + orgType + ".address.locality.uk_UA"}
                        required={orgType != "governer" && orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[orgType]
                                ? props.formdata.relatedOrganizations[orgType].address.locality.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Населений пункт"
                        error={props.formdataerrs.relatedOrganizations[orgType].address.locality.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].address.locality.uk_UA}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        required
                        id={"relatedOrganizations." + orgType + ".address.region.uk_UA"}
                        name={"relatedOrganizations." + orgType + ".address.region.uk_UA"}
                        required={orgType != "governer" && orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[orgType]
                                ? props.formdata.relatedOrganizations[orgType].address.region.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Область"
                        error={props.formdataerrs.relatedOrganizations[orgType].address.region.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].address.region.uk_UA}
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
                        id={"relatedOrganizations." + orgType + ".address.postalCode"}
                        name={"relatedOrganizations." + orgType + ".address.postalCode"}
                        value={
                            props.formdata.relatedOrganizations[orgType]
                                ? props.formdata.relatedOrganizations[orgType].address.postalCode
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Поштовий індекс"
                        error={props.formdataerrs.relatedOrganizations[orgType].address.postalCode == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].address.postalCode}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + orgType + ".address.countryName.uk_UA"}
                        name={"relatedOrganizations." + orgType + ".address.countryName.uk_UA"}
                        required={orgType != "governer" && orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[orgType]
                                ? props.formdata.relatedOrganizations[orgType].address.countryName.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Країна"
                        error={props.formdataerrs.relatedOrganizations[orgType].address.countryName.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].address.countryName.uk_UA}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + orgType + ".contactPoint.name.uk_UA"}
                        name={"relatedOrganizations." + orgType + ".contactPoint.name.uk_UA"}
                        required={orgType != "governer" && orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[orgType]
                                ? props.formdata.relatedOrganizations[orgType].contactPoint.name.uk_UA
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Представник ПІБ"
                        error={props.formdataerrs.relatedOrganizations[orgType].contactPoint.name.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].contactPoint.name.uk_UA}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + orgType + ".contactPoint.email"}
                        name={"relatedOrganizations." + orgType + ".contactPoint.email"}
                        required={orgType != "governer" && orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[orgType]
                                ? props.formdata.relatedOrganizations[orgType].contactPoint.email
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Представник Email"
                        error={props.formdataerrs.relatedOrganizations[orgType].contactPoint.email == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].contactPoint.email}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + orgType + ".contactPoint.telephone"}
                        name={"relatedOrganizations." + orgType + ".contactPoint.telephone"}
                        required={orgType != "governer" && orgType != "currentTenant"}
                        value={
                            props.formdata.relatedOrganizations[orgType]
                                ? props.formdata.relatedOrganizations[orgType].contactPoint.telephone
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Представник Телефон"
                        error={props.formdataerrs.relatedOrganizations[orgType].contactPoint.telephone == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].contactPoint.telephone}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"relatedOrganizations." + orgType + ".representativeInfo"}
                        name={"relatedOrganizations." + orgType + ".representativeInfo"}
                        value={
                            props.formdata.relatedOrganizations[orgType]
                                ? props.formdata.relatedOrganizations[orgType].representativeInfo
                                : ""
                        }
                        onChange={props.handleChange}
                        label="Інформація щодо підтвердження повноважень"
                        error={props.formdataerrs.relatedOrganizations[orgType].representativeInfo == "" ? false : true}
                        helperText={props.formdataerrs.relatedOrganizations[orgType].representativeInfo}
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
                            props.setFormStep("decisions");
                            setTimeout(function () {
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
                        onClick={handleNext}
                    >
                        Далі
                    </Btn>
                </Grid>
            </Grid>
        </div>
    );
}
