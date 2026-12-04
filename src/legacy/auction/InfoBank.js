import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import DefList from "../components/DefList.js";
import Grid from "@material-ui/core/Grid";

import ViewDocs from "./ViewDocs.js";

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
    },
}));

const accountIdentifiers = {
    "UA-EDR": {
        en_US: "EDRPOU",
        uk_UA: "ЄДРПОУ",
        pattern: "[0-9]{8}$",
    },
    "UA-MFO": {
        en_US: "MFO",
        uk_UA: "МФО банку",
        pattern: "[0-9]{6}$",
    },
    "UA-accountNumber": {
        en_US: "Account number",
        uk_UA: "Банківський рахунок",
        pattern: "[0-9]{5,}$",
    },
    "UA-IBAN": {
        en_US: "IBAN",
        uk_UA: "Номер банківського рахунку в форматі IBAN",
        pattern: "[a-zA-Z]{2}[0-9]{27}$",
    },
};

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA");
    }
    return <div>{res}</div>;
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

export default function InfoBank(props) {
    const classes = useStyles();

    const data = [];

    Object.keys(props.data.bankAccount).map((index) => {
        var tmpdata = [
            {
                name: "Ідентифікатор банківського рахунку",
                value: props.data.bankAccount[index].id,
                hint: "",
            },
            {
                name: "Назва банку",
                value: props.data.bankAccount[index].bankName.uk_UA,
                hint: "",
            },
            {
                name: "Опис",
                value: props.data.bankAccount[index].description ? props.data.bankAccount[index].description.uk_UA : "",
                hint: "",
            },
        ];

        Object.keys(props.data.bankAccount[index].accountIdentifications).map((j) => {
            var tmpdata2 = {
                name: accountIdentifiers[props.data.bankAccount[index].accountIdentifications[j].scheme].uk_UA,
                value: props.data.bankAccount[index].accountIdentifications[j].id,
                hint: "",
            };

            tmpdata.push(tmpdata2);
        });

        data.push(tmpdata);
    });

    return (
        <div className={classes.root}>
            {Object.keys(data).map((index) => {
                return (
                    <div>
                        <DefList key={index} data={data[index]} />
                    </div>
                );
            })}
        </div>
    );
}
