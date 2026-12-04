import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../components/Btn.js";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import InputAdornment from "@material-ui/core/InputAdornment";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import MenuItem from "@material-ui/core/MenuItem";

import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";
import BtnSquare from "../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";

import ROFItemsJpcProps from "./ROFItemsJpcProps.js";
import ROFItemsReProps from "./ROFItemsReProps.js";
import ROFItemsVehicleProps from "./ROFItemsVehicleProps.js";

import ROFItemsClassJpcProps from "./ROFItemsClassJpcProps.js";
import ROFItemsClassOther from "./ROFItemsClassOther.js";
import ROFItemsClassReProps from "./ROFItemsClassReProps.js";
import ROFItemsClassVehicleProps from "./ROFItemsClassVehicleProps.js";

import TreeSelect from "../components/TreeSelect.js";

import MapSelect from "../components/MapSelect.js";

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

export default function ROFMain(props) {
    const classes = useStyles();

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

        const name = "registryObjectItems." + index + ".placing.address.addressID.id";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[0],
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: "",
        });
    };

    const handleClassificatorChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "registryObjectItems." + index + ".basicInfo.classification.id";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[0],
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: "",
        });
    };

    const handleAddItem = () => {
        const sorsitem = props.initialState.registryObjectItems[0];
        const name = "registryObjectItems";
        const updatePath = name.split(".");

        sorsitem.itemType = props.formdata.registryObjectItems[0].itemType;
        sorsitem.basicInfo.classification.id = props.formdata.registryObjectItems[0].basicInfo.classification.id;

        const [key] = updatePath;

        props.setFormdata({
            [key]: props.formdata.registryObjectItems.concat(sorsitem),
        });

        props.setFormdataerrs({
            [key]: props.formdataerrs.registryObjectItems.concat(sorsitem),
        });
    };

    const handleDeleteItem = (index) => {
        var sorsitem = [];
        var sorsitemerrs = [];

        Object.keys(props.formdata.registryObjectItems).map((i) => {
            if (index != i) {
                sorsitem.push(props.formdata.registryObjectItems[i]);
            }
        });

        Object.keys(props.formdataerrs.registryObjectItems).map((i) => {
            if (index != i) {
                sorsitemerrs.push(props.formdataerrs.registryObjectItems[i]);
            }
        });

        const name = "registryObjectItems";
        const updatePath = name.split(".");

        const [key] = updatePath;

        props.setFormdata({
            [key]: sorsitem,
        });

        props.setFormdataerrs({
            [key]: sorsitemerrs,
        });
    };

    const handleNext = (e) => {
        e.preventDefault();
        //var method = "POST";
        //var url = "/api/cdb3/procedures/validate";

        var errcount = 0;

        Object.keys(props.formdata.registryObjectItems).map((index) => {
            var requiredList = [
                "registryObjectItems." + index + ".basicInfo.title.uk_UA",
                "registryObjectItems." + index + ".basicInfo.description.uk_UA",
            ];

            for (var prop in requiredList) {
                var e = requiredList[prop];
                var v = e.split(".").reduce((o, i) => o[i], props.formdata);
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
                    errcount++;
                }
            }

            if (props.objtype == "realEstate") {
                var requiredList = [
                    "registryObjectItems." + index + ".placing.address.addressID.id",
                    "registryObjectItems." + index + ".placing.address.locality.uk_UA",
                    "registryObjectItems." + index + ".placing.address.region.uk_UA",
                    "registryObjectItems." + index + ".placing.address.streetAddress.uk_UA",
                ];

                for (var prop in requiredList) {
                    var e = requiredList[prop];
                    var v = e.split(".").reduce((o, i) => o[i], props.formdata);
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
                        errcount++;
                    }
                }
            } else if (props.objtype == "jointPropertyComplex") {
                var requiredList = [
                    "registryObjectItems." + index + ".placing.address.addressID.id",
                    "registryObjectItems." + index + ".placing.address.locality.uk_UA",
                    "registryObjectItems." + index + ".placing.address.region.uk_UA",
                ];

                for (var prop in requiredList) {
                    var e = requiredList[prop];
                    var v = e.split(".").reduce((o, i) => o[i], props.formdata);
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
                        errcount++;
                    }
                }
            } else if (props.objtype == "vehicle") {
                var requiredList = [
                    "registryObjectItems." + index + ".placing.address.addressID.id",
                    "registryObjectItems." + index + ".placing.address.locality.uk_UA",
                    "registryObjectItems." + index + ".placing.address.region.uk_UA",
                ];

                for (var prop in requiredList) {
                    var e = requiredList[prop];
                    var v = e.split(".").reduce((o, i) => o[i], props.formdata);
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
                        errcount++;
                    }
                }
            } else if (props.objtype == "otherProperty") {
                var requiredList = [
                    "registryObjectItems." + index + ".placing.address.addressID.id",
                    "registryObjectItems." + index + ".placing.address.locality.uk_UA",
                    "registryObjectItems." + index + ".placing.address.region.uk_UA",
                    "registryObjectItems." + index + ".basicInfo.classification.id",
                ];

                for (var prop in requiredList) {
                    var e = requiredList[prop];
                    var v = e.split(".").reduce((o, i) => o[i], props.formdata);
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
                        errcount++;
                    }
                }
            }
        });

        if (errcount != 0) {
            return false;
        }

        /*fetch(url, {
            method: method,
            body: JSON.stringify(props.formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        if (res.errors != null) {
                            console.log(res.errors);
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert("Помилка JSON: " + one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    const updatePath = one.item.split(".");

                                    if (updatePath.length === 1) {
                                        const [key] = updatePath;

                                        props.setFormdataerrs({
                                            [key]: one.msg,
                                        });
                                    }

                                    if (updatePath.length === 2) {
                                        props.setFormdataerrs({
                                            _path: updatePath,
                                            _value: one.msg,
                                        });
                                    }
                                }
                            }
                        } else {
                            console.log(res);
                            props.setFormStep("item");
                        }
                    });
                } else {
                    //TODO dont work!!!
                    alert(response.text());
                }
            },
            function (error) {
                alert(error.message); //=> String
            }
        );*/

        props.setFormStep("rules");
        setTimeout(function() {
            window.scrollTo(0, 0);
        }, 500);
    };

    return (
        <div className={classes.root}>
            <div>
                <Typography component="h1" variant="h5">
                    Список обʼєктів продажу
                </Typography>
                <div style={{ paddingLeft: "1em" }}>
                    {Object.keys(props.formdata.registryObjectItems).map((index) => {
                        return (
                            <div key={index}>
                                <Grid container spacing={4} justify="flex-start" alignItems="center">
                                    <Grid item>
                                        <Typography variant="body1">Обʼєкт №{Number(index) + 1}</Typography>
                                    </Grid>
                                    <Grid item>
                                        <BtnSquare
                                            size="small"
                                            type="submit"
                                            variant="outlined"
                                            color="primary"
                                            style={{ marginRight: "0.5em" }}
                                            onClick={handleAddItem}
                                        >
                                            <AddIcon />
                                        </BtnSquare>
                                        {index > 0 ? (
                                            <BtnSquare
                                                size="small"
                                                type="submit"
                                                variant="outlined"
                                                color="secondary"
                                                style={{ marginRight: "0.5em" }}
                                                onClick={handleDeleteItem.bind(this, index)}
                                            >
                                                <CloseIcon />
                                            </BtnSquare>
                                        ) : (
                                            ""
                                        )}
                                    </Grid>
                                </Grid>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"registryObjectItems." + index + ".itemType"}
                                    name={"registryObjectItems." + index + ".itemType"}
                                    required
                                    select
                                    disabled
                                    value={props.formdata.registryObjectItems[index].itemType}
                                    onChange={props.handleChange}
                                    label="Тип об'єкта майна"
                                >
                                    <MenuItem value="otherProperty">{"Інше окреме індивідуально визначене майно"}</MenuItem>
                                    <MenuItem value="vehicle">{"Транспортний засіб"}</MenuItem>
                                    <MenuItem value="jointPropertyComplex">{"ЄМК"}</MenuItem>
                                    <MenuItem value="realEstate">{"Нерухоме майно"}</MenuItem>
                                </TextField>
                                <hr />
                                <Typography component="p">Основні характеристики об'єкта</Typography>
                                <div style={{ paddingLeft: "1em" }}>
                                    <TextField
                                        margin="normal"
                                        fullWidth
                                        id={"registryObjectItems." + index + ".basicInfo.title.uk_UA"}
                                        name={"registryObjectItems." + index + ".basicInfo.title.uk_UA"}
                                        required
                                        value={props.formdata.registryObjectItems[index].basicInfo.title.uk_UA}
                                        onChange={props.handleChange}
                                        label="Назва об'єкта"
                                        error={props.formdataerrs.registryObjectItems[index]?.basicInfo?.title.uk_UA == "" ? false : true}
                                        helperText={props.formdataerrs.registryObjectItems[index]?.basicInfo?.title.uk_UA}
                                    />
                                    <TextField
                                        margin="normal"
                                        fullWidth
                                        id={"registryObjectItems." + index + ".basicInfo.description.uk_UA"}
                                        name={"registryObjectItems." + index + ".basicInfo.description.uk_UA"}
                                        required
                                        value={props.formdata.registryObjectItems[index].basicInfo.description.uk_UA}
                                        onChange={props.handleChange}
                                        label="Опис об'єкта"
                                        error={
                                            props.formdataerrs.registryObjectItems[index]?.basicInfo?.description.uk_UA == "" ? false : true
                                        }
                                        helperText={props.formdataerrs.registryObjectItems[index]?.basicInfo?.description.uk_UA}
                                    />
                                </div>
                                {/*
                                {(props.objtype == "realEstate" && (
                                    <ROFItemsClassReProps
                                        formdata={props.formdata}
                                        handleChange={props.handleChange}
                                        formdataerrs={props.formdataerrs}
                                        index={index}
                                        setFormdata={props.setFormdata}
                                        setFormdataerrs={props.setFormdataerrs}
                                    />
                                )) ||
                                    (props.objtype == "vehicle" && (
                                        <ROFItemsClassVehicleProps
                                            formdata={props.formdata}
                                            handleChange={props.handleChange}
                                            formdataerrs={props.formdataerrs}
                                            index={index}
                                            setFormdata={props.setFormdata}
                                            setFormdataerrs={props.setFormdataerrs}
                                        />
                                    )) ||
                                    (props.objtype == "otherProperty" && (
                                        <ROFItemsClassOther
                                            formdata={props.formdata}
                                            handleChange={props.handleChange}
                                            formdataerrs={props.formdataerrs}
                                            index={index}
                                            setFormdata={props.setFormdata}
                                            setFormdataerrs={props.setFormdataerrs}
                                        />
                                    )) ||
                                    (props.objtype == "jointPropertyComplex" && (
                                        <ROFItemsClassJpcProps
                                            formdata={props.formdata}
                                            handleChange={props.handleChange}
                                            formdataerrs={props.formdataerrs}
                                            index={index}
                                            setFormdata={props.setFormdata}
                                            setFormdataerrs={props.setFormdataerrs}
                                        />
                                    ))} */}
                                {(props.objtype == "realEstate" && (
                                    <TreeSelect
                                        onChange={handleClassificatorChange}
                                        url="/api/cdb3/getdict/CAV"
                                        label="Основний Класифікатор"
                                        value={props.formdata.registryObjectItems[index].basicInfo.classification.id}
                                        index={index}
                                        filters={[/^04/]}
                                        error={
                                            props.formdataerrs.registryObjectItems[index]?.basicInfo?.classification.id == "" ? false : true
                                        }
                                        helperText={props.formdataerrs.registryObjectItems[index]?.basicInfo?.classification.id}
                                    />
                                )) ||
                                    (props.objtype == "vehicle" && (
                                        <TreeSelect
                                            onChange={handleClassificatorChange}
                                            url="/api/cdb3/getdict/CAV"
                                            label="Класифікатор"
                                            value={props.formdata.registryObjectItems[index].basicInfo.classification.id}
                                            index={0}
                                            filters={[
                                                /^34000000-7/,
                                                /^34100000-8/,
                                                /^34400000-1/,
                                                /^34500000-2/,
                                                /^34600000-3/,
                                                /^34700000-4/,
                                            ]}
                                            error={
                                                props.formdataerrs.registryObjectItems[index]?.basicInfo?.classification.id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={props.formdataerrs.registryObjectItems[index]?.basicInfo?.classification.id}
                                        />
                                    )) ||
                                    (props.objtype == "otherProperty" && (
                                        <TreeSelect
                                            onChange={handleClassificatorChange}
                                            url="/api/cdb3/getdict/CAV"
                                            label="Класифікатор"
                                            value={props.formdata.registryObjectItems[index].basicInfo.classification.id}
                                            index={0}
                                            filters={[
                                                /^16000000-5/,
                                                /^30000000-9/,
                                                /^32000000-3/,
                                                /^34000000-7/,
                                                /^39000000-2/,
                                                /^42000000-6/,
                                                /^18000000-9/,
                                                /^19000000-6/,
                                                /^22000000-0/,
                                                /^31000000-6/,
                                                /^33000000-0/,
                                                /^35000000-4/,
                                                /^37000000-8/,
                                                /^38000000-5/,
                                                /^43000000-3/,
                                                /^44000000-0/,
                                                /^48000000-8/,
                                            ]}
                                            error={
                                                props.formdataerrs.registryObjectItems[index]?.basicInfo?.classification.id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={props.formdataerrs.registryObjectItems[index]?.basicInfo?.classification.id}
                                        />
                                    )) ||
                                    (props.objtype == "jointPropertyComplex" && (
                                        <TreeSelect
                                            onChange={handleClassificatorChange}
                                            url="/api/cdb3/getdict/CAV"
                                            label="Класифікатор"
                                            value={props.formdata.registryObjectItems[index].basicInfo.classification.id}
                                            index={0}
                                            filters={[/^05/]}
                                            error={
                                                props.formdataerrs.registryObjectItems[index]?.basicInfo?.classification.id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={props.formdataerrs.registryObjectItems[index]?.basicInfo?.classification.id}
                                        />
                                    ))}
                                <hr />
                                <Typography component="p">Розташування</Typography>
                                <div style={{ paddingLeft: "1em" }}>
                                    <MapSelect
                                        setFormdata={props.setFormdata}
                                        setFormdataerrs={props.setFormdataerrs}
                                        name={"registryObjectItems." + index + ".placing"}
                                        lat={props.formdata.registryObjectItems[index].placing.location.latitude || ""}
                                        lng={props.formdata.registryObjectItems[index].placing.location.longitude || ""}
                                    />
                                    <Typography component="p">Місцезнаходження</Typography>
                                    <div style={{ paddingLeft: "1em" }}>
                                        <TreeSelect
                                            onChange={handleAddressIDChange}
                                            url="/api/cdb3/getdict/koatuu"
                                            label="Код об’єктів адміністративно-територіального устрою України"
                                            value={
                                                props.formdata.registryObjectItems[index].placing.address.addressID
                                                    ? props.formdata.registryObjectItems[index].placing.address.addressID.id
                                                    : ""
                                            }
                                            index={index}
                                            error={
                                                props.formdataerrs.registryObjectItems[index]?.placing?.address.addressID.id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={props.formdataerrs.registryObjectItems[index]?.placing?.address.addressID.id}
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"registryObjectItems." + index + ".placing.address.streetAddress.uk_UA"}
                                            name={"registryObjectItems." + index + ".placing.address.streetAddress.uk_UA"}
                                            value={
                                                props.formdata.registryObjectItems[index].placing.address
                                                    ? props.formdata.registryObjectItems[index].placing.address.streetAddress.uk_UA
                                                    : ""
                                            }
                                            onChange={props.handleChange}
                                            label="Адреса"
                                            error={
                                                props.formdataerrs.registryObjectItems[index]?.placing?.address.streetAddress.uk_UA == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={props.formdataerrs.registryObjectItems[index]?.placing?.address.streetAddress.uk_UA}
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"registryObjectItems." + index + ".placing.address.locality.uk_UA"}
                                            name={"registryObjectItems." + index + ".placing.address.locality.uk_UA"}
                                            value={
                                                props.formdata.registryObjectItems[index].placing.address
                                                    ? props.formdata.registryObjectItems[index].placing.address.locality.uk_UA
                                                    : ""
                                            }
                                            onChange={props.handleChange}
                                            label="Населений пункт"
                                            error={
                                                props.formdataerrs.registryObjectItems[index]?.placing?.address.locality.uk_UA == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={props.formdataerrs.registryObjectItems[index]?.placing?.address.locality.uk_UA}
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"registryObjectItems." + index + ".placing.address.region.uk_UA"}
                                            name={"registryObjectItems." + index + ".placing.address.region.uk_UA"}
                                            value={
                                                props.formdata.registryObjectItems[index].placing.address
                                                    ? props.formdata.registryObjectItems[index].placing.address.region.uk_UA
                                                    : ""
                                            }
                                            onChange={props.handleChange}
                                            label="Область"
                                            error={
                                                props.formdataerrs.registryObjectItems[index]?.placing?.address.region.uk_UA == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={props.formdataerrs.registryObjectItems[index]?.placing?.address.region.uk_UA}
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
                                            id={"registryObjectItems." + index + ".placing.address.postalCode"}
                                            name={"registryObjectItems." + index + ".placing.address.postalCode"}
                                            value={
                                                props.formdata.registryObjectItems[index].placing.address
                                                    ? props.formdata.registryObjectItems[index].placing.address.postalCode
                                                    : ""
                                            }
                                            onChange={props.handleChange}
                                            label="Поштовий індекс"
                                            error={
                                                props.formdataerrs.registryObjectItems[index]?.placing?.address.postalCode == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={props.formdataerrs.registryObjectItems[index]?.placing?.address.postalCode}
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"registryObjectItems." + index + ".placing.address.countryName.uk_UA"}
                                            name={"registryObjectItems." + index + ".placing.address.countryName.uk_UA"}
                                            required
                                            disabled
                                            value={
                                                props.formdata.registryObjectItems[index].placing.address
                                                    ? props.formdata.registryObjectItems[index].placing.address.countryName.uk_UA
                                                    : ""
                                            }
                                            onChange={props.handleChange}
                                            label="Країна"
                                        />
                                    </div>
                                    <Typography component="p">Координати</Typography>
                                    <div style={{ paddingLeft: "1em" }}>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"registryObjectItems." + index + ".placing.location.latitude"}
                                            name={"registryObjectItems." + index + ".placing.location.latitude"}
                                            value={props.formdata.registryObjectItems[index].placing.location.latitude}
                                            onChange={props.handleChange}
                                            label="Широта"
                                            error={
                                                props.formdataerrs.registryObjectItems[index]?.placing?.location.latitude == "" ? false : true
                                            }
                                            helperText={props.formdataerrs.registryObjectItems[index]?.placing?.location.latitude}
                                            disabled
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"registryObjectItems." + index + ".placing.location.longitude"}
                                            name={"registryObjectItems." + index + ".placing.location.longitude"}
                                            value={props.formdata.registryObjectItems[index].placing.location.longitude}
                                            onChange={props.handleChange}
                                            label="Довгота"
                                            error={
                                                props.formdataerrs.registryObjectItems[index]?.placing?.location.longitude == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={props.formdataerrs.registryObjectItems[index]?.placing?.location.longitude}
                                            disabled
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"registryObjectItems." + index + ".placing.location.elevation"}
                                            name={"registryObjectItems." + index + ".placing.location.elevation"}
                                            value={props.formdata.registryObjectItems[index].placing.location.elevation}
                                            onChange={props.handleChange}
                                            label="Висота"
                                            error={
                                                props.formdataerrs.registryObjectItems[index]?.placing?.location.elevation == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={props.formdataerrs.registryObjectItems[index]?.placing?.location.elevation}
                                        />
                                    </div>
                                </div>
                                <hr />
                                {(props.objtype == "realEstate" && (
                                    <ROFItemsReProps
                                        formdata={props.formdata}
                                        handleChange={props.handleChange}
                                        formdataerrs={props.formdataerrs}
                                        setFormdata={props.setFormdata}
                                        itemsname="registryObjectItems"
                                        index={index}
                                    />
                                )) ||
                                    (props.objtype == "vehicle" && (
                                        <ROFItemsVehicleProps
                                            formdata={props.formdata}
                                            handleChange={props.handleChange}
                                            formdataerrs={props.formdataerrs}
                                            setFormdata={props.setFormdata}
                                            itemsname="registryObjectItems"
                                            index={index}
                                        />
                                    )) ||
                                    (props.objtype == "jointPropertyComplex" && (
                                        <ROFItemsJpcProps
                                            formdata={props.formdata}
                                            handleChange={props.handleChange}
                                            formdataerrs={props.formdataerrs}
                                            setFormdata={props.setFormdata}
                                            itemsname="registryObjectItems"
                                            index={index}
                                        />
                                    ))}
                            </div>
                        );
                    })}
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
                            props.setFormStep("main");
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
            </Grid>
        </div>
    );
}
