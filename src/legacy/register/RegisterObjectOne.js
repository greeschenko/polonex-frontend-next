import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Btn from "../components/Btn.js";
//import MyDrawer from "../components/Drawer.js";

import CircularProgress from "@material-ui/core/CircularProgress";
import DefList from "../components/DefList.js";
import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";

import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";

import RegisterOrg from "./RegisterOrg.js";

import ViewDocs from "../auction/ViewDocs.js";

import RegisterObjectOneJpcProps from "./RegisterObjectOneJpcProps.js";
import RegisterObjectOneReProps from "./RegisterObjectOneReProps.js";
import RegisterObjectOneVehicleProps from "./RegisterObjectOneVehicleProps.js";

import ContractForm from "./ContractForm.js";

import ContractsView from "./ContractsView.js";

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
    btn: { marginBottom: "1em" },
    price_wrap: {
        display: "flex",
        alignItems: "flex-end",
        minWidth: "200px",
        "& > *": {
            paddingRight: "0.5em",
        },
    },
    price_primary: {
        fontWeight: "bold",
        fontSize: "1.4em",
    },
    price_discount: {
        color: "tomato",
    },
    price_old: {
        textDecoration: "line-through",
    },
    item: {
        marginBottom: "1em",
    },
}));

const registrationStateList = {
    properlyRegistered: {
        en_US: "Properly registered",
        uk_UA: "Зареєстровано належним чином",
    },
    oldRegistration: {
        en_US: "Old registration",
        uk_UA: "Давно зареєстровано",
    },
    notRegistered: {
        en_US: "Not registered",
        uk_UA: "Не зареєстровано",
    },
    registrationIsNotRequired: {
        en_US: "Registration is not required",
        uk_UA: "Реєстрація не потрібна",
    },
};

const ownershipTypeList = {
    state: {
        en_US: "Estate",
        uk_UA: "Державна",
    },
    municipal: {
        en_US: "Municipal",
        uk_UA: "Комунальна",
    },
};

const listTypeList = {
    First: {
        en_US: "First type list",
        uk_UA: "Перелік першого типу",
    },
    Second: {
        en_US: "Second type list",
        uk_UA: "Перелік другого типу",
    },
    Undefined: {
        en_US: "Undefined",
        uk_UA: "Не визначено",
    },
};

const statusInListList = {
    "waiting": {
        "en_US": "Waiting",
        "uk_UA": "Очікує включення в перелік"
    },
    "approved": {
        "en_US": "Approved",
        "uk_UA": "Включено в перелік"
    },
    "inactive": {
        "en_US": "Inactive",
        "uk_UA": "Неактивний"
    },
    "active": {
        "en_US": "Active",
        "uk_UA": "Опубліковано оголошення"
    },
    "qualification": {
        "en_US": "Qualification",
        "uk_UA": "Визначення орендаря"
    },
    "sold": {
        "en_US": "Rented",
        "uk_UA": "Орендовано"
    },
    "deleted": {
        "en_US": "Deleted",
        "uk_UA": "Видалено"
    }
};

const leaseRestrictionsList = {
    onlyDescribed: {
        en_US: "Only described",
        uk_UA: "Тільки зазначене",
    },
    exceptDescribed: {
        en_US: "Except described",
        uk_UA: "Окрім зазначеного",
    },
    noRestrictions: {
        en_US: "No restrictions",
        uk_UA: "Без обмежень",
    },
};

const typeList = {
    realEstate: "Нерухоме майно",
    jointPropertyComplex: "ЄМК",
    otherProperty: "Інше окреме індивідуально визначене майно",
    vehicle: "Транспортний засіб",
};

const intendedUseList = {
    officePostMassmediaBank: {
        en_US:
            "Office space, coworking. Postal facilities and accommodation of business entities that provide services for transportation and delivery (delivery) of postal items. Editorial offices of mass media, publishing houses of printed mass media and publishing products. Pawnshops, bank branches, other financial service providers",
        uk_UA:
            "Офісні приміщення, коворкінги. Об’єкти поштового зв’язку та розміщення суб’єктів господарювання, що надають послуги з перевезення та доставки (вручення) поштових відправлень. Редакції засобів масової інформації, видавництва друкованих засобів масової інформації та видавничої продукції. Ломбарди, відділення банків, інших провайдерів фінансових послуг",
        applience: "realEstate",
    },
    ngo: {
        en_US: "Public associations and charitable organizations",
        uk_UA: "Громадські об’єднання та благодійні організації",
        applience: "realEstate",
    },
    libraryCinemaTheatre: {
        en_US: "Libraries. Theaters. Cinemas, film screening activities",
        uk_UA: "Бібліотеки. Театри. Кінотеатри, діяльність з кінопоказів",
        applience: "realEstate",
    },
    coursesTrainingsEarly: {
        en_US: "Centers for early child development. Activities in the field of education, courses and trainings",
        uk_UA: "Центри раннього розвитку дитини. Діяльність у сфері освіти, курси і тренінги",
        applience: "realEstate",
    },
    gymSport: {
        en_US: "Gyms, institutions of physical culture and sports, activities for organizing and conducting classes in various sports",
        uk_UA: "Тренажерні зали, заклади фізичної культури і спорту, діяльність з організації та проведення занять різними видами спорту",
        applience: "realEstate",
    },
    healthcarePharmaLaboratory: {
        en_US:
            "Health facilities, clinics, hospitals, private medical practice. Pharmacies. Veterinary hospitals (clinics), veterinary laboratories, veterinary pharmacies. Medical laboratories",
        uk_UA:
            "Заклади охорони здоров’я, клініки, лікарні, приватна медична практика. Аптеки. Ветеринарні лікарні (клініки), лабораторії ветеринарної медицини, ветеринарні аптеки. Медичні лабораторії",
        applience: "realEstate",
    },
    science: {
        en_US: "Research institutions, science parks",
        uk_UA: "Науково-дослідні установи, наукові парки",
        applience: "realEstate",
    },
    foodBarRestuarantExcisable: {
        en_US: "Restaurants, cafes, bars, restaurants that sell excisable goods. Retail outlets selling excisable goods",
        uk_UA:
            "Заклади харчування, кафе, бари, ресторани, які здійснюють продаж товарів підакцизної групи. Торговельні об’єкти, які здійснюють продаж товарів підакцизної групи",
        applience: "realEstate",
    },
    foodBuffetCafeNotExcisable: {
        en_US: "Restaurants, canteens, cafeterias, cafes that do not sell excisable goods. Retail outlets that do not sell excisable goods",
        uk_UA:
            "Заклади харчування, їдальні, буфети, кафе, які не здійснюють продаж товарів підакцизної групи. Торговельні об’єкти, які не здійснюють продаж товарів підакцизної групи",
        applience: "realEstate",
    },
    stockArchive: {
        en_US: "Warehouses. Storage rooms, archives",
        uk_UA: "Склади. Камери схову, архіви",
        applience: "realEstate",
    },
    nightclubRestuarantSaunaHotelInternetclub: {
        en_US:
            "Night clubs. Restaurants with night mode (after 22 hours). Saunas, baths. Organization of concerts and other entertainment activities. Hotels, hostels, camp sites, motels, campsites, summer houses. Computer clubs and Internet cafes",
        uk_UA:
            "Нічні клуби. Ресторани з нічним режимом роботи (після 22 год). Сауни, лазні. Організація концертів та іншої видовищно-розважальної діяльності. Готелі, хостели, турбази, мотелі, кемпінги, літні будиночки. Комп’ютерні клуби та Інтернет-кафе",
        applience: "realEstate",
    },
    exhibitions: {
        en_US: "Holding exhibitions",
        uk_UA: "Проведення виставок",
        applience: "realEstate",
    },
    exchangeAtmTelecomAdvertizingPress: {
        en_US:
            "Currency exchange offices, ATMs, payment terminals. Vending machines. Placement of technical means and antennas of telecommunication operators, business entities that provide communication services, Internet access services, telecommunications, broadcast signal transmission. Placement of outdoor advertising on buildings and structures. Sale of books, newspapers and magazines",
        uk_UA:
            "Пункти обміну валюти, банкомати, платіжні термінали. Торговельні автомати. Розміщення технічних засобів і антен операторів телекомунікацій, суб’єктів підприємницької діяльності, які надають послуги зв’язку, послуги доступу до Інтернету, телекомунікації, передання сигналу мовлення. Розміщення зовнішньої реклами на будівлях і спорудах. Продаж книг, газет і журналів",
        applience: "realEstate",
    },
    atelierBeautyServices: {
        en_US: "Workshops, studios. Beauty salons, hairdressers. Provision of other household services to the population",
        uk_UA: "Майстерні, ательє. Салони краси, перукарні. Надання інших побутових послуг населенню",
        applience: "realEstate",
    },
    ritualWcRaw: {
        en_US: "Ritual services. Public toilets. Collection and sorting of secondary raw materials",
        uk_UA: "Ритуальні послуги. Громадські вбиральні. Збір і сортування вторинної сировини",
        applience: "realEstate",
    },
    parkingCarriageCarRepair: {
        en_US: "Car parking. Location of transport enterprises for the carriage of passengers and goods. Car maintenance stations",
        uk_UA:
            "Стоянки автомобілів. Розміщення транспортних підприємств з перевезення пасажирів і вантажів. Станції технічного обслуговування автомобілів",
        applience: "realEstate",
    },
    otherProduction: {
        en_US: "Placement of business entities engaged in other production activities",
        uk_UA: "Розміщення суб’єктів підприємницької діяльності, які здійснюють іншу виробничу діяльність",
        applience: "realEstate",
    },
    other: {
        en_US: "Other",
        uk_UA: "Інше",
        applience: "realEstate",
    },
    authoritiesGovernments: {
        en_US:
            "Public authorities and local governments, other institutions and organizations whose activities are funded by state or local budgets",
        uk_UA:
            "Органи державної влади та органи місцевого самоврядування, інші установи і організації, діяльність яких фінансується за рахунок державного або місцевих бюджетів",
        applience: "realEstateSpecial",
    },
    pensionFund: {
        en_US: "Pension Fund of Ukraine and its bodies",
        uk_UA: "Пенсійний фонд України та його органи",
        applience: "realEstateSpecial",
    },
    stateMunicipalCultural: {
        en_US: "State and municipal enterprises, institutions, organizations in the field of culture and arts",
        uk_UA: "Державні та комунальні підприємства, установи, організації у сфері культури і мистецтв",
        applience: "realEstateSpecial",
    },
    publicCultural: {
        en_US:
            "Public organizations (associations) in the field of culture and arts (including national creative unions or their members for creative workshops)",
        uk_UA:
            "Громадські організації (об’єднання) у сфері культури і мистецтв (у тому числі національні творчі спілки або їх члени під творчі майстерні)",
        applience: "realEstateSpecial",
    },
    museums: {
        en_US: "Museums",
        uk_UA: "Музеї",
        applience: "realEstateSpecial",
    },
    veterans: {
        en_US: "Public organizations (associations) of veterans for accommodation of rehabilitation institutions for veterans",
        uk_UA: "Громадські організації (об’єднання) ветеранів для розміщення реабілітаційних установ для ветеранів",
        applience: "realEstateSpecial",
    },
    disabilityRehabilitation: {
        en_US:
            "Rehabilitation facilities for persons with disabilities and children with disabilities to accommodate such rehabilitation facilities",
        uk_UA: "Реабілітаційні установи для осіб з інвалідністю та дітей з інвалідністю для розміщення таких реабілітаційних установ",
        applience: "realEstateSpecial",
    },
    religion: {
        en_US: "Religious organizations to ensure the conduct of religious rites and ceremonies",
        uk_UA: "Релігійні організації для забезпечення проведення релігійних обрядів та церемоній",
        applience: "realEstateSpecial",
    },
    education: {
        en_US: "Educational institutions",
        uk_UA: "Заклади освіти",
        applience: "realEstateSpecial",
    },
    socialServicesLaw: {
        en_US:
            "State and municipal specialized enterprises, institutions and establishments of social services that provide social services in accordance with the Law of Ukraine On Social Services",
        uk_UA:
            "Державні та комунальні спеціалізовані підприємства, установи та заклади соціального обслуговування, що надають соціальні послуги відповідно до Закону України “Про соціальні послуги”",
        applience: "realEstateSpecial",
    },
    stateMunicipalMassMedia: {
        en_US:
            "Editorial offices of state and municipal periodicals, state publishing houses, book distribution enterprises, domestic publishing houses and book distribution enterprises that provide preparation, issue and (or) distribution of at least 50 percent of book production in the state language (except for advertising and erotic publications)",
        uk_UA:
            "Редакції державних і комунальних періодичних видань, державні видавництва, підприємства книгорозповсюдження, вітчизняні видавництва та підприємства книгорозповсюдження, що забезпечують підготовку, випуск та (або) розповсюдження не менш як 50 відсотків книжкової продукції державною мовою (за винятком видань рекламного та еротичного характеру)",
        applience: "realEstateSpecial",
    },
    deputyOffice: {
        en_US: "Public reception of the People's Deputy of Ukraine or the deputy of the local council",
        uk_UA: "Громадська приймальня народного депутата України або депутата місцевої ради",
        applience: "realEstateSpecial",
    },
    diplomats: {
        en_US:
            "Diplomatic missions and consular posts of foreign states, missions of international intergovernmental organizations in Ukraine",
        uk_UA:
            "Дипломатичні представництва та консульські установи іноземних держав, представництва міжнародних міжурядових організацій в Україні",
        applience: "realEstateSpecial",
    },
    eventsSienceCulturalPublic: {
        en_US: "Organization and holding of scientific-practical, cultural, artistic, public, social and political events",
        uk_UA: "Організація та проведення науково-практичних, культурних, мистецьких, громадських, суспільних та політичних заходів",
        applience: "realEstateSpecial",
    },
    eventsElection: {
        en_US: "Holding public events (meetings, debates, discussions) during the election campaign",
        uk_UA: "Проведення публічних заходів (зборів, дебатів, дискусій) під час та на період виборчої кампанії",
        applience: "realEstateSpecial",
    },
    tobaccoAlcoEntp: {
        en_US: "Enterprises of tobacco industry, alcoholic beverage and wine industry",
        uk_UA: "Підприємства тютюнової промисловості, лікеро-горілчаної та виноробної промисловості",
        applience: "jointPropertyComplex",
    },
    electricEquipEntp: {
        en_US: "Enterprises for the production of electrical and electronic equipment",
        uk_UA: "Підприємства з виробництва електричного та електронного устаткування",
        applience: "jointPropertyComplex",
    },
    woodFurnitureEntp: {
        en_US: "Enterprises for the production of wood and wood products, furniture",
        uk_UA: "Підприємства з виробництва деревини та виробів з деревини, меблів",
        applience: "jointPropertyComplex",
    },
    concertEntertExhibEntp: {
        en_US: "Enterprises for the organization of concert and entertainment and exhibition activities",
        uk_UA: "Підприємства з організації концертно-видовищної та виставкової діяльності",
        applience: "jointPropertyComplex",
    },
    ferryRailRoadTranspot: {
        en_US: "Accommodation of sea, rail and road transport",
        uk_UA: "Розміщення морського, залізничного та автомобільного транспорту",
        applience: "jointPropertyComplex",
    },
    tradeEntp: {
        en_US: "Trade enterprises",
        uk_UA: "Підприємства торгівлі",
        applience: "jointPropertyComplex",
    },
    lotteryEntp: {
        en_US: "Enterprises for issuing lottery tickets and conducting lotteries",
        uk_UA: "Підприємства з випуску лотерейних білетів та проведення лотерей",
        applience: "jointPropertyComplex",
    },
    nonFerrousOilGasEntp: {
        en_US: "Enterprises of non-ferrous metallurgy, oil and gas industry",
        uk_UA: "Підприємства кольорової металургії, нафтогазодобувної промисловості",
        applience: "jointPropertyComplex",
    },
    electricGasChemicalFerrousEntp: {
        en_US: "Enterprises of electric power, gas, chemical and petrochemical industry, ferrous metallurgy",
        uk_UA: "Підприємства електроенергетики, газової, хімічної і нафтохімічної промисловості, чорної металургії",
        applience: "jointPropertyComplex",
    },
    telecomEntp: {
        en_US: "Telecommunications companies",
        uk_UA: "Підприємства зв’язку",
        applience: "jointPropertyComplex",
    },
    garmentTextileEntp: {
        en_US: "Enterprises for the production of garment and textile industry",
        uk_UA: "Підприємства з виробництва швейної та текстильної промисловості",
        applience: "jointPropertyComplex",
    },
    noRestuarantRestuarantEntp: {
        en_US: "Enterprises of restaurant economy (except restaurants)",
        uk_UA: "Підприємства ресторанного господарства (крім ресторанів)",
        applience: "jointPropertyComplex",
    },
    transportProductionServiceEntp: {
        en_US:
            "Enterprises for the production of vehicles, equipment and their repair, production of machinery and equipment intended for mechanical, heat treatment of materials or other operations",
        uk_UA:
            "Підприємства з виробництва транспортних засобів, устаткування та їх ремонту, виробництва машин та устаткування, призначеного для механічного, термічного оброблення матеріалів або здійснення інших операцій",
        applience: "jointPropertyComplex",
    },
    rubberPlasticEntp: {
        en_US: "Enterprises for the production of rubber and plastic products",
        uk_UA: "Підприємства з виробництва гумових та пластмасових виробів",
        applience: "jointPropertyComplex",
    },
    forestryFisheryEntp: {
        en_US: "Forestry, fisheries",
        uk_UA: "Підприємства лісового господарства, рибного господарства",
        applience: "jointPropertyComplex",
    },
    pulpPaperWasteEntp: {
        en_US: "Enterprises of the pulp and paper industry, waste processing",
        uk_UA: "Підприємства целюлозно-паперової промисловості, переробки відходів",
        applience: "jointPropertyComplex",
    },
    nonEnergyMiningEntp: {
        en_US: "Enterprises for the extraction of non-energy materials",
        uk_UA: "Підприємства з видобування неенергетичних матеріалів",
        applience: "jointPropertyComplex",
    },
    transportAdditionalEntp: {
        en_US: "Enterprises providing additional transport services and ancillary operations",
        uk_UA: "Підприємства з надання додаткових транспортних послуг та допоміжних операцій",
        applience: "jointPropertyComplex",
    },
    fuelEntp: {
        en_US: "Fuel industry enterprises",
        uk_UA: "Підприємства паливної промисловості",
        applience: "jointPropertyComplex",
    },
    consumerServicesEntp: {
        en_US: "Consumer services",
        uk_UA: "Підприємства побутового обслуговування",
        applience: "jointPropertyComplex",
    },
    agricultureFoodNoAlcoEntp: {
        en_US: "Enterprises of agriculture, food industry (except for alcoholic beverage and wine industry)",
        uk_UA: "Підприємства сільського господарства, харчової промисловості (крім лікеро-горілчаної та виноробної промисловості)",
        applience: "jointPropertyComplex",
    },
    metallworkLightNoTextileEntp: {
        en_US: "Enterprises in metalworking, light (except clothing and textile) industry",
        uk_UA: "Підприємства з металообробки, легкої (крім швейної та текстильної) промисловості",
        applience: "jointPropertyComplex",
    },
    buildingMaterialEntp: {
        en_US: "Enterprises for the production of building materials",
        uk_UA: "Підприємства з виробництва будівельних матеріалів",
        applience: "jointPropertyComplex",
    },
};

const hoursByList = {
    day: "на день",
    week: "на тиждень",
    month: "на місяць",
};

const daysByList = {
    week: "на тиждень",
    month: "на місяць",
};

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
        if (address.addressID && address.addressID.id != "" && address.addressID.name) {
            res += " (" + address.addressID.id + " - " + address.addressID.name.uk_UA + ")";
        }
    }

    return res;
}

function LocationFromater(location) {
    var res = "";
    if (location) {
        if (location.latitude && location.latitude != "") {
            res += "Широта: " + location.latitude;
        }
        if (location.longitude && location.longitude != "") {
            res += " Довгота: " + location.longitude;
        }
        if (location.elevation && location.elevation != "") {
            res += " Висота: " + location.elevation;
        }
    }

    return res;
}

function SchedulePeriodFormater(props) {
    if (props.data && props.data.length > 0) {
        return (
            <div>
                {Object.keys(props.data).map((index) => {
                    return (
                        <div>
                            <div>
                                {props.data[index].startDate && props.data[index].endDate
                                    ? DateFormater(props.data[index].startDate) + " - " + DateFormater(props.data[index].endDate)
                                    : ""}
                            </div>
                            {props.data[index].weekdays ? (
                                <div>
                                    {Object.keys(props.data[index].weekdays).map((i) => {
                                        return (
                                            <div>
                                                {props.data[index].weekdays[i].startTime +
                                                    " - " +
                                                    props.data[index].weekdays[i].endTime +
                                                    " (" +
                                                    props.data[index].weekdays[i].weekday.uk_UA +
                                                    ")"}
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                ""
                            )}
                        </div>
                    );
                })}
            </div>
        );
    } else {
        return "";
    }
}

function IntendedUseFromater(props) {
    if (props.data != undefined && props.data != null) {
        return (
            <div>
                {Object.keys(props.data).map((index) => {
                    return <div style={{ paddingBottom: "1em" }}>{intendedUseList[props.data[index]].uk_UA}</div>;
                })}
            </div>
        );
    } else {
        return "";
    }
}

const DateFormater = (date) => {
    var res = "";
    if (date) {
        var start = new Date(date);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return res;
};

const parseISO8601Duration = (iso8601Duration) => {
    var res = "";
    var iso8601DurationRegex = /P([\d]+)?(Y)?([\d]+)?(M)?([\d]+)?(D)?/;
    var matches = iso8601Duration.match(iso8601DurationRegex);

    console.log(matches);

    if (matches != null) {
        for (var i in matches) {
            var v = matches[i];
            var vv = matches[i - 1];
            if (i != 0 && i <= 6 && v != undefined) {
                if (v == "Y") {
                    if (vv == 1) {
                        res += " рік ";
                    } else if (vv <= 4) {
                        res += " роки ";
                    } else {
                        res += " років ";
                    }
                } else if (v == "M") {
                    if (vv == 1) {
                        res += " місяць ";
                    } else if (vv <= 4) {
                        res += " місяці ";
                    } else {
                        res += " місяців ";
                    }
                } else if (v == "D") {
                    if (vv == 1) {
                        res += " день ";
                    } else if (vv <= 4) {
                        res += " дня ";
                    } else {
                        res += " днів ";
                    }
                } else {
                    res += v;
                }
            }
        }
    }

    return res;
};

export default function ViewOne(props) {
    const classes = useStyles();
    const [data, setData] = React.useState(props.initialData || {});
    const [datachange, setDataChange] = React.useState(0);
    const [loaded, setLoaded] = React.useState(props.initialData ? 1 : 0);
    const [userdata, setUserData] = React.useState({});
    const [userdataloaded, setUserDataLoaded] = React.useState(true);

    const [tab1value, setTab1Value] = React.useState(0);
    const [tab1page, setTab1Page] = React.useState("objects");

    const handleChangeTab = (event, newValue) => {
        setTab1Value(newValue);
    };

    React.useEffect(() => {
        if (Object.keys(userdata).length != 0 && props.config.PROUSERROLE == "org") {
            fetch("/api/cdb3/registerobject/" + props.id + "/descript", {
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
                                setData(res.data);
                                setLoaded(1);
                            }
                        });
                    } else {
                        alert("ERROR: " + response.status + " - " + response.statusText);
                    }
                },
                function(error) {
                    alert(error.message);
                }
            );
        } else {
            console.log("USERDATA is EMPTY");
        }
    }, [userdata]);

    React.useEffect(() => {
        fetch("/api/cdb3/registerobject/one/" + props.id, {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                //Authorization: "Bearer " + props.app.state.userdata.token,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        setData(res.data);
                        setLoaded(1);
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message);
            }
        );
        if (props.config.PROUSERROLE == "org") {
            setUserDataLoaded(false);
            fetch("/api/cdb3/registerobject/" + props.id + "/private", {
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
                                setUserData({});
                            } else {
                                console.log("ORG USER DATA IS:");
                                console.log(res.data);
                                setUserData(res.data);
                            }
                            setUserDataLoaded(true);
                        });
                    } else {
                        alert("ERROR: " + response.status + " - " + response.statusText);
                    }
                },
                function(error) {
                    alert(error.message);
                }
            );
        }
    }, [datachange]);

    const DoUpdate = () => {
        setDataChange(datachange + 1);
    };

    function handleEdit(e) {
        e.preventDefault();
        props.setDataForEdit(userdata);
        props.setPage("registerobjectform");
    }

    function handleCopy(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/registerobject/drafts";

        fetch(url, {
            method: method,
            body: JSON.stringify(userdata),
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
                            console.log(res);
                            alert("Чернетку успішно збережено");
                            props.setPage("drafts");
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

    return (
        <Container component="main" maxWidth="xl">
            <CssBaseline />
            {loaded == 0 ? (
                <CircularProgress color="inherit" size={20} />
            ) : (
                <Grid container direction="row" style={{ paddingTop: "2em" }}>
                    <Grid item sm={9} xs={12}>
                        <Grid container direction="row">
                            <Grid item sm={8} xs={12}>
                                <DefList
                                    data={[
                                        {
                                            name: "Назва об`єкту реєстра",
                                            value: data.title ? data.title.uk_UA : "",
                                            hint: "",
                                        },
                                        {
                                            name: "ID",
                                            value: data._id,
                                            hint: "",
                                        },
                                        {
                                            name: "Ідентифікатор об'єкта",
                                            value: data.registryObjectId,
                                            hint: "",
                                        },
                                        {
                                            name: "Тип власності",
                                            value: ownershipTypeList[data.relatedOrganizations.ownershipType]
                                                ? ownershipTypeList[data.relatedOrganizations.ownershipType].uk_UA
                                                : "",
                                            hint: "",
                                        },
                                        {
                                            name: "Тип переліку, до якого віднесено об'єкт",
                                            value: listTypeList[data.statusesDecisions.listType]
                                                ? listTypeList[data.statusesDecisions.listType].uk_UA
                                                : "",
                                            hint: "",
                                        },
                                        {
                                            name: "Статус об'єкту в переліку",
                                            value: statusInListList[data.statusesDecisions.statusInList]
                                                ? statusInListList[data.statusesDecisions.statusInList].uk_UA
                                                : "",
                                            hint: "",
                                        },
                                        {
                                            name: "Дата визначення ринкової вартості аукціону",
                                            value: DateFormater(data.valuesCharacteristics.marketValueValuationDate),
                                            hint: "",
                                        },
                                        {
                                            name:
                                                "Інформація про оцінювача, вартість оцінки, необхідність компенсації оцінки орендарем та суму компенсації",
                                            value: data.valuesCharacteristics.marketValueValuationDetails,
                                            hint: "",
                                        },
                                        {
                                            name: "Посилання на пункт Методики розрахунку орендної плати",
                                            value: data.valuesCharacteristics.secondListMethodology,
                                            hint: "",
                                        },
                                        {
                                            name: "Значення орендної ставки у відсотках",
                                            value: data.valuesCharacteristics.secondListPercentValue,
                                            hint: "",
                                        },
                                        {
                                            name: "Інші відомості щодо визначення орендної ставки",
                                            value: data.valuesCharacteristics.secondListDecisionDescription,
                                            hint: "",
                                        },
                                    ]}
                                />
                            </Grid>
                            <Grid item sm={3} xs={12}>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Первісна балансова вартість</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.initialBookValue.amount}
                                        </Box>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Залишкова балансова вартість</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.residualBookValue.amount}
                                        </Box>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Ринкова вартість</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.marketValue.amount}
                                        </Box>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Фактичне значення орендної ставки</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.secondListAbsoluteValue.amount}
                                        </Box>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Вартість оцінки</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.appraisalCost
                                                ? data.valuesCharacteristics.appraisalCost.amount
                                                : "0"}
                                        </Box>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Сума компенсації</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.compensationAmount
                                                ? data.valuesCharacteristics.compensationAmount.amount
                                                : "0"}
                                        </Box>
                                    </div>
                                </div>
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid item sm={3} xs={12}>
                        {userdataloaded ? (
                            Object.keys(userdata).length != 0 ? (
                                <div>
                                    {props.config.PROUSERROLE == "org" &&
                                        props.config.PROISTEST &&
                                        props.config.PROUSERREGISTERPERMISIONS.isRequestor ? (
                                        <Btn
                                            variant="outlined"
                                            color="primary"
                                            fullWidth
                                            className={classes.btn}
                                            onClick={() => {
                                                props.setObjectId(props.id);
                                                props.setPage("leaserequestform");
                                            }}
                                        >
                                            Додати заявку
                                        </Btn>
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" ? (
                                        <Btn
                                            variant="outlined"
                                            color="secondary"
                                            fullWidth
                                            className={classes.btn}
                                            onClick={() => {
                                                props.setObjectId(props.id);
                                                props.setPage("leasecontractsform");
                                            }}
                                        >
                                            Опублікувати договір
                                        </Btn>
                                    ) : (
                                        ""
                                    )}
                                    {data.statusesDecisions.listType == "First" ? (
                                        <div>
                                            <Btn
                                                variant="outlined"
                                                color="primary"
                                                fullWidth
                                                className={classes.btn}
                                                onClick={() => {
                                                    props.setDataForUse(data);
                                                    props.setPage("form_LPLease");
                                                }}
                                            >
                                                Створити аукціон
                                            </Btn>
                                        </div>
                                    ) : (
                                        ""
                                    )}
                                    {data.statusesDecisions.listType == undefined || data.statusesDecisions.listType == "Undefined" ? (
                                        <div>
                                            <Btn
                                                variant="outlined"
                                                color="primary"
                                                fullWidth
                                                className={classes.btn}
                                                onClick={() => {
                                                    props.setDataForUse(data);
                                                    props.setPage("form_LPLease_priority");
                                                }}
                                            >
                                                Створити аукціон на продовження договору оренди
                                            </Btn>
                                        </div>
                                    ) : (
                                        ""
                                    )}
                                    <Btn variant="outlined" color="primary" fullWidth className={classes.btn} onClick={handleEdit}>
                                        Редагувати обʼєкт
                                    </Btn>
                                    <Btn variant="outlined" color="default" fullWidth className={classes.btn} onClick={handleCopy}>
                                        Копіювати обʼєкт
                                    </Btn>
                                </div>
                            ) : (
                                <div>
                                    {props.config.PROUSERROLE == "memb" ||
                                        (props.config.PROUSERROLE == "org" && props.config.PROUSERREGISTERPERMISIONS.isRequestor) ? (
                                        <Btn
                                            variant="outlined"
                                            color="primary"
                                            fullWidth
                                            className={classes.btn}
                                            onClick={() => {
                                                props.setObjectId(props.id);
                                                props.setPage("leaserequestform");
                                            }}
                                        >
                                            Додати заявку
                                        </Btn>
                                    ) : (
                                        ""
                                    )}
                                </div>
                            )
                        ) : (
                            <CircularProgress color="inherit" size={20} />
                        )}
                        <div>
                            <Btn
                                variant="outlined"
                                color="default"
                                fullWidth
                                className={classes.btn}
                                onClick={() => {
                                    props.setObjectId(props.id);
                                    props.setPage("leaserequest");
                                }}
                            >
                                Переглянути заявки
                            </Btn>
                            <Btn
                                variant="outlined"
                                color="default"
                                fullWidth
                                className={classes.btn}
                                onClick={() => {
                                    props.setObjectId(props.id);
                                    props.setPage("leaseaction");
                                }}
                            >
                                Переглянути дії
                            </Btn>
                            {props.config.PROUSERROLE == "admin" ? (
                                <Btn
                                    variant="outlined"
                                    color="secondary"
                                    fullWidth
                                    className={classes.btn}
                                    onClick={() => {
                                        fetch("/api/cdb3/registerobject/" + props.id + "/makeprivate", {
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
                                                        }
                                                    });
                                                } else {
                                                    alert("ERROR: " + response.status + " - " + response.statusText);
                                                }
                                            },
                                            function(error) {
                                                alert(error.message);
                                            }
                                        );
                                    }}
                                >
                                    Приховати дані
                                </Btn>
                            ) : (
                                ""
                            )}
                        </div>
                    </Grid>
                    <Grid item xs={12}>
                        <div style={{ padding: "2em 0" }}>
                            <Tabs
                                value={tab1value}
                                onChange={handleChangeTab}
                                indicatorColor="primary"
                                textColor="primary"
                                scrollButtons="auto"
                                variant="scrollable"
                            //centered
                            >
                                <Tab
                                    label="Обʼєкти"
                                    onClick={() => {
                                        setTab1Page("objects");
                                    }}
                                />
                                <Tab
                                    label="Правила"
                                    onClick={() => {
                                        setTab1Page("rules");
                                    }}
                                />
                                <Tab
                                    label="Стан"
                                    onClick={() => {
                                        setTab1Page("statuses");
                                    }}
                                />
                                {data.contracts && data.contracts.length > 0 ? (
                                    <Tab
                                        label="Договори"
                                        onClick={() => {
                                            setTab1Page("contracts");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                                {data.documents && data.documents.length > 0 ? (
                                    <Tab
                                        label="Документи"
                                        onClick={() => {
                                            setTab1Page("documents");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                                <Tab
                                    label="Балансоутримувач"
                                    onClick={() => {
                                        setTab1Page("propertyOwner");
                                    }}
                                />
                                <Tab
                                    label="Орендодавець"
                                    onClick={() => {
                                        setTab1Page("sellingEntity");
                                    }}
                                />
                                {data.relatedOrganizations.governer ? (
                                    <Tab
                                        label="Керуюча організація"
                                        onClick={() => {
                                            setTab1Page("governer");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                                {data.relatedOrganizations.currentTenants ? (
                                    <Tab
                                        label="Чинний орендар"
                                        onClick={() => {
                                            setTab1Page("currentTenant");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                            </Tabs>
                            <div>
                                {(tab1page == "objects" && (
                                    <div>
                                        {Object.keys(data.registryObjectItems).map((index) => {
                                            return (
                                                <div>
                                                    <DefList
                                                        data={[
                                                            {
                                                                name: "Тип об'єкта майна",
                                                                value: typeList[data.registryObjectItems[index].itemType],
                                                                hint: "",
                                                            },
                                                            {
                                                                name: "Назва об'єкта",
                                                                value: data.registryObjectItems[index].basicInfo.title.uk_UA,
                                                                hint: "",
                                                            },
                                                            {
                                                                name: "Опис об'єкта",
                                                                value: data.registryObjectItems[index].basicInfo.description.uk_UA,
                                                                hint: "",
                                                            },
                                                            {
                                                                name: "Основний класифікатор",
                                                                value:
                                                                    data.registryObjectItems[index].basicInfo.classification.description
                                                                        .uk_UA,
                                                                hint: "",
                                                            },
                                                            {
                                                                name: "Місцезнаходження",
                                                                value: data.registryObjectItems[index].placing
                                                                    ? AddressFromater(data.registryObjectItems[index].placing.address)
                                                                    : "",
                                                                hint: "",
                                                            },
                                                            {
                                                                name: "Координати",
                                                                value: data.registryObjectItems[index].placing
                                                                    ? LocationFromater(data.registryObjectItems[index].placing.location)
                                                                    : "",
                                                                hint: "",
                                                            },
                                                        ]}
                                                    />
                                                    {(data.registryObjectItems[index].itemType == "vehicle" && (
                                                        <RegisterObjectOneVehicleProps
                                                            index={index}
                                                            data={data}
                                                            itemsname="registryObjectItems"
                                                        />
                                                    )) ||
                                                        (data.registryObjectItems[index].itemType == "jointPropertyComplex" && (
                                                            <RegisterObjectOneJpcProps
                                                                index={index}
                                                                data={data}
                                                                itemsname="registryObjectItems"
                                                            />
                                                        )) ||
                                                        (data.registryObjectItems[index].itemType == "realEstate" &&
                                                            data.registryObjectItems[index].reProps && (
                                                                <RegisterObjectOneReProps
                                                                    index={index}
                                                                    data={data}
                                                                    itemsname="registryObjectItems"
                                                                />
                                                            ))}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )) ||
                                    (tab1page == "rules" && (
                                        <div>
                                            <DefList
                                                data={[
                                                    {
                                                        name: "Строк оренди",
                                                        value: data.leaseRules.leaseDuration
                                                            ? parseISO8601Duration(data.leaseRules.leaseDuration)
                                                            : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Графік по годинам",
                                                        value:
                                                            data.leaseRules.schedule && data.leaseRules.schedule.hoursBy
                                                                ? data.leaseRules.schedule.hoursBy.value +
                                                                " годин " +
                                                                hoursByList[data.leaseRules.schedule.hoursBy.by]
                                                                : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Графік по дням",
                                                        value:
                                                            data.leaseRules.schedule && data.leaseRules.schedule.daysBy
                                                                ? data.leaseRules.schedule.daysBy.value +
                                                                " днів " +
                                                                daysByList[data.leaseRules.schedule.daysBy.by]
                                                                : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Період дії графіку",
                                                        value:
                                                            data.leaseRules.schedule && data.leaseRules.schedule.period ? (
                                                                <SchedulePeriodFormater data={data.leaseRules.schedule.period} />
                                                            ) : (
                                                                ""
                                                            ),
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Інший графік використання",
                                                        value: data.leaseRules.schedule ? data.leaseRules.schedule.other : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Спосіб обмеження цільового призначення об'єкта",
                                                        value: leaseRestrictionsList[data.leaseRules.intendedUseRestrictionMethod].uk_UA,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Цільове призначення об'єкта",
                                                        value: <IntendedUseFromater data={data.leaseRules.intendedUse} />,
                                                        /*value: () => {
                                                            var res = "";
                                                            Object.keys(data.leaseRules.intendedUse).map((index) => {
                                                                res += data.leaseRules.intendedUse[index] + "\n";
                                                            });
                                                            return res;
                                                        },*/
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Опис обмеженнь цільового призначення об'єкта (за наявності)",
                                                        value: data.leaseRules.intendedUseRestrictionDescription,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Додаткові умови оренди майна",
                                                        value: data.leaseRules.additionalLeaseConditions,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Можливість суборенди",
                                                        value: data.leaseRules.subleaseAllowed ? "Так" : "Ні",
                                                        hint: "",
                                                    },
                                                ]}
                                            />
                                        </div>
                                    )) ||
                                    (tab1page == "statuses" && (
                                        <div>
                                            <DefList
                                                data={[
                                                    {
                                                        name: "Тип переліку, до якого віднесено об'єкт",
                                                        value: listTypeList[data.statusesDecisions.listType]
                                                            ? listTypeList[data.statusesDecisions.listType].uk_UA
                                                            : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Статус об'єкту в переліку",
                                                        value: statusInListList[data.statusesDecisions.statusInList]
                                                            ? statusInListList[data.statusesDecisions.statusInList].uk_UA
                                                            : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Стан пам'ятки культурної спадщини",
                                                        value: data.statusesDecisions.culturalHeritageCondition,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Стан державної реєстрації об'єкту",
                                                        value: registrationStateList[data.statusesDecisions.registrationState]
                                                            ? registrationStateList[data.statusesDecisions.registrationState].uk_UA
                                                            : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Реквізити державної реєстрації об'єкту",
                                                        value: data.statusesDecisions.registrationRequisites,
                                                        hint: "",
                                                    },
                                                ]}
                                            />
                                        </div>
                                    )) ||
                                    (tab1page == "contracts" && <ContractsView config={props.config} data={data} />) ||
                                    (tab1page == "documents" && <ViewDocs config={props.config} documents={data.documents} />) ||
                                    (tab1page == "propertyOwner" && <RegisterOrg data={data.relatedOrganizations.propertyOwner} />) ||
                                    (tab1page == "sellingEntity" && <RegisterOrg data={data.relatedOrganizations.sellingEntity} />) ||
                                    (tab1page == "governer" && <RegisterOrg data={data.relatedOrganizations.governer} />) ||
                                    (tab1page == "currentTenant" &&
                                        <div>
                                            <RegisterOrg data={data.relatedOrganizations.currentTenants[0]} />
                                        </div>
                                    )}
                            </div>
                        </div>
                    </Grid>
                </Grid>
            )}
            {
                // <MyDrawer content={<Actions />} />
            }
        </Container>
    );
}
