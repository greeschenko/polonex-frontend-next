import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import DefList from "../components/DefList.js";

import Typography from "@material-ui/core/Typography";

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
        padding: "2em 0",
    },
}));

function DateFormater(period) {
    var res = "";
    if (period && period != "") {
        var start = new Date(period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return res;
}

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
    "UA-LICENSE": {
        "country": "Ukraine",
        "legalNameEn": "License number",
        "legalNameUa": "Номер посвідчення",
        "pattern": "^[0-9]{4,8}$"
    }
};

export default function Info(props) {
    const classes = useStyles();

    const data = {
        details: [
            {
                name: "Найменування",
                value: props.data.sellingEntity.identifier.legalName.uk_UA,
                hint: "",
            },
            {
                name: "Ідентифікатори",
                //value: 'UA-EDR 26254732, АТ "ФОРТУНА-БАНК" (Веб-сайт)',
                value:
                    ua_identifiersList[props.data.sellingEntity.identifier.scheme].legalNameUa +
                    " " +
                    props.data.sellingEntity.identifier.id,

                hint: "",
            },
            {
                name: "Адреса",
                //value: "04112, Україна, Київ, м. Київ, Дегтярівська 10",
                value:
                    props.data.sellingEntity.address.postalCode +
                    ", " +
                    props.data.sellingEntity.address.countryName.uk_UA +
                    ", " +
                    props.data.sellingEntity.address.region.uk_UA +
                    ", " +
                    props.data.sellingEntity.address.locality.uk_UA +
                    ", " +
                    props.data.sellingEntity.address.streetAddress.uk_UA,
                hint: "",
            },
            {
                name: "Інформація щодо підтвердження повноважень",
                value: props.data.sellingEntity.representativeInfo,
                hint: "",
            },
            {
                name: "№ свідоцтва про право на провадження діяльності арбітражного керуючого",
                value: props.data.sellingEntity.representativeCertificateNumber,
                hint: "",
            },
            {
                name: "Дата видачі про право на провадження діяльності арбітражного керуючого",
                value: DateFormater(props.data.sellingEntity.representativeCertificateDate),
                hint: "",
            },
        ],
        contact: [
            {
                name: "ПІБ",
                value: props.data.sellingEntity.contactPoint.name.uk_UA,
                hint: "",
            },
            {
                name: "Email",
                value: props.data.sellingEntity.contactPoint.email,
                hint: "",
            },
            {
                name: "Телефон",
                value: props.data.sellingEntity.contactPoint.telephone,
                hint: "",
            },
            {
                name: "Факс",
                value: props.data.sellingEntity.contactPoint.faxNumber,
                hint: "",
            },
            {
                name: "Вебсайт",
                value: props.data.sellingEntity.contactPoint.url,
                hint: "",
            },
        ],
    };

    return (
        <div className={classes.root}>
            <Typography component="h1" variant="h5">
                {props.data.sellingMethod.indexOf("armaProperty") != -1 ? "Інформація про замовника" : "Інформація про Організатора аукціону"}
            </Typography>
            <DefList data={data.details} />
            <Typography component="h1" variant="h5">
                Контактна особа
            </Typography>
            <DefList data={data.contact} />
        </div>
    );
}
