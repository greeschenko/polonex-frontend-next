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

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

function DateFormaterPeriod(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period.dateFrom);
        var end = new Date(props.period.dateTill);
        res +=
            start.toLocaleDateString("uk-UA") +
            " " +
            start.toLocaleTimeString("uk-UA") +
            " - " +
            end.toLocaleDateString("uk-UA") +
            " " +
            end.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

const StatusList = {
    pending: {
        en_US: "Awaiting publication",
        uk_UA: "Очікує публікації",
    },
    active: {
        en_US: "Active",
        uk_UA: "Діючий",
    },
    inactive: {
        en_US: "Inactive",
        uk_UA: "Недіючий",
    },
    cancelled: {
        en_US: "Cancelled",
        uk_UA: "Розірвано",
    },
};

const ReasonList = {
    paymentImpossibility: {
        en_US: "Prolongation was caused by payment impossibility of buyer",
        uk_UA: "Пролонгація була викликана неможливістю оплати покупцем",
    },
    lackOfDocuments: {
        en_US: "Prolongation was caused by lack of documents",
        uk_UA: "Пролонгація була викликана відсутністю документів",
    },
    legalObstacles: {
        en_US: "Prolongation was caused by some legal obstacles",
        uk_UA: "Пролонгація була викликана юридичними перешкодами",
    },
    other: {
        en_US: "Some other causes",
        uk_UA: "Інше",
    },
};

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

export default function InfoProlongations(props) {
    const classes = useStyles();

    const data = [];

    Object.keys(props.data.prolongations).map((index) => {
        var tmpdata = [
            {
                name: "ID",
                value: props.data.prolongations[index].id,
                hint: "",
            },
            {
                name: "Ідентифікатор переможця",
                value: props.data.prolongations[index].awardId,
                hint: "",
            },
            {
                name: "Номер рішення",
                value: props.data.prolongations[index].decisionId,
                hint: "",
            },
            {
                name: "Причина рішення",
                value: ReasonList[props.data.prolongations[index].reason]
                    ? ReasonList[props.data.prolongations[index].reason].uk_UA
                    : props.data.prolongations[index].reason,
                hint: "",
            },
            {
                name: "Пояснення",
                value: props.data.prolongations[index].description,
                hint: "",
            },
            {
                name: "Дата набуття чинності рішення",
                value: <DateFormater period={props.data.prolongations[index].prolongationDate} />,
                hint: "",
            },
            {
                name: "Строк пролонгації",
                value: <DateFormater period={props.data.prolongations[index].prolongationTerm} />,
                hint: "",
            },
        ];

        data.push(tmpdata);
    });

    return (
        <div className={classes.root}>
            {Object.keys(data).map((index) => {
                return (
                    <div>
                        <DefList key={index} data={data[index]} />
                        <ViewDocs config={props.config} documents={props.data.prolongations[index].documents} />
                    </div>
                );
            })}
        </div>
    );
}
