import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import DefList from "../components/DefList.js";
import Grid from "@material-ui/core/Grid";

import ViewDocs from "./ViewDocs.js";
import InfoDocsHistory from "./InfoDocsHistory.js";

import ProcedureStaticData from "../staticdata/procedures.json"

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
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");

        if (props.period.dateTill != undefined) {
            var end = new Date(props.period.dateTill);
            res += " - " + end.toLocaleDateString("uk-UA") + " " + end.toLocaleTimeString("uk-UA");
        }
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

const StatusListLandRental = {
    pending: {
        uk_UA: "Очікується договір",
        en_US: "Сontract waiting",
    },
    signed: {
        uk_UA: "Договір підписано",
        en_US: "Contract signed",
    },
    active: {
        uk_UA: "Оплату за договором здійснено",
        en_US: "Funds to the budget paid",
    },
    cancelled: {
        uk_UA: "Договір скасовано",
        en_US: "Contract cancelled",
    },
};

const StatusListTimber = {
    pending: {
        uk_UA: "Очікується договір",
        en_US: "Contract waiting",
    },
    active: {
        uk_UA: "Договір підтверджено",
        en_US: "Contract active",
    },
    cancelled: {
        uk_UA: "Договір скасовано",
        en_US: "Contract cancelled",
    },
    unsuccessful: {
        uk_UA: "Статус не використовується",
        en_US: "",
    },
};

const StatusListBasicSell = {
    pending: {
        uk_UA: "Очікується договір",
        en_US: "Contract waiting",
    },
    active: {
        uk_UA: "Договір підтверджено",
        en_US: "Contract active",
    },
    cancelled: {
        uk_UA: "Договір скасовано",
        en_US: "Contract cancelled",
    },
    unsuccessful: {
        uk_UA: "Статус не використовується",
        en_US: "",
    },
};

const StatusListRL = {
    pending: {
        uk_UA: "Очікується договір",
        en_US: "Contract waiting",
    },
    active: {
        uk_UA: "Договір підтверджено",
        en_US: "Contract active",
    },
    cancelled: {
        uk_UA: "Договір скасовано",
        en_US: "Contract cancelled",
    },
};

const StatusListSubsoil = {
    pending: {
        uk_UA: "Очікується договір",
        en_US: "Contract waiting",
    },
    signed: {
        uk_UA: "Договір підписано",
        en_US: "Contract signed",
    },
    paid: {
        uk_UA: "Кошти до бюджету сплачено",
        en_US: "Funds to the budget paid",
    },
    active: {
        uk_UA: "Умови договору виконано",
        en_US: "Contract active",
    },
    cancelled: {
        uk_UA: "Договір скасовано",
        en_US: "Contract cancelled",
    },
    unsuccessful: {
        uk_UA: "Статус не використовується",
        en_US: "",
    },
};

const StatusListSP = {
    pending: {
        uk_UA: "Очікується договір",
        en_US: "Contract waiting",
    },
    active: {
        uk_UA: "Договір підтверджено",
        en_US: "Contract active",
    },
    cancelled: {
        uk_UA: "Договір не укладено",
        en_US: "Contract cancelled",
    },
};

const StatusListBankRuptcy = {
    pending: {
        uk_UA: "Очікується акт/договір",
        en_US: "Contract waiting",
    },
    active: {
        uk_UA: "Акт/договір підтверджено",
        en_US: "Contract active",
    },
    cancelled: {
        uk_UA: "Акт/договір скасовано",
        en_US: "Contract cancelled",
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

export default function InfoArrests(props) {
    const classes = useStyles();

    const data = [];

    const getStatusName = (status) => {
        var res = "";
        var list = [];
        var statuslist = {};
        var t = props.data.sellingMethod
        t = t.replace("-fast", "");
        t = t.replace("-manual", "");
        t = t.replace("-auction", "");
        t = t.replace("-qualification", "");
        t = t.replace("-initial", "");
        t = t.replace("-prod", "");
        t = t.replace("-ultra", "");
        list = ProcedureStaticData[t];

        statuslist = list.status.arrests

        res = statuslist[status] ? statuslist[status].uk_UA : "";

        return res;
    };

    const getTypeList = () => {
        var list = [];
        var t = props.data.sellingMethod
        t = t.replace("-fast", "");
        t = t.replace("-manual", "");
        t = t.replace("-auction", "");
        t = t.replace("-qualification", "");
        t = t.replace("-initial", "");
        t = t.replace("-prod", "");
        t = t.replace("-ultra", "");
        list = ProcedureStaticData[t];

        return list.documentType.contract;
    };

    Object.keys(props.data.arrests).map((index) => {
        var tmpdata = [
            {
                name: "Номер виконавчого провадження",
                value: props.data.arrests[index].statementID,
                hint: "",
            },
            {
                name: "Дата виконавчого провадження",
                value:
                    props.data.arrests[index].restrictionDate && props.data.arrests[index].restrictionDate != "" ? (
                        <DateFormater period={props.data.arrests[index].restrictionDate} />
                    ) : (
                        ""
                    ),
                hint: "",
            },
            {
                name: "Орган що видав",
                value: props.data.arrests[index].restrictionOrganization ? props.data.arrests[index].restrictionOrganization : "",
                hint: "",
            },
            {
                name: "Арешт може бути знятий після продажу виконавцем",
                value:
                    props.data.arrests[index].isRemovable != undefined
                        ? props.data.arrests[index].isRemovable === true
                            ? "Так"
                            : "Ні"
                        : "",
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
                    </div>
                );
            })}
        </div>
    );
}
