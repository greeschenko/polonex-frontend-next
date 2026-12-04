import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import DefList from "../components/DefList.js";

import Typography from "@material-ui/core/Typography";

import IdentifiersList from "../staticdata/identifiers.json"

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
        padding: "2em 0",
    },
}));

const ua_identifiersList = {
    "UA-EDR": {
        country: "Ukraine",
        legalNameEn: "EDRPOU",
        legalNameUa: "ЄДРПОУ",
        pattern: "[0-9]{8}$",
    },
    "UA-IPN": {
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
    },
    "UA-IPN-FOP": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН (ФОП)",
        pattern: "[0-9]{10}$",
    },
};

function getLegalName(scheme) {
    var res = ""
    if (ua_identifiersList[scheme] != undefined) {
        res = ua_identifiersList[scheme].legalNameUa;
    } else if (IdentifiersList[scheme] != undefined) {
        res = IdentifiersList[scheme].legalNameEn;
    }
    return res;
}

export default function Info(props) {
    const classes = useStyles();

    const data = {
        details: [
            {
                name: "Найменування",
                value: props.data.identifier.legalName.uk_UA,
                hint: "",
            },
            {
                name: "Ідентифікатори",
                //value: 'UA-EDR 26254732, АТ "ФОРТУНА-БАНК" (Веб-сайт)',
                value: getLegalName(props.data.identifier.scheme) + " " + props.data.identifier.id,

                hint: "",
            },
            {
                name: "Адреса",
                //value: "04112, Україна, Київ, м. Київ, Дегтярівська 10",
                value:
                    props.data.address.postalCode +
                    ", " +
                    props.data.address.countryName.uk_UA +
                    ", " +
                    props.data.address.region.uk_UA +
                    ", " +
                    props.data.address.locality.uk_UA +
                    ", " +
                    props.data.address.streetAddress.uk_UA,
                hint: "",
            },
            {
                name: "Інформація щодо підтвердження повноважень",
                value: props.data.representativeInfo,
                hint: "",
            },
        ],
    };

    if (props.data.currentTenantValue) {
        data["currentTenantValue"] = [
            {
                name: "Орендна ставка (сума на рік)",
                value: props.data.currentTenantValue.amount,
                hint: "",
            },
            {
                name: "Пріоритет",
                value: props.data.priority == 0 ? "перший" : "другий",
                hint: "",
            },
        ];
    }

    if (props.data.contactPoint) {
        data["contact"] = [
            {
                name: "ПІБ",
                value: props.data.contactPoint.name.uk_UA,
                hint: "",
            },
            {
                name: "Email",
                value: props.data.contactPoint.email,
                hint: "",
            },
            {
                name: "Телефон",
                value: props.data.contactPoint.telephone,
                hint: "",
            },
            {
                name: "Факс",
                value: props.data.contactPoint.faxNumber,
                hint: "",
            },
            {
                name: "Вебсайт",
                value: props.data.contactPoint.url,
                hint: "",
            },
        ];
    }

    if (props.data.priorityTransferInfo != undefined) {
        data["priorityTransferInfo"] = [
            {
                name: "Право передано від",
                value: props.data.priorityTransferInfo.transferredFrom == "0" ? "Орендаря" : "Надрокористувача",
                hint: "",
            },
            {
                name: "Назва організації",
                //value: 'UA-EDR 26254732, АТ "ФОРТУНА-БАНК" (Веб-сайт)',
                value: props.data.priorityTransferInfo.identifier.legalName.uk_UA,

                hint: "",
            },
            {
                name: "Ідентифікатори",
                //value: 'UA-EDR 26254732, АТ "ФОРТУНА-БАНК" (Веб-сайт)',
                value: getLegalName(props.data.priorityTransferInfo.identifier.scheme) + " " + props.data.priorityTransferInfo.identifier.id,
                hint: "",
            },
        ];
    }

    return (
        <div className={classes.root}>
            <Typography component="h1" variant="h5">
                {props.title != undefined ? props.title : "Реквізити"}
            </Typography>
            <DefList data={data.details} />
            {props.data.currentTenantValue ? <DefList data={data.currentTenantValue} /> : ""}
            {props.data.contactPoint ? (
                <div>
                    <Typography component="h1" variant="h5">
                        Контактна особа
                    </Typography>
                    <DefList data={data.contact} />
                </div>
            ) : (
                ""
            )}
            {props.data.priorityTransferInfo ?
                <>
                    <Typography component="h1" variant="h5">
                        Інформація про передачу переважного права
                    </Typography>
                    <DefList data={data.priorityTransferInfo} />
                </>
                : ""}
        </div>
    );
}
