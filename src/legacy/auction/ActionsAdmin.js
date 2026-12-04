import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import CircularProgress from "@material-ui/core/CircularProgress";

import AlertDialogSlide from "../components/AlertDialogSlide.js";
import Btn from "../components/Btn.js";

import DocEditFormAward from "./DocEditFormAward.js";
import DocEditFormAwardWA from "./DocEditFormAwardWA.js";

import BtnWithDialog from "../components/BtnWithDialog.js";

import DocEditFormContractSecurityPayment from "./DocEditFormContractSecurityPayment.js";

import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';

import writtenNumber from 'written-number';

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
    btn: { marginBottom: "1em" },
}));

function BankRuptcyBtns(props) {
    const classes = useStyles();
    const [datachange, setDataChange] = React.useState(0);
    const [userdataloaded, setUserDataLoaded] = React.useState(false);
    const [rdata, setRdata] = React.useState();
    const [confirmopen, setConfirmOpen] = React.useState(false);


    const handleConfirmOpen = () => {
        setConfirmOpen(true);
    };
    const handleConfirmAbort = () => {
        setConfirmOpen(false);
    };

    const hasProtocol = () => {
        for (var i in props.data.awards) {
            if (props.data.awards[i].status == "pending") {
                for (var ii in props.data.awards[i].documents) {
                    if (props.data.awards[i].documents[ii].documentType == "auctionProtocol") {
                        return true;
                    }
                }
            }
        }
        return false;
    };

    const handleConfirm = (aid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + aid + "/status";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                status: "pending_payment",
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
                            console.log(res.error);
                        } else {
                            alert("Протокол підтверджено успішно");
                            window.location.reload();
                            //props.DoUpdate();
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
    };


    React.useEffect(() => {
        setUserDataLoaded(false);
        fetch("/api/cdb3/procedures/" + props.id + "/getrdata", {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            console.log(res.errors);
                            setRdata({});
                        } else {
                            setRdata(res.data);
                        }
                        setUserDataLoaded(true);
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message);
            }
        );
    }, [datachange]);

    return (
        <div>
            {userdataloaded ? (
                <div>
                    {Object.keys(props.data.awards).map((index) => {
                        return (
                            <div key={index}>
                                {/*//<Award award={props.data.awards[index]} />*/}
                                {props.data.awards[index].status == "pending" ? (
                                    <div>
                                        <AlertDialogSlide
                                            open={confirmopen}
                                            handleAbort={handleConfirmAbort}
                                            handleConfirm={handleConfirm.bind(this, props.data.awards[index].id)}
                                            msg="Підтвердіть будь ласка затвердження протоколу"
                                        />
                                        {/*rdata.B ?
                                            <DocEditFormAward
                                                setOpenLoader={props.setOpenLoader}
                                                id={props.data.ID}
                                                aid={props.data.awards[index].id}
                                                DoUpdate={props.DoUpdate}
                                                config={props.config}
                                                documents={props.data.awards[index].documents}
                                            />
                                            : ""*/}

                                        <DocEditFormAward
                                            setOpenLoader={props.setOpenLoader}
                                            id={props.id}
                                            aid={props.data.awards[index].id}
                                            DoUpdate={props.DoUpdate}
                                            config={props.config}
                                            data={props.data}
                                            documents={props.data.awards[index].documents}
                                        />
                                        {hasProtocol() && rdata.P ? (
                                            <div>
                                                <Btn
                                                    className={classes.btn}
                                                    variant="outlined"
                                                    color="primary"
                                                    onClick={handleConfirmOpen}
                                                    fullWidth
                                                >
                                                    Протокол затверджено
                                                </Btn>
                                            </div>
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
            ) : (
                <CircularProgress color="inherit" size={20} />
            )}
        </div>
    );
}

function BankRuptcyWABtns(props) {
    const classes = useStyles();
    const [datachange, setDataChange] = React.useState(0);
    const [userdataloaded, setUserDataLoaded] = React.useState(false);
    const [rdata, setRdata] = React.useState();
    const [confirmopen, setConfirmOpen] = React.useState(false);

    const handleConfirmOpen = () => {
        setConfirmOpen(true);
    };
    const handleConfirmAbort = () => {
        setConfirmOpen(false);
    };

    const hasProtocolWA = () => {
        for (var i in props.data.awards) {
            if (props.data.awards[i].status == "pending") {
                for (var ii in props.data.awards[i].documents) {
                    if (props.data.awards[i].documents[ii].documentType == "saleProtocol") {
                        return true;
                    }
                }
            }
        }
        return false;
    };

    const handleConfirm = (aid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.data.ID + "/award/" + aid + "/status";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                status: "active",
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
                            console.log(res.error);
                        } else {
                            alert("Протокол підтверджено успішно");
                            window.location.reload();
                            //props.DoUpdate();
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
    };

    React.useEffect(() => {
        setUserDataLoaded(false);
        fetch("/api/cdb3/procedures/" + props.data.ID + "/getrdata", {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            console.log(res.errors);
                            setRdata({});
                        } else {
                            setRdata(res.data);
                        }
                        setUserDataLoaded(true);
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message);
            }
        );
    }, [datachange]);

    return (
        <div>
            {userdataloaded ? (
                <div>
                    {Object.keys(props.data.awards).map((index) => {
                        return (
                            <div key={index}>
                                {/*//<Award award={props.data.awards[index]} />*/}
                                {props.data.awards[index].status == "pending" ? (
                                    <div>
                                        <AlertDialogSlide
                                            open={confirmopen}
                                            handleAbort={handleConfirmAbort}
                                            handleConfirm={handleConfirm.bind(this, props.data.awards[index].id)}
                                            msg="Підтвердіть будь ласка затвердження протоколу"
                                        />
                                        {/*rdata.B ?
                                            <DocEditFormAward
                                                setOpenLoader={props.setOpenLoader}
                                                id={props.data.ID}
                                                aid={props.data.awards[index].id}
                                                DoUpdate={props.DoUpdate}
                                                config={props.config}
                                                documents={props.data.awards[index].documents}
                                            />
                                            : ""*/}

                                        <DocEditFormAwardWA
                                            setOpenLoader={props.setOpenLoader}
                                            id={props.data.ID}
                                            aid={props.data.awards[index].id}
                                            DoUpdate={props.DoUpdate}
                                            config={props.config}
                                            documents={props.data.awards[index].documents}
                                        />
                                        {hasProtocolWA() && rdata.P ? (
                                            <div>
                                                <Btn
                                                    className={classes.btn}
                                                    variant="outlined"
                                                    color="primary"
                                                    onClick={handleConfirmOpen}
                                                    fullWidth
                                                >
                                                    Протокол затверджено
                                                </Btn>
                                            </div>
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
            ) : (
                <CircularProgress color="inherit" size={20} />
            )}
        </div>
    );
}

export default function ActionsAdmin(props) {
    const classes = useStyles();

    const [url, setUrl] = React.useState("");
    const [anchorEl, setAnchorEl] = React.useState(null);

    const handleConfirmPaymentSP = (aid, bid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + aid + "/admin/" + bid;

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                participationPayment: true,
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
                            console.log(res.error);
                        } else {
                            alert("Оплату підтверджено успішно");
                            window.location.reload();
                            //props.DoUpdate();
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
    };

    const handleSaveConfirm = (cid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/contract/" + cid + "/adminchange";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                securityPaymentConfirmation: true,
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
                            console.log(res.error);
                        } else {
                            alert("Оплату підтверджено успішно");
                            window.location.reload();
                            //props.DoUpdate();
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
    };

    //const preventDefault = (event) => event.preventDefault();
    return (
        <div className={classes.root}>
            {props.data.status == "active_tendering" || props.data.status == "active_auction" ? (
                <div>
                    <Menu
                        id="simple-menu"
                        anchorEl={anchorEl}
                        keepMounted
                        open={Boolean(anchorEl)}
                        onClose={() => setAnchorEl(null)}
                    >
                        <MenuItem onClick={() => {
                            var tmpurl = url;
                            tmpurl = tmpurl + "&iban=UA023052990000026009046230935";
                            tmpurl = tmpurl + '&bankname=АТ "КБ «ПриватБанк»';
                            setAnchorEl(null);
                            window.open(tmpurl);
                        }}>Приватбанк</MenuItem>
                        <MenuItem onClick={() => {
                            var tmpurl = url;
                            tmpurl = tmpurl + "&iban=UA933348510000000026000159751";
                            tmpurl = tmpurl + '&bankname=АТ «ПУМБ»';
                            setAnchorEl(null);
                            window.open(tmpurl);
                        }}>ПУМБ</MenuItem>
                    </Menu>
                    {props.data.registrationFee && props.data.registrationFee.amount != 0 ? (
                        <Btn
                            variant="outlined"
                            color="default"
                            style={{ marginBottom: "0.5em" }}
                            fullWidth
                            onClick={(e) => {
                                var amount = props.data.registrationFee.amount;

                                if (
                                    props.data.sellingMethod.indexOf("landRental") != -1
                                    || props.data.sellingMethod.indexOf("landSell") != -1
                                    || props.data.sellingMethod.indexOf("landArrested") != -1
                                    || props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1
                                ) {
                                    amount = 864.7
                                }

                                if (
                                    props.data.sellingMethod.indexOf("smallPrivatization") != -1
                                ) {
                                    amount = 1729.4
                                }

                                const [hryvnias, kopecks] = amount.toFixed(2).split('.');
                                const amountText = `${amount} (${writtenNumber(parseInt(hryvnias), { lang: 'uk' })} грн. ${writtenNumber(parseInt(kopecks), { lang: 'uk' })} коп.)`;

                                var tmpurl =
                                    "/api/cdb3/gen-reg-bill-cdb3?auctionID=" +
                                    props.data.auctionId +
                                    "&regFee=" +
                                    amountText +
                                        "&token=" +
                                        props.config.PROUSERTOCKEN;
                                if (
                                    props.data.sellingMethod.indexOf("landRental") != -1
                                    || props.data.sellingMethod.indexOf("landSell") != -1
                                    || props.data.sellingMethod.indexOf("landArrested") != -1
                                ) {
                                    tmpurl = tmpurl + "&iban=UA303052990000026000006226870";
                                }
                                if (
                                    props.data.sellingMethod.indexOf("railwayCargo") != -1
                                    || props.data.sellingMethod.indexOf("landRental") != -1
                                    || props.data.sellingMethod.indexOf("landSell") != -1
                                    || props.data.sellingMethod.indexOf("landArrested") != -1
                                    || props.data.sellingMethod.indexOf("commercialSell") != -1
                                    || props.data.sellingMethod.indexOf("basicSell") != -1
                                    || props.data.sellingMethod.indexOf("commercialPropertyLease") != -1
                                    || props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1
                                    || props.data.sellingMethod.indexOf("alienation") != -1
                                    || props.data.sellingMethod.indexOf("armaProperty") != -1
                                ) {
                                    tmpurl = tmpurl + "&pdv=1";
                                }
                                setUrl(tmpurl);

                                if (
                                    props.data.sellingMethod.indexOf("landRental") != -1
                                    || props.data.sellingMethod.indexOf("landSell") != -1
                                    || props.data.sellingMethod.indexOf("landArrested") != -1
                                ) {
                                    window.open(tmpurl);
                                } else {
                                    setAnchorEl(e.currentTarget);
                                }
                            }}
                        >
                            Оплатити реєстраційний внесок
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.data.guarantee && props.data.guarantee.amount != 0 ? (
                        <Btn
                            variant="outlined"
                            color="default"
                            style={{ marginBottom: "0.5em" }}
                            fullWidth
                            onClick={(e) => {
                                const amount = props.data.guarantee.amount;
                                const [hryvnias, kopecks] = amount.toFixed(2).split('.');
                                const amountText = `${amount} (${writtenNumber(parseInt(hryvnias), { lang: 'uk' })} грн. ${writtenNumber(parseInt(kopecks), { lang: 'uk' })} коп.)`;
                                var tmpurl =
                                    "/api/cdb3/gen-bill-cdb3?auctionID=" +
                                    props.data.auctionId +
                                    "&sum=" +
                                    amountText +
                                        "&token=" +
                                        props.config.PROUSERTOCKEN;

                                setUrl(tmpurl);

                                if (
                                    props.data.sellingMethod.indexOf("landRental") != -1
                                    || props.data.sellingMethod.indexOf("landSell") != -1
                                    || props.data.sellingMethod.indexOf("landArrested") != -1
                                ) {
                                    window.open(tmpurl);
                                } else {
                                    setAnchorEl(e.currentTarget);
                                }
                            }}
                        >
                            Оплатити гарантійний внесок
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.data.currentTenantGuaranteeFee && props.data.currentTenantGuaranteeFee.amount != 0 ? (
                        <Btn
                            variant="outlined"
                            color="default"
                            style={{ marginBottom: "0.5em" }}
                            fullWidth
                            onClick={(e) => {
                                var tmpurl =
                                    "/api/cdb3/gen-bill-cdb3?auctionID=" +
                                    props.data.auctionId +
                                    "&sum=" +
                                    props.data.currentTenantGuaranteeFee.amount +
                                    "&user_id=" +
                                    props.config.PROUSERID +
                                        "&token=" +
                                        props.config.PROUSERTOCKEN;

                                setUrl(tmpurl);

                                if (
                                    props.data.sellingMethod.indexOf("landRental") != -1
                                    || props.data.sellingMethod.indexOf("landSell") != -1
                                    || props.data.sellingMethod.indexOf("landArrested") != -1
                                ) {
                                    window.open(tmpurl);
                                } else {
                                    setAnchorEl(e.currentTarget);
                                }
                            }}
                        >
                            Оплатити гарантійний внекок чинного орендаря
                        </Btn>
                    ) : (
                        ""
                    )}
                </div>
            ) : (
                <div></div>
            )}

            {props.data.status == "active_qualification" && props.data.sellingMethod.indexOf("bankRuptcy") != -1 ? (
                <BankRuptcyBtns id={props.id} data={props.data} config={props.config} DoUpdate={props.DoUpdate} setOpenLoader={props.setOpenLoader} />
            ) : (
                ""
            )}

            {props.data.status == "active_awarded" && (props.data.sellingMethod.indexOf("landArrested-english") != -1 || props.data.sellingMethod.indexOf("landArrested-priorityEnglish") != -1) &&
                Object.keys(props.data.contracts).map((cindex) => {
                    return (
                        <div key={cindex}>
                            {!props.data.contracts[cindex].securityPaymentConfirmation &&
                                <div index={cindex}>
                                    <DocEditFormContractSecurityPayment
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        cid={props.data.contracts[cindex].id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        documents={props.data.contracts[cindex].documents}
                                    />
                                    <BtnWithDialog
                                        handleConfirm={handleSaveConfirm.bind(
                                            this,
                                            props.data.contracts[cindex].id
                                        )}
                                        dialogtitle="Підтвердження сплати забезпечувального платежу"
                                        btntitle="Підтвердження сплати забезпечувального платежу"
                                        variant="outlined"
                                        color="primary"
                                        fullWidth={true}
                                    />
                                </div>
                                /*<SecurityPaymentConfirmForm
                                    data={props.data}
                                    setOpenLoader={props.setOpenLoader}
                                    id={props.id}
                                    DoUpdate={props.DoUpdate}
                                    config={props.config}
                                    cid={props.data.contracts[cindex].id}
                                />*/
                            }
                        </div>
                    );
                })}

            {(props.data.status == "pending_payment" || props.data.status == "active_awarded") &&
                (props.data.sellingMethod.indexOf("sanctionedAssets") != -1)
                ? Object.keys(props.data.awards).map((index) => {
                    if (props.data.awards[index].status == "pending_payment" || props.data.awards[index].status == "active") {
                        return (
                            <div key={index}>
                                <BtnWithDialog
                                    handleConfirm={handleConfirmPaymentSP.bind(
                                        this,
                                        props.data.awards[index].id,
                                        props.data.awards[index].bidId
                                    )}
                                    dialogtitle="Підтвердження оплати"
                                    btntitle="Оплата отримана"
                                    variant="outlined"
                                    color="primary"
                                    fullWidth={true}
                                />
                            </div>
                        );
                    }
                })
                : ""}


            {props.data.status == "pending_payment" &&
                (props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
                    props.data.sellingMethod.indexOf("largePrivatization") != -1
                )
                ? Object.keys(props.data.awards).map((index) => {
                    if (props.data.awards[index].status == "pending_payment") {
                        return (
                            <div key={index}>
                                <BtnWithDialog
                                    handleConfirm={handleConfirmPaymentSP.bind(
                                        this,
                                        props.data.awards[index].id,
                                        props.data.awards[index].bidId
                                    )}
                                    dialogtitle="Підтвердження оплати"
                                    btntitle="Оплата отримана"
                                    variant="outlined"
                                    color="primary"
                                    fullWidth={true}
                                />
                            </div>
                        );
                    }
                })
                : ""}

            {/*props.data.status == "active_awarded" && props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") != -1
                ?
                <BankRuptcyWABtns
                    data={props.data}
                    config={props.config}
                    DoUpdate={props.DoUpdate}
                    setOpenLoader={props.setOpenLoader}
                />
                : ""
            */}
        </div>
    );
}
