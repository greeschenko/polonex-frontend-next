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
    "UA-IPN": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН",
        pattern: "^[0-9]{10}$",
        exmpl: "1234567890",
    },
    "UA-PASSPORT": {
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
    },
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

    const orgType = "currentTenants";

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [init, setInit] = React.useState(0);
    const [showPreviousAuctionId, setShowPreviousAuctionId] = React.useState(false);
    const [showDiscont, setShowDiscont] = React.useState(false);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    const getChainValue = (obj, names) => {
        return names.reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : ""), obj);
    };

    const copyFromPropertyOwner = (otype, index) => {
        var tmpdata = props.formdata.relatedOrganizations.propertyOwner;
        const name = "relatedOrganizations." + otype + "." + index;
        const updatePath = name.split(".");
        props.setFormdata({
            _path: updatePath,
            _value: tmpdata,
        });
        return false;
    };

    const copyFromSellingEntity = (otype, index) => {
        var tmpdata = props.formdata.relatedOrganizations.sellingEntity;
        const name = "relatedOrganizations." + otype + "." + index;
        const updatePath = name.split(".");
        props.setFormdata({
            _path: updatePath,
            _value: tmpdata,
        });
        return false;
    };

    const handleAddressIDChange = (index, v) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "relatedOrganizations." + orgType + "." + index + ".address.addressID.id";

        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[0],
        });
    };

    const NotEmpty = (index) => {
        console.log(props.formdata.relatedOrganizations[orgType][index]);

        if (props.formdata.relatedOrganizations[orgType][index]) {
            if (
                props.formdata.relatedOrganizations[orgType][index].name &&
                props.formdata.relatedOrganizations[orgType][index].name.uk_UA &&
                props.formdata.relatedOrganizations[orgType][index].name.uk_UA != ""
            ) {
                console.log("debug 1");
                return true;
            }
            if (props.formdata.relatedOrganizations[orgType][index].identifier) {
                if (
                    (props.formdata.relatedOrganizations[orgType][index].identifier.scheme &&
                        props.formdata.relatedOrganizations[orgType][index].identifier.scheme != "") ||
                    (props.formdata.relatedOrganizations[orgType][index].identifier.id &&
                        props.formdata.relatedOrganizations[orgType][index].identifier.id != "") ||
                    (props.formdata.relatedOrganizations[orgType][index].identifier.legalName &&
                        props.formdata.relatedOrganizations[orgType][index].identifier.legalName.uk_UA &&
                        props.formdata.relatedOrganizations[orgType][index].identifier.legalName.uk_UA != "")
                ) {
                    console.log("debug 2");
                    return true;
                }
            }
            if (props.formdata.relatedOrganizations[orgType][index].address) {
                if (
                    props.formdata.relatedOrganizations[orgType][index].address.addressID &&
                    props.formdata.relatedOrganizations[orgType][index].address.addressID.id &&
                    props.formdata.relatedOrganizations[orgType][index].address.addressID.id != ""
                ) {
                    console.log("debug 3");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType][index].address.streetAddress &&
                    props.formdata.relatedOrganizations[orgType][index].address.streetAddress.uk_UA &&
                    props.formdata.relatedOrganizations[orgType][index].address.streetAddress.uk_UA != ""
                ) {
                    console.log("debug 4");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType][index].address.locality &&
                    props.formdata.relatedOrganizations[orgType][index].address.locality.uk_UA &&
                    props.formdata.relatedOrganizations[orgType][index].address.locality.uk_UA != ""
                ) {
                    console.log("debug 5");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType][index].address.region &&
                    props.formdata.relatedOrganizations[orgType][index].address.region.uk_UA &&
                    props.formdata.relatedOrganizations[orgType][index].address.region.uk_UA != ""
                ) {
                    console.log("debug 6");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType][index].address.postalCode &&
                    props.formdata.relatedOrganizations[orgType][index].address.postalCode != ""
                ) {
                    console.log("debug 7");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType][index].address.countryName &&
                    props.formdata.relatedOrganizations[orgType][index].address.countryName.uk_UA &&
                    props.formdata.relatedOrganizations[orgType][index].address.countryName.uk_UA != ""
                ) {
                    console.log("debug 8");
                    return true;
                }
            }
            if (props.formdata.relatedOrganizations[orgType][index].contactPoint) {
                if (
                    props.formdata.relatedOrganizations[orgType][index].contactPoint.name &&
                    props.formdata.relatedOrganizations[orgType][index].contactPoint.name.uk_UA &&
                    props.formdata.relatedOrganizations[orgType][index].contactPoint.name.uk_UA != ""
                ) {
                    console.log("debug 9");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType][index].contactPoint &&
                    props.formdata.relatedOrganizations[orgType][index].contactPoint.email &&
                    props.formdata.relatedOrganizations[orgType][index].contactPoint.email != ""
                ) {
                    console.log("debug 10");
                    return true;
                }
                if (
                    props.formdata.relatedOrganizations[orgType][index].contactPoint &&
                    props.formdata.relatedOrganizations[orgType][index].contactPoint.telephone &&
                    props.formdata.relatedOrganizations[orgType][index].contactPoint.telephone != ""
                ) {
                    console.log("debug 11");
                    return true;
                }
            }
            if (
                props.formdata.relatedOrganizations[orgType][index].representativeInfo &&
                props.formdata.relatedOrganizations[orgType][index].representativeInfo != ""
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

        Object.keys(props.formdata.relatedOrganizations[orgType]).map((index) => {
            if (NotEmpty(index)) {
                console.log("form not empty");
                var requiredList = [
                    "relatedOrganizations." + orgType + "." + index + ".identifier.scheme",
                    "relatedOrganizations." + orgType + "." + index + ".identifier.id",
                    "relatedOrganizations." + orgType + "." + index + ".identifier.legalName.uk_UA",
                    //"relatedOrganizations." + orgType +  "." +index+".address.streetAddress.uk_UA",
                    //"relatedOrganizations." + orgType +  "." +index+".address.locality.uk_UA",
                    //"relatedOrganizations." + orgType +  "." +index+".address.region.uk_UA",
                    //"relatedOrganizations." + orgType +  "." +index+".address.countryName.uk_UA",

                    "relatedOrganizations." + orgType + "." + index + ".contactPoint.name.uk_UA",
                    "relatedOrganizations." + orgType + "." + index + ".contactPoint.email",
                    "relatedOrganizations." + orgType + "." + index + ".contactPoint.telephone",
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

                if (props.formdata.relatedOrganizations[orgType][index].identifier.scheme != "") {
                    var rnm = "relatedOrganizations." + orgType + "." + index + ".identifier.id";
                    var re = new RegExp(ua_identifiersList[props.formdata.relatedOrganizations[orgType][index].identifier.scheme].pattern);
                    var v = rnm.split(".").reduce((o, i) => o[i], props.formdata);

                    if (!re.test(v)) {
                        const updatePath = rnm.split(".");

                        props.setFormdataerrs({
                            _path: updatePath,
                            _value:
                                "поле має мати значення у форматі " +
                                ua_identifiersList[props.formdata.relatedOrganizations[orgType][index].identifier.scheme].exmpl,
                        });
                        haserr = true;
                    }
                }

                var rnm = "relatedOrganizations." + orgType + "." + index + ".contactPoint.telephone";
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
        })

        if (!haserr) {
            props.setFormStep("docs");
            setTimeout(function() {
                window.scrollTo(0, 0);
            }, 500);
        }
    };

    return (
        <div className={classes.root}>
            {props.formdata.relatedOrganizations[orgType] != undefined && Object.keys(props.formdata.relatedOrganizations[orgType]).map((index) => {
                return (
                    <div>
                        <Grid container direction="row" spacing={2}>
                            <Grid item sm={12} xs={3}>
                                <Typography component="p">
                                    {"Чинний орендар"}
                                </Typography>
                            </Grid>
                            <Grid item sm={12} xs={9}>
                                {orgType != "propertyOwner" ? (
                                    <Btn
                                        variant="outlined"
                                        size="small"
                                        color="default"
                                        className={classes.btn}
                                        onClick={copyFromPropertyOwner.bind(this, orgType, index)}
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
                                        onClick={copyFromSellingEntity.bind(this, orgType, index)}
                                    >
                                        Копіювати з орендодавця
                                    </Btn>
                                ) : (
                                    ""
                                )}
                                {orgType == "currentTenant" ? (
                                    <Btn
                                        variant="outlined"
                                        size="small"
                                        color="secondary"
                                        className={classes.btn}
                                        onClick={() => {
                                            var requiredList = [
                                                "relatedOrganizations." + orgType + "." + index + ".name.uk_UA",

                                                "relatedOrganizations." + orgType + "." + index + ".identifier.scheme",
                                                "relatedOrganizations." + orgType + "." + index + ".identifier.id",
                                                "relatedOrganizations." + orgType + "." + index + ".identifier.legalName.uk_UA",

                                                "relatedOrganizations." + orgType + "." + index + ".address.addressID.id",
                                                "relatedOrganizations." + orgType + "." + index + ".address.streetAddress.uk_UA",
                                                "relatedOrganizations." + orgType + "." + index + ".address.locality.uk_UA",
                                                "relatedOrganizations." + orgType + "." + index + ".address.region.uk_UA",
                                                "relatedOrganizations." + orgType + "." + index + ".address.postalCode",
                                                "relatedOrganizations." + orgType + "." + index + ".address.countryName.uk_UA",

                                                "relatedOrganizations." + orgType + "." + index + ".contactPoint.name.uk_UA",
                                                "relatedOrganizations." + orgType + "." + index + ".contactPoint.email",
                                                "relatedOrganizations." + orgType + "." + index + ".contactPoint.telephone",
                                                "relatedOrganizations." + orgType + "." + index + ".contactPoint.faxNumber",

                                                "relatedOrganizations." + orgType + "." + index + ".representativeInfo",
                                            ];

                                            for (var prop in requiredList) {
                                                var e = requiredList[prop];
                                                //var v = e.split(".").reduce((o, i) => (o ? o[i] : ""), props.formdata);
                                                var updatePath = e.split(".");

                                                props.setFormdata({
                                                    _path: updatePath,
                                                    _value: "",
                                                });

                                                props.setFormdataerrs({
                                                    _path: updatePath,
                                                    _value: "",
                                                });
                                            }
                                        }}
                                    >
                                        Видалити дані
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
                                id={"relatedOrganizations." + orgType + "." + index + ".name.uk_UA"}
                                name={"relatedOrganizations." + orgType + "." + index + ".name.uk_UA"}
                                value={
                                    getChainValue(props.formdata.relatedOrganizations, [orgType, index, "name", "uk_UA"])
                                }
                                onChange={props.handleChange}
                                label="Найменування"
                                error={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "name", "uk_UA"]) == "" ? false : true}
                                helperText={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "name", "uk_UA"])}
                            />
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"relatedOrganizations." + orgType + "." + index + ".identifier.scheme"}
                                name={"relatedOrganizations." + orgType + "." + index + ".identifier.scheme"}
                                required={orgType != "governer" && orgType != "currentTenant"}
                                select
                                value={
                                    getChainValue(props.formdata.relatedOrganizations, [orgType, index, "identifier", "scheme"])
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
                                id={"relatedOrganizations." + orgType + "." + index + ".identifier.id"}
                                name={"relatedOrganizations." + orgType + "." + index + ".identifier.id"}
                                required={orgType != "governer" && orgType != "currentTenant"}
                                value={
                                    getChainValue(props.formdata.relatedOrganizations, [orgType, index, "identifier", "id"])
                                }
                                onChange={props.handleChange}
                                label="Ідентифікатор"
                                error={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "identifier", "id"]) == "" ? false : true}
                                helperText={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "identifier", "id"])}
                            />
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"relatedOrganizations." + orgType + "." + index + ".identifier.legalName.uk_UA"}
                                name={"relatedOrganizations." + orgType + "." + index + ".identifier.legalName.uk_UA"}
                                required={orgType != "governer" && orgType != "currentTenant"}
                                value={
                                    getChainValue(props.formdata.relatedOrganizations, [orgType, index, "identifier", "legalName", "uk_UA"])
                                }
                                onChange={props.handleChange}
                                label="Повна юридична назва"
                                error={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "identifier", "legalName", "uk_UA"]) == "" ? false : true}
                                helperText={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "identifier", "legalName", "uk_UA"])}
                            />
                            <TreeSelect
                                onChange={handleAddressIDChange.bind(this, index)}
                                url="/api/cdb3/getdict/koatuu"
                                label="Код об’єктів адміністративно-територіального устрою України"
                                value={
                                    getChainValue(props.formdata.relatedOrganizations, [orgType, index, "address", "addressID", "id"])
                                }
                                index={orgType}
                            />
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"relatedOrganizations." + orgType + "." + index + ".address.streetAddress.uk_UA"}
                                name={"relatedOrganizations." + orgType + "." + index + ".address.streetAddress.uk_UA"}
                                required={orgType != "governer" && orgType != "currentTenant"}
                                value={
                                    getChainValue(props.formdata.relatedOrganizations, [orgType, index, "address", "streetAddress", "uk_UA"])
                                }
                                onChange={props.handleChange}
                                label="Адреса"
                            //error={props.formdataerrs.relatedOrganizations[orgType][index].address.streetAddress.uk_UA == "" ? false : true}
                            //helperText={props.formdataerrs.relatedOrganizations[orgType][index].address.streetAddress.uk_UA}
                            />
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"relatedOrganizations." + orgType + "." + index + ".address.locality.uk_UA"}
                                name={"relatedOrganizations." + orgType + "." + index + ".address.locality.uk_UA"}
                                required={orgType != "governer" && orgType != "currentTenant"}
                                value={
                                    getChainValue(props.formdata.relatedOrganizations, [orgType, index, "address", "locality", "uk_UA"])
                                }
                                onChange={props.handleChange}
                                label="Населений пункт"
                            //error={props.formdataerrs.relatedOrganizations[orgType][index].address.locality.uk_UA == "" ? false : true}
                            //helperText={props.formdataerrs.relatedOrganizations[orgType][index].address.locality.uk_UA}
                            />
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"relatedOrganizations." + orgType + "." + index + ".address.region.uk_UA"}
                                name={"relatedOrganizations." + orgType + "." + index + ".address.region.uk_UA"}
                                required={orgType != "governer" && orgType != "currentTenant"}
                                value={
                                    getChainValue(props.formdata.relatedOrganizations, [orgType, index, "address", "region", "uk_UA"])
                                }
                                onChange={props.handleChange}
                                label="Область"
                                //error={props.formdataerrs.relatedOrganizations[orgType][index].address.region.uk_UA == "" ? false : true}
                                //helperText={props.formdataerrs.relatedOrganizations[orgType][index].address.region.uk_UA}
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
                                id={"relatedOrganizations." + orgType + "." + index + ".address.postalCode"}
                                name={"relatedOrganizations." + orgType + "." + index + ".address.postalCode"}
                                value={
                                    getChainValue(props.formdata.relatedOrganizations, [orgType, index, "address", "postalCode"])
                                }
                                onChange={props.handleChange}
                                label="Поштовий індекс"
                            //error={props.formdataerrs.relatedOrganizations[orgType][index].address.postalCode == "" ? false : true}
                            //helperText={props.formdataerrs.relatedOrganizations[orgType][index].address.postalCode}
                            />
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"relatedOrganizations." + orgType + "." + index + ".address.countryName.uk_UA"}
                                name={"relatedOrganizations." + orgType + "." + index + ".address.countryName.uk_UA"}
                                required={orgType != "governer" && orgType != "currentTenant"}
                                value={
                                    getChainValue(props.formdata.relatedOrganizations, [orgType, index, "address", "countryName", "uk_UA"])
                                }
                                onChange={props.handleChange}
                                label="Країна"
                            //error={props.formdataerrs.relatedOrganizations[orgType][index].address.countryName.uk_UA == "" ? false : true}
                            //helperText={props.formdataerrs.relatedOrganizations[orgType][index].address.countryName.uk_UA}
                            />
                            {props.withoutContact == undefined && <div>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"relatedOrganizations." + orgType + "." + index + ".contactPoint.name.uk_UA"}
                                    name={"relatedOrganizations." + orgType + "." + index + ".contactPoint.name.uk_UA"}
                                    required={orgType != "governer" && orgType != "currentTenant"}
                                    value={
                                        getChainValue(props.formdata.relatedOrganizations, [orgType, index, "contactPoint", "name", "uk_UA"])
                                    }
                                    onChange={props.handleChange}
                                    label="Представник ПІБ"
                                    error={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "contactPoint", "name", "uk_UA"]) == "" ? false : true}
                                    helperText={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "contactPoint", "name", "uk_UA"])}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"relatedOrganizations." + orgType + "." + index + ".contactPoint.email"}
                                    name={"relatedOrganizations." + orgType + "." + index + ".contactPoint.email"}
                                    required={orgType != "governer" && orgType != "currentTenant"}
                                    value={
                                        getChainValue(props.formdata.relatedOrganizations, [orgType, index, "contactPoint", "email"])
                                    }
                                    onChange={props.handleChange}
                                    label="Представник Email"
                                    error={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "contactPoint", "email"]) == "" ? false : true}
                                    helperText={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "contactPoint", "email"])}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"relatedOrganizations." + orgType + "." + index + ".contactPoint.telephone"}
                                    name={"relatedOrganizations." + orgType + "." + index + ".contactPoint.telephone"}
                                    required={orgType != "governer" && orgType != "currentTenant"}
                                    value={
                                        getChainValue(props.formdata.relatedOrganizations, [orgType, index, "contactPoint", "telephone"])
                                    }
                                    onChange={props.handleChange}
                                    label="Представник Телефон"
                                    error={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "contactPoint", "telephone"]) == "" ? false : true}
                                    helperText={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "contactPoint", "telephone"])}
                                />
                            </div>}
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"relatedOrganizations." + orgType + "." + index + ".representativeInfo"}
                                name={"relatedOrganizations." + orgType + "." + index + ".representativeInfo"}
                                value={
                                    getChainValue(props.formdata.relatedOrganizations, [orgType, index, "representativeInfo"])
                                }
                                onChange={props.handleChange}
                                label="Інформація щодо підтвердження повноважень"
                                error={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "representativeInfo"]) == "" ? false : true}
                                helperText={getChainValue(props.formdataerrs.relatedOrganizations, [orgType, index, "representativeInfo"])}
                            />
                        </div>
                    </div>
                );
            })}

            <br />
            <br />
            {props.setFormStep != undefined && <Grid container direction="row" spacing={2}>
                <Grid item xs={6}>
                    <Btn
                        //onClick={handleNext}
                        variant="outlined"
                        color="default"
                        size="small"
                        onClick={() => {
                            props.setFormStep("governer");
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
                        onClick={handleNext}
                    >
                        Далі
                    </Btn>
                </Grid>
            </Grid>}
        </div>
    );
}
