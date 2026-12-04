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

export default function InfoContracts(props) {
    const classes = useStyles();

    const data = [];

    var elname = "договору";

    if (props.data.sellingMethod.indexOf("landArrested") != -1) {
        elname = "акту/договору";
    }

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

        statuslist = list.status.contracts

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

    Object.keys(props.data.contracts).map((index) => {
        var tmpdata = [
            {
                name: "ID",
                value: props.data.contracts[index].id,
                hint: "",
            },
            {
                name: "Номер " + elname,
                value: props.data.contracts[index].contractNumber,
                hint: "",
            },
            {
                name: "Назва " + elname,
                value: props.data.contracts[index].title ? props.data.contracts[index].title.uk_UA : "",
                hint: "",
            },
            {
                name: "Опис " + elname,
                value: props.data.contracts[index].description ? props.data.contracts[index].description.uk_UA : "",
                hint: "",
            },
            {
                name: "Вартість " + elname,
                value: props.data.contracts[index].value.amount + " Грн.",
                hint: "",
            },
            {
                name:
                    props.data.sellingMethod.indexOf("commercialPropertyLease") == -1
                        ? "Заключна вартість " + elname
                        : "Заключна вартість договору з урахуванням податків",
                value: props.data.contracts[index].contractTotalValue
                    ? props.data.contracts[index].contractTotalValue.amount + " Грн."
                    : "",
                hint: "",
            },
            {
                name: "Переможець",
                value: props.data.contracts[index].buyers[0].identifier.legalName.uk_UA,
                hint: "",
            },
            {
                name: "Статус " + elname,
                value: getStatusName(props.data.contracts[index].status),
                hint: "",
            },
            {
                name: "Дата підписання " + elname,
                value:
                    props.data.contracts[index].dateSigned && props.data.contracts[index].dateSigned != "" ? (
                        <DateFormater period={props.data.contracts[index].dateSigned} />
                    ) : (
                        ""
                    ),
                hint: "",
            },
            {
                name: "Дата створення об'єкта " + elname,
                value: <DateFormater period={props.data.contracts[index].datePublished} />,
                hint: "",
            },
            {
                name: "Остання дата редагування " + elname,
                value: <DateFormater period={props.data.contracts[index].dateModified} />,
                hint: "",
            },
            {
                name:
                    props.data.sellingMethod.indexOf("smallPrivatization") == -1 &&
                        props.data.sellingMethod.indexOf("largePrivatization") == -1
                        ? "Строк дії " + elname
                        : "Строк виконання умов приватизації",
                value:
                    props.data.contracts[index].contractTime && props.data.contracts[index].contractTime.dateFrom ? (
                        <DateFormaterPeriod period={props.data.contracts[index].contractTime} />
                    ) : (
                        ""
                    ),
                hint: "",
            },
            {
                name: "Строк дії " + elname,
                value:
                    props.data.contracts[index].contractTimeAdded && props.data.contracts[index].contractTimeAdded.dateFrom ? (
                        <DateFormaterPeriod period={props.data.contracts[index].contractTimeAdded} />
                    ) : (
                        ""
                    ),
                hint: "",
            },
            {
                name: "Дата сплати",
                value:
                    props.data.contracts[index].datePaid && props.data.contracts[index].datePaid != "" ? (
                        <DateFormater period={props.data.contracts[index].datePaid} />
                    ) : (
                        ""
                    ),
                hint: "",
            },
            {
                name: "Попередній договір підписано",
                value:
                    props.data.contracts[index].preliminaryContractSigned != undefined
                        ? props.data.contracts[index].preliminaryContractSigned === true
                            ? "Так"
                            : "Ні"
                        : "",
                hint: "",
            },
            {
                name: "Номер попереднього " + elname,
                value:
                    props.data.contracts[index].preliminaryContract != undefined &&
                        props.data.contracts[index].preliminaryContract.contractNumber != undefined
                        ? props.data.contracts[index].preliminaryContract.contractNumber
                        : "",
                hint: "",
            },
            {
                name: "Назва попереднього " + elname,
                value:
                    props.data.contracts[index].preliminaryContract != undefined &&
                        props.data.contracts[index].preliminaryContract.title != undefined
                        ? props.data.contracts[index].preliminaryContract.title.uk_UA
                        : "",
                hint: "",
            },
            {
                name: "Опис попереднього " + elname,
                value:
                    props.data.contracts[index].preliminaryContract != undefined &&
                        props.data.contracts[index].preliminaryContract.description != undefined
                        ? props.data.contracts[index].preliminaryContract.description.uk_UA
                        : "",
                hint: "",
            },
            {
                name: "Дата підписання попереднього " + elname,
                value:
                    props.data.contracts[index].preliminaryContract != undefined &&
                        props.data.contracts[index].preliminaryContract.dateSigned != undefined ? (
                        <DateFormater period={props.data.contracts[index].preliminaryContract.dateSigned} />
                    ) : (
                        ""
                    ),
                hint: "",
            },
            {
                name: "Підтвердження сплати за лот",
                value:
                    props.data.contracts[index].lotPaymentConfirmation == undefined
                        ? ""
                        : props.data.contracts[index].lotPaymentConfirmation
                        ? "Оплату отримано"
                        : "Оплату не отримано",
                hint: "",
            },
            {
                name: "Підтвердження сплати забезпечувального платежу",
                value:
                    props.data.contracts[index].securityPaymentConfirmation == undefined
                        ? ""
                        : props.data.contracts[index].securityPaymentConfirmation
                        ? "Оплату отримано"
                        : "Оплату не отримано",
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
                        <ViewDocs config={props.config} typeList={getTypeList()} documents={props.data.contracts[index].documents} />
                        <InfoDocsHistory
                            typeList={getTypeList()}
                            token=""
                            setOpenLoader={props.setOpenLoader}
                            url={"/api/cdb3/procedures/" + props.id + "/contract/" + props.data.contracts[index].id + "/documents/history"}
                        />
                    </div>
                );
            })}
        </div>
    );
}
