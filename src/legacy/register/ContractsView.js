import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import DefList from "../components/DefList.js";
import Grid from "@material-ui/core/Grid";

import ViewDocs from "../auction/ViewDocs.js";
import RegisterOrg from "./RegisterOrg.js";

import InfoDocsHistory from "../auction/InfoDocsHistory.js";

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
    },
}));

const valueFormater = (data) => {
    var res = "";
    res += data.amount + "грн.";
    if (data.valueAddedTaxIncluded != undefined) {
        if (data.valueAddedTaxIncluded) {
            res += " (з ПДВ)";
        } else {
            res += " (без ПДВ)";
        }
    }
    return res;
};

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

const docTypeList = {
    contractSigned: {
        uk_UA: "Підписаний договір",
        en_US: "Signed contract",
    },
    contractAnnexe: {
        uk_UA: "Додатки до договору",
        en_US: "Contract annexe",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
    },
};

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

const contractMethodList = {
    extension: {
        en_US: "Contract extension",
        uk_UA: "Продовження договору",
    },
    listTypeSecond: {
        en_US: "Leasing from the second type list",
        uk_UA: "Передача в оренду з переліку другого типу",
    },
    auction: {
        en_US: "Leasing through auction",
        uk_UA: "Передача в оренду через аукціон",
    },
    signedBeforeETS: {
        en_US: "Publication of lease agreements concluded before the entry into force of the lists in the ETS",
        uk_UA: "Публікація договорів оренди укладених до введення в дію переліків в ЕТС",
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

export default function ContractsView(props) {
    const classes = useStyles();

    const data = [];

    Object.keys(props.data.contracts).map((index) => {
        var tmpdata = [
            {
                name: "ID договору",
                value: props.data.contracts[index].id,
                hint: "",
            },
            {
                name: "ID обʼєкта реєстру",
                value: props.oid && props.oid != "" ? props.oid : "",
                hint: "",
            },
            {
                name: "Номер договору",
                value: props.data.contracts[index].contractNumber,
                hint: "",
            },
            {
                name: "Метод укладання договору",
                value: contractMethodList[props.data.contracts[index].contractMethod]
                    ? contractMethodList[props.data.contracts[index].contractMethod].uk_UA
                    : "",
                hint: "",
            },
            {
                name: "Назва договору",
                value: props.data.contracts[index].title ? props.data.contracts[index].title.uk_UA : "",
                hint: "",
            },
            {
                name: "Опис договору",
                value: props.data.contracts[index].description ? props.data.contracts[index].description.uk_UA : "",
                hint: "",
            },
            {
                name: "Вартість договору",
                value: valueFormater(props.data.contracts[index].value),
                hint: "",
            },
            {
                name: props.StatusList != undefined ? "Заключна вартість договору" : "Ставка оренди відповідно до договору",
                value: props.data.contracts[index].contractTotalValue ? valueFormater(props.data.contracts[index].contractTotalValue) : "",
                hint: "",
            },
            {
                name: "Ціна, зменшена на суму компенсації",
                value: props.data.contracts[index].reducedValue ? valueFormater(props.data.contracts[index].reducedValue) : "",
                hint: "",
            },
            {
                name: "На фінальну суму нараховується ПДВ",
                value:
                    props.data.contracts[index].valueAddedTaxCharged != undefined
                        ? props.data.contracts[index].valueAddedTaxCharged === true
                            ? "Так"
                            : "Ні"
                        : "",
                hint: "",
            },
            {
                name: props.StatusList != undefined ? "Покупець" : "Орендар",
                value: props.data.contracts[index].buyers[0].identifier.legalName.uk_UA,
                hint: "",
            },
            {
                name: "Статус договору",
                value:
                    props.data.contracts[index].status != undefined
                        ? props.StatusList != undefined
                            ? props.StatusList[props.data.contracts[index].status].uk_UA
                            : StatusList[props.data.contracts[index].status].uk_UA
                        : "",
                hint: "",
            },
            {
                name: "Дата підписання договору",
                value: <DateFormater period={props.data.contracts[index].dateSigned} />,
                hint: "",
            },
            {
                name: "Дата створення",
                value: <DateFormater period={props.data.contracts[index].datePublished} />,
                hint: "",
            },
            {
                name: "Дата редагування",
                value: <DateFormater period={props.data.contracts[index].dateModified} />,
                hint: "",
            },
            {
                name: props.StatusList != undefined ? "Строк виконання умов приватизації" : "Строк дії договору",
                value:
                    props.data.contracts[index].contractTime && props.data.contracts[index].contractTime.dateFrom ? (
                        <DateFormaterPeriod period={props.data.contracts[index].contractTime} />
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
        ];

        data.push(tmpdata);
    });

    return (
        <div className={classes.root}>
            {Object.keys(data).map((index) => {
                return (
                    <div key={index}>
                        {!props.cid || (props.cid && props.data.contracts[index].id == props.cid) ? (
                            <div>
                                <Grid container spacing={2}>
                                    <Grid item sm={6} xs={12}>
                                        <DefList key={index} data={data[index]} />
                                    </Grid>
                                    <Grid item sm={6} xs={12}>
                                        <RegisterOrg
                                            title={props.StatusList != undefined ? "Покупець" : "Переможець"}
                                            data={props.data.contracts[index].buyers[0]}
                                        />
                                    </Grid>
                                </Grid>
                                <ViewDocs config={props.config} documents={props.data.contracts[index].documents} />
                                {props.historyurl != undefined ? (
                                    <InfoDocsHistory
                                        token=""
                                        typeList={docTypeList}
                                        setOpenLoader={props.setOpenLoader}
                                        url={props.historyurl.replace("%s", props.data.contracts[index].id)}
                                    />
                                ) : (
                                    ""
                                )}
                            </div>
                        ) : (
                            ""
                        )}
                    </div>
                );
            })}
        </div>
    );
}
