import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import TextField from "@material-ui/core/TextField";
import Link from "@material-ui/core/Link";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import { makeStyles } from "@material-ui/core/styles";
import Container from "@material-ui/core/Container";
import InputAdornment from "@material-ui/core/InputAdornment";
import Btn from "./components/Btn.js";

import Paper from "@material-ui/core/Paper";
import InputBase from "@material-ui/core/InputBase";
import SearchIcon from "@material-ui/icons/Search";
import Divider from "@material-ui/core/Divider";
import AddIcon from "@material-ui/icons/Add";
import RemoveIcon from "@material-ui/icons/Remove";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";

import TablePagination from "@material-ui/core/TablePagination";

import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";

import AuctionMini from "./components/AuctionMini.js";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DatePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import BidMultipleForm from "./auction/BidMultipleForm.js";

import Hidden from "@material-ui/core/Hidden";

import CircularProgress from "@material-ui/core/CircularProgress";

import ClearIcon from "@material-ui/icons/Clear";
import { IconButton } from "@material-ui/core";

const useStyles = makeStyles((theme) => ({
    "@global": {
        body: {
            backgroundColor: theme.palette.common.white,
        },
    },
    paper: {
        marginTop: theme.spacing(8),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    },
    avatar: {
        margin: theme.spacing(1),
        backgroundColor: theme.palette.secondary.main,
    },
    form: {
        width: "100%", // Fix IE 11 issue.
        marginTop: theme.spacing(1),
    },
    searchwrap: {
        backgroundColor: "#f5f6fa",
        textAlign: "center",
        padding: "3em 2em",
    },
    catbuttonswrap: {
        "& > *": {
            margin: theme.spacing(1),
        },
    },
    root: {
        padding: "2px 4px",
        display: "flex",
        alignItems: "center",
        flexGrow: 1,
    },
    input: {
        marginLeft: theme.spacing(1),
        flex: 1,
    },
    iconButton: {
        padding: 10,
    },
    divider: {
        height: 28,
        margin: 4,
    },
    formwrap: {
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
    },
    item: {
        backgroundColor: "#f8f9fc",
        padding: "2em 1em",
        marginBottom: "1em",
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
    },
    item_name: {
        flexGrow: 1,
    },
    item_descr: {
        fontSize: "0.9em",
        color: "#7d7b7b",
    },
    status_date: {
        fontSize: "0.9em",
        color: "#7d7b7b",
    },
    price_wrap: {
        display: "flex",
        alignItems: "flex-end",
        minWidth: "200px",
        "& > *": {
            paddingLeft: "0.5em",
        },
    },
    price_primary: {
        fontWeight: "bold",
        fontSize: "1.2em",
    },
    price_discount: {
        color: "tomato",
    },
    price_old: {
        textDecoration: "line-through",
    },
    right: {
        textAlign: "right",
    },
    small: {
        fontSize: "0.9em",
        padding: "0.75em",
    },
    listfilters: {
        margin: "2em 0",
    },
    paginationwrap: {
        textAlign: "center",
        padding: "2em",
    },
    pagination: {
        display: "inline-block",
    },
    footer: {
        padding: "1em",
    },
    footer_links: {
        textAlign: "right",
        "& > *": {
            margin: theme.spacing(2),
        },
    },
    usractionbtn: {
        marginLeft: "0.5em",
    },
}));

const catlist = {
    all: "Всі аукціони",
    "dgf-english": "ФГВФО (англійський)",
    "dgf-dutch": "ФГВФО (голландський)",
    //nadra: "Геонадра",
    railwayCargo: "Оренда УЗ",
    //renewables: "Зелена Енергетика",
    timber: "Ліс",
    legitimatePropertyLease: "Оренда ЗУ",
    "legitimatePropertyLease-priorityEnglish": "Оренда ЗУ (переважне право)",
    landRental: "Оренда Землі",
    //sale: "Майно",
    //lease: "Оренда",
    //realestate: "Нерухомість",
    //"small-scale-privatization": "Мала приватизація",
    //"land-lease": "Оренда землі",
    //collapse: "Банкрутство",
    //"scrap-metal": "Брухт",
};

const statuslist = {
    all: "Всі статуси",
    active_rectification: "Період редагування",
    active_tendering: "Прийняття заяв на участь",
    active_auction: "Аукціон",
    active_qualification: "Очікується опублікування протоколу",
    active_awarded: "Очікується підписання договору",
    unsuccessful: "Аукціон не відбувся",
    complete: "Аукціон відбувся",
    cancelled: "Аукціон відмінено",
};

const sortlist = {
    "-date": "спочатку нові",
    date: "спочатку старі",
    "-price": "спочатку дорогі",
    price: "спочатку дешеві",
};

const dgfItemClassList = {
    "06": "Земля",
    "04": "Нерухомість",
    34: "Транспорт",
    "07": "Права вимоги",
};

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

const DurationPeriodList = {
    Y: "Рік",
    M: "Місяць",
    D: "День",
};

const LPLItemTypeList = {
    otherProperty: "Інше окреме індивідуально визначене майно",
    vehicle: "Транспортний засіб",
    jointPropertyComplex: "ЄМК",
    realEstate: "Нерухоме майно",
};

export default function Layout(props) {
    const classes = useStyles();
    const [extendOpen, setExtendOpen] = React.useState(false);

    const [cat, setCat] = React.useState("dgf-english");
    const [catAnchorEl, setCatAnchorEl] = React.useState(null);

    const [status, setStatus] = React.useState("all");
    const [statusAnchorEl, setStatusAnchorEl] = React.useState(null);

    const [sort, setSort] = React.useState("-date");
    const [sortAnchorEl, setSortAnchorEl] = React.useState(null);

    const [data, setData] = React.useState({});
    const [datachange, setDataChange] = React.useState(0);
    const [searchData, setSearchData] = React.useState({
        tree: "0",
    });
    const [loaded, setLoaded] = React.useState(0);
    const [count, setCount] = React.useState(0);
    const [page, setPage] = React.useState(0);
    const [perpage, setPerPage] = React.useState(5);

    const [user, setUser] = React.useState(0);
    const [myOn, setMyOn] = React.useState(false);

    const [pulluser, setPullUser] = React.useState(0);
    const [myPullOn, setMyPullOn] = React.useState(false);
    const [myPullAuctionOn, setMyPullAuctionOn] = React.useState(false);

    const [priceFrom, setPriceFrom] = React.useState(null);
    const [priceTo, setPriceTo] = React.useState(null);

    const [quantityFrom, setQuantityFrom] = React.useState(null);
    const [quantityTo, setQuantityTo] = React.useState(null);

    const [dateFrom, setDateFrom] = React.useState(null);
    const [dateTo, setDateTo] = React.useState(null);

    const [timberSortment, setTimberSortment] = React.useState("");
    const [timberSpecies, setTimberSpecies] = React.useState("");
    const [timberClass, setTimberClass] = React.useState("");
    const [timberDiameter, setTimberDiameter] = React.useState("");
    const [timberStorage, setTimberStorage] = React.useState("");

    const [address, setAddress] = React.useState("");
    const [dgfclass, setDgfClass] = React.useState("");

    const [timberLength, setTimberLength] = React.useState("");
    const [timberProductionYear, setTimberProductionYear] = React.useState("");
    const [timberProductionQuarter, setTimberProductionQuarter] = React.useState("");

    const [bidpulldata, setBidpulldata] = React.useState([]);
    const [bidpulldatachange, setBidpulldataChange] = React.useState(0);

    const [userbidsdata, setUserbidsdata] = React.useState([]);
    const [userbidsdatachange, setUserbidsdatachange] = React.useState(0);

    const [bidmultipleformopen, setBidmultipleformopen] = React.useState(false);

    const [LPLtitle, setLPLtitle] = React.useState("");
    const [LPLRegistryId, setLPLRegistryId] = React.useState("");
    const [LPLItemType, setLPLItemType] = React.useState("");
    const [classifications, setClassifications] = React.useState("");
    const [LPLAreaFrom, setLPLAreaFrom] = React.useState(null);
    const [LPLAreaTo, setLPLAreaTo] = React.useState(null);
    const [LPLleaseDurationFrom, setLPLleaseDurationFrom] = React.useState(null);
    const [LPLleaseDurationTo, setLPLleaseDurationTo] = React.useState(null);
    const [LPLleaseDurationPeriod, setLPLleaseDurationPeriod] = React.useState("M");

    const [owner, setOwner] = React.useState("");

    const handleClickCat = (event) => {
        setCatAnchorEl(event.currentTarget);
    };

    const handleCloseCat = () => {
        setCatAnchorEl(null);
    };

    const handleClickStatus = (event) => {
        setStatusAnchorEl(event.currentTarget);
    };

    const handleCloseStatus = () => {
        setStatusAnchorEl(null);
    };

    const handleClickSort = (event) => {
        setSortAnchorEl(event.currentTarget);
    };

    const handleCloseSort = () => {
        setSortAnchorEl(null);
    };

    function encodeQueryData(data) {
        const ret = [];
        ret.push("?");
        for (let d in data) ret.push(encodeURIComponent(d) + "=" + encodeURIComponent(data[d]));
        return ret.join("&");
    }

    function handleSearch(e) {
        var v = e.target.value;
        if (v.length == 0) {
            setSearchData({});
        }
        if (v.length >= 2) {
            setSearchData({
                all: v,
            });
        }
        setDataChange(datachange + 1);
    }

    React.useEffect(() => {
        setPage(0);

        setUser(0);
        setMyOn(false);
        setPullUser(0);
        setMyPullOn(false);
        setMyPullAuctionOn(false);
        setPriceFrom(null);
        setPriceTo(null);
        setQuantityFrom(null);
        setQuantityTo(null);
        setDateFrom(null);
        setDateTo(null);
        setTimberSortment("");
        setTimberSpecies("");
        setTimberClass("");
        setTimberDiameter("");
        setTimberStorage("");
        setAddress("");
        setDgfClass("");
        setTimberLength("");
        setTimberProductionYear("");
        setTimberProductionQuarter("");
        setBidpulldata([]);
        setBidpulldataChange(0);
        setUserbidsdatachange(0);
        setBidmultipleformopen(false);
        setLPLtitle("");
        setLPLRegistryId("");
        setLPLItemType("");
        setClassifications("");
        setLPLAreaFrom(null);
        setLPLAreaTo(null);
        setLPLleaseDurationFrom(null);
        setLPLleaseDurationTo(null);
        setLPLleaseDurationPeriod("M");
    }, [cat]);

    React.useEffect(() => {
        if (props.config.PROISTEST) {
            fetch("/api/cdb3/procedures/bidpull/all?user=" + props.config.PROUSERID, {
                method: "GET",
                //body: JSON.stringify(a),
                headers: {
                    "Content-Type": "application/json",
                    //"Authorization": "Bearer " + props.app.state.userdata.token
                },
                credentials: "same-origin",
            }).then(
                function(response) {
                    if (response.status === 200) {
                        response.json().then(function(res) {
                            if (res.errors != null) {
                                console.log(res.errors);
                            } else {
                                setBidpulldata(res.data);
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
        }
    }, [bidpulldatachange]);

    React.useEffect(() => {
        if (props.config.PROISTEST && props.config.PROUSERROLE == "memb") {
            fetch("/api/cdb3/procedures/userprivatebids", {
                method: "GET",
                //body: JSON.stringify(a),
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
                            } else {
                                setUserbidsdata(res.data);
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
        }
    }, [userbidsdatachange]);

    React.useEffect(() => {
        var c = searchData;
        c["sort"] = sort;
        c["cat"] = cat;
        c["status"] = status;
        c["user"] = user;
        c["pull"] = pulluser;
        c["pricefrom"] = priceFrom;
        c["priceto"] = priceTo;
        c["quantityFrom"] = quantityFrom;
        c["quantityTo"] = quantityTo;
        c["datefrom"] = dateFrom;
        c["dateto"] = dateTo;
        if (cat == "timber") {
            c["timberSortment"] = timberSortment;
            c["timberSpecies"] = timberSpecies;
            c["timberClass"] = timberClass;
            c["timberDiameter"] = timberDiameter;
            c["timberStorage"] = timberStorage;
            c["timberLength"] = timberLength;
            c["timberProductionYear"] = timberProductionYear;
            c["timberProductionQuarter"] = timberProductionQuarter;
        } else {
            delete c["timberSortment"];
            delete c["timberSpecies"];
            delete c["timberClass"];
            delete c["timberDiameter"];
            delete c["timberStorage"];
            delete c["timberLength"];
            delete c["timberProductionYear"];
            delete c["timberProductionQuarter"];
        }
        c["address"] = address;
        c["class"] = dgfclass;
        if (cat == "legitimatePropertyLease" || cat == "legitimatePropertyLease-priorityEnglish") {
            c["LPLtitle"] = LPLtitle;
            c["LPLRegistryId"] = LPLRegistryId;
            c["LPLItemType"] = LPLItemType;
            c["classifications"] = classifications;
            c["LPLAreaFrom"] = LPLAreaFrom;
            c["LPLAreaTo"] = LPLAreaTo;
            c["LPLleaseDurationFrom"] = LPLleaseDurationFrom;
            c["LPLleaseDurationTo"] = LPLleaseDurationTo;
            c["LPLleaseDurationPeriod"] = LPLleaseDurationPeriod;
        } else {
            delete c["LPLtitle"];
            delete c["LPLRegistryId"];
            delete c["LPLItemType"];
            delete c["classifications"];
            delete c["LPLAreaFrom"];
            delete c["LPLAreaTo"];
            delete c["LPLleaseDurationFrom"];
            delete c["LPLleaseDurationTo"];
            delete c["LPLleaseDurationPeriod"];
        }
        if (owner != "") {
            c["owner"] = owner;
        }

        setSearchData(c);

        window.onbeforeunload = function() {
            alert("ldsslfjsdlfsdflsdfsdf");
        };

        setLoaded(0);
        fetch("/api/cdb3/procedures" + encodeQueryData(searchData), {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                //"Authorization": "Bearer " + props.app.state.userdata.token
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            console.log(res.errors);
                        } else {
                            console.log(res.data);
                            setData(res.data);
                            setCount(res.count);
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
                setLoaded(1);
            },
            function(error) {
                console.log(error.message); //=> String
                setLoaded(1);
            }
        );
    }, [datachange]);

    return (
        <Container component="main" maxWidth="xl">
            <CssBaseline />
            {cat == "timber" ? (
                <BidMultipleForm
                    data={data}
                    open={bidmultipleformopen}
                    setBidmultipleformopen={setBidmultipleformopen}
                    config={props.config}
                    setOpenLoader={props.setOpenLoader}
                    datachange={datachange}
                    setDataChange={setDataChange}
                    bidpulldatachange={bidpulldatachange}
                    setBidpulldataChange={setBidpulldataChange}
                />
            ) : (
                ""
            )}

            <div className={classes.searchwrap}>
                <Typography component="h1" variant="h5">
                    ProZorro.продажі (Майно)
                </Typography>
                <div className={classes.catbuttonswrap}>
                    {Object.keys(catlist).map((index) => {
                        if (
                            //(index != "legitimatePropertyLease" && index != "legitimatePropertyLease-priorityEnglish") ||
                            true ||
                            props.config.PROISTEST
                        ) {
                            return (
                                <Btn
                                    size="small"
                                    type="submit"
                                    variant={index == cat ? "contained" : "outlined"}
                                    color="primary"
                                    className={classes.btn}
                                    key={index}
                                    onClick={() => {
                                        setCat(index);
                                        setDataChange(datachange + 1);
                                    }}
                                >
                                    {catlist[index]}
                                </Btn>
                            );
                        } else {
                            return "";
                        }
                    })}
                    <Btn
                        size="small"
                        type="submit"
                        variant="outlined"
                        color="primary"
                        className={classes.btn}
                        onClick={() => {
                            props.setPage("register");
                        }}
                    >
                        Реєстр
                    </Btn>
                </div>
                <div className={classes.formwrap}>
                    <Grid container alignItems="center" spacing={3}>
                        <Grid sm={10} item>
                            <Paper component="div">
                                <Grid container spacing={1}>
                                    <Grid item>
                                        <Btn endIcon={<ExpandMoreIcon />} onClick={handleClickCat}>
                                            {catlist[cat]}
                                        </Btn>
                                        <Menu
                                            id="cat-menu"
                                            anchorEl={catAnchorEl}
                                            keepMounted
                                            open={Boolean(catAnchorEl)}
                                            onClose={handleCloseCat}
                                        >
                                            {Object.keys(catlist).map((index) => {
                                                return (
                                                    <MenuItem
                                                        key={index}
                                                        onClick={() => {
                                                            setCat(index);
                                                            setDataChange(datachange + 1);
                                                            setCatAnchorEl(null);
                                                        }}
                                                    >
                                                        {catlist[index]}
                                                    </MenuItem>
                                                );
                                            })}
                                        </Menu>
                                    </Grid>
                                    <Grid item style={{ flexGrow: 1 }}>
                                        <Grid container justify="left" alignItems="center" spacing={1}>
                                            <Grid item>
                                                <Hidden xsDown>
                                                    <Divider className={classes.divider} orientation="vertical" />
                                                </Hidden>
                                            </Grid>
                                            <Grid item>
                                                <SearchIcon color="primary" />
                                            </Grid>
                                            <Grid style={{ flexGrow: 1, textAlign: "left" }} item>
                                                <InputBase
                                                    fullWidth
                                                    className={classes.input}
                                                    placeholder="Найменування або номер аукціону..."
                                                    inputProps={{
                                                        "aria-label": "search google maps",
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.keyCode == 13) {
                                                            console.log("value", e.target.value);
                                                        }
                                                    }}
                                                    onChange={handleSearch}
                                                />
                                            </Grid>
                                            <Grid item>
                                                <Hidden xsDown>
                                                    <Divider className={classes.divider} orientation="vertical" />
                                                </Hidden>
                                            </Grid>
                                        </Grid>
                                    </Grid>
                                    <Grid item>
                                        <Btn endIcon={<ExpandMoreIcon />} onClick={handleClickStatus}>
                                            {statuslist[status]}
                                        </Btn>
                                        <Menu
                                            id="status-menu"
                                            anchorEl={statusAnchorEl}
                                            keepMounted
                                            open={Boolean(statusAnchorEl)}
                                            onClose={handleCloseStatus}
                                        >
                                            {Object.keys(statuslist).map((index) => {
                                                return (
                                                    <MenuItem
                                                        key={index}
                                                        onClick={() => {
                                                            setStatus(index);
                                                            setStatusAnchorEl(null);
                                                            setDataChange(datachange + 1);
                                                        }}
                                                    >
                                                        {statuslist[index]}
                                                    </MenuItem>
                                                );
                                            })}
                                        </Menu>
                                    </Grid>
                                </Grid>
                            </Paper>
                        </Grid>
                        <Grid sm={2} item>
                            <Grid container spacing={1}>
                                <Grid sm={9} item>
                                    <Btn
                                        onClick={() => {
                                            setDataChange(datachange + 1);
                                        }}
                                        variant="contained"
                                        color="primary"
                                        className={classes.submit}
                                        fullWidth
                                        size="large"
                                    >
                                        Пошук
                                    </Btn>
                                </Grid>
                                <Grid sm={3} item>
                                    <Btn
                                        variant="outlined"
                                        color="primary"
                                        className={classes.submit}
                                        fullWidth
                                        onClick={() => {
                                            setExtendOpen(!extendOpen);
                                        }}
                                        size="large"
                                    >
                                        {extendOpen ? <RemoveIcon /> : <AddIcon />}
                                    </Btn>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </div>
                <div style={{ display: extendOpen ? "block" : "none" }} className={classes.extendformwrap}>
                    <Grid container spacing={3}>
                        {/*<Grid xs={4} item>
                            {[><TextField
                                margin="normal"
                                fullWidth
                                id="lastname"
                                label="Класифікатор"
                                name="lastname"
                                disabled
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                aria-label="toggle password visibility"
                                                //onClick={handleClickShowPassword}
                                                //onMouseDown={handleMouseDownPassword}
                                            >
                                                <AddIcon />
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            /><]}
                            {[><TextField margin="normal" fullWidth id="lastname" label="Ідентифікатор" name="lastname" /><]}
                            {[><FormControl fullWidth>
                                <InputLabel htmlFor="status-helper">Тип процедури</InputLabel>
                                <Select
                                //value={formdata.status}
                                //onChange={handleChange}
                                //error={(formdataerrs.status == '') ? false : true}
                                //input={<Input name="status" id="status-helper" />}
                                >
                                    <MenuItem value="">
                                        <em>None</em>
                                    </MenuItem>
                                    <MenuItem value="draft">Організатор торгів/Ліквідатор</MenuItem>
                                    <MenuItem value="draft">Учасник торгів (фізична особа)</MenuItem>
                                    <MenuItem value="draft">Учасник торгів (юридична особа)</MenuItem>
                                    <MenuItem value="draft">Учасник торгів (фізична особа підприємець)</MenuItem>
                                    <MenuItem value="draft">Учасник торгів (фінансова компанія)</MenuItem>
                                </Select>
                                {[>
                                <FormHelperText style={{color:"red"}}>
                                    {formdataerrs.status}
                                </FormHelperText>
                                    <]}
                            </FormControl><]}
                        </Grid>*/}
                        <Grid sm={6} item>
                            <Grid container spacing={2}>
                                <Grid sm={6} xs={12} item>
                                    <TextField
                                        onChange={(e) => {
                                            setPriceFrom(e.target.value);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.keyCode == 13) {
                                                setDataChange(datachange + 1);
                                            }
                                        }}
                                        value={priceFrom}
                                        margin="normal"
                                        fullWidth
                                        id="lastname"
                                        label="Ціна від"
                                        name="lastname"
                                    />
                                </Grid>
                                <Grid sm={6} xs={12} item>
                                    <TextField
                                        onChange={(e) => {
                                            setPriceTo(e.target.value);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.keyCode == 13) {
                                                setDataChange(datachange + 1);
                                            }
                                        }}
                                        value={priceTo}
                                        margin="normal"
                                        fullWidth
                                        id="lastname"
                                        label="Ціна до"
                                        name="lastname"
                                    />
                                </Grid>
                                <Grid sm={12} xs={12} item>
                                    <TextField
                                        onChange={(e) => {
                                            setOwner(e.target.value);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.keyCode == 13) {
                                                setDataChange(datachange + 1);
                                            }
                                        }}
                                        value={owner}
                                        margin="normal"
                                        fullWidth
                                        id="lastname"
                                        label="Організатор (ЄДРПОУ, назва)"
                                        name="lastname"
                                    />
                                </Grid>
                            </Grid>
                        </Grid>
                        <Grid sm={6} item>
                            <Grid container spacing={2}>
                                <Grid sm={6} xs={12} item>
                                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                        <DatePicker
                                            margin="normal"
                                            label="Період аукціону від"
                                            fullWidth
                                            ampm={false}
                                            autoOk={true}
                                            //inputVariant="outlined"
                                            //value={null}
                                            value={dateFrom}
                                            onChange={(date) => {
                                                setDateFrom(date.toISOString());
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                            InputProps={{
                                                endAdornment: (
                                                    <ClearIcon
                                                        onClick={(e) => {
                                                            setDateFrom(null);
                                                        }}
                                                        style={{ cursor: "pointer" }}
                                                    />
                                                ),
                                            }}
                                            format="yyyy/MM/dd HH:mm"
                                            cancelLabel="Відміна"
                                        />
                                    </MuiPickersUtilsProvider>
                                </Grid>
                                <Grid sm={6} xs={12} item>
                                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                        <DatePicker
                                            margin="normal"
                                            label="Період аукціону до"
                                            fullWidth
                                            ampm={false}
                                            autoOk={true}
                                            //inputVariant="outlined"
                                            //value={null}
                                            value={dateTo}
                                            onChange={(date) => {
                                                setDateTo(date.toISOString());
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                            InputProps={{
                                                endAdornment: (
                                                    <ClearIcon
                                                        onClick={(e) => {
                                                            setDateTo(null);
                                                        }}
                                                        style={{ cursor: "pointer" }}
                                                    />
                                                ),
                                            }}
                                            format="yyyy/MM/dd HH:mm"
                                            cancelLabel="Відміна"
                                        />
                                    </MuiPickersUtilsProvider>
                                </Grid>
                                <Grid sm={6} xs={12} item>
                                    <TextField
                                        onChange={(e) => {
                                            setQuantityFrom(e.target.value);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.keyCode == 13) {
                                                setDataChange(datachange + 1);
                                            }
                                        }}
                                        value={quantityFrom}
                                        margin="normal"
                                        fullWidth
                                        id="quantityFrom"
                                        label="Кількість від"
                                        name="quantityFrom"
                                    />
                                </Grid>
                                <Grid sm={6} xs={12} item>
                                    <TextField
                                        onChange={(e) => {
                                            setQuantityTo(e.target.value);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.keyCode == 13) {
                                                setDataChange(datachange + 1);
                                            }
                                        }}
                                        value={quantityTo}
                                        margin="normal"
                                        fullWidth
                                        id="quantityTo"
                                        label="Кількість до"
                                        name="quantityTo"
                                    />
                                </Grid>
                                {/*Організатор (ЄДРПОУ, назва)*/}
                            </Grid>
                            {/*<TextField margin="normal" fullWidth id="lastname" label="Місто / Регіон / Індекс" name="lastname" />*/}
                        </Grid>
                        {cat == "dgf-english" || cat == "dgf-dutch" ? (
                            <Grid xs={12} item>
                                <Grid container spacing={2} style={{ borderTop: "1px solid #ccc", marginTop: "1em" }}>
                                    <Grid xs={12} sm={4} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Адреса, місто або область"
                                            name="lastname"
                                            onChange={(e) => {
                                                setAddress(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                            value={address}
                                        />
                                    </Grid>
                                    <Grid xs={12} sm={4} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Клас активу"
                                            select
                                            value={dgfclass}
                                            onChange={(e) => {
                                                setDgfClass(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        >
                                            <MenuItem value={""}>{"Не визначено"}</MenuItem>
                                            {Object.keys(dgfItemClassList).map((index) => {
                                                return (
                                                    <MenuItem key={index} value={index}>
                                                        {dgfItemClassList[index]}
                                                    </MenuItem>
                                                );
                                            })}
                                        </TextField>
                                    </Grid>
                                </Grid>
                            </Grid>
                        ) : (
                            ""
                        )}
                        {cat == "timber" ? (
                            <Grid xs={12} item>
                                <Grid container spacing={2} style={{ borderTop: "1px solid #ccc", marginTop: "1em" }}>
                                    <Grid sm={3} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Сортамент"
                                            select
                                            value={timberSortment}
                                            onChange={(e) => {
                                                setTimberSortment(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        >
                                            <MenuItem value={""}>{"Не визначено"}</MenuItem>
                                            {Object.keys(timberSortmentList).map((index) => {
                                                return (
                                                    <MenuItem key={index} value={index}>
                                                        {timberSortmentList[index].uk_UA}
                                                    </MenuItem>
                                                );
                                            })}
                                        </TextField>
                                    </Grid>
                                    <Grid sm={3} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Порода"
                                            select
                                            name="lastname"
                                            value={timberSpecies}
                                            onChange={(e) => {
                                                setTimberSpecies(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        >
                                            <MenuItem value={""}>{"Не визначено"}</MenuItem>
                                            {Object.keys(timberSpeciesList).map((index) => {
                                                return (
                                                    <MenuItem key={index} value={index}>
                                                        {timberSpeciesList[index].uk_UA}
                                                    </MenuItem>
                                                );
                                            })}
                                        </TextField>
                                    </Grid>
                                    <Grid sm={3} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Клас якості"
                                            select
                                            name="lastname"
                                            value={timberClass}
                                            onChange={(e) => {
                                                setTimberClass(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        >
                                            <MenuItem value={""}>{"Не визначено"}</MenuItem>
                                            {Object.keys(timberClassList).map((index) => {
                                                return (
                                                    <MenuItem key={index} value={index}>
                                                        {timberClassList[index].uk_UA}
                                                    </MenuItem>
                                                );
                                            })}
                                        </TextField>
                                    </Grid>
                                    <Grid sm={3} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Група діаметрів"
                                            select
                                            name="lastname"
                                            value={timberDiameter}
                                            onChange={(e) => {
                                                setTimberDiameter(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        >
                                            <MenuItem value={""}>{"Не визначено"}</MenuItem>
                                            {Object.keys(timberDiameterList).map((index) => {
                                                return (
                                                    <MenuItem key={index} value={index}>
                                                        {timberDiameterList[index].uk_UA}
                                                    </MenuItem>
                                                );
                                            })}
                                        </TextField>
                                    </Grid>
                                    <Grid sm={3} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Довжина"
                                            name="lastname"
                                            value={timberLength}
                                            onChange={(e) => {
                                                setTimberLength(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        />
                                    </Grid>
                                    <Grid sm={3} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Склад"
                                            select
                                            name="lastname"
                                            value={timberStorage}
                                            onChange={(e) => {
                                                setTimberStorage(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        >
                                            <MenuItem value={""}>{"Не визначено"}</MenuItem>
                                            {Object.keys(timberStorageList).map((index) => {
                                                return (
                                                    <MenuItem key={index} value={index}>
                                                        {timberStorageList[index].uk_UA}
                                                    </MenuItem>
                                                );
                                            })}
                                        </TextField>
                                    </Grid>
                                    <Grid sm={3} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Рік заготівлі"
                                            name="lastname"
                                            value={timberProductionYear}
                                            onChange={(e) => {
                                                setTimberProductionYear(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        />
                                    </Grid>
                                    <Grid sm={3} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Квартал заготівлі"
                                            name="lastname"
                                            value={timberProductionQuarter}
                                            onChange={(e) => {
                                                setTimberProductionQuarter(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                            </Grid>
                        ) : (
                            ""
                        )}
                        {cat == "legitimatePropertyLease" || cat == "legitimatePropertyLease-priorityEnglish" ? (
                            <Grid xs={12} item>
                                <Grid container spacing={2} style={{ borderTop: "1px solid #ccc", marginTop: "1em" }}>
                                    <Grid sm={4} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Ключове слово, назва/опис обʼєкта"
                                            name="registrykeyword"
                                            value={LPLtitle}
                                            onChange={(e) => {
                                                setLPLtitle(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Iдентифікатор об’єкта"
                                            name="registryId"
                                            value={LPLRegistryId}
                                            onChange={(e) => {
                                                setLPLRegistryId(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        />
                                    </Grid>
                                    <Grid sm={4} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Місцезнаходження об’єкта (область, місто)"
                                            name="address"
                                            value={address}
                                            onChange={(e) => {
                                                setAddress(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Назва класифікатора"
                                            name="classifications"
                                            value={classifications}
                                            onChange={(e) => {
                                                setClassifications(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        />
                                    </Grid>
                                    <Grid sm={4} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Тип об’єкта (майна)"
                                            name="itemType"
                                            onChange={(e) => {
                                                setLPLItemType(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                            value={LPLItemType}
                                            select
                                        >
                                            <MenuItem value={""}>{"Не визначено"}</MenuItem>
                                            {Object.keys(LPLItemTypeList).map((index) => {
                                                return (
                                                    <MenuItem key={index} value={index}>
                                                        {LPLItemTypeList[index]}
                                                    </MenuItem>
                                                );
                                            })}
                                        </TextField>
                                        {/*
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Площа об'єкта від"
                                            name="areafrom"
                                            value={LPLAreaFrom}
                                            onChange={(e) => {
                                                setLPLAreaFrom(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Площа об'єкта до"
                                            name="areato"
                                            value={LPLAreaTo}
                                            onChange={(e) => {
                                                setLPLAreaTo(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        />
                                        */}
                                    </Grid>
                                </Grid>
                                <Grid container spacing={2}>
                                    <Grid sm={4} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Строк оренди від"
                                            name="durationfrom"
                                            value={LPLleaseDurationFrom}
                                            onChange={(e) => {
                                                setLPLleaseDurationFrom(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        />
                                    </Grid>
                                    <Grid sm={4} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Строк оренди до"
                                            name="durationto"
                                            value={LPLleaseDurationTo}
                                            onChange={(e) => {
                                                setLPLleaseDurationTo(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                        />
                                    </Grid>
                                    <Grid sm={4} xs={12} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            label="Строк оренди за"
                                            name="itemType"
                                            value={LPLleaseDurationPeriod}
                                            onChange={(e) => {
                                                setLPLleaseDurationPeriod(e.target.value);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    setDataChange(datachange + 1);
                                                }
                                            }}
                                            select
                                        >
                                            {Object.keys(DurationPeriodList).map((index) => {
                                                return (
                                                    <MenuItem key={index} value={index}>
                                                        {DurationPeriodList[index]}
                                                    </MenuItem>
                                                );
                                            })}
                                        </TextField>
                                    </Grid>
                                </Grid>
                            </Grid>
                        ) : (
                            ""
                        )}
                    </Grid>
                    <br />
                    <Btn
                        size="small"
                        variant="outlined"
                        color="default"
                        className={classes.usractionbtn}
                        onClick={() => {
                            var url = "/api/cdb3/procedures" + encodeQueryData(searchData) + "&export=1";
                            window.open(url);
                        }}
                    >
                        Експорт результатів пошуку
                    </Btn>
                </div>
            </div>
            <div className={classes.listfilters}>
                <Grid container>
                    <Grid sm={4} item>
                        <Typography className={classes.small} component="b">
                            {loaded == 0 ? (
                                <span>
                                    <CircularProgress color="inherit" size={20} /> {"пошук ..."}
                                </span>
                            ) : (
                                "Знайдено: " + count + " оголошень"
                            )}
                        </Typography>
                        {cat == "railwayCargo" ? (
                            <Btn
                                size="small"
                                variant="outlined"
                                color="primary"
                                onClick={() => {
                                    window.open("https://drive.google.com/file/d/184809TEMg7QcDSj8cpOQ2KG3Y2bQ0vA4/view");
                                }}
                            >
                                Регламент
                            </Btn>
                        ) : (
                            ""
                        )}
                        {/*<Btn
                            size="small"
                            type="submit"
                            variant="outlined"
                            color="primary"
                            className={classes.submit}
                            startIcon={<MailIcon />}
                            disabled
                        >
                            Підписатися на фільтр
                        </Btn>*/}
                    </Grid>
                    <Grid sm={8} className={classes.right} item>
                        {props.config.PROUSERROLE == "admin" ? (
                            <Btn
                                size="small"
                                variant="outlined"
                                color="primary"
                                className={classes.usractionbtn}
                                onClick={() => {
                                    props.setPage("bids");
                                }}
                            >
                                Пропозиції майданчика
                            </Btn>
                        ) : (
                            ""
                        )}
                        {props.config.PROUSERROLE == "org" &&
                            (props.config.PROUSERPERMISIONS.can_uzlease || props.config.PROUSERPERMISIONS.can_forest) ? (
                            <Btn
                                size="small"
                                variant="outlined"
                                color="primary"
                                className={classes.usractionbtn}
                                onClick={() => {
                                    props.setPage("selectform");
                                }}
                            >
                                Додати аукціон
                            </Btn>
                        ) : (
                            ""
                        )}
                        {props.config.PROUSERROLE == "memb" && cat == "timber" ? (
                            <Btn
                                size="small"
                                variant={myPullAuctionOn ? "contained" : "outlined"}
                                color="primary"
                                className={classes.usractionbtn}
                                onClick={() => {
                                    setMyPullOn(false);
                                    if (myPullAuctionOn === false) {
                                        setUser(props.config.PROUSERID);
                                        setMyPullAuctionOn(true);
                                        setStatus("active_auction");
                                        var c = searchData;
                                        c["limit"] = 100;
                                        setSearchData(c);
                                    } else {
                                        setUser(0);
                                        setMyPullAuctionOn(false);
                                        setStatus("all");
                                        var c = searchData;
                                        c["limit"] = 5;
                                        setSearchData(c);
                                    }
                                    setDataChange(datachange + 1);
                                }}
                            >
                                Перебіг аукціонів
                            </Btn>
                        ) : (
                            ""
                        )}
                        {props.config.PROUSERROLE == "memb" && cat == "timber" && myPullOn ? (
                            <Btn
                                size="small"
                                variant="outlined"
                                color="secondary"
                                className={classes.usractionbtn}
                                onClick={() => {
                                    setBidmultipleformopen(true);
                                }}
                            >
                                Подати заявки
                            </Btn>
                        ) : (
                            ""
                        )}
                        {props.config.PROUSERROLE == "memb" && cat == "timber" ? (
                            <Btn
                                size="small"
                                variant={myPullOn ? "contained" : "outlined"}
                                color="primary"
                                className={classes.usractionbtn}
                                onClick={() => {
                                    setMyPullAuctionOn(false);
                                    if (myPullOn === false) {
                                        setPullUser(props.config.PROUSERID);
                                        setMyPullOn(true);
                                        setStatus("active_tendering");
                                    } else {
                                        setPullUser(0);
                                        setMyPullOn(false);
                                        setStatus("all");
                                    }
                                    setDataChange(datachange + 1);
                                }}
                            >
                                Пул заявок
                            </Btn>
                        ) : (
                            ""
                        )}
                        {props.config.PROUSERROLE == "memb" || props.config.PROUSERROLE == "org" ? (
                            <Btn
                                size="small"
                                variant={myOn ? "contained" : "outlined"}
                                color="primary"
                                className={classes.usractionbtn}
                                onClick={() => {
                                    if (myOn === false) {
                                        setUser(props.config.PROUSERID);
                                        setMyOn(true);
                                    } else {
                                        setUser(0);
                                        setMyOn(false);
                                    }
                                    setDataChange(datachange + 1);
                                }}
                            >
                                {props.config.PROUSERROLE == "memb" ? "Мої заявки" : "Мої аукціони"}
                            </Btn>
                        ) : (
                            ""
                        )}
                        {props.config.PROUSERROLE == "org" ? (
                            <Btn
                                className={classes.usractionbtn}
                                size="small"
                                variant="outlined"
                                color="default"
                                onClick={() => {
                                    props.setPage("drafts");
                                }}
                            >
                                Мої чернетки
                            </Btn>
                        ) : (
                            ""
                        )}
                        <Typography className={classes.small} component="b">
                            Сортувати
                        </Typography>
                        <Btn
                            size="small"
                            type="submit"
                            variant="outlined"
                            color="secondary"
                            className={classes.submit}
                            endIcon={<ExpandMoreIcon />}
                            onClick={handleClickSort}
                        >
                            {sortlist[sort]}
                        </Btn>
                        <Menu id="sort-menu" anchorEl={sortAnchorEl} keepMounted open={Boolean(sortAnchorEl)} onClose={handleCloseSort}>
                            {Object.keys(sortlist).map((index) => {
                                return (
                                    <MenuItem
                                        key={index}
                                        onClick={() => {
                                            var c = searchData;
                                            c["sort"] = index;
                                            setSearchData(c);
                                            setSort(index);
                                            setDataChange(datachange + 1);
                                            setSortAnchorEl(null);
                                        }}
                                    >
                                        {sortlist[index]}
                                    </MenuItem>
                                );
                            })}
                        </Menu>
                    </Grid>
                </Grid>
            </div>
            <div className={classes.list}>
                {data != null && data.length > 0 ? (
                    Object.keys(data).map((index) => {
                        return (
                            <AuctionMini
                                index={index}
                                data={data}
                                setPage={props.setPage}
                                config={props.config}
                                bidpulldata={bidpulldata}
                                bidpulldatachange={bidpulldatachange}
                                setBidpulldataChange={setBidpulldataChange}
                                datachange={datachange}
                                setDataChange={setDataChange}
                                myPullAuctionOn={myPullAuctionOn}
                                userbidsdata={userbidsdata}
                                setUserbidsdata={setUserbidsdata}
                                userbidsdatachange={userbidsdatachange}
                                setUserbidsdatachange={setUserbidsdatachange}
                            />
                        );
                    })
                ) : (
                    <div>Результатів не знайдено</div>
                )}
            </div>
            <div className={classes.paginationwrap}>
                <TablePagination
                    className={classes.pagination}
                    component="nav"
                    rowsPerPageOptions={[5, 10, 25]}
                    //labelRowsPerPage="Елементів на сторінку"
                    labelRowsPerPage=" "
                    page={page}
                    rowsPerPage={perpage}
                    count={count}
                    onChangePage={(e, p) => {
                        var c = searchData;
                        c["offset"] = p * perpage;
                        setSearchData(c);
                        setDataChange(datachange + 1);
                        setPage(p);
                    }}
                    onChangeRowsPerPage={(e) => {
                        setPerPage(e.target.value);
                        var c = searchData;
                        c["limit"] = e.target.value;
                        setSearchData(c);
                        setDataChange(datachange + 1);
                    }}
                />
            </div>
            <Grid container className={classes.footer}>
                <Grid sm={6} item>
                    © PolonEX 2020. Всі права захищені.
                </Grid>
                <Grid sm={6} className={classes.footer_links} item>
                    <Link href="#">Регламент</Link>
                    <Link href="#">Договір оферти</Link>
                    <Link href="#">Умови використання</Link>
                    <Link href="#">Політика конфіденційності</Link>
                </Grid>
            </Grid>
        </Container>
    );
}
