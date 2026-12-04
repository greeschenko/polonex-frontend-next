import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import ItemFormAuctionRestriction from "./ItemFormAuctionRestriction.js";
import Typography from "@material-ui/core/Typography";

import BtnSquare from "../../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import MenuItem from "@material-ui/core/MenuItem";
import InputAdornment from "@material-ui/core/InputAdornment";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";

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

const regionsList = {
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

const unitCodeList = { MTQ: "MTQ - метри кубічні" };

const classificationList = {
    "03410000-7": "03410000-7 - Деревина",
    "03411000-4": "03411000-4 - Деревина хвойних порід",
    "03412000-1": "03412000-1 - Деревина тропічних порід",
    "03413000-8": "03413000-8 - Паливна деревина",
    "03414000-5": "03414000-5 - Необроблена деревина",
    "03415000-2": "03415000-2 - Деревина м’яких порід",
};

const additionalClassificationsList = { "QB49-3": "QB49-3 - З питань лісового господарства" };

const timberSortmentList = {
    sRound: {
        en_US: "sRound timber",
        uk_UA: "сКруглі лісоматеріали",
    },
    shRound: {
        en_US: "shRound timber",
        uk_UA: "шКруглі лісоматеріали",
    },
    firewoodStack: {
        en_US: "Firewood stack",
        uk_UA: "Деревина дров'яна ПВ",
    },
    firewood1NP: {
        en_US: "First group firewood NP",
        uk_UA: "1 група Деревина дров'яна НП",
    },
    firewood2NP: {
        en_US: "Second group firewood NP",
        uk_UA: "2 група Деревина дров'яна НП",
    },
    firewood3NP: {
        en_US: "Third group firewood NP",
        uk_UA: "3 група Деревина дров'яна НП",
    },
};

const timberClassList = {
    a: {
        uk_UA: "A",
        en_US: "A",
        relatedTo: ["timberSortment.sRound", "timberSortment.shRound"],
    },
    b: {
        uk_UA: "B",
        en_US: "B",
        relatedTo: ["timberSortment.sRound", "timberSortment.shRound"],
    },
    c: {
        uk_UA: "C",
        en_US: "C",
        relatedTo: ["timberSortment.sRound", "timberSortment.shRound"],
    },
    d: {
        uk_UA: "D",
        en_US: "D",
        relatedTo: ["timberSortment.sRound", "timberSortment.shRound"],
    },
    noQualityClass: {
        uk_UA: "Клас якості відсутній",
        en_US: "No quality class is available",
        relatedTo: [
            "timberSortment.firewoodStack",
            "timberSortment.firewood1NP",
            "timberSortment.firewood2NP",
            "timberSortment.firewood3NP",
        ],
    },
};

const timberDiameterList = {
    D0: {
        uk_UA: "D0",
        en_US: "D0",
        diameter_min: "-",
        diameter_max: "10",
        relatedTo: ["timberSortment.sRound"],
    },
    D1a: {
        uk_UA: "D1a",
        en_US: "D1a",
        diameter_min: "10",
        diameter_max: "14",
        relatedTo: ["timberSortment.sRound"],
    },
    D1b: {
        uk_UA: "D1b",
        en_US: "D1b",
        diameter_min: "15",
        diameter_max: "19",
        relatedTo: ["timberSortment.sRound"],
    },
    D2a: {
        uk_UA: "D2a",
        en_US: "D2a",
        diameter_min: "20",
        diameter_max: "24",
        relatedTo: ["timberSortment.sRound"],
    },
    D2b: {
        uk_UA: "D2b",
        en_US: "D2b",
        diameter_min: "25",
        diameter_max: "29",
        relatedTo: ["timberSortment.sRound"],
    },
    D3a: {
        uk_UA: "D3a",
        en_US: "D3a",
        diameter_min: "30",
        diameter_max: "34",
        relatedTo: ["timberSortment.sRound"],
    },
    D3b: {
        uk_UA: "D3b",
        en_US: "D3b",
        diameter_min: "35",
        diameter_max: "39",
        relatedTo: ["timberSortment.sRound"],
    },
    D4: {
        uk_UA: "D4",
        en_US: "D4",
        diameter_min: "40",
        diameter_max: "49",
        relatedTo: ["timberSortment.sRound"],
    },
    D5: {
        uk_UA: "D5",
        en_US: "D5",
        diameter_min: "50",
        diameter_max: "59",
        relatedTo: ["timberSortment.sRound"],
    },
    D6: {
        uk_UA: "D6",
        en_US: "D6",
        diameter_min: "60",
        diameter_max: "-",
        relatedTo: ["timberSortment.sRound"],
    },
    shKrugliStack: {
        uk_UA: "штабель",
        en_US: "stack",
        diameter_min: "-",
        diameter_max: "14",
        relatedTo: ["timberSortment.shRound"],
    },
    firewoodStack: {
        uk_UA: "штабель",
        en_US: "stack",
        diameter_min: "5",
        diameter_max: "-",
        relatedTo: ["timberSortment.firewoodStack"],
    },
    firewood1NPstack: {
        uk_UA: "штабель",
        en_US: "stack",
        diameter_min: "2",
        diameter_max: "-",
        relatedTo: ["timberSortment.firewood1NP"],
    },
    firewood2NPstack: {
        uk_UA: "штабель",
        en_US: "stack",
        diameter_min: "2",
        diameter_max: "-",
        relatedTo: ["timberSortment.firewood2NP"],
    },
    firewood3NPstack: {
        uk_UA: "штабель",
        en_US: "stack",
        diameter_min: "2",
        diameter_max: "-",
        relatedTo: ["timberSortment.firewood3NP"],
    },
};

const timberSpeciesList = {
    PRAR: {
        en_US: "Prunus armeniaca",
        uk_UA: "Абрикос звичайний",
    },
    ACAC: {
        en_US: "Acacia",
        uk_UA: "Акація біла",
    },
    PRCE: {
        en_US: "Prunus cerasifera",
        uk_UA: "Алича",
    },
    PHAM: {
        en_US: "Phellodendron amurense",
        uk_UA: "Бархат амурський",
    },
    BEDA: {
        en_US: "Betula pendula",
        uk_UA: "Береза даурська",
    },
    BEPE: {
        en_US: "Betula pendula",
        uk_UA: "Береза повисла",
    },
    BEPU: {
        en_US: "Betula pubescens",
        uk_UA: "Береза пухнаста",
    },
    FASY: {
        uk_UA: "Бук лісовий",
        en_US: "Fagus sylvatica",
    },
    FAOR: {
        uk_UA: "Бук східний",
        en_US: "Fagus orientalis",
    },
    ULML: {
        uk_UA: "В'яз гладенький",
        en_US: "Ulmus laevis",
    },
    ULMS: {
        uk_UA: "В'яз корковий",
        en_US: "Ulmus suberosa Moench",
    },
    ULMI: {
        uk_UA: "В'яз малий (берест)",
        en_US: "Ulmus minor",
    },
    ULMG: {
        uk_UA: "В'яз шорсткий",
        en_US: "Ulmus glabra",
    },
    SALА: {
        uk_UA: "Верба біла",
        en_US: "Saliх alba",
    },
    SALC: {
        uk_UA: "Верба козяча",
        en_US: "Saliх caprea",
    },
    SALF: {
        uk_UA: "Верба ламка",
        en_US: "Saliх fragilis",
    },
    CERA: {
        uk_UA: "Вишня",
        en_US: "Cerasus",
    },
    ALNI: {
        uk_UA: "Вільха сіра",
        en_US: "Alnus incana",
    },
    ALNG: {
        uk_UA: "Вільха чорна",
        en_US: "Alnus glutinosa",
    },
    GLED: {
        uk_UA: "Гледичія колюча",
        en_US: "Gleditsia triacanthos L.",
    },
    JUGR: {
        uk_UA: "Горіх волоський",
        en_US: "Juglans regia L.",
    },
    JUGN: {
        uk_UA: "Горіх чорний",
        en_US: "Juglans nigra L.",
    },
    SORB: {
        uk_UA: "Горобина",
        en_US: "Sorbus",
    },
    CARP: {
        uk_UA: "Граб звичайний",
        en_US: "Carpinus betulus",
    },
    CARO: {
        uk_UA: "Граб східний (грабінник)",
        en_US: "Carpinus orientalis",
    },
    PYCO: {
        uk_UA: "Груша",
        en_US: "Pyrus communis L.",
    },
    QROB: {
        uk_UA: "Дуб звичайний",
        en_US: "Quercus robur",
    },
    QPUB: {
        uk_UA: "Дуб пухнастий",
        en_US: "Quercus pubescens",
    },
    QPET: {
        uk_UA: "Дуб скельний",
        en_US: "Quercus petraea",
    },
    QRUB: {
        uk_UA: "Дуб червоний",
        en_US: "Quércus rúbra",
    },
    PSEM: {
        uk_UA: "Дугласія тисолиста (псевдотсуга)",
        en_US: "Pseudotsuga menziesii",
    },
    CATA: {
        uk_UA: "Катальпа",
        en_US: "Catalpa",
    },
    CASA: {
        uk_UA: "Каштан їстівний",
        en_US: "Castanea sativa",
    },
    AEHI: {
        uk_UA: "Каштан кінський",
        en_US: "Aesculus hippocastanum",
    },
    ACPL: {
        uk_UA: "Клен звичайний (гостролистий)",
        en_US: "Acer platanoides",
    },
    ACCA: {
        uk_UA: "Клен польовий",
        en_US: "Acer campestre",
    },
    ACGI: {
        uk_UA: "Клен прирічковий",
        en_US: "Acer ginnala",
    },
    ACTA: {
        uk_UA: "Клен татарський",
        en_US: "Acer tataricum",
    },
    ACPS: {
        uk_UA: "Клен явір",
        en_US: "Acer pseudoplatanus",
    },
    ACNE: {
        uk_UA: "Клен ясенолистий",
        en_US: "Acer negundo",
    },
    TILС: {
        uk_UA: "Липа дрібнолиста",
        en_US: "Tilia cordata",
    },
    TILP: {
        uk_UA: "Липа широколиста",
        en_US: "Tilia platyphyllos",
    },
    CORA: {
        uk_UA: "Ліщина",
        en_US: "Corylus avellana",
    },
    SOFT: {
        uk_UA: "мл (м'яколистяні)",
        en_US: "softwood",
    },
    LDAH: {
        uk_UA: "Модрина даурська",
        en_US: "Larix dahurica",
    },
    LARD: {
        uk_UA: "Модрина європейська",
        en_US: "Lárix decídua",
    },
    LARS: {
        uk_UA: "Модрина сибірська",
        en_US: "Larix sibirica",
    },
    ROBV: {
        uk_UA: "Робінія клейка",
        en_US: "Robinia viscosa",
    },
    ROBP: {
        uk_UA: "Робінія псевдоакація",
        en_US: "Robinia pseudoacacia",
    },
    SWID: {
        uk_UA: "Свидина",
        en_US: "Swida",
    },
    COCO: {
        uk_UA: "Скумпія",
        en_US: "Cotinus coggygria",
    },
    PINSt: {
        uk_UA: "Сосна веймутова",
        en_US: "Pínus stróbus",
    },
    PINM: {
        uk_UA: "Сосна гірська",
        en_US: "Pinus mugo",
    },
    PINS: {
        uk_UA: "Сосна звичайна",
        en_US: "Pinus sylvestris",
    },
    PINP: {
        uk_UA: "Сосна кримська",
        en_US: "Pinus pallasiana",
    },
    PINN: {
        uk_UA: "Сосна чорна",
        en_US: "Pinus nigra",
    },
    STJA: {
        uk_UA: "Софора японська",
        en_US: "Styphnolobium japonicum",
    },
    HARD: {
        uk_UA: "тл (твердолистяні)",
        en_US: "hardwood",
    },
    POPR: {
        uk_UA: "Тополя бальзамічна",
        en_US: "Populus trichocarpa",
    },
    POPL: {
        uk_UA: "Тополя біла",
        en_US: "Рopulus alba",
    },
    POPC: {
        uk_UA: "Тополя сірувата",
        en_US: "Рopulus canescens",
    },
    POPT: {
        uk_UA: "Тополя тремтяча (осика)",
        en_US: "Populus tremula",
    },
    POPN: {
        uk_UA: "Тополя чорна (осокір)",
        en_US: "Рopulus nigra",
    },
    PINO: {
        uk_UA: "хв (хвойні)",
        en_US: "Pinopsida",
    },
    PRPA: {
        uk_UA: "Черемха",
        en_US: "Prunus padus",
    },
    PRAV: {
        uk_UA: "Черешня",
        en_US: "Prúnus ávium",
    },
    MORU: {
        uk_UA: "Шовковиця",
        en_US: "Morus",
    },
    MAL: {
        uk_UA: "Яблуня",
        en_US: "Malus",
    },
    ACEP: {
        uk_UA: "Явір",
        en_US: "Acer pseudoplatanus",
    },
    PICA: {
        uk_UA: "Ялина європейська (смерека)",
        en_US: "Picea abies",
    },
    PICP: {
        uk_UA: "Ялина колюча",
        en_US: "Picea pungens",
    },
    ABІА: {
        uk_UA: "Ялиця біла",
        en_US: "Abies ALBA",
    },
    ABNO: {
        uk_UA: "Ялиця Нордмана (кавказька)",
        en_US: "Abies nordmanniana",
    },
    ABIH: {
        uk_UA: "Ялиця цілолиста",
        en_US: "Abies holophylla",
    },
    JUEX: {
        uk_UA: "Ялівець звичайний",
        en_US: "Juniperus excelsa",
    },
    FRAN: {
        uk_UA: "Ясен вузьколистий",
        en_US: "Fraxinus angustifoli",
    },
    FRAX: {
        uk_UA: "Ясен білоцвітний",
        en_US: "Fraxinus ornus",
    },
    FREX: {
        uk_UA: "Ясен звичайний",
        en_US: "Fraxinus excelsior",
    },
    FRAL: {
        uk_UA: "Ясен ланцетний",
        en_US: "Fraxinus lanceolata",
    },
};

const timberStorageList = {
    10: {
        en_US: "Manufacturing",
        uk_UA: "Базис поставки DDP",
        description: {
            en_US: "",
            uk_UA: "Базис поставки DDP",
        },
    },
    "01": {
        en_US: "Forest storage",
        uk_UA: "Франко ліс",
        description: {
            en_US: "",
            uk_UA: "Склад у лісі",
        },
    },
    "02": {
        en_US: "Located near the main roads of timber roads",
        uk_UA: "Франко верхній",
        description: {
            en_US: "",
            uk_UA: "Розташовані біля магістральних шляхів лісовозних доріг для забезпечення безперебійної роботи лісовозного транспорту",
        },
    },
    "03": {
        en_US: "Moved assortments from the place of felling to the forest shipment point",
        uk_UA: "Франко трель",
        description: {
            en_US: "",
            uk_UA: "Переміщені сортименти від місця звалювання до лісовідвантажувального пункту",
        },
    },
    "04": {
        en_US: "Intermediate storage",
        uk_UA: "Франко проміжний",
        description: {
            en_US: "",
            uk_UA: "Франко проміжний",
        },
    },
    "05": {
        en_US:
            "Warehouses near the wide gauge railways of the Ministry of Transport; warehouses at wood processing points; warehouses of consumers. Where wood is exported by supplier's transport; warehouses about a year for an alloy of wood",
        uk_UA: "Нижній",
        description: {
            en_US: "",
            uk_UA:
                "Склади біля залізничних доріг широкої колії Міністерства транспорту; склади у пунктах переробки деревини; склади споживачів. Куди деревина вивозиться транспортом постачальника; склади біля рік для сплаву деревини",
        },
    },
    "06": {
        en_US: "Manufacturing",
        uk_UA: "Виробництво",
        description: {
            en_US: "",
            uk_UA: "Виробництво",
        },
    },
    "07": {
        en_US: "Free Carrier",
        uk_UA: "Базис поставки FCA",
        description: {
            en_US: "",
            uk_UA: "Базис поставки FCA",
        },
    },
    "08": {
        en_US: "Delivered At Place",
        uk_UA: "Базис поставки DAP",
        description: {
            en_US: "",
            uk_UA: "Базис поставки DAP",
        },
    },
    "09": {
        en_US: "Delivered At Frontier",
        uk_UA: "Базис поставки DAF",
        description: {
            en_US: "",
            uk_UA: "Базис поставки DAF",
        },
    },
};

export default function ItemFormTimber(props) {
    const classes = useStyles();

    const [iserror, setIsError] = React.useState(props.formdata.items.length);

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
        var url = "/api/cdb3/procedures/validate/itemtimber";
        var haserr = false;

        Object.keys(props.formdata.items).map((index) => {
            if (props.formdata.items[index].address.region.uk_UA == "") {
                const name = "items." + index + ".address.region.uk_UA";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "поле обовʼязкове для заповнення",
                });
                haserr = true;
            }

            if (props.formdata.items[index].classification.id == "") {
                const name = "items." + index + ".classification.id";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "поле обовʼязкове для заповнення",
                });
                haserr = true;
            }

            for (var j = 0; j < 9; j++) {
                if (props.formdata.items[index].additionalClassifications[j].id == "") {
                    const name = "items." + index + ".additionalClassifications." + j + ".id";
                    const updatePath = name.split(".");

                    props.setFormdataerrs({
                        _path: updatePath,
                        _value: "поле обовʼязкове для заповнення",
                    });
                    haserr = true;
                }
            }
        });

        if (haserr) {
            return false;
        }

        Object.keys(props.formdata.items).map((index) => {
            if (props.formdata.items[index].address.region.uk_UA == "") {
                const name = "items." + index + ".address.region.uk_UA";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "поле обовʼязкове для заповнення",
                });
                haserr = true;
            }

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
                            <Grid xs={12} item>
                                <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                                    <Grid xs={8} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"items." + index + ".unitValue.amount"}
                                            name={"items." + index + ".unitValue.amount"}
                                            required
                                            value={props.formdata.items[index].unitValue.amount}
                                            onChange={props.handleChange}
                                            label="Стартова ціна за 1 м.куб"
                                            type="number"
                                            InputProps={{
                                                endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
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
                                    <Grid xs={4} item>
                                        <FormControlLabel
                                            value={props.formdata.value.valueAddedTaxIncluded}
                                            control={
                                                <Checkbox
                                                    id={"items." + index + ".unitValue.valueAddedTaxIncluded"}
                                                    name={"items." + index + ".unitValue.valueAddedTaxIncluded"}
                                                    value={props.formdata.items[index].unitValue.valueAddedTaxIncluded}
                                                    checked={props.formdata.items[index].unitValue.valueAddedTaxIncluded}
                                                    onChange={() => {
                                                        const name = "items." + index + ".unitValue.valueAddedTaxIncluded";
                                                        const updatePath = name.split(".");
                                                        props.setFormdata({
                                                            _path: updatePath,
                                                            _value: !props.formdata.items[index].unitValue.valueAddedTaxIncluded,
                                                        });
                                                    }}
                                                    color="primary"
                                                />
                                            }
                                            label="з ПДВ"
                                            labelPlacement="end"
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>
                            <Grid xs={6} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".classification.id"}
                                    name={"items." + index + ".classification.id"}
                                    select
                                    required
                                    value={props.formdata.items[index].classification.id}
                                    onChange={props.handleChange}
                                    label="Класифікатор"
                                    error={props.formdataerrs.items[index].classification.id == "" ? false : true}
                                    helperText={props.formdataerrs.items[index].classification.id}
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
                                    label="Розмір партії деревини"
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
                            error={props.formdataerrs.items[index].description.uk_UA == "" ? false : true}
                            helperText={props.formdataerrs.items[index].description.uk_UA}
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
                                    required
                                    value={
                                        props.formdata.items[index].address.region ? props.formdata.items[index].address.region.uk_UA : ""
                                    }
                                    onChange={props.handleChange}
                                    label="Область"
                                    error={props.formdataerrs.items[index].address.region.uk_UA == "" ? false : true}
                                    helperText={props.formdataerrs.items[index].address.region.uk_UA}
                                >
                                    {Object.keys(regionsList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={regionsList[index]}>
                                                {regionsList[index]}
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

                        {/*CPVS,
                        timberSortment Сортимент,
                        timberSpecies Порода,
                        timberClass Клас якості,
                        timberStorage Склад,
                        timberDiameter Група діаметрів,
                        timberLength Довжина,
                        timberProductionYear Рік заготівлі,
                        timberProductionQuarter Квартал заготівлі,*/}

                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".additionalClassifications.1.id"}
                            name={"items." + index + ".additionalClassifications.1.id"}
                            required
                            select
                            value={props.formdata.items[index].additionalClassifications[1].id}
                            onChange={props.handleChange}
                            label="Сортимент"
                            error={props.formdataerrs.items[index].additionalClassifications[1].id == "" ? false : true}
                            helperText={props.formdataerrs.items[index].additionalClassifications[1].id}
                        >
                            {Object.keys(timberSortmentList).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {timberSortmentList[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".additionalClassifications.2.id"}
                            name={"items." + index + ".additionalClassifications.2.id"}
                            required
                            select
                            value={props.formdata.items[index].additionalClassifications[2].id}
                            onChange={props.handleChange}
                            label="Порода"
                            error={props.formdataerrs.items[index].additionalClassifications[2].id == "" ? false : true}
                            helperText={props.formdataerrs.items[index].additionalClassifications[2].id}
                        >
                            {Object.keys(timberSpeciesList).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {timberSpeciesList[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".additionalClassifications.3.id"}
                            name={"items." + index + ".additionalClassifications.3.id"}
                            required
                            select
                            value={props.formdata.items[index].additionalClassifications[3].id}
                            onChange={props.handleChange}
                            label="Клас якості"
                            error={props.formdataerrs.items[index].additionalClassifications[3].id == "" ? false : true}
                            helperText={props.formdataerrs.items[index].additionalClassifications[3].id}
                        >
                            {Object.keys(timberClassList).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {timberClassList[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".additionalClassifications.4.id"}
                            name={"items." + index + ".additionalClassifications.4.id"}
                            required
                            select
                            value={props.formdata.items[index].additionalClassifications[4].id}
                            onChange={props.handleChange}
                            label="Склад"
                            error={props.formdataerrs.items[index].additionalClassifications[4].id == "" ? false : true}
                            helperText={props.formdataerrs.items[index].additionalClassifications[4].id}
                        >
                            {Object.keys(timberStorageList).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {timberStorageList[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".additionalClassifications.5.id"}
                            name={"items." + index + ".additionalClassifications.5.id"}
                            required
                            select
                            value={props.formdata.items[index].additionalClassifications[5].id}
                            onChange={props.handleChange}
                            label="Група діаметрів"
                            error={props.formdataerrs.items[index].additionalClassifications[5].id == "" ? false : true}
                            helperText={props.formdataerrs.items[index].additionalClassifications[5].id}
                        >
                            {Object.keys(timberDiameterList).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {timberDiameterList[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".additionalClassifications.6.id"}
                            name={"items." + index + ".additionalClassifications.6.id"}
                            required
                            value={props.formdata.items[index].additionalClassifications[6].id}
                            onChange={props.handleChange}
                            label="Довжина"
                            error={
                                props.formdataerrs.items[index].additionalClassifications[6].id == "" ||
                                    props.formdataerrs.items[index].additionalClassifications[6].id == "1,5 - 99,9"
                                    ? false
                                    : true
                            }
                            helperText={
                                props.formdataerrs.items[index].additionalClassifications[6].id != "1,5 - 99,9"
                                    ? props.formdataerrs.items[index].additionalClassifications[6].id
                                    : ""
                            }
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".additionalClassifications.7.id"}
                            name={"items." + index + ".additionalClassifications.7.id"}
                            required
                            value={props.formdata.items[index].additionalClassifications[7].id}
                            onChange={props.handleChange}
                            label="Рік заготівлі"
                            error={props.formdataerrs.items[index].additionalClassifications[7].id == "" ? false : true}
                            helperText={props.formdataerrs.items[index].additionalClassifications[7].id}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"items." + index + ".additionalClassifications.8.id"}
                            name={"items." + index + ".additionalClassifications.8.id"}
                            required
                            value={props.formdata.items[index].additionalClassifications[8].id}
                            onChange={props.handleChange}
                            label="Квартал заготівлі"
                            error={props.formdataerrs.items[index].additionalClassifications[8].id == "" ? false : true}
                            helperText={props.formdataerrs.items[index].additionalClassifications[8].id}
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
