import React from "react";

import { makeStyles } from "@material-ui/core/styles";

import Box from "@material-ui/core/Box";
import Chip from "@material-ui/core/Chip";
import Typography from "@material-ui/core/Typography";

import DefList from "../components/DefList.js";

import Grid from "@material-ui/core/Grid";

import BtnSquare from "../components/BtnSquare.js";
import StarBorderIcon from "@material-ui/icons/StarBorder";

import Link from "@material-ui/core/Link";

import AuctionTimelineInfo from "./SanctionedAuctionChainInfo.js";

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
    },
    title: {
        textAlign: "justify",
        paddingBottom: "1em",
        cursor: "pointer",
    },
    description: {
        textAlign: "justify",
        paddingTop: "1em",
    },
}));

const StatusList = {
    active_rectification: "Редагування доступне",
    active_tendering: "Прийняття заяв на участь",
    active_auction: "Аукціон",
    active_qualification: "Очікується опублікування протоколу",
    active_awarded: "Очікується підписання договору",
    unsuccessful: "Аукціон не відбувся",
    complete: "Аукціон завершено.",
    cancelled: "Аукціон відмінено",
    pending_payment: "Очікується оплата",
    pending_admission: "Аукціон завершено. Очікується виконання умов договору",
};

const LeaseTypeList = {
    landSale: {
        en_US: null,
        uk_UA: "Продаж земельних ділянок",
    },
    landRental: {
        en_US: null,
        uk_UA: "Оренда земельних ділянок",
    },
    superficiesSale: {
        en_US: null,
        uk_UA: "Продаж прав суперфіцію",
    },
    emphyteusisSale: {
        en_US: null,
        uk_UA: "Продаж прав емфітевзису",
    },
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

export const EntitiesFormater = (props) => {
    if (props.data == undefined) {
        return "";
    }

    const linkList = {
        procedure: "/site/cdb3/",
        asset: "/site/cdb3/registry/asset/",
        announcement: "/site/cdb3/jobber/announcement/",
        redemption: "/site/cdb3/jobber/redemption/",
        execution: "/site/cdb3/registry/execution/",
        large_asset: "/site/cdb3/registry/assetlarge/",
        large_announcement: "/site/cdb3/jobber/announcementlarge/",
        large_redemption: "/site/cdb3/jobber/redemptionlarge/",
        large_execution: "/site/cdb3/registry/executionlarge/",
        improvements_announcement: "/site/cdb3/jobber/improvements_announcements/",
        compensation_announcement: "/site/cdb3/jobber/compensation_announcements/",
    };

    const nameList = {
        procedure: "процедура",
        asset: "об'єкт МП'",
        announcement: "інформаційне повідомлення МП",
        redemption: "пріоритетний викуп МП",
        execution: "контрактинг МП",
        large_asset: "об'єкт ВП",
        large_announcement: "інформаційне повідомлення ВП",
        large_redemption: "пріоритетний викуп ВП",
        large_execution: "контрактинг ВП",
        improvements_announcement: "інформаційне повідомлення (невід'ємні поліпшення)",
        compensation_announcement: "інформаційне повідомлення (компенсація)",
    };

    return (
        <div>
            {Object.keys(props.data).map((index) => {
                return (
                    <div>
                        <Link target="_blank" href={linkList[props.data[index].type] + props.data[index]._id}>
                            {props.data[index].objectId != undefined ? props.data[index].objectId : props.data[index]._id} (
                            {nameList[props.data[index].type]})
                        </Link>
                    </div>
                );
            })}
        </div>
    );
};

const CarryTypeList = ["Перевезення групами вагонів", "Перевезення маршрутами відправника", "Продаж обсягу перевезення"];

const unsuccessfulReasonsList = {
    1: {
        en_US: "Disqualification of all bidders",
        uk_UA: "Дискваліфікація усіх учасників/ка",
    },
    2: {
        en_US: "Disqualification of the winner and refusal of the expectant",
        uk_UA: "Дискваліфікація переможця та відмова очікуючого",
    },
    3: {
        en_US: "Bid absent",
        uk_UA: "Заяви на участь відсутні",
    },
    4: {
        en_US: "Valid rates absent",
        uk_UA: "Валідні ставки відсутні",
    },
    5: {
        en_US: "The contract confirmation deadline has expired",
        uk_UA: "Строк підтвердження договору вичерпано",
    },
    6: {
        en_US: "The Dutch round is not stopped",
        uk_UA: "Голландський раунд не зупинено",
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

const eligibilityCriteriaList = {
    eligibilityCriteria: {
        en_US:
            "The user, who is the borrower (the debtor of the bank) and/or guarantor (property guarantor) for loan agreements and/or collateral agreements, cannot be the bidder of the electronic auction, where the items for sale are the claim rights on such loan agreements and collateral agreements.",
        uk_UA:
            "Учасником електронного аукціону, предметом продажу на яких є права вимоги за кредитними договорами та договорами забезпечення, не може бути користувач, який є позичальником (боржником відносно банку) та/або поручителем (майновим поручителем) за такими кредитними договорами та/або договорами забезпечення.",
    },
};

const TypeList = {
    "subsoil-english": "Надра (англійський)",
    "subsoil-english-fast": "Надра (англійський)",
    "subsoil-english-fast-manual": "Надра (англійський)",
    "subsoil-english-fast-auction-manual-qualification": "Надра (англійський)",
    "subsoil-english-initial-auction": "Надра (англійський)",
    "subsoil-english-initial-qualification": "Надра (англійський)",
    "subsoil-english-initial-auction-manual": "Надра (англійський)",
    "railwayCargo-english": "Вагони УЗ (англійський)",
    "railwayCargo-english-fast": "Вагони УЗ (англійський)",
    "railwayCargo-english-fast-manual": "Вагони УЗ (англійський)",
    "railwayCargo-english-fast-auction-manual-qualification": "Вагони УЗ (англійський)",
    "railwayCargo-english-initial-qualification": "Вагони УЗ (англійський)",
    "railwayCargo-english-initial-auction": "Вагони УЗ (англійський)",
    "railwayCargo-english-initial-auction-manual": "Вагони УЗ (англійський)",
    "railwayCargo-dutch": "Вагони УЗ (голландський)",
    "railwayCargo-dutch-fast": "Вагони УЗ (голландський)",
    "railwayCargo-dutch-fast-manual": "Вагони УЗ (голландський)",
    "railwayCargo-dutch-initial-qualification": "Вагони УЗ (голландський)",
    "railwayCargo-dutch-initial-auction": "Вагони УЗ (голландський)",
    "railwayCargo-dutch-initial-auction-manual": "Вагони УЗ (голландський)",
    renewables: "Зелена енергетика",
    "renewables-fast": "Зелена енергетика",
    "renewables-fast-manual": "Зелена енергетика",
    "renewables-initial-auction": "Зелена енергетика",
    "renewables-initial-qualification": "Зелена енергетика",
    "renewables-initial-qualification-fast": "Зелена енергетика",
    "timber-english": "Ліс (англійський)",
    "timber-english-fast": "Ліс (англійський)",
    "timber-english-fast-manual": "Ліс (англійський)",
    "timber-english-fast-auction-manual-qualification": "Ліс (англійський)",
    "timber-english-initial-auction": "Ліс (англійський)",
    "timber-english-initial-auction-manual": "Ліс (англійський)",
    "timber-english-initial-qualification": "Ліс (англійський)",
    "timber-multiAwards": "Ліс (мультиавард)",
    "timber-multiAwards-fast": "Ліс (мультиавард)",
    "timber-multiAwards-fast-manual": "Ліс (мультиавард)",
    "timber-multiAwards-fast-auction-manual-qualification": "Ліс (мультиавард)",
    "timber-multiAwards-initial-auction": "Ліс (мультиавард)",
    "timber-multiAwards-initial-auction-manual": "Ліс (мультиавард)",
    "timber-multiAwards-initial-qualification": "Ліс (мультиавард)",
    "dgf-english": "ФГВФО (англійський)",
    "dgf-english-fast": "ФГВФО (англійський)",
    "dgf-english-fast-manual": "ФГВФО (англійський)",
    "dgf-english-fast-auction-manual-qualification": "ФГВФО (англійський)",
    "dgf-english-initial-auction": "ФГВФО (англійський)",
    "dgf-english-initial-auction-manual": "ФГВФО (англійський)",
    "dgf-english-initial-qualification": "ФГВФО (англійський)",
    "dgf-dutch": "ФГВФО (голландський)",
    "dgf-dutch-fast": "ФГВФО (голландський)",
    "dgf-dutch-fast-manual": "ФГВФО (голландський)",
    "dgf-dutch-fast-auction-manual-qualification": "ФГВФО (голландський)",
    "dgf-dutch-initial-auction": "ФГВФО (голландський)",
    "dgf-dutch-initial-qualification": "ФГВФО (голландський)",
    "dgf-dutch-initial-auction-manual": "ФГВФО (голландський)",
    "legitimatePropertyLease-english": "Оренда ЗУ (англійський)",
    "legitimatePropertyLease-english-fast": "Оренда ЗУ (англійський)",
    "legitimatePropertyLease-english-fast-manual": "Оренда ЗУ (англійський)",
    "legitimatePropertyLease-english-fast-auction-manual-qualification": "Оренда ЗУ (англійський)",
    "legitimatePropertyLease-english-initial-auction": "Оренда ЗУ (англійський)",
    "legitimatePropertyLease-english-initial-auction-manual": "Оренда ЗУ (англійський)",
    "legitimatePropertyLease-english-initial-qualification": "Оренда ЗУ (англійський)",
    "legitimatePropertyLease-english-initial-qualification-prod": "Оренда ЗУ (англійський)",
    "legitimatePropertyLease-dutch": "Оренда ЗУ (голландський)",
    "legitimatePropertyLease-dutch-fast": "Оренда ЗУ (голландський)",
    "legitimatePropertyLease-dutch-fast-manual": "Оренда ЗУ (голландський)",
    "legitimatePropertyLease-dutch-fast-auction-manual-qualification": "Оренда ЗУ (голландський)",
    "legitimatePropertyLease-dutch-initial-auction": "Оренда ЗУ (голландський)",
    "legitimatePropertyLease-dutch-initial-auction-manual": "Оренда ЗУ (голландський)",
    "legitimatePropertyLease-dutch-initial-qualification": "Оренда ЗУ (голландський)",
    "legitimatePropertyLease-dutch-initial-qualification-prod": "Оренда ЗУ (голландський)",
    "legitimatePropertyLease-priorityEnglish": "Оренда ЗУ (переважне право)",
    "legitimatePropertyLease-priorityEnglish-fast": "Оренда ЗУ (переважне право)",
    "legitimatePropertyLease-priorityEnglish-fast-manual": "Оренда ЗУ (переважне право)",
    "legitimatePropertyLease-priorityEnglish-fast-auction-manual-qualification": "Оренда ЗУ (переважне право)",
    "legitimatePropertyLease-priorityEnglish-initial-auction": "Оренда ЗУ (переважне право)",
    "legitimatePropertyLease-priorityEnglish-initial-auction-manual": "Оренда ЗУ (переважне право)",
    "legitimatePropertyLease-priorityEnglish-initial-qualification": "Оренда ЗУ (переважне право)",
    "legitimatePropertyLease-priorityEnglish-initial-qualification-prod": "Оренда ЗУ (переважне право)",
    "subsoil-english": "Надра (англійський)",
    "subsoil-english-fast": "Надра (англійський)",
    "subsoil-english-fast-manual": "Надра (англійський)",
    "subsoil-english-fast-auction-manual-qualification": "Надра (англійський)",
    "subsoil-english-initial-auction": "Надра (англійський)",
    "subsoil-english-initial-qualification": "Надра (англійський)",
    "subsoil-english-initial-qualification-prod": "Надра (англійський)",
    "subsoil-english-initial-auction-manual": "Надра (англійський)",
    "subsoil-english-fast-auction-manual-qualification": "Надра (англійський)",
    "subsoil-dutch": "Надра (голландський)",
    "subsoil-dutch-fast": "Надра (голландський)",
    "subsoil-dutch-fast-manual": "Надра (голландський)",
    "subsoil-dutch-initial-auction": "Надра (голландський)",
    "subsoil-dutch-initial-qualification": "Надра (голландський)",
    "subsoil-dutch-initial-qualification-prod": "Надра (голландський)",
    "subsoil-dutch-initial-auction-manual": "Надра (голландський)",
    "landRental-english": "Оренда землі (англійський)",
    "landRental-english-fast": "Оренда землі (англійський)",
    "landRental-english-fast-manual": "Оренда землі (англійський)",
    "landRental-english-fast-auction-manual-qualification": "Оренда землі (англійський)",
    "landRental-english-initial-auction": "Оренда землі (англійський)",
    "landRental-english-initial-auction-manual": "Оренда землі (англійський)",
    "landRental-english-initial-qualification": "Оренда землі (англійський)",
    "landRental-english-initial-qualification-prod": "Оренда землі (англійський)",
    "landSell-english": "Продаж землі (англійський)",
    "landSell-english-fast": "Продаж землі (англійський)",
    "landSell-english-fast-manual": "Продаж землі (англійський)",
    "landSell-english-fast-auction-manual-qualification": "Продаж землі (англійський)",
    "landSell-english-initial-auction": "Продаж землі (англійський)",
    "landSell-english-initial-auction-manual": "Продаж землі (англійський)",
    "landSell-english-initial-qualification": "Продаж землі (англійський)",
    "landSell-english-initial-qualification-prod": "Продаж землі (англійський)",

    "landSell-priorityEnglish": "Продаж землі (переважне право)",
    "landSell-priorityEnglish-fast": "Продаж землі (переважне право)",
    "landSell-priorityEnglish-fast-manual": "Продаж землі (переважне право)",
    "landSell-priorityEnglish-fast-auction-manual-qualification": "Продаж землі (переважне право)",
    "landSell-priorityEnglish-initial-auction": "Продаж землі (переважне право)",
    "landSell-priorityEnglish-initial-auction-manual": "Продаж землі (переважне право)",
    "landSell-priorityEnglish-initial-qualification": "Продаж землі (переважне право)",
    "landSell-priorityEnglish-initial-qualification-prod": "Продаж землі (переважне право)",

    "basicSell-english": "Продаж майна",
    "basicSell-english-fast": "Продаж майна",
    "basicSell-english-fast-manual": "Продаж майна",
    "basicSell-english-fast-auction-manual-qualification": "Продаж майна",
    "basicSell-english-initial-auction": "Продаж майна",
    "basicSell-english-initial-auction-manual": "Продаж майна",
    "basicSell-english-initial-qualification": "Продаж майна (англійський)",
    "basicSell-english-initial-qualification-prod": "Продаж майна",

    "basicSell-dutch": "Продаж майна (голландський)",
    "basicSell-dutch-fast": "Продаж майна (голландський)",
    "basicSell-dutch-fast-manual": "Продаж майна (голландський)",
    "basicSell-dutch-fast-auction-manual-qualification": "Продаж майна (голландський)",
    "basicSell-dutch-initial-auction": "Продаж майна (голландський)",
    "basicSell-dutch-initial-auction-manual": "Продаж майна (голландський)",
    "basicSell-dutch-initial-qualification": "Продаж майна (голландський)",
    "basicSell-dutch-initial-qualification-prod": "Продаж майна (голландський)",

    "alienation-english": "Відчуження  майна",
    "alienation-english-fast": "Відчуження  майна",
    "alienation-english-fast-manual": "Відчуження  майна",
    "alienation-english-fast-auction-manual-qualification": "Відчуження  майна",
    "alienation-english-initial-auction": "Відчуження  майна",
    "alienation-english-initial-auction-manual": "Відчуження  майна",
    "alienation-english-initial-qualification": "Відчуження  майна",
    "alienation-english-initial-qualification-prod": "Відчуження  майна",

    "commercialSell-english": "Продаж комерційного майна (англійський)",
    "commercialSell-english-fast": "Продаж комерційного майна (англійський)",
    "commercialSell-english-fast-manual": "Продаж комерційного майна (англійський)",
    "commercialSell-english-fast-auction-manual-qualification": "Продаж комерційного майна (англійський)",
    "commercialSell-english-initial-auction": "Продаж комерційного майна (англійський)",
    "commercialSell-english-initial-auction-manual": "Продаж комерційного майна (англійський)",
    "commercialSell-english-initial-qualification": "Продаж комерційного майна (англійський)",
    "commercialSell-english-initial-qualification-prod": "Продаж комерційного майна (англійський)",

    "commercialSell-dutch": "Продаж комерційного майна (голландський)",
    "commercialSell-dutch-fast": "Продаж комерційного майна (голландський)",
    "commercialSell-dutch-fast-manual": "Продаж комерційного майна (голландський)",
    "commercialSell-dutch-fast-auction-manual-qualification": "Продаж комерційного майна (голландський)",
    "commercialSell-dutch-initial-auction": "Продаж комерційного майна (голландський)",
    "commercialSell-dutch-initial-auction-manual": "Продаж комерційного майна (голландський)",
    "commercialSell-dutch-initial-qualification": "Продаж комерційного майна (голландський)",
    "commercialSell-dutch-initial-qualification-prod": "Продаж комерційного майна (голландський)",


    "commercialSell-priorityEnglish": "Продаж комерційного майна (переважне право)",
    "commercialSell-priorityEnglish-ultra-fast": "Продаж комерційного майна (переважне право)",
    "commercialSell-priorityEnglish-fast": "Продаж комерційного майна (переважне право)",
    "commercialSell-priorityEnglish-fast-manual": "Продаж комерційного майна (переважне право)",
    "commercialSell-priorityEnglish-fast-auction-manual-qualification": "Продаж комерційного майна (переважне право)",
    "commercialSell-priorityEnglish-fast-auction-prod": "Продаж комерційного майна (переважне право)",
    "commercialSell-priorityEnglish-initial-auction": "Продаж комерційного майна (переважне право)",
    "commercialSell-priorityEnglish-initial-auction-manual": "Продаж комерційного майна (переважне право)",
    "commercialSell-priorityEnglish-initial-qualification": "Продаж комерційного майна (переважне право)",
    "commercialSell-priorityEnglish-initial-qualification-prod": "Продаж комерційного майна (переважне право)",

    "bankRuptcy-english": "Банкрутство (англійський)",
    "bankRuptcy-english-fast": "Банкрутство (англійський)",
    "bankRuptcy-english-fast-manual": "Банкрутство (англійський)",
    "bankRuptcy-english-fast-auction-manual-qualification": "Банкрутство (англійський)",
    "bankRuptcy-english-initial-auction": "Банкрутство (англійський)",
    "bankRuptcy-english-initial-auction-manual": "Банкрутство (англійський)",
    "bankRuptcy-english-initial-qualification": "Банкрутство (англійський)",
    "bankRuptcy-english-initial-qualification-prod": "Банкрутство (англійський)",

    "bankRuptcy-dutch": "Банкрутство (голландський)",
    "bankRuptcy-dutch-fast": "Банкрутство (голландський)",
    "bankRuptcy-dutch-fast-manual": "Банкрутство (голландський)",
    "bankRuptcy-dutch-fast-auction-manual-qualification": "Банкрутство (голландський)",
    "bankRuptcy-dutch-initial-auction": "Банкрутство (голландський)",
    "bankRuptcy-dutch-initial-auction-manual": "Банкрутство (голландський)",
    "bankRuptcy-dutch-initial-qualification": "Банкрутство (голландський)",
    "bankRuptcy-dutch-initial-qualification-prod": "Банкрутство (голландський)",

    "bankRuptcy-withoutAuction": "Продаж майна боржників у справах про банкрутство без аукціону",

    "simpleSell-withoutAuction": "Спрощена процедура без аукціону",

    "regulationsPropertyLease-english": "Оренд майна за регламентом (англійський)",
    "regulationsPropertyLease-english-fast": "Оренд майна за регламентом (англійський)",
    "regulationsPropertyLease-english-fast-manual": "Оренд майна за регламентом (англійський)",
    "regulationsPropertyLease-english-fast-auction-manual-qualification": "Оренд майна за регламентом (англійський)",
    "regulationsPropertyLease-english-initial-auction": "Оренд майна за регламентом (англійський)",
    "regulationsPropertyLease-english-initial-auction-manual": "Оренд майна за регламентом (англійський)",
    "regulationsPropertyLease-english-initial-qualification": "Оренд майна за регламентом (англійський)",
    "regulationsPropertyLease-english-initial-qualification-prod": "Оренд майна за регламентом (англійський)",

    "regulationsPropertyLease-dutch-fast": "Оренд майна за регламентом (голландський)",
    "regulationsPropertyLease-dutch-fast-manual": "Оренд майна за регламентом (голландський)",
    "regulationsPropertyLease-dutch-fast-auction-manual-qualification": "Оренд майна за регламентом (голландський)",
    "regulationsPropertyLease-dutch-initial-auction": "Оренд майна за регламентом (голландський)",
    "regulationsPropertyLease-dutch-initial-auction-manual": "Оренд майна за регламентом (голландський)",
    "regulationsPropertyLease-dutch-initial-qualification": "Оренд майна за регламентом (голландський)",
    "regulationsPropertyLease-dutch-initial-qualification-prod": "Оренд майна за регламентом (голландський)",

    "commercialPropertyLease-english": "Комерційна оренда (англійський)",
    "commercialPropertyLease-english-fast": "Комерційна оренда (англійський)",
    "commercialPropertyLease-english-fast-manual": "Комерційна оренда (англійський)",
    "commercialPropertyLease-english-fast-auction-manual-qualification": "Комерційна оренда (англійський)",
    "commercialPropertyLease-english-initial-auction": "Комерційна оренда (англійський)",
    "commercialPropertyLease-english-initial-auction-manual": "Комерційна оренда (англійський)",
    "commercialPropertyLease-english-initial-qualification": "Комерційна оренда (англійський)",
    "commercialPropertyLease-english-initial-qualification-prod": "Комерційна оренда (англійський)",

    "commercialPropertyLease-dutch-fast": "Комерційна оренда (голландський)",
    "commercialPropertyLease-dutch-fast-manual": "Комерційна оренда (голландський)",
    "commercialPropertyLease-dutch-fast-auction-manual-qualification": "Комерційна оренда (голландський)",
    "commercialPropertyLease-dutch-initial-auction": "Комерційна оренда (голландський)",
    "commercialPropertyLease-dutch-initial-auction-manual": "Комерційна оренда (голландський)",
    "commercialPropertyLease-dutch-initial-qualification": "Комерційна оренда (голландський)",
    "commercialPropertyLease-dutch-initial-qualification-prod": "Комерційна оренда (голландський)",

    "armaProperty-english": "АРМА (англійський)",
    "armaProperty-english-ultra-fast": "АРМА (англійський)",
    "armaProperty-english-fast": "АРМА (англійський)",
    "armaProperty-english-fast-manual": "АРМА (англійський)",
    "armaProperty-english-fast-auction-manual-qualification": "АРМА (англійський)",
    "armaProperty-english-fast-auction-prod": "АРМА (англійський)",
    "armaProperty-english-initial-auction": "АРМА (англійський)",
    "armaProperty-english-initial-auction-manual": "АРМА (англійський)",
    "armaProperty-english-initial-qualification": "АРМА (англійський)",
    "armaProperty-english-initial-qualification-prod": "АРМА (англійський)",

    "armaProperty-dutch": "АРМА (голландський)",
    "armaProperty-dutch-ultra-fast": "АРМА (голландський)",
    "armaProperty-dutch-fast": "АРМА (голландський)",
    "armaProperty-dutch-fast-manual": "АРМА (голландський)",
    "armaProperty-dutch-fast-auction-manual-qualification": "АРМА (голландський)",
    "armaProperty-dutch-fast-auction-prod": "АРМА (голландський)",
    "armaProperty-dutch-initial-auction": "АРМА (голландський)",
    "armaProperty-dutch-initial-auction-manual": "АРМА (голландський)",
    "armaProperty-dutch-initial-qualification": "АРМА (голландський)",
    "armaProperty-dutch-initial-qualification-prod": "АРМА (голландський)",

    "sanctionedAssets-english": "Продаж санкційного майна (англійський)",
    "sanctionedAssets-english-fast": "Продаж санкційного майна (англійський)",
    "sanctionedAssets-english-ultra-fast": "Продаж санкційного майна (англійський)",
    "sanctionedAssets-english-fast-manual": "Продаж санкційного майна (англійський)",
    "sanctionedAssets-english-fast-auction-manual-qualification": "Продаж санкційного майна (англійський)",
    "sanctionedAssets-english-fast-auction-prod": "Продаж санкційного майна (англійський)",
    "sanctionedAssets-english-initial-qualification": "Продаж санкційного майна (англійський)",
    "sanctionedAssets-english-initial-qualification-prod": "Продаж санкційного майна (англійський)",
    "sanctionedAssets-english-initial-auction": "Продаж санкційного майна (англійський)",
    "sanctionedAssets-english-initial-auction-manual": "Продаж санкційного майна (англійський)",

    dgfOtherAssets: "Продаж майна",
    "appraisal.insider": "Продаж майна (голландський)",
    propertyLease: "Оренда регламент",
    "sellout.english": "Мала приватизація",
    "sellout.insider": "Мала приватизація (голландський)",
};

const valueFormater = (data) => {
    var res = "";
    res += data.amount + "грн.";
    if (data.valueAddedTaxIncluded) {
        res += " (з ПДВ)";
    } else {
        res += " (без ПДВ)";
    }
    return res;
};

const DateFormater = (date) => {
    var res = "";
    if (date) {
        var start = new Date(date);
        res += start.toLocaleDateString("uk-UA");
    }
    return res;
};

const valuePeriodList = {
    month: {
        en_US: "Starting value per month",
        uk_UA: "Стартова вартість за місяць",
    },
    day: {
        en_US: "Starting value per day",
        uk_UA: "Стартова вартість за день",
    },
    hour: {
        en_US: "Starting value per hour",
        uk_UA: "Стартова вартість за годину",
    },
};

export default function MainInfo(props) {
    const classes = useStyles();

    const [titleNoWrap, setTitleNoWrap] = React.useState(true);
    const [statuschange, setStatuschange] = React.useState("");
    const [status, setStatus] = React.useState("");

    React.useEffect(() => {
        const res = props.data.status;

        const typeList = [
            "renewables",
            "subsoil-english",
            "subsoil-dutch",
            "timber-english",
            "timber-multiAwards",
            "railwayCargo-english",
            "railwayCargo-dutch",
            "dgf-english",
            "dgf-dutch",
            "basicSell-english",
            "basicSell-dutch",
            "basicSell-withoutAuction",
            "legitimatePropertyLease-english",
            "legitimatePropertyLease-dutch",
            "legitimatePropertyLease-priorityEnglish",
            "landRental-english",
            "landSell-english",
            "landSell-priorityEnglish",
            "landArrested-english",
            "landArrested-withoutAuction",
            "landArrested-priorityEnglish",
            "arrestedAssets-english",
            "alienation-english",
            "commercialSell-english",
            "commercialSell-dutch",
            "commercialSell-priorityEnglish",
            "bankRuptcy-english",
            "bankRuptcy-dutch",
            "bankRuptcy-withoutAuction",
            "simpleSell-withoutAuction",
            "regulationsPropertyLease-english",
            "regulationsPropertyLease-dutch",
            "regulationsPropertyLease-priorityEnglish",
            "commercialPropertyLease-english",
            "commercialPropertyLease-dutch",
            "commercialPropertyLease-priorityEnglish",
            "smallPrivatization-english",
            "smallPrivatization-dutch",
            "nonperformingLoans-english",
            "nonperformingLoans-dutch",
            "largePrivatization-english",
            "armaProperty-english",
            "armaProperty-dutch",
            "sanctionedAssets-english",
            "sanctionedAssets-dutch",
        ];

        typeList.map((index) => {
            if (props.data.sellingMethod.indexOf(index) != -1) {
                fetch("https://procedure-sandbox.prozorro.sale/api/legal_names/" + index, {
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
                                setStatus(res.status.procedure[props.data.status].uk_UA);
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
        });
    }, [statuschange]);

    const params = [
        {
            name: "Тип процедури",
            value: TypeList[props.data.sellingMethod],
            hint: TypeList[props.data.sellingMethod],
        },
        { name: "Тип оренди", value: props.data.leaseType ? LeaseTypeList[props.data.leaseType].uk_UA : "", hint: "" },
        { name: "Тип продажу", value: props.data.saleType ? LeaseTypeList[props.data.saleType].uk_UA : "", hint: "" },
        { name: "Id", value: props.data.ID, hint: "" },
        { name: "ID аукціону", value: props.data.auctionId, hint: "" },
        {
            name: "Ідентифікатор об'єкта",
            value: props.data.registryId ? (
                <Link target="_blank" href={"/site/cdb3/registry/objects/" + props.data.registryId}>
                    {props.data.registryObjectId}
                </Link>
            ) : (
                ""
            ),
            hint: "",
        },
        //{ name: "Статус аукціону", value: StatusList[props.data.status], hint: "" },
        { name: "Статус аукціону", value: status, hint: "" },
        {
            name: "Номер виконавчого провадження",
            value: props.data.statementID != undefined ? props.data.statementID : "",
            hint: "",
        },
        {
            name: "Причина, за якою аукціон не відбувся",
            value: props.data.unsuccessfulReason ? unsuccessfulReasonsList[props.data.unsuccessfulReason].uk_UA : "",
            hint: "",
        },
        {
            name: "Тип власності об’єкта малої приватизації",
            value: ownershipTypeList[props.data.ownershipType] ? ownershipTypeList[props.data.ownershipType].uk_UA : "",
            hint: "",
        },
        { name: "Тип", value: CarryTypeList[props.data.carryType], hint: "" },
        {
            name: "Період розрахунку стартової вартості",
            value:
                props.data.valuePeriod && valuePeriodList[props.data.valuePeriod] != undefined
                    ? valuePeriodList[props.data.valuePeriod].uk_UA
                    : "",
            hint: "",
        },
        {
            name: props.data.sellingMethod.indexOf("subsoil") != -1 ? "Строк, на який надається дозвіл" : "Строк оренди",
            value: props.data.leaseDuration ? parseISO8601Duration(props.data.leaseDuration) : "",
            hint: "",
        },
        {
            name: "Мінімальна кількість заяв",
            value: props.data.minNumberOfQualifiedBids,
            hint: "",
        },
        { name: "Лот виставляється", value: props.data.tenderAttempts, hint: "" },
        { name: "Кількість учасників з переважним правом", value: props.data.numberOfCurrentTenants ? props.data.numberOfCurrentTenants : "", hint: "" },
        { name: "Підтип процедури", value: props.data.sellingMethodType ? props.data.sellingMethodType.uk_UA : "", hint: "" },
        {
            name: "Мінімальний розмір партії деревини",
            value: props.data.minQuantity ? props.data.minQuantity : "",
            hint: "",
        },
        {
            name: "Ідентифікатор попередньої процедури",
            value: (
                props.data.previousAuctionId != undefined && props.data.previousAuctionId != "" && <Link target="_blank" href={props.data.previousAuctionId}>
                    {props.data.previousAuctionId}
                </Link>
            ),
            hint: "",
        },
        {
            name: "Знижка",
            value: props.data.discount && props.data.discount.discount ? props.data.discount.discountPercent + "%" : "",
            hint: "",
        },
        {
            name: "Стартова вартість попереднього аукціону",
            value:
                props.data.discount && props.data.discount.discount && props.data.discount.previousAuctionValue
                    ? valueFormater(props.data.discount.previousAuctionValue)
                    : "",
            hint: "",
        },
        {
            name: "Порядок ознайомлення з майном, час і місце проведення огляду об’єкта",
            value: props.data.accessDetails ? props.data.accessDetails.uk_UA : "",
            hint: "",
        },
        {
            name: "Презентація об’єкта",
            value: props.data.presentationUrl ? (
                <Link href={props.data.presentationUrl} target="_blank" rel="noopener noreferrer">
                    {props.data.presentationUrl}
                </Link>
            ) : "",
            hint: "",
        },
        {
            name: "Англомовна презентація об'єкта",
            value: props.data.presentationUrlEN ? (
                <Link href={props.data.presentationUrlEN} target="_blank" rel="noopener noreferrer">
                    {props.data.presentationUrlEN}
                </Link>
            ) : "",
            hint: "",
        },
        {
            name: "Перелік та вимоги до оформлення документів",
            value: props.data.x_documentRequirements ? props.data.x_documentRequirements.uk_UA : "",
            hint: "",
        },
        {
            name: "Рішення ФГВФО про затвердження умов продажу",
            value: props.data.decision ? props.data.decision.decisionId + " від " + DateFormater(props.data.decision.decisionDate) : "",
            hint: "",
        },
        {
            name: "Умови участі фінансових установ",
            value: props.data.eligibilityCriteria ? eligibilityCriteriaList[props.data.eligibilityCriteria].uk_UA : "",
            hint: "",
        },
        {
            name: "Посилання на VDR",
            value: props.data.virtualDataRoom,
            value: props.data.virtualDataRoom ? (
                <Link target="_blank" href={props.data.virtualDataRoom}>
                    Переглянути
                </Link>
            ) : (
                ""
            ),
            hint: "",
        },
        {
            name: "Юридична інформація майданчиків",
            value: props.data.x_dgfPlatformLegalDetails ? (
                <Link target="_blank" href={props.data.x_dgfPlatformLegalDetails}>
                    Переглянути
                </Link>
            ) : (
                ""
            ),
            hint: "",
        },
        {
            name: "Посилання на публічний паспорт активу",
            value: props.data.dgfPublicAssetCertificate ? (
                <Link target="_blank" href={props.data.dgfPublicAssetCertificate}>
                    Переглянути
                </Link>
            ) : (
                ""
            ),
            hint: "",
        },
        {
            name: "Реквізити майданчиків",
            value: props.data.x_platformLegalDetails ? (
                <Link target="_blank" href={props.data.x_platformLegalDetails}>
                    Переглянути
                </Link>
            ) : (
                ""
            ),
            hint: "",
        },
        {
            name: "Додаткові відомості",
            value: props.data.x_additionalInformation ? props.data.x_additionalInformation.uk_UA : "",
            hint: "",
        },
        {
            name: "На фінальну суму нараховується ПДВ",
            value: props.data.valueAddedTaxCharged != undefined ? (props.data.valueAddedTaxCharged === true ? "Так" : "Ні") : "",
            hint: "",
        },
        {
            name: "Майно, що швидко псується",
            value: props.data.isPerishable != undefined ? (props.data.isPerishable === true ? "Так" : "Ні") : "",
            hint: "",
        },
        {
            name: "Стартова орендна плата розрахована з урахуванням балансової вартості",
            value: props.data.calcOnBookValue ? (props.data.calcOnBookValue === true ? "Так" : "Ні") : "",
            hint: "",
        },
        {
            name: "Строк оренди - 12 місяців після припинення чи скасування воєнного стану",
            value: props.data.martialLawDisclaimer != undefined ? (props.data.martialLawDisclaimer === true ? "Так" : "Ні") : "",
            hint: "",
        },
        {
            name: "Обтяження прав на земельну ділянку, обмеження у використанні земель",
            value: props.data.restrictions ? props.data.restrictions.uk_UA : "",
            hint: "",
        },
        {
            name: "Містобудівні умови земельної ділянки",
            value: props.data.conditions ? props.data.conditions.uk_UA : "",
            hint: "",
        },
        {
            name: "№ справи про банкрутство",
            value: props.data.bankruptcyCaseNumber ? props.data.bankruptcyCaseNumber.uk_UA : "",
            hint: "",
        },
        {
            name: "Найменування господарського суду",
            value: props.data.economicCourtName ? props.data.economicCourtName.uk_UA : "",
            hint: "",
        },
        {
            name: "Податкова накладна надається?",
            value: props.data.isTaxInvoiceProvided ? "Так" : "",
            hint: "",
        },
        {
            name: "Список пов'язаних сутностей",
            value:
                props.data.sellingMethod.indexOf("Privatization") != -1 ? <EntitiesFormater data={props.data.relatedEntities} /> : "",
            hint: "",
        },
        {
            name: "Дискваліфіковані учасники",
            value: props.data.disqualifiedBids ? props.data.disqualifiedBids.join(", ") : "",
            hint: "",
        },
        {
            name: "Наявність умов продажу",
            value:
                props.data.saleCondition != undefined ? { yes: "Так", no: "Ні", notSpecified: "Невідомо" }[props.data.saleCondition] : "",
            hint: "",
        },
        {
            name: "Веб-адреса для перегляду аукціону",
            value: props.data.auctionUrl ? (
                <Link target="_blank" href={props.data.auctionUrl}>
                    {props.data.auctionUrl}
                </Link>
            ) : (
                ""
            ),
            hint: "",
        },
        {
            name: "Ідентифікатор зміни періоду очікування",
            value:
                props.data.waitingPeriodUpdated != undefined ? (props.data.waitingPeriodUpdated === true ? "Змінено" : "Не змінено") : "",
            hint: "",
        },
        {
            name: "Майданчик",
            value: props.data.owner && props.config.PROUSERROLE == "admin" ? props.data.owner : "",
            hint: "",
        },
        {
            name: "Веб-адреса для перегляду протоколу попереднього аукціону",
            value:
                props.data.previousAuctionProtocolUrl != undefined ?
                    <Link target="_blank" href={props.data.previousAuctionProtocolUrl}>
                        {props.data.previousAuctionProtocolUrl}
                    </Link>
                    : "",

            hint: "",
        },
        {
            name: "Наявність арештів, що не можуть бути зняті виконавцем після продажу",
            value:
                props.data.nonRemovable != undefined ? (props.data.nonRemovable === true ? "Так" : "Ні") : "",
            hint: "",
        },
        {
            name: "Інформація про дати і періоди аукціонів",
            value: <AuctionTimelineInfo data={props.data} />,
            hint: "",
        },
    ];

    return (
        <div>
            <Typography
                noWrap={titleNoWrap}
                onClick={() => {
                    setTitleNoWrap(false);
                }}
                component="h1"
                variant="h5"
                className={classes.title}
            >
                {props.data.title.uk_UA}
            </Typography>
            <Box color="text.primary">
                <Grid direction="row" container>
                    {props.data.lotId ? (
                        <Grid item xs={11}>
                            {"Номер лоту "}
                            <Chip label={props.data.lotId} />
                        </Grid>
                    ) : (
                        ""
                    )}
                    <Grid item xs={1}>
                        {/*<BtnSquare
                            size="small"
                            type="submit"
                            variant="outlined"
                            color="secondary"
                        >
                            <StarBorderIcon />
                        </BtnSquare>*/}
                    </Grid>
                </Grid>
            </Box>
            <Box color="text.secondary" className={classes.description}>
                {props.data.description.uk_UA}
            </Box>
            <DefList data={params} />
        </div>
    );
}
