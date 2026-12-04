import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import BidForm from "./BidForm.js";
import BidDocs from "./BidDocs.js";
import Btn from "../components/Btn.js";
import AlertDialogSlide from "../components/AlertDialogSlide.js";
import Box from "@material-ui/core/Box";

import UserBidDocEditForm from "./UserBidDocEditForm.js";

const today = new Date();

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
    deleted: {
        uk_UA: "Видалена заява",
        en_US: "Deleted bid",
    },
};

const AwardStatusList = {
    pending_waiting: {
        uk_UA: "Очікується рішення",
        en_US: "",
    },
    pending_admission: {
        uk_UA: "Очікується рішення про викуп",
        en_US: "Redemption decision waiting",
    },
    pending_payment: {
        uk_UA: "Очікується оплата",
        en_US: "Payment expecting",
    },
    pending: {
        uk_UA: "Очікується протокол",
        en_US: "Signing protocol",
    },
    active: {
        uk_UA: "Переможець. Очікується завершення аукціону",
        en_US: "Protocol signed",
    },
    unsuccessful: {
        uk_UA: "Дискваліфіковано",
        en_US: "Award disqualified",
    },
    cancelled: {
        uk_UA: "Учасник не став переможцем",
        en_US: "Award disqualified",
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

export default function UserAward(props) {
    const classes = useStyles();
    const [deleteopen, setDeleteOpen] = React.useState(false);
    const [deleteid, setDeleteId] = React.useState(0);

    const genStatusName = (str) => {
        var res = "";

        const procedureTypeList = [
            "renewables",
            "subsoil-english",
            "subsoil-dutch",
            "timber-english",
            "timber-multiAwards",
            "railwayCargo-english",
            "railwayCargo-dutch",
            "dgf-english",
            "dgf-dutch",
            "basicSell-english",
            "basicSell-dutch",
            "legitimatePropertyLease-english",
            "legitimatePropertyLease-dutch",
            "legitimatePropertyLease-priorityEnglish",
            "landRental-english",
            "landSell-english",
            "landSell-priorityEnglish",
            "arrestedAssets-english",
            "alienation-english",
            "commercialSell-english",
            "commercialSell-dutch",
            "bankRuptcy-english",
            "bankRuptcy-dutch",
        ];

        procedureTypeList.map((index) => {
            console.log(index);
        });

        /*if (props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1) {
            res = legitimatePropertyLeaseCancellationReasonList[str] ? legitimatePropertyLeaseCancellationReasonList[str].uk_UA : str;
        } else if (props.data.sellingMethod.indexOf("subsoil") != -1) {
            res = CancellationReasonListSubsoil[str] ? CancellationReasonListSubsoil[str].uk_UA : str;
        } else {
            res = str;
        }*/
        return res;
    };

    const waitingPeriodEnd = () => {
        var now = new Date();
        if (props.data.waitingPeriod != undefined && now.toISOString() < props.data.waitingPeriod.endDate) {
            return true;
        }
        return false;
    };

    function handleDeleteAsk(id) {
        setDeleteOpen(true);
        setDeleteId(id);
    }

    function handleDeleteAbort() {
        setDeleteOpen(false);
        setDeleteId(0);
    }

    function handleDelete(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/procedures/" + props.id + "/bid/" + props.userdata.id + "/award/" + deleteid + "/cancell";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                status: "cancelled",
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
                            console.log(res.errors);
                        } else {
                            alert("Ви успішно відмовились від очікування");
                            setDeleteOpen(false);
                            setDeleteId(0);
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
                    {Object.keys(props.data.awards).map((index) => {
                        if (props.data.awards[index].bidId == props.userdata.id) {
                            return (
                                <div key={index}>
                                    <div className={classes.bidinfo}>
                                        <Box color="text.secondary">Ваша пропозиція</Box>
                                        <div className={classes.price_wrap}>
                                            <Box color="primary.main" className={classes.price_primary}>
                                                {props.data.awards[index].value.amount}
                                            </Box>
                                            Грн.
                                        </div>
                                        <div>{AwardStatusList[props.data.awards[index].status].uk_UA}</div>
                                        <div>{props.data.awards[index].statusA}</div>
                                        {props.data.awards[index].verificationPeriod &&
                                            props.data.awards[index].verificationPeriod.endDate != "" ? (
                                            <div>
                                                <div>до</div>
                                                <div>
                                                    <DateFormater period={props.data.awards[index].verificationPeriod.endDate} />
                                                </div>
                                            </div>
                                        ) : (
                                            ""
                                        )}
                                    </div>
                                    {props.data.awards[index].status == "pending" ||
                                        (props.data.sellingMethod.indexOf("dgf") != -1 && props.data.awards[index].status == "active") ? (
                                        props.data.awards[index].verificationPeriod == undefined ||
                                            props.data.awards[index].verificationPeriod.endDate > today.toISOString() ||
                                            props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
                                            props.data.sellingMethod.indexOf("largePrivatization") != -1 ? (
                                            <UserBidDocEditForm
                                                setOpenLoader={props.setOpenLoader}
                                                id={props.id}
                                                data={props.data}
                                                DoUpdate={props.DoUpdate}
                                                config={props.config}
                                                userdata={props.userdata}
                                            />
                                        ) : (
                                            <div style={{ padding: "0.5em", textAlign: "center" }}>
                                                {"Період підписання протоколу завершено"}
                                            </div>
                                        )
                                    ) : (
                                        ""
                                    )}
                                    {props.data.awards[index].status == "pending_waiting" &&
                                        props.data.sellingMethod.indexOf("simpleSell-withoutAuction") == -1 &&
                                        props.data.sellingMethod.indexOf("sanctionedAssets") == -1 &&
                                        props.data.sellingMethod.indexOf("smallPrivatization") == -1 &&
                                        (props.data.sellingMethod.indexOf("nonperformingLoans") == -1 ||
                                            (props.data.sellingMethod.indexOf("nonperformingLoans") != -1 &&
                                                props.data.waitingPeriod != undefined &&
                                                !waitingPeriodEnd())) &&
                                        props.data.sellingMethod.indexOf("subsoil-english") == -1 ? (
                                        <div>
                                            <AlertDialogSlide
                                                open={deleteopen}
                                                handleAbort={handleDeleteAbort}
                                                handleConfirm={handleDelete}
                                                msg="Підтвердіть будь ласка відмову від очікування"
                                            />
                                            {(props.data.sellingMethod.indexOf("armaProperty") == -1
                                                || props.data.sellingMethod.indexOf("armaProperty") != -1
                                                && props.data.awards[0].status == "active")
                                                && <Btn
                                                    style={{marginBottom: "1em"}}
                                                    onClick={handleDeleteAsk.bind(this, props.data.awards[index].id)}
                                                    variant="outlined"
                                                    color="secondary"
                                                    fullWidth
                                                >
                                                    Відмовитись від очікування
                                                </Btn>}
                                        </div>
                                    ) : (
                                        ""
                                    )}

                                    <BidDocs
                                        config={props.config}
                                        id={props.id}
                                        setOpenLoader={props.setOpenLoader}
                                        userdata={props.userdata}
                                        data={props.data}
                                    />
                                </div>
                            );
                        }
                    })}
                </div>
            ) : (
                <div></div>
            )}
        </div>
    );
}
