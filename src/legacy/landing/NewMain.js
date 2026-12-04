import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import { makeStyles } from "@material-ui/core/styles";
import Container from "@material-ui/core/Container";
import Btn from "../components/Btn.js";

import Paper from "@material-ui/core/Paper";
import InputBase from "@material-ui/core/InputBase";
import SearchIcon from "@material-ui/icons/Search";
import Divider from "@material-ui/core/Divider";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import TablePagination from "@material-ui/core/TablePagination";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import AuctionMini from "../components/AuctionMini.js";
import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DatePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";
import BidMultipleForm from "../auction/BidMultipleForm.js";
import Hidden from "@material-ui/core/Hidden";
//import { useTheme } from "@material-ui/core/styles";
//import useMediaQuery from "@material-ui/core/useMediaQuery";
import CircularProgress from "@material-ui/core/CircularProgress";
import ClearIcon from "@material-ui/icons/Clear";
import StarBorderIcon from "@material-ui/icons/StarBorder";
import TreeSelect from "../components/TreeSelect.js";
import Checkbox from "@material-ui/core/Checkbox";
import ListItemText from "@material-ui/core/ListItemText";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import Skeleton from "@material-ui/lab/Skeleton";
import Autocomplete from "@material-ui/lab/Autocomplete";

import MuiAlert from "@material-ui/lab/Alert";

const useStyles = makeStyles((theme) => ({
    "@global": {
        //        body: {
        //            backgroundColor: theme.palette.common.white,
        //            fontFamily: "TTNorms-Medium",
        //        },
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
        backgroundColor: "#f8f9fc",
        textAlign: "center",
        padding: "3em 2em",
        borderRadius: "1em",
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
    btn: {
        marginLeft: "0.5em",
        marginBottom: "0.5em",
    },
    logoimg: {
        width: "200px",
    },
    logoimgbig: {
        width: "450px",
    },
    logotxt: {
        fontSize: "1.4em",
        color: "#6d76e9",
    },
    sidebar: {
        backgroundColor: "#fff",
        borderRadius: "0.75em",
        padding: "0.75em",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        "& .MuiAccordion-root": {
            boxShadow: "none",
            "&:before": {
                display: "none",
            },
        },
        "& .MuiAccordionSummary-root": {
            minHeight: "40px",
            "&.Mui-expanded": {
                minHeight: "40px",
            },
        },
        "& .MuiAccordionSummary-content": {
            margin: "8px 0",
            "&.Mui-expanded": {
                margin: "8px 0",
            },
        },
        "& .MuiAccordionDetails-root": {
            padding: "0 8px 12px",
        },
    },
    widePopper: {
        minWidth: "40vw",
    },
    widePaper: {
        marginLeft: "3em",
        boxShadow:
            "0 11px 15px -7px rgba(0,0,0,0.2), " +
            "0 24px 38px 3px rgba(0,0,0,0.14), " +
            "0 9px 46px 8px rgba(0,0,0,0.12)",
    },
}));

const RWObjectNameList = {
    "": "Всі полігони",
    "Станції РФ «Львівська залізниця» АТ «Укрзалізниця»": "Станції РФ «Львівська залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Одеська залізниця» АТ «Укрзалізниця»": "Станції РФ«Одеська залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Придніпровська залізниця» АТ «Укрзалізниця»": "Станції РФ«Придніпровська залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Південно-Західна залізниця» АТ «Укрзалізниця»": "Станції РФ«Південно-Західна залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Південна залізниця» АТ «Укрзалізниця»": "Станції РФ«Південна залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Донецька залізниця» АТ «Укрзалізниця»": "Станції РФ«Донецька залізниця» АТ «Укрзалізниця»",
    "УЗ та треті країни": "УЗ та треті країни",
    УЗ: "УЗ",
};

const wagonSpeciesList = [
    { key: "", value: "Всі коди" },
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

const catlist = {
    all: "Всі типи",
    simpleSell: "Спрощена процедура",
    dgf: "ФГВФО",
    armaProperty: "АРМА",
    sanctionedAssets: "Продаж санкційного майна",
    legitimatePropertyLease: "Оренда ЗУ",
    "legitimatePropertyLease-priorityEnglish": "Оренда ЗУ (переважне право)",
    landRental: "Оренда землі",
    landSell: "Продаж землі",
    "landSell-priorityEnglish": "Продаж землі (переважне право)",
    landArrested: "Арештована земля",
    railwayCargo: "Оренда УЗ",
    smallPrivatization: "Мала приватизація",
    largePrivatization: "Велика приватизація",
    basicSell: "Продаж майна",
    bankRuptcy: "Банкрутство",
    nonperformingLoans: "Кредити",
    regulationsPropertyLease: "Оренда регламент",
    commercialPropertyLease: "Комерційна оренда",
    alienation: "Відчуження  майна",
    commercialSell: "Комерційні торги",
    //"dgf-dutch": "ФГВФО (голландський)",
    subsoil: "Геонадра",
    //renewables: "Зелена Енергетика",
    timber: "Ліс",
    //cdb2sell: "Продаж майна",
    //propertyLease: "Оренда регламент",
    //sellout: "Мала приватизація",
    //sale: "Майно",
    //lease: "Оренда",
    //realestate: "Нерухомість",
    //"small-scale-privatization": "Мала приватизація",
    //"land-lease": "Оренда землі",
    //collapse: "Банкрутство",
    //"scrap-metal": "Брухт",
};


const regpages = {
    register: "Реєстр",
    assets: "Реєстр МП",
    execution: "Контрактинг МП",
    announcements: "Інформаційні повідомлення МП",
    redemption: "Пріоритетний викуп МП",
    assetsLarge: "Реєстр ВП",
    executionLarge: "Контрактинг ВП",
    announcementsLarge: "Інформаційні повідомлення ВП",
    redemptionLarge: "Пріоритетний викуп ВП",
};

const statuslist = {
    all: "Всі статуси",
    active_rectification: "Редагування доступне",
    active_tendering: "Прийняття заяв на участь",
    active_auction: "Аукціон",
    active_qualification: "Очікується опублікування протоколу",
    active_awarded: "Очікується підписання договору",
    pending_payment: "Очікується сплата до бюджету",
    pending_admission: "Аукціон завершено. Очікується виконання умов договору",
    unsuccessful: "Аукціон не відбувся",
    //complete: "Аукціон відбувся",
    complete: "Аукціон завершено. Договір підписано",
    cancelled: "Аукціон відмінено",
};

const DurationPeriodList = {
    Y: "Рік",
    M: "Місяць",
    D: "День",
};

const sortlist = {
    "-date": "спочатку нові",
    date: "спочатку старі",
    "-price": "спочатку дорогі",
    price: "спочатку дешеві",
    mod: "останні оновлені",
};

const dgfItemClassList = {
    "LandProps": "Земля",
    "RealEstateProps": "Нерухомість",
    "VehicleProps": "Транспорт",
    "JointPropertyComplexProps": "Єдиний майновий комплекс",
    "DemandProps": "Права вимоги", //07
};

const subcatList = {
    "english": "Англійський",
    "dutch": "Голландський",
    "multiAwards": "Мультиавард",
    "priorityEnglish": "Переважне право",
    "withoutAuction": "Викуп",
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

const LPLItemTypeList = {
    otherProperty: "Інше окреме індивідуально визначене майно",
    vehicle: "Транспортний засіб",
    jointPropertyComplex: "ЄМК",
    realEstate: "Нерухоме майно",
};

const MenuItemWithCheck = (props) => {
    const index = props.index;
    const status = props.status.split(",");
    const [checked, setChecked] = React.useState(false);

    React.useEffect(() => {
        if (status.indexOf(index) > -1) {
            setChecked(true);
        }
    }, [props.status]);

    return (
        <MenuItem
            key={index}
            disabled={index == "all"}
            onClick={() => {
                var tmp = status;
                if (tmp[0] == "") {
                    tmp = tmp.slice(1);
                }
                if (status.indexOf(index) > -1) {
                    const i = status.indexOf(index);
                    tmp.splice(i, 1);
                    setChecked(false);
                } else {
                    tmp.push(index);
                    setChecked(true);
                }
                props.updateSearchData({ status: tmp.join() });
                props.setDataChange(prev => prev + 1);
            }}
        >
            <Checkbox checked={checked} />
            <ListItemText primary={statuslist[index]} />
        </MenuItem>
    );
};

const StatusSelectFormater = (props) => {
    var status = props.status.split(",");
    if (status[0] == "") {
        status = status.slice(1);
    }
    if (Object.keys(status).length == 0) {
        return <>Всі статуси</>;
    } else if (Object.keys(status).length == 1) {
        return <>{statuslist[status[0]]}</>;
    } else {
        return <>{`Обрано ${Object.keys(status).length} статуси`}</>;
    }
};

const CatSelectFormater = (props) => {
    var cat = (props.cat || "").split(",");
    if (cat[0] == "") {
        cat = cat.slice(1);
    }
    if (Object.keys(cat).length == 0) {
        return <>Всі типи</>;
    } else if (Object.keys(cat).length == 1) {
        return <>{catlist[cat[0]]}</>;
    } else {
        return <>{`Обрано ${Object.keys(cat).length} типи`}</>;
    }
};

const CatMenuItemWithCheck = (props) => {
    const index = props.index;
    const cat = (props.cat || "").split(",");
    if (cat[0] == "") { cat.shift(); }
    const [checked, setChecked] = React.useState(false);

    React.useEffect(() => {
        if (index == "all") {
            setChecked(props.cat == "all");
        } else if (cat.indexOf(index) > -1) {
            setChecked(true);
        } else {
            setChecked(false);
        }
    }, [props.cat]);

    if (index == "commercialSell") {
        return (
            <MenuItem key={index} onClick={() => { window.location = "https://polonex.com.ua/site/cdb3/auctions"; }}>
                <ListItemText primary={catlist[index]} />
            </MenuItem>
        );
    }

    return (
        <MenuItem
            key={index}
            onClick={() => {
                if (index == "all") {
                    props.updateSearchData({ cat: "all" });
                    props.setDataChange(prev => prev + 1);
                    return;
                }
                var tmp = (props.cat || "").split(",");
                if (tmp[0] == "") { tmp = tmp.slice(1); }
                var allIdx = tmp.indexOf("all");
                if (allIdx > -1) tmp.splice(allIdx, 1);
                var idx = tmp.indexOf(index);
                if (idx > -1) {
                    tmp.splice(idx, 1);
                } else {
                    tmp.push(index);
                }
                props.updateSearchData({ cat: tmp.length === 0 ? "all" : tmp.join() });
                props.setDataChange(prev => prev + 1);
            }}
        >
            <Checkbox checked={checked} />
            <ListItemText primary={catlist[index]} />
        </MenuItem>
    );
};

export default function Layout(props) {
    const classes = useStyles();
    const [searchData, setSearchData] = React.useState({
        sort: "-date",
        cat: "all",
        //tree: "0",
    });

    const updateSearchData = (updatedValue) => {
        setSearchData((searchData) => ({
            ...searchData,
            ...updatedValue,
        }));
    };

    const handleChange = React.useCallback(({ target: { value, name, type } }) => {
        console.log(value, name, type);
        const tmp = {};
        if ((name != "all" && value == 0) || value == "") {
            deleteSearchData(name);
        } else {
            tmp[name] = value;
            updateSearchData(tmp);
        }
    }, []);

    const deleteSearchData = (item) => {
        let copiedData = { ...searchData };
        delete copiedData[item];
        setSearchData((searchData) => ({
            ...copiedData,
        }));
    };

    const deleteManySearchData = (items) => {
        let copiedData = { ...searchData };

        items.map((index) => {
            console.log("DELETE ", index);
            delete copiedData[index];
        });

        console.log("RES", copiedData);

        setSearchData((searchData) => ({
            ...copiedData,
        }));
    };


    const [cat2, setCat2] = React.useState("all");
    const [subcat, setSubCat] = React.useState("");

    //const [cat, setCat] = React.useState("simpleSell");
    const [catAnchorEl, setCatAnchorEl] = React.useState(null);

    const [statusAnchorEl, setStatusAnchorEl] = React.useState(null);

    const [sort, setSort] = React.useState("-date");
    const [sortAnchorEl, setSortAnchorEl] = React.useState(null);

    const [data, setData] = React.useState({});
    const [datachange, setDataChange] = React.useState(0);
    const [init, setInit] = React.useState(0);
    const [loaded, setLoaded] = React.useState(0);
    const [count, setCount] = React.useState(0);
    const [page, setPage] = React.useState(0);
    const [perpage, setPerPage] = React.useState(10);

    const [myOn, setMyOn] = React.useState(false);

    const [myPullOn, setMyPullOn] = React.useState(false);
    const [myPullAuctionOn, setMyPullAuctionOn] = React.useState(false);


    const [bidpulldata, setBidpulldata] = React.useState([]);
    const [bidpulldatachange, setBidpulldataChange] = React.useState(0);

    const [userbidsdata, setUserbidsdata] = React.useState([]);
    const [userbidsdatachange, setUserbidsdatachange] = React.useState(0);

    const [bidmultipleformopen, setBidmultipleformopen] = React.useState(false);

    const [LPLItemType, setLPLItemType] = React.useState("");

    const [fav, setFav] = React.useState(0);
    const [favIds, setFavIds] = React.useState([]);
    const favIdsRef = React.useRef([]);
    const [orgList, setOrgList] = React.useState([]);
    const [localityList, setLocalityList] = React.useState([]);
    const [ownerInput, setOwnerInput] = React.useState("");
    const [localityInput, setLocalityInput] = React.useState("");

    const stripOrgSuffix = (str) => (str || "").replace(/\s*\(\d+\)$/, "");

    const [orgLoading, setOrgLoading] = React.useState(false);
    const [localityLoading, setLocalityLoading] = React.useState(false);

    const priceTimer = React.useRef(null);
    const quantityTimer = React.useRef(null);
    const orgTimer = React.useRef(null);
    const locTimer = React.useRef(null);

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

    const catlist2 = {
        all: {
            title: "Всі аукціони",
            filter: {
                sort: "-date",
                cat: "all",
            },
        },
        arma: {
            title: "АРМА",
            filter: {
                sort: "-date",
                cat: "armaProperty",
            },
        },
        dgf: {
            title: "Майно банків",
            filter: {
                sort: "-date",
                cat: "dgf",
            },
            //subcats: {
            //one: {
            //title: "Test",
            //},
            //two: {
            //title: "Test2",
            //},
            //},
        },
        realEstateSell: {
            title: "Продаж нерухомості",
            filter: {
                sort: "-date",
                cat: "all",
                itemType: "RealEstateProps",
                ptype: "sale",
            },
        },
        geonadra: {
            title: "Геонадра",
            filter: {
                sort: "-date",
                cat: "subsoil",
            },
        },
        realEstateRent: {
            title: "Оренда нерухомості",
            filter: {
                sort: "-date",
                cat: "all",
                itemType: "RealEstateProps",
                ptype: "rent",
            },
            subcats: {
                legitimatePropertyLease: {
                    title: "Оренда ЗУ",
                    filter: {
                        sort: "-date",
                        cat: "legitimatePropertyLease",
                        itemType: "RealEstateProps",
                        ptype: "rent",
                    },
                },
                realEstateRentState: {
                    title: "Оренда державного майна",
                    filter: {
                        sort: "-date",
                        cat: "regulationsPropertyLease",
                        itemType: "RealEstateProps",
                        ptype: "rent",
                    },
                },
                realEstateRentCommerce: {
                    title: "Оренда комерційного майна",
                    filter: {
                        sort: "-date",
                        cat: "commercialPropertyLease",
                        itemType: "RealEstateProps",
                        ptype: "rent",
                    },
                },
                //                realEstateRent: {
                //                    title: "Оренда ФГВФО",
                //                    filter: {
                //                        sort: "-date",
                //                        cat: "dgf",
                //                        itemType: "RealEstateProps",
                //                        ptype: "rent",
                //                    },
                //                },
            },
        },
        bankRuptcy: {
            title: "Банкрутство",
            filter: {
                sort: "-date",
                cat: "bankRuptcy",
            },
        },
        railwayCargo: {
            title: "Оренда Вагонів",
            filter: {
                sort: "-date",
                cat: "railwayCargo",
            },
        },
        scrapMetal: {
            title: "Металобрухт",
            filter: {
                sort: "-date",
                cat: "all",
                classifications: "14900000-0",
                allclassif: "true",
            },
        },
        land: {
            title: "Ринок землі",
            filter: {
                sort: "-date",
                cat: "all",
                itemType: "LandProps",
            },
            subcats: {
                landSell: {
                    title: "Продаж землі",
                    filter: {
                        sort: "-date",
                        cat: "!landRental",
                        itemType: "LandProps",
                    },
                },
                landRental: {
                    title: "Оренда землі",
                    filter: {
                        sort: "-date",
                        cat: "landRental",
                        itemType: "LandProps",
                    },
                },
            },
        },
        privatization: {
            title: "Приватизація",
            filter: {
                sort: "-date",
                cat: "Privatization",
            },
        },
        //        archive: {
        //            title: "Архів процедур",
        //            onClick: () => {
        //                window.open("/prozorrosale2/auctions/public");
        //            },
        //        },
        transport: {
            title: "Транспорт",
            filter: {
                sort: "-date",
                cat: "all",
                itemType: "VehicleProps",
            },
        },
        finance: {
            title: "Фінанси",
            filter: {
                sort: "-date",
                cat: "all",
                itemType: "DemandProps",
            },
        },
        registers: {
            title: "Реєстри",
            onClick: () => {
                props.setPage("register");
            },
        },
    };

    const handleClassificatorChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        if (list[0] == undefined) {
            deleteSearchData("classifications");
        } else {
            updateSearchData({ classifications: list[0] });
        }
        setDataChange(datachange + 1);
    };

    function encodeQueryData(data) {
        const ret = [];
        ret.push("?");
        for (let d in data) ret.push(encodeURIComponent(d) + "=" + encodeURIComponent(data[d]));
        return ret.join("&");
    }

    function decodeQueryData(data) {
        data = decodeURI(data);
        data = data.replace("%2C", ",");
        const tmp = data.split("?");
        const tmp1 = tmp[1].split("&");
        const res = {};

        for (let i in tmp1) {
            let t = tmp1[i].split("=");
            if (t[1] != undefined) {
                res[t[0]] = t[1];
            }
        }
        return res;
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
        //setDataChange(datachange + 1);
    }

    React.useEffect(() => {
        console.log("TEST CAT", searchData.cat);
        if (searchData.cat != "") {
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

    /*
        React.useEffect(() => {
            console.log("TEST CAT", cat);
            if (cat != "") {
                var c = searchData;
                c["sort"] = sort;
                c["cat"] = cat + subtype;
                c["fav"] = fav;
                c["status"] = status;
                c["user"] = user;
                c["pull"] = pulluser;
                c["pricefrom"] = priceFrom;
                c["priceto"] = priceTo;
                c["quantityFrom"] = quantityFrom;
                c["quantityTo"] = quantityTo;
                c["datefrom"] = dateFrom;
                c["dateto"] = dateTo;
                c["datetfrom"] = dateTFrom;
                c["datetto"] = dateTTo;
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
    
                if (cat == "railwayCargo") {
                    c["loadingRestriction"] = loadingRestriction;
                    c["wagonSpecies"] = wagonSpecies;
                } else {
                    delete c["loadingRestriction"];
                    delete c["wagonSpecies"];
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
                if (cat == "landRental" || cat == "landSell" || cat == "landSell-priorityEnglish") {
                    c["LRcadastralNumber"] = LRcadastralNumber;
                    c["LRleaseDurationFrom"] = LRleaseDurationFrom;
                    c["LRleaseDurationTo"] = LRleaseDurationTo;
                    c["LRleaseDurationPeriod"] = LRleaseDurationPeriod;
                    c["classifications"] = classifications;
                    c["LRAreaFrom"] = LRAreaFrom;
                    c["LRAreaTo"] = LRAreaTo;
                } else {
                    delete c["LRcadastralNumber"];
                    delete c["LRleaseDurationFrom"];
                    delete c["LRleaseDurationTo"];
                    delete c["classifications"];
                    delete c["LRAreaFrom"];
                    delete c["LRAreaTo"];
                }
                if (cat == "basicSell") {
                    c["classifications"] = classifications;
                } else {
                    delete c["classifications"];
                }
    
                if (owner != "") {
                    c["owner"] = owner;
                } else {
                    delete c["owner"];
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
                                    setLoaded(1);
                                }
                            });
                        } else {
                            alert("ERROR: " + response.status + " - " + response.statusText);
                            setLoaded(1);
                        }
                    },
                    function(error) {
                        alert(error.message); //=> String
                        setLoaded(1);
                    }
                );
            }
        }, [datachange]);
    */

    React.useEffect(() => {
        if (location.hash.indexOf("search") > -1) {
            const oldData = decodeQueryData(location.hash);
            setSearchData(oldData);
            setDataChange(datachange + 1);
        }
    }, [init]);

    React.useEffect(() => {
        if (props.config.PROUSERID != undefined && props.config.PROUSERID != 0) {
            fetch("/api/cdb3/fav/list?userid=" + props.config.PROUSERID, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "same-origin",
            }).then(
                function(response) {
                    if (response.status === 200) {
                        response.json().then(function(res) {
                            if (res.data) {
                                setFavIds(res.data);
                            }
                        });
                    }
                },
                function(error) {
                    console.log(error.message);
                }
            );
        }
    }, [props.config.PROUSERID]);

    React.useEffect(() => {
        favIdsRef.current = favIds;
        if (favIds.length > 0 && data != null && data.length > 0) {
            setData(data.map(function(item) { return Object.assign({}, item, { isFav: favIds.indexOf(item.id) > -1 }); }));
        }
    }, [favIds]);

    React.useEffect(() => {
        var url = "/api/cdb3/procedures" + encodeQueryData(searchData);
        if (props.config.PROUSERID != undefined) {
            url = url + "&userid=" + String(props.config.PROUSERID)
        }
        if (datachange == 0) {
            setLoaded(0);
            fetch("/api/cdb3/procedures/cache", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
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
                                setData(res.data != null && Array.isArray(res.data)
                                    ? res.data.map(function(item) { return Object.assign({}, item, { isFav: favIdsRef.current.indexOf(item.id) > -1 }); })
                                    : []);
                                setCount(res.count != null ? res.count : 0);
                                setLoaded(1);
                            }
                        });
                    } else {
                        alert("ERROR: " + response.status + " - " + response.statusText);
                        setLoaded(1);
                    }
                },
                function(error) {
                    alert(error.message);
                    setLoaded(1);
                }
            );
            return;
        }
        if (datachange != 0) {
            location.hash = "search" + encodeQueryData(searchData);
        } else {
            if (location.hash.indexOf("search") > -1) {
                const oldData = decodeQueryData(location.hash);
                setSearchData(oldData);
                setDataChange(datachange + 1);
            }
        }

        setLoaded(0);

        fetch(url, {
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
                            console.log(res.data);
                            setData(res.data != null && Array.isArray(res.data)
                                ? res.data.map(function(item) { return Object.assign({}, item, { isFav: favIdsRef.current.indexOf(item.id) > -1 }); })
                                : []);
                            setCount(res.count != null ? res.count : 0);
                            setLoaded(1);
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                    setLoaded(1);
                }
            },
            function(error) {
                alert(error.message); //=> String
                setLoaded(1);
            }
        );
    }, [datachange]);

    React.useEffect(() => {
        if (!searchData.priceFrom && !searchData.priceTo) return;
        clearTimeout(priceTimer.current);
        priceTimer.current = setTimeout(() => {
            setDataChange(prev => prev + 1);
        }, 500);
        return () => clearTimeout(priceTimer.current);
    }, [searchData.priceFrom, searchData.priceTo]);

    React.useEffect(() => {
        if (!searchData.quantityFrom && !searchData.quantityTo) return;
        clearTimeout(quantityTimer.current);
        quantityTimer.current = setTimeout(() => {
            setDataChange(prev => prev + 1);
        }, 500);
        return () => clearTimeout(quantityTimer.current);
    }, [searchData.quantityFrom, searchData.quantityTo]);

    React.useEffect(() => { setOwnerInput(searchData.owner || ""); }, [searchData.owner]);
    React.useEffect(() => { setLocalityInput(searchData.address || ""); }, [searchData.address]);

    return (
        <div>
            <Container component="main" maxWidth="xl">
                <CssBaseline />
                {searchData.cat == "timber" ? (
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
                {/*
                    <MuiAlert className={classes.alert} severity="info" elevation={0} variant="outlined">
                        УВАГА!  Протягом 25.04.2026 року АТ “Прозорро.Продажі” проводитимуть планові інфраструктурні роботи в ЕТС.
                        <br />
                        Роботи будуть тривати з 10 до 16 години 25.04.2026 року.
                        <br />
                        У цей період у всіх користувачів не буде доступу до АPI та модуля аукціону, в тому числі до ставок, пропозицій та публікацій. Відповідно завантаження сторінки аукціонів та дії щодо електронних майданчиків та цінових пропозицій будуть неможливі.
                    </MuiAlert>
                */}
                <br />
                <div className={classes.searchwrap}>
                    {/*<Typography
                        style={{ color: "rgb(91 104 119)" }}
                        variant="h2"
                        gutterBottom
                    //onClick={() => {
                    //window.location = "/";
                    //}}
                    >
                        <div className={classes.logotxt}>PolonEX</div>
                    </Typography>*/}
                    {searchData.cat == "" ? (
                        <div>
                            <br />
                            <br />
                            <br />
                            <br />
                        </div>
                    ) : (
                        ""
                    )}
                    {Object.keys(catlist2).map((index) => {
                        if ((true) || props.config.PROISTEST) {
                            return (
                                <Btn
                                    size="small"
                                    type="submit"
                                    variant={index == cat2 ? "contained" : "outlined"}
                                    color="primary"
                                    className={classes.btn}
                                    key={index}
                                    onClick={
                                        () => {
                                            setCat2(index);
                                            setSubCat("");
                                            if (catlist2[index].filter != undefined) {
                                                setSearchData(catlist2[index].filter);
                                                setDataChange(datachange + 1);
                                            }
                                            if (catlist2[index].onClick != undefined) {
                                                catlist2[index].onClick();
                                            }
                                        }
                                    }
                                >
                                    {catlist2[index].title}
                                </Btn>
                            );
                        } else {
                            return "";
                        }
                    })}
                    <br />
                    {
                        cat2 != "" && catlist2[cat2].subcats != undefined ?
                            Object.keys(catlist2[cat2].subcats).map((index) => {
                                if ((true) || props.config.PROISTEST) {
                                    return (
                                        <Btn
                                            size="small"
                                            type="submit"
                                            variant={index == subcat ? "contained" : "outlined"}
                                            color="primary"
                                            className={classes.btn}
                                            key={index}
                                            onClick={
                                                () => {
                                                    setSubCat(index);
                                                    if (catlist2[cat2].subcats[index].filter != undefined) {
                                                        setSearchData(catlist2[cat2].subcats[index].filter);
                                                        setDataChange(datachange + 1);
                                                    }
                                                    if (catlist2[cat2].subcats[index].onClick != undefined) {
                                                        catlist2[cat2].subcats[index].onClick();
                                                    }
                                                }
                                            }
                                        >
                                            {catlist2[cat2].subcats[index].title}
                                        </Btn>
                                    );
                                } else {
                                    return "";
                                }
                            })
                            : ""
                    }
                    {searchData.cat == "" ? (
                        <div>
                            <br />
                            <br />
                            <br />
                            <br />
                            <br />
                            <br />
                            <br />
                            <br />
                            <br />
                            <br />
                            <br />
                        </div>
                    ) : (
                        ""
                    )}

                    {searchData.cat != "" ? (
                        <div className={classes.formwrap}>
                            <Grid container alignItems="center" spacing={3}>
                                <Grid sm={10} item>
                                    <Paper component="div" style={{ borderRadius: "0.75em", paddingLeft: "1em", paddingRight: "1em" }}>
                                        <Grid container spacing={1}>
                                            {/*<Grid item>
                                                <Btn endIcon={<ExpandMoreIcon />} onClick={handleClickCat}>
                                                    <CatSelectFormater cat={searchData.cat || ""} />
                                                </Btn>
                                                <Menu
                                                    id="cat-menu"
                                                    anchorEl={catAnchorEl}
                                                    keepMounted
                                                    open={Boolean(catAnchorEl)}
                                                    onClose={handleCloseCat}
                                                >
                                                    {Object.keys(catlist).map((index) => {
                                                        if (true) {
                                                            return (
                                                                <CatMenuItemWithCheck
                                                                    key={index}
                                                                    index={index}
                                                                    cat={searchData.cat || ""}
                                                                    updateSearchData={updateSearchData}
                                                                    setDataChange={setDataChange}
                                                                />
                                                            );
                                                        } else {
                                                            return "";
                                                        }
                                                    })}
                                                    {Object.keys(regpages).map((index) => {
                                                        return (
                                                            <MenuItem
                                                                key={index}
                                                                onClick={() => {
                                                                    props.setPage(index);
                                                                }}
                                                            >
                                                                {regpages[index]}
                                                            </MenuItem>
                                                        );
                                                    })}
                                                    <MenuItem
                                                        key={"archive"}
                                                        onClick={() => {
                                                            window.open("/prozorrosale2/auctions/public");
                                                        }}
                                                    >
                                                        Всі аукціони (ЦБД-2)
                                                    </MenuItem>
                                                </Menu>
                                            </Grid>*/}
                                            <Grid item style={{ flexGrow: 1 }}>
                                                <Grid container justify="left" alignItems="center" spacing={1}>
                                                    {/*<Grid item>
                                                        <Hidden xsDown>
                                                            <Divider className={classes.divider} orientation="vertical" />
                                                        </Hidden>
                                                    </Grid>*/}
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
                                                            name="all"
                                                            value={searchData.all || ""}
                                                            onChange={handleChange}
                                                            onKeyDown={(e) => {
                                                                if (e.keyCode == 13) {
                                                                    setDataChange(datachange + 1);
                                                                }
                                                            }}
                                                        />
                                                    </Grid>
                                                    {/*<Grid item>
                                                        <Hidden xsDown>
                                                            <Divider className={classes.divider} orientation="vertical" />
                                                        </Hidden>
                                                    </Grid>*/}
                                                </Grid>
                                            </Grid>
                                            {/*<Grid item>
                                                <Btn endIcon={<ExpandMoreIcon />} onClick={handleClickStatus}>
                                                    <StatusSelectFormater status={searchData.status || ""} />
                                                </Btn>
                                                <Menu
                                                    id="status-menu"
                                                    anchorEl={statusAnchorEl}
                                                    open={Boolean(statusAnchorEl)}
                                                    onClose={handleCloseStatus}
                                                >
                                                    {Object.keys(statuslist).map((index) => {
                                                        return (
                                                             <MenuItemWithCheck
                                                                 index={index}
                                                                 status={searchData.status || ""}
                                                                 updateSearchData={updateSearchData}
                                                                 setDataChange={setDataChange}
                                                             />
                                                        );
                                                    })}
                                                </Menu>
                                            </Grid>*/}
                                        </Grid>
                                    </Paper>
                                </Grid>
                                <Grid sm={2} item style={{ alignSelf: "stretch" }}>
                                    <Btn
                                        id="searchbnt"
                                        onClick={() => {
                                            setDataChange(datachange + 1);
                                        }}
                                        variant="contained"
                                        color="primary"
                                        size="large"
                                        fullWidth
                                        style={{ height: "100%" }}
                                    >
                                        Пошук
                                    </Btn>
                                </Grid>
                            </Grid>
                            {(() => {
                                var chips = [];
                                var chipWrap = { display: "inline-flex", alignItems: "center", gap: "0.25em", background: "#e8eaf6", borderRadius: "1em", padding: "0.15em 0.5em 0.15em 0.75em", fontSize: "0.85em", margin: "0.25em 0.25em 0 0" };
                                var chipClose = { marginLeft: "0.25em", cursor: "pointer", fontWeight: "bold", color: "#666", lineHeight: "1", fontSize: "1.1em" };

                                if (searchData.status) {
                                    var st = searchData.status.split(",").filter(function(s) { return s; });
                                    st.forEach(function(s) {
                                        chips.push(React.createElement("span", { key: "st-" + s, style: chipWrap },
                                            (statuslist[s] || s),
                                            React.createElement("span", {
                                                style: chipClose, onClick: function() {
                                                    var rem = st.filter(function(x) { return x !== s; });
                                                    updateSearchData({ status: rem.join(",") });
                                                    setDataChange(datachange + 1);
                                                }
                                            }, "×")
                                        ));
                                    });
                                }
                                if (searchData.ptype) chips.push(React.createElement("span", { key: "ptype", style: chipWrap }, searchData.ptype === "rent" ? "Оренда" : "Продаж", React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("ptype"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.priceFrom) chips.push(React.createElement("span", { key: "pf", style: chipWrap }, "Ціна від: " + searchData.priceFrom, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("priceFrom"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.priceTo) chips.push(React.createElement("span", { key: "pt", style: chipWrap }, "Ціна до: " + searchData.priceTo, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("priceTo"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.dateFrom) chips.push(React.createElement("span", { key: "df", style: chipWrap }, "Аукціон від: " + new Date(searchData.dateFrom).toLocaleDateString("uk-UA"), React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("dateFrom"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.dateTo) chips.push(React.createElement("span", { key: "dt", style: chipWrap }, "Аукціон до: " + new Date(searchData.dateTo).toLocaleDateString("uk-UA"), React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("dateTo"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.dateTFrom) chips.push(React.createElement("span", { key: "tf", style: chipWrap }, "Пропозиції від: " + new Date(searchData.dateTFrom).toLocaleDateString("uk-UA"), React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("dateTFrom"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.dateTTo) chips.push(React.createElement("span", { key: "tt", style: chipWrap }, "Пропозиції до: " + new Date(searchData.dateTTo).toLocaleDateString("uk-UA"), React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("dateTTo"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.quantityFrom) chips.push(React.createElement("span", { key: "qf", style: chipWrap }, "Кількість від: " + searchData.quantityFrom, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("quantityFrom"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.quantityTo) chips.push(React.createElement("span", { key: "qt", style: chipWrap }, "Кількість до: " + searchData.quantityTo, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("quantityTo"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.cat && searchData.cat != "all") {
                                    var ct = searchData.cat.split(",").filter(function(s) { return s && s != "all"; });
                                    ct.forEach(function(s) {
                                        chips.push(React.createElement("span", { key: "ct-" + s, style: chipWrap },
                                            catlist[s] || s,
                                            React.createElement("span", {
                                                style: chipClose, onClick: function() {
                                                    var rem = ct.filter(function(x) { return x !== s; });
                                                    updateSearchData({ cat: rem.length === 0 ? "all" : rem.join(",") });
                                                    setDataChange(datachange + 1);
                                                }
                                            }, "×")
                                        ));
                                    });
                                }
                                if (searchData.owner) chips.push(React.createElement("span", { key: "own", style: chipWrap }, "Організатор: " + searchData.owner, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("owner"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.subcat) {
                                    var sc = searchData.subcat.split(",").filter(function(s) { return s; });
                                    sc.forEach(function(s) {
                                        chips.push(React.createElement("span", { key: "sc-" + s, style: chipWrap },
                                            subcatList[s] || s,
                                            React.createElement("span", {
                                                style: chipClose, onClick: function() {
                                                    var rem = sc.filter(function(x) { return x !== s; });
                                                    updateSearchData({ subcat: rem.join(",") });
                                                    setDataChange(datachange + 1);
                                                }
                                            }, "×")
                                        ));
                                    });
                                }
                                if (searchData.itemType) {
                                    var it = searchData.itemType.split(",").filter(function(s) { return s; });
                                    it.forEach(function(s) {
                                        chips.push(React.createElement("span", { key: "it-" + s, style: chipWrap },
                                            dgfItemClassList[s] || s,
                                            React.createElement("span", {
                                                style: chipClose, onClick: function() {
                                                    var rem = it.filter(function(x) { return x !== s; });
                                                    updateSearchData({ itemType: rem.join(",") });
                                                    setDataChange(datachange + 1);
                                                }
                                            }, "×")
                                        ));
                                    });
                                }
                                if (searchData.address) chips.push(React.createElement("span", { key: "addr", style: chipWrap }, "Населений пункт: " + searchData.address, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("address"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.timberSortment) chips.push(React.createElement("span", { key: "ts", style: chipWrap }, timberSortmentList[searchData.timberSortment]?.uk_UA || searchData.timberSortment, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("timberSortment"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.timberSpecies) chips.push(React.createElement("span", { key: "tsp", style: chipWrap }, timberSpeciesList[searchData.timberSpecies]?.uk_UA || searchData.timberSpecies, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("timberSpecies"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.timberClass) chips.push(React.createElement("span", { key: "tc", style: chipWrap }, timberClassList[searchData.timberClass]?.uk_UA || searchData.timberClass, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("timberClass"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.timberDiameter) chips.push(React.createElement("span", { key: "td", style: chipWrap }, timberDiameterList[searchData.timberDiameter]?.uk_UA || searchData.timberDiameter, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("timberDiameter"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.timberLength) chips.push(React.createElement("span", { key: "tl", style: chipWrap }, "Довжина: " + searchData.timberLength, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("timberLength"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.timberStorage) chips.push(React.createElement("span", { key: "tst", style: chipWrap }, timberStorageList[searchData.timberStorage]?.uk_UA || searchData.timberStorage, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("timberStorage"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.timberProductionYear) chips.push(React.createElement("span", { key: "tpy", style: chipWrap }, "Рік: " + searchData.timberProductionYear, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("timberProductionYear"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.timberProductionQuarter) chips.push(React.createElement("span", { key: "tpq", style: chipWrap }, "Квартал: " + searchData.timberProductionQuarter, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("timberProductionQuarter"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.wagonSpecies) chips.push(React.createElement("span", { key: "ws", style: chipWrap }, (wagonSpeciesList.find(function(w) { return w.key == searchData.wagonSpecies; })?.value) || searchData.wagonSpecies, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("wagonSpecies"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.loadingRestriction) chips.push(React.createElement("span", { key: "lr", style: chipWrap }, RWObjectNameList[searchData.loadingRestriction] || searchData.loadingRestriction, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("loadingRestriction"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.LPLItemType) chips.push(React.createElement("span", { key: "lpl", style: chipWrap }, LPLItemTypeList[searchData.LPLItemType] || searchData.LPLItemType, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("LPLItemType"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.LRcadastralNumber) chips.push(React.createElement("span", { key: "lrc", style: chipWrap }, "Кадастр: " + searchData.LRcadastralNumber, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("LRcadastralNumber"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.allclassif) chips.push(React.createElement("span", { key: "acl", style: chipWrap }, "Всі вкладені класифікатори", React.createElement("span", { style: chipClose, onClick: function() { updateSearchData({ allclassif: false }); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.all) chips.push(React.createElement("span", { key: "all", style: chipWrap }, "Пошук: " + searchData.all, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("all"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.classifications) chips.push(React.createElement("span", { key: "class", style: chipWrap }, "Класифікатор: " + searchData.classifications, React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("classifications"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.region) {
                                    var rg = searchData.region.split(",").filter(function(s) { return s; });
                                    rg.forEach(function(s) {
                                        chips.push(React.createElement("span", { key: "rg-" + s, style: chipWrap },
                                            (RegionList[s] || s),
                                            React.createElement("span", {
                                                style: chipClose, onClick: function() {
                                                    var rem = rg.filter(function(x) { return x !== s; });
                                                    updateSearchData({ region: rem.join(",") });
                                                    setDataChange(datachange + 1);
                                                }
                                            }, "×")
                                        ));
                                    });
                                }
                                if (searchData.multiAwards) chips.push(React.createElement("span", { key: "ma", style: chipWrap }, "Мультиавард", React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("multiAwards"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.priorityEnglish) chips.push(React.createElement("span", { key: "pe", style: chipWrap }, "Переважне право", React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("priorityEnglish"); setDataChange(datachange + 1); } }, "×")));
                                if (searchData.withoutAuction) chips.push(React.createElement("span", { key: "wa", style: chipWrap }, "Викуп", React.createElement("span", { style: chipClose, onClick: function() { deleteSearchData("withoutAuction"); setDataChange(datachange + 1); } }, "×")));

                                if (chips.length === 0) return null;
                                return React.createElement("div", { style: { marginTop: "0.5em", display: "flex", flexWrap: "wrap" } }, ...chips);
                            })()}
                        </div>
                    ) : (
                        ""
                    )}

                </div>
            </Container>
            {searchData.cat != "" ? (
                <Container component="main" maxWidth="xl" style={{ paddingTop: "1.5em" }}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={3}>
                            <div className={classes.sidebar}>
                                <div style={{ display: "flex", gap: "0.5em", flexWrap: "wrap", marginBottom: "0.75em" }}>
                                    <Btn
                                        id="clearfiltersbtn"
                                        size="small"
                                        variant="outlined"
                                        color="default"
                                        onClick={() => {
                                            window.location.replace("/#newmain");
                                            window.location.reload();
                                        }}
                                    >
                                        Скинути всі фільтри
                                    </Btn>
                                    <Btn
                                        id="exportsearchresultsbtn"
                                        size="small"
                                        variant="outlined"
                                        color="default"
                                        onClick={() => {
                                            var url = "/api/cdb3/procedures" + encodeQueryData(searchData) + "&export=1";
                                            window.open(url);
                                        }}
                                    >
                                        Експорт результатів пошуку
                                    </Btn>
                                </div>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Тип угоди</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <RadioGroup
                                            value={searchData.ptype || ""}
                                            onChange={(e) => {
                                                const v = e.target.value;
                                                if (v === "") {
                                                    deleteSearchData("ptype");
                                                } else {
                                                    updateSearchData({ ptype: v });
                                                }
                                                setDataChange(prev => prev + 1);
                                            }}
                                        >
                                            <FormControlLabel value="" control={<Radio size="small" />} label="Всі угоди" />
                                            <FormControlLabel value="rent" control={<Radio size="small" />} label="Оренда" />
                                            <FormControlLabel value="sale" control={<Radio size="small" />} label="Продаж" />
                                        </RadioGroup>
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Тип процедури</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails style={{ flexDirection: "column" }}>
                                        {Object.keys(catlist).map((index) => {
                                            if (index == "commercialSell") return (
                                                <Btn key={index} size="small" variant="text" fullWidth style={{ justifyContent: "flex-start", textTransform: "none" }}
                                                    onClick={() => { window.location = "https://polonex.com.ua/site/cdb3/auctions"; }}>
                                                    {catlist[index]}
                                                </Btn>
                                            );
                                            var tmp = (searchData.cat || "").split(",").filter(Boolean);
                                            var checked = index == "all" ? searchData.cat == "all" : tmp.indexOf(index) > -1;
                                            return (
                                                <FormControlLabel
                                                    key={index}
                                                    control={
                                                        <Checkbox
                                                            checked={checked}
                                                            onChange={() => {
                                                                if (index == "all") {
                                                                    updateSearchData({ cat: "all" });
                                                                } else {
                                                                    var c = (searchData.cat || "").split(",").filter(Boolean);
                                                                    var allIdx = c.indexOf("all");
                                                                    if (allIdx > -1) c.splice(allIdx, 1);
                                                                    var idx = c.indexOf(index);
                                                                    if (idx > -1) c.splice(idx, 1); else c.push(index);
                                                                    updateSearchData({ cat: c.length === 0 ? "all" : c.join() });
                                                                }
                                                                setDataChange(prev => prev + 1);
                                                            }}
                                                            color="primary"
                                                            size="small"
                                                        />
                                                    }
                                                    label={<Typography variant="body2">{catlist[index]}</Typography>}
                                                />
                                            );
                                        })}
                                        {Object.keys(regpages).map((index) => (
                                            <Btn key={index} size="small" variant="text" fullWidth style={{ justifyContent: "flex-start", textTransform: "none" }}
                                                onClick={() => { props.setPage(index); }}>
                                                {regpages[index]}
                                            </Btn>
                                        ))}
                                        <Btn size="small" variant="text" fullWidth style={{ justifyContent: "flex-start", textTransform: "none" }}
                                            onClick={() => { window.open("/prozorrosale2/auctions/public"); }}>
                                            Всі аукціони (ЦБД-2)
                                        </Btn>
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Клас активу</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails style={{ flexDirection: "column" }}>
                                        {Object.keys(dgfItemClassList).map((index) => {
                                            var item = (searchData.itemType || "").split(",");
                                            if (item[0] == "") { item = item.slice(1); }
                                            const checked = item.indexOf(index) > -1;
                                            return (
                                                <FormControlLabel
                                                    key={index}
                                                    control={
                                                        <Checkbox
                                                            checked={checked}
                                                            onChange={() => {
                                                                var tmp = (searchData.itemType || "").split(",");
                                                                if (tmp[0] == "") { tmp = tmp.slice(1); }
                                                                if (tmp.indexOf(index) > -1) {
                                                                    const i = tmp.indexOf(index);
                                                                    tmp.splice(i, 1);
                                                                } else {
                                                                    tmp.push(index);
                                                                }
                                                                updateSearchData({ itemType: tmp.join() });
                                                                setDataChange(datachange + 1);
                                                            }}
                                                            color="primary"
                                                            size="small"
                                                        />
                                                    }
                                                    label={<Typography variant="body2">{dgfItemClassList[index]}</Typography>}
                                                />
                                            );
                                        })}
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Тип проведення</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails style={{ flexDirection: "column" }}>
                                        {Object.keys(subcatList).map((index) => {
                                            var item = (searchData.subcat || "").split(",");
                                            if (item[0] == "") { item = item.slice(1); }
                                            const checked = item.indexOf(index) > -1;
                                            return (
                                                <FormControlLabel
                                                    key={index}
                                                    control={
                                                        <Checkbox
                                                            checked={checked}
                                                            onChange={() => {
                                                                var tmp = (searchData.subcat || "").split(",");
                                                                if (tmp[0] == "") { tmp = tmp.slice(1); }
                                                                if (tmp.indexOf(index) > -1) {
                                                                    const i = tmp.indexOf(index);
                                                                    tmp.splice(i, 1);
                                                                } else {
                                                                    tmp.push(index);
                                                                }
                                                                updateSearchData({ subcat: tmp.join() });
                                                                setDataChange(datachange + 1);
                                                            }}
                                                            color="primary"
                                                            size="small"
                                                        />
                                                    }
                                                    label={<Typography variant="body2">{subcatList[index]}</Typography>}
                                                />
                                            );
                                        })}
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Організатор</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <Autocomplete
                                            freeSolo
                                            fullWidth
                                            classes={{ popper: classes.widePopper, paper: classes.widePaper }}
                                            options={orgList}
                                            loading={orgLoading}
                                            loadingText="Завантаження..."
                                            getOptionLabel={(o) => o || ""}
                                            noOptionsText="Почніть набирати..."
                                            inputValue={ownerInput}
                                            value={searchData.owner || ""}
                                            onInputChange={(e, v) => {
                                                setOwnerInput(v);
                                                if (v.length >= 3) {
                                                    clearTimeout(orgTimer.current);
                                                    orgTimer.current = setTimeout(() => {
                                                        setOrgLoading(true);
                                                        fetch("/api/cdb3/autocomplete/orgs?q=" + encodeURIComponent(v), {
                                                            headers: { "Content-Type": "application/json" },
                                                            credentials: "same-origin",
                                                        }).then(r => r.json()).then((res) => { setOrgList(res); setOrgLoading(false); });
                                                    }, 800);
                                                } else {
                                                    setOrgList([]);
                                                }
                                            }}
                                            onChange={(e, v) => {
                                                clearTimeout(orgTimer.current);
                                                const code = (v || "").match(/\((\d+)\)$/)?.[1] || stripOrgSuffix(v);
                                                updateSearchData({ owner: code });
                                                setDataChange(prev => prev + 1);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    clearTimeout(orgTimer.current);
                                                    const code = ownerInput.match(/\((\d+)\)$/)?.[1] || stripOrgSuffix(ownerInput);
                                                    updateSearchData({ owner: code });
                                                    setDataChange(prev => prev + 1);
                                                }
                                            }}
                                            renderOption={(option) => {
                                                const match = option.match(/^(.+)\s\((\d+)\)$/);
                                                if (match) {
                                                    return (
                                                        <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
                                                            <span>{match[1]}</span>
                                                            <span style={{ color: "#999", fontSize: "0.85em" }}>{match[2]}</span>
                                                        </div>
                                                    );
                                                }
                                                return <span>{option}</span>;
                                            }}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="ЄДРПОУ або назва"
                                                    helperText="Введіть мінімум 3 символи для пошуку"
                                                    margin="dense"
                                                />
                                            )}
                                        />
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Статус</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails style={{ flexDirection: "column" }}>
                                        {Object.keys(statuslist).map((index) => {
                                            if (index == "all") return "";
                                            var status = (searchData.status || "").split(",");
                                            if (status[0] == "") { status = status.slice(1); }
                                            const checked = status.indexOf(index) > -1;
                                            return (
                                                <FormControlLabel
                                                    key={index}
                                                    control={
                                                        <Checkbox
                                                            checked={checked}
                                                            onChange={() => {
                                                                var tmp = (searchData.status || "").split(",");
                                                                if (tmp[0] == "") { tmp = tmp.slice(1); }
                                                                if (tmp.indexOf(index) > -1) {
                                                                    const i = tmp.indexOf(index);
                                                                    tmp.splice(i, 1);
                                                                } else {
                                                                    tmp.push(index);
                                                                }
                                                                updateSearchData({ status: tmp.join() });
                                                                setDataChange(datachange + 1);
                                                            }}
                                                            color="primary"
                                                            size="small"
                                                        />
                                                    }
                                                    label={<Typography variant="body2">{statuslist[index]}</Typography>}
                                                />
                                            );
                                        })}
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Область</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails style={{ flexDirection: "column" }}>
                                        {Object.keys(RegionList).map((index) => {
                                            var region = (searchData.region || "").split(",");
                                            if (region[0] == "") { region = region.slice(1); }
                                            const checked = region.indexOf(index) > -1;
                                            return (
                                                <FormControlLabel
                                                    key={index}
                                                    control={
                                                        <Checkbox
                                                            checked={checked}
                                                            onChange={() => {
                                                                var tmp = (searchData.region || "").split(",");
                                                                if (tmp[0] == "") { tmp = tmp.slice(1); }
                                                                if (tmp.indexOf(index) > -1) {
                                                                    const i = tmp.indexOf(index);
                                                                    tmp.splice(i, 1);
                                                                } else {
                                                                    tmp.push(index);
                                                                }
                                                                updateSearchData({ region: tmp.join() });
                                                                setDataChange(datachange + 1);
                                                            }}
                                                            color="primary"
                                                            size="small"
                                                        />
                                                    }
                                                    label={<Typography variant="body2">{RegionList[index]}</Typography>}
                                                />
                                            );
                                        })}
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Населений пункт</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <Autocomplete
                                            freeSolo
                                            fullWidth
                                            classes={{ popper: classes.widePopper, paper: classes.widePaper }}
                                            options={localityList}
                                            loading={localityLoading}
                                            loadingText="Завантаження..."
                                            getOptionLabel={(o) => o || ""}
                                            noOptionsText="Почніть набирати..."
                                            inputValue={localityInput}
                                            value={searchData.address || ""}
                                            onInputChange={(e, v) => {
                                                setLocalityInput(v);
                                                if (v.length >= 3) {
                                                    clearTimeout(locTimer.current);
                                                    locTimer.current = setTimeout(() => {
                                                        setLocalityLoading(true);
                                                        fetch("/api/cdb3/autocomplete/locality?q=" + encodeURIComponent(v), {
                                                            headers: { "Content-Type": "application/json" },
                                                            credentials: "same-origin",
                                                        }).then(r => r.json()).then((res) => { setLocalityList(res); setLocalityLoading(false); });
                                                    }, 300);
                                                } else {
                                                    setLocalityList([]);
                                                }
                                            }}
                                            onChange={(e, v) => {
                                                clearTimeout(locTimer.current);
                                                updateSearchData({ address: v || "" });
                                                setDataChange(prev => prev + 1);
                                            }}
                                            onKeyDown={(e) => {
                                                if (e.keyCode == 13) {
                                                    clearTimeout(locTimer.current);
                                                    updateSearchData({ address: localityInput });
                                                    setDataChange(prev => prev + 1);
                                                }
                                            }}
                                            renderOption={(option) => <span>{option}</span>}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label="Населений пункт"
                                                    helperText="Введіть мінімум 3 символи для пошуку"
                                                    margin="dense"
                                                />
                                            )}
                                        />
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Ціна</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <Grid container spacing={1}>
                                            <Grid xs={6} item>
                                                <TextField
                                                    onChange={handleChange}
                                                    margin="dense"
                                                    fullWidth
                                                    id="priceFrom"
                                                    label="від"
                                                    name="priceFrom"
                                                    value={searchData.priceFrom || ""}
                                                    onKeyDown={(e) => {
                                                        if (e.keyCode == 13) { setDataChange(datachange + 1); }
                                                    }}
                                                />
                                            </Grid>
                                            <Grid xs={6} item>
                                                <TextField
                                                    onChange={handleChange}
                                                    margin="dense"
                                                    fullWidth
                                                    id="priceTo"
                                                    label="до"
                                                    name="priceTo"
                                                    value={searchData.priceTo || ""}
                                                    onKeyDown={(e) => {
                                                        if (e.keyCode == 13) { setDataChange(datachange + 1); }
                                                    }}
                                                />
                                            </Grid>
                                        </Grid>
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Період аукціону</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                            <Grid container spacing={1}>
                                                <Grid xs={6} item>
                                                    <DatePicker
                                                        margin="dense"
                                                        label="від"
                                                        fullWidth
                                                        ampm={false}
                                                        autoOk={true}
                                                        value={searchData.dateFrom || null}
                                                        onChange={(date) => {
                                                            date.setUTCHours(0, 0, 0, 0);
                                                            updateSearchData({ dateFrom: date.toISOString() });
                                                            setDataChange(datachange + 1);
                                                        }}
                                                        format="yyyy/MM/dd"
                                                        cancelLabel="Відміна"
                                                        InputProps={{
                                                            endAdornment: (
                                                                <ClearIcon
                                                                    onClick={() => {
                                                                        updateSearchData({ dateFrom: null });
                                                                        setDataChange(datachange + 1);
                                                                    }}
                                                                    style={{ cursor: "pointer", fontSize: "1rem" }}
                                                                />
                                                            ),
                                                        }}
                                                    />
                                                </Grid>
                                                <Grid xs={6} item>
                                                    <DatePicker
                                                        margin="dense"
                                                        label="до"
                                                        fullWidth
                                                        ampm={false}
                                                        autoOk={true}
                                                        value={searchData.dateTo || null}
                                                        onChange={(date) => {
                                                            date.setUTCHours(23, 59, 59, 999);
                                                            updateSearchData({ dateTo: date.toISOString() });
                                                            setDataChange(datachange + 1);
                                                        }}
                                                        format="yyyy/MM/dd"
                                                        cancelLabel="Відміна"
                                                        InputProps={{
                                                            endAdornment: (
                                                                <ClearIcon
                                                                    onClick={() => {
                                                                        updateSearchData({ dateTo: null });
                                                                        setDataChange(datachange + 1);
                                                                    }}
                                                                    style={{ cursor: "pointer", fontSize: "1rem" }}
                                                                />
                                                            ),
                                                        }}
                                                    />
                                                </Grid>
                                            </Grid>
                                        </MuiPickersUtilsProvider>
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Період подачі пропозицій</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                            <Grid container spacing={1}>
                                                <Grid xs={6} item>
                                                    <DatePicker
                                                        margin="dense"
                                                        label="від"
                                                        fullWidth
                                                        ampm={false}
                                                        autoOk={true}
                                                        value={searchData.dateTFrom || null}
                                                        onChange={(date) => {
                                                            date.setUTCHours(0, 0, 0, 0);
                                                            updateSearchData({ dateTFrom: date.toISOString() });
                                                            setDataChange(datachange + 1);
                                                        }}
                                                        format="yyyy/MM/dd"
                                                        cancelLabel="Відміна"
                                                        InputProps={{
                                                            endAdornment: (
                                                                <ClearIcon
                                                                    onClick={() => {
                                                                        updateSearchData({ dateTFrom: null });
                                                                        setDataChange(datachange + 1);
                                                                    }}
                                                                    style={{ cursor: "pointer", fontSize: "1rem" }}
                                                                />
                                                            ),
                                                        }}
                                                    />
                                                </Grid>
                                                <Grid xs={6} item>
                                                    <DatePicker
                                                        margin="dense"
                                                        label="до"
                                                        fullWidth
                                                        ampm={false}
                                                        autoOk={true}
                                                        value={searchData.dateTTo || null}
                                                        onChange={(date) => {
                                                            date.setUTCHours(23, 59, 59, 999);
                                                            updateSearchData({ dateTTo: date.toISOString() });
                                                            setDataChange(datachange + 1);
                                                        }}
                                                        format="yyyy/MM/dd"
                                                        cancelLabel="Відміна"
                                                        InputProps={{
                                                            endAdornment: (
                                                                <ClearIcon
                                                                    onClick={() => {
                                                                        updateSearchData({ dateTTo: null });
                                                                        setDataChange(datachange + 1);
                                                                    }}
                                                                    style={{ cursor: "pointer", fontSize: "1rem" }}
                                                                />
                                                            ),
                                                        }}
                                                    />
                                                </Grid>
                                            </Grid>
                                        </MuiPickersUtilsProvider>
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Кількість</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails>
                                        <Grid container spacing={1}>
                                            <Grid xs={6} item>
                                                <TextField
                                                    onChange={handleChange}
                                                    margin="dense"
                                                    fullWidth
                                                    id="quantityFrom"
                                                    label="від"
                                                    name="quantityFrom"
                                                    value={searchData.quantityFrom || ""}
                                                    onKeyDown={(e) => {
                                                        if (e.keyCode == 13) { setDataChange(datachange + 1); }
                                                    }}
                                                />
                                            </Grid>
                                            <Grid xs={6} item>
                                                <TextField
                                                    onChange={handleChange}
                                                    margin="dense"
                                                    fullWidth
                                                    id="quantityTo"
                                                    label="до"
                                                    name="quantityTo"
                                                    value={searchData.quantityTo || ""}
                                                    onKeyDown={(e) => {
                                                        if (e.keyCode == 13) { setDataChange(datachange + 1); }
                                                    }}
                                                />
                                            </Grid>
                                        </Grid>
                                    </AccordionDetails>
                                </Accordion>
                                <Accordion TransitionProps={{ unmountOnExit: true }}>
                                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography variant="subtitle2">Класифікатор</Typography>
                                    </AccordionSummary>
                                    <AccordionDetails style={{ flexDirection: "column" }}>
                                        <TreeSelect
                                            onChange={handleClassificatorChange}
                                            url="/static/CAV.json"
                                            label="Класифікатор"
                                            name="classifications"
                                            margin="dense"
                                            fullWidth
                                            value={searchData.classifications}
                                            index={1}
                                            shrink={searchData.classifications != "" && searchData.classifications != undefined}
                                        />
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    id="allclassif"
                                                    name="allclassif"
                                                    value={searchData.allclassif}
                                                    checked={searchData.allclassif}
                                                    onChange={() => {
                                                        updateSearchData({ allclassif: !searchData.allclassif });
                                                        setDataChange(datachange + 1);
                                                    }}
                                                    color="primary"
                                                    size="small"
                                                />
                                            }
                                            label={<Typography variant="body2">всі вкладені класифікатори</Typography>}
                                        />
                                    </AccordionDetails>
                                </Accordion>
                                {searchData.cat == "timber" ? (
                                    <Accordion>
                                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                            <Typography variant="subtitle2">Ліс</Typography>
                                        </AccordionSummary>
                                        <AccordionDetails style={{ flexDirection: "column" }}>
                                            <TextField margin="dense" fullWidth label="Сортамент" select value={searchData.timberSortment || ""} id="timberSortment" name="timberSortment" onChange={(e) => { updateSearchData({ timberSortment: e.target.value }); setDataChange(datachange + 1); }}>
                                                {Object.keys(timberSortmentList).map((index) => (<MenuItem key={index} value={index}>{timberSortmentList[index].uk_UA}</MenuItem>))}
                                            </TextField>
                                            <TextField margin="dense" fullWidth label="Порода" select value={searchData.timberSpecies || ""} id="timberSpecies" name="timberSpecies" onChange={(e) => { updateSearchData({ timberSpecies: e.target.value }); setDataChange(datachange + 1); }}>
                                                {Object.keys(timberSpeciesList).map((index) => (<MenuItem key={index} value={index}>{timberSpeciesList[index].uk_UA}</MenuItem>))}
                                            </TextField>
                                            <TextField margin="dense" fullWidth label="Клас якості" select value={searchData.timberClass || ""} id="timberClass" name="timberClass" onChange={(e) => { updateSearchData({ timberClass: e.target.value }); setDataChange(datachange + 1); }}>
                                                {Object.keys(timberClassList).map((index) => (<MenuItem key={index} value={index}>{timberClassList[index].uk_UA}</MenuItem>))}
                                            </TextField>
                                            <TextField margin="dense" fullWidth label="Група діаметрів" select value={searchData.timberDiameter || ""} id="timberDiameter" name="timberDiameter" onChange={(e) => { updateSearchData({ timberDiameter: e.target.value }); setDataChange(datachange + 1); }}>
                                                {Object.keys(timberDiameterList).map((index) => (<MenuItem key={index} value={index}>{timberDiameterList[index].uk_UA}</MenuItem>))}
                                            </TextField>
                                            <TextField margin="dense" fullWidth label="Довжина" id="timberLength" name="timberLength" value={searchData.timberLength || ""} onChange={handleChange} onKeyDown={(e) => { if (e.keyCode == 13) { setDataChange(datachange + 1); } }} />
                                            <TextField margin="dense" fullWidth label="Склад" select value={searchData.timberStorage || ""} id="timberStorage" name="timberStorage" onChange={(e) => { updateSearchData({ timberStorage: e.target.value }); setDataChange(datachange + 1); }}>
                                                {Object.keys(timberStorageList).map((index) => (<MenuItem key={index} value={index}>{timberStorageList[index].uk_UA}</MenuItem>))}
                                            </TextField>
                                            <TextField margin="dense" fullWidth label="Рік заготівлі" id="timberProductionYear" name="timberProductionYear" value={searchData.timberProductionYear || ""} onChange={handleChange} onKeyDown={(e) => { if (e.keyCode == 13) { setDataChange(datachange + 1); } }} />
                                            <TextField margin="dense" fullWidth label="Квартал заготівлі" id="timberProductionQuarter" name="timberProductionQuarter" value={searchData.timberProductionQuarter || ""} onChange={handleChange} onKeyDown={(e) => { if (e.keyCode == 13) { setDataChange(datachange + 1); } }} />
                                        </AccordionDetails>
                                    </Accordion>
                                ) : ""}
                                {searchData.cat == "railwayCargo" ? (
                                    <Accordion>
                                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                            <Typography variant="subtitle2">Вагони</Typography>
                                        </AccordionSummary>
                                        <AccordionDetails style={{ flexDirection: "column" }}>
                                            <TextField margin="dense" fullWidth select label="Код роду вагонів" value={searchData.wagonSpecies || ""} id="wagonSpecies" name="wagonSpecies" onChange={(e) => { updateSearchData({ wagonSpecies: e.target.value }); setDataChange(datachange + 1); }}>
                                                {Object.keys(wagonSpeciesList).map((index) => (<MenuItem key={index} value={wagonSpeciesList[index].key}>{wagonSpeciesList[index].value}</MenuItem>))}
                                            </TextField>
                                            <TextField margin="dense" fullWidth select label="Полігон навантаження" value={searchData.loadingRestriction || ""} id="loadingRestriction" name="loadingRestriction" onChange={(e) => { updateSearchData({ loadingRestriction: e.target.value }); setDataChange(datachange + 1); }}>
                                                {Object.keys(RWObjectNameList).map((index) => (<MenuItem key={index} value={index}>{RWObjectNameList[index]}</MenuItem>))}
                                            </TextField>
                                        </AccordionDetails>
                                    </Accordion>
                                ) : ""}
                                {searchData.cat == "legitimatePropertyLease" || searchData.cat == "legitimatePropertyLease-priorityEnglish" ? (
                                    <Accordion>
                                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                            <Typography variant="subtitle2">Оренда ЗУ</Typography>
                                        </AccordionSummary>
                                        <AccordionDetails style={{ flexDirection: "column" }}>
                                            <TextField margin="dense" fullWidth label="Тип об'єкта (майна)" select value={searchData.LPLItemType || ""} id="LPLItemType" name="LPLItemType" onChange={(e) => { updateSearchData({ LPLItemType: e.target.value }); setDataChange(datachange + 1); }}>
                                                {Object.keys(LPLItemTypeList).map((index) => (<MenuItem key={index} value={index}>{LPLItemTypeList[index]}</MenuItem>))}
                                            </TextField>
                                        </AccordionDetails>
                                    </Accordion>
                                ) : ""}
                                {searchData.cat == "landRental" || searchData.cat == "landSell" || searchData.cat == "landSell-priorityEnglish" ? (
                                    <Accordion>
                                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                            <Typography variant="subtitle2">Земля</Typography>
                                        </AccordionSummary>
                                        <AccordionDetails style={{ flexDirection: "column" }}>
                                            <TextField margin="dense" fullWidth label="Кадастровий номер" id="LRcadastralNumber" name="LRcadastralNumber" value={searchData.LRcadastralNumber || ""} onChange={handleChange} onKeyDown={(e) => { if (e.keyCode == 13) { setDataChange(datachange + 1); } }} />
                                        </AccordionDetails>
                                    </Accordion>
                                ) : ""}
                            </div>
                        </Grid>
                        <Grid item xs={12} md={9}>
                            <div className={classes.listfilters}>
                                <Grid container>
                                    <Grid sm={4} item>
                                        {<Typography className={classes.small} component="b">
                                            {loaded == 0 ? (
                                                <span>
                                                    <CircularProgress color="inherit" size={20} /> {"пошук ..."}
                                                </span>
                                            ) : (
                                                "Знайдено: " + count + " оголошень"
                                            )}
                                        </Typography>}
                                        {searchData.cat == "railwayCargo" ? (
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
                                        {props.config.PROUSERROLE != "guest" ? (
                                            <Btn
                                                size="small"
                                                variant={fav == 1 ? "contained" : "outlined"}
                                                color="secondary"
                                                className={classes.submit}
                                                startIcon={<StarBorderIcon />}
                                                onClick={() => {
                                                    setFav(1 - fav);
                                                    updateSearchData({ fav: 1 - fav });
                                                    updateSearchData({ offset: 0 });


                                                    setDataChange(datachange + 1);
                                                    setPage(0);
                                                }}
                                            >
                                                Обрані аукціони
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
                                        {props.config.PROUSERROLE == "org" ? (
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
                                        {props.config.PROUSERROLE == "memb" && searchData.cat == "timber" ? (
                                            <Btn
                                                size="small"
                                                variant={myPullAuctionOn ? "contained" : "outlined"}
                                                color="primary"
                                                className={classes.usractionbtn}
                                                onClick={() => {
                                                    setMyPullOn(false);
                                                    if (myPullAuctionOn === false) {
                                                        //setUser(props.config.PROUSERID);
                                                        updateSearchData({ user: props.config.PROUSERID });
                                                        setMyPullAuctionOn(true);
                                                        setStatus("active_auction");
                                                        var c = searchData;
                                                        c["limit"] = 100;
                                                        setSearchData(c);
                                                    } else {
                                                        //setUser(0);
                                                        updateSearchData({ user: 0 });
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
                                        {props.config.PROUSERROLE == "memb" && searchData.cat == "timber" && myPullOn ? (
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
                                        {props.config.PROUSERROLE == "memb" && searchData.cat == "timber" ? (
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
                                                        //setUser(props.config.PROUSERID);
                                                        updateSearchData({ user: props.config.PROUSERID });
                                                        setMyOn(true);
                                                    } else {
                                                        //setUser(0);
                                                        updateSearchData({ user: 0 });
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
                                                    location.hash = "drafts";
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
                                        <Menu
                                            id="sort-menu"
                                            anchorEl={sortAnchorEl}
                                            keepMounted
                                            open={Boolean(sortAnchorEl)}
                                            onClose={handleCloseSort}
                                        >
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
                                {loaded == 0 ? (
                                    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                                        <div key={i} style={{ backgroundColor: "#f8f9fc", borderRadius: "1em", padding: "2em 1em", marginBottom: "1em" }}>
                                            <Grid container spacing={3} style={{ padding: "1em 2em" }} alignItems="center">
                                                <Grid sm={2} xs={12} item>
                                                    <Skeleton variant="rect" width="100%" height={100} animation="wave" />
                                                </Grid>
                                                <Grid sm={10} xs={12} item>
                                                    <Grid container spacing={2}>
                                                        <Grid sm={5} xs={12} item>
                                                            <Skeleton width="90%" animation="wave" />
                                                            <Skeleton width="60%" animation="wave" />
                                                            <Skeleton width="40%" animation="wave" />
                                                        </Grid>
                                                        <Grid sm={3} xs={12} item>
                                                            <Skeleton width="80%" animation="wave" />
                                                            <Skeleton width="50%" animation="wave" />
                                                        </Grid>
                                                        <Grid sm={4} xs={12} item>
                                                            <Skeleton width="70%" animation="wave" style={{ marginLeft: "auto" }} />
                                                            <Skeleton width="50%" animation="wave" style={{ marginLeft: "auto" }} />
                                                        </Grid>
                                                    </Grid>
                                                </Grid>
                                            </Grid>
                                        </div>
                                    ))
                                ) : data != null && data.length > 0 ? (
                                    Object.keys(data).map((index) => {
                                        return (
                                            <AuctionMini
                                                index={index}
                                                data={data}
                                                setData={setData}
                                                favIds={favIds}
                                                setFavIds={setFavIds}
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
                                                updateSearchData={updateSearchData}
                                            />
                                        );
                                    })
                                ) : (
                                    <div>Результатів не знайдено</div>
                                )}
                            </div>

                            {loaded == 1 && <div className={classes.paginationwrap}>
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
                                        window.scrollTo({ top: 0, behavior: "smooth" });
                                    }}
                                    onChangeRowsPerPage={(e) => {
                                        setPerPage(e.target.value);
                                        var c = searchData;
                                        c["limit"] = e.target.value;
                                        setSearchData(c);
                                        setDataChange(datachange + 1);
                                        window.scrollTo({ top: 0, behavior: "smooth" });
                                    }}
                                />
                            </div>}
                        </Grid>
                    </Grid>
                </Container>
            ) : (
                ""
            )}
        </div>
    );
}
