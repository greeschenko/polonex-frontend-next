import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import DefList from "../components/DefList.js";
import Grid from "@material-ui/core/Grid";

import ViewDocs from "./ViewDocs.js";

import InfoAdditionalInformationHistory from "./InfoAdditionalInformationHistory.js"

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
    },
}));

const InitiatorsList = {
    "organizer": {
        "uk_UA": "Організатор аукціону",
        "en_US": "Auction organizer"
    },
    "winnerBroker": {
        "uk_UA": "Майданчик переможця",
        "en_US": "Winner broker"
    },
    "participantBroker": {
        "uk_UA": "Майданчик учасника",
        "en_US": "Participant's broker"
    },
    "prozorroSales": {
        "uk_UA": "АТ Прозоро.Продажі",
        "en_US": "Prozoro. Sales"
    },
    "auctionParticipant": {
        "uk_UA": "Учасник аукціону",
        "en_US": "Auction participant"
    },
    "auctionWinner": {
        "uk_UA": "Переможець аукціону",
        "en_US": "Auction winner"
    },
    "other": {
        "uk_UA": "Інше",
        "en_US": "Other"
    },
    "notSpecified": {
        "uk_UA": "Не визначено",
        "en_US": "Not specified"
    },
};

const ReasonsList = {
    "error": {
        "uk_UA": "Помилка",
        "en_US": "Error"
    },
    "courtDecision": {
        "uk_UA": "Судове рішення",
        "en_US": "Court decision"
    },
    "dgfDecision": {
        "uk_UA": "Рішення ФГВФО",
        "en_US": "Decision of DGF"
    },
    "other": {
        "uk_UA": "Інше",
        "en_US": "Other"
    },
    "notSpecified": {
        "uk_UA": "Не визначено",
        "en_US": "Not specified"
    }
};


function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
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

export default function InfoCancel(props) {
    const classes = useStyles();

    const data = [];

    Object.keys(props.data.additionalInformation).map((index) => {
        var tmpdata = [
            {
                name: "Опис додаткової інформації",
                value: props.data.additionalInformation[index].description.uk_UA,
                hint: "",
            },
            {
                name: "Дата публікації",
                value: <DateFormater period={props.data.additionalInformation[index].datePublished} />,
                hint: "",
            },
            {
                name: "Дата модифікації",
                value: <DateFormater period={props.data.additionalInformation[index].dateModified} />,
                hint: "",
            },
            {
                name: "Ініціатор публікації додаткової інформації",
                value: InitiatorsList[props.data.additionalInformation[index].initiator].uk_UA
                    + (props.data.additionalInformation[index].initiator == "other"
                        ? " (" + props.data.additionalInformation[index].initiatorOther.uk_UA + ")" : ""),
                hint: "",
            },
            {
                name: "Причина публікації додаткової інформації",
                value: ReasonsList[props.data.additionalInformation[index].reason].uk_UA
                    + (props.data.additionalInformation[index].reason == "other"
                        ? " (" + props.data.additionalInformation[index].reasonOther.uk_UA + ")" : ""),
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
                        <ViewDocs
                            config={props.config}
                            documents={props.data.additionalInformation[index].documents}
                        />
                        <InfoAdditionalInformationHistory
                            auctionId={props.id}
                            id={props.data.additionalInformation[index].id}
                            setOpenLoader={props.setOpenLoader}
                        />
                    </div>
                );
            })}
        </div>
    );
}
