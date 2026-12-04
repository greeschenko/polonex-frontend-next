import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import MenuItem from "@material-ui/core/MenuItem";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import ItemsJpcPropsForm from "../../../auction/commercialSell/ItemsJpcPropsForm.js";
import ItemsRePropsForm from "../../../auction/commercialSell/ItemsRePropsForm.js";
import ItemsVehiclePropsForm from "../../../auction/commercialSell/ItemsVehiclePropsForm.js";
import ItemsLandPropsForm from "../../../auction/commercialSell/ItemsLandPropsForm.js";

import BtnSquare from "../../../components/BtnSquare.js";
import TreeSelect from "../../../components/TreeSelect.js";
import MapSelect from "../../../components/MapSelect.js";
import Btn from "../../../components/Btn.js";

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

const dmList = {
    101: {
        en_US: "Іndividual immovable asset",
        uk_UA: "Окреме нерухоме майно",
    },
    102: {
        en_US: "Іndividual movable asset",
        uk_UA: "Окреме рухоме майно",
    },
    200: {
        en_US: "Asset complexes of state enterprises, their structural units",
        uk_UA: "Єдині майнові комплекси державних підприємств, їх структурні підрозділи",
    },
    301: {
        en_US: "Packages of shares of joint-stock companies created in the process of privatization or corporatization",
        uk_UA: "Пакети акцій акціонерних товариств, утворених у процесі приватизації або корпоратизації",
    },
    302: {
        en_US:
            "Shares (parts) belonging to the state in the authorized capital of organizations founded on the basis of the pooling of asset of various forms of ownership",
        uk_UA:
            "Акції (частки), що належать державі у статутному капіталі господарських організацій, заснованих на базі об'єднання майна різних форм власності",
    },
    400: {
        en_US: "Objects of unfinished construction, preserved objects of various forms of ownership",
        uk_UA: "Об’єкти незавершеного будівництва, законсервовані об’єкти різних форм власності",
    },
    500: {
        en_US: "Socio-cultural objects",
        uk_UA: "Об’єкти соціально-культурного призначення",
    },
    900: {
        en_US: "Other objects",
        uk_UA: "Інші об'єкти",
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

const RegistrationStateList = {
    unknown: {
        en_US: "Unknown",
        uk_UA: "Невідомо",
    },
    registering: {
        en_US: "Registering",
        uk_UA: "Об’єкт реєструється",
    },
    complete: {
        en_US: "Complete",
        uk_UA: "Об’єкт зареєстровано",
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

const classificationList = {
    "03410000-7": "03410000-7 - Деревина",
    "03411000-4": "03411000-4 - Деревина хвойних порід",
    "03412000-1": "03412000-1 - Деревина тропічних порід",
    "03413000-8": "03413000-8 - Паливна деревина",
    "03414000-5": "03414000-5 - Необроблена деревина",
    "03415000-2": "03415000-2 - Деревина м’яких порід",
};

const AdditionalClassifications = (props) => {
    const [dmL, setDmL] = React.useState(dmList);

    React.useEffect(() => {
        var tmpdata = {};

        if (props.addclassId != undefined) {
            if (props.addclassId.substr(0, 2) == "04") {
                tmpdata[101] = {
                    en_US: "Іndividual immovable asset",
                    uk_UA: "Окреме нерухоме майно",
                };
                tmpdata[400] = {
                    en_US: "Objects of unfinished construction, preserved objects of various forms of ownership",
                    uk_UA: "Об’єкти незавершеного будівництва, законсервовані об’єкти різних форм власності",
                };
                tmpdata[500] = {
                    en_US: "Socio-cultural objects",
                    uk_UA: "Об’єкти соціально-культурного призначення",
                };
            }

            if (props.addclassId.substr(0, 2) == "05") {
                tmpdata[200] = {
                    en_US: "Asset complexes of state enterprises, their structural units",
                    uk_UA: "Єдині майнові комплекси державних підприємств, їх структурні підрозділи",
                };
            }

            if (props.addclassId == "42990000-2") {
                tmpdata[102] = {
                    en_US: "Іndividual movable asset",
                    uk_UA: "Окреме рухоме майно",
                };
            }

            if (props.addclassId == "08110000-0") {
                tmpdata[301] = {
                    en_US: "Packages of shares of joint-stock companies created in the process of privatization or corporatization",
                    uk_UA: "Пакети акцій акціонерних товариств, утворених у процесі приватизації або корпоратизації",
                };
            }

            if (props.addclassId == "08160000-5") {
                tmpdata[302] = {
                    en_US:
                        "Shares (parts) belonging to the state in the authorized capital of organizations founded on the basis of the pooling of asset of various forms of ownership",
                    uk_UA:
                        "Акції (частки), що належать державі у статутному капіталі господарських організацій, заснованих на базі об'єднання майна різних форм власності",
                };
            }

            if (
                props.addclassId.substr(0, 2) != "04" &&
                props.addclassId.substr(0, 2) != "05" &&
                props.addclassId != "42990000-2" &&
                props.addclassId != "08110000-0" &&
                props.addclassId != "08160000-5"
            ) {
                tmpdata[900] = {
                    en_US: "Other objects",
                    uk_UA: "Інші об'єкти",
                };
            }
        }

        setDmL(tmpdata);
    }, [props.addclassId]);

    return (
        <TextField
            margin="normal"
            fullWidth
            id={props.name1 + "." + props.indx + ".additionalClassifications.0.id"}
            name={props.name1 + "." + props.indx + ".additionalClassifications.0.id"}
            select
            required
            value={props.formdata[props.name1][props.indx].additionalClassifications[0].id}
            onChange={props.handleChange}
            label="Додатковий класифікатор"
            error={props.formdataerrs[props.name1][props.indx].additionalClassifications[0].id == "" ? false : true}
            helperText={props.formdataerrs[props.name1][props.indx].additionalClassifications[0].id}
        //disabled={props.formdata[props.name1][indx].itemType == "realEstate"}
        >
            {Object.keys(dmL).map((i) => {
                return (
                    <MenuItem key={i} value={i}>
                        {dmL[i].uk_UA}
                    </MenuItem>
                );
            })}
        </TextField>
    );
};

export default function ItemForm(props) {
    const classes = useStyles();

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [iserror, setIsError] = React.useState(props.formdata[props.name].length);

    React.useEffect(() => {
        if (iserror == 0) {
            props.setDisabledBtn(false);
            props.setFormStep("accounts");
            setTimeout(function() {
                window.scrollTo(0, 0);
            }, 500);
        }
    }, [iserror]);

    const handleClassificatorChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = props.name + "." + index + ".classification.id";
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

        const name = props.name + "." + index + ".address.region.uk_UA";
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

        const name = props.name + "." + index + ".address.addressID.id";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[0],
        });
    };

    const handleAddItem = () => {
        const sorsitem = props.initialState[props.name][0];
        const name = props.name;
        const updatePath = name.split(".");

        const [key] = updatePath;

        props.setFormdata({
            [key]: props.formdata[props.name].concat(sorsitem),
        });

        props.setFormdataerrs({
            [key]: props.formdataerrs[props.name].concat(sorsitem),
        });
    };

    const handleDeleteItem = (index) => {
        var sorsitem = JSON.parse(JSON.stringify(props.formdata[props.name]));
        sorsitem.splice(index, 1);
        const name = props.name;
        const updatePath = name.split(".");

        const [key] = updatePath;

        props.setFormdata({
            [key]: sorsitem,
        });
    };

    const checkItemClassifType = (t) => {
        for (let i = 0, len = props.formdata.assetItems.length; i < len; i++) {
            if (props.formdata.assetItems[i].classification.id.substring(0, 2) == t) {
                return true;
            }
        }
        return false;
    };

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        Object.keys(props.formdata[props.name]).map((index) => {
            var requiredList = [
                props.name + "." + index + ".description.uk_UA",
                props.name + "." + index + ".address.region.uk_UA",
                props.name + "." + index + ".classification.id",
                props.name + "." + index + ".additionalClassifications.0.id",
                props.name + "." + index + ".unit.code",
                props.name + "." + index + ".registrationDetails.registrationStatus",
                //props.name + "." + index + ".registrationDetails.registrationStatus",
                /*props.name + "." + index + ".additionalClassifications.0.id",*/
                //props.name + "." + index + ".address.addressID.id",
                //props.name + "." + index + ".address.locality.uk_UA",
                //props.name + "." + index + ".itemProps.landArea",
                //props.name + "." + index + ".itemProps.cadastralNumber",
            ];

            if (getItemType(props.formdata[props.name][index].classification.id) == "RealEstateProps") {
                requiredList.push(props.name + "." + index + ".itemProps.totalObjectArea");
                //requiredList.push(props.name + "." + index + ".registrationDetails.registrationStatus");
            }

            for (var prop in requiredList) {
                var e = requiredList[prop];
                console.log(e);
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
                    haserr = true;
                }
            }


            /*var re = /^[0-9]{10}:[0-9]{2}:[0-9]{3}:[0-9]{4}$/;

            if (!re.test(props.formdata[props.name][index].itemProps.cadastralNumber)) {
                const name = props.name + "." + index + ".itemProps.cadastralNumber";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "Значення має відповідати формату 0000000000:00:000:0000.",
                });
                haserr = true;
            }*/
        });

        console.log("QQQQQ", checkItemClassifType("06"), checkItemClassifType("04"), checkItemClassifType("05"));

        if (checkItemClassifType("06") && !checkItemClassifType("04") && !checkItemClassifType("05")) {
            alert("При додаванні об'єкта з класифікатором 06... необхідно додати хоча б один об'єкт з класифікатором 04... або 05...");
            haserr = true;
        }

        if (haserr) {
            return false;
        }

        props.setFormStep(props.nextStep);

        /*Object.keys(props.formdata[props.name]).map((index) => {
            setIsError(iserror - 1);
        });*/
    };

    const getItemType = (c) => {
        var res = "";
        //var c = props.formdata[props.name][index].classification.id;
        if (c != undefined && c != "") {
            var c2 = c.substr(0, 2);

            if (classMap[c2] != undefined) {
                res = classMap[c2];
            } else if (classMap[c] != undefined) {
                res = classMap[c];
            }

            console.log([res, props.formdata]);
        }

        return res;
    };

    return (
        <div className={classes.root}>
            {Object.keys(props.formdata[props.name]).map((index) => {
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
                                {index > 0 || props.formdata[props.name].length > 1 ? (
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
                                <TreeSelect
                                    onChange={handleClassificatorChange}
                                    url="/api/cdb3/getdict/CAV"
                                    label="Класифікатор"
                                    value={props.formdata[props.name][index].classification.id}
                                    index={index}
                                    exclude={[
                                        /^45/,
                                        /^48/,
                                        /^50/,
                                        /^51/,
                                        /^55/,
                                        /^60/,
                                        /^63/,
                                        /^64/,
                                        /^65/,
                                        /^66/,
                                        /^71/,
                                        /^72/,
                                        /^73/,
                                        /^75/,
                                        /^76/,
                                        /^77/,
                                        /^79/,
                                        /^80/,
                                        /^85/,
                                        /^90/,
                                        /^92/,
                                        /^98/,
                                        /^04[0-9]0.*$|^040[1-9].*$/,
                                        /^05[0-9]0.*$|^050[1-9].*$/,
                                    ]}
                                    error={props.formdataerrs[props.name][index]?.classification?.id == "" ? false : true}
                                    helperText={props.formdataerrs[props.name][index]?.classification?.id}
                                    disabled={props.disabled}
                                />
                                {/*<TextField
                                    margin="normal"
                                    fullWidth
                                    id={props.name + "." + index + ".additionalClassifications.0.id"}
                                    name={props.name + "." + index + ".additionalClassifications.0.id"}
                                    select
                                    required
                                    value={props.formdata[props.name][index].additionalClassifications[0].id}
                                    onChange={props.handleChange}
                                    label="Додатковий класифікатор"
                                    error={props.formdataerrs[props.name][index].additionalClassifications[0].id == "" ? false : true}
                                    helperText={props.formdataerrs[props.name][index].additionalClassifications[0].id}
                                    //disabled={props.formdata[props.name][index].itemType == "realEstate"}
                                >
                                    {Object.keys(dmList).map((i) => {
                                        return (
                                            <MenuItem key={i} value={i}>
                                                {dmList[i].uk_UA}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>*/}
                                <AdditionalClassifications
                                    handleChange={props.handleChange}
                                    name1={props.name}
                                    indx={index}
                                    formdata={props.formdata}
                                    formdataerrs={props.formdataerrs}
                                    addclassId={props.formdata[props.name][index].classification.id}
                                />
                            </Grid>
                            <Grid xs={12} item>
                                {getItemType(props.formdata[props.name][index].classification.id) == "JointPropertyComplexProps"
                                    && <Grid container spacing={4}>
                                        <Grid sm={12} item>
                                            <TreeSelect
                                                onChange={(v) => {
                                                    var list = [];
                                                    if (v != "") {
                                                        list = v.split(" - ");
                                                    }

                                                    const name = props.name + "." + index + ".additionalClassifications." + 1 + ".id";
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
                                                label="Додатковий класифікатор КВЗУ"
                                                value={
                                                    props.formdata[props.name][index].additionalClassifications &&
                                                        props.formdata[props.name][index].additionalClassifications[1]
                                                        ? props.formdata[props.name][index].additionalClassifications[1].id
                                                        : ""
                                                }
                                                index={index}
                                                //filters={[/^04/]}
                                                //error={
                                                //    props.formdataerrs.items[index].additionalClassifications[0] != undefined &&
                                                //        props.formdataerrs.items[index].additionalClassifications[0].id != ""
                                                //        ? true
                                                //        : false
                                                //}
                                                //helperText={
                                                //    props.formdataerrs.items[index].additionalClassifications[0]
                                                //        ? props.formdataerrs.items[index].additionalClassifications[0].id
                                                //        : ""
                                                //}
                                                disabled={props.disabled}
                                            />
                                        </Grid>
                                        {/*
                                        <Grid sm={1} item>
                                            <BtnSquare
                                                size="small"
                                                variant="outlined"
                                                color="secondary"
                                                //disabled={j == 1}
                                                //style={{ marginRight: "0.5em" }}
                                                onClick={handleClearACItem.bind(this, index)}
                                            >
                                                <CloseIcon />
                                            </BtnSquare>
                                        </Grid>
                                        */}
                                    </Grid>}
                            </Grid>
                            <Grid xs={6} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={props.name + "." + index + ".quantity"}
                                    name={props.name + "." + index + ".quantity"}
                                    required
                                    value={props.formdata[props.name][index].quantity}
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
                                    id={props.name + "." + index + ".unit.code"}
                                    name={props.name + "." + index + ".unit.code"}
                                    select
                                    required
                                    value={props.formdata[props.name][index].unit.code}
                                    onChange={props.handleChange}
                                    label="Код одиниці виміру"
                                    error={props.formdataerrs[props.name][index].unit.code == "" ? false : true}
                                    helperText={props.formdataerrs[props.name][index].unit.code}
                                    disabled={props.formdata[props.name][index].itemType == "realEstate"}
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
                            id={props.name + "." + index + ".description.uk_UA"}
                            name={props.name + "." + index + ".description.uk_UA"}
                            required
                            value={props.formdata[props.name][index].description.uk_UA}
                            onChange={props.handleChange}
                            multiline
                            variant="outlined"
                            rows={3}
                            rowsMax={6}
                            label="Опис об'єкта"
                            error={props.formdataerrs[props.name][index].description.uk_UA == "" ? false : true}
                            helperText={props.formdataerrs[props.name][index].description.uk_UA}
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
                                    name={props.name + "." + index}
                                    lat={
                                        props.formdata[props.name][index].location
                                            ? props.formdata[props.name][index].location.latitude
                                            : ""
                                    }
                                    lng={
                                        props.formdata[props.name][index].location
                                            ? props.formdata[props.name][index].location.longitude
                                            : ""
                                    }
                                />
                            )}
                            <Typography component="p">Місцезнаходження</Typography>
                            <div style={{ paddingLeft: "1em" }}>
                                <TreeSelect
                                    onChange={handleAddressIDChange}
                                    url="/api/cdb3/getdict/koatuu"
                                    label="Код об’єктів адміністративно-територіального устрою України"
                                    value={
                                        props.formdata[props.name][index].address.addressID
                                            ? props.formdata[props.name][index].address.addressID.id
                                            : ""
                                    }
                                    index={index}
                                    error={props.formdataerrs[props.name][index].address.addressID.id == "" ? false : true}
                                    helperText={props.formdataerrs[props.name][index].address.addressID.id}
                                    disabled={props.disabled}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={props.name + "." + index + ".address.streetAddress.uk_UA"}
                                    name={props.name + "." + index + ".address.streetAddress.uk_UA"}
                                    value={
                                        props.formdata[props.name][index].address
                                            ? props.formdata[props.name][index].address.streetAddress
                                                ? props.formdata[props.name][index].address.streetAddress.uk_UA
                                                : ""
                                            : ""
                                    }
                                    onChange={props.handleChange}
                                    label="Адреса"
                                    error={props.formdataerrs[props.name][index].address.streetAddress.uk_UA == "" ? false : true}
                                    helperText={props.formdataerrs[props.name][index].address.streetAddress.uk_UA}
                                    disabled={props.disabled}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={props.name + "." + index + ".address.locality.uk_UA"}
                                    name={props.name + "." + index + ".address.locality.uk_UA"}
                                    value={
                                        props.formdata[props.name][index].address && props.formdata[props.name][index].address.locality
                                            ? props.formdata[props.name][index].address.locality.uk_UA
                                            : ""
                                    }
                                    onChange={props.handleChange}
                                    label="Населений пункт"
                                    error={props.formdataerrs[props.name][index].address.locality.uk_UA == "" ? false : true}
                                    helperText={props.formdataerrs[props.name][index].address.locality.uk_UA}
                                    disabled={props.disabled}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={props.name + "." + index + ".address.region.uk_UA"}
                                    name={props.name + "." + index + ".address.region.uk_UA"}
                                    value={
                                        props.formdata[props.name][index].address
                                            ? props.formdata[props.name][index].address.region.uk_UA
                                            : ""
                                    }
                                    onChange={props.handleChange}
                                    label="Область"
                                    error={props.formdataerrs[props.name][index].address.region.uk_UA == "" ? false : true}
                                    helperText={props.formdataerrs[props.name][index].address.region.uk_UA}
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
                                    id={props.name + "." + index + ".address.postalCode"}
                                    name={props.name + "." + index + ".address.postalCode"}
                                    value={
                                        props.formdata[props.name][index].address
                                            ? props.formdata[props.name][index].address.postalCode
                                            : ""
                                    }
                                    onChange={props.handleChange}
                                    label="Поштовий індекс"
                                    error={props.formdataerrs[props.name][index].address.postalCode == "" ? false : true}
                                    helperText={props.formdataerrs[props.name][index].address.postalCode}
                                    disabled={props.disabled}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={props.name + "." + index + ".address.countryName.uk_UA"}
                                    name={props.name + "." + index + ".address.countryName.uk_UA"}
                                    required
                                    disabled
                                    value={
                                        props.formdata[props.name][index].address
                                            ? props.formdata[props.name][index].address.countryName.uk_UA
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
                                    id={props.name + "." + index + ".location.latitude"}
                                    name={props.name + "." + index + ".location.latitude"}
                                    value={props.formdata[props.name][index].location.latitude}
                                    onChange={props.handleChange}
                                    label="Широта"
                                    error={props.formdataerrs[props.name][index].location.latitude == "" ? false : true}
                                    helperText={props.formdataerrs[props.name][index].location.latitude}
                                    disabled
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={props.name + "." + index + ".location.longitude"}
                                    name={props.name + "." + index + ".location.longitude"}
                                    value={props.formdata[props.name][index].location.longitude}
                                    onChange={props.handleChange}
                                    label="Довгота"
                                    error={props.formdataerrs[props.name][index].location.longitude == "" ? false : true}
                                    helperText={props.formdataerrs[props.name][index].location.longitude}
                                    disabled
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={props.name + "." + index + ".location.elevation"}
                                    name={props.name + "." + index + ".location.elevation"}
                                    value={props.formdata[props.name][index].location.elevation}
                                    onChange={props.handleChange}
                                    label="Висота"
                                    error={props.formdataerrs[props.name][index].location.elevation == "" ? false : true}
                                    helperText={props.formdataerrs[props.name][index].location.elevation}
                                />
                            </div>
                        </div>
                        <div style={{ paddingLeft: "1em" }}>
                            <TextField
                                margin="normal"
                                fullWidth
                                id={props.name + "." + index + ".registrationDetails.registrationStatus"}
                                name={props.name + "." + index + ".registrationDetails.registrationStatus"}
                                value={
                                    props.formdata[props.name][index].registrationDetails
                                        ? props.formdata[props.name][index].registrationDetails.registrationStatus
                                        : ""
                                }
                                onChange={props.handleChange}
                                label="Стан державної реєстрації обʼєкту"
                                error={props.formdataerrs[props.name][index].registrationDetails.registrationStatus == "" ? false : true}
                                helperText={props.formdataerrs[props.name][index].registrationDetails.registrationStatus}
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
                                id={props.name + "." + index + ".registrationDetails.registrationID"}
                                name={props.name + "." + index + ".registrationDetails.registrationID"}
                                value={
                                    props.formdata[props.name][index].registrationDetails
                                        ? props.formdata[props.name][index].registrationDetails.registrationID
                                        : ""
                                }
                                onChange={props.handleChange}
                                label="Номер запису"
                                error={
                                    !props.formdataerrs[props.name][index].registrationDetails.registrationID ||
                                        props.formdataerrs[props.name][index].registrationDetails.registrationID == ""
                                        ? false
                                        : true
                                }
                                helperText={props.formdataerrs[props.name][index].registrationDetails.registrationID}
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
                                        props.formdata[props.name][index].registrationDetails &&
                                            props.formdata[props.name][index].registrationDetails.registrationDate &&
                                            props.formdata[props.name][index].registrationDetails.registrationDate != ""
                                            ? props.formdata[props.name][index].registrationDetails.registrationDate
                                            : null
                                    }
                                    onChange={(date) => {
                                        const name = props.name + "." + index + ".registrationDetails.registrationDate";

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
                                        !props.formdataerrs[props.name][index].registrationDetails.registrationDate ||
                                            props.formdataerrs[props.name][index].registrationDetails.registrationDate == ""
                                            ? false
                                            : true
                                    }
                                    helperText={props.formdataerrs[props.name][index].registrationDetails.registrationDate}
                                />
                            </MuiPickersUtilsProvider>
                        </div>
                        {props.formdata[props.name][index].itemProps
                            ? (getItemType(props.formdata[props.name][index].classification.id) == "RealEstateProps" && (
                                <ItemsRePropsForm
                                    formdata={props.formdata}
                                    handleChange={props.handleChange}
                                    formdataerrs={props.formdataerrs}
                                    setFormdata={props.setFormdata}
                                    itemsname={props.name}
                                    index={index}
                                    disabled={props.disabled}
                                    setFormdata={props.setFormdata}
                                />
                            )) ||
                            (getItemType(props.formdata[props.name][index].classification.id) == "VehicleProps" && (
                                <ItemsVehiclePropsForm
                                    formdata={props.formdata}
                                    handleChange={props.handleChange}
                                    formdataerrs={props.formdataerrs}
                                    itemsname={props.name}
                                    index={index}
                                    disabled={props.disabled}
                                    setFormdata={props.setFormdata}
                                />
                            )) ||
                            (getItemType(props.formdata[props.name][index].classification.id) == "JointPropertyComplexProps" && (
                                <ItemsJpcPropsForm
                                    formdata={props.formdata}
                                    handleChange={props.handleChange}
                                    formdataerrs={props.formdataerrs}
                                    itemsname={props.name}
                                    index={index}
                                    disabled={props.disabled}
                                    forauction={true}
                                    setFormdata={props.setFormdata}
                                />
                            )) ||
                            (getItemType(props.formdata[props.name][index].classification.id) == "LandProps" && (
                                <ItemsLandPropsForm
                                    formdata={props.formdata}
                                    handleChange={props.handleChange}
                                    formdataerrs={props.formdataerrs}
                                    itemsname={props.name}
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
