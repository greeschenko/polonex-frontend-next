import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import BtnSquare from "./BtnSquare.js";
import StarBorderIcon from "@material-ui/icons/StarBorder";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";
import Typography from "@material-ui/core/Typography";

import Grid from "@material-ui/core/Grid";

import PlaylistAddIcon from "@material-ui/icons/PlaylistAdd";
import RoomIcon from "@material-ui/icons/Room";

import Tooltip from "@material-ui/core/Tooltip";

import CircularProgress from "@material-ui/core/CircularProgress";

import Btn from "./Btn.js";
import TextField from "@material-ui/core/TextField";

import Timer from "./Timer.js";

import NumberFormat from "react-number-format";

import Popover from "@material-ui/core/Popover";
import Link from "@material-ui/core/Link";

import ProcedureStaticData from "../staticdata/procedures.json"

/*const StatusList = {
    active_rectification: "Редагування доступне",
    active_tendering: "Прийняття заяв на участь",
    active_auction: "Аукціон",
    //active_qualification: "Очікується опублікування протоколу та завершення аукціону",
    active_qualification: "Очікується опублікування протоколу",
    active_awarded: "Очікується підписання протоколу про продаж майна ЗК",
    pending_payment: "Очікується оплата",
    pending_admission: "Аукціон завершено. Очікується виконання умов договору",
    unsuccessful: "Аукціон не відбувся",
    complete: "Аукціон завершено. Договір підписано",
    cancelled: "Аукціон відмінено",
    "active.rectification": "Період редагування",
    "active.tendering": "Прийняття заяв на участь",
    "active.auction": "Аукціон",
    "active.qualification": "Очікується опублікування протоколу та завершення аукціону",
    "active.awarded": "Очікується підписання договору",
    "pending.payment": "Очікується оплата",
};*/

const StatusList = {
    "active_tendering": {
        "uk_UA": "Прийняття заяв на участь",
        "en_US": "Bid acceptance"
    },
    "active_auction": {
        "uk_UA": "Аукціон",
        "en_US": "Auction"
    },
    "active_qualification": {
        "uk_UA": "Очікується опублікування протоколу",
        "en_US": "Protocol publishing"
    },
    "active_awarded": {
        "uk_UA": "Очікується підписання договору",
        "en_US": "Agreement signing"
    },
    "unsuccessful": {
        "uk_UA": "Аукціон не відбувся",
        "en_US": "Auction unsuccessful"
    },
    "cancelled": {
        "uk_UA": "Аукціон відмінено",
        "en_US": "Auction cancelled"
    },
    "complete": {
        "uk_UA": "Аукціон завершено",
        "en_US": "Auction complete"
    },
    "pending_payment": {
        "uk_UA": "Очікується оплата",
        "en_US": "Payment expecting"
    },
};


const StatusListWA = {
    active_awarded: "Очікується підписання протоколу про продаж майна ЗК",
    cancelled: "Процедуру відмінено",
    complete: "Процедуру завершено. Протокол підписано",
};

const StatusListSimpleSellWA = {
    active_tendering: "Прийняття заяв на участь",
    active_auction: "Аукціон",
    active_qualification: "Очікується опублікування протоколу",
    active_awarded: "Очікується підписання договору",
    unsuccessful: "Аукціон не відбувся",
    cancelled: "Аукціон відмінено",
    complete: "Аукціон завершено",
};

const StatusListSimpleSP = {
    active_tendering: "Прийняття заяв на участь",
    active_auction: "Аукціон",
    active_qualification: "Очікується опублікування протоколу",
    pending_payment: "Очікується оплата",
    active_awarded: "Очікується підписання договору",
    unsuccessful: "Аукціон не відбувся",
    cancelled: "Аукціон відмінено",
    complete: "Аукціон завершено. Договір підписано",
};

const StatusListSimpleNL = {
    active_tendering: "Прийняття заяв на участь",
    active_auction: "Аукціон",
    pending_payment: "Очікується оплата",
    active_awarded: "Очікується підписання договору",
    unsuccessful: "Аукціон не відбувся",
    cancelled: "Аукціон скасовано",
    complete: "Аукціон завершено. Договір підписано",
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

    "basicSell-english": "Продаж майна (англійський)",
    "basicSell-english-fast": "Продаж майна (англійський)",
    "basicSell-english-fast-manual": "Продаж майна (англійський)",
    "basicSell-english-fast-auction-manual-qualification": "Продаж майна (англійський)",
    "basicSell-english-initial-auction": "Продаж майна (англійський)",
    "basicSell-english-initial-auction-manual": "Продаж майна (англійський)",
    "basicSell-english-initial-qualification": "Продаж майна (англійський)",
    "basicSell-english-initial-qualification-prod": "Продаж майна (англійський)",

    "basicSell-dutch": "Продаж майна (голландський)",
    "basicSell-dutch-fast": "Продаж майна (голландський)",
    "basicSell-dutch-fast-manual": "Продаж майна (голландський)",
    "basicSell-dutch-fast-auction-manual-qualification": "Продаж майна (голландський)",
    "basicSell-dutch-initial-auction": "Продаж майна (голландський)",
    "basicSell-dutch-initial-auction-manual": "Продаж майна (голландський)",
    "basicSell-dutch-initial-qualification": "Продаж майна (голландський)",
    "basicSell-dutch-initial-qualification-prod": "Продаж майна (голландський)",

    "basicSell-withoutAuction": "Продаж майна (викуп)",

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

    "bankRuptcy-withoutAuction": "Банкрутство (без аукціона)",

    "simpleSell-withoutAuction": "Спрощена процедура без аукціону",

    "landArrested-english": "Арештована земля (англійський)",
    "landArrested-english-ultra-fast": "Арештована земля (англійський)",
    "landArrested-english-fast": "Арештована земля (англійський)",
    "landArrested-english-fast-manual": "Арештована земля (англійський)",
    "landArrested-english-fast-auction-manual-qualification": "Арештована земля (англійський)",
    "landArrested-english-fast-auction-prod": "Арештована земля (англійський)",
    "landArrested-english-initial-auction": "Арештована земля (англійський)",
    "landArrested-english-initial-auction-manual": "Арештована земля (англійський)",
    "landArrested-english-initial-qualification": "Арештована земля (англійський)",
    "landArrested-english-initial-qualification-prod": "Арештована земля (англійський)",
    "landArrested-withoutAuction": "Арештована земля. Викуп",
    "landArrested-priorityEnglish": "Арештована земля з переважним правом",
    "landArrested-priorityEnglish-ultra-fast": "Арештована земля з переважним правом",
    "landArrested-priorityEnglish-fast": "Арештована земля з переважним правом",
    "landArrested-priorityEnglish-fast-manual": "Арештована земля з переважним правом",
    "landArrested-priorityEnglish-fast-auction-manual-qualification": "Арештована земля з переважним правом",
    "landArrested-priorityEnglish-fast-auction-prod": "Арештована земля з переважним правом",
    "landArrested-priorityEnglish-initial-auction": "Арештована земля з переважним правом",
    "landArrested-priorityEnglish-initial-auction-manual": "Арештована земля з переважним правом",
    "landArrested-priorityEnglish-initial-qualification": "Арештована земля з переважним правом",
    "landArrested-priorityEnglish-initial-qualification-prod": "Арештована земля з переважним правом",

    "smallPrivatization-english": "Мала приватизація (англійський)",
    "smallPrivatization-english-fast": "Мала приватизація (англійський)",
    "smallPrivatization-english-ultra-fast": "Мала приватизація (англійський)",
    "smallPrivatization-english-fast-manual": "Мала приватизація (англійський)",
    "smallPrivatization-english-fast-auction-manual-qualification": "Мала приватизація (англійський)",
    "smallPrivatization-english-fast-auction-prod": "Мала приватизація (англійський)",
    "smallPrivatization-english-initial-auction": "Мала приватизація (англійський)",
    "smallPrivatization-english-initial-auction-manual": "Мала приватизація (англійський)",
    "smallPrivatization-english-initial-qualification": "Мала приватизація (англійський)",
    "smallPrivatization-english-initial-qualification-prod": "Мала приватизація (англійський)",

    "smallPrivatization-dutch": "Мала приватизація (голландський)",
    "smallPrivatization-dutch-fast": "Мала приватизація (голландський)",
    "smallPrivatization-dutch-ultra-fast": "Мала приватизація (голландський)",
    "smallPrivatization-dutch-fast-manual": "Мала приватизація (голландський)",
    "smallPrivatization-dutch-fast-auction-manual-qualification": "Мала приватизація (голландський)",
    "smallPrivatization-dutch-fast-auction-prod": "Мала приватизація (голландський)",
    "smallPrivatization-dutch-initial-auction": "Мала приватизація (голландський)",
    "smallPrivatization-dutch-initial-auction-manual": "Мала приватизація (голландський)",
    "smallPrivatization-dutch-initial-qualification": "Мала приватизація (голландський)",
    "smallPrivatization-dutch-initial-qualification-prod": "Мала приватизація (голландський)",

    "largePrivatization-english": "Велика приватизація (англійський)",
    "largePrivatization-english-fast": "Велика приватизація (англійський)",
    "largePrivatization-english-ultra-fast": "Велика приватизація (англійський)",
    "largePrivatization-english-fast-manual": "Велика приватизація (англійський)",
    "largePrivatization-english-fast-auction-manual-qualification": "Велика приватизація (англійський)",
    "largePrivatization-english-fast-auction-prod": "Велика приватизація (англійський)",
    "largePrivatization-english-initial-auction": "Велика приватизація (англійський)",
    "largePrivatization-english-initial-auction-manual": "Велика приватизація (англійський)",
    "largePrivatization-english-initial-qualification": "Велика приватизація (англійський)",
    "largePrivatization-english-initial-qualification-prod": "Велика приватизація (англійський)",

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

    "sanctionedAssets-dutch": "Продаж санкційного майна (голландський)",
    "sanctionedAssets-dutch-fast": "Продаж санкційного майна (голландський)",
    "sanctionedAssets-dutch-ultra-fast": "Продаж санкційного майна (голландський)",
    "sanctionedAssets-dutch-fast-manual": "Продаж санкційного майна (голландський)",
    "sanctionedAssets-dutch-fast-auction-manual-qualification": "Продаж санкційного майна (голландський)",
    "sanctionedAssets-dutch-fast-auction-prod": "Продаж санкційного майна (голландський)",
    "sanctionedAssets-dutch-initial-qualification": "Продаж санкційного майна (голландський)",
    "sanctionedAssets-dutch-initial-qualification-prod": "Продаж санкційного майна (голландський)",
    "sanctionedAssets-dutch-initial-auction": "Продаж санкційного майна (голландський)",
    "sanctionedAssets-dutch-initial-auction-manual": "Продаж санкційного майна (голландський)",

    dgfOtherAssets: "Продаж майна",
    "appraisal.insider": "Продаж майна (голландський)",
    propertyLease: "Оренда регламент",
    "sellout.english": "Мала приватизація",
    "sellout.insider": "Мала приватизація (голландський)",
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

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <span>{res}</span>;
}

const stadiaList = {
    pending: "Очікування",
    cancel: "Відмінено",
    done: "Завершено",
    sequential_round: "Проведення",
    pre_round_pause: "Пауза перед раундом",
    open_pause: "Пауза",
};

const useStyles = makeStyles((theme) => ({
    root: {
        backgroundColor: "#f8f9fc",
        //padding: "2em 1em 2em 0",
        marginBottom: "1em",
        borderRadius: "1em",
        overflow: "hidden",
    },
    img: {
        width: "100%",
        height: "100%",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        borderRadius: "1em 0 0 1em",
        [theme.breakpoints.down("xs")]: {
            minHeight: "200px",
            borderRadius: "1em 1em 0 0",
        },
    },
    title: {
        color: "#53555D",
    },
    org: {
        color: "#53555D",
    },
    item_type: {
        color: "#53555D",
    },
    item_id: {
        color: "#53555D",
    },
    status_content: {
        color: "#53555D",
    },
    item: {
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
        borderRadius: "1em",
        [theme.breakpoints.between("xs", "sm")]: {
            flexDirection: "column",
        },
    },
    item_name: {
        minWidth: "40vw",
        maxWidth: "40vw",
        [theme.breakpoints.between("xs", "sm")]: {
            minWidth: "100%",
            maxWidth: "100%",
        },
    },
    item_status: {
        minWidth: "15vw",
        maxWidth: "15vw",
        [theme.breakpoints.between("xs", "sm")]: {
            minWidth: "100%",
            maxWidth: "100%",
        },
    },
    item_descr: {
        fontSize: "0.9em",
        color: "#5f6368",
    },
    status_date: {
        fontSize: "0.9em",
        color: "#5f6368",
        //marginTop: "1em",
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
    btndivider: {
        padding: "0.2em",
        [theme.breakpoints.between("xs", "sm")]: {
            display: "inline",
        },
    },
    orgitem: {
        padding: "0.5em 2em",
        minWidth: "300px",
    },
}));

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
        uk_UA: "Delivered Duty Paid",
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

export default function AuctionMini(props) {
    const classes = useStyles();
    const [titleNoWrap, setTitleNoWrap] = React.useState(true);
    const [pulldata, setPullData] = React.useState([]);

    const [newbid, setNewbid] = React.useState("");
    const [newbidstatus, setNewbidstatus] = React.useState("");

    const [timecounter, setTimecounter] = React.useState(0);
    const [timecounter2, setTimecounter2] = React.useState(0);

    const [anchorEl, setMsgAnchorEl] = React.useState(null);

    const getStatus = (status) => {
        var list = [];
        var res = "";

        if (status == undefined || status == "") {
            return "";
        }

        /*if (props.data[props.index].type.indexOf("bankRuptcy-withoutAuction") != -1) {
            res = StatusListWA;
        } else if (props.data[props.index].type.indexOf("simpleSell-withoutAuction") != -1) {
            res = StatusListSimpleSellWA;
        } else if (props.data[props.index].type.indexOf("smallPrivatization") != -1) {
            res = StatusListSimpleSP;
        } else if (props.data[props.index].type.indexOf("nonperformingLoans") != -1) {
            res = StatusListSimpleNL;
        } else {
            res = StatusList;
        }*/
        var t = props.data[props.index].type
        t = t.replace("-fast", "");
        t = t.replace("-manual", "");
        t = t.replace("-auction", "");
        t = t.replace("-qualification", "");
        t = t.replace("-initial", "");
        t = t.replace("-prod", "");
        t = t.replace("-ultra", "");
        list = ProcedureStaticData[t];

        if (list != undefined) {
            res = list.status.procedure[status].uk_UA
        } else {
            res = StatusList[status]?.uk_UA || status
        }

        return res;
    };

    const handleClickOrg = (event) => {
        event.preventDefault();
        setMsgAnchorEl(event.currentTarget);
    };

    const handleCloseOrg = () => {
        setMsgAnchorEl(null);
    };

    const handleToggleFav = () => {
        var url = "";
        url = "/api/cdb3/fav/toggle/" + props.data[props.index].id;

        var method = "POST";

        fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        var id = props.data[props.index].id;
                        var isCurrentlyFav = props.data[props.index].isFav;
                        if (props.setFavIds && props.setData) {
                            if (isCurrentlyFav) {
                                props.setFavIds(props.favIds.filter(function(fId) { return fId !== id; }));
                            } else {
                                props.setFavIds(props.favIds.concat([id]));
                            }
                            var newData = props.data.map(function(item, i) {
                                if (i == props.index) {
                                    return Object.assign({}, item, { isFav: !isCurrentlyFav });
                                }
                                return item;
                            });
                            props.setData(newData);
                        } else {
                            props.setDataChange(props.datachange + 1);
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
    };

    const handleSendBid = () => {
        var url = "";
        url = "/api/cdb3/procedures/" + props.data[props.index].id + "/sendnewbid";

        var method = "POST";

        fetch(url, {
            method: method,
            body: JSON.stringify({
                bid: Number(newbid),
            }),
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
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    var msg = JSON.parse(one.msg);
                                    alert("Помилка при відправці даних до ЦБД: " + msg.message.uk_UA);
                                } else {
                                    console.log(one);
                                }
                            }
                        } else {
                            console.log(res);
                            setNewbidstatus("Пропозицію надіслано");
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
    };

    const handleSendBidCancel = () => {
        var url = "";
        url = "/api/cdb3/procedures/" + props.data[props.index].id + "/sendnewbidcancel";

        var method = "POST";

        fetch(url, {
            method: method,
            body: JSON.stringify({
                bid: Number(newbid),
            }),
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
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    console.log(one);
                                }
                            }
                        } else {
                            console.log(res);
                            setNewbid("");
                            setNewbidstatus("Пропозицію відмінено");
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
    };

    const bidpullTogle = (auctionid) => {
        var url = "";
        if (props.bidpulldata && props.bidpulldata.find((element) => element == auctionid)) {
            url = "/api/cdb3/procedures/bidpull/delete";
        } else {
            url = "/api/cdb3/procedures/bidpull";
        }

        var method = "POST";

        fetch(url, {
            method: method,
            body: JSON.stringify({
                auctionid: auctionid,
            }),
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
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    console.log(one);
                                }
                            }
                        } else {
                            console.log(res);
                            props.setBidpulldataChange(props.bidpulldatachange + 1);
                            props.setDataChange(props.datachange + 1);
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
    };

    React.useEffect(() => {
        if (props.myPullAuctionOn && props.data[props.index].status == "active_auction") {
            var method = "POST";
            var url = "/api/cdb3/procedures/" + props.data[props.index].id + "/room/" + props.data[props.index].auctionId;

            fetch(url, {
                method: method,
                //body: {},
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
                                for (var one of res.errors) {
                                    if (one.item == "json") {
                                        alert(one.msg);
                                    } else if (one.item == "api") {
                                        alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                    }
                                }
                            } else {
                                console.log(res.data.room_id);
                                let socket = new WebSocket(
                                    "wss://auction-sandbox.prozorro.sale/api/auctions/rooms/" + res.data.room_id + "/feed"
                                );

                                socket.onopen = function(e) {
                                    console.log("[open] Соединение установлено");
                                    console.log("Отправляем данные на сервер");
                                    socket.send("Hi, it`s polonex");
                                };

                                socket.onmessage = function(event) {
                                    console.log(`[message] Данные получены с сервера:`);
                                    console.log(JSON.parse(event.data));
                                    setPullData([...pulldata, JSON.parse(event.data)]);
                                };

                                socket.onclose = function(event) {
                                    if (event.wasClean) {
                                        console.log(`[close] Соединение закрыто чисто, код=${event.code} причина=${event.reason}`);
                                    } else {
                                        // например, сервер убил процесс или сеть недоступна
                                        // обычно в этом случае event.code 1006
                                        console.log("[close] Соединение прервано");
                                    }
                                };

                                socket.onerror = function(error) {
                                    console.log(`[error] ${error.message}`);
                                };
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
    }, [props.myPullAuctionOn]);

    function toTimestamp(strDate) {
        var datum = Date.parse(strDate);
        return datum / 1000;
    }

    React.useEffect(() => {
        console.log("PULL DATA IS");
        console.log(pulldata);
        if (pulldata[0] && pulldata[0].current_state == "sequential_round" && timecounter == 0) {
            setTimecounter(Number(pulldata[0].public_meta.bid_round_duration));
            setTimeout(function() {
                setTimecounter(0);
            }, 1000 * Number(pulldata[0].public_meta.bid_round_duration));
        }

        if (pulldata[0] && timecounter2 == 0) {
            var server_time = toTimestamp(pulldata[0].server_time);
            var timer = toTimestamp(pulldata[0].timer);
            var delta = Number(timer - server_time);

            setTimecounter2(delta);
            setTimeout(function() {
                setTimecounter2(0);
            }, 1000 * Number(delta));
        }
    }, [pulldata]);

    const handleImg = (img) => {

        if (img != "") {
            return img.replace("documents", "thumbnails") + "&h=300&w=300&fit=fill";
        }

        //var res = "https://placehold.jp/30/666fef/ffffff/300x150.png?text=Polonex";
        var res = "https://prozorro.sale/static/search/images/offers/default.svg";

        if (props?.data?.[props.index]?.type?.indexOf("railwayCargo") != -1) {
            res = 'https://polonex.com.ua/img/uzlogo.png';
        }

        return res;
    };

    return (
        <div key={props.index} className={classes.root}>
            <Grid container alignItems="stretch" spacing={0}>
                <Grid item sm={2} xs={12} style={{ display: "flex" }}>
                    <div
                        className={classes.img}
                        style={{
                            backgroundImage: "url('" + handleImg(props?.data?.[props.index]?.img || '') + "')",
                        }}
                    ></div>
                </Grid>
                <Grid item sm={10} xs={12} style={{ padding: "1em 2em" }}>
                    <Grid container spacing={2}>
                <Grid item sm={6} xs={12} style={{ paddingRight: "1em" }}>
                    <div className={classes.item_id} style={{ marginBottom: "0.25em" }}>{props.data[props.index].auctionId}</div>
                    <div className={classes.item_content}>
                        <Typography
                            noWrap={titleNoWrap}
                            onClick={() => {
                                setTitleNoWrap(!titleNoWrap);
                            }}
                            className={classes.title}
                        >
                            {props.data[props.index].title}
                        </Typography>
                    </div>
                    <br />
                    <div className={classes.item_descr}>
                        {props.data[props.index].type.indexOf("armaProperty") != -1 ? "Замовник" : "Організатор"}
                    </div>
                    <div className={classes.org}>
                        <Link href="#" color="inherit" onClick={handleClickOrg}>
                            {props.data[props.index].orgname}
                        </Link>
                        <Popover
                            open={Boolean(anchorEl)}
                            anchorEl={anchorEl}
                            onClose={handleCloseOrg}
                            anchorOrigin={{
                                vertical: "top",
                                horizontal: "right",
                            }}
                            transformOrigin={{
                                vertical: "top",
                                horizontal: "right",
                            }}
                        >
                            <br />
                            <div className={classes.orgitem}>
                                <b>Контактна особа:</b>
                                <p>{props.data[props.index].orginfo.contactPoint.name.uk_UA}</p>
                            </div>
                            <div className={classes.orgitem}>
                                <b>Email:</b>
                                <p>{props.data[props.index].orginfo.contactPoint.email}</p>
                            </div>
                            <div className={classes.orgitem}>
                                <b>Телефон:</b>
                                <p>{props.data[props.index].orginfo.contactPoint.telephone}</p>
                            </div>
                            <div className={classes.orgitem}>
                                <b>ЄДРПОУ:</b>
                                <p>{props.data[props.index].orginfo.identifier.id}</p>
                            </div>
                            <div className={classes.orgitem}>
                                <Btn
                                    variant={"outlined"}
                                    color="primary"
                                    fullWidth
                                    className={classes.btn}
                                    size="xs"
                                    onClick={() => {
                                        setMsgAnchorEl(null);
                                        props.updateSearchData({ owner: props.data[props.index].orginfo.identifier.id });
                                        props.setDataChange(props.datachange + 1);
                                    }}
                                >
                                    Всі аукціони організатор
                                </Btn>
                            </div>
                            <br />
                        </Popover>
                    </div>
                    {props.data[props.index].items?.[0]?.address?.region?.uk_UA || props.data[props.index].items?.[0]?.address?.locality?.uk_UA ? (
                        <div style={{ display: "flex", alignItems: "center", gap: "0.25em", color: "#5f6368", fontSize: "0.9em", marginTop: "0.4em" }}>
                            <RoomIcon style={{ fontSize: "1em" }} />
                            <span>
                                {[props.data[props.index].items?.[0]?.address?.region?.uk_UA, props.data[props.index].items?.[0]?.address?.locality?.uk_UA].filter(Boolean).join(", ")}
                            </span>
                        </div>
                    ) : ""}
                </Grid>
                <Grid item sm={3} xs={12}>
                    <div className={classes.item_descr}>Стартова ціна</div>
                    <div className={classes.item_content}>
                        <div className={classes.price_wrap}>
                            <div className={classes.price_primary}>
                                <NumberFormat
                                    value={props.data[props.index].price_primary}
                                    displayType={"text"}
                                    thousandSeparator={" "}
                                />
                            </div>
                            <div className={classes.price_cur}>грн.</div>
                        </div>
                        <div
                            className={classes.price_wrap}
                            style={{
                                display: props.data[props.index].price_discount != "" ? "block" : "none",
                            }}
                        >
                            <div className={classes.price_discount}>{props.data[props.index].price_discount}</div>
                            <div className={classes.price_secondary}>{props.data[props.index].price_secondary}</div>
                            <div className={classes.price_cur}>грн.</div>
                        </div>
                        <div
                            className={classes.price_wrap}
                            style={{
                                display: props.data[props.index].price_old != "" ? "block" : "none",
                            }}
                        >
                            <div className={classes.price_old}>{props.data[props.index].price_old}</div>
                            <div className={classes.price_cur}>грн.</div>
                        </div>
                    </div>
                    <br />
                    <div className={classes.item_descr}>Тип аукціону</div>
                    <div className={classes.item_type}>{TypeList[props.data[props.index].type]}</div>
                </Grid>
                <Grid item sm={2} xs={12}>
                    <Grid item>
                        <div className={classes.item_descr}>Статус</div>
                        <div className={classes.status_content}>
                            {getStatus(props.data[props.index].status)}
                        </div>
                        <br />
                        <div className={classes.status_date}>
                            {props.data[props.index].auctionDate ? (
                                <>Початок аукціону: {new Date(props.data[props.index].auctionDate).toLocaleString("uk-UA", { day: "numeric", month: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })}</>
                            ) : ""}
                        </div>
                    </Grid>
                </Grid>
                <Grid item sm={1} xs={12}>
                    <Grid item style={{ display: "flex", flexDirection: "column", gap: "0.5em", alignItems: "flex-end" }}>
                        <BtnSquare
                            size="small"
                            type="submit"
                            variant={props.data[props.index].isFav ? "contained" : "outlined"}
                            color="secondary"
                            className={classes.btn}
                            onClick={handleToggleFav}
                            disabled={props.config.PROUSERROLE == "guest"}
                            aria-label={props.data[props.index].isFav ? "Прибрати з обраного" : "Додати в обране"}
                            aria-pressed={!!props.data[props.index].isFav}
                        >
                            <StarBorderIcon />
                        </BtnSquare>
                        <BtnSquare
                            size="small"
                            type="submit"
                            variant="outlined"
                            color="primary"
                            className={classes.btn}
                            onClick={() => {
                                if (props.data[props.index].auctionId.indexOf("UA-PS") != -1) {
                                    window.open("/prozorrosale2/auctions/find/" + props.data[props.index].auctionId);
                                } else {
                                    window.open("/site/cdb3/" + props.data[props.index].id);
                                }
                            }}
                            aria-label="Відкрити аукціон"
                        >
                            <ArrowForwardIcon />
                        </BtnSquare>
                        {props.data[props.index].type.indexOf("timber") != -1 &&
                            props.config.PROUSERROLE == "memb" &&
                            props.data[props.index].status == "active_tendering" ? (
                            <Tooltip
                                title={
                                    props.bidpulldata && props.bidpulldata.find((element) => element == props.data[props.index].id)
                                        ? "Видалити з пулу заявок"
                                        : "Додати в заявки"
                                }
                                placement="left"
                            >
                                <BtnSquare
                                    size="small"
                                    type="submit"
                                    variant={
                                        props.bidpulldata && props.bidpulldata.find((element) => element == props.data[props.index].id)
                                            ? "contained"
                                            : "outlined"
                                    }
                                    color="primary"
                                    className={classes.btn}
                                    onClick={bidpullTogle.bind(this, props.data[props.index].id)}
                                    aria-label={
                                        props.bidpulldata && props.bidpulldata.find((element) => element == props.data[props.index].id)
                                            ? "Прибрати із заявок"
                                            : "Додати в заявки"
                                    }
                                >
                                    <PlaylistAddIcon />
                                </BtnSquare>
                            </Tooltip>
                        ) : (
                            ""
                        )}
                    </Grid>
                </Grid>
            </Grid>
                </Grid>
            </Grid>
            <div>
                {props.data[props.index].type.indexOf("timber") != -1 ? (
                    <div style={{ color: "#5f6368" }}>
                        <Grid container direction="row" spacing={2}>
                            {Object.keys(props.data[props.index].items[0].additionalClassifications).map((j) => {
                                return (
                                    <Grid item>
                                        {TimberAddParamList[props.data[props.index].items[0].additionalClassifications[j].scheme]
                                            ? TimberAddParamList[props.data[props.index].items[0].additionalClassifications[j].scheme] +
                                            ": " +
                                            TimberPropsFormater(
                                                props.data[props.index].items[0].additionalClassifications[j].id,
                                                props.data[props.index].items[0].additionalClassifications[j].scheme
                                            )
                                            : " "}
                                    </Grid>
                                );
                            })}
                            <Grid item>Кількість: {props.data[props.index].items[0].quantity}</Grid>
                        </Grid>
                        {props.myPullAuctionOn ? (
                            <div style={{ padding: "1em" }}>
                                {pulldata && pulldata.length == 0 ? (
                                    <div>
                                        <CircularProgress color="inherit" size={14} />
                                        {" Завантаження даних аукціону..."}
                                    </div>
                                ) : (
                                    <div>
                                        <Typography variant="h5" component="h5" style={{ marginBottom: "0.5em" }}>
                                            Аукціон
                                        </Typography>
                                        {Object.keys(pulldata).map((p) => {
                                            return (
                                                <div>
                                                    <Grid container spacing={2} style={{ marginBottom: "1em" }}>
                                                        <Grid item>{"Стадія: " + stadiaList[pulldata[p].current_state]}</Grid>
                                                        {pulldata[p].public_meta.round_counter != undefined ? (
                                                            <Grid item>{"Раунд: " + pulldata[p].public_meta.round_counter}</Grid>
                                                        ) : (
                                                            ""
                                                        )}
                                                        {pulldata[p].public_meta.round_end_time != undefined ? (
                                                            <Grid item>
                                                                {"Час закінчення: "}{" "}
                                                                <DateFormater period={pulldata[p].public_meta.round_end_time} />
                                                            </Grid>
                                                        ) : (
                                                            ""
                                                        )}
                                                        {pulldata[p].initialBids != undefined ? (
                                                            <Grid item>
                                                                {"Кількість учасників: " + Object.keys(pulldata[p].initialBids).length}
                                                            </Grid>
                                                        ) : (
                                                            ""
                                                        )}
                                                        {pulldata[p].current_state != "done" ? (
                                                            <Grid item>
                                                                {"Час наступного ходу: "}
                                                                <DateFormater period={pulldata[p].timer} />
                                                            </Grid>
                                                        ) : (
                                                            ""
                                                        )}
                                                        <Grid item>{timecounter2 != 0 ? <Timer time={timecounter2} /> : ""}</Grid>
                                                    </Grid>
                                                    {pulldata[p].bidsHistory && pulldata[p].bidsHistory.length > 0 ? (
                                                        <div>
                                                            <Typography variant="h5" component="h5" style={{ marginBottom: "0.5em" }}>
                                                                Історія пропозицій
                                                            </Typography>
                                                            {Object.keys(pulldata[p].bidsHistory).map((b) => {
                                                                return (
                                                                    <div
                                                                        style={{
                                                                            borderBottom: "1px solid lightgrey",
                                                                            marginBottom: "1em",
                                                                        }}
                                                                    >
                                                                        {Object.keys(pulldata[p].bidsHistory[b]).map((i) => {
                                                                            return (
                                                                                <Grid container spacing={2}>
                                                                                    <Grid md={2} item>
                                                                                        {i == 0 ? "Раунд №" + (Number(b) + 1) : ""}
                                                                                    </Grid>
                                                                                    <Grid md={4} item>
                                                                                        {props.userbidsdata[props.data[props.index].id] ==
                                                                                            pulldata[p].bidsHistory[b][i].id
                                                                                            ? "Ви"
                                                                                            : pulldata[p].bidsInfo &&
                                                                                                pulldata[p].bidsInfo[
                                                                                                pulldata[p].bidsHistory[b][i].id
                                                                                                ]
                                                                                                ? pulldata[p].bidsInfo[
                                                                                                    pulldata[p].bidsHistory[b][i].id
                                                                                                ].bidders[0].identifier.legalName.uk_UA
                                                                                                : "Учасник " + (Number(i) + 1)}
                                                                                    </Grid>
                                                                                    <Grid md={3} item>
                                                                                        {pulldata[p].bidsHistory[b][i].amount + " Грн."}
                                                                                    </Grid>
                                                                                    <Grid item>
                                                                                        <DateFormater
                                                                                            period={
                                                                                                pulldata[p].bidsHistory[b][i].datePublished
                                                                                            }
                                                                                        />
                                                                                    </Grid>
                                                                                </Grid>
                                                                            );
                                                                        })}
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                    {pulldata[p].bids ? (
                                                        <div>
                                                            <Typography variant="h5" component="h5" style={{ marginBottom: "0.5em" }}>
                                                                Пропозиції
                                                            </Typography>
                                                            {Object.keys(pulldata[p].bids).map((b) => {
                                                                console.log("BIDS ITERATION");
                                                                console.log([b, pulldata[p].bids[b].id]);
                                                                return (
                                                                    <Grid container spacing={2}>
                                                                        <Grid md={4} item>
                                                                            {props.userbidsdata[props.data[props.index].id] == b
                                                                                ? "Ви"
                                                                                : pulldata[p].bidsInfo && pulldata[p].bidsInfo[b]
                                                                                    ? pulldata[p].bidsInfo[b].bidders[0].identifier.legalName
                                                                                        .uk_UA
                                                                                    : ""}
                                                                        </Grid>
                                                                        <Grid md={3} item>
                                                                            {pulldata[p].bids[b].amount + " Грн."}
                                                                        </Grid>
                                                                        <Grid item>
                                                                            <DateFormater period={pulldata[p].bids[b].datePublished} />
                                                                        </Grid>
                                                                    </Grid>
                                                                );
                                                            })}
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                    {!pulldata[p].bids && pulldata[p].initialBids ? (
                                                        <div>
                                                            <Typography variant="h5" component="h5" style={{ marginBottom: "0.5em" }}>
                                                                Пропозиції
                                                            </Typography>
                                                            {Object.keys(pulldata[p].initialBids).map((b) => {
                                                                console.log("BIDS ITERATION");
                                                                console.log([b, pulldata[p].initialBids[b].id]);
                                                                return (
                                                                    <Grid container spacing={2}>
                                                                        <Grid md={4} item>
                                                                            {props.userbidsdata[props.data[props.index].id] == b
                                                                                ? "Ви"
                                                                                : pulldata[p].bidsInfo && pulldata[p].bidsInfo[b]
                                                                                    ? pulldata[p].bidsInfo[b].bidders[0].identifier.legalName
                                                                                        .uk_UA
                                                                                    : ""}
                                                                        </Grid>
                                                                        <Grid md={3} item>
                                                                            {pulldata[p].initialBids[b].amount + " Грн."}
                                                                        </Grid>
                                                                        <Grid item>
                                                                            <DateFormater
                                                                                period={pulldata[p].initialBids[b].datePublished}
                                                                            />
                                                                        </Grid>
                                                                    </Grid>
                                                                );
                                                            })}
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                </div>
                                            );
                                        })}
                                        {pulldata[0].current_state == "sequential_round" && timecounter != 0 ? (
                                            <div style={{ padding: "1em" }}>
                                                <Grid container spacing={2}>
                                                    <Grid item>
                                                        {props.userbidsdata[props.data[props.index].id] ==
                                                            pulldata[0].public_meta.current_bid_id
                                                            ? "Ваш хід"
                                                            : pulldata[0].bidsInfo &&
                                                                pulldata[0].bidsInfo[pulldata[0].public_meta.current_bid_id]
                                                                ? "Хід " +
                                                                pulldata[0].bidsInfo[pulldata[0].public_meta.current_bid_id].bidders[0]
                                                                    .identifier.legalName.uk_UA
                                                                : ""}
                                                    </Grid>
                                                    <Grid item>
                                                        <Timer time={timecounter} />
                                                    </Grid>
                                                </Grid>
                                            </div>
                                        ) : (
                                            ""
                                        )}
                                        {props.userbidsdata &&
                                            props.userbidsdata[props.data[props.index].id] &&
                                            pulldata[pulldata.length - 1] &&
                                            props.userbidsdata[props.data[props.index].id] ==
                                            pulldata[pulldata.length - 1].public_meta.current_bid_id ? (
                                            <div>
                                                <Grid container spacing={2}>
                                                    <Grid item>
                                                        <TextField
                                                            onChange={(e) => {
                                                                setNewbid(e.target.value);
                                                                setNewbidstatus("");
                                                            }}
                                                            margin="normal"
                                                            id="newauctionbid"
                                                            label="Нова пропозиція"
                                                            name="newauctionbid"
                                                            value={newbid}
                                                        />
                                                    </Grid>
                                                    <Grid item>
                                                        <Btn
                                                            variant={"outlined"}
                                                            color="primary"
                                                            fullWidth
                                                            className={classes.btn}
                                                            onClick={() => {
                                                                var maxsum =
                                                                    Number(
                                                                        pulldata[pulldata.length - 1].initialBids[
                                                                            props.userbidsdata[props.data[props.index].id]
                                                                        ].amount
                                                                    ) * 10;

                                                                if (
                                                                    pulldata[pulldata.length - 1].bidsHistory &&
                                                                    pulldata[pulldata.length - 1].bidsHistory[
                                                                    pulldata[pulldata.length - 1].bidsHistory.length - 1
                                                                    ]
                                                                ) {
                                                                    Object.keys(
                                                                        pulldata[pulldata.length - 1].bidsHistory[
                                                                        pulldata[pulldata.length - 1].bidsHistory.length - 1
                                                                        ]
                                                                    ).map((ii) => {
                                                                        if (
                                                                            props.userbidsdata[props.data[props.index].id] ==
                                                                            pulldata[pulldata.length - 1].bidsHistory[
                                                                                pulldata[pulldata.length - 1].bidsHistory.length - 1
                                                                            ][ii].id
                                                                        ) {
                                                                            maxsum =
                                                                                10 *
                                                                                Number(
                                                                                    pulldata[pulldata.length - 1].bidsHistory[
                                                                                        pulldata[pulldata.length - 1].bidsHistory.length - 1
                                                                                    ][ii].amount
                                                                                );
                                                                        }
                                                                    });
                                                                }

                                                                if (maxsum != 0 && maxsum <= Number(newbid)) {
                                                                    if (
                                                                        confirm(
                                                                            "Ваша ставка відрізняється від попередньої більше ніж у 10 разів. Ви підтверджуєте ставку?"
                                                                        )
                                                                    ) {
                                                                        handleSendBid();
                                                                    } else {
                                                                        return false;
                                                                    }
                                                                } else {
                                                                    handleSendBid();
                                                                }
                                                            }}
                                                        >
                                                            Надіслати
                                                        </Btn>
                                                    </Grid>
                                                    <Grid item>
                                                        <Btn
                                                            variant={"outlined"}
                                                            color="secondary"
                                                            fullWidth
                                                            className={classes.btn}
                                                            onClick={handleSendBidCancel}
                                                        >
                                                            Відмінити
                                                        </Btn>
                                                    </Grid>
                                                    <Grid item>{newbidstatus}</Grid>
                                                </Grid>
                                                <div style={{ padding: "1em" }}>
                                                    {pulldata[0].bidsInfo[props.userbidsdata[props.data[props.index].id]] &&
                                                        pulldata[0].bidsInfo[props.userbidsdata[props.data[props.index].id]].hint
                                                        ? pulldata[0].bidsInfo[props.userbidsdata[props.data[props.index].id]].hint.uk_UA
                                                        : ""}
                                                </div>
                                            </div>
                                        ) : (
                                            ""
                                        )}
                                    </div>
                                )}
                            </div>
                        ) : (
                            ""
                        )}
                    </div>
                ) : (
                    ""
                )}
            </div>
        </div>
    );
}
