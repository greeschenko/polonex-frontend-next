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

const additionalClassificationsList = {
    10: {
        uk_UA: "Згідно аукціонної документації",
        en_US: "According to the auction documentation",
    },
    "01": {
        en_US: "Geological research of the subsoil resources including exploration of mineral deposits of national importance",
        uk_UA: "Геологічного вивчення, в тому числі дослідно-промислової розробки родовищ корисних копалин загальнодержавного значення",
    },
    "02": {
        en_US: "Extraction of mineral deposits (industrial development of deposits)",
        uk_UA: "Видобування корисних копалин (промислова розробка родовищ)",
    },
    "03": {
        en_US:
            "Construction and operation of underground facilities not connected with exploration of mineral deposits, including underground oil storage, gas torage, or storage of other minerals;  disposal of noxious substance and waste products, disposal of waste waters",
        uk_UA:
            "Будівництво та експлуатація підземних споруд, не пов'язаних з видобуванням корисних копалин, у тому числі споруд для підземного зберігання нафти, газу та інших речовин і матеріалів, захоронення шкідливих речовин і відходів виробництва, скидання стічних і супутніх вод;",
    },
    "04": {
        en_US:
            "Creation of geological territories and objects with significant scientific, cultural, and health value (scientific landfills, geological reserves, nature monuments, medical  healthcare institutions, etc.)",
        uk_UA:
            "Створення геологічних територій та об'єктів, що мають важливе наукове, культурне, санітарно-оздоровче значення (наукові полігони, геологічні заповідники, заказники, пам'ятки природи, лікувальні, оздоровчі заклади та ін.)",
    },
    "05": {
        en_US: "Providing services (or other activitites) according to the agreement",
        uk_UA: "Виконання робіт (здійснення діяльності), передбачених угодою про розподіл продукції",
    },
    "06": {
        en_US: "Geological study of mineral amber  including exploration and further extraction of mineral amber",
        uk_UA:
            "Геологічного вивчення бурштиноносних надр, у тому числі дослідно-промислової розробки родовищ з подальшим видобуванням бурштину (промисловою розробкою родовищ)",
    },
    "07": {
        uk_UA: "Геологічне вивчення ділянок надр корисних копалин",
        en_US: "Geological research of the subsoil resources",
    },
    "08": {
        uk_UA:
            "Геологічне вивчення нафтогазоносних надр, у тому числі дослідно-промислова розробка родовищ, з подальшим видобуванням нафти і газу (промислова розробка родовищ)",
        en_US:
            "Geological research of oil and gas subsoil, including experimental and industrial development of fields, with subsequent extraction of oil and gas (industrial development of fields)",
    },
    "09": {
        uk_UA: "Для інших потреб",
        en_US: "For other use",
    },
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
                "items." + index + ".address.locality.uk_UA",
                "items." + index + ".classification.id",
                "items." + index + ".unit.code",
                /*"items." + index + ".additionalClassifications.0.id",*/
                //"items." + index + ".address.addressID.id",
                //"items." + index + ".itemProps.landArea",
                //"items." + index + ".itemProps.cadastralNumber",
            ];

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

            if (!re.test(props.formdata.items[index].itemProps.cadastralNumber)) {
                const name = "items." + index + ".itemProps.cadastralNumber";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "Значення має відповідати формату 0000000000:00:000:0000.",
                });
                haserr = true;
            }*/
        });

        if (haserr) {
            return false;
        }

        props.setFormStep("docs");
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

        if (classMap[c2] != undefined) {
            res = classMap[c2];
        } else if (classMap[c] != undefined) {
            res = classMap[c];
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
                                <TreeSelect
                                    onChange={handleClassificatorChange}
                                    url="/api/cdb3/getdict/CAV"
                                    label="Класифікатор"
                                    value={props.formdata.items[index].classification.id}
                                    index={index}
                                    filters={[/^09/, /^14/, /^76/, /^15981/, /^41100000/]}
                                    error={
                                        props.formdataerrs.items[index].classification.id == "" ||
                                            props.formdataerrs.items[index].classification.id == "14212420-0"
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.items[index].classification.id != "14212420-0"
                                            ? props.formdataerrs.items[index].classification.id
                                            : ""
                                    }
                                    disabled={props.disabled}
                                />
                            </Grid>
                            <Grid xs={12} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".additionalClassifications.0.id"}
                                    name={"items." + index + ".additionalClassifications.0.id"}
                                    required
                                    select
                                    value={props.formdata.items[index].additionalClassifications[0].id}
                                    onChange={props.handleChange}
                                    label="Додатковий класифікатор"
                                >
                                    {Object.keys(additionalClassificationsList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={index}>
                                                {additionalClassificationsList[index].uk_UA}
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
                            {/*props.disabled ? (
                                ""
                            ) : (
                                <MapSelect
                                    setFormdata={props.setFormdata}
                                    setFormdataerrs={props.setFormdataerrs}
                                    name={"items." + index}
                                    lat={props.formdata.items[index].location ? props.formdata.items[index].location.latitude : ""}
                                    lng={props.formdata.items[index].location ? props.formdata.items[index].location.longitude : ""}
                                />
                            )*/}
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
                        </div>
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
