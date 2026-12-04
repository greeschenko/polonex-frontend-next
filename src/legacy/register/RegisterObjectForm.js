import React from "react";
import produce from "immer";
import { set, has } from "lodash";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import TextField from "@material-ui/core/TextField";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import InputAdornment from "@material-ui/core/InputAdornment";
import Checkbox from "@material-ui/core/Checkbox";
import AddIcon from "@material-ui/icons/Add";
import BtnSquare from "../components/BtnSquare.js";
import Btn from "../components/Btn.js";
import MenuItem from "@material-ui/core/MenuItem";
import CloseIcon from "@material-ui/icons/Close";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import ROFCurrentTenant from "./ROFCurrentTenant.js";
import ROFDecisions from "./ROFDecisions.js";
import ROFDocs from "./ROFDocs.js";
import ROFGoverner from "./ROFGoverner.js";
import ROFItems from "./ROFItems.js";
import ROFMain from "./ROFMain.js";
import ROFPropertyOwner from "./ROFPropertyOwner.js";
import ROFRules from "./ROFRules.js";
import ROFSellingEntity from "./ROFSellingEntity.js";
import ROFStepper from "./ROFStepper.js";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0",
    },
    btn: {
        marginBottom: "1em",
    },
}));

const relatedOrganizationsList = {
    propertyOwner: "Балансоутримувач",
    sellingEntity: "Орендодавець",
    governer: "Керуюча організація",
    currentTenant: "Чинний орендар",
};

const ua_identifiersList = {
    "UA-EDR": {
        country: "Ukraine",
        legalNameEn: "EDRPOU",
        legalNameUa: "ЄДРПОУ",
        pattern: "[0-9]{8}$",
    },
    /*"UA-IPN": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН",
        pattern: "[0-9]{10}$",
    },
    "UA-PASSPORT": {
        country: "Ukraine",
        legalNameEn: "Passport",
        legalNameUa: "Паспорт",
        pattern: "[А-ЯA-Z]{2}[0-9]{6}$",
    },
    "UA-ID-CARD": {
        country: "Ukraine",
        legalNameEn: "ID Card",
        legalNameUa: "ID-карта",
        pattern: "[0-9]{9}$",
    },*/
};

function enhancedReducer(state, updateArg) {
    // check if the type of update argument is a callback function
    if (updateArg.constructor === Function) {
        return {
            ...state,
            ...updateArg(state),
        };
    }

    // if the type of update argument is an object
    if (updateArg.constructor === Object) {
        // does the update object have _path and _value as it's keys
        // if yes then use them to update deep object values
        if (has(updateArg, "_path") && has(updateArg, "_value")) {
            const { _path, _value } = updateArg;

            return produce(state, (draft) => {
                set(draft, _path, _value);
            });
        } else {
            return {
                ...state,
                ...updateArg,
            };
        }
    }
}

export default function RegisterObjectForm(props) {
    const classes = useStyles();

    const [objtype, setObjType] = React.useState(null);
    const [formstep, setFormStep] = React.useState("main");

    const [selectedDate, setSelectedDate] = React.useState(null);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    const testState = {
        title: {
            uk_UA: "ddddddddddd ddddddddd ddddddddd",
            en_US: "",
        },
        relatedOrganizations: {
            propertyOwner: {
                name: {
                    uk_UA: "пересолоджувати головистий лінтюга",
                    en_US: "",
                },
                identifier: {
                    scheme: "UA-EDR",
                    legalName: {
                        uk_UA: "пересолоджувати головистий лінтюга",
                        en_US: "",
                    },
                    id: "37817490",
                },
                address: {
                    addressID: {
                        scheme: "koatuu",
                        id: "",
                    },
                    streetAddress: {
                        uk_UA: "ракляцький мандрика різнити, 5",
                        en_US: "",
                    },
                    locality: {
                        uk_UA: "Одеса",
                        en_US: "",
                    },
                    region: {
                        uk_UA: "ОДЕСЬКА ОБЛАСТЬ",
                        en_US: "",
                    },
                    postalCode: "18821",
                    countryName: {
                        uk_UA: "Україна",
                        en_US: "",
                    },
                },
                contactPoint: {
                    name: {
                        uk_UA: "тудою стирта очевидьки",
                        en_US: "",
                    },
                    email: "bYn4H10cj3xK9Iyp@GMAIL.COM",
                    telephone: "+380717975831",
                    url: "https://n03blHmFkyUSQTXz.org.ua/",
                },
                representativeInfo: "representativeInfo: тараракання двойлезний дешперувати",
            },
            sellingEntity: {
                name: {
                    uk_UA: "чортячий шамшити попомуштрувати",
                    en_US: "",
                },
                identifier: {
                    scheme: "UA-EDR",
                    legalName: {
                        uk_UA: "чортячий шамшити попомуштрувати",
                        en_US: "",
                    },
                    id: "23825045",
                },
                address: {
                    addressID: {
                        scheme: "koatuu",
                        id: "",
                    },
                    streetAddress: {
                        uk_UA: "осмолювати моня уректи, 24",
                        en_US: "",
                    },
                    locality: {
                        uk_UA: "Житомир",
                        en_US: "",
                    },
                    region: {
                        uk_UA: "ЖИТОМИРСЬКА ОБЛАСТЬ",
                        en_US: "",
                    },
                    postalCode: "84571",
                    countryName: {
                        uk_UA: "Україна",
                        en_US: "",
                    },
                },
                contactPoint: {
                    name: {
                        uk_UA: "рахубно муркотати шамшити",
                        en_US: "",
                    },
                    email: "RQgrmVFz52jXiB1l@GMAIL.COM",
                    telephone: "+380209631544",
                    url: "https://UePORbntkJvExyrV.org.ua/",
                },
                representativeInfo: "representativeInfo: бердник вимастити прокормитися",
            },
            /*governer: {
                name: {
                    uk_UA: "хльорка прошколярувати робак",
                    en_US: "",
                },
                identifier: {
                    scheme: "UA-EDR",
                    legalName: {
                        uk_UA: "хльорка прошколярувати робак",
                        en_US: "",
                    },
                    id: "37746510",
                },
                address: {
                    streetAddress: {
                        uk_UA: "пообробляти віявки лакейча, 9",
                        en_US: "",
                    },
                    locality: {
                        uk_UA: "Суми",
                        en_US: "",
                    },
                    region: {
                        uk_UA: "СУМСЬКА ОБЛАСТЬ",
                        en_US: "",
                    },
                    postalCode: "17455",
                    countryName: {
                        uk_UA: "Україна",
                        en_US: "",
                    },
                },
                contactPoint: {
                    name: {
                        uk_UA: "чекман аркан відом",
                        en_US: "",
                    },
                    email: "WL3Cf4hRKqTBFxge@GMAIL.COM",
                    telephone: "+380177345695",
                    url: "https://b42KPqMJyklHQZiB.org.ua/",
                },
                representativeInfo: "representativeInfo: мандрика ужисько пополошити",
            },*/
            governer: {
                name: {
                    uk_UA: "",
                    en_US: "",
                },
                identifier: {
                    scheme: "UA-EDR",
                    legalName: {
                        uk_UA: "",
                        en_US: "",
                    },
                    id: "",
                },
                address: {
                    streetAddress: {
                        uk_UA: "",
                        en_US: "",
                    },
                    locality: {
                        uk_UA: "",
                        en_US: "",
                    },
                    region: {
                        uk_UA: "",
                        en_US: "",
                    },
                    postalCode: "",
                    countryName: {
                        uk_UA: "",
                        en_US: "",
                    },
                },
                contactPoint: {
                    name: {
                        uk_UA: "",
                        en_US: "",
                    },
                    email: "",
                    telephone: "",
                    url: "",
                },
                representativeInfo: "",
            },
            /*currentTenant: {
                name: {
                    uk_UA: "гаріль наблювати справність",
                    en_US: "",
                },
                identifier: {
                    scheme: "UA-EDR",
                    legalName: {
                        uk_UA: "гаріль наблювати справність",
                        en_US: "",
                    },
                    id: "65695700",
                },
                address: {
                    streetAddress: {
                        uk_UA: "нечулий приспа телевізорі, 9",
                        en_US: "",
                    },
                    locality: {
                        uk_UA: "Вінниця",
                        en_US: "",
                    },
                    region: {
                        uk_UA: "ВІННИЦЬКА ОБЛАСТЬ",
                        en_US: "",
                    },
                    postalCode: "31546",
                    countryName: {
                        uk_UA: "Україна",
                        en_US: "",
                    },
                },
                contactPoint: {
                    name: {
                        uk_UA: "кіска чуркати гильце",
                        en_US: "",
                    },
                    email: "SRJ1bzW0EgYNM7cI@GMAIL.COM",
                    telephone: "+380944806806",
                    url: "https://KdcFbw8hsXmNZQPG.org.ua/",
                },
                representativeInfo: "representativeInfo: вивагом новонаставлений золотокрилий",
            },*/
            currentTenants: [
                {
                    name: {
                        uk_UA: "",
                        en_US: "",
                    },
                    identifier: {
                        scheme: "UA-EDR",
                        legalName: {
                            uk_UA: "",
                            en_US: "",
                        },
                        id: "",
                    },
                    address: {
                        streetAddress: {
                            uk_UA: "",
                            en_US: "",
                        },
                        locality: {
                            uk_UA: "",
                            en_US: "",
                        },
                        region: {
                            uk_UA: "",
                            en_US: "",
                        },
                        postalCode: "",
                        countryName: {
                            uk_UA: "Україна",
                            en_US: "",
                        },
                    },
                    contactPoint: {
                        name: {
                            uk_UA: "",
                            en_US: "",
                        },
                        email: "",
                        telephone: "",
                        url: "",
                    },
                    representativeInfo: "",
                }
            ],
            ownershipType: "municipal",
        },
        statusesDecisions: {
            listType: "First",
            statusInList: "waiting",
            propertyOwnerApproval: {
                verificationPresence: true,
                x_verificationDocuments:
                    "x_verificationDocuments: Поволовщина обліплювання білошка кулага змерлий поросль морща буддень заведисвіток бердник.",
            },
            sellingEntityApproval: {
                verificationPresence: false,
                x_verificationDocuments:
                    "x_verificationDocuments: Жерлистий замішанина гривенний займати священників перетлівати надкусити кромка переділка людино.",
            },
            governingEntityApproval: {
                verificationPresence: "present",
                x_verificationDocuments:
                    "x_verificationDocuments: Побабіти попомуштрувати борозний рдитися чекман упімнути виламуватися віявки гаїна потіпаха.",
            },
            maintenanceRepairAgreement: {
                verificationPresence: false,
                x_verificationDocuments:
                    "x_verificationDocuments: Головистий вимастити цяв! обдарити оленя стереження муркотати попомуштрувати попороскошувати підсмалити.",
            },
            privatizationDecision: {
                verificationPresence: true,
                x_verificationDocuments:
                    "x_verificationDocuments: Проднювати убраний доловлювати заведисвіток повирячувати обшити сужена моня намаврати компанійський.",
            },
            investmentDecision: {
                verificationPresence: true,
                x_verificationDocuments:
                    "x_verificationDocuments: Тоскно вимастити головистий оздобний мимо лихота кишкатий висповідатися муркотати бердник.",
            },
            heritageApproval: {
                verificationPresence: "present",
                x_verificationDocuments:
                    "x_verificationDocuments: Роспорюватися переплутувати лютити чортячий золотокрилий мужичий відом гущ позламувати корчити.",
            },
            culturalHeritageCondition:
                "culturalHeritageCondition: Райдуга карасір сокирник бродити закуштрати прокадити начерпати звідси подокурювати продам.",
            registrationState: "properlyRegistered",
            registrationRequisites:
                "registrationRequisites: Фарисей виречи нахватитися пообробляти попівський клямати ядерний чужоземець переплачувати клаптик.",
        },
        leaseRules: {
            schedule: {
                lengthYears: 121,
                lengthMonths: 10,
                lengthDays: 2,
                monday: "monday: Чужинонька убраний порозмазувати сішненко клюка докандибити гущ ласкавий поросль вичухатися.",
                tuesday: "tuesday: Виголос заґавитися мимо призначати шахрайський штраповий належати грішитель недоношениця навратитися.",
                wednesday: "wednesday: Мужичий лементіти переріз прожерливий віявки зближати буба цехмистриха порочно цяв!.",
                thursday: "thursday: Привіт витовкмачити киць покоїтися перемовляти стирта обдарити відом муркотати позламувати.",
                friday: "friday: Попутник борозний роґлик четверговий навратитися повислужувати дик перший ужитний повиводити.",
                saturday: "saturday: Відволожувати здиміти шалювати очиська прогреміти за-що-раз показниками порочно рукописний кантурь.",
                sunday: "sunday: Дик обліплювання кантурь ошпарити дихало розжовувати чепурніти ядерний слідити обдимати.",
                plannedEvents: "plannedEvents: Робак гараж печерувати захмурытыся цибульний переріз прокадити чортячий віявки пополошити.",
            },
            intendedUse: ["officePostMassmediaBank"],
            intendedUseRestrictionMethod: "onlyDescribed",
            intendedUseRestrictionDescription:
                "intendedUseRestrictionDescription: Поратування сталець фльорес злагідно дідизний понадрубувати звеселяти лютити друженько зморхтися.",
            additionalLeaseConditions:
                "additionalLeaseConditions: Кованка напасати висмівати діркуватий коханка злагідно аркан галаснути пальок моня.",
            subleaseAllowed: false,
        },
        valuesCharacteristics: {
            initialBookValue: {
                currency: "UAH",
                amount: 809.4,
                valueAddedTaxIncluded: false,
            },
            residualBookValue: {
                currency: "UAH",
                amount: 277.35,
                valueAddedTaxIncluded: true,
            },
            marketValue: {
                currency: "UAH",
                amount: 550.65,
                valueAddedTaxIncluded: true,
            },
            marketValueValuationDate: "2020-09-30T17:07:10.794000Z",
            marketValueValuationDetails:
                "marketValueValuationDetails: Здиміти буба уеднати клятьба уректи біда біда свистіння заволочити потіпаха.",
            secondListMethodology: "https://jD9Ia.Zaiu2/",
            secondListAbsoluteValue: {
                currency: "UAH",
                amount: 809.96,
                valueAddedTaxIncluded: false,
            },
            secondListPercentValue:
                "secondListPercentValue: Відробляти ушнипитися намаврати біда ізг удень фарфур займати бісовщина горіський.",
            secondListDecisionDescription:
                "secondListDecisionDescription: Цибульний шабатурка блискавка аркан почеркати компанійський головистий підсмалити зросливий фльорес.",
        },
        registryDecision: {
            verificationPresence: true,
            x_verificationDocuments:
                "x_verificationDocuments: Свекрушенька дочиста вісімка гаїна хльорка обдарити варівний гараж фльорес фльорес.",
        },
        documents: [],
        registryObjectItems: [
            {
                itemType: "realEstate",
                basicInfo: {
                    title: {
                        uk_UA:
                            "title: Нахватитися викликати 1 бусурманщина фарисей обгравати порочно підбурити діркуватий слюзувати самопрядка.",
                        en_US: "",
                    },
                    description: {
                        uk_UA: "description: Знахарювати узавтра сиротюк зближати чепурити буніти підсмажувати гудити фарисей трутизнина.",
                        en_US: "",
                    },
                    classification: {
                        scheme: "CAV",
                        description: {
                            uk_UA: "Нерухоме майно",
                            en_US: "",
                        },
                        id: "04000000-8",
                    },
                    additionalClassifications: [],
                },
                placing: {
                    address: {
                        streetAddress: {
                            uk_UA: "виґуляри позорювати обчірати, 9",
                            en_US: "",
                        },
                        locality: {
                            uk_UA: "Вінниця",
                            en_US: "",
                        },
                        region: {
                            uk_UA: "ВІННИЦЬКА ОБЛАСТЬ",
                            en_US: "",
                        },
                        postalCode: "35824",
                        countryName: {
                            uk_UA: "Україна",
                            en_US: "",
                        },
                    },
                    location: {
                        latitude: "50.48795805",
                        longitude: "30.507643594994033",
                        elevation: "",
                    },
                },
                reProps: {
                    totalBuildingArea: 520.18,
                    totalObjectArea: 284.73,
                    usableArea: 864,
                    locationInBuilding: "basement",
                    floors: "1",
                    generalCondition:
                        "generalCondition: Перемовляти простирядно позасолоджувати попереправляти приспа тіснитися чортячий напругом чортеня рострясти.",
                    serviceElectricity: false,
                    powerSupplyCapacity: 398.61,
                    powerSupplyClass: "first",
                    serviceWater: true,
                    serviceSewerage: false,
                    serviceGas: true,
                    serviceCentralHeating: false,
                    serviceAutonomousHeating: false,
                    serviceHeatingCounter: false,
                    serviceVentilation: true,
                    serviceAirConditioning: false,
                    servicePhone: false,
                    serviceTV: true,
                    serviceInternet: false,
                    serviceElevator: true,
                    serviceSecurityAlarm: false,
                    serviceFireAlarm: true,
                    servicesDescription:
                        "servicesDescription: Викликати 1 матюнка держиво прогреміти загалаванитися рівець дривотень виголос клятьба гандевери.",
                    servicesAccounting:
                        "servicesAccounting: Дудлик відсаджувати тіснитися обрубка потріпки маґерка зближати солодкомовний стереження гармашний.",
                    landTax: "landTax: Накотити I гармашний жалуватися замічати корчити чекман крамарювати клямати слідити ужитний.",
                },
            },
        ],
    };

    const initialState = {
        title: {
            uk_UA: "",
            en_US: "",
        },
        relatedOrganizations: {
            propertyOwner: {
                name: {
                    uk_UA: "",
                    en_US: "",
                },
                identifier: {
                    scheme: "",
                    legalName: {
                        uk_UA: "",
                        en_US: "",
                    },
                    id: "",
                },
                address: {
                    addressID: {
                        scheme: "koatuu",
                        id: "",
                    },
                    streetAddress: {
                        uk_UA: "",
                        en_US: "",
                    },
                    locality: {
                        uk_UA: "",
                        en_US: "",
                    },
                    region: {
                        uk_UA: "",
                        en_US: "",
                    },
                    postalCode: "",
                    countryName: {
                        uk_UA: "",
                        en_US: "",
                    },
                },
                contactPoint: {
                    name: {
                        uk_UA: "",
                        en_US: "",
                    },
                    email: "",
                    telephone: "",
                },
                representativeInfo: "",
            },
            sellingEntity: {
                name: {
                    uk_UA: "",
                    en_US: "",
                },
                identifier: {
                    scheme: "",
                    legalName: {
                        uk_UA: "",
                        en_US: "",
                    },
                    id: "",
                },
                address: {
                    addressID: {
                        scheme: "koatuu",
                        id: "",
                    },
                    streetAddress: {
                        uk_UA: "",
                        en_US: "",
                    },
                    locality: {
                        uk_UA: "",
                        en_US: "",
                    },
                    region: {
                        uk_UA: "",
                        en_US: "",
                    },
                    postalCode: "",
                    countryName: {
                        uk_UA: "",
                        en_US: "",
                    },
                },
                contactPoint: {
                    name: {
                        uk_UA: "",
                        en_US: "",
                    },
                    email: "",
                    telephone: "",
                },
                representativeInfo: "",
            },
            governer: {
                name: {
                    uk_UA: "",
                    en_US: "",
                },
                identifier: {
                    scheme: "",
                    legalName: {
                        uk_UA: "",
                        en_US: "",
                    },
                    id: "",
                },
                address: {
                    addressID: {
                        scheme: "koatuu",
                        id: "",
                    },
                    streetAddress: {
                        uk_UA: "",
                        en_US: "",
                    },
                    locality: {
                        uk_UA: "",
                        en_US: "",
                    },
                    region: {
                        uk_UA: "",
                        en_US: "",
                    },
                    postalCode: "",
                    countryName: {
                        uk_UA: "",
                        en_US: "",
                    },
                },
                contactPoint: {
                    name: {
                        uk_UA: "",
                        en_US: "",
                    },
                    email: "",
                    telephone: "",
                    faxNumber: "",
                },
                representativeInfo: "",
            },
            currentTenants: [
                {
                    name: {
                        uk_UA: "",
                        en_US: "",
                    },
                    identifier: {
                        scheme: "",
                        legalName: {
                            uk_UA: "",
                            en_US: "",
                        },
                        id: "",
                    },
                    address: {
                        addressID: {
                            scheme: "koatuu",
                            id: "",
                        },
                        streetAddress: {
                            uk_UA: "",
                            en_US: "",
                        },
                        locality: {
                            uk_UA: "",
                            en_US: "",
                        },
                        region: {
                            uk_UA: "",
                            en_US: "",
                        },
                        postalCode: "",
                        countryName: {
                            uk_UA: "",
                            en_US: "",
                        },
                    },
                    contactPoint: {
                        name: {
                            uk_UA: "",
                            en_US: "",
                        },
                        email: "",
                        telephone: "",
                        faxNumber: "",
                    },
                    representativeInfo: "",
                }
            ],
            ownershipType: "",
        },
        statusesDecisions: {
            listType: "First",
            statusInList: "",
            propertyOwnerApproval: {
                verificationPresence: false,
                x_verificationDocuments: "",
            },
            sellingEntityApproval: {
                verificationPresence: false,
                x_verificationDocuments: "",
            },
            governingEntityApproval: {
                verificationPresence: "",
                x_verificationDocuments: "",
            },
            maintenanceRepairAgreement: {
                verificationPresence: false,
                x_verificationDocuments: "",
            },
            privatizationDecision: {
                verificationPresence: false,
                x_verificationDocuments: "",
            },
            investmentDecision: {
                verificationPresence: false,
                x_verificationDocuments: "",
            },
            heritageApproval: {
                verificationPresence: "",
                x_verificationDocuments: "",
            },
            culturalHeritageCondition: "",
            registrationState: "",
            registrationRequisites: "",
        },
        leaseRules: {
            schedule: {
                hoursBy: {
                    value: 0,
                    by: "",
                },
                daysBy: {
                    value: 0,
                    by: "",
                },
                period: [
                    {
                        startDate: "",
                        endDate: "",
                        weekdays: [
                            {
                                startTime: "",
                                endTime: "",
                                weekday: {
                                    uk_UA: "",
                                },
                            },
                        ],
                    },
                ],
                other: "",
            },
            leaseDuration: "",
            intendedUse: [],
            intendedUseRestrictionMethod: "",
            intendedUseRestrictionDescription: "",
            additionalLeaseConditions: "",
            subleaseAllowed: false,
        },
        valuesCharacteristics: {
            initialBookValue: {
                currency: "UAH",
                amount: 0,
                valueAddedTaxIncluded: true,
            },
            residualBookValue: {
                currency: "UAH",
                amount: 0,
                valueAddedTaxIncluded: true,
            },
            appraisalCost: {
                currency: "UAH",
                amount: 0,
                valueAddedTaxIncluded: true,
            },
            compensationAmount: {
                currency: "UAH",
                amount: 0,
                valueAddedTaxIncluded: true,
            },
            marketValue: {
                currency: "UAH",
                amount: 0,
                valueAddedTaxIncluded: true,
            },
            marketValueValuationDate: "",
            marketValueValuationDetails: "",
            secondListMethodology: "",
            secondListAbsoluteValue: {
                currency: "UAH",
                amount: 0,
                valueAddedTaxIncluded: true,
            },
            secondListPercentValue: "",
            secondListDecisionDescription: "",
        },
        registryDecision: {
            verificationPresence: false,
            x_verificationDocuments: "",
        },
        documents: [],
        registryObjectItems: [
            {
                itemType: "",
                basicInfo: {
                    title: {
                        uk_UA: "",
                        en_US: "",
                    },
                    description: {
                        uk_UA: "",
                        en_US: "",
                    },
                    classification: {
                        scheme: "CAV",
                        id: "",
                    },
                    additionalClassifications: [],
                },
                placing: {
                    address: {
                        addressID: {
                            scheme: "koatuu",
                            id: "",
                        },
                        streetAddress: {
                            uk_UA: "",
                            en_US: "",
                        },
                        locality: {
                            uk_UA: "",
                            en_US: "",
                        },
                        region: {
                            uk_UA: "",
                            en_US: "",
                        },
                        postalCode: "",
                        countryName: {
                            uk_UA: "Україна",
                            en_US: "",
                        },
                    },
                    location: {
                        latitude: "",
                        longitude: "",
                        elevation: "",
                    },
                },
                reProps: {
                    totalBuildingArea: 0,
                    totalObjectArea: 0,
                    usableArea: 0,
                    locationInBuilding: "",
                    floors: "",
                    generalCondition: "",
                    serviceElectricity: false,
                    powerSupplyCapacity: 0,
                    powerSupplyClass: "",
                    serviceWater: false,
                    serviceSewerage: false,
                    serviceGas: false,
                    serviceCentralHeating: false,
                    serviceAutonomousHeating: false,
                    serviceHeatingCounter: false,
                    serviceVentilation: false,
                    serviceAirConditioning: false,
                    servicePhone: false,
                    serviceTV: false,
                    serviceInternet: false,
                    serviceElevator: false,
                    serviceSecurityAlarm: false,
                    serviceFireAlarm: false,
                    servicesDescription: "",
                    servicesAccounting: "",
                    landTax: "",
                    constructionYear: 2000,
                    constructionTechnology: "",
                    livingArea: 0,
                    kitchenArea: 0,
                    landArea: 0,
                },
                vehicleProps: {
                    brand: "",
                    model: "",
                    productionYear: 0,
                    engineCapacity: 0,
                    fuelType: "",
                    transmission: "",
                    kilometrage: 0,
                    configuration: "",
                    damagedDescription: "",
                    damagePresence: false,
                    color: "",
                    identificationNumber: "",
                    condition: "",
                },
                jpcProps: {
                    quantityAndNomenclature: "", //	string
                    workplacesQuantity: 0, //	integer($int64)
                    buildingsInformation: "", //	string
                    landPlotInformation: "", //	string
                    mainObligations: "", //	string
                    landProps: {
                        landArea: 0,
                        cadastralNumber: "",
                        ownershipType: "",
                        encumbrances: "",
                        jointOwnership: "",
                        utilitiesAvailability: "",
                        landIntendedUse: "",
                    },
                    leaseApproverWebsite: "",
                },
            },
        ],
    };

    const genPropsName = (list, item, pre) => {
        if (pre != "" && pre.substr(pre.length - 1) != ".") {
            pre += ".";
        }
        for (var prop in item) {
            var e = item[prop];
            if (typeof e === "object") {
                list = genPropsName(list, e, pre + prop);
            } else {
                list.push(pre + prop);
            }
        }
        return list;
    };

    //console.log(genPropsName([], initialState, ""));
    //const propslist = genPropsName([], initialState, "");

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);

    const [formdataerrs, setFormdataerrs] = React.useReducer(enhancedReducer, initialState);

    React.useEffect(() => {
        if (Object.keys(props.dataforedit).length > 0) {
            console.log("DATA FOR EDIT IS");
            console.log(props.dataforedit);

            const tmpdata = props.dataforedit;
            //const tmpdata = Object.assign(initialState, props.dataforedit);

            Object.keys(tmpdata.registryObjectItems).map((index) => {
                if (tmpdata.registryObjectItems[index].placing == undefined) {
                    tmpdata.registryObjectItems[index].placing = {
                        location: {},
                    };
                }

                if (tmpdata.registryObjectItems[index].placing.address == undefined) {
                    tmpdata.registryObjectItems[index].placing.address = {
                        streetAddress: {
                            uk_UA: "",
                        },
                        locality: {
                            uk_UA: "",
                        },
                        region: {
                            uk_UA: "",
                        },
                        postalCode: "",
                        countryName: {
                            uk_UA: "Україна",
                        },
                    };
                }

                if (tmpdata.registryObjectItems[index].placing.address.streetAddress == undefined) {
                    tmpdata.registryObjectItems[index].placing.address.streetAddress = {
                        uk_UA: "",
                    };
                }
                if (tmpdata.registryObjectItems[index].placing.address.locality == undefined) {
                    tmpdata.registryObjectItems[index].placing.address.locality = {
                        uk_UA: "",
                    };
                }
                if (tmpdata.registryObjectItems[index].placing.address.region == undefined) {
                    tmpdata.registryObjectItems[index].placing.address.region = {
                        uk_UA: "",
                    };
                }

                if (index != 0) {
                    const sorsitem = initialState.registryObjectItems[0];
                    const name = "registryObjectItems";
                    const updatePath = name.split(".");

                    const [key] = updatePath;

                    setFormdataerrs({
                        [key]: formdataerrs.registryObjectItems.concat(sorsitem),
                    });
                }
            });

            if (tmpdata.relatedOrganizations.governer == undefined) {
                tmpdata.relatedOrganizations.governer = initialState.relatedOrganizations.governer;
            }

            var tmpcurrentTenants = [];

            if (tmpdata.relatedOrganizations.currentTenants == undefined || tmpdata.relatedOrganizations.currentTenants[0] == undefined) {
                console.log("QQQQQQQA", initialState.relatedOrganizations.currentTenants[0]);
                tmpcurrentTenants[0] = initialState.relatedOrganizations.currentTenants[0];
                tmpdata.relatedOrganizations.currentTenants = tmpcurrentTenants;
            }

            if (tmpdata.leaseRules.schedule == undefined || Object.keys(tmpdata.leaseRules.schedule).length === 0) {
                tmpdata.leaseRules.schedule = {
                    hoursBy: {
                        value: 0,
                        by: "",
                    },
                    daysBy: {
                        value: 0,
                        by: "",
                    },
                    period: [
                        {
                            startDate: "",
                            endDate: "",
                            weekdays: [
                                {
                                    startTime: "",
                                    endTime: "",
                                    weekday: {
                                        uk_UA: "",
                                    },
                                },
                            ],
                        },
                    ],
                    other: "",
                };
            }

            if (tmpdata.leaseRules.schedule.period == undefined) {
                tmpdata.leaseRules.schedule.period = [
                    {
                        startDate: "",
                        endDate: "",
                        weekdays: [
                            {
                                startTime: "",
                                endTime: "",
                                weekday: {
                                    uk_UA: "",
                                },
                            },
                        ],
                    },
                ];
            }

            Object.keys(tmpdata.leaseRules.schedule.period).map((index) => {
                if (tmpdata.leaseRules.schedule.period[index].weekdays == undefined) {
                    tmpdata.leaseRules.schedule.period[index].weekdays = [
                        {
                            startTime: "",
                            endTime: "",
                            weekday: {
                                uk_UA: "",
                            },
                        },
                    ];
                }
            });

            if (tmpdata.valuesCharacteristics.appraisalCost == undefined) {
                tmpdata.valuesCharacteristics.appraisalCost = {
                    currency: "UAH",
                };
            } else {
                tmpdata.valuesCharacteristics.appraisalCost.currency = "UAH";
            }

            if (tmpdata.valuesCharacteristics.compensationAmount == undefined) {
                tmpdata.valuesCharacteristics.compensationAmount = {
                    currency: "UAH",
                };
            } else {
                tmpdata.valuesCharacteristics.compensationAmount.currency = "UAH";
            }

            setFormdata(tmpdata);
            setObjType(props.dataforedit.registryObjectItems[0].itemType);
        } else {
            /*const name = "relatedOrganizations.propertyOwner";
            const updatePath = name.split(".");
            setFormdata({
                _path: updatePath,
                _value: props.config.PROUSERINFO,
            });*/

            const name1 = "relatedOrganizations.sellingEntity";
            const updatePath1 = name1.split(".");
            setFormdata({
                _path: updatePath1,
                _value: props.config.PROUSERINFO,
            });
        }
    }, [props.dataforedit]);

    React.useEffect(() => {
        console.log("FORMDATA IS");
        console.log(formdata);
        if (selectedDate == null && formdata.valuesCharacteristics.marketValueValuationDate != "") {
            //console.log("DATE DATE");
            //console.log(new Date(formdata.valuesCharacteristics.marketValueValuationDate));
            setSelectedDate(new Date(formdata.valuesCharacteristics.marketValueValuationDate));
        }
    }, [formdata]);

    React.useEffect(() => {
        if (objtype != null) {
            console.log("OBJTYPE IS");
            console.log(objtype);
        }
    }, [objtype]);

    React.useEffect(() => {
        console.log(formdataerrs);
    }, [formdataerrs]);

    const handleTestForm = () => {
        var tmpdata = testState;
        setFormdata(tmpdata);
    };

    const handleChange = React.useCallback(({ target: { value, name, type } }) => {
        const updatePath = name.split(".");

        // if the input is a checkbox then use callback function to update
        // the toggle state based on previous state
        if (type === "checkbox") {
            if (updatePath.length === 1) {
                setFormdata((prevState) => ({
                    [name]: !prevState[name],
                }));
            }

            return;
        }

        // if we have to update the root level nodes in the form
        if (updatePath.length === 1) {
            const [key] = updatePath;

            setFormdata({
                [key]: value,
            });

            setFormdataerrs({
                [key]: "",
            });
        }

        console.log("UPDATEPATH");
        console.log(updatePath);
        console.log("UPDATEVALUE");
        console.log(value);

        if (
            updatePath[0] == "value" ||
            updatePath[0] == "minimalStep" ||
            updatePath[0] == "registrationFee" ||
            updatePath[2] == "quantity" ||
            updatePath[2] == "amount" ||
            updatePath[1] == "discountPercent" ||
            updatePath[2] == "lengthYears" ||
            updatePath[2] == "lengthMonths" ||
            updatePath[2] == "lengthDays" ||
            updatePath[3] == "totalBuildingArea" ||
            updatePath[3] == "totalObjectArea" ||
            updatePath[3] == "usableArea" ||
            updatePath[3] == "powerSupplyCapacity" ||
            updatePath[3] == "engineCapacity" ||
            updatePath[3] == "kilometrage" ||
            updatePath[3] == "productionYear" ||
            updatePath[3] == "workplacesQuantity" ||
            updatePath[3] == "constructionYear" ||
            updatePath[3] == "livingArea" ||
            updatePath[3] == "kitchenArea" ||
            updatePath[3] == "landArea" ||
            updatePath[4] == "landArea" ||
            updatePath[3] == "value"
        ) {
            value = Number(value);
        }

        if (updatePath[1] == "intendedUse") {
            value = [value];
        }

        // if we have to update nested nodes in the form object
        // use _path and _value to update them.
        if (updatePath.length > 1) {
            setFormdata({
                _path: updatePath,
                _value: value,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, []);

    function handleSaveDraft(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/registerobject/drafts";

        if (props.draftid != 0) {
            var method = "PATCH";
            var url = "/api/cdb3/registerobject/drafts/" + props.draftid;
        }

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify(formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        props.setOpenLoader(false);
                        if (res.errors != null) {
                            console.log(res.errors);
                        } else {
                            console.log(res);
                            alert("Чернетку успішно збережено");
                            props.setPage("drafts");
                            //setDialogopen(false);
                            //clearFormData();
                            //clearErrorData();
                            //props.DoUpdate();
                            //if (Object.keys(props.userdata).length > 0) {
                            //alert("Вашу пропозицію оновлено успішно.");
                            //} else {
                            //alert("Вашу пропозицію додано успішно.");
                            //}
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

    function handleSave(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/registerobject/" + objtype;

        if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
            var method = "PATCH";
            var url = "/api/cdb3/registerobject/update/" + props.id;
        }

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify(formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        props.setOpenLoader(false);
                        if (res.errors != null) {
                            console.log(res.errors);
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    if (
                                        one.msg ==
                                        '{"message": {"auctionPeriod": {"startDate": "Auction start date have not to be in weekend or holiday"}}}'
                                    ) {
                                        //setFormStep("main");
                                        const name = "auctionPeriod.startDate";
                                        const updatePath = name.split(".");
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: "Дата початку аукціону не має бути свʼятковим або вихідним днем",
                                        });
                                    } else {
                                        alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                    }
                                } else {
                                    const updatePath = one.item.split(".");

                                    if (updatePath.length === 1) {
                                        const [key] = updatePath;

                                        setFormdataerrs({
                                            [key]: one.msg,
                                        });
                                    }

                                    if (updatePath.length >= 2) {
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: one.msg,
                                        });
                                    }
                                }
                            }
                        } else {
                            if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
                                alert("Обʼєкт успішно оновлено");
                                window.location = "/site/cdb3/registry/objects/" + props.id;
                            } else {
                                console.log(res);
                                alert("Обʼєкт успішно опубліковано в ЦБД");
                                window.location = "/site/cdb3/registry/objects/" + res.data.id;
                            }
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

    function objectKeysToString(obj, storage, prefix) {
        if (obj.constructor === Object) {
            for (var prop in obj) {
                if (obj[prop].constructor === Object) {
                    objectKeysToString(obj[prop], storage, prop);
                } else {
                    if (prefix == undefined) {
                        storage.push(prop);
                    } else {
                        storage.push(prefix + "." + prop);
                    }
                }
            }
        }

        return storage;
    }

    const copyFromPropertyOwner = (otype) => {
        var tmpdata = formdata.relatedOrganizations.propertyOwner;
        const name = "relatedOrganizations." + otype;
        const updatePath = name.split(".");
        setFormdata({
            _path: updatePath,
            _value: tmpdata,
        });
        return false;
    };

    const copyFromSellingEntity = (otype) => {
        var tmpdata = formdata.relatedOrganizations.sellingEntity;
        const name = "relatedOrganizations." + otype;
        const updatePath = name.split(".");
        setFormdata({
            _path: updatePath,
            _value: tmpdata,
        });
        return false;
    };

    return (
        <Container component="main" maxWidth="lg">
            <CssBaseline />
            <Grid container direction="row" spacing={4}>
                <Grid item xs={9}>
                    <Typography component="h1" variant="h5">
                        {Object.keys(props.dataforedit).length > 0 && props.draftid == 0
                            ? "Оновлення обʼєкта реєстра"
                            : "Створення обʼєкта реєстра"}
                    </Typography>
                    <div>
                        {(formstep == "main" && (
                            <ROFMain
                                setFormStep={setFormStep}
                                formdata={formdata}
                                formdataerrs={formdataerrs}
                                handleChange={handleChange}
                                setFormdata={setFormdata}
                                setFormdataerrs={setFormdataerrs}
                                objtype={objtype}
                                setObjType={setObjType}
                                config={props.config}
                            />
                        )) ||
                            (formstep == "rules" && (
                                <ROFRules
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    initialState={initialState}
                                    config={props.config}
                                />
                            )) ||
                            (formstep == "items" && (
                                <ROFItems
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    objtype={objtype}
                                    initialState={initialState}
                                />
                            )) ||
                            (formstep == "decisions" && (
                                <ROFDecisions
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    config={props.config}
                                />
                            )) ||
                            (formstep == "propertyOwner" && (
                                <ROFPropertyOwner
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    relatedOrganizationsList={relatedOrganizationsList}
                                    copyFromPropertyOwner={copyFromPropertyOwner}
                                    copyFromSellingEntity={copyFromSellingEntity}
                                />
                            )) ||
                            (formstep == "sellingEntity" && (
                                <ROFSellingEntity
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    relatedOrganizationsList={relatedOrganizationsList}
                                    copyFromPropertyOwner={copyFromPropertyOwner}
                                    copyFromSellingEntity={copyFromSellingEntity}
                                />
                            )) ||
                            (formstep == "governer" && (
                                <ROFGoverner
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    relatedOrganizationsList={relatedOrganizationsList}
                                    copyFromPropertyOwner={copyFromPropertyOwner}
                                    copyFromSellingEntity={copyFromSellingEntity}
                                    initialState={initialState}
                                />
                            )) ||
                            (formstep == "currentTenant" && (
                                <ROFCurrentTenant
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    relatedOrganizationsList={relatedOrganizationsList}
                                    //copyFromPropertyOwner={copyFromPropertyOwner}
                                    //copyFromSellingEntity={copyFromSellingEntity}
                                    initialState={initialState}
                                />
                            )) ||
                            (formstep == "docs" && (
                                <ROFDocs
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    config={props.config}
                                />
                            ))}
                    </div>
                </Grid>
                <Grid item xs={3}>
                    <div>
                        <ROFStepper formstep={formstep} setFormStep={setFormStep} />
                    </div>
                    {props.config.PROISTEST ? (
                        <Btn variant="outlined" color="default" fullWidth className={classes.btn} onClick={handleTestForm}>
                            Заповнити тестовими даними
                        </Btn>
                    ) : (
                        ""
                    )}
                    <Btn
                        disabled={formstep == "docs" ? false : true}
                        variant="outlined"
                        color="primary"
                        fullWidth
                        className={classes.btn}
                        onClick={handleSaveDraft}
                    >
                        {props.draftid != 0 ? "Зберегти чернетку" : "Зберегти як чернетку"}
                    </Btn>
                    {props.config.PROUSERWORKGROUP.leader_id == null ||
                        props.config.PROUSERWORKGROUP.leader_id == 0 ||
                        props.config.PROUSERWORKGROUP.is_leader == 1 ? (
                        <Btn
                            disabled={formstep == "docs" ? false : true}
                            onClick={handleSave}
                            variant="contained"
                            color="primary"
                            fullWidth
                            className={classes.btn}
                        >
                            Затвердити та опублікувати в ЦБД
                        </Btn>
                    ) : (
                        ""
                    )}
                </Grid>
            </Grid>
        </Container>
    );
}
