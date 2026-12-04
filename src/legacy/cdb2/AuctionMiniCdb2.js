import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import StarBorderIcon from "@material-ui/icons/StarBorder";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";
import Typography from "@material-ui/core/Typography";

import Grid from "@material-ui/core/Grid";

import PlaylistAddIcon from "@material-ui/icons/PlaylistAdd";

import Tooltip from "@material-ui/core/Tooltip";

import CircularProgress from "@material-ui/core/CircularProgress";

import TextField from "@material-ui/core/TextField";

import Btn from "../components/Btn.js";
import BtnSquare from "../components/BtnSquare.js";
import Timer from "../components/Timer.js";

const TypeList = {
    dgfOtherAssets: "Аукціон з продажу майна",
    "appraisal.insider": "Аукціон зі зниженням стартової ціни",
    propertyLease: "Аукціон з оренди",
    landLease: "Аукціон з оренди землі",
    "sellout.english": "Мала приватизація",
    "sellout.insider": "Мала приватизація з можливістю зниження початкової ціни",
};

const TimberAddParamList = {
    timberProductionYear: "Рік",
    timberProductionQuarter: "Квартал",
    timberSortment: "Сортимент",
    timberLength: "Довжина",
    timberStorage: "Склад",
    timberDiameter: "Діаметр",
    timberSpecies: "Порода",
    timberClass: "Клас",
};

const StatusList = {
    /*'active.enquiries'=> 'Період уточнень',*/
    "active.enquiry": "Період уточнень",
    "pending.activation": "Прийняття заяв на участь",
    "active.tendering": "Прийняття заяв на участь",
    "active.auction": "Аукціон",
    auction: "Аукціон",
    "active.qualification": "Очікується опублікування протоколу",
    "active.awarded": "Очікується підписання договору",
    "active.rectification": "Період редагування",
    "pending.verification": "Очікування перевірки",
    unsuccessful: "Аукціон не відбувся",
    complete: "Аукціон завершено. Договір підписано.",
    cancelled: "Аукціон відмінено",
    draft: "Чернетка",
    "active.auction.dutch": "Період аукціону (Етап автоматичного покрокового зниження початкової ціни лоту)",
    "active.auction.sealedbid": "Період аукціону (Етап подання закритих цінових пропозицій)",
    "active.auction.bestbid": "Період аукціону (Цінова пропозиція)",
};

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <span>{res}</span>;
}

const stadiaList = {
    pending: "Очікування",
    cancel: "Відмінено",
    done: "Завершено",
    sequential_round: "Проведення",
    pre_round_pause: "Пауза перед раундом",
    open_pause: "Пауза",
};

const useStyles = makeStyles((theme) => ({
    root: {
        backgroundColor: "#f8f9fc",
        padding: "2em 1em",
        marginBottom: "1em",
        borderRadius: "1em",
    },
    item: {
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
        borderRadius: "1em",
        [theme.breakpoints.between("xs", "sm")]: {
            flexDirection: "column",
        },
    },
    item_name: {
        minWidth: "40vw",
        maxWidth: "40vw",
        [theme.breakpoints.between("xs", "sm")]: {
            minWidth: "100%",
            maxWidth: "100%",
        },
    },
    item_type: {
        flexGrow: 1,
    },
    item_status: {
        minWidth: "15vw",
        maxWidth: "15vw",
        [theme.breakpoints.between("xs", "sm")]: {
            minWidth: "100%",
            maxWidth: "100%",
        },
    },
    item_descr: {
        fontSize: "0.9em",
        color: "#7d7b7b",
    },
    status_date: {
        fontSize: "0.9em",
        color: "#7d7b7b",
    },
    price_wrap: {
        display: "flex",
        alignItems: "flex-end",
        minWidth: "200px",
        "& > *": {
            paddingLeft: "0.5em",
        },
    },
    price_primary: {
        fontWeight: "bold",
        fontSize: "1.2em",
    },
    price_discount: {
        color: "tomato",
    },
    price_old: {
        textDecoration: "line-through",
    },
    right: {
        textAlign: "right",
    },
    small: {
        fontSize: "0.9em",
        padding: "0.75em",
    },
    btndivider: {
        padding: "0.2em",
        [theme.breakpoints.between("xs", "sm")]: {
            display: "inline",
        },
    },
}));

const TimberPropsFormater = (id, scheme) => {
    var res = id;

    if (scheme == "timberClass" && timberClassList[id] != undefined) {
        res = timberClassList[id].uk_UA;
    } else if (scheme == "timberDiameter" && timberDiameterList[id] != undefined) {
        res = timberDiameterList[id].uk_UA;
    } else if (scheme == "timberSortment" && timberSortmentList[id] != undefined) {
        res = timberSortmentList[id].uk_UA;
    } else if (scheme == "timberSpecies" && timberSpeciesList[id] != undefined) {
        res = timberSpeciesList[id].uk_UA;
    } else if (scheme == "timberStorage" && timberStorageList[id] != undefined) {
        res = timberStorageList[id].uk_UA;
    }

    return res;
};

export default function AuctionMini(props) {
    const classes = useStyles();
    const [titleNoWrap, setTitleNoWrap] = React.useState(true);
    const [pulldata, setPullData] = React.useState([]);

    const [newbid, setNewbid] = React.useState("");
    const [newbidstatus, setNewbidstatus] = React.useState("");

    const [timecounter, setTimecounter] = React.useState(0);
    const [timecounter2, setTimecounter2] = React.useState(0);

    const handleSendBid = () => {
        var url = "";
        url = "/api/cdb3/procedures/" + props.data[props.index].id + "/sendnewbid";

        var method = "POST";

        fetch(url, {
            method: method,
            body: JSON.stringify({
                bid: Number(newbid),
            }),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        if (res.errors != null) {
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    var msg = JSON.parse(one.msg);
                                    alert("Помилка при відправці даних до ЦБД: " + msg.message.uk_UA);
                                } else {
                                    console.log(one);
                                }
                            }
                        } else {
                            console.log(res);
                            setNewbidstatus("Пропозицію надіслано");
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message); //=> String
            }
        );
    };

    const handleSendBidCancel = () => {
        var url = "";
        url = "/api/cdb3/procedures/" + props.data[props.index].id + "/sendnewbidcancel";

        var method = "POST";

        fetch(url, {
            method: method,
            body: JSON.stringify({
                bid: Number(newbid),
            }),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        if (res.errors != null) {
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    console.log(one);
                                }
                            }
                        } else {
                            console.log(res);
                            setNewbid("");
                            setNewbidstatus("Пропозицію відмінено");
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message); //=> String
            }
        );
    };

    const bidpullTogle = (auctionid) => {
        var url = "";
        if (props.bidpulldata && props.bidpulldata.find((element) => element == auctionid)) {
            url = "/api/cdb3/procedures/bidpull/delete";
        } else {
            url = "/api/cdb3/procedures/bidpull";
        }

        var method = "POST";

        fetch(url, {
            method: method,
            body: JSON.stringify({
                auctionid: auctionid,
            }),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        if (res.errors != null) {
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    console.log(one);
                                }
                            }
                        } else {
                            console.log(res);
                            props.setBidpulldataChange(props.bidpulldatachange + 1);
                            props.setDataChange(props.datachange + 1);
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message); //=> String
            }
        );
    };

    React.useEffect(() => {
        if (props.myPullAuctionOn && props.data[props.index].status == "Аукціон") {
            var method = "POST";
            var url = "/api/cdb3/procedures/" + props.data[props.index].id + "/room/" + props.data[props.index].auctionId;

            fetch(url, {
                method: method,
                //body: {},
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            }).then(
                function (response) {
                    if (response.status === 200) {
                        response.json().then(function (res) {
                            if (res.errors != null) {
                                for (var one of res.errors) {
                                    if (one.item == "json") {
                                        alert(one.msg);
                                    } else if (one.item == "api") {
                                        alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                    }
                                }
                            } else {
                                console.log(res.data.room_id);
                                let socket = new WebSocket(
                                    "wss://auction-sandbox.prozorro.sale/api/auctions/rooms/" + res.data.room_id + "/feed"
                                );

                                socket.onopen = function (e) {
                                    console.log("[open] Соединение установлено");
                                    console.log("Отправляем данные на сервер");
                                    socket.send("Hi, it`s polonex");
                                };

                                socket.onmessage = function (event) {
                                    console.log(`[message] Данные получены с сервера:`);
                                    console.log(JSON.parse(event.data));
                                    setPullData([...pulldata, JSON.parse(event.data)]);
                                };

                                socket.onclose = function (event) {
                                    if (event.wasClean) {
                                        console.log(`[close] Соединение закрыто чисто, код=${event.code} причина=${event.reason}`);
                                    } else {
                                        // например, сервер убил процесс или сеть недоступна
                                        // обычно в этом случае event.code 1006
                                        console.log("[close] Соединение прервано");
                                    }
                                };

                                socket.onerror = function (error) {
                                    console.log(`[error] ${error.message}`);
                                };
                            }
                        });
                    } else {
                        alert("ERROR: " + response.status + " - " + response.statusText);
                    }
                },
                function (error) {
                    alert(error.message); //=> String
                }
            );
        }
    }, [props.myPullAuctionOn]);

    function toTimestamp(strDate) {
        var datum = Date.parse(strDate);
        return datum / 1000;
    }

    React.useEffect(() => {
        console.log("PULL DATA IS");
        console.log(pulldata);
        if (pulldata[0] && pulldata[0].current_state == "sequential_round" && timecounter == 0) {
            setTimecounter(Number(pulldata[0].public_meta.bid_round_duration));
            setTimeout(function () {
                setTimecounter(0);
            }, 1000 * Number(pulldata[0].public_meta.bid_round_duration));
        }

        if (pulldata[0] && timecounter2 == 0) {
            var server_time = toTimestamp(pulldata[0].server_time);
            var timer = toTimestamp(pulldata[0].timer);
            var delta = Number(timer - server_time);

            setTimecounter2(delta);
            setTimeout(function () {
                setTimecounter2(0);
            }, 1000 * Number(delta));
        }
    }, [pulldata]);

    return (
        <div key={props.index} className={classes.root}>
            <Grid container direction="row" spacing={3} style={{ padding: "1em 2em" }}>
                <Grid sm={5} xs={12}>
                    <div className={classes.item_descr}>Назва</div>
                    <div className={classes.item_content}>
                        <Typography
                            noWrap={titleNoWrap}
                            onClick={() => {
                                setTitleNoWrap(!titleNoWrap);
                            }}
                            //component="p"
                            className={classes.title}
                        >
                            {props.data[props.index].title}
                        </Typography>
                    </div>
                    {/*<br />
                    <div className={classes.item_descr}>Організатор</div>
                    <div>{props.data[props.index].orgname}</div>*/}
                </Grid>
                <Grid sm={1} xs={12}></Grid>
                <Grid sm={2} xs={12}>
                    <div className={classes.item_descr}>Тип аукціону</div>
                    <div className={classes.item_content}>{TypeList[props.data[props.index].procurementMethodType]}</div>
                    <br />
                    <div className={classes.item_descr}>Ідентифікатор</div>
                    <div>{props.data[props.index].auctionID}</div>
                </Grid>
                <Grid sm={2} xs={12}>
                    <div className={classes.item_descr}>Стартова ціна</div>
                    <div className={classes.item_content}>
                        <div className={classes.price_wrap}>
                            <div className={classes.price_primary}>{props.data[props.index].valueAmount}</div>
                            <div className={classes.price_cur}>грн.</div>
                        </div>
                        {/*<div
                            className={classes.price_wrap}
                            style={{
                                display: props.data[props.index].price_discount != "" ? "block" : "none",
                            }}
                        >
                            <div className={classes.price_discount}>{props.data[props.index].price_discount}</div>
                            <div className={classes.price_secondary}>{props.data[props.index].price_secondary}</div>
                            <div className={classes.price_cur}>грн.</div>
                        </div>
                        <div
                            className={classes.price_wrap}
                            style={{
                                display: props.data[props.index].price_old != "" ? "block" : "none",
                            }}
                        >
                            <div className={classes.price_old}>{props.data[props.index].price_old}</div>
                            <div className={classes.price_cur}>грн.</div>
                        </div>*/}
                    </div>
                </Grid>
                <Grid sm={1} xs={12}>
                    <div className={classes.item_descr}>Статус</div>
                    <div className={classes.status_content}>
                        {StatusList[props.data[props.index].status]}
                        {/*<div className={classes.status_date}>
                            {props.data[props.index].status_date_start != "" ? "з " : ""}
                            <DateFormater period={props.data[props.index].status_date_start} />
                            <br />
                            {props.data[props.index].status_date_end != "" ? " по " : ""}
                            <DateFormater period={props.data[props.index].status_date_end} />
                        </div>*/}
                    </div>
                </Grid>
                <Grid sm={1} xs={12} style={{ textAlign: "right" }}>
                    <BtnSquare
                        size="small"
                        type="submit"
                        variant={props.data[props.index].isFav ? "contained" : "outlined"}
                        color="secondary"
                        className={classes.btn}
                    >
                        <StarBorderIcon />
                    </BtnSquare>
                    <div className={classes.btndivider}></div>
                    <BtnSquare
                        size="small"
                        type="submit"
                        variant="outlined"
                        color="primary"
                        className={classes.btn}
                        //onClick={() => {
                        //props.setPage("viewone");
                        //window.open("/site/cdb3/" + props.data[props.index].id);
                        //}}
                    >
                        <ArrowForwardIcon />
                    </BtnSquare>
                </Grid>
            </Grid>
        </div>
    );
}
