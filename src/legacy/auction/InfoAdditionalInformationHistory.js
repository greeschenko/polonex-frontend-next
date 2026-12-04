import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import Btn from "../components/Btn.js";

import DefList from "../components/DefList.js";
import ViewDocs from "./ViewDocs.js";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0",
    },
    doc: {
        display: "flex",
        borderBottom: "1px solid #ccc",
        "& > *": {
            margin: theme.spacing(1),
        },
    },
    item: {
        fontSize: "0.8em",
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

export default function InfoDocsHistory(props) {
    const classes = useStyles();
    const [data, setData] = React.useState({});
    const [loaded, setLoaded] = React.useState(false);

    React.useEffect(() => {
        console.log("DDDDDD", data);
    }, [data]);

    function handleLoad() {
        var method = "GET";
        var url = "/api/cdb3/procedures/" + props.auctionId + "/additionalInformation/history";

        //        if (loaded) {
        //            setData({});
        //            setLoaded(false);
        //            return false;
        //        }

        //props.setOpenLoader(true);

        fetch(url, {
            method: method,
            //body: JSON.stringify({
            //status: "active",
            //}),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.token,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        //props.setOpenLoader(false);
                        if (res.errors != null) {
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    console.log(res.errors);
                                }
                            }
                        } else {
                            setData(res.data);

                            //                            var tmplist = [];
                            //                            Object.keys(res.data).map((index) => {
                            //                                Object.keys(res.data[index]).map((i) => {
                            //                                    tmplist.push(res.data[index][i]);
                            //                                });
                            //                            });
                            //                            setData(tmplist);
                            //                            setLoaded(true);
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message); //=> String
            }
        );
    }

    return (
        <div className={classes.root}>
            <Btn onClick={handleLoad} className={classes.btn} variant="outlined" size="small" color="default" fullWidth>
                Історія змін
            </Btn>

            {Object.keys(data).map((index) => {
                if (index == props.id) {
                    return (
                        <div key={index} className={classes.item}>
                            {Object.keys(data[index]).map((j) => {
                                return (
                                    <div key={j} className={classes.item}>
                                        <DefList key={j} data={[
                                            {
                                                name: "Опис додаткової інформації",
                                                value: data[index][j].description.uk_UA,
                                                hint: "",
                                            },
                                            {
                                                name: "Дата публікації",
                                                value: <DateFormater period={data[index][j].datePublished} />,
                                                hint: "",
                                            },
                                            {
                                                name: "Дата модифікації",
                                                value: <DateFormater period={data[index][j].dateModified} />,
                                                hint: "",
                                            },
                                            {
                                                name: "Ініціатор публікації додаткової інформації",
                                                value: InitiatorsList[data[index][j].initiator].uk_UA
                                                    + (data[index][j].initiator == "other"
                                                        ? " (" + data[index][j].initiatorOther.uk_UA + ")" : ""),
                                                hint: "",
                                            },
                                            {
                                                name: "Причина публікації додаткової інформації",
                                                value: ReasonsList[data[index][j].reason].uk_UA
                                                    + (data[index][j].reason == "other"
                                                        ? " (" + data[index][j].reasonOther.uk_UA + ")" : ""),
                                                hint: "",
                                            },
                                        ]} />
                                        <ViewDocs
                                            config={props.config}
                                            documents={data[index][j].documents}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    );
                }
            })}
        </div>
    );
}
