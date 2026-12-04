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

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

function AddressFormater(props) {
    var res = [];
    var resstr = "";

    if (props.data) {
        if (props.data.postalCode && props.data.postalCode != "") {
            res.push(props.data.postalCode);
        }

        if (props.data.countryName && props.data.countryName.uk_UA != "") {
            res.push(props.data.countryName.uk_UA);
        }

        if (props.data.region && props.data.region.uk_UA != "") {
            res.push(props.data.region.uk_UA);
        }

        if (props.data.locality && props.data.locality.uk_UA != "") {
            res.push(props.data.locality.uk_UA);
        }

        if (props.data.streetAddress && props.data.streetAddress.uk_UA != "") {
            res.push(props.data.streetAddress.uk_UA);
        }

        if (props.data.addressID && props.data.addressID.id != "") {
            res.push(" (" + props.data.addressID.id + " - " + props.data.addressID.name.uk_UA + ")");
        }
    }

    resstr = res.join(", ");

    return <div>{resstr}</div>;
}

const identifiersList = {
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
};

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
                value: identifiersList[props.data.identifier.scheme]
                    ? identifiersList[props.data.identifier.scheme].legalNameUa + " " + props.data.identifier.id
                    : props.data.identifier.scheme + " " + props.data.identifier.id,

                hint: "",
            },
            {
                name: "Адреса",
                //value: "04112, Україна, Київ, м. Київ, Дегтярівська 10",
                value: props.data.address ? <AddressFormater data={props.data.address} /> : "",
                hint: "",
            },
            {
                name: "Інформація щодо підтвердження повноважень",
                value: props.data.representativeInfo,
                hint: "",
            },
            {
                name: "Дата укладення договору оренди",
                value: props.data.currentContractTime ? <DateFormater period={props.data.currentContractTime.dateFrom} /> : "",
                hint: "",
            },
            {
                name: "Дата закінчення договору оренди",
                value: props.data.currentContractTime ? <DateFormater period={props.data.currentContractTime.dateTill} /> : "",
                hint: "",
            },
        ],
        contact: [
            {
                name: "ПІБ",
                value: props.data.contactPoint ? props.data.contactPoint.name.uk_UA : "",
                hint: "",
            },
            {
                name: "Email",
                value: props.data.contactPoint ? props.data.contactPoint.email : "",
                hint: "",
            },
            {
                name: "Телефон",
                value: props.data.contactPoint ? props.data.contactPoint.telephone : "",
                hint: "",
            },
            {
                name: "Факс",
                value: props.data.contactPoint ? props.data.contactPoint.faxNumber : "",
                hint: "",
            },
            {
                name: "Вебсайт",
                value: props.data.contactPoint ? props.data.contactPoint.url : "",
                hint: "",
            },
        ],
    };

    return (
        <div className={classes.root}>
            <Typography variant="h6">{props.title != undefined ? props.title : "Реквізити"}</Typography>
            <DefList data={data.details} />
            {props.data.contactPoint ? (
                <div>
                    <Typography variant="h6">Контактна особа</Typography>
                    <DefList data={data.contact} />
                </div>
            ) : (
                ""
            )}
        </div>
    );
}
