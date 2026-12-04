import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import ItemFormAuctionRestriction from "./ItemFormAuctionRestriction.js";
import Typography from "@material-ui/core/Typography";
import InputAdornment from "@material-ui/core/InputAdornment";

import BtnSquare from "../../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import MenuItem from "@material-ui/core/MenuItem";

import ItemFormDatePicker from "./ItemFormDatePicker.js";

import TreeSelect from "../../components/TreeSelect.js";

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

const ObjectNameList = {
    "Станції РФ «Львівська залізниця» АТ «Укрзалізниця»": "Станції РФ «Львівська залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Одеська залізниця» АТ «Укрзалізниця»": "Станції РФ«Одеська залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Придніпровська залізниця» АТ «Укрзалізниця»": "Станції РФ«Придніпровська залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Південно-Західна залізниця» АТ «Укрзалізниця»": "Станції РФ«Південно-Західна залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Південна залізниця» АТ «Укрзалізниця»": "Станції РФ«Південна залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Донецька залізниця» АТ «Укрзалізниця»": "Станції РФ«Донецька залізниця» АТ «Укрзалізниця»",
    "УЗ та треті країни": "УЗ та треті країни",
    УЗ: "УЗ",
};

const regionsList = [
    "Автономна Республіка Крим",
    "Вінницька",
    "Волинська",
    "Дніпропетровська",
    "Донецька",
    "Житомирська",
    "Закарпатська",
    "Запорізька",
    "Івано-Франківська",
    "Київська",
    "Кіровоградська",
    "Луганська",
    "Львівська",
    "Миколаївська",
    "Одеська",
    "Полтавська",
    "Рівненська",
    "Сумська",
    "Тернопільська",
    "Харківська",
    "Херсонська",
    "Хмельницька",
    "Черкаська",
    "Чернівецька",
    "Чернігівська",
];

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

const unitCodeList = { H87: "H87 - штуки" };

const classificationList = { "34621100-7": "34621100-7 - Вантажні залізничні вагони" };
const additionalClassificationsList = { "MA08-5": "MA08-5 - Для залізничного транспорту" };

const wagonSpeciesList = [
    { key: "95", value: "хопери-зерновози - 95" },
    { key: "60", value: "напіввагони - 60" },
    { key: "40", value: "платформи - 40" },
    { key: "70", value: "цистерни - 70" },
    { key: "20", value: "криті - 20" },
    { key: "41", value: "платформа 2х ярусна для перевезення автомобілів - 41" },
    { key: "61", value: "напіввагони глуходонні - 61" },
    { key: "73", value: "цистерни нафтоналивні інвентарного парку - 73" },
    { key: "74", value: "цистерни інвентарного парку - 74" },
    { key: "75", value: "цистерни для в`язких нафтопродуктів - 75" },
    { key: "76", value: "цистерни для хімічних вантажів - 76" },
    { key: "77", value: "цистерни для світлого наливу - 77" },
    { key: "78", value: "цистерни для перевезення харчових вантажів - 78" },
    { key: "79", value: "цистерни для темного наливу - 79" },
    { key: "80", value: "ізотермічні - 80" },
    { key: "82", value: "вагони-термоси - 82" },
    { key: "87", value: "рефрижераторні - 87" },
    { key: "91", value: "криті для легковагових вантажів - 91" },
    { key: "92", value: "мінераловози - 92" },
    { key: "93", value: "цементовози - 93" },
    { key: "94", value: "окатишевози - 94" },
    { key: "95", value: "зерновози - 95" },
    { key: "96", value: "платформи фітінгові - 96" },
    { key: "97", value: "аппатітовози - 97" },
    { key: "99", value: "транспортери - 99" },
    { key: "90", value: "інші - 90" },
];

export default function ItemForm(props) {
    const classes = useStyles();

    const [iserror, setIsError] = React.useState(props.formdata.items.length);

    const [requestLifeTimeDateFrom, setRequestLifeTimeDateFrom] = React.useState(null);
    const [requestLifeTimeDateTill, setRequestLifeTimeDateTill] = React.useState(null);
    const [loadLifeTimeDateFrom, setLoadLifeTimeDateFrom] = React.useState(null);
    const [loadLifeTimeDateTill, setLoadLifeTimeDateTill] = React.useState(null);

    React.useEffect(() => {
        if (iserror == 0) {
            props.setDisabledBtn(false);
            props.setFormStep("docs");
        }
    }, [iserror]);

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
        var method = "POST";
        var url = "/api/cdb3/procedures/validate/item";
        var haserr = false;

        Object.keys(props.formdata.items).map((index) => {
            Object.keys(props.formdata.items[index].auctionRestriction).map((j) => {
                var re = /^-?\d+$/;

                if (
                    props.formdata.items[index].auctionRestriction[j].loadObjectCode != undefined &&
                    props.formdata.items[index].auctionRestriction[j].loadObjectCode != "" &&
                    !re.test(props.formdata.items[index].auctionRestriction[j].loadObjectCode)
                ) {
                    const name = "items." + index + ".auctionRestriction." + j + ".loadObjectCode";
                    const updatePath = name.split(".");

                    props.setFormdataerrs({
                        _path: updatePath,
                        _value: "Значення має містити тільки цифри.",
                    });
                    haserr = true;
                }

                if (
                    props.formdata.items[index].auctionRestriction[j].unloadObjectCode != undefined &&
                    props.formdata.items[index].auctionRestriction[j].unloadObjectCode != "" &&
                    !re.test(props.formdata.items[index].auctionRestriction[j].unloadObjectCode)
                ) {
                    const name = "items." + index + ".auctionRestriction." + j + ".unloadObjectCode";
                    const updatePath = name.split(".");

                    props.setFormdataerrs({
                        _path: updatePath,
                        _value: "Значення має містити тільки цифри.",
                    });
                    haserr = true;
                }
            });
        });

        if (haserr) {
            return false;
        }

        Object.keys(props.formdata.items).map((index) => {
            fetch(url, {
                method: method,
                body: JSON.stringify(props.formdata.items[index]),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            }).then(
                function(response) {
                    if (response.status === 200) {
                        response.json().then(function(res) {
                            if (res.errors != null) {
                                console.log(res.errors);
                                for (var one of res.errors) {
                                    if (one.item == "json") {
                                        alert("Помилка JSON: " + one.msg);
                                    } else if (one.item == "api") {
                                        alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                    } else {
                                        const name = "items." + index + "." + one.item;
                                        const updatePath = name.split(".");

                                        if (updatePath.length === 1) {
                                            const [key] = updatePath;

                                            props.setFormdataerrs({
                                                [key]: one.msg,
                                            });
                                        }

                                        if (updatePath.length > 1) {
                                            props.setFormdataerrs({
                                                _path: updatePath,
                                                _value: one.msg,
                                            });
                                        }
                                    }
                                }
                            } else {
                                setIsError(iserror - 1);
                                console.log(res);
                            }
                        });
                    } else {
                        alert("ERROR: " + response.status + " - " + response.statusText);
                    }
                },
                function(error) {
                    alert(error.message); //=> String
                }
            );
        });
    };

    return (
        <div className={classes.root}>
            {Object.keys(props.formdata.items).map((index) => {
                return (
                    <div key={index}>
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
                        <Grid container spacing={4}>
                            <Grid xs={6} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".classification.id"}
                                    name={"items." + index + ".classification.id"}
                                    select
                                    disabled
                                    required
                                    value={props.formdata.items[index].classification.id}
                                    onChange={props.handleChange}
                                    label="Класифікатор"
                                >
                                    {Object.keys(classificationList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={index}>
                                                {classificationList[index]}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".additionalClassifications.0.id"}
                                    name={"items." + index + ".additionalClassifications.0.id"}
                                    required
                                    select
                                    disabled
                                    value={props.formdata.items[index].additionalClassifications[0].id}
                                    onChange={props.handleChange}
                                    label="Додатковий класифікатор"
                                >
                                    {Object.keys(additionalClassificationsList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={index}>
                                                {additionalClassificationsList[index]}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                            </Grid>
                            <Grid xs={6} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".quantity"}
                                    name={"items." + index + ".quantity"}
                                    required
                                    value={props.formdata.items[index].quantity}
                                    onChange={props.handleChange}
                                    label="Кількість вагонів"
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".unit.code"}
                                    name={"items." + index + ".unit.code"}
                                    select
                                    required
                                    disabled
                                    value={props.formdata.items[index].unit.code}
                                    onChange={props.handleChange}
                                    label="Код одиниці виміру"
                                >
                                    {Object.keys(unitCodeList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={index}>
                                                {unitCodeList[index]}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                            </Grid>
                        </Grid>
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
                            error={
                                !props.formdataerrs.items[index] ||
                                    !props.formdataerrs.items[index].description ||
                                    props.formdataerrs.items[index].description.uk_UA == ""
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs.items[index] && props.formdataerrs.items[index].description
                                    ? props.formdataerrs.items[index].description.uk_UA
                                    : ""
                            }
                        />
                        <Grid container spacing={4}>
                            <Grid xs={4} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".address.postalCode"}
                                    name={"items." + index + ".address.postalCode"}
                                    value={props.formdata.items[index].address.postalCode || ""}
                                    onChange={props.handleChange}
                                    label="Поштовий індекс"
                                />
                            </Grid>
                            <Grid xs={4} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".address.region.uk_UA"}
                                    name={"items." + index + ".address.region.uk_UA"}
                                    select
                                    value={
                                        props.formdata.items[index].address.region ? props.formdata.items[index].address.region.uk_UA : ""
                                    }
                                    onChange={props.handleChange}
                                    label="Область"
                                >
                                    {Object.keys(RegionList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={RegionList[index]}>
                                                {RegionList[index]}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                            </Grid>
                            <Grid xs={4} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".address.locality.uk_UA"}
                                    name={"items." + index + ".address.locality.uk_UA"}
                                    value={
                                        props.formdata.items[index].address.locality
                                            ? props.formdata.items[index].address.locality.uk_UA
                                            : ""
                                    }
                                    onChange={props.handleChange}
                                    label="Населений пункт"
                                />
                            </Grid>
                        </Grid>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".address.streetAddress.uk_UA"}
                            name={"items." + index + ".address.streetAddress.uk_UA"}
                            value={
                                props.formdata.items[index].address.streetAddress
                                    ? props.formdata.items[index].address.streetAddress.uk_UA
                                    : ""
                            }
                            onChange={props.handleChange}
                            label="Адреса"
                        />

                        {/*<TreeSelect
                            onChange={handleAddressIDChange}
                            url="/api/cdb3/getdict/koatuu"
                            label="Код об’єктів адміністративно-територіального устрою України"
                            value={props.formdata.items[index].address.addressID ? props.formdata.items[index].address.addressID.id : ""}
                            index={index}
                        />*/}

                        <Grid container spacing={4}>
                            <Grid xs={6} item>
                                <ItemFormDatePicker
                                    id={"items." + index + ".requestLifeTime.dateFrom"}
                                    name={"items." + index + ".requestLifeTime.dateFrom"}
                                    label="Період проставлення електронної заявки від"
                                    setFormdata={props.setFormdata}
                                    required={true}
                                    error={
                                        !props.formdataerrs.items[index] ||
                                            !props.formdataerrs.items[index].requestLifeTime ||
                                            props.formdataerrs.items[index].requestLifeTime.dateFrom == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.items[index] && props.formdataerrs.items[index].requestLifeTime
                                            ? props.formdataerrs.items[index].requestLifeTime.dateFrom
                                            : ""
                                    }
                                    setFormdataerrs={props.setFormdataerrs}
                                    value={props.formdata.items[index].requestLifeTime.dateFrom || ""}
                                />
                            </Grid>
                            <Grid xs={6} item>
                                <ItemFormDatePicker
                                    id={"items." + index + ".requestLifeTime.dateTill"}
                                    name={"items." + index + ".requestLifeTime.dateTill"}
                                    label="Період проставлення електронної заявки до"
                                    setFormdata={props.setFormdata}
                                    required={true}
                                    error={
                                        !props.formdataerrs.items[index] ||
                                            !props.formdataerrs.items[index].requestLifeTime ||
                                            props.formdataerrs.items[index].requestLifeTime.dateTill == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.items[index] && props.formdataerrs.items[index].requestLifeTime
                                            ? props.formdataerrs.items[index].requestLifeTime.dateTill
                                            : ""
                                    }
                                    setFormdataerrs={props.setFormdataerrs}
                                    value={props.formdata.items[index].requestLifeTime.dateTill || ""}
                                />
                            </Grid>
                        </Grid>
                        <Grid container spacing={4}>
                            <Grid xs={6} item>
                                <ItemFormDatePicker
                                    id={"items." + index + ".loadLifeTime.dateFrom"}
                                    name={"items." + index + ".loadLifeTime.dateFrom"}
                                    label="Період подачі вагону від"
                                    setFormdata={props.setFormdata}
                                    required={false}
                                    setFormdataerrs={props.setFormdataerrs}
                                    value={
                                        props.formdata.items[index].loadLifeTime ? props.formdata.items[index].loadLifeTime.dateFrom : ""
                                    }
                                />
                            </Grid>
                            <Grid xs={6} item>
                                <ItemFormDatePicker
                                    id={"items." + index + ".loadLifeTime.dateTill"}
                                    name={"items." + index + ".loadLifeTime.dateTill"}
                                    label="Період подачі вагону до"
                                    setFormdata={props.setFormdata}
                                    required={false}
                                    setFormdataerrs={props.setFormdataerrs}
                                    value={
                                        props.formdata.items[index].loadLifeTime ? props.formdata.items[index].loadLifeTime.dateTill : ""
                                    }
                                />
                            </Grid>
                        </Grid>
                        <Grid container spacing={4}>
                            <Grid xs={4} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".wagonTypes"}
                                    name={"items." + index + ".wagonTypes"}
                                    value={props.formdata.items[index].wagonTypes}
                                    onChange={props.handleChange}
                                    label="Перелік кодів типів вагонів"
                                />
                            </Grid>
                            <Grid xs={4} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".wagonSpecies"}
                                    name={"items." + index + ".wagonSpecies"}
                                    select
                                    required
                                    value={props.formdata.items[index].wagonSpecies}
                                    error={
                                        !props.formdataerrs.items[index] || props.formdataerrs.items[index].wagonSpecies == ""
                                            ? false
                                            : true
                                    }
                                    helperText={props.formdataerrs.items[index] ? props.formdataerrs.items[index].wagonSpecies : ""}
                                    onChange={props.handleChange}
                                    label="Код роду вагонів"
                                >
                                    {Object.keys(wagonSpeciesList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={wagonSpeciesList[index].key}>
                                                {wagonSpeciesList[index].value}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                            </Grid>
                            <Grid xs={4} item>
                                {/*
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    required
                                    select
                                    id={"items." + index + ".loadingRestriction"}
                                    name={"items." + index + ".loadingRestriction"}
                                    value={props.formdata.items[index].loadingRestriction}
                                    onChange={props.handleChange}
                                    error={!props.formdataerrs.items[index] || props.formdataerrs.items[index].loadingRestriction == "" ? false : true}
                                    helperText={props.formdataerrs.items[index] ? props.formdataerrs.items[index].loadingRestriction : ""}
                                    label="Полігон навантаження"
                                >
                                    {Object.keys(ObjectNameList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={index}>
                                                {ObjectNameList[index]}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                                */}
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    required
                                    id={"items." + index + ".loadingRestriction"}
                                    name={"items." + index + ".loadingRestriction"}
                                    value={props.formdata.items[index].loadingRestriction}
                                    onChange={props.handleChange}
                                    error={
                                        !props.formdataerrs.items[index] || props.formdataerrs.items[index].loadingRestriction == ""
                                            ? false
                                            : true
                                    }
                                    helperText={props.formdataerrs.items[index] ? props.formdataerrs.items[index].loadingRestriction : ""}
                                    label="Полігон навантаження"
                                />
                            </Grid>
                        </Grid>
                        <Grid container spacing={4}>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".distancemax"}
                                    name={"items." + index + ".distancemax"}
                                    //required
                                    value={props.formdata.items[index].distancemax}
                                    onChange={props.handleChange}
                                    label="Максимальна відстань перевезення"
                                    type="number"
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">км.</InputAdornment>,
                                    }}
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
                            </Grid>
                        </Grid>
                        <Grid container spacing={4}>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".speed_wag_import"}
                                    name={"items." + index + ".speed_wag_import"}
                                    //required
                                    value={props.formdata.items[index].speed_wag_import}
                                    onChange={props.handleChange}
                                    label="Середня швидкість перевезення вагонного відправлення у внутрішньому та імпортному сполученні"
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">км/год.</InputAdornment>,
                                    }}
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
                                />
                            </Grid>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".speed_train_import"}
                                    name={"items." + index + ".speed_train_import"}
                                    //required
                                    value={props.formdata.items[index].speed_train_import}
                                    onChange={props.handleChange}
                                    label="Середня швидкість перевезення маршрутного\контейнерного поїзда у внутрішньому та імпортному сполученні"
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">км/год.</InputAdornment>,
                                    }}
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
                                />
                            </Grid>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".speed_wag_export"}
                                    name={"items." + index + ".speed_wag_export"}
                                    //required
                                    value={props.formdata.items[index].speed_wag_export}
                                    onChange={props.handleChange}
                                    label="Середня швидкість перевезення вагонного відправлення у експортному сполученні (через сухопутні переходи)"
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">км/год.</InputAdornment>,
                                    }}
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
                                />
                            </Grid>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".speed_train_export"}
                                    name={"items." + index + ".speed_train_export"}
                                    //required
                                    value={props.formdata.items[index].speed_train_export}
                                    onChange={props.handleChange}
                                    label="Середня швидкість перевезення маршрутного\контейнерного поїзда у експортному сполученні (через сухопутні переходи)"
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">км/год.</InputAdornment>,
                                    }}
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
                                />
                            </Grid>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".speed_wag_export_port"}
                                    name={"items." + index + ".speed_wag_export_port"}
                                    //required
                                    value={props.formdata.items[index].speed_wag_export_port}
                                    onChange={props.handleChange}
                                    label="Середня швидкість перевезення вагонного відправлення у експортному сполученні (на припортові станції)"
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">км/год.</InputAdornment>,
                                    }}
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
                                />
                            </Grid>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".speed_train_export_port"}
                                    name={"items." + index + ".speed_train_export_port"}
                                    //required
                                    value={props.formdata.items[index].speed_train_export_port}
                                    onChange={props.handleChange}
                                    label="Середня швидкість перевезення маршрутного\контейнерного поїзда у експортному сполученні (на припортові станції)"
                                    type="number"
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">км/год.</InputAdornment>,
                                    }}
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
                            </Grid>
                        </Grid>
                        <ItemFormAuctionRestriction
                            initialState={props.initialState}
                            formdata={props.formdata}
                            formdataerrs={props.formdataerrs}
                            setFormdata={props.setFormdata}
                            index={index}
                            handleChange={props.handleChange}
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
        </div>
    );
}
