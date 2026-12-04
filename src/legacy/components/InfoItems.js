import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import DefList from "../components/DefList.js";
import Grid from "@material-ui/core/Grid";

import RegisterObjectOneJpcProps from "../register/RegisterObjectOneJpcProps.js";
import RegisterObjectOneReProps from "../register/RegisterObjectOneReProps.js";
import RegisterObjectOneVehicleProps from "../register/RegisterObjectOneVehicleProps.js";

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
    },
}));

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

const fuelTypeList = {
    gasoline: {
        en_US: "Gasoline",
        uk_UA: "Бензин",
    },
    diesel: {
        en_US: "Diesel",
        uk_UA: "Дизель",
    },
    naturalGas: {
        en_US: "Natural gas",
        uk_UA: "Газ",
    },
    liquefiedPetroleumGas: {
        en_US: "Liquefied petroleum gas",
        uk_UA: "Зріджений нафтовий газ",
    },
    electric: {
        en_US: "Electric",
        uk_UA: "Електро",
    },
    hybrid: {
        en_US: "Hybrid",
        uk_UA: "Гібридний",
    },
    other: {
        en_US: "Other",
        uk_UA: "Інший",
    },
};

const transmissionList = {
    manual: {
        en_US: "Manual",
        uk_UA: "Механічна",
    },
    automatic: {
        en_US: "Automatic",
        uk_UA: "Автоматична",
    },
    semiAutomatic: {
        en_US: "Semi automatic",
        uk_UA: "Напівавтоматична",
    },
    other: {
        en_US: "Other",
        uk_UA: "Інше",
    },
};

const floorTypeList = {
    aboveGround: {
        en_US: "Above-ground",
        uk_UA: "Надземний",
    },
    pedimental: {
        en_US: "Pedimental",
        uk_UA: "Цокольний",
    },
    basement: {
        en_US: "Basement",
        uk_UA: "Підвальний",
    },
    technical: {
        en_US: "Technical",
        uk_UA: "Технічний",
    },
    attic: {
        en_US: "Attic",
        uk_UA: "Мансардний",
    },
};

const constructionTechnologyList = {
    monolithicFrame: {
        en_US: "Monolithic frame",
        uk_UA: "Монолітно-каркасна",
    },
    panel: {
        en_US: "Panel",
        uk_UA: "Панель",
    },
    insulatedPanel: {
        en_US: "Insulated panel",
        uk_UA: "Утеплена панель",
    },
    brick: {
        en_US: "Brick",
        uk_UA: "Цегла",
    },
    other: {
        en_US: "Other",
        uk_UA: "Iнше",
    },
};

const powerSupplyClassList = {
    first: {
        en_US: "First degree",
        uk_UA: "Перший ступінь",
    },
    second: {
        en_US: "Second degree",
        uk_UA: "Другий ступінь",
    },
    over50: {
        en_US: "Over 50 kW",
        uk_UA: "Понад 50 кВт",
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
    unknown: {
        en_US: "Unknown",
        uk_UA: "Невідомо",
    },
};

const registrationStatusList = {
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

const wagonSpeciesList = {
    95: "хопери-зерновози - 95",
    60: "напіввагони - 60",
    40: "платформи - 40",
    70: "цистерни - 70",
    20: "криті - 20",
    41: "платформа 2х ярусна для перевезення автомобілів - 41",
    61: "напіввагони глуходонні - 61",
    73: "цистерни нафтоналивні інвентарного парку - 73",
    74: "цистерни інвентарного парку - 74",
    75: "цистерни для в`язких нафтопродуктів - 75",
    76: "цистерни для хімічних вантажів - 76",
    77: "цистерни для світлого наливу - 77",
    78: "цистерни для перевезення харчових вантажів - 78",
    79: "цистерни для темного наливу - 79",
    80: "ізотермічні - 80",
    82: "вагони-термоси - 82",
    87: "рефрижераторні - 87",
    91: "криті для легковагових вантажів - 91",
    92: "мінераловози - 92",
    93: "цементовози - 93",
    94: "окатишевози - 94",
    96: "платформи фітінгові - 96",
    97: "аппатітовози - 97",
    99: "транспортери - 99",
    90: "інші - 90",
};

const typeList = {
    realEstate: "Нерухоме майно",
    jointPropertyComplex: "ЄМК",
    otherProperty: "Інше окреме індивідуально визначене майно",
    vehicle: "Транспортний засіб",
};

const loadObjectList = {
    1: "Залізнична адміністрація",
    2: "Залізниця",
    3: "Станція",
};

const TimberAddParamList = {
    timberProductionYear: "Рік",
    timberProductionQuarter: "Квартал",
    timberSortment: "Сортимент",
    timberLength: "Довжина",
    timberStorage: "Склад",
    timberDiameter: "Діаметр",
    timberSpecies: "Порода",
    timberClass: "Клас",
};

const DmList = {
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

const TimberPropsFormater = (id, scheme) => {
    var res = id;

    if (scheme == "timberClass" && timberClassList[id] != undefined) {
        res = timberClassList[id].uk_UA;
    } else if (scheme == "timberDiameter" && timberDiameterList[id] != undefined) {
        res = timberDiameterList[id].uk_UA;
    } else if (scheme == "timberSortment" && timberSortmentList[id] != undefined) {
        res = timberSortmentList[id].uk_UA;
    } else if (scheme == "timberSpecies" && timberSpeciesList[id] != undefined) {
        res = timberSpeciesList[id].uk_UA;
    } else if (scheme == "timberStorage" && timberStorageList[id] != undefined) {
        res = timberStorageList[id].uk_UA;
    }

    return res;
};

function DateDayFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

function DateFormater(props) {
    var res = "";
    if (props.period) {
        if (props.period.dateFrom && props.period.dateFrom != "") {
            var start = new Date(props.period.dateFrom);
            res += "з " + start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
        }
        if (props.period.dateTill && props.period.dateTill != "") {
            var stop = new Date(props.period.dateTill);
            res += " по " + stop.toLocaleDateString("uk-UA") + " " + stop.toLocaleTimeString("uk-UA");
        }
    }
    return <div>{res}</div>;
}

function AdditionalClassificationsFormater(props) {
    return (
        <div>
            {props.data[props.i].additionalClassifications
                ? Object.keys(props.data[props.i].additionalClassifications).map((j) => {
                    return (
                        <div>
                            {
                                TimberAddParamList[props.data[props.i].additionalClassifications[j].scheme]
                                    ? TimberAddParamList[props.data[0].additionalClassifications[j].scheme] +
                                    ": " +
                                    TimberPropsFormater(
                                        props.data[0].additionalClassifications[j].id,
                                        props.data[0].additionalClassifications[j].scheme
                                    )
                                    : DmList[props.data[0].additionalClassifications[j].id]
                                        ? DmList[props.data[0].additionalClassifications[j].id].uk_UA
                                        : props.data[props.i].additionalClassifications[j].scheme +
                                            ": " +
                                            props.data[props.i].additionalClassifications[j].id
                                            + " - " +
                                            props.data[props.i].additionalClassifications[j].description != undefined
                                            ? props.data[props.i].additionalClassifications[j].scheme + ": "
                                            + props.data[props.i].additionalClassifications[j].id + " - "
                                            + props.data[props.i].additionalClassifications[j].description.uk_UA : ""
                            }
                        </div>
                    );
                })
                : ""}
        </div>
    );
}

function AddressFromater(address) {
    var res = "";
    if (address) {
        if (address.postalCode && address.postalCode != "") {
            res += address.postalCode;
        }
        if (address.countryName && address.countryName.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.countryName.uk_UA;
        }
        if (address.region && address.region.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.region.uk_UA;
        }
        if (address.locality && address.locality.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.locality.uk_UA;
        }
        if (address.streetAddress && address.streetAddress.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.streetAddress.uk_UA;
        }
        if (address.addressID && address.addressID.id != "") {
            res += " (" + address.addressID.id + " - " + address.addressID.name.uk_UA + ")";
        }
    }

    return res;
}

function ARItem(props) {
    return (
        <Grid container spacing={2}>
            <Grid item xs={6}>
                {props.name}
            </Grid>
            <Grid item xs={6}>
                {props.value}
            </Grid>
        </Grid>
    );
}

function AuctionRestrictionExc(props) {
    const loadObjectList = {
        1: "Залізнична адміністрація",
        2: "Залізниця",
        3: "Станція",
    };

    const loadObjectTypeList = {
        1: "полігону навантаження",
        2: "полігону вивантаження",
    };

    return (
        <div>
            {props.data ? (
                Object.keys(props.data).map((index) => {
                    return (
                        <div key={index}>
                            <div>№ {Number(index) + 1}</div>
                            <ARItem name="Ознака об'єкту полігону виключення" value={loadObjectList[props.data[index].exclusionObject]} />
                            <ARItem name="Ознака приналежності до" value={loadObjectTypeList[props.data[index].exclusionObjectType]} />
                            <ARItem name="Код об'єкту полігону виключення" value={props.data[index].exclusionObjectCode} />
                            <ARItem name="Найменування об'єкту полігону виключення" value={props.data[index].exclusionObjectName} />
                        </div>
                    );
                })
            ) : (
                <div></div>
            )}
        </div>
    );
}

function AuctionRestriction(props) {
    return (
        <div>
            {props.data ? (
                Object.keys(props.data).map((index) => {
                    return (
                        <div key={index}>
                            <div>№ {Number(index) + 1}</div>
                            <ARItem name="Ознака об'єкту полігону навантаження" value={loadObjectList[props.data[index].loadObject]} />
                            <ARItem name="Код об'єкту полігону навантаження" value={props.data[index].loadObjectCode} />
                            <ARItem name="Найменування об'єкту полігону навантаження" value={props.data[index].loadObjectName} />
                            <ARItem name="Ознака об'єкту полігону вивантаження" value={loadObjectList[props.data[index].unloadObject]} />
                            <ARItem name="Код об'єкту полігону вивантаження" value={props.data[index].unloadObjectCode} />
                            <ARItem name="Найменування об'єкту полігону вивантаження" value={props.data[index].unloadObjectName} />
                            <ARItem
                                name="Виключення з полігону навантаження/вивантаження"
                                value={<AuctionRestrictionExc data={props.data[index].auctionRestrictionExc} />}
                            />
                        </div>
                    );
                })
            ) : (
                <div></div>
            )}
        </div>
    );
}

/*[
    {
        "auctionRestriction": [
            {
                "loadObject": "2",
                "loadObjectCode": "34444",
                "loadObjectName": "ddffffff",
                "unloadObject": "3",
                "unloadObjectCode": "2333",
                "unloadObjectName": "ddfffffffff",
                "auctionRestrictionExc": [
                    {
                        "exclusionObject": "2",
                        "exclusionObjectType": "ffffffffff",
                        "exclusionObjectCode": "ddddddddd",
                        "exclusionObjectName": "полігону навантаження"
                    }
                ]
            }
        ]
    }
]*/

export default function Info(props) {
    const classes = useStyles();

    const data = [];

    const checkProps = (v) => {
        switch (v) {
            case true:
                return "Так";
            case false:
                return "Ні";
        }

        return "";
    };

    const getItemType = (index) => {
        var res = "";
        var c = props.data[index].classification.id;
        var c2 = c.substr(0, 2);

        if (classMap[c2] != undefined) {
            res = classMap[c2];
        } else if (classMap[c] != undefined) {
            res = classMap[c];
        }

        return res;
    };

    Object.keys(props.data).map((index) => {
        var tmpdata = [
            {
                name: "Тип об'єкта майна",
                value: props.data[index].itemType ? typeList[props.data[index].itemType] : "",
                hint: "",
            },
            {
                name: "Опис",
                value: props.data[index].description.uk_UA,
                hint: "",
            },
            {
                name: "Класифікатор",
                value:
                    props.data[index].classification && Object.keys(props.data[index].classification).length != 0
                        ? props.data[index].classification.scheme +
                        ": " +
                        props.data[index].classification.id +
                        " " +
                        props.data[index].classification.description.uk_UA
                        : "",
                hint: "",
            },
            {
                name: "Додаткові класифікатори",
                value: <AdditionalClassificationsFormater i={index} data={props.data} />,
                hint: "",
            },
            {
                name: "Кількість",
                value: props.data[index].quantity,
                hint: "",
            },
            {
                name: "Одиниці",
                value: props.data[index].unit ? props.data[index].unit.code + " - " + props.data[index].unit.name.uk_UA : "",
                hint: "",
            },
            {
                name: "Місцезнаходження",
                //value: "04112, Україна, Київ, м. Київ, Дегтярівська 10",
                value: AddressFromater(props.data[index].address),
                hint: "",
            },
            {
                name: "Широта",
                value: props.data[index].location ? props.data[index].location.latitude : "",
                hint: "",
            },
            {
                name: "Довгота",
                value: props.data[index].location ? props.data[index].location.longitude : "",
                hint: "",
            },
            {
                name: "Висота",
                value: props.data[index].location ? props.data[index].location.elevation : "",
                hint: "",
            },
            {
                name: "Обмежене в обороті майно",
                value:
                    props.data[index].limitedCirculationProperty != undefined
                        ? props.data[index].limitedCirculationProperty === true
                            ? "Так"
                            : "Ні"
                        : "",
                hint: "",
            },
            {
                name: "Обмеження для майна з обмеженим оборотом",
                value: props.data[index].limitedCirculationPropertyDescription
                    ? props.data[index].limitedCirculationPropertyDescription.uk_UA
                    : "",
                hint: "",
            },
        ];

        if (props.data[index].registrationDetails) {
            tmpdata.push({
                name: "Стан державної реєстрації об'єкту",
                value: props.data[index].registrationDetails.registrationStatus
                    ? registrationStatusList[props.data[index].registrationDetails.registrationStatus].uk_UA
                    : "",
                hint: "",
            });
            tmpdata.push({
                name: "Номер запису",
                value: props.data[index].registrationDetails.registrationID,
                hint: "",
            });
            tmpdata.push({
                name: "Дата реєстрації",
                value: <DateDayFormater period={props.data[index].registrationDetails.registrationDate} />,
                hint: "",
            });
        }

        if (props.data[index].itemProps != undefined) {
            tmpdata.push({
                name: "Площа ділянки, га",
                value: props.data[index].itemProps.landArea,
                hint: "",
            });
            tmpdata.push({
                name: "Кадастровий номер",
                value: props.data[index].itemProps.cadastralNumber,
                hint: "",
            });
            tmpdata.push({
                name: "Тип власності",
                value: ownershipTypeList[props.data[index].itemProps.ownershipType]
                    ? ownershipTypeList[props.data[index].itemProps.ownershipType].uk_UA
                    : "",
                hint: "",
            });
            tmpdata.push({
                name: "Присутні обтяження",
                value: checkProps(props.data[index].itemProps.hasEncumbrances),
                hint: "",
            });
            tmpdata.push({
                name: "Інформація про наявні обтяження",
                value: encumbrancesList[props.data[index].itemProps.encumbrances]
                    ? encumbrancesList[props.data[index].itemProps.encumbrances].uk_UA
                    : "",
                hint: "",
            });
            tmpdata.push({
                name: "Наявні співвласники",
                value: checkProps(props.data[index].itemProps.hasJointOwnership),
                hint: "",
            });
            tmpdata.push({
                name: "Інформація про співвласників",
                value: props.data[index].itemProps.jointOwnership,
                hint: "",
            });
            tmpdata.push({
                name: "Інженерні мережі наявні",
                value: checkProps(props.data[index].itemProps.hasUtilitiesAvailability),
                hint: "",
            });
            tmpdata.push({
                name: "Інформація про інженерні мережі",
                value: props.data[index].itemProps.utilitiesAvailability,
                hint: "",
            });

            if (getItemType(index) == "LandProps") {
                //Land
                tmpdata.push({
                    name: "Площа ділянки, га",
                    value: props.data[index].itemProps.landArea,
                    hint: "",
                });
                tmpdata.push({
                    name: "Кадастровий номер",
                    value: props.data[index].itemProps.cadastralNumber,
                    hint: "",
                });
                tmpdata.push({
                    name: "Тип власності",
                    value: ownershipTypeList[props.data[index].itemProps.ownershipType]
                        ? ownershipTypeList[props.data[index].itemProps.ownershipType].uk_UA
                        : "",
                    hint: "",
                });
                tmpdata.push({
                    name: "Присутні обтяження",
                    value: checkProps(props.data[index].itemProps.hasEncumbrances),
                    hint: "",
                });
                tmpdata.push({
                    name: "Інформація про наявні обтяження",
                    value: encumbrancesList[props.data[index].itemProps.encumbrances]
                        ? encumbrancesList[props.data[index].itemProps.encumbrances].uk_UA
                        : "",
                    hint: "",
                });
                tmpdata.push({
                    name: "Наявні співвласники",
                    value: checkProps(props.data[index].itemProps.hasJointOwnership),
                    hint: "",
                });
                tmpdata.push({
                    name: "Інформація про співвласників",
                    value: props.data[index].itemProps.jointOwnership,
                    hint: "",
                });
                tmpdata.push({
                    name: "Інженерні мережі наявні",
                    value: checkProps(props.data[index].itemProps.hasUtilitiesAvailability),
                    hint: "",
                });
                tmpdata.push({
                    name: "Інформація про інженерні мережі",
                    value: props.data[index].itemProps.utilitiesAvailability,
                    hint: "",
                });
                tmpdata.push({
                    value: props.data[index].itemProps.landIntendedUse,
                    name: "Поточне використання земельної ділянки",
                    hint: "",
                });
                tmpdata.push({
                    value: props.data[index].itemProps.specialLandPurpose,
                    name: "Цільове призначення земельної ділянки",
                    hint: "",
                });
            } else if (getItemType(index) == "VehicleProps") {
                //Vehicle
                tmpdata.push({
                    value: props.data[index].itemProps.brand,
                    name: "Марка транспортного засобу",
                    hint: "",
                });

                tmpdata.push({
                    value: props.data[index].itemProps.model,
                    name: "Модель транспортного засобу",
                    hint: "",
                });

                tmpdata.push({
                    value: props.data[index].itemProps.productionYear,
                    name: "Рік випуску",
                    hint: "",
                });

                tmpdata.push({
                    value: props.data[index].itemProps.engineCapacity,
                    name: "Об’єм двигуна, см³",
                    hint: "",
                });

                tmpdata.push({
                    value: fuelTypeList[props.data[index].itemProps.fuelType]
                        ? fuelTypeList[props.data[index].itemProps.fuelType].uk_UA
                        : "",
                    name: "Тип палива",
                    hint: "",
                });

                tmpdata.push({
                    value: transmissionList[props.data[index].itemProps.transmission]
                        ? transmissionList[props.data[index].itemProps.transmission].uk_UA
                        : "",
                    name: "Тип коробки передач",
                    hint: "",
                });

                tmpdata.push({
                    value: props.data[index].itemProps.kilometrage,
                    name: "Пробіг, км",
                    hint: "",
                });

                tmpdata.push({
                    value: props.data[index].itemProps.configuration,
                    name: "Комплектація",
                    hint: "",
                });

                tmpdata.push({
                    value: props.data[index].itemProps.damagedDescription,
                    name: "Опис пошкоджень",
                    hint: "",
                });

                tmpdata.push({
                    value: checkProps(props.data[index].itemProps.damagePresence),
                    name: "Потреба у ремонті",
                    hint: "",
                });

                tmpdata.push({
                    value: props.data[index].itemProps.color,
                    name: "Колір",
                    hint: "",
                });

                tmpdata.push({
                    value: props.data[index].itemProps.identificationNumber,
                    name: "Номер кузова або шасі",
                    hint: "",
                });

                tmpdata.push({
                    value: props.data[index].itemProps.condition,
                    name: "Технічний стан",
                    hint: "",
                });
            } else if (getItemType(index) == "JointPropertyComplexProps") {
                //jcp
                tmpdata.push({
                    value: props.data[index].itemProps.quantityAndNomenclature,
                    name: "Обсяг та основна номенклатура продукції (робіт, послуг), у тому числі експортної",
                    hint: "",
                });
                tmpdata.push({
                    value: props.data[index].itemProps.workplacesQuantity,
                    name: "Кількість робочих місць, ociб",
                    hint: "",
                });
                tmpdata.push({
                    value: props.data[index].itemProps.buildingsInformation,
                    name:
                        "Відомості про будівлі (споруди, приміщення) єдиного майнового комплексу в обсязі, передбаченому для інформації про нерухоме майно",
                    hint: "",
                });
                tmpdata.push({
                    value: props.data[index].itemProps.landPlotInformation,
                    name: "Відомості про земельну ділянку, на якій розташовано єдиний майновий комплекс",
                    hint: "",
                });
                tmpdata.push({
                    value: props.data[index].itemProps.mainObligations,
                    name: "Основні зобов’язання (договірні та позадоговірні)",
                    hint: "",
                });
                tmpdata.push({
                    value: props.data[index].itemProps.landProps ? props.data[index].itemProps.landProps.landArea : "",
                    name: "Площа ділянки, га",
                    hint: "",
                });
                tmpdata.push({
                    value: props.data[index].itemProps.landProps ? props.data[index].itemProps.landProps.cadastralNumber : "",
                    name: "Кадастровий номер",
                    hint: "",
                });
                tmpdata.push({
                    value:
                        props.data[index].itemProps.landProps && props.data[index].itemProps.landProps.ownershipType
                            ? ownershipTypeList[props.data[index].itemProps.landProps.ownershipType].uk_UA
                            : "",
                    name: "Тип власності",
                    hint: "",
                });
                tmpdata.push({
                    name: "Присутні обтяження",
                    value: checkProps(props.data[index].itemProps.landProps.hasEncumbrances),
                    hint: "",
                });
                tmpdata.push({
                    name: "Інформація про наявні обтяження",
                    value: encumbrancesList[props.data[index].itemProps.landProps.encumbrances]
                        ? encumbrancesList[props.data[index].itemProps.landProps.encumbrances].uk_UA
                        : "",
                    hint: "",
                });
                tmpdata.push({
                    name: "Наявні співвласники",
                    value: checkProps(props.data[index].itemProps.landProps.hasJointOwnership),
                    hint: "",
                });
                tmpdata.push({
                    name: "Інформація про співвласників",
                    value: props.data[index].itemProps.landProps.jointOwnership,
                    hint: "",
                });
                tmpdata.push({
                    name: "Інженерні мережі наявні",
                    value: checkProps(props.data[index].itemProps.landProps.hasUtilitiesAvailability),
                    hint: "",
                });
                tmpdata.push({
                    name: "Інформація про інженерні мережі",
                    value: props.data[index].itemProps.landProps.utilitiesAvailability,
                    hint: "",
                });
                tmpdata.push({
                    value: props.data[index].itemProps.landProps ? props.data[index].itemProps.landProps.landIntendedUse : "",
                    name: "Поточне використання земельної ділянки",
                    hint: "",
                });
            } else if (getItemType(index) == "RealEstateProps") {
                //reProps
                tmpdata.push({
                    name: "Загальна площа будівлі, кв.м.",
                    value: props.data[index].itemProps.totalBuildingArea,
                    hint: "",
                });

                tmpdata.push({
                    name: "Загальна площа об'єкта в будівлі, кв.м.",
                    value: props.data[index].itemProps.totalObjectArea,
                    hint: "",
                });
                tmpdata.push({
                    name: "Корисна площа об'єкта в будівлі, кв.м.",
                    value: props.data[index].itemProps.usableArea,
                    hint: "",
                });
                tmpdata.push({
                    name: "Рік будівництва",
                    value: props.data[index].itemProps.constructionYear,
                    hint: "",
                });
                tmpdata.push({
                    name: "Технологія будівництва",
                    value: constructionTechnologyList[props.data[index].itemProps.constructionTechnology]
                        ? constructionTechnologyList[props.data[index].itemProps.constructionTechnology].uk_UA
                        : "",
                    hint: "",
                });
                tmpdata.push({
                    name: "Житлова площа, кв. м",
                    value: props.data[index].itemProps.livingArea,
                    hint: "",
                });
                tmpdata.push({
                    name: "Площа кухні, кв. м",
                    value: props.data[index].itemProps.kitchenArea,
                    hint: "",
                });
                tmpdata.push({
                    name: "Площа ділянки, кв. м",
                    value: props.data[index].itemProps.landArea,
                    hint: "",
                });
                tmpdata.push({
                    name: "Місце розташування об’єкта в будівлі",
                    value: floorTypeList[props.data[index].itemProps.locationInBuilding]
                        ? floorTypeList[props.data[index].itemProps.locationInBuilding].uk_UA
                        : "",
                    hint: "",
                });
                tmpdata.push({
                    name: "Номер поверху або поверхів",
                    value: props.data[index].itemProps.floors,
                    hint: "",
                });
                tmpdata.push({
                    name: "Технічний стан об'єкта",
                    value: props.data[index].itemProps.generalCondition,
                    hint: "",
                });
                tmpdata.push({
                    name: "Чи приєднаний об'єкт до електромережі",
                    value: checkProps(props.data[index].itemProps.serviceElectricity),
                    hint: "",
                });
                tmpdata.push({
                    name: "Потужність електромережі, кВт",
                    value: props.data[index].itemProps.powerSupplyCapacity,
                    hint: "",
                });
                tmpdata.push({
                    name: "Ступінь потужності електромережі",
                    value: powerSupplyClassList[props.data[index].itemProps.powerSupplyClass]
                        ? powerSupplyClassList[props.data[index].itemProps.powerSupplyClass].uk_UA
                        : "",
                    hint: "",
                });
                tmpdata.push({
                    name: "Водозабезпечення присутнє",
                    value: checkProps(props.data[index].itemProps.serviceWater),
                    hint: "",
                });
                tmpdata.push({
                    name: "Каналізація присутня",
                    value: checkProps(props.data[index].itemProps.serviceSewerage),
                    hint: "",
                });
                tmpdata.push({
                    name: "Газифікація присутня",
                    value: checkProps(props.data[index].itemProps.serviceGas),
                    hint: "",
                });
                tmpdata.push({
                    name: "Централізоване опалення присутнє",
                    value: checkProps(props.data[index].itemProps.serviceCentralHeating),
                    hint: "",
                });
                tmpdata.push({
                    name: "Автономне опалення присутнє",
                    value: checkProps(props.data[index].itemProps.serviceAutonomousHeating),
                    hint: "",
                });
                tmpdata.push({
                    name: "Лічильник опалення присутній",
                    value: checkProps(props.data[index].itemProps.serviceHeatingCounter),
                    hint: "",
                });
                tmpdata.push({
                    name: "Вентиляція присутня",
                    value: checkProps(props.data[index].itemProps.serviceVentilation),
                    hint: "",
                });
                tmpdata.push({
                    name: "Кондиціонування присутнє",
                    value: checkProps(props.data[index].itemProps.serviceAirConditioning),
                    hint: "",
                });
                tmpdata.push({
                    name: "Телефонізація присутня",
                    value: checkProps(props.data[index].itemProps.servicePhone),
                    hint: "",
                });
                tmpdata.push({
                    name: "Телебачення присутнє",
                    value: checkProps(props.data[index].itemProps.serviceTV),
                    hint: "",
                });
                tmpdata.push({
                    name: "Інтернет присутній",
                    value: checkProps(props.data[index].itemProps.serviceInternet),
                    hint: "",
                });
                tmpdata.push({
                    name: "Ліфт присутній",
                    value: checkProps(props.data[index].itemProps.serviceElevator),
                    hint: "",
                });
                tmpdata.push({
                    name: "Охоронна сигналізація присутня",
                    value: checkProps(props.data[index].itemProps.serviceSecurityAlarm),
                    hint: "",
                });
                tmpdata.push({
                    name: "Пожежна сигналізація присутня",
                    value: checkProps(props.data[index].itemProps.serviceFireAlarm),
                    hint: "",
                });
                tmpdata.push({
                    name: "Додаткова інформація щодо комунікацій, що є в об'єкті",
                    value: props.data[index].itemProps.servicesDescription,
                    hint: "",
                });
                tmpdata.push({
                    name: "Інформація про наявність окремих особових рахунків",
                    value: props.data[index].itemProps.servicesAccounting,
                    hint: "",
                });
                tmpdata.push({
                    name: "Інформація щодо компенсації балансоутримувачу сплати земельного податку",
                    value: props.data[index].itemProps.landTax,
                    hint: "",
                });
                tmpdata.push({
                    name: "Не житлова площа, кв. м",
                    value: props.data[index].itemProps.notLivingArea,
                    hint: "",
                });
                tmpdata.push({
                    name: "Кількість кімнат або приміщень",
                    value: props.data[index].itemProps.numberOfRooms,
                    hint: "",
                });
                tmpdata.push({
                    name: "Поверховість будинку",
                    value: props.data[index].itemProps.numberOfStoreys,
                    hint: "",
                });
                tmpdata.push({
                    name: "Інформація про допоміжні, підсобні приміщення та споруди",
                    value: props.data[index].itemProps.utilityRoomsDescription,
                    hint: "",
                });
                tmpdata.push({
                    name:
                        "Інформація про наявність інших зареєстрованих, крім боржника, мешканців (зокрема дітей), орендарів та інших користувачів приміщення",
                    value: props.data[index].itemProps.realEstateTenantsInfo,
                    hint: "",
                });
            }
        }

        data.push(tmpdata);
    });

    return (
        <div className={classes.root}>
            {Object.keys(data).map((index) => {
                return (
                    <div>
                        <DefList key={index} data={data[index]} />
                        {/*(props.data[index].itemType && props.data[index].itemType == "vehicle" && (
                            <RegisterObjectOneVehicleProps index={index} data={props.data} itemsname="items" />
                        )) ||
                            (props.data[index].itemType && props.data[index].itemType == "jointPropertyComplex" && (
                                <RegisterObjectOneJpcProps index={index} data={props.data} itemsname="items" isauctions={true} />
                            )) ||
                            (props.data[index].itemType && props.data[index].itemType == "realEstate" && (
                                <RegisterObjectOneReProps index={index} data={props.data} itemsname="items" />
                            ))*/}
                    </div>
                );
            })}
        </div>
    );
}
