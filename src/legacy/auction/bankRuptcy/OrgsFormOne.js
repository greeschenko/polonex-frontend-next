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

    const [selectedDate, setSelectedDate] = React.useState(null);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    React.useEffect(() => {
        const name = props.orgType + ".representativeCertificateDate";

        const updatePath = name.split(".");

        console.log("DDDDDD", selectedDate);

        if (props.isOrg && selectedDate != null && selectedDate != "") {
            var date = selectedDate.toISOString();

            props.setFormdata({
                _path: updatePath,
                _value: date,
            });

            props.setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }

        console.log(selectedDate);
    }, [selectedDate]);

    React.useEffect(() => {
        if (selectedDate == null && props.formdata.sellingEntity.representativeCertificateDate != "") {
            console.log("DATE DATE");
            console.log(new Date(props.formdata.sellingEntity.representativeCertificateDate));
            setSelectedDate(new Date(props.formdata.sellingEntity.representativeCertificateDate));
        }
    }, [props.formdata]);

    const handleAddressIDChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = props.orgType + ".address.addressID.id";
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
                        id={props.orgType + ".identifier.scheme"}
                        name={props.orgType + ".identifier.scheme"}
                        required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                        select
                        value={props.formdata[props.orgType] ? props.formdata[props.orgType].identifier.scheme : ""}
                        onChange={props.handleChange}
                        label="Тип ідентифікації"
                        error={props.formdataerrs[props.orgType].identifier.scheme == "" ||
                            props.formdataerrs[props.orgType].identifier.scheme == props.formdata[props.orgType].identifier.scheme ? false : true}
                        helperText={props.formdataerrs[props.orgType].identifier.scheme &&
                            props.formdataerrs[props.orgType].identifier.scheme != props.formdata[props.orgType].identifier.scheme}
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
                        id={props.orgType + ".identifier.id"}
                        name={props.orgType + ".identifier.id"}
                        required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                        value={props.formdata[props.orgType] ? props.formdata[props.orgType].identifier.id : ""}
                        onChange={props.handleChange}
                        label="Ідентифікатор"
                        error={props.formdataerrs[props.orgType].identifier.id == "" ||
                            props.formdataerrs[props.orgType].identifier.id == props.formdata[props.orgType].identifier.id ? false : true}
                        helperText={props.formdataerrs[props.orgType].identifier.id &&
                            props.formdataerrs[props.orgType].identifier.id != props.formdata[props.orgType].identifier.id}
                        disabled={!props.isUpdate}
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
                        error={props.formdataerrs[props.orgType].identifier.legalName.uk_UA == "" ||
                            props.formdataerrs[props.orgType].identifier.legalName.uk_UA == props.formdata[props.orgType].identifier.legalName.uk_UA ? false : true}
                        helperText={props.formdataerrs[props.orgType].identifier.legalName.uk_UA &&
                            props.formdataerrs[props.orgType].identifier.legalName.uk_UA != props.formdata[props.orgType].identifier.legalName.uk_UA}
                        disabled={!props.isUpdate}
                    />
                    {
                        /*<TreeSelect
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
                            disabled={!props.isUpdate}
                        />*/
                    }
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.orgType + ".address.streetAddress.uk_UA"}
                        name={props.orgType + ".address.streetAddress.uk_UA"}
                        required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                        value={props.formdata[props.orgType] ? props.formdata[props.orgType].address.streetAddress.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Адреса"
                        error={props.formdataerrs[props.orgType].address.streetAddress.uk_UA == "" ||
                            props.formdataerrs[props.orgType].address.streetAddress.uk_UA == props.formdata[props.orgType].address.streetAddress.uk_UA ? false : true}
                        helperText={props.formdataerrs[props.orgType].address.streetAddress.uk_UA &&
                            props.formdataerrs[props.orgType].address.streetAddress.uk_UA != props.formdata[props.orgType].address.streetAddress.uk_UA}
                        disabled={!props.isUpdate}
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
                        error={props.formdataerrs[props.orgType].address.locality.uk_UA == "" ||
                            props.formdataerrs[props.orgType].address.locality.uk_UA == props.formdata[props.orgType].address.locality.uk_UA ? false : true}
                        helperText={props.formdataerrs[props.orgType].address.locality.uk_UA &&
                            props.formdataerrs[props.orgType].address.locality.uk_UA != props.formdata[props.orgType].address.locality.uk_UA}
                        disabled={!props.isUpdate}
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
                        error={props.formdataerrs[props.orgType].address.region.uk_UA == "" ||
                            props.formdataerrs[props.orgType].address.region.uk_UA == props.formdata[props.orgType].address.region.uk_UA
                            ? false : true}
                        helperText={props.formdataerrs[props.orgType].address.region.uk_UA &&
                            props.formdataerrs[props.orgType].address.region.uk_UA != props.formdata[props.orgType].address.region.uk_UA}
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
                        id={props.orgType + ".address.postalCode"}
                        name={props.orgType + ".address.postalCode"}
                        value={props.formdata[props.orgType] ? props.formdata[props.orgType].address.postalCode : ""}
                        onChange={props.handleChange}
                        label="Поштовий індекс"
                        error={props.formdataerrs[props.orgType].address.postalCode == "" ||
                            props.formdataerrs[props.orgType].address.postalCode == props.formdata[props.orgType].address.postalCode
                            ? false : true}
                        helperText={props.formdataerrs[props.orgType].address.postalCode &&
                            props.formdataerrs[props.orgType].address.postalCode != props.formdata[props.orgType].address.postalCode}
                        disabled={!props.isUpdate}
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
                        disabled={!props.isUpdate}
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
                        error={props.formdataerrs[props.orgType].contactPoint.name.uk_UA == "" ||
                            props.formdataerrs[props.orgType].contactPoint.name.uk_UA == props.formdata[props.orgType].contactPoint.name.uk_UA
                            ? false : true}
                        helperText={props.formdataerrs[props.orgType].contactPoint.name.uk_UA &&
                            props.formdataerrs[props.orgType].contactPoint.name.uk_UA != props.formdata[props.orgType].contactPoint.name.uk_UA}
                        disabled={!props.isUpdate}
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
                        error={props.formdataerrs[props.orgType].contactPoint.email == "" ||
                            props.formdataerrs[props.orgType].contactPoint.email == props.formdata[props.orgType].contactPoint.email
                            ? false : true}
                        helperText={props.formdataerrs[props.orgType].contactPoint.email &&
                            props.formdataerrs[props.orgType].contactPoint.email != props.formdata[props.orgType].contactPoint.email}
                        disabled={!props.isUpdate}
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
                        error={props.formdataerrs[props.orgType].contactPoint.telephone == "" ||
                            props.formdataerrs[props.orgType].contactPoint.telephone == props.formdata[props.orgType].contactPoint.telephone
                            ? false : true}
                        helperText={props.formdataerrs[props.orgType].contactPoint.telephone &&
                            props.formdataerrs[props.orgType].contactPoint.telephone != props.formdata[props.orgType].contactPoint.telephone}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.orgType + ".contactPoint.faxNumber"}
                        name={props.orgType + ".contactPoint.faxNumber"}
                        required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                        value={props.formdata[props.orgType] ? props.formdata[props.orgType].contactPoint.faxNumber : ""}
                        onChange={props.handleChange}
                        label="Представник Номер факсу"
                        error={props.formdataerrs[props.orgType].contactPoint.faxNumber == "" ||
                            props.formdataerrs[props.orgType].contactPoint.faxNumber == props.formdata[props.orgType].contactPoint.faxNumber
                            ? false : true}
                        helperText={props.formdataerrs[props.orgType].contactPoint.faxNumber &&
                            props.formdataerrs[props.orgType].contactPoint.faxNumber != props.formdata[props.orgType].contactPoint.faxNumber}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.orgType + ".contactPoint.url"}
                        name={props.orgType + ".contactPoint.url"}
                        required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                        value={props.formdata[props.orgType] ? props.formdata[props.orgType].contactPoint.url : ""}
                        onChange={props.handleChange}
                        label="Представник Веб адреса"
                        error={props.formdataerrs[props.orgType].contactPoint.url == "" ||
                            props.formdataerrs[props.orgType].contactPoint.url == props.formdata[props.orgType].contactPoint.url
                            ? false : true}
                        helperText={props.formdataerrs[props.orgType].contactPoint.url &&
                            props.formdataerrs[props.orgType].contactPoint.url != props.formdata[props.orgType].contactPoint.url}
                        disabled={!props.isUpdate}
                    />
                    {props.isOrg ?
                        <div>
                            <TextField
                                margin="normal"
                                fullWidth
                                id={props.orgType + ".representativeCertificateNumber"}
                                name={props.orgType + ".representativeCertificateNumber"}
                                required={props.orgType != "governer" && props.orgType != "debtorInformation"}
                                value={props.formdata[props.orgType] ? props.formdata[props.orgType].representativeCertificateNumber : ""}
                                onChange={props.handleChange}
                                label="№ свідоцтва про право на провадження діяльності арбітражного керуючого"
                                error={props.formdataerrs[props.orgType].representativeCertificateNumber == "" ||
                                    props.formdataerrs[props.orgType].representativeCertificateNumber == props.formdata[props.orgType].representativeCertificateNumber
                                    ? false : true}
                                helperText={props.formdataerrs[props.orgType].representativeCertificateNumber &&
                                    props.formdataerrs[props.orgType].representativeCertificateNumber != props.formdata[props.orgType].representativeCertificateNumber}
                                disabled={!props.isUpdate}
                            />
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label="Дата видачі про право на провадження діяльності арбітражного керуючого"
                                    fullWidth
                                    required
                                    ampm={false}
                                    autoOk={true}
                                    disabled={(!props.isUpdate)}
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={selectedDate}
                                    onChange={handleDateChange}
                                    format="yyyy/MM/dd HH:mm"
                                    cancelLabel="Відміна"
                                //error={props.formdataerrs.auctionPeriod.startDate == "" ? false : true}
                                //helperText={props.formdataerrs.auctionPeriod.startDate}
                                />
                            </MuiPickersUtilsProvider>
                        </div>
                        : ""}
                    {
                        /*<TextField
                            margin="normal"
                            fullWidth
                            id={"debtorInformation.representativeInfo"}
                            name={"debtorInformation.representativeInfo"}
                            value={props.formdata[props.orgType] ? props.formdata[props.orgType].representativeInfo : ""}
                            onChange={props.handleChange}
                            label="Інформація щодо підтвердження повноважень"
                            error={props.formdataerrs[props.orgType].representativeInfo == "" ? false : true}
                            helperText={props.formdataerrs[props.orgType].representativeInfo}
                            disabled={!props.isUpdate}
                        />*/
                    }
                </div>
            </div>
        </div>
    );
}
