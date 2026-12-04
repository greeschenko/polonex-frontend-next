import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import Typography from "@material-ui/core/Typography";

import Paper from "@material-ui/core/Paper";

import Btn from "../components/Btn.js";
import DoneIcon from "@material-ui/icons/Done";

import Grid from "@material-ui/core/Grid";

import ViewDocs from "./ViewDocs.js";
import InfoDocsHistory from "./InfoDocsHistory.js";
import DefList from "../components/DefList.js";

const useStyles = makeStyles((theme) => ({
    root: {},
}));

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

export default function InfoRules(props) {
    const classes = useStyles();
    return (
        <div className={classes.root}>
            <DefList
                data={[
                    {
                        name: "Графік по годинам",
                        value:
                            props.data.leaseRules.schedule && props.data.leaseRules.schedule.hoursBy
                                ? props.data.leaseRules.schedule.hoursBy.value +
                                  " годин " +
                                  hoursByList[props.data.leaseRules.schedule.hoursBy.by]
                                : "",
                        hint: "",
                    },
                    {
                        name: "Графік по дням",
                        value:
                            props.data.leaseRules.schedule && props.data.leaseRules.schedule.daysBy
                                ? props.data.leaseRules.schedule.daysBy.value +
                                  " днів " +
                                  daysByList[props.data.leaseRules.schedule.daysBy.by]
                                : "",
                        hint: "",
                    },
                    {
                        name: "Період дії графіку",
                        value: props.data.leaseRules.schedule ? (
                            <SchedulePeriodFormater data={props.data.leaseRules.schedule.period} />
                        ) : (
                            ""
                        ),
                        hint: "",
                    },
                    {
                        name: "Інший графік використання",
                        value: props.data.leaseRules.schedule ? props.data.leaseRules.schedule.other : "",
                        hint: "",
                    },
                    {
                        name: "Спосіб обмеження цільового призначення об'єкта",
                        value: leaseRestrictionsList[props.data.leaseRules.intendedUseRestrictionMethod].uk_UA,
                        hint: "",
                    },
                    {
                        name: "Цільове призначення об'єкта",
                        value: <IntendedUseFromater data={props.data.leaseRules.intendedUse} />,
                        hint: "",
                    },
                    {
                        name: "Опис обмеженнь цільового призначення об'єкта (за наявності)",
                        value: props.data.leaseRules.intendedUseRestrictionDescription,
                        hint: "",
                    },
                    {
                        name: "Додаткові умови оренди майна",
                        value: props.data.leaseRules.additionalLeaseConditions,
                        hint: "",
                    },
                    {
                        name: "Можливість суборенди",
                        value: props.data.leaseRules.subleaseAllowed ? "Так" : "Ні",
                        hint: "",
                    },
                ]}
            />
        </div>
    );
}
