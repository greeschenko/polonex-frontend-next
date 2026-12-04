import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import BtnSquare from "../../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import MenuItem from "@material-ui/core/MenuItem";
import InputAdornment from "@material-ui/core/InputAdornment";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";

import MapSelect from "../../components/MapSelect.js";

import ROFItemsJpcProps from "../../register/ROFItemsJpcProps.js";
import ROFItemsReProps from "../../register/ROFItemsReProps.js";
import ROFItemsVehicleProps from "../../register/ROFItemsVehicleProps.js";
import LandAreaConfirmDialog from "../../components/LandAreaConfirmDialog.js";

import TreeSelect from "../../components/TreeSelect.js";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

const useStyles = makeStyles((theme) => ({
    root: {
        paddingTop: "2em",
    },
    bottombtn: {
        paddingTop: "2em",
    },
    addbtn: {
        paddingTop: "2em",
    },
}));

const ownershipTypeList = {
    state: {
        en_US: "State",
        uk_UA: "Державна",
    },
    private: {
        en_US: "Private",
        uk_UA: "Приватна",
    },
    municipal: {
        en_US: "municipal",
        uk_UA: "Комунальна",
    },
    compatible: {
        en_US: "compatible",
        uk_UA: "Сумісна",
    },
};

const encumbrancesList = {
    arrest: {
        en_US: "Seizure of real estate",
        uk_UA: "Арешт нерухомого майна",
    },
    collateral: {
        en_US: "Tax lien",
        uk_UA: "Податкова застава",
    },
    restraintsOnAlienation: {
        en_US: "Prohibitions on the Disposal",
        uk_UA: "Заборона відчуження",
    },
    otherEncumbrances: {
        en_US: "Other encumbrances",
        uk_UA: "Інші обтяження",
    },
    noEncumbrances: {
        en_US: "Encumbrances absent",
        uk_UA: "Обтяження відсутні",
    },
};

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

export default function ItemForm(props) {
    const classes = useStyles();

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [iserror, setIsError] = React.useState(props.formdata.items.length);
    const [landconfirm, setLandconfirm] = React.useState(null);
    const [landconfirmed, setLandconfirmed] = React.useState(false);

    React.useEffect(() => {
        if (iserror == 0) {
            props.setDisabledBtn(false);
            props.setFormStep("accounts");
            setTimeout(function () {
                window.scrollTo(0, 0);
            }, 500);
        }
    }, [iserror]);

    const setOneData = (name, value) => {
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: value,
        });
    };

    const handleClassificatorChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "items." + index + ".additionalClassifications." + 0 + ".id";
        const updatePath = name.split(".");

        console.log("DDDDD", list, name);

        props.setFormdata({
            _path: updatePath,
            _value: list[0],
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: "",
        });

        const name1 = "items." + index + ".additionalClassifications." + 0 + ".scheme";
        const updatePath1 = name1.split(".");

        props.setFormdata({
            _path: updatePath1,
            _value: "kvtspz",
        });
    };

    const handleRegionChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "items." + index + ".address.region.uk_UA";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[1],
        });
    };

    const handleAddressIDChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "items." + index + ".address.addressID.id";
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

    const handleAddACItem = () => {
        const sorsitem = props.initialState.items[0].additionalClassifications[1];
        const name = "items.0.additionalClassifications";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.items[0].additionalClassifications.concat(sorsitem),
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: props.formdataerrs.items[0].additionalClassifications.concat(sorsitem),
        });
    };

    const handleDeleteACItem = (index) => {
        var sorsitem = JSON.parse(JSON.stringify(props.formdata.items[0].additionalClassifications));
        sorsitem.splice(index, 1);
        const name = "items.0.additionalClassifications";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: sorsitem,
        });
    };

    const handleAddItem = () => {
        const sorsitem = props.initialState.items[0];
        const name = "items";
        const updatePath = name.split(".");

        const [key] = updatePath;

        props.setFormdata({
            [key]: props.formdata.items.concat(sorsitem),
        });

        props.setFormdataerrs({
            [key]: props.formdataerrs.items.concat(sorsitem),
        });
    };

    const handleDeleteItem = (index) => {
        var sorsitem = JSON.parse(JSON.stringify(props.formdata.items));
        sorsitem.splice(index, 1);
        const name = "items";
        const updatePath = name.split(".");

        const [key] = updatePath;

        props.setFormdata({
            [key]: sorsitem,
        });
    };

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        Object.keys(props.formdata.items).map((index) => {
            var requiredList = [
                "items." + index + ".address.addressID.id",
                "items." + index + ".description.uk_UA",
                "items." + index + ".address.locality.uk_UA",
                "items." + index + ".address.region.uk_UA",
                "items." + index + ".additionalClassifications.0.id",
                "items." + index + ".additionalClassifications.1.id",
                "items." + index + ".itemProps.landArea",
                "items." + index + ".itemProps.cadastralNumber",
            ];

            for (var prop in requiredList) {
                var e = requiredList[prop];
                var v = e.split(".").reduce((o, i) => o[i], props.formdata);
                if (v == "" || v == undefined) {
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

            var re = /^[0-9]{10}:[0-9]{2}:[0-9]{3}:[0-9]{4}$/;

            if (!re.test(props.formdata.items[index].itemProps.cadastralNumber)) {
                const name = "items." + index + ".itemProps.cadastralNumber";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "Значення має відповідати формату 0000000000:00:000:0000.",
                });
                haserr = true;
            }
        });

        if (haserr) {
            return false;
        }

        if (!landconfirmed) {
            var badIndex = null;

            Object.keys(props.formdata.items).map((index) => {
                var landValue = Number(
                    props.formdata.items[index].itemProps
                        ? props.formdata.items[index].itemProps.landArea
                        : 0
                );

                if (landValue >= 1000 && badIndex === null) {
                    badIndex = index;
                }
            });

            if (badIndex !== null) {
                setLandconfirm(badIndex);
                return false;
            }
        }

        finishStep();
    };

    const finishStep = () => {
        /*Object.keys(props.formdata.items).map((index) => {
            setIsError(iserror - 1);
        });*/

        props.setDisabledBtn(false);
        props.setFormStep("accounts");
        setTimeout(function () {
            window.scrollTo(0, 0);
        }, 500);
    };

    const handleLandConfirm = () => {
        setLandconfirmed(true);
        setLandconfirm(null);
        finishStep();
    };

    const handleLandFix = () => {
        var fixIndex = landconfirm;
        setLandconfirm(null);
        setTimeout(function () {
            var field = document.getElementById("items." + fixIndex + ".itemProps.landArea");
            if (field) {
                field.focus();
                field.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        }, 100);
    };

    return (
        <div className={classes.root}>
            {Object.keys(props.formdata.items).map((index) => {
                return (
                    <div key={index}>
                        {/*
                        <Grid container spacing={4} justify="flex-start" alignItems="center">
                            <Grid item>
                                <Typography variant="body1">Обʼєкт продажу №{Number(index) + 1}</Typography>
                            </Grid>
                            <Grid item>
                                <BtnSquare
                                    size="small"
                                    type="submit"
                                    variant="outlined"
                                    color="primary"
                                    style={{ marginRight: "0.5em" }}
                                    onClick={handleAddItem}
                                    disabled={props.disabled}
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
                        */}
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".itemProps.cadastralNumber"}
                            name={"items." + index + ".itemProps.cadastralNumber"}
                            value={props.formdata.items[index].itemProps ? props.formdata.items[index].itemProps.cadastralNumber : ""}
                            onChange={props.handleChange}
                            onBlur={() => {
                                fetch("/api/cdb3/land/cadnum/" + props.formdata.items[index].itemProps.cadastralNumber, {
                                    method: "GET",
                                    //body: JSON.stringify(formdata),
                                    /*headers: {
                                        "Content-Type": "application/json",
                                        Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                                    },*/
                                    credentials: "same-origin",
                                }).then(
                                    function (response) {
                                        if (response.status === 200) {
                                            response.json().then(function (res) {
                                                if (res.errors != null) {
                                                    console.log(res.errors);
                                                } else {
                                                    console.log(res.data);

                                                    setOneData("items." + index + ".location.latitude", String(res.data.lat));
                                                    setOneData("items." + index + ".location.longitude", String(res.data.lon));
                                                    setOneData("items." + index + ".itemProps.landArea", Number(res.data.area));
                                                    setOneData("items." + index + ".address.region.uk_UA", res.data.region);
                                                    setOneData("items." + index + ".address.locality.uk_UA", res.data.district);
                                                    setOneData("items." + index + ".address.streetAddress.uk_UA", res.data.street);

                                                    if (res.data.right.indexOf("Державна") != -1) {
                                                        setOneData("items." + index + ".itemProps.ownershipType", "state");
                                                    } else if (res.data.right.indexOf("Приватна") != -1) {
                                                        setOneData("items." + index + ".itemProps.ownershipType", "private");
                                                    } else if (res.data.right.indexOf("Комунальна") != -1) {
                                                        setOneData("items." + index + ".itemProps.ownershipType", "municipal");
                                                    } else if (res.data.right.indexOf("Сумісна") != -1) {
                                                        setOneData("items." + index + ".itemProps.ownershipType", "compatible");
                                                    }

                                                    setOneData(
                                                        "items." + index + ".additionalClassifications.0.id",
                                                        res.data.purpose.substr(0, 5)
                                                    );

                                                    //purpose: "02.01 Для будівництва і обслуговування житлового будинку, господарських будівель і споруд (присадибна ділянка)"
                                                    //right: "Приватна власність"
                                                }
                                            });
                                        } else {
                                            console.log("ERROR: " + response.status + " - " + response.statusText);
                                        }
                                    },
                                    function (error) {
                                        console.log(error.message); //=> String
                                    }
                                );
                            }}
                            label="Кадастровий номер"
                            error={props.formdataerrs.items[index].itemProps.cadastralNumber == "" ? false : true}
                            helperText={props.formdataerrs.items[index].itemProps.cadastralNumber}
                            disabled={props.disabled}
                        />
                        <TreeSelect
                            onChange={handleClassificatorChange}
                            //url="/api/cdb3/getdictionaries/kvtspz"
                            url="/api/cdb3/getdict/kvtspz"
                            label="Класифікатор"
                            value={
                                props.formdata.items[index].additionalClassifications &&
                                props.formdata.items[index].additionalClassifications[0]
                                    ? props.formdata.items[index].additionalClassifications[0].id
                                    : ""
                            }
                            index={index}
                            //filters={[/^04/]}
                            error={props.formdataerrs.items[index].additionalClassifications[0].id == "" ? false : true}
                            helperText={props.formdataerrs.items[index].additionalClassifications[0].id}
                            disabled={props.disabled}
                        />
                        {Object.keys(props.formdata.items[index].additionalClassifications).map((j) => {
                            if (j != 0) {
                                return (
                                    <Grid container spacing={4} justify="flex-start" alignItems="center">
                                        <Grid sm={11} item>
                                            <TreeSelect
                                                onChange={(v) => {
                                                    var list = [];
                                                    if (v != "") {
                                                        list = v.split(" - ");
                                                    }

                                                    const name = "items." + index + ".additionalClassifications." + j + ".id";
                                                    const updatePath = name.split(".");

                                                    props.setFormdata({
                                                        _path: updatePath,
                                                        _value: list[0],
                                                    });

                                                    props.setFormdataerrs({
                                                        _path: updatePath,
                                                        _value: "",
                                                    });
                                                }}
                                                url="/api/cdb3/getdict/CVZU"
                                                label="Додатковий класифікатор"
                                                value={
                                                    props.formdata.items[index].additionalClassifications &&
                                                    props.formdata.items[index].additionalClassifications[j]
                                                        ? props.formdata.items[index].additionalClassifications[j].id
                                                        : ""
                                                }
                                                index={index}
                                                //filters={[/^04/]}
                                                error={
                                                    props.formdataerrs.items[index].additionalClassifications[j] != undefined &&
                                                    props.formdataerrs.items[index].additionalClassifications[j].id != ""
                                                        ? true
                                                        : false
                                                }
                                                helperText={
                                                    props.formdataerrs.items[index].additionalClassifications[j]
                                                        ? props.formdataerrs.items[index].additionalClassifications[j].id
                                                        : ""
                                                }
                                                disabled={props.disabled}
                                            />
                                        </Grid>
                                        <Grid sm={1} item>
                                            <BtnSquare
                                                size="small"
                                                variant="outlined"
                                                color="secondary"
                                                disabled={j == 1}
                                                //style={{ marginRight: "0.5em" }}
                                                onClick={handleDeleteACItem.bind(this, index)}
                                            >
                                                <CloseIcon />
                                            </BtnSquare>
                                        </Grid>
                                    </Grid>
                                );
                            }
                        })}
                        <Btn size="small" onClick={handleAddACItem} variant="outlined" color="primary" fullWidth>
                            <AddIcon />
                        </Btn>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".description.uk_UA"}
                            name={"items." + index + ".description.uk_UA"}
                            required
                            value={props.formdata.items[index].description.uk_UA}
                            onChange={props.handleChange}
                            multiline
                            variant="outlined"
                            rows={3}
                            rowsMax={6}
                            label="Опис об'єкта"
                            error={props.formdataerrs.items[index].description.uk_UA == "" ? false : true}
                            helperText={props.formdataerrs.items[index].description.uk_UA}
                            disabled={props.disabled}
                        />
                        <Typography component="p">Місце розташування</Typography>
                        <div style={{ paddingLeft: "1em" }}>
                            {props.disabled ? (
                                ""
                            ) : (
                                <MapSelect
                                    setFormdata={props.setFormdata}
                                    setFormdataerrs={props.setFormdataerrs}
                                    name={"items." + index}
                                    lat={props.formdata.items[index].location ? props.formdata.items[index].location.latitude : ""}
                                    lng={props.formdata.items[index].location ? props.formdata.items[index].location.longitude : ""}
                                />
                            )}
                            <Typography component="p">Місцезнаходження</Typography>
                            <div style={{ paddingLeft: "1em" }}>
                                <TreeSelect
                                    onChange={handleAddressIDChange}
                                    url="/api/cdb3/getdict/koatuu"
                                    label="Код об’єктів адміністративно-територіального устрою України"
                                    value={
                                        props.formdata.items[index].address.addressID
                                            ? props.formdata.items[index].address.addressID.id
                                            : ""
                                    }
                                    index={index}
                                    error={props.formdataerrs.items[index].address.addressID.id == "" ? false : true}
                                    helperText={props.formdataerrs.items[index].address.addressID.id}
                                    disabled={props.disabled}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".address.streetAddress.uk_UA"}
                                    name={"items." + index + ".address.streetAddress.uk_UA"}
                                    value={
                                        props.formdata.items[index].address
                                            ? props.formdata.items[index].address.streetAddress
                                                ? props.formdata.items[index].address.streetAddress.uk_UA
                                                : ""
                                            : ""
                                    }
                                    onChange={props.handleChange}
                                    label="Адреса"
                                    error={props.formdataerrs.items[index].address.streetAddress.uk_UA == "" ? false : true}
                                    helperText={props.formdataerrs.items[index].address.streetAddress.uk_UA}
                                    disabled={props.disabled}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".address.locality.uk_UA"}
                                    name={"items." + index + ".address.locality.uk_UA"}
                                    value={
                                        props.formdata.items[index].address && props.formdata.items[index].address.locality
                                            ? props.formdata.items[index].address.locality.uk_UA
                                            : ""
                                    }
                                    onChange={props.handleChange}
                                    label="Населений пункт"
                                    error={props.formdataerrs.items[index].address.locality.uk_UA == "" ? false : true}
                                    helperText={props.formdataerrs.items[index].address.locality.uk_UA}
                                    disabled={props.disabled}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".address.region.uk_UA"}
                                    name={"items." + index + ".address.region.uk_UA"}
                                    value={props.formdata.items[index].address ? props.formdata.items[index].address.region.uk_UA : ""}
                                    onChange={props.handleChange}
                                    label="Область"
                                    error={props.formdataerrs.items[index].address.region.uk_UA == "" ? false : true}
                                    helperText={props.formdataerrs.items[index].address.region.uk_UA}
                                    select
                                    disabled={props.disabled}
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
                                    id={"items." + index + ".address.postalCode"}
                                    name={"items." + index + ".address.postalCode"}
                                    value={props.formdata.items[index].address ? props.formdata.items[index].address.postalCode : ""}
                                    onChange={props.handleChange}
                                    label="Поштовий індекс"
                                    error={props.formdataerrs.items[index].address.postalCode == "" ? false : true}
                                    helperText={props.formdataerrs.items[index].address.postalCode}
                                    disabled={props.disabled}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".address.countryName.uk_UA"}
                                    name={"items." + index + ".address.countryName.uk_UA"}
                                    required
                                    disabled
                                    value={props.formdata.items[index].address ? props.formdata.items[index].address.countryName.uk_UA : ""}
                                    onChange={props.handleChange}
                                    label="Країна"
                                />
                            </div>
                            <Typography component="p">Координати</Typography>
                            <div style={{ paddingLeft: "1em" }}>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".location.latitude"}
                                    name={"items." + index + ".location.latitude"}
                                    value={props.formdata.items[index].location.latitude}
                                    onChange={props.handleChange}
                                    label="Широта"
                                    error={props.formdataerrs.items[index].location.latitude == "" ? false : true}
                                    helperText={props.formdataerrs.items[index].location.latitude}
                                    disabled
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".location.longitude"}
                                    name={"items." + index + ".location.longitude"}
                                    value={props.formdata.items[index].location.longitude}
                                    onChange={props.handleChange}
                                    label="Довгота"
                                    error={props.formdataerrs.items[index].location.longitude == "" ? false : true}
                                    helperText={props.formdataerrs.items[index].location.longitude}
                                    disabled
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".location.elevation"}
                                    name={"items." + index + ".location.elevation"}
                                    value={props.formdata.items[index].location.elevation}
                                    onChange={props.handleChange}
                                    label="Висота"
                                    error={props.formdataerrs.items[index].location.elevation == "" ? false : true}
                                    helperText={props.formdataerrs.items[index].location.elevation}
                                />
                            </div>
                        </div>
                        <hr />
                        <Typography component="p">Характеристики земельної ділянки</Typography>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".itemProps.landArea"}
                            name={"items." + index + ".itemProps.landArea"}
                            value={props.formdata.items[index].itemProps ? props.formdata.items[index].itemProps.landArea : ""}
                            onChange={props.handleChange}
                            label="Площа ділянки, га"
                            error={
                                props.formdataerrs.items[index].itemProps.landArea == "" ||
                                props.formdataerrs.items[index].itemProps.landArea == 0
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs.items[index].itemProps.landArea != 0
                                    ? props.formdataerrs.items[index].itemProps.landArea
                                    : ""
                            }
                            type="number"
                            disabled={props.disabled}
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
                            onWheel={(e) => e.target.blur()}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".itemProps.ownershipType"}
                            name={"items." + index + ".itemProps.ownershipType"}
                            value={props.formdata.items[index].itemProps ? props.formdata.items[index].itemProps.ownershipType : ""}
                            onChange={props.handleChange}
                            label="Тип власності"
                            //error={props.formdataerrs.items[index].itemProps.ownershipType == "" ? false : true}
                            //helperText={props.formdataerrs.items[index].itemProps.ownershipType}
                            select
                            disabled={props.disabled}
                        >
                            {Object.keys(ownershipTypeList).map((i) => {
                                return (
                                    <MenuItem key={"ownershipTypeList" + i} value={i}>
                                        {ownershipTypeList[i].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".itemProps.encumbrances"}
                            name={"items." + index + ".itemProps.encumbrances"}
                            value={props.formdata.items[index].itemProps ? props.formdata.items[index].itemProps.encumbrances : ""}
                            onChange={props.handleChange}
                            label="Наявність обтяжень"
                            //error={props.formdataerrs.items[index].itemProps.jointOwnership == "" ? false : true}
                            //helperText={props.formdataerrs.items[index].itemProps.jointOwnership}
                            disabled={props.disabled}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".itemProps.jointOwnership"}
                            name={"items." + index + ".itemProps.jointOwnership"}
                            value={props.formdata.items[index].itemProps ? props.formdata.items[index].itemProps.jointOwnership : ""}
                            onChange={props.handleChange}
                            onClick={() => {
                                const name = "items." + index + ".itemProps.hasEmphyteusisLease";
                                const updatePath = name.split(".");
                                props.setFormdata({
                                    _path: updatePath,
                                    _value: false,
                                });
                            }}
                            label="Наявність співвласників"
                            //error={props.formdataerrs.items[index].itemProps.jointOwnership == "" ? false : true}
                            //helperText={props.formdataerrs.items[index].itemProps.jointOwnership}
                            disabled={props.disabled}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".itemProps.utilitiesAvailability"}
                            name={"items." + index + ".itemProps.utilitiesAvailability"}
                            value={props.formdata.items[index].itemProps ? props.formdata.items[index].itemProps.utilitiesAvailability : ""}
                            onChange={props.handleChange}
                            label="Наявність інженерних мереж"
                            //error={props.formdataerrs.items[index].itemProps.utilitiesAvailability == "" ? false : true}
                            //helperText={props.formdataerrs.items[index].itemProps.utilitiesAvailability}
                            disabled={props.disabled}
                        />
                        <FormControlLabel
                            value={props.formdata.items[index].itemProps && props.formdata.items[index].itemProps.hasEmphyteusisLease ? props.formdata.items[index].itemProps.hasEmphyteusisLease : ""}
                            control={
                                <Checkbox
                                    disabled={(props.formdata.items[index].itemProps.ownershipType != "private" && props.formdata.items[index].itemProps.ownershipType != "compatible")}
                                    id={"items." + index + ".itemProps.hasEmphyteusisLease"}
                                    name={"items." + index + ".itemProps.hasEmphyteusisLease"}
                                    value={props.formdata.items[index].itemProps && props.formdata.items[index].itemProps.hasEmphyteusisLease ? props.formdata.items[index].itemProps.hasEmphyteusisLease : ""}
                                    checked={props.formdata.items[index].itemProps && props.formdata.items[index].itemProps.hasEmphyteusisLease ? true : false}
                                    onChange={() => {
                                        const name = "items." + index + ".itemProps.hasEmphyteusisLease";
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata.items[index].itemProps.hasEmphyteusisLease,
                                        });
                                    }}
                                    color="primary"
                                />
                            }
                            label="Право користування чужою земельною ділянкою"
                            labelPlacement="end"
                        />
                    </div>
                );
            })}
            <div className={classes.bottombtn}>
                <Grid container spacing={4} justify="flex-start" alignItems="center">
                    <Grid xs={6} item>
                        <Btn
                            onClick={() => {
                                props.setFormStep("main");
                                setTimeout(function () {
                                    window.scrollTo(0, 0);
                                }, 500);
                            }}
                            variant="outlined"
                            color="default"
                        >
                            Назад
                        </Btn>
                    </Grid>
                    <Grid xs={6} item style={{ textAlign: "right" }}>
                        <Btn onClick={handleNext} variant="outlined" color="default">
                            Далі
                        </Btn>
                    </Grid>
                </Grid>
            </div>
            <LandAreaConfirmDialog open={landconfirm !== null} onConfirm={handleLandConfirm} onFix={handleLandFix} />
        </div>
    );
}
