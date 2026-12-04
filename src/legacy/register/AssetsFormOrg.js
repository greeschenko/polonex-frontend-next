import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../components/Btn.js";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";

import MenuItem from "@material-ui/core/MenuItem";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import Typography from "@material-ui/core/Typography";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "2em",
    },
    bottombtn: {
        paddingTop: "2em",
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

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    React.useEffect(() => {
        console.log("DATE DATE");
    }, [props.formdata]);

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        //if (!isempty) {
        var requiredList = [
            props.orgType + ".identifier.scheme",
            props.orgType + ".identifier.id",
            props.orgType + ".identifier.legalName.uk_UA",
            props.orgType + ".address.streetAddress.uk_UA",
            props.orgType + ".address.locality.uk_UA",
            props.orgType + ".address.region.uk_UA",
            props.orgType + ".contactPoint.name.uk_UA",
            props.orgType + ".contactPoint.email",
            props.orgType + ".contactPoint.telephone",
            props.orgType + ".representativeInfo",
        ];

        //requiredList.push("sellingEntity.currentContractTime.dateFrom");
        //requiredList.push("sellingEntity.currentContractTime.dateTill");

        for (var prop in requiredList) {
            var e = requiredList[prop];
            var v = e.split(".").reduce((o, i) => o[i], props.formdata);

            console.log([e, v]);
            if (!v || v == "") {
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
        //}

        if (haserr) {
            return false;
        }

        props.setFormStep(props.nextStep);
    };

    return (
        <div className={classes.root}>
            <Typography variant="h6">{props.title}</Typography>
            <div style={{ paddingLeft: "1em" }}>
                <div>
                    <div style={{ paddingLeft: "1em" }}>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.orgType + ".identifier.scheme"}
                            name={props.orgType + ".identifier.scheme"}
                            required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                            select
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].identifier.scheme : ""}
                            onChange={props.handleChange}
                            label="Тип ідентифікації"
                            error={
                                props.formdataerrs[props.orgType].identifier.scheme == "" ||
                                    props.formdataerrs[props.orgType].identifier.scheme == props.formdata[props.orgType].identifier.scheme
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].identifier.scheme &&
                                props.formdataerrs[props.orgType].identifier.scheme != props.formdata[props.orgType].identifier.scheme
                            }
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
                            id={props.orgType + ".identifier.id"}
                            name={props.orgType + ".identifier.id"}
                            required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].identifier.id : ""}
                            onChange={props.handleChange}
                            label="Ідентифікатор"
                            error={
                                props.formdataerrs[props.orgType].identifier.id ==
                                    "" /* ||
                                props.formdataerrs[props.orgType].identifier.id == props.formdata[props.orgType].identifier.id*/
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].identifier.id &&
                                props.formdataerrs[props.orgType].identifier.id != props.formdata[props.orgType].identifier.id
                            }
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.orgType + ".identifier.legalName.uk_UA"}
                            name={props.orgType + ".identifier.legalName.uk_UA"}
                            required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].identifier.legalName.uk_UA : ""}
                            onChange={props.handleChange}
                            label="Повна юридична назва"
                            error={
                                props.formdataerrs[props.orgType].identifier.legalName.uk_UA == "" ||
                                    props.formdataerrs[props.orgType].identifier.legalName.uk_UA ==
                                    props.formdata[props.orgType].identifier.legalName.uk_UA
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].identifier.legalName.uk_UA &&
                                props.formdataerrs[props.orgType].identifier.legalName.uk_UA !=
                                props.formdata[props.orgType].identifier.legalName.uk_UA
                            }
                        />
                        {/*<TreeSelect
                            onChange={handleAddressIDChange}
                            url="/api/cdb3/getdict/koatuu"
                            label="Код об’єктів адміністративно-територіального устрою України"
                            value={
                                props.formdata[props.orgType] && props.formdata[props.orgType].address.addressID
                                    ? props.formdata[props.orgType].address.addressID.id
                                    : ""
                            }
                            index={props.orgType}
                            error={
                                !props.formdataerrs[props.orgType].address.addressID ||
                                    props.formdataerrs[props.orgType].address.addressID.id == ""
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].address.addressID ? props.formdataerrs[props.orgType].address.addressID.id : ""
                            }
                        />*/}
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.orgType + ".address.streetAddress.uk_UA"}
                            name={props.orgType + ".address.streetAddress.uk_UA"}
                            required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].address.streetAddress.uk_UA : ""}
                            onChange={props.handleChange}
                            label="Адреса"
                            error={
                                props.formdataerrs[props.orgType].address.streetAddress.uk_UA == "" ||
                                    props.formdataerrs[props.orgType].address.streetAddress.uk_UA ==
                                    props.formdata[props.orgType].address.streetAddress.uk_UA
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].address.streetAddress.uk_UA &&
                                props.formdataerrs[props.orgType].address.streetAddress.uk_UA !=
                                props.formdata[props.orgType].address.streetAddress.uk_UA
                            }
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.orgType + ".address.locality.uk_UA"}
                            name={props.orgType + ".address.locality.uk_UA"}
                            required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].address.locality.uk_UA : ""}
                            onChange={props.handleChange}
                            label="Населений пункт"
                            error={
                                props.formdataerrs[props.orgType].address.locality.uk_UA == "" ||
                                    props.formdataerrs[props.orgType].address.locality.uk_UA ==
                                    props.formdata[props.orgType].address.locality.uk_UA
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].address.locality.uk_UA &&
                                props.formdataerrs[props.orgType].address.locality.uk_UA !=
                                props.formdata[props.orgType].address.locality.uk_UA
                            }
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id={props.orgType + ".address.region.uk_UA"}
                            name={props.orgType + ".address.region.uk_UA"}
                            required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].address.region.uk_UA : ""}
                            onChange={props.handleChange}
                            label="Область"
                            error={
                                props.formdataerrs[props.orgType].address.region.uk_UA == "" ||
                                    props.formdataerrs[props.orgType].address.region.uk_UA == props.formdata[props.orgType].address.region.uk_UA
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].address.region.uk_UA &&
                                props.formdataerrs[props.orgType].address.region.uk_UA != props.formdata[props.orgType].address.region.uk_UA
                            }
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
                            id={props.orgType + ".address.postalCode"}
                            name={props.orgType + ".address.postalCode"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].address.postalCode : ""}
                            onChange={props.handleChange}
                            label="Поштовий індекс"
                            error={
                                props.formdataerrs[props.orgType].address.postalCode == "" ||
                                    props.formdataerrs[props.orgType].address.postalCode == props.formdata[props.orgType].address.postalCode
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].address.postalCode &&
                                props.formdataerrs[props.orgType].address.postalCode != props.formdata[props.orgType].address.postalCode
                            }
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.orgType + ".address.countryName.uk_UA"}
                            name={props.orgType + ".address.countryName.uk_UA"}
                            required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].address.countryName.uk_UA : ""}
                            onChange={props.handleChange}
                            label="Країна"

                        //error={props.formdataerrs[props.orgType].address.countryName.uk_UA == "" ? false : true}
                        //helperText={props.formdataerrs[props.orgType].address.countryName.uk_UA}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.orgType + ".contactPoint.name.uk_UA"}
                            name={props.orgType + ".contactPoint.name.uk_UA"}
                            required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].contactPoint.name.uk_UA : ""}
                            onChange={props.handleChange}
                            label="Представник ПІБ"
                            error={
                                props.formdataerrs[props.orgType].contactPoint.name.uk_UA == "" ||
                                    props.formdataerrs[props.orgType].contactPoint.name.uk_UA ==
                                    props.formdata[props.orgType].contactPoint.name.uk_UA
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].contactPoint.name.uk_UA &&
                                props.formdataerrs[props.orgType].contactPoint.name.uk_UA !=
                                props.formdata[props.orgType].contactPoint.name.uk_UA
                            }
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.orgType + ".contactPoint.email"}
                            name={props.orgType + ".contactPoint.email"}
                            required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].contactPoint.email : ""}
                            onChange={props.handleChange}
                            label="Представник Email"
                            error={
                                props.formdataerrs[props.orgType].contactPoint.email == "" ||
                                    props.formdataerrs[props.orgType].contactPoint.email == props.formdata[props.orgType].contactPoint.email
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].contactPoint.email &&
                                props.formdataerrs[props.orgType].contactPoint.email != props.formdata[props.orgType].contactPoint.email
                            }
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.orgType + ".contactPoint.telephone"}
                            name={props.orgType + ".contactPoint.telephone"}
                            required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].contactPoint.telephone : ""}
                            onChange={props.handleChange}
                            label="Представник Телефон"
                            error={
                                props.formdataerrs[props.orgType].contactPoint.telephone == "" ||
                                    props.formdataerrs[props.orgType].contactPoint.telephone ==
                                    props.formdata[props.orgType].contactPoint.telephone
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].contactPoint.telephone &&
                                props.formdataerrs[props.orgType].contactPoint.telephone !=
                                props.formdata[props.orgType].contactPoint.telephone
                            }
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.orgType + ".contactPoint.faxNumber"}
                            name={props.orgType + ".contactPoint.faxNumber"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].contactPoint.faxNumber : ""}
                            onChange={props.handleChange}
                            label="Представник Номер факсу"
                            error={
                                props.formdataerrs[props.orgType].contactPoint.faxNumber == "" ||
                                    props.formdataerrs[props.orgType].contactPoint.faxNumber ==
                                    props.formdata[props.orgType].contactPoint.faxNumber
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs[props.orgType].contactPoint.faxNumber &&
                                props.formdataerrs[props.orgType].contactPoint.faxNumber !=
                                props.formdata[props.orgType].contactPoint.faxNumber
                            }
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.orgType + ".contactPoint.url"}
                            name={props.orgType + ".contactPoint.url"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].contactPoint.url : ""}
                            onChange={props.handleChange}
                            label="Представник Веб адреса"
                        //                            error={
                        //                                props.formdataerrs[props.orgType].contactPoint.url == props.formdata[props.orgType].contactPoint.url ||
                        //                                props.formdataerrs[props.orgType].contactPoint.url == "" ||
                        //                                props.formdataerrs[props.orgType].contactPoint.url == props.formdata[props.orgType].contactPoint.url
                        //                                    ? false
                        //                                    : true
                        //                            }
                        //                            helperText={
                        //                                props.formdataerrs[props.orgType].contactPoint.url &&
                        //                                props.formdataerrs[props.orgType].contactPoint.url != props.formdata[props.orgType].contactPoint.url
                        //                            }
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.orgType + ".representativeInfo"}
                            name={props.orgType + ".representativeInfo"}
                            required
                            value={props.formdata[props.orgType].representativeInfo}
                            onChange={props.handleChange}
                            label="Інформація щодо підтвердження повноважень"
                            variant="outlined"
                            multiline
                            rows={2}
                            rowsMax={6}
                            error={props.formdataerrs[props.orgType].representativeInfo == "" ? false : true}
                            helperText={props.formdataerrs[props.orgType].representativeInfo}
                        />
                    </div>
                </div>
            </div>
            {props.isCT ? (
                ""
            ) : (
                <div className={classes.bottombtn}>
                    <Grid container spacing={4} justify="flex-start" alignItems="center">
                        <Grid xs={6} item style={{ textAlign: "left" }}>
                            <Btn
                                onClick={() => {
                                    props.setFormStep(props.prevStep);
                                }}
                                variant="outlined"
                                color="default"
                                disabled={props.isAfter}
                            >
                                Назад
                            </Btn>
                        </Grid>
                        {props.nextStep != "notshow" ? (
                            <Grid xs={6} item style={{ textAlign: "right" }}>
                                <Btn onClick={handleNext} variant="outlined" color="default">
                                    Далі
                                </Btn>
                            </Grid>
                        ) : (
                            ""
                        )}
                    </Grid>
                </div>
            )}
        </div>
    );
}
