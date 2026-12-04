import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";

import MenuItem from "@material-ui/core/MenuItem";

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
        const name = props.objectName + ".representativeCertificateDate";

        const updatePath = name.split(".");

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

        const name = props.objectName + ".address.addressID.id";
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
                        id={props.objectName + ".identifier.scheme"}
                        name={props.objectName + ".identifier.scheme"}
                        required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        select
                        value={props.object ? props.object.identifier.scheme : ""}
                        onChange={props.handleChange}
                        label="Ідентифікатори організації"
                        error={props.errobject.identifier.scheme == "" ||
                            props.errobject.identifier.scheme == props.object.identifier.scheme ? false : true}
                        helperText={props.errobject.identifier.scheme &&
                            props.errobject.identifier.scheme != props.object.identifier.scheme}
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
                        id={props.objectName + ".identifier.id"}
                        name={props.objectName + ".identifier.id"}
                        required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        value={props.object ? props.object.identifier.id : ""}
                        onChange={props.handleChange}
                        label="Код ЄДРПОУ або ІПН або паспорт"
                        error={props.errobject.identifier.id == "" ||
                            props.errobject.identifier.id == props.object.identifier.id ? false : true}
                        helperText={props.errobject.identifier.id &&
                            props.errobject.identifier.id != props.object.identifier.id}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.objectName + ".identifier.legalName.uk_UA"}
                        name={props.objectName + ".identifier.legalName.uk_UA"}
                        required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        value={props.object ? props.object.identifier.legalName.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Повна юридична назва організації або ПІБ"
                        error={props.errobject.identifier.legalName.uk_UA == "" ||
                            props.errobject.identifier.legalName.uk_UA == props.object.identifier.legalName.uk_UA ? false : true}
                        helperText={props.errobject.identifier.legalName.uk_UA &&
                            props.errobject.identifier.legalName.uk_UA != props.object.identifier.legalName.uk_UA}
                        disabled={!props.isUpdate}
                    />
                    {
                        /*<TreeSelect
                            onChange={handleAddressIDChange}
                            url="/api/cdb3/getdict/koatuu"
                            label="Код об’єктів адміністративно-територіального устрою України"
                            value={
                                props.object && props.object.address.addressID
                                    ? props.object.address.addressID.id
                                    : ""
                            }
                            index={props.objectName}
                            error={
                                !props.errobject.address.addressID ||
                                    props.errobject.address.addressID.id == ""
                                    ? false
                                    : true
                            }
                            helperText={
                                props.errobject.address.addressID ? props.errobject.address.addressID.id : ""
                            }
                            disabled={!props.isUpdate}
                        />*/
                    }
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.objectName + ".address.streetAddress.uk_UA"}
                        name={props.objectName + ".address.streetAddress.uk_UA"}
                        required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        value={props.object ? props.object.address.streetAddress.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Адреса"
                        error={props.errobject.address.streetAddress.uk_UA == "" ||
                            props.errobject.address.streetAddress.uk_UA == props.object.address.streetAddress.uk_UA ? false : true}
                        helperText={props.errobject.address.streetAddress.uk_UA &&
                            props.errobject.address.streetAddress.uk_UA != props.object.address.streetAddress.uk_UA}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.objectName + ".address.locality.uk_UA"}
                        name={props.objectName + ".address.locality.uk_UA"}
                        required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        value={props.object ? props.object.address.locality.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Населений пункт"
                        error={props.errobject.address.locality.uk_UA == "" ||
                            props.errobject.address.locality.uk_UA == props.object.address.locality.uk_UA ? false : true}
                        helperText={props.errobject.address.locality.uk_UA &&
                            props.errobject.address.locality.uk_UA != props.object.address.locality.uk_UA}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        required
                        id={props.objectName + ".address.region.uk_UA"}
                        name={props.objectName + ".address.region.uk_UA"}
                        required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        value={props.object ? props.object.address.region.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Область"
                        error={props.errobject.address.region.uk_UA == "" ||
                            props.errobject.address.region.uk_UA == props.object.address.region.uk_UA
                            ? false : true}
                        helperText={props.errobject.address.region.uk_UA &&
                            props.errobject.address.region.uk_UA != props.object.address.region.uk_UA}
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
                        id={props.objectName + ".address.postalCode"}
                        name={props.objectName + ".address.postalCode"}
                        value={props.object ? props.object.address.postalCode : ""}
                        onChange={props.handleChange}
                        label="Поштовий індекс"
                        error={props.errobject.address.postalCode == "" ||
                            props.errobject.address.postalCode == props.object.address.postalCode
                            ? false : true}
                        helperText={props.errobject.address.postalCode &&
                            props.errobject.address.postalCode != props.object.address.postalCode}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.objectName + ".address.countryName.uk_UA"}
                        name={props.objectName + ".address.countryName.uk_UA"}
                        required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        value={props.object ? props.object.address.countryName.uk_UA : ""}
                        onChange={props.handleChange}
                        label="Країна"
                        disabled={!props.isUpdate}
                    //error={props.errobject.address.countryName.uk_UA == "" ? false : true}
                    //helperText={props.errobject.address.countryName.uk_UA}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.objectName + ".contactPoint.name.uk_UA"}
                        name={props.objectName + ".contactPoint.name.uk_UA"}
                        required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        value={props.object ? props.object.contactPoint.name.uk_UA : ""}
                        onChange={props.handleChange}
                        label="ПІБ"
                        error={props.errobject.contactPoint.name.uk_UA == "" ||
                            props.errobject.contactPoint.name.uk_UA == props.object.contactPoint.name.uk_UA
                            ? false : true}
                        helperText={props.errobject.contactPoint.name.uk_UA &&
                            props.errobject.contactPoint.name.uk_UA != props.object.contactPoint.name.uk_UA}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.objectName + ".contactPoint.email"}
                        name={props.objectName + ".contactPoint.email"}
                        required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        value={props.object ? props.object.contactPoint.email : ""}
                        onChange={props.handleChange}
                        label="Адреса електронної пошти"
                        error={props.errobject.contactPoint.email == "" ||
                            props.errobject.contactPoint.email == props.object.contactPoint.email
                            ? false : true}
                        helperText={props.errobject.contactPoint.email &&
                            props.errobject.contactPoint.email != props.object.contactPoint.email}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.objectName + ".contactPoint.telephone"}
                        name={props.objectName + ".contactPoint.telephone"}
                        //required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        value={props.object ? props.object.contactPoint.telephone : ""}
                        onChange={props.handleChange}
                        label="Номер телефону"
                        error={props.errobject.contactPoint.telephone == "" ||
                            props.errobject.contactPoint.telephone == props.object.contactPoint.telephone
                            ? false : true}
                        helperText={props.errobject.contactPoint.telephone &&
                            props.errobject.contactPoint.telephone != props.object.contactPoint.telephone}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.objectName + ".contactPoint.faxNumber"}
                        name={props.objectName + ".contactPoint.faxNumber"}
                        //required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        value={props.object ? props.object.contactPoint.faxNumber : ""}
                        onChange={props.handleChange}
                        label="Номер факсу"
                        error={props.errobject.contactPoint.faxNumber == "" ||
                            props.errobject.contactPoint.faxNumber == props.object.contactPoint.faxNumber
                            ? false : true}
                        helperText={props.errobject.contactPoint.faxNumber &&
                            props.errobject.contactPoint.faxNumber != props.object.contactPoint.faxNumber}
                        disabled={!props.isUpdate}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.objectName + ".contactPoint.url"}
                        name={props.objectName + ".contactPoint.url"}
                        //required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                        value={props.object ? props.object.contactPoint.url : ""}
                        onChange={props.handleChange}
                        label="Веб адреса"
                        error={props.errobject.contactPoint.url == "" ||
                            props.errobject.contactPoint.url == props.object.contactPoint.url
                            ? false : true}
                        helperText={props.errobject.contactPoint.url &&
                            props.errobject.contactPoint.url != props.object.contactPoint.url}
                        disabled={!props.isUpdate}
                    />
                    {props.isOrg ?
                        <div>
                            <TextField
                                margin="normal"
                                fullWidth
                                id={props.objectName + ".representativeCertificateNumber"}
                                name={props.objectName + ".representativeCertificateNumber"}
                                required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                                value={props.object ? props.object.representativeCertificateNumber : ""}
                                onChange={props.handleChange}
                                label="№ свідоцтва про право на провадження діяльності арбітражного керуючого"
                                error={props.errobject.representativeCertificateNumber == "" ||
                                    props.errobject.representativeCertificateNumber == props.object.representativeCertificateNumber
                                    ? false : true}
                                helperText={props.errobject.representativeCertificateNumber &&
                                    props.errobject.representativeCertificateNumber != props.object.representativeCertificateNumber}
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
                    {props.AddRepresentativeInfo ?
                        <TextField
                            margin="normal"
                            fullWidth
                            id={props.objectName + ".representativeInfo"}
                            name={props.objectName + ".representativeInfo"}
                            value={props.object ? props.object.representativeInfo : ""}
                            onChange={props.handleChange}
                            label="Інформація щодо підтвердження повноважень"
                            error={props.errobject.representativeInfo == "" ? false : true}
                            helperText={props.errobject.representativeInfo}
                            disabled={!props.isUpdate}
                        />
                        : ""
                    }
                </div>
            </div>
        </div>
    );
}
