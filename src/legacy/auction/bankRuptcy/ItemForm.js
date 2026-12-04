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

import ItemsJpcPropsForm from "./ItemsJpcPropsForm.js";
import ItemsRePropsForm from "./ItemsRePropsForm.js";
import ItemsVehiclePropsForm from "./ItemsVehiclePropsForm.js";
import ItemsLandPropsForm from "./ItemsLandPropsForm.js";

import TreeSelect from "../../components/TreeSelect.js";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

const classMap = {
    "04": "RealEstateProps",
    "05": "JointPropertyComplexProps",
    "06": "LandProps",
    34: "VehicleProps",
    "07121000-3": "RealEstateProps",
    "07122000-0": "JointPropertyComplexProps",
    "07123000-7": "LandProps",
    "07126000-8": "VehicleProps",
    "07221000-4": "RealEstateProps",
    "07222000-1": "JointPropertyComplexProps",
    "07223000-8": "LandProps",
    "07226000-9": "VehicleProps",
};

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

const RegistrationStateList = {
    properlyRegistered: {
        en_US: "Properly registered",
        uk_UA: "Зареєстровано в Державному реєстрі речових прав на нерухоме майно",
    },
    oldRegistration: {
        en_US: "Old registration",
        uk_UA: "Зареєстровано до 1 січня 2013 р. відповідно до законодавства, що діяло на момент виникнення речового права на майно",
    },
    notRegistered: {
        en_US: "Not registered",
        uk_UA: "Не зареєстровано",
    },
    registrationIsNotRequired: {
        en_US: "Registration is not required",
        uk_UA: "Реєстрація не вимагається",
    },
};

const unitCodeList = {
    "4A": {
        en_US: {
            name: "bobbin",
            symbol: "",
        },
        uk_UA: {
            name: "Бобіна",
            symbol: "",
        },
    },
    BX: {
        en_US: {
            name: "box",
            symbol: "",
        },
        uk_UA: {
            name: "ящик",
            symbol: "ящ.",
        },
    },
    D44: {
        en_US: {
            name: "var",
            symbol: "var",
        },
        uk_UA: {
            name: "Вар",
            symbol: "ВАр",
        },
    },
    D64: {
        en_US: {
            name: "block",
            symbol: "",
        },
        uk_UA: {
            name: "блок",
            symbol: "блок",
        },
    },
    E07: {
        en_US: {
            name: "megawatt hour per hour",
            symbol: "MW·h/h",
        },
        uk_UA: {
            name: "мегават-година в годину",
            symbol: "МВт-год/год",
        },
    },
    E11: {
        en_US: {
            name: "gigacalorie",
            symbol: "",
        },
        uk_UA: {
            name: "Гігакалорія",
            symbol: "Гкал",
        },
    },
    E14: {
        en_US: {
            name: "kilocalorie (international table)",
            symbol: "kcalIT",
        },
        uk_UA: {
            name: "Кілокалорія",
            symbol: "Ккал",
        },
    },
    E48: {
        en_US: {
            name: "service unit",
            symbol: "",
        },
        uk_UA: {
            name: "послуга",
            symbol: "посл.",
        },
    },
    E49: {
        en_US: {
            name: "working day",
            symbol: "",
        },
        uk_UA: {
            name: "Робочі дні",
            symbol: "Роб.дні",
        },
    },
    E50: {
        en_US: {
            name: "accounting unit",
            symbol: "",
        },
        uk_UA: {
            name: "Одиниця",
            symbol: "од.",
        },
    },
    E51: {
        en_US: {
            name: "job",
            symbol: "",
        },
        uk_UA: {
            name: "роботи",
            symbol: "роб.",
        },
    },
    E54: {
        en_US: {
            name: "trip",
            symbol: "",
        },
        uk_UA: {
            name: "рейс",
            symbol: "рейс",
        },
    },
    GRM: {
        en_US: {
            name: "gram",
            symbol: "g",
        },
        uk_UA: {
            name: "Грам",
            symbol: "г",
        },
    },
    H87: {
        en_US: {
            name: "piece",
            symbol: "",
        },
        uk_UA: {
            name: "штуки",
            symbol: "шт.",
        },
    },
    HAR: {
        en_US: {
            name: "hectare",
            symbol: "ha",
        },
        uk_UA: {
            name: "гектар",
            symbol: "га.",
        },
    },
    HUR: {
        en_US: {
            name: "hour",
            symbol: "h",
        },
        uk_UA: {
            name: "Година",
            symbol: "Год.",
        },
    },
    IE: {
        en_US: {
            name: "person",
            symbol: "",
        },
        uk_UA: {
            name: "Людей",
            symbol: "",
        },
    },
    KGM: {
        en_US: {
            name: "kilogram",
            symbol: "kg",
        },
        uk_UA: {
            name: "кілограми",
            symbol: "кг.",
        },
    },
    KMT: {
        en_US: {
            name: "kilometre",
            symbol: "km",
        },
        uk_UA: {
            name: "кілометри",
            symbol: "км",
        },
    },
    KT: {
        en_US: {
            name: "kit",
            symbol: "",
        },
        uk_UA: {
            name: "комплект",
            symbol: "комп.",
        },
    },
    KVR: {
        en_US: {
            name: "kilovar",
            symbol: "kvar",
        },
        uk_UA: {
            name: "Кіловар",
            symbol: "кВар",
        },
    },
    KWH: {
        en_US: {
            name: "kilowatt hour",
            symbol: "kW·h",
        },
        uk_UA: {
            name: "Кіловат-година",
            symbol: "кВт⋅год",
        },
    },
    KWT: {
        en_US: {
            name: "kilowatt",
            symbol: "kW",
        },
        uk_UA: {
            name: "Кіловат",
            symbol: "кВт",
        },
    },
    LM: {
        en_US: {
            name: "linear metre",
            symbol: "",
        },
        uk_UA: {
            name: "Погонний метр",
            symbol: "пог.м.",
        },
    },
    LO: {
        en_US: {
            name: "lot  [unit of procurement]",
            symbol: "",
        },
        uk_UA: {
            name: "лот",
            symbol: "лот",
        },
    },
    LTR: {
        en_US: {
            name: "litre",
            symbol: "l",
        },
        uk_UA: {
            name: "літр",
            symbol: "л.",
        },
    },
    MON: {
        en_US: {
            name: "month",
            symbol: "mo",
        },
        uk_UA: {
            name: "місяць",
            symbol: "місяць",
        },
    },
    MTK: {
        en_US: {
            name: "square metre",
            symbol: "m²",
        },
        uk_UA: {
            name: "метри квадратні",
            symbol: "м.кв.",
        },
    },
    MTQ: {
        en_US: {
            name: "cubic metre",
            symbol: "m³",
        },
        uk_UA: {
            name: "метри кубічні",
            symbol: "м.куб.",
        },
    },
    MTR: {
        en_US: {
            name: "metre",
            symbol: "m",
        },
        uk_UA: {
            name: "метри",
            symbol: "м",
        },
    },
    NMP: {
        en_US: {
            name: "number of packs",
            symbol: "",
        },
        uk_UA: {
            name: "пачок",
            symbol: "пач.",
        },
    },
    P1: {
        en_US: {
            name: "percent",
            symbol: "%",
        },
        uk_UA: {
            name: "відсоток",
            symbol: "%",
        },
    },
    PK: {
        en_US: {
            name: "pack",
            symbol: "",
        },
        uk_UA: {
            name: "упаковка",
            symbol: "упак.",
        },
    },
    PR: {
        en_US: {
            name: "pair",
            symbol: "",
        },
        uk_UA: {
            name: "пара",
            symbol: "пар.",
        },
    },
    R9: {
        en_US: {
            name: "thousand cubic metre",
            symbol: "",
        },
        uk_UA: {
            name: "тисяча кубічних метрів",
            symbol: "т.м.куб",
        },
    },
    RH: {
        en_US: {
            name: "running or operating hour",
            symbol: "",
        },
        uk_UA: {
            name: "Людино-година",
            symbol: "",
        },
    },
    RM: {
        en_US: {
            name: "ream",
            symbol: "",
        },
        uk_UA: {
            name: "пачка",
            symbol: "пач.",
        },
    },
    RO: {
        en_US: {
            name: "roll",
            symbol: "",
        },
        uk_UA: {
            name: "Рулон",
            symbol: "",
        },
    },
    SET: {
        en_US: {
            name: "set",
            symbol: "",
        },
        uk_UA: {
            name: "набір",
            symbol: "наб.",
        },
    },
    T3: {
        en_US: {
            name: "thousand piece",
            symbol: "",
        },
        uk_UA: {
            name: "Тисяч штук",
            symbol: "Тис. шт.",
        },
    },
    TNE: {
        en_US: {
            name: "tonne (metric ton)",
            symbol: "t",
        },
        uk_UA: {
            name: "тони",
            symbol: "т.",
        },
    },
    VI: {
        en_US: {
            name: "vial",
            symbol: "",
        },
        uk_UA: {
            name: "Флакон",
            symbol: "флак.",
        },
    },
};

export default function ItemForm(props) {
    const classes = useStyles();

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [iserror, setIsError] = React.useState(props.formdata.items.length);

    React.useEffect(() => {
        if (iserror == 0) {
            props.setDisabledBtn(false);
            props.setFormStep("accounts");
            setTimeout(function() {
                window.scrollTo(0, 0);
            }, 500);
        }
    }, [iserror]);

    const handleDeleteACItem = (i, index) => {
        var sorsitem = JSON.parse(JSON.stringify(props.formdata.items[i].additionalClassifications));
        sorsitem.splice(index, 1);
        const name = "items." + i + ".additionalClassifications";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: sorsitem,
        });
    };

    const handleAddACItem = (i, cl) => {
        const sorsitem = {
            scheme: cl,
            id: "",
        };
        const name = "items." + i + ".additionalClassifications";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.items[i].additionalClassifications.concat(sorsitem),
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: props.formdataerrs.items[i].additionalClassifications.concat(sorsitem),
        });
    };

    const handleClassificatorChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "items." + index + ".classification.id";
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
        var haserr = false;

        Object.keys(props.formdata.items).map((index) => {
            var requiredList = [
                "items." + index + ".description.uk_UA",
                "items." + index + ".address.region.uk_UA",
                "items." + index + ".classification.id",
                "items." + index + ".unit.code",
                "items." + index + ".address.addressID.id",
                "items." + index + ".registrationDetails.registrationStatus",
                //"items." + index + ".additionalClassifications.0.id",
                //"items." + index + ".additionalClassifications.1.id",
                //"items." + index + ".address.addressID.id",
                //"items." + index + ".address.locality.uk_UA",
                //"items." + index + ".itemProps.landArea",
                //"items." + index + ".itemProps.cadastralNumber",
            ];

            /*if (getItemType(props.formdata.items[index].classification.id) == "RealEstateProps") {
                requiredList.push("items." + index + ".itemProps.totalObjectArea");
            }*/

            if (getItemType(props.formdata.items[index].classification.id) == "VehicleProps") {
                requiredList.push("items." + index + ".itemProps.brand");
                requiredList.push("items." + index + ".itemProps.model");
                requiredList.push("items." + index + ".itemProps.productionYear");
                requiredList.push("items." + index + ".itemProps.engineCapacity");
                requiredList.push("items." + index + ".itemProps.fuelType");
                requiredList.push("items." + index + ".itemProps.color");
                requiredList.push("items." + index + ".itemProps.kilometrage");
                requiredList.push("items." + index + ".itemProps.condition");
                requiredList.push("items." + index + ".itemProps.damagePresence");
            }

            if (getItemType(props.formdata.items[index].classification.id) == "LandProps") {
                requiredList.push("items." + index + ".itemProps.landArea");
                requiredList.push("items." + index + ".itemProps.cadastralNumber");
                requiredList.push("items." + index + ".itemProps.utilitiesAvailability");
                requiredList.push("items." + index + ".itemProps.specialLandPurpose");
            }

            if (getItemType(props.formdata.items[index].classification.id) == "JointPropertyComplexProps") {
                requiredList.push("items." + index + ".itemProps.quantityAndNomenclature");
                requiredList.push("items." + index + ".itemProps.workplacesQuantity");
                requiredList.push("items." + index + ".itemProps.buildingsInformation");
                requiredList.push("items." + index + ".itemProps.landPlotInformation");
                requiredList.push("items." + index + ".itemProps.mainObligations");
                requiredList.push("items." + index + ".itemProps.landProps.landArea");
            }

            /*console.log("REQUIREDLIST");
            console.log(getItemType(props.formdata.items[index].classification.id));
            console.log(requiredList);*/

            for (var prop in requiredList) {
                var e = requiredList[prop];
                var v = e.split(".").reduce((o, i) => (o ? o[i] : null), props.formdata);
                console.log(e, v, v == undefined || v === "");
                if (v == undefined || v === "") {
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

            if (getItemType(props.formdata.items[index].classification.id) == "LandProps") {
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
            }
        });

        if (haserr) {
            return false;
        }

        props.setFormStep("debtorInformation");
        setTimeout(function() {
            window.scrollTo(0, 0);
        }, 500);

        /*Object.keys(props.formdata.items).map((index) => {
            setIsError(iserror - 1);
        });*/
    };

    const getItemType = (c) => {
        var res = "";
        //var c = props.formdata.items[index].classification.id;
        var c2 = c.substr(0, 2);

        if (classMap[c] != undefined) {
            res = classMap[c];
        } else if (classMap[c2] != undefined) {
            res = classMap[c2];
        }

        console.log([res, props.formdata]);

        return res;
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
                                    disabled={props.disabled}
                                >
                                    <AddIcon />
                                </BtnSquare>
                                {index > 0 || props.formdata.items.length > 1 ? (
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
                            <Grid xs={12} item>
                                {props.formdata.isPerishable ? (
                                    <TreeSelect
                                        onChange={handleClassificatorChange}
                                        url="/api/cdb3/getdict/CAV"
                                        label="Класифікатор"
                                        value={props.formdata.items[index].classification.id}
                                        index={index}
                                        filters={[/^03/, /^15/]}
                                        error={props.formdataerrs.items[index].classification.id == "" ? false : true}
                                        helperText={props.formdataerrs.items[index].classification.id}
                                        disabled={props.disabled}
                                    />
                                ) : (
                                    <TreeSelect
                                        onChange={handleClassificatorChange}
                                        url="/api/cdb3/getdict/CAV"
                                        label="Класифікатор"
                                        value={props.formdata.items[index].classification.id}
                                        index={index}
                                        //filters={[/^05/]}
                                        error={props.formdataerrs.items[index].classification.id == "" ? false : true}
                                        helperText={props.formdataerrs.items[index].classification.id}
                                        disabled={props.disabled}
                                    />
                                )}
                            </Grid>
                            {(getItemType(props.formdata.items[index].classification.id) == "LandProps" ||
                                getItemType(props.formdata.items[index].classification.id) == "JointPropertyComplexProps") && (
                                    <Grid xs={12} item>
                                        {props.formdata.items[index].additionalClassifications != undefined &&
                                            Object.keys(props.formdata.items[index].additionalClassifications).map((j) => {
                                                if (props.formdata.items[index].additionalClassifications[j].scheme != "CPVS") {
                                                    return (
                                                        <Grid container spacing={4} justify="flex-start" alignItems="center">
                                                            <Grid sm={11} item>
                                                                <TreeSelect
                                                                    onChange={(v) => {
                                                                        var list = [];
                                                                        if (v != "") {
                                                                            list = v.split(" - ");
                                                                        }

                                                                        const name =
                                                                            "items." + index + ".additionalClassifications." + j + ".id";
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
                                                                    url={
                                                                        "/api/cdb3/getdict/" +
                                                                        props.formdata.items[index].additionalClassifications[j].scheme
                                                                    }
                                                                    label={
                                                                        "Додатковий класифікатор " +
                                                                        props.formdata.items[index].additionalClassifications[j].scheme
                                                                    }
                                                                    value={
                                                                        props.formdata.items[index].additionalClassifications &&
                                                                            props.formdata.items[index].additionalClassifications[j]
                                                                            ? props.formdata.items[index].additionalClassifications[j].id
                                                                            : ""
                                                                    }
                                                                    index={index}
                                                                    //filters={[/^04/]}
                                                                    error={
                                                                        props.formdataerrs.items[index].additionalClassifications[j] !=
                                                                            undefined &&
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
                                                                    //disabled={j == 1}
                                                                    //style={{ marginRight: "0.5em" }}
                                                                    onClick={handleDeleteACItem.bind(this, index, j)}
                                                                >
                                                                    <CloseIcon />
                                                                </BtnSquare>
                                                            </Grid>
                                                        </Grid>
                                                    );
                                                }
                                            })}
                                        <Grid container spacing={4} justify="flex-start" alignItems="center">
                                            <Grid item>
                                                <Btn
                                                    size="small"
                                                    onClick={handleAddACItem.bind(this, index, "CVZU")}
                                                    variant="outlined"
                                                    color="primary"
                                                    fullWidth
                                                >
                                                    <AddIcon /> {"CVZU"}
                                                </Btn>
                                            </Grid>
                                            <Grid item>
                                                <Btn
                                                    size="small"
                                                    onClick={handleAddACItem.bind(this, index, "kvtspz")}
                                                    variant="outlined"
                                                    color="primary"
                                                    fullWidth
                                                >
                                                    <AddIcon /> {"kvtspz"}
                                                </Btn>
                                            </Grid>
                                        </Grid>
                                    </Grid>
                                )}
                            {/*(getItemType(props.formdata.items[index].classification.id) == "LandProps" && (
                                <Grid xs={12} item>
                                    <TreeSelect
                                        onChange={(v) => {
                                            var list = [];
                                            if (v != "") {
                                                list = v.split(" - ");
                                            }

                                            const name = "items." + index + ".additionalClassifications." + 1 + ".id";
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
                                        url="/api/cdb3/getdict/kvtspz"
                                        label="Додатковий класифікатор kvtspz"
                                        value={props.formdata.items[index].additionalClassifications[1].id}
                                        index={index}
                                        //filters={[/^05/]}
                                        error={props.formdataerrs.items[index].additionalClassifications[1].id == "" ? false : true}
                                        helperText={props.formdataerrs.items[index].additionalClassifications[1].id}
                                        disabled={props.disabled}
                                    />
                                </Grid>
                            ))*/}
                            <Grid xs={6} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".quantity"}
                                    name={"items." + index + ".quantity"}
                                    required
                                    value={props.formdata.items[index].quantity}
                                    onChange={props.handleChange}
                                    label="Кількість"
                                    type="number"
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
                                    id={"items." + index + ".unit.code"}
                                    name={"items." + index + ".unit.code"}
                                    select
                                    required
                                    value={props.formdata.items[index].unit.code}
                                    onChange={props.handleChange}
                                    label="Код одиниці виміру"
                                    error={props.formdataerrs.items[index].unit.code == "" ? false : true}
                                    helperText={props.formdataerrs.items[index].unit.code}
                                    disabled={props.formdata.items[index].itemType == "realEstate"}
                                >
                                    {Object.keys(unitCodeList).map((i) => {
                                        return (
                                            <MenuItem key={i} value={i}>
                                                {unitCodeList[i].uk_UA.name}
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
                            error={props.formdataerrs.items[index].description.uk_UA == "" ? false : true}
                            helperText={props.formdataerrs.items[index].description.uk_UA}
                            disabled={props.disabled}
                        />
                        <Typography component="p">Розташування</Typography>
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
                        <div style={{ paddingLeft: "1em" }}>
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"items." + index + ".registrationDetails.registrationStatus"}
                                name={"items." + index + ".registrationDetails.registrationStatus"}
                                value={
                                    props.formdata.items[index].registrationDetails
                                        ? props.formdata.items[index].registrationDetails.registrationStatus
                                        : ""
                                }
                                onChange={props.handleChange}
                                label="Стан державної реєстрації обʼєкту"
                                error={props.formdataerrs.items[index].registrationDetails.registrationStatus == "" ? false : true}
                                helperText={props.formdataerrs.items[index].registrationDetails.registrationStatus}
                                select
                            >
                                {Object.keys(RegistrationStateList).map((index) => {
                                    return (
                                        <MenuItem key={index} value={index}>
                                            {RegistrationStateList[index].uk_UA}
                                        </MenuItem>
                                    );
                                })}
                            </TextField>
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"items." + index + ".registrationDetails.registrationID"}
                                name={"items." + index + ".registrationDetails.registrationID"}
                                value={props.formdata.items[index].registrationDetails.registrationID}
                                onChange={props.handleChange}
                                label="Номер запису"
                                error={
                                    !props.formdataerrs.items[index].registrationDetails.registrationID ||
                                        props.formdataerrs.items[index].registrationDetails.registrationID == ""
                                        ? false
                                        : true
                                }
                                helperText={props.formdataerrs.items[index].registrationDetails.registrationID}
                            />
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label="Дата реєстрації"
                                    fullWidth
                                    ampm={false}
                                    autoOk={true}
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={
                                        props.formdata.items[index].registrationDetails.registrationDate &&
                                            props.formdata.items[index].registrationDetails.registrationDate != ""
                                            ? props.formdata.items[index].registrationDetails.registrationDate
                                            : null
                                    }
                                    onChange={(date) => {
                                        const name = "items." + index + ".registrationDetails.registrationDate";

                                        console.log(date);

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
                                        !props.formdataerrs.items[index].registrationDetails.registrationDate ||
                                            props.formdataerrs.items[index].registrationDetails.registrationDate == ""
                                            ? false
                                            : true
                                    }
                                    helperText={props.formdataerrs.items[index].registrationDetails.registrationDate}
                                />
                            </MuiPickersUtilsProvider>
                            <FormControlLabel
                                value={props.formdata.items[index].limitedCirculationProperty}
                                control={
                                    <Checkbox
                                        id={"items." + index + ".limitedCirculationProperty"}
                                        name={"items." + index + ".limitedCirculationProperty"}
                                        value={props.formdata.items[index].limitedCirculationProperty}
                                        checked={props.formdata.items[index].limitedCirculationProperty}
                                        onChange={() => {
                                            const name = "items." + index + ".limitedCirculationProperty";
                                            const updatePath = name.split(".");
                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: !props.formdata.items[index].limitedCirculationProperty,
                                            });
                                        }}
                                        color="primary"
                                    />
                                }
                                label="Обмежене в обороті майно"
                                labelPlacement="end"
                            />
                            <TextField
                                margin="normal"
                                fullWidth
                                id={"items." + index + ".limitedCirculationPropertyDescription.uk_UA"}
                                name={"items." + index + ".limitedCirculationPropertyDescription.uk_UA"}
                                value={
                                    props.formdata.items[index].limitedCirculationPropertyDescription
                                        ? props.formdata.items[index].limitedCirculationPropertyDescription.uk_UA
                                        : ""
                                }
                                onChange={props.handleChange}
                                label="Обмеження для майна з обмеженим оборотом"
                            />
                        </div>
                        {props.formdata.items[index].itemProps
                            ? (getItemType(props.formdata.items[index].classification.id) == "RealEstateProps" && (
                                <ItemsRePropsForm
                                    formdata={props.formdata}
                                    handleChange={props.handleChange}
                                    formdataerrs={props.formdataerrs}
                                    setFormdata={props.setFormdata}
                                    itemsname="items"
                                    index={index}
                                    disabled={props.disabled}
                                    setFormdata={props.setFormdata}
                                />
                            )) ||
                            (getItemType(props.formdata.items[index].classification.id) == "VehicleProps" && (
                                <ItemsVehiclePropsForm
                                    formdata={props.formdata}
                                    handleChange={props.handleChange}
                                    formdataerrs={props.formdataerrs}
                                    itemsname="items"
                                    index={index}
                                    disabled={props.disabled}
                                    setFormdata={props.setFormdata}
                                    setFormdataerrs={props.setFormdataerrs}
                                />
                            )) ||
                            (getItemType(props.formdata.items[index].classification.id) == "JointPropertyComplexProps" && (
                                <ItemsJpcPropsForm
                                    formdata={props.formdata}
                                    handleChange={props.handleChange}
                                    formdataerrs={props.formdataerrs}
                                    itemsname="items"
                                    index={index}
                                    disabled={props.disabled}
                                    forauction={true}
                                    setFormdata={props.setFormdata}
                                />
                            )) ||
                            (getItemType(props.formdata.items[index].classification.id) == "LandProps" && (
                                <ItemsLandPropsForm
                                    formdata={props.formdata}
                                    handleChange={props.handleChange}
                                    formdataerrs={props.formdataerrs}
                                    itemsname="items"
                                    index={index}
                                    disabled={props.disabled}
                                    forauction={true}
                                    setFormdata={props.setFormdata}
                                />
                            ))
                            : ""}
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
