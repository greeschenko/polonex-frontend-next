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

const legitimatePropertyLeaseCancellationReasonList = {
    1: {
        en_US: "Cancellation of the decision to include the object in the First type list",
        uk_UA: "Скасування рішення про включення об’єкта до Переліку першого типу",
    },
    2: {
        en_US: "Deciding to exclude an object from the First type list",
        uk_UA: "Прийняття рішення про виключення об’єкта з Переліку першого типу",
    },
    3: {
        en_US: "Change of the decision on inclusion of object in the First type list",
        uk_UA: "Зміна рішення про включення об’єкта до Переліку першого типу",
    },
    4: {
        en_US: "Violation of the auction preparation procedure",
        uk_UA: "Порушення порядку підготовки аукціону",
    },
    5: {
        en_US: "Occurrence of a technical failure confirmed by the administrator of the electronic trading system",
        uk_UA: "Виникнення технічного збою, підтвердженого адміністратором електронної торгової системи",
    },
    6: {
        en_US: "Court decision or other grounds,",
        uk_UA: "Рішення суду або інші підстави",
    },
};

const CancellationReasonListSubsoil = {
    "1": {
        "en_US": "Existence of a court decision that has entered into force",
        "uk_UA": "Наявність рішення суду, яке набрало законної сили"
    },
    "2": {
        "en_US": "Recognition of illegal actions in the manner prescribed by law and/or cancellation of decisions regarding proposals to determine the list of subsoil areas, permits for the use of which are put up for auction.",
        "uk_UA": "Визнання в установленому законодавством порядку протиправними дій та/або скасування рішень стосовно пропозицій щодо визначення переліку ділянок надр, дозволи на користування якими виставляються на аукціон."
    },
    "3": {
        "en_US": "Recognizing as unlawful in accordance with the procedure established by law and/or canceling the decisions of the Ministry of Ecology regarding approvals to determine the list of subsoil areas, the permits for the use of which are put up for auction for granting a special permit for geological exploration, including pilot industrial development, of minerals with subsequent extraction of minerals (industrial development of deposits)",
        "uk_UA": "Визнання в установленому законодавством порядку протиправними дій та/або скасування рішень Міндовкілля стосовно погоджень щодо визначення переліку ділянок надр, дозволи на користування якими виставляються на аукціон для надання спеціального дозволу на геологічне вивчення, у тому числі дослідно-промислову розробку, корисних копалин з подальшим видобуванням корисних копалин (промислову розробку родовищ)"
    },
    "4": {
        "en_US": "Changes in the type of subsoil use determined by legislative acts",
        "uk_UA": "Зміна виду користування надрами, визначеного законодавчими актами"
    }
};

const CancellationReasonListSP = {
    "1": {
        "en_US": "Inclusion of the privatization object in the list of state property rights that are not subject to privatization",
        "uk_UA": "Включення об’єкта приватизації до переліку об’єктів права державної власності, що не підлягають приватизації"
    },
    "2": {
        "en_US": "The decision of the local council to cancel the previous decision on the privatization of the relevant communal property",
        "uk_UA": "Ухвалення місцевою радою рішення про скасування попереднього рішення про приватизацію відповідного об’єкта комунальної власності"
    },
    "3": {
        "en_US": "The order of preparation for the auction was violated",
        "uk_UA": "Порушено порядок підготовки до аукціону"
    },
    "4": {
        "en_US": "Occurrence of a technical failure confirmed by the administrator of the electronic trading system",
        "uk_UA": "Виникнення технічного збою, підтвердженого адміністратором електронної торгової системи"
    },
    "5": {
        "en_US": "Court decision or other grounds",
        "uk_UA": "Рішення суду або інші підстави"
    },
    "6": {
        "en_US": "Court decision",
        "uk_UA": "Рішення суду"
    },
    "7": {
        "en_US": "Other grounds",
        "uk_UA": "Інша підстава за рішенням органу приватизації"
    }
};

const DocListSP = {
    cancellationDetails: {
        uk_UA: "Рішення органу приватизації про відміну електронного аукціон",
        en_US: "Cancellation details",
    },
};

const DocList = {
    cancellationDetails: {
        uk_UA: "Причини скасування",
        en_US: "Cancellation details",
    },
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

    const genReasonName = (str) => {
        var res = "";
        if (props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1) {
            res = legitimatePropertyLeaseCancellationReasonList[str] ? legitimatePropertyLeaseCancellationReasonList[str].uk_UA : str;
        } else if (props.data.sellingMethod.indexOf("subsoil") != -1) {
            res = CancellationReasonListSubsoil[str] ? CancellationReasonListSubsoil[str].uk_UA : str;
        } else if (props.data.sellingMethod.indexOf("smallPrivatization") != -1) {
            res = CancellationReasonListSP[str] ? CancellationReasonListSP[str].uk_UA : str;
        } else if (props.data.sellingMethod.indexOf("largePrivatization") != -1) {
            res = CancellationReasonListSP[str] ? CancellationReasonListSP[str].uk_UA : str;
        } else {
            res = str;
        }
        return res;
    };

    Object.keys(props.data.cancellations).map((index) => {
        var tmpdata = [
            {
                name: "Причина скасування Аукціону",
                value: genReasonName(props.data.cancellations[index].reason.uk_UA),
                //value: props.data.cancellations[index].reason.uk_UA,
                hint: "",
            },
            {
                name: "Дата скасування",
                value: <DateFormater period={props.data.cancellations[index].datePublished} />,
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
                            typeList={
                                props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
                                    props.data.sellingMethod.indexOf("largePrivatization") != -1
                                    ? DocListSP
                                    : DocList
                            }
                            documents={props.data.cancellations[index].documents}
                        />
                    </div>
                );
            })}
        </div>
    );
}
