import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import BidForm from "./BidForm.js";
import BidDutchForm from "./BidDutchForm.js";
import BidDocs from "./BidDocs.js";
import Btn from "../components/Btn.js";
import AlertDialogSlide from "../components/AlertDialogSlide.js";
import Box from "@material-ui/core/Box";
import NumberFormat from "react-number-format";

import MuiAlert from "@material-ui/lab/Alert";

const useStyles = makeStyles((theme) => ({
    root: {
        paddingBottom: "1em",
    },
    input: {
        marginBottom: "1em",
    },
    bidinfo: {
        textAlign: "center",
        paddingBottom: "1em",
    },
    price_primary: {
        fontWeight: "bold",
        fontSize: "1.4em",
    },
    price_wrap: {
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        "& > *": {
            paddingRight: "0.5em",
        },
    },
    msg: { padding: "1em", color: "tomato", textAlign: "center" },
}));

const BidStatusList = {
    draft: {
        uk_UA: "Чернетка заяви",
        en_US: "Draft of bid",
    },
    active: {
        uk_UA: "Підтверджена заява",
        en_US: "Active bid",
    },
    inactive: {
        uk_UA: "Деактивована заява",
        en_US: "Inactive bid",
    },
    deleted: {
        uk_UA: "Видалена заява",
        en_US: "Deleted bid",
    },
};

export default function UserBid(props) {
    const classes = useStyles();
    const [deleteopen, setDeleteOpen] = React.useState(false);

    function handleDeleteAsk() {
        setDeleteOpen(true);
    }

    function handleDeleteAbort() {
        setDeleteOpen(false);
    }

    function handleTestRoom(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/procedures/" + props.data.auctionId + "/bid/" + props.userdata.id + "/room";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                status: "deleted",
            }),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function(res) {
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

                            socket.onopen = function(e) {
                                console.log("[open] Соединение установлено");
                                console.log("Отправляем данные на сервер");
                                socket.send("Hi, it`s polonex");
                            };

                            socket.onmessage = function(event) {
                                console.log(`[message] Данные получены с сервера:`);
                                console.log(JSON.parse(event.data));
                            };

                            socket.onclose = function(event) {
                                if (event.wasClean) {
                                    console.log(`[close] Соединение закрыто чисто, код=${event.code} причина=${event.reason}`);
                                } else {
                                    // например, сервер убил процесс или сеть недоступна
                                    // обычно в этом случае event.code 1006
                                    console.log("[close] Соединение прервано");
                                }
                            };

                            socket.onerror = function(error) {
                                console.log(`[error] ${error.message}`);
                            };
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

    function handleReactivate(e) {
        e.preventDefault();
        var method = "GET";
        var url = "/api/cdb3/procedures/" + props.id + "/bid/" + props.userdata.id + "/reactivate";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                }
                            }
                        } else {
                            alert("Ви успішно надіслали запит на повторну активацію пропозиції");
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

    function handleDelete(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/procedures/" + props.id + "/bid/" + props.userdata.id + "/cancell";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                status: "deleted",
            }),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                }
                            }
                        } else {
                            alert("Ваша пропозиція відмінена успішно");
                            setDeleteOpen(false);
                            props.DoUpdate();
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
            {props.userdata && Object.keys(props.userdata).length != 0 ? (
                <div>
                    {props.userdata.uzAgreementCheck == "failed" && <MuiAlert className={classes.alert} severity="info" elevation={0} variant="outlined">
                        УВАГА!
                        <br />
                        не знайдено діючого договору про надання послуг з організації перевезення вантажів залізничним транспортом. 
                        <br />
                        Будь ласка зверніться до Центру транспортної логістики для укладання договору
                        <br />
                        <a href="https://uz-cargo.uz.gov.ua/">https://uz-cargo.uz.gov.ua/</a>
                    </MuiAlert>}
                    {props.userdata.uzAgreementCheck == "not_verified" && <MuiAlert className={classes.alert} severity="info" elevation={0} variant="outlined">
                        Заяву активовано без перевірки діючого договору.
                    </MuiAlert>}
                    {props.userdata.uzAgreementCheck == "verified" && <MuiAlert className={classes.alert} severity="info" elevation={0} variant="outlined">
                        Заяву активовано після успішної перевірки діючого договору.
                    </MuiAlert>}
                    <div className={classes.bidinfo}>
                        <Box color="text.secondary">Ваша пропозиція</Box>
                        {props.userdata.value ? (
                            <div className={classes.price_wrap}>
                                <Box color="primary.main" className={classes.price_primary}>
                                    <NumberFormat
                                        value={props.userdata.value.amount}
                                        displayType={"text"}
                                        thousandSeparator={" "}
                                    //prefix={"$"}
                                    />
                                </Box>
                                Грн.
                            </div>
                        ) : (
                            ""
                        )}
                        {props.userdata.quantity && props.userdata.quantity != "" ? <div>{props.userdata.quantity} шт.</div> : ""}
                        <div>{props.userdata.status ? BidStatusList[props.userdata.status].uk_UA : "Чернетка заяви"}</div>
                    </div>

                    {props.userdata.participationUrl ? (
                        <div>
                            {/*<Btn variant="contained" color="secondary" onClick={handleTestRoom} fullWidth>
                            Test
                        </Btn>*/}
                            <Btn
                                variant="contained"
                                color="primary"
                                onClick={() => {
                                    window.open(props.userdata.participationUrl);
                                }}
                                fullWidth
                                style={{ marginBottom: "0.5em" }}
                            >
                                Взяти участь у аукціоні
                            </Btn>
                        </div>
                    ) : (
                        ""
                    )}

                    {props.userdata.status == "inactive" ? (
                        <div style={{ paddingBottom: "1em" }}>
                            <Btn variant="outlined" color="primary" onClick={handleReactivate} fullWidth>
                                Запит на реактивацію
                            </Btn>
                        </div>
                    ) : (
                        ""
                    )}

                    {props.data.status == "active_tendering" ||
                        (props.data.status == "active_auction" && props.data.sellingMethod.indexOf("dutch") != -1) ? (
                        <div>
                            {props.isPriority && props.userdata.status == "active" &&
                                <div className={classes.msg}>Ваша заява на участь отримала ознаку “Учасник з переважним правом”.</div>}
                            {props.data.sellingMethod.indexOf("dutch") == -1 ? (
                                <BidForm
                                    setOpenLoader={props.setOpenLoader}
                                    data={props.data}
                                    DoUpdate={props.DoUpdate}
                                    id={props.id}
                                    config={props.config}
                                    userdata={props.userdata}
                                />
                            ) : (
                                <BidDutchForm
                                    setOpenLoader={props.setOpenLoader}
                                    data={props.data}
                                    DoUpdate={props.DoUpdate}
                                    id={props.id}
                                    config={props.config}
                                    userdata={props.userdata}
                                />
                            )}
                            <BidDocs config={props.config} id={props.id} setOpenLoader={props.setOpenLoader} data={props.data} userdata={props.userdata} />
                            <AlertDialogSlide
                                open={deleteopen}
                                handleAbort={handleDeleteAbort}
                                handleConfirm={handleDelete}
                                msg="Підтвердіть будь ласка відміну пропозиції"
                            />
                            <Btn onClick={handleDeleteAsk} variant="outlined" color="secondary" fullWidth>
                                Відмінити пропозицію
                            </Btn>
                        </div>
                    ) : (
                        ""
                    )}
                </div>
            ) : props.data.status != "active_auction" ? (
                props.data.sellingMethod.indexOf("dutch") == -1 ? (
                    <BidForm
                        setOpenLoader={props.setOpenLoader}
                        data={props.data}
                        DoUpdate={props.DoUpdate}
                        id={props.id}
                        config={props.config}
                        userdata={props.userdata}
                    />
                ) : (
                    <BidDutchForm
                        setOpenLoader={props.setOpenLoader}
                        data={props.data}
                        DoUpdate={props.DoUpdate}
                        id={props.id}
                        config={props.config}
                        userdata={props.userdata}
                    />
                )
            ) : props.data.status == "active_auction" && props.data.sellingMethod.indexOf("dutch") != -1 ? (
                <BidDutchForm
                    setOpenLoader={props.setOpenLoader}
                    data={props.data}
                    DoUpdate={props.DoUpdate}
                    id={props.id}
                    config={props.config}
                    userdata={props.userdata}
                />
            ) : (
                <div></div>
            )}
        </div>
    );
}
