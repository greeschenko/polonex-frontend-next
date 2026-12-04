import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../components/Btn.js";
import CancellationForm from "./CancellationForm.js";
import DurEditForm from "./DurEditForm.js";
import PostCancellationForm from "./PostCancellationForm.js";
import CancellationFormWA from "./CancellationFormWA.js";
import DocEditForm from "./DocEditForm.js";
import DocEditFormTimber from "./DocEditFormTimber.js";
import DocEditFormLPLease from "./legitimatePropertyLease/DocEditFormLPLease.js";
import DocEditFormLandRental from "./landRental/DocEditForm.js";
import DocEditFormBasicSell from "./basicSell/DocEditForm.js";
import DocEditFormAPE from "./armaProperty/DocEditForm.js";
import DocEditFormSimpleSell from "./simpleSellWA/DocEditForm.js";
import DocEditFormCommercialSell from "./commercialSell/DocEditForm.js";
import DocEditFormSubsoil from "./subsoil/DocEditForm.js";
import DocEditFormBankRuptcy from "./bankRuptcy/DocEditForm.js";
import DocEditFormBankRuptcyWA from "./bankRuptcy/DocEditFormWA.js";
import DocEditFormRegulationsPropertyLease from "./regulationsPropertyLease/DocEditForm.js";
import DocEditFormCL from "./commercialPropertyLease/DocEditForm.js";
import DocEditFormSP from "./smallPrivatization/DocEditForm.js";
import DocEditFormLP from "./largePrivatization/DocEditForm.js";
import DocEditFormNL from "./nonperformingLoans/DocEditForm.js";
import DocEditFormSAE from "./sanctionedAssets-english/DocEditForm.js";
import Box from "@material-ui/core/Box";

import AlertDialogSlide from "../components/AlertDialogSlide.js";
import BtnWithDialog from "../components/BtnWithDialog.js";
import DocEditFormAward from "./DocEditFormAward.js";
import DocEditFormAwardContract from "./DocEditFormAwardContract.js";
import DocEditFormAwardWA from "./DocEditFormAwardWA.js";
import DocEditFormAwardDisqualify from "./DocEditFormAwardDisqualify.js";
import DocEditFormAwardPayment from "./DocEditFormAwardPayment.js";
import DisqualifyForm from "./DisqualifyForm.js";
import RejectionForm from "./RejectionForm.js";
import DocEditFormContract from "./DocEditFormContract.js";
import DocEditFormContractPayment from "./DocEditFormContractPayment.js";
import DocEditFormContractPaymentNL from "./DocEditFormContractPaymentNL.js";
import ContractSignForm from "./ContractSignForm.js";
import ContractPreSignForm from "./ContractPreSignForm.js";
import PaymentConfirmForm from "./landRental/PaymentConfirmForm.js";
import PaymentConfirmFormSubsoil from "./subsoil/PaymentConfirmForm.js";
import PaymentConfirmFormNL from "./nonperformingLoans/PaymentConfirmForm.js";

import ContractReadyForm from "./armaProperty/ContractReadyForm.js";

import ProlongationsForm from "./nonperformingLoans/ProlongationsForm.js";
import СontractConfirmTermsDone from "./subsoil/СontractConfirmTermsDone.js";

import DocEditFormContractProtocol from "./DocEditFormContractProtocol.js";

import MuiAlert from "@material-ui/lab/Alert";

import Tooltip from "@material-ui/core/Tooltip";

import CurrentTenantGuaranteeFeeUpdate from "./CurrentTenantGuaranteeFeeUpdate.js";

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
    btn: { marginBottom: "1em" },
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

const AwardDocListSP = {
    auctionProtocol: {
        uk_UA: "Протокол про результати електронного аукціону",
        en_US: "Auction protocol",
    },
    rejectionProtocol: {
        uk_UA: "Рішення про відмову у затвердженні протоколу або договору",
        en_US: "Rejection protocol",
    },
    act: {
        uk_UA: "Акт про відмову переможця",
        en_US: "Refusal act",
    },
    redemptionDecision: {
        uk_UA: "Рішення про приватизацію шляхом викупу",
        en_US: "Redemption Decision",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
    },
};

const AwardDocListAPEOne = {
    "auctionProtocol": {
        "uk_UA": "Протокол про результати електронного аукціону",
        "en_US": "Auction protocol"
    },
    "rejectionProtocol": {
        "uk_UA": "Рішення Організатора про відмову (дискваліфікацію)",
        "en_US": "Rejection protocol"
    },
    "act": {
        "uk_UA": "Акт про відмову переможця",
        "en_US": "Refusal act"
    },
    "assetNotice": {
        "uk_UA": "Рішення про реалізацію",
        "en_US": "Basis of sale"
    },
    "digitalSignature": {
        "uk_UA": "Цифровий підпис",
        "en_US": "Digital signature"
    }
};

const AwardStatusList = {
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
};

function Award(props) {
    const classes = useStyles();
    return (
        <div>
            <Box color="text.secondary">Переможець</Box>
            <div className={classes.price_wrap}>
                <Box color="primary.main" className={classes.price_primary}>
                    {props.award.value.amount}
                </Box>
                Грн.
            </div>
            <div>{AwardStatusList[props.award.status].uk_UA}</div>
        </div>
    );
}

export default function ActionsOrg(props) {
    const classes = useStyles();
    const [confirmopen, setConfirmOpen] = React.useState(false);
    const [confirmpaymentopen, setConfirmPaymentOpen] = React.useState(false);
    const [completeopen, setCompleteOpen] = React.useState(false);
    //const preventDefault = (event) => event.preventDefault();
    //
    //
    const handleConfirmPaymentOpen = () => {
        setConfirmPaymentOpen(true);
    };
    const handleConfirmPaymentAbort = () => {
        setConfirmPaymentOpen(false);
    };

    const handleConfirmOpen = () => {
        setConfirmOpen(true);
    };
    const handleConfirmAbort = () => {
        setConfirmOpen(false);
    };
    const handleConfirmContractAfterPeyment = (cid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/contract/" + cid + "/statuschange";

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
                            if (props.data.sellingMethod.indexOf("landArrested") == -1) {
                                alert("Договір підтверджено успішно!");
                            } else {
                                alert("Акт/Договір підтверджено успішно!");
                            }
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
    };

    const handleWaitingPeriodEnd = () => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/patchall/" + props.id;

        props.setOpenLoader(true);

        var d = new Date();

        fetch(url, {
            method: method,
            body: JSON.stringify({
                waitingPeriod: { endDate: d.toISOString() },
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
                                    /*if (one.msg.indexOf("Cannot be <= procedure.qualificationPeriod.endDate") != -1) {
                                        const name = "prolongationTerm";
                                        const updatePath = name.split(".");
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: "Строк пролонгації не може бути меньшим чи ріним дати закінчення періода кваліфікації",
                                        });
                                    } else {*/
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                    /*}*/
                                } else {
                                    console.log("ERR", one);
                                }
                            }
                        } else {
                            alert("Період очікування завершено успішно");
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

    const handleConfirmPartPayment = (aid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + aid;

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                isPartiallyPaid: true,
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
                            alert("Часткову оплату підтверджено успішно");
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

    const handleConfirmRedemption = (aid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + aid;

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                status: "pending",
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
                            handleConfirmContract(aid);
                            alert("Рішення про викуп опубліковано успішно");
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

    const handleConfirmPaymentSP = (aid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + aid + "/status";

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

    const handleConfirmPaymentSA = (aid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + aid;

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                paymentReceived: true,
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

    const handleConfirmWinnerSA = (aid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + aid + "/status";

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
                            alert("Переможця підтверджено успішно");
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

    const handleConfirm = (aid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + aid + "/status";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                status:
                    props.data.sellingMethod.indexOf("smallPrivatization") == -1 &&
                        props.data.sellingMethod.indexOf("largePrivatization") == -1 &&
                        props.data.sellingMethod.indexOf("sanctionedAssets") == -1
                        ? "active"
                        : "pending_payment",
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
                            alert("Підтверджено успішно");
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

    const handleConfirmContract = (aid) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + aid + "/status";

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
    };

    const hasProtocolLAW = () => {
        var c = 0;
        for (var i in props.data.awards) {
            if (props.data.awards[i].status == "pending") {
                for (var ii in props.data.awards[i].documents) {
                    if (props.data.awards[i].documents[ii].documentType == "auctionProtocol" ||
                        props.data.awards[i].documents[ii].documentType == "contractSigned"
                    ) {
                        c++;
                    }
                }
            }
        }

        if (c == 2) {
            return true;
        }
        return false;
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

    const hasProtocolInContract = () => {
        for (var i in props.data.contracts) {
            if (props.data.contracts[i].status == "pending") {
                for (var ii in props.data.contracts[i].documents) {
                    if (props.data.contracts[i].documents[ii].documentType == "auctionProtocol") {
                        return true;
                    }
                }
            }
        }
        return false;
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

    const hasDisDocs = (i) => {
        for (var ii in props.data.awards[i].documents) {
            if (
                props.data.awards[i].documents[ii].documentType == "rejectionProtocol" ||
                props.data.awards[i].documents[ii].documentType == "act"
            ) {
                return true;
            }
        }
        return false;
    };

    const hasFullPaymentDocs = (i) => {
        for (var ii in props.data.awards[i].documents) {
            if (props.data.awards[i].documents[ii].documentType == "paymentInformation") {
                return true;
            }
        }
        return false;
    };

    const hasRedemptionDecision = (i) => {
        for (var ii in props.data.awards[i].documents) {
            if (props.data.awards[i].documents[ii].documentType == "redemptionDecision") {
                return true;
            }
        }
        return false;
    };

    const hasPartPaymentDocs = (i) => {
        for (var ii in props.data.awards[i].documents) {
            if (props.data.awards[i].documents[ii].documentType == "partialPayment") {
                return true;
            }
        }
        return false;
    };

    const hasClarifications = () => {
        for (var ii in props.data.documents) {
            console.log([props.data.documents[ii].documentType, props.data.dateModified, props.data.documents[ii].dateModified]);
            if (
                props.data.documents[ii].documentType == "clarifications" &&
                props.data.dateModified.substring(0, 18) <= props.data.documents[ii].dateModified.substring(0, 18)
            ) {
                return true;
            }
        }
        return false;
    };

    const isAuction = () => {
        var nowtime = new Date();

        if (
            props.data.status == "active_auction" ||
            (props.data.auctionPeriod &&
                props.data.auctionPeriod.startDate < nowtime.toISOString() &&
                (!props.data.qualificationPeriod ||
                    (props.data.qualificationPeriod && props.data.qualificationPeriod.startDate > nowtime.toISOString())))
        ) {
            return true;
        }
        return false;
    };

    const handleCompleteOpen = () => {
        setCompleteOpen(true);
    };
    const handleCompleteAbort = () => {
        setCompleteOpen(false);
    };
    const handleComplete = () => {
        var method = "POST";
        var url = "/api/cdb3/procedures/" + props.id + "/complete";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            //body: JSON.stringify({
            //status: "complete",
            //}),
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
                            alert("Аукціон завершено успішно");
                            window.location.reload();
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

    function handleSaveDraft(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/procedures/drafts";

        fetch(url, {
            method: method,
            body: JSON.stringify(props.userdata),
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
                        } else {
                            console.log(res);
                            alert("Чернетку успішно збережено");
                            props.setPage("drafts");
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

    function handleSaveNextDraft(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/procedures/drafts";

        var tmpdata = props.userdata;
        tmpdata.tenderAttempts = props.userdata.tenderAttempts + 1;
        tmpdata.previousAuctionId = props.data.auctionId;

        fetch(url, {
            method: method,
            body: JSON.stringify(tmpdata),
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
                        } else {
                            console.log(res);
                            alert("Чернетку успішно збережено");
                            props.setPage("drafts");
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

    function handleSaveNextDutchDraft(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/procedures/drafts";

        var tmpdata = props.userdata;
        tmpdata.tenderAttempts = props.userdata.tenderAttempts + 1;
        tmpdata.previousAuctionId = props.data.auctionId;
        tmpdata.sellingMethod = props.userdata.sellingMethod
        tmpdata.sellingMethod = tmpdata.sellingMethod.replace("english", "dutch");
        tmpdata.minNumberOfQualifiedBids = undefined;

        fetch(url, {
            method: method,
            body: JSON.stringify(tmpdata),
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
                        } else {
                            console.log(res);
                            alert("Чернетку успішно збережено");
                            props.setPage("drafts");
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

    const waitingPeriodEnd = () => {
        var now = new Date();
        if (props.data.waitingPeriod != undefined && now.toISOString() < props.data.waitingPeriod.endDate) {
            return true;
        }
        return false;
    };

    const rectPeriodDontEnd = () => {
        var now = new Date();
        if (now.toISOString() < props.data.rectificationPeriod.endDate) {
            return true;
        }
        return false;
    };

    const tenderPeriodDontEnd = () => {
        var now = new Date();
        console.log("DDDDDD", now.toISOString());
        console.log("DDDDDD", props.data.tenderPeriod.endDate);
        if (now.toISOString() < props.data.tenderPeriod.endDate) {
            return true;
        }
        return false;
    };

    const getDocEditAwardList = () => {
        if (props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
            props.data.sellingMethod.indexOf("largePrivatization") != -1) {
            return AwardDocListSP;
        }

        if (props.data.sellingMethod.indexOf("armaProperty") != -1 && props.data.awards.length == 1) {
            return AwardDocListAPEOne;
        }

        return undefined;
    }

    return (
        <div className={classes.root}>
            {props.data.status == "active_rectification" ||
                ((props.data.sellingMethod.indexOf("basicSell") != -1 ||
                    props.data.sellingMethod.indexOf("sanctionedAssets") != -1 ||
                    props.data.sellingMethod.indexOf("alienation") != -1 ||
                    props.data.sellingMethod.indexOf("armaProperty") != -1 ||
                    props.data.sellingMethod.indexOf("bankRuptcy") != -1 ||
                    props.data.sellingMethod.indexOf("simpleSell") != -1 ||
                    props.data.sellingMethod.indexOf("nonperformingLoans") != -1 ||
                    props.data.sellingMethod.indexOf("commercialSell") != -1) &&
                    props.data.status == "active_tendering" &&
                    rectPeriodDontEnd()) ||
                (props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1 && tenderPeriodDontEnd()) ||
                /*(props.data.sellingMethod.indexOf("smallPrivatization") != -1 &&
                    props.data.tenderAttempts > 1 &&
                    tenderPeriodDontEnd() &&
                    props.data.status == "active_tendering") ||*/
                (props.data.sellingMethod.indexOf("commercialPropertyLease") != -1 && tenderPeriodDontEnd()) ? (
                <div>
                    {Object.keys(props.userdata).length != 0 ? (
                        <div>
                            {(props.data.sellingMethod.indexOf("land") == -1 &&
                                props.data.sellingMethod.indexOf("basicSell") == -1 &&
                                props.data.sellingMethod.indexOf("sanctionedAssets") == -1 &&
                                props.data.sellingMethod.indexOf("armaProperty") == -1 &&
                                props.data.sellingMethod.indexOf("regulationsPropertyLease") == -1 &&
                                props.data.sellingMethod.indexOf("commercialPropertyLease") == -1 &&
                                props.data.sellingMethod.indexOf("alienation") == -1 &&
                                props.data.sellingMethod.indexOf("bankRuptcy") == -1 &&
                                props.data.sellingMethod.indexOf("nonperformingLoans") == -1 &&
                                props.data.sellingMethod.indexOf("commercialSell") == -1) ||
                                hasClarifications() ||
                                props.data.sellingMethod.indexOf("sanctionedAssets") != -1 ||
                                ((props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1 ||
                                    props.data.sellingMethod.indexOf("commercialPropertyLease") != -1) &&
                                    props.data.status == "active_auction" &&
                                    tenderPeriodDontEnd()) ? (
                                <div>
                                    <Btn
                                        className={classes.btn}
                                        variant="outlined"
                                        color="primary"
                                        onClick={() => {
                                            props.setDataForEdit(props.userdata);
                                            if (props.data.sellingMethod.indexOf("timber-english") != -1) {
                                                props.setPage("form_timber");
                                            } else if (props.data.sellingMethod.indexOf("timber-multiAwards") != -1) {
                                                props.setPage("form_timber_multiawards");
                                            } else if (props.data.sellingMethod.indexOf("landArrested-english") != -1) {
                                                props.setPage("form_landArrested");
                                            } else if (props.data.sellingMethod.indexOf("landArrested-priorityEnglish") != -1) {
                                                props.setPage("form_landArrestedPriority");
                                            } else if (props.data.sellingMethod.indexOf("landRental") != -1) {
                                                props.setPage("form_landRental");
                                            } else if (props.data.sellingMethod.indexOf("landSell") != -1) {
                                                if (props.data.sellingMethod.indexOf("priorityEnglish") != -1) {
                                                    props.setPage("form_landSell_priorityEn");
                                                } else {
                                                    props.setPage("form_landSell");
                                                }
                                            } else if (props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1) {
                                                if (props.data.sellingMethod.indexOf("dutch") != -1) {
                                                    props.setPage("form_LPLease_dutch");
                                                } else if (props.data.sellingMethod.indexOf("priorityEnglish") != -1) {
                                                    props.setPage("form_LPLease_priority");
                                                } else {
                                                    props.setPage("form_LPLease");
                                                }
                                            } else if (props.data.sellingMethod.indexOf("subsoil-english") != -1) {
                                                props.setPage("form_subsoil");
                                            } else if (props.data.sellingMethod.indexOf("subsoil-dutch") != -1) {
                                                props.setPage("form_subsoil_dutch");
                                            } else if (props.data.sellingMethod.indexOf("bankRuptcy-english") != -1) {
                                                props.setPage("form_bankRuptcy");
                                            } else if (props.data.sellingMethod.indexOf("bankRuptcy-dutch") != -1) {
                                                props.setPage("form_bankRuptcyDutch");
                                            } else if (props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") != -1) {
                                                props.setPage("form_bankRuptcyWA");
                                            } else if (props.data.sellingMethod.indexOf("alienation") != -1) {
                                                props.setPage("form_alienation");
                                            } else if (props.data.sellingMethod.indexOf("commercialSell-english") != -1) {
                                                props.setPage("form_commercialSell");
                                            } else if (props.data.sellingMethod.indexOf("commercialSell-dutch") != -1) {
                                                props.setPage("form_commercialSellDutch");
                                            } else if (props.data.sellingMethod.indexOf("commercialSell-priorityEnglish") != -1) {
                                                props.setPage("form_CSP");
                                            } else if (props.data.sellingMethod.indexOf("simpleSell-withoutAuction") != -1) {
                                                props.setPage("form_simpleSellWA");
                                            } else if (props.data.sellingMethod.indexOf("largePrivatization-english") != -1) {
                                                props.setPage("form_LPE");
                                            } else if (props.data.sellingMethod.indexOf("smallPrivatization-english") != -1) {
                                                props.setPage("form_SPE");
                                            } else if (props.data.sellingMethod.indexOf("smallPrivatization-dutch") != -1) {
                                                props.setPage("form_SPE");
                                            } else if (props.data.sellingMethod.indexOf("regulationsPropertyLease-english") != -1) {
                                                props.setPage("form_RLE");
                                            } else if (props.data.sellingMethod.indexOf("regulationsPropertyLease-dutch") != -1) {
                                                props.setPage("form_RLD");
                                            } else if (props.data.sellingMethod.indexOf("regulationsPropertyLease-priorityEnglish") != -1) {
                                                props.setPage("form_RLP");
                                            } else if (props.data.sellingMethod.indexOf("nonperformingLoans-english") != -1) {
                                                props.setPage("form_NLE");
                                            } else if (props.data.sellingMethod.indexOf("nonperformingLoans-dutch") != -1) {
                                                props.setPage("form_NLD");
                                            } else if (props.data.sellingMethod.indexOf("commercialPropertyLease-english") != -1) {
                                                props.setPage("form_CLE");
                                            } else if (props.data.sellingMethod.indexOf("commercialPropertyLease-dutch") != -1) {
                                                props.setPage("form_CLD");
                                            } else if (props.data.sellingMethod.indexOf("commercialPropertyLease-priorityEnglish") != -1) {
                                                props.setPage("form_CLP");
                                            } else if (props.data.sellingMethod.indexOf("armaProperty-english") != -1) {
                                                props.setPage("form_APE");
                                            } else if (props.data.sellingMethod.indexOf("armaProperty-dutch") != -1) {
                                                props.setPage("form_APD");
                                            } else if (props.data.sellingMethod.indexOf("sanctionedAssets-english") != -1) {
                                                props.setPage("form_SAE");
                                            } else if (props.data.sellingMethod.indexOf("sanctionedAssets-dutch") != -1) {
                                                props.setPage("form_SAD");
                                            } else if (props.data.sellingMethod.indexOf("basicSell-english") != -1) {
                                                props.setPage("form_basicSell");
                                            } else if (props.data.sellingMethod.indexOf("basicSell-dutch") != -1) {
                                                props.setPage("form_basicSellDutch");
                                            } else if (props.data.sellingMethod.indexOf("basicSell-withoutAuction") != -1) {
                                                props.setPage("form_basicSellWA");
                                            }
                                        }}
                                        fullWidth
                                    >
                                        Редагувати аукціон
                                    </Btn>
                                    {
                                        (props.data.sellingMethod.indexOf("regulationsPropertyLease-priorityEnglish") != -1 ||
                                            props.data.sellingMethod.indexOf("commercialPropertyLease-priorityEnglish") != -1) &&
                                        <CurrentTenantGuaranteeFeeUpdate
                                            DoUpdate={props.DoUpdate}
                                            id={props.id}
                                            data={props.data}
                                            config={props.config}
                                            setOpenLoader={props.setOpenLoader}
                                        />
                                    }
                                </div>
                            ) : (
                                <MuiAlert className={classes.alert} severity="info" elevation={0} variant="outlined">
                                    Увага! Для кожного редагування аукціону необхідно попередньо завантажити документ з типом "Погодження
                                    змін до опису лоту. Опис причин редагування."
                                </MuiAlert>
                            )}
                        </div>
                    ) : (
                        <div></div>
                    )}
                </div>
            ) : (
                <div></div>
            )}

            {Object.keys(props.userdata).length != 0 &&
                props.data.sellingMethod.indexOf("bankRuptcy") != -1 &&
                props.data.sellingMethod.indexOf("withoutAuction") == -1 &&
                (props.data.status == "active_qualification" ||
                    props.data.status == "pending_payment" ||
                    props.data.status == "active_awarded") ? (
                <Btn
                    className={classes.btn}
                    variant="outlined"
                    color="primary"
                    onClick={() => {
                        props.setDataForEdit(props.userdata);
                        props.setPage("form_bankRuptcy_after");
                    }}
                    fullWidth
                >
                    Редагувати аукціон
                </Btn>
            ) : (
                ""
            )}

            {
                Object.keys(props.userdata).length != 0
                    && props.data.sellingMethod.indexOf("sanctionedAssets") != -1
                    && props.data.status != "unsuccessful"
                    && props.data.status != "cancelled"
                    && props.data.status != "complete"
                    ? (
                        <DurEditForm  //duration edit for sanctionedAssets
                            data={props.data}
                            setOpenLoader={props.setOpenLoader}
                            id={props.id}
                            DoUpdate={props.DoUpdate}
                            config={props.config}
                        />
                    ) : (
                        ""
                    )}

            {
                Object.keys(props.userdata).length != 0 && props.data.status == "active_tendering" && props.data.sellingMethod.indexOf("landSell-priorityEnglish") != -1 ? (
                    <Btn
                        className={classes.btn}
                        variant="outlined"
                        color="primary"
                        onClick={() => {
                            props.setDataForEdit(props.userdata);
                            props.setPage("form_landSell_priorityEnCT");
                        }}
                        fullWidth
                    >
                        Редагувати учасника з переважним правом
                    </Btn>
                ) : (
                    ""
                )
            }

            {
                Object.keys(props.userdata).length != 0 && props.data.status == "active_tendering" && props.data.sellingMethod.indexOf("landArrested-priorityEnglish") != -1 ? (
                    <Btn
                        className={classes.btn}
                        variant="outlined"
                        color="primary"
                        onClick={() => {
                            props.setDataForEdit(props.userdata);
                            props.setPage("form_landSell_priorityEnCT");
                        }}
                        fullWidth
                    >
                        Редагувати учасника з переважним правом
                    </Btn>
                ) : (
                    ""
                )
            }

            {
                Object.keys(props.userdata).length != 0 && (props.data.status == "cancelled" || props.data.status == "unsuccessful") && props.data.sellingMethod.indexOf("landArrested") != -1 ?
                    <Btn
                        className={classes.btn}
                        variant="outlined"
                        color="default"
                        onClick={() => {
                            var tmpdata = props.userdata;
                            tmpdata.tenderAttempts = 2;
                            tmpdata.previousAuctionId = props.data.auctionId;
                            tmpdata.auctionPeriod.startDate = "";
                            tmpdata.sellingMethod = "landArrested-withoutAuction";
                            tmpdata.repeat = 1;
                            var tmpdocs = [];
                            for (let doc in props.userdata.documents) {
                                let el = props.userdata.documents[doc]
                                if (
                                    el.documentType == "illustration"
                                    || el.documentType == "technicalSpecifications"
                                    || el.documentType == "contractProforma"
                                    || el.documentType == "digitalSignature"
                                ) {
                                    tmpdocs.push(el);
                                }
                            }
                            tmpdata.documents = tmpdocs;
                            props.setDataForEdit(tmpdata);
                            props.setPage("form_landArrestedWA");
                        }}
                        fullWidth
                    >
                        Створити викуп
                    </Btn>
                    : ""
            }

            {/*Object.keys(props.userdata).length != 0 && (props.data.status == "cancelled" || props.data.status == "unsuccessful") && props.data.sellingMethod.indexOf("basicSell") != -1 ?
                <Btn
                    className={classes.btn}
                    variant="outlined"
                    color="default"
                    onClick={() => {
                        var tmpdata = props.userdata;
                        tmpdata.tenderAttempts = 2;
                        tmpdata.previousAuctionId = props.data.auctionId;
                        tmpdata.auctionPeriod.startDate = "";
                        tmpdata.sellingMethod = "basicSell-withoutAuction";
                        tmpdata.repeat = 1;
                        props.setDataForEdit(tmpdata);
                        props.setPage("form_basicSellWA");
                    }}
                    fullWidth
                >
                    Створити викуп
                </Btn>
                : ""*/}

            {
                props.data.status == "active_tendering" ||
                    props.data.status == "active_rectification" ||
                    (props.data.status == "active_auction" &&
                        (props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1 ||
                            props.data.sellingMethod.indexOf("commercialPropertyLease") != -1) &&
                        tenderPeriodDontEnd()) ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
                            <div>
                                {props.data.sellingMethod.indexOf("timber") != -1 ? (
                                    <DocEditFormTimber
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("basicSell") != -1 ? (
                                    <DocEditFormBasicSell
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("armaProperty") != -1 ? (
                                    <DocEditFormAPE
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("simpleSell") != -1 ? (
                                    <DocEditFormSimpleSell
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("alienation") != -1 ? (
                                    <DocEditFormBasicSell
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1 ? (
                                    <DocEditFormRegulationsPropertyLease
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("commercialPropertyLease") != -1 ? (
                                    <DocEditFormCL
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("nonperformingLoans") != -1 ? (
                                    <DocEditFormNL
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("commercialSell") != -1 ? (
                                    <DocEditFormCommercialSell
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("subsoil") != -1 ? (
                                    <DocEditFormSubsoil
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") != -1 ? (
                                    <DocEditFormBankRuptcyWA
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("bankRuptcy") != -1 ? (
                                    <DocEditFormBankRuptcy
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("smallPrivatization") != -1 ? (
                                    <DocEditFormSP
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("largePrivatization") != -1 ? (
                                    <DocEditFormLP
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1 ? (
                                    <DocEditFormLPLease
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("landRental") != -1 ||
                                    props.data.sellingMethod.indexOf("landSell") != -1 ? (
                                    <DocEditFormLandRental
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("landArrested") != -1 ? (
                                    <DocEditFormLandRental
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : props.data.sellingMethod.indexOf("sanctionedAssets") != -1 ? (
                                    <DocEditFormSAE
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                ) : (
                                    <DocEditForm
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        userdata={props.userdata}
                                    />
                                )}
                            </div>
                        ) : (
                            <div></div>
                        )}
                    </div>
                ) : (
                    <div></div>
                )
            }

            {
                props.data.status == "active_qualification" && props.data.sellingMethod.indexOf("simpleSell-withoutAuction") != -1 ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
                            <div>
                                {Object.keys(props.data.awards).map((index) => {
                                    return (
                                        <div key={index}>
                                            {props.data.awards[index].status == "pending" ? (
                                                <div>
                                                    <AlertDialogSlide
                                                        open={completeopen}
                                                        handleAbort={handleCompleteAbort}
                                                        handleConfirm={handleComplete}
                                                        msg="Підтвердіть будь ласка завершення аукціону"
                                                    />
                                                    <Btn
                                                        className={classes.btn}
                                                        variant="outlined"
                                                        color="primary"
                                                        onClick={handleCompleteOpen}
                                                        fullWidth
                                                    >
                                                        Завершити аукціон
                                                    </Btn>
                                                    <DocEditFormAward
                                                        setOpenLoader={props.setOpenLoader}
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                        data={props.data}
                                                    />
                                                    <DocEditFormAwardContract
                                                        setOpenLoader={props.setOpenLoader}
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                    />
                                                    {!isAuction() ? (
                                                        <div>
                                                            <DocEditFormAwardDisqualify
                                                                setOpenLoader={props.setOpenLoader}
                                                                id={props.id}
                                                                aid={props.data.awards[index].id}
                                                                DoUpdate={props.DoUpdate}
                                                                config={props.config}
                                                                documents={props.userdata.awards[index].documents}
                                                                data={props.data}
                                                            />
                                                            <DisqualifyForm
                                                                setOpenLoader={props.setOpenLoader}
                                                                id={props.id}
                                                                aid={props.data.awards[index].id}
                                                                DoUpdate={props.DoUpdate}
                                                                config={props.config}
                                                                documents={props.userdata.awards[index].documents}
                                                                data={props.data}
                                                            />
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                </div>
                                            ) : (
                                                <div></div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div></div>
                        )}
                    </div>
                ) : (
                    <div></div>
                )
            }

            {
                props.data.status == "active_qualification" && props.data.sellingMethod.indexOf("simpleSell-withoutAuction") == -1 ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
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
                                                    {props.data.sellingMethod.indexOf("bankRuptcy") == -1 ? (
                                                        <DocEditFormAward
                                                            setOpenLoader={props.setOpenLoader}
                                                            id={props.id}
                                                            aid={props.data.awards[index].id}
                                                            DoUpdate={props.DoUpdate}
                                                            config={props.config}
                                                            documents={props.userdata.awards[index].documents}
                                                            documentTypeList={getDocEditAwardList()}
                                                            data={props.data}
                                                        />
                                                    ) : (
                                                        ""
                                                    )}
                                                    {hasProtocol() && props.data.sellingMethod.indexOf("bankRuptcy") == -1 ? (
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
                                                    {!isAuction() ? (
                                                        <div>
                                                            <DocEditFormAwardDisqualify
                                                                setOpenLoader={props.setOpenLoader}
                                                                id={props.id}
                                                                aid={props.data.awards[index].id}
                                                                DoUpdate={props.DoUpdate}
                                                                config={props.config}
                                                                documents={props.userdata.awards[index].documents}
                                                                data={props.data}
                                                            />
                                                            {hasDisDocs(index) ? (
                                                                <DisqualifyForm
                                                                    setOpenLoader={props.setOpenLoader}
                                                                    id={props.id}
                                                                    aid={props.data.awards[index].id}
                                                                    DoUpdate={props.DoUpdate}
                                                                    config={props.config}
                                                                    documents={props.userdata.awards[index].documents}
                                                                    data={props.data}
                                                                />
                                                            ) : (
                                                                ""
                                                            )}
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                    {props.data.awards.length == 1 &&
                                                        props.data.awards[index].status == "pending" &&
                                                        props.data.sellingMethod.indexOf("timber") != -1 ? (
                                                        <div>
                                                            <RejectionForm
                                                                setOpenLoader={props.setOpenLoader}
                                                                id={props.id}
                                                                aid={props.data.awards[index].id}
                                                                DoUpdate={props.DoUpdate}
                                                                config={props.config}
                                                                documents={props.userdata.awards[index].documents}
                                                            />
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                </div>
                                            ) : (
                                                <div></div>
                                            )}
                                            {props.data.awards[index].status == "active" &&
                                                props.data.sellingMethod.indexOf("railwayCargo") != -1 ? (
                                                <div>
                                                    <AlertDialogSlide
                                                        open={completeopen}
                                                        handleAbort={handleCompleteAbort}
                                                        handleConfirm={handleComplete}
                                                        msg="Підтвердіть будь ласка завершення аукціону"
                                                    />
                                                    <Btn
                                                        className={classes.btn}
                                                        variant="outlined"
                                                        color="primary"
                                                        onClick={handleCompleteOpen}
                                                        fullWidth
                                                    >
                                                        Завершити аукціон
                                                    </Btn>
                                                    <DocEditFormAwardDisqualify
                                                        setOpenLoader={props.setOpenLoader}
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                        data={props.data}
                                                    />
                                                    {hasDisDocs(index) ? (
                                                        <DisqualifyForm
                                                            setOpenLoader={props.setOpenLoader}
                                                            id={props.id}
                                                            aid={props.data.awards[index].id}
                                                            DoUpdate={props.DoUpdate}
                                                            config={props.config}
                                                            documents={props.userdata.awards[index].documents}
                                                            data={props.data}
                                                        />
                                                    ) : (
                                                        ""
                                                    )}
                                                </div>
                                            ) : (
                                                <div></div>
                                            )}
                                            {props.data.awards[index].status == "active" &&
                                                props.data.sellingMethod.indexOf("timber-multiAwards") != -1 ? (
                                                <div>
                                                    {Object.keys(props.data.contracts).map((cindex) => {
                                                        return (
                                                            <div key={cindex}>
                                                                {props.data.contracts[cindex].status == "pending" &&
                                                                    props.data.awards[index].id == props.data.contracts[cindex].awardId ? (
                                                                    <div>
                                                                        <DocEditFormContract
                                                                            setOpenLoader={props.setOpenLoader}
                                                                            id={props.id}
                                                                            aid={props.data.awards[index].id}
                                                                            cid={props.data.contracts[cindex].id}
                                                                            DoUpdate={props.DoUpdate}
                                                                            config={props.config}
                                                                            documents={props.userdata.contracts[cindex].documents}
                                                                            data={props.data}
                                                                        />
                                                                        <ContractSignForm
                                                                            setOpenLoader={props.setOpenLoader}
                                                                            id={props.id}
                                                                            aid={props.data.awards[index].id}
                                                                            cid={props.data.contracts[cindex].id}
                                                                            DoUpdate={props.DoUpdate}
                                                                            config={props.config}
                                                                            documents={props.userdata.awards[index].documents}
                                                                            data={props.data}
                                                                            cindex={cindex}
                                                                        />
                                                                    </div>
                                                                ) : (
                                                                    <div></div>
                                                                )}
                                                                {props.data.contracts[cindex].status == "active" &&
                                                                    props.data.awards[index].id == props.data.contracts[cindex].awardId ? (
                                                                    <div>
                                                                        <AlertDialogSlide
                                                                            open={completeopen}
                                                                            handleAbort={handleCompleteAbort}
                                                                            handleConfirm={handleComplete}
                                                                            msg="Підтвердіть будь ласка завершення аукціону"
                                                                        />
                                                                        <Btn
                                                                            className={classes.btn}
                                                                            variant="outlined"
                                                                            color="primary"
                                                                            onClick={handleCompleteOpen}
                                                                            fullWidth
                                                                        >
                                                                            Завершити аукціон
                                                                        </Btn>
                                                                        <DocEditFormContract
                                                                            setOpenLoader={props.setOpenLoader}
                                                                            id={props.id}
                                                                            aid={props.data.awards[index].id}
                                                                            cid={props.data.contracts[cindex].id}
                                                                            DoUpdate={props.DoUpdate}
                                                                            config={props.config}
                                                                            documents={props.userdata.contracts[cindex].documents}
                                                                            data={props.data}
                                                                        />
                                                                    </div>
                                                                ) : (
                                                                    <div></div>
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            ) : (
                                                <div></div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div></div>
                        )}
                    </div>
                ) : (
                    <div></div>
                )
            }

            {
                props.data.status == "active_awarded" && props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") != -1 ? (
                    <DocEditFormBankRuptcyWA
                        setOpenLoader={props.setOpenLoader}
                        id={props.id}
                        DoUpdate={props.DoUpdate}
                        config={props.config}
                        userdata={props.userdata}
                    />
                ) : (
                    ""
                )
            }

            {
                props.data.status == "active_awarded" && props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") != -1 ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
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
                                                    <DocEditFormAwardWA
                                                        setOpenLoader={props.setOpenLoader}
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                    />
                                                    {hasProtocolWA() ? (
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
                                                    {props.data.awards.length == 1 &&
                                                        props.data.awards[index].status == "pending" &&
                                                        props.data.sellingMethod.indexOf("timber") != -1 ? (
                                                        <div>
                                                            <RejectionForm
                                                                setOpenLoader={props.setOpenLoader}
                                                                id={props.id}
                                                                aid={props.data.awards[index].id}
                                                                DoUpdate={props.DoUpdate}
                                                                config={props.config}
                                                                documents={props.userdata.awards[index].documents}
                                                            />
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                </div>
                                            ) : (
                                                <div></div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div></div>
                        )}
                    </div>
                ) : (
                    <div></div>
                )
            }

            {
                props.data.status == "active_awarded" && props.data.sellingMethod.indexOf("basicSell-withoutAuction") != -1 ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
                            <div>
                                {Object.keys(props.data.awards).map((index) => {
                                    return (
                                        <div key={index}>
                                            {/*//<Award award={props.data.awards[index]} />*/}
                                            {props.data.awards[index].status == "pending" ? (
                                                <div>
                                                    <Btn
                                                        className={classes.btn}
                                                        variant="outlined"
                                                        color="primary"
                                                        onClick={() => {
                                                            props.setDataForEdit(props.userdata);
                                                            props.setPage("form_basicSellWA");
                                                        }}
                                                        fullWidth
                                                    >
                                                        Редагувати аукціон
                                                    </Btn>
                                                    <AlertDialogSlide
                                                        open={confirmopen}
                                                        handleAbort={handleConfirmAbort}
                                                        handleConfirm={handleConfirm.bind(this, props.data.awards[index].id)}
                                                        msg="Підтвердіть будь ласка затвердження протоколу"
                                                    />
                                                    <DocEditFormAward
                                                        setOpenLoader={props.setOpenLoader}
                                                        hidden="basicSell-withoutAuction"
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                        data={props.data}
                                                    />
                                                    {hasProtocolLAW() ? (
                                                        <div>
                                                            <Btn
                                                                className={classes.btn}
                                                                variant="outlined"
                                                                color="primary"
                                                                onClick={handleConfirmOpen}
                                                                fullWidth
                                                            >
                                                                Підтвердження передачі права
                                                            </Btn>
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                    {props.data.awards.length == 1 &&
                                                        props.data.awards[index].status == "pending" &&
                                                        props.data.sellingMethod.indexOf("timber") != -1 ? (
                                                        <div>
                                                            <RejectionForm
                                                                setOpenLoader={props.setOpenLoader}
                                                                id={props.id}
                                                                aid={props.data.awards[index].id}
                                                                DoUpdate={props.DoUpdate}
                                                                config={props.config}
                                                                documents={props.userdata.awards[index].documents}
                                                            />
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                </div>
                                            ) : props.data.awards[index].status == "active" ?
                                                <>
                                                    <AlertDialogSlide
                                                        open={completeopen}
                                                        handleAbort={handleCompleteAbort}
                                                        handleConfirm={handleComplete}
                                                        msg="Підтвердіть будь ласка завершення аукціону"
                                                    />
                                                    <Btn
                                                        className={classes.btn}
                                                        variant="outlined"
                                                        color="primary"
                                                        onClick={handleCompleteOpen}
                                                        fullWidth
                                                    >
                                                        Завершити аукціон
                                                    </Btn>
                                                </>
                                                : (
                                                    <div></div>
                                                )}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div></div>
                        )}
                    </div>
                ) : (
                    <div></div>
                )
            }

            {
                props.data.status == "active_awarded" && props.data.sellingMethod.indexOf("landArrested-withoutAuction") != -1 ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
                            <div>
                                {Object.keys(props.data.awards).map((index) => {
                                    return (
                                        <div key={index}>
                                            {/*//<Award award={props.data.awards[index]} />*/}
                                            {props.data.awards[index].status == "pending" ? (
                                                <div>
                                                    <Btn
                                                        className={classes.btn}
                                                        variant="outlined"
                                                        color="primary"
                                                        onClick={() => {
                                                            props.setDataForEdit(props.userdata);
                                                            props.setPage("form_landArrestedWA");
                                                        }}
                                                        fullWidth
                                                    >
                                                        Редагувати аукціон
                                                    </Btn>
                                                    <AlertDialogSlide
                                                        open={confirmopen}
                                                        handleAbort={handleConfirmAbort}
                                                        handleConfirm={handleConfirm.bind(this, props.data.awards[index].id)}
                                                        msg="Підтвердіть будь ласка затвердження протоколу"
                                                    />
                                                    <DocEditFormAward
                                                        setOpenLoader={props.setOpenLoader}
                                                        hidden="landArrested-withoutAuction"
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                        documentTypeList={
                                                            {
                                                                "auctionProtocol": {
                                                                    "uk_UA": "Протокол попереднього аукціону",
                                                                    "en_US": "Protocol of the previous auction"
                                                                },
                                                                "contractSigned": {
                                                                    "uk_UA": "Акт",
                                                                    "en_US": "Act"
                                                                },
                                                                "contractAnnexe": {
                                                                    "uk_UA": "Додатки до акту",
                                                                    "en_US": "Act annexe"
                                                                },
                                                                "courtOrder": {
                                                                    "uk_UA": "Постанова",
                                                                    "en_US": "Court order"
                                                                },
                                                                "digitalSignature": {
                                                                    "uk_UA": "Цифровий підпис",
                                                                    "en_US": "Digital signature"
                                                                }
                                                            }
                                                        }
                                                        data={props.data}
                                                    />
                                                    {hasProtocolLAW() ? (
                                                        <div>
                                                            <Btn
                                                                className={classes.btn}
                                                                variant="outlined"
                                                                color="primary"
                                                                onClick={handleConfirmOpen}
                                                                fullWidth
                                                            >
                                                                Підтвердження підписання акту
                                                            </Btn>
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                    {props.data.awards.length == 1 &&
                                                        props.data.awards[index].status == "pending" &&
                                                        props.data.sellingMethod.indexOf("timber") != -1 ? (
                                                        <div>
                                                            <RejectionForm
                                                                setOpenLoader={props.setOpenLoader}
                                                                id={props.id}
                                                                aid={props.data.awards[index].id}
                                                                DoUpdate={props.DoUpdate}
                                                                config={props.config}
                                                                documents={props.userdata.awards[index].documents}
                                                            />
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                </div>
                                            ) : props.data.awards[index].status == "active" ?
                                                <>
                                                    <AlertDialogSlide
                                                        open={completeopen}
                                                        handleAbort={handleCompleteAbort}
                                                        handleConfirm={handleComplete}
                                                        msg="Підтвердіть будь ласка завершення аукціону"
                                                    />
                                                    <Btn
                                                        className={classes.btn}
                                                        variant="outlined"
                                                        color="primary"
                                                        onClick={handleCompleteOpen}
                                                        fullWidth
                                                    >
                                                        Завершити аукціон
                                                    </Btn>
                                                </>
                                                : (
                                                    <div></div>
                                                )}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div></div>
                        )}
                    </div>
                ) : (
                    <div></div>
                )
            }

            {
                props.data.status == "pending_payment" && props.data.sellingMethod.indexOf("nonperformingLoans") != -1 ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
                            <div>
                                {Object.keys(props.data.awards).map((index) => {
                                    return (
                                        <div key={index}>
                                            {Object.keys(props.data.contracts).map((cindex) => {
                                                if (props.data.awards[index].status == "pending") {
                                                    return (
                                                        <div key={cindex}>
                                                            <DocEditFormContractPaymentNL
                                                                setOpenLoader={props.setOpenLoader}
                                                                id={props.id}
                                                                aid={props.data.awards[index].id}
                                                                cid={props.data.contracts[cindex].id}
                                                                DoUpdate={props.DoUpdate}
                                                                config={props.config}
                                                                documents={props.userdata.contracts[cindex].documents}
                                                                data={props.data}
                                                            />
                                                            <PaymentConfirmFormNL
                                                                data={props.data}
                                                                setOpenLoader={props.setOpenLoader}
                                                                id={props.id}
                                                                DoUpdate={props.DoUpdate}
                                                                config={props.config}
                                                                aid={props.data.awards[index].id}
                                                                cid={props.data.contracts[cindex].id}
                                                                username={props.data.awards[index].buyers[0].identifier.legalName.uk_UA}
                                                            />
                                                        </div>
                                                    );
                                                }
                                            })}
                                            {/*hasFullPaymentDocs(index) ? (
                                            <BtnWithDialog
                                                handleConfirm={handleConfirm.bind(this, props.data.awards[index].id)}
                                                dialogtitle="Підтвердження повної оплати"
                                                btntitle="Повна оплата"
                                                variant="outlined"
                                                color="primary"
                                                fullWidth={true}
                                            />
                                        ) : (
                                            ""
                                        )*/}
                                            {props.data.awards[index].status == "pending" ? (
                                                <DocEditFormAwardDisqualify
                                                    setOpenLoader={props.setOpenLoader}
                                                    id={props.id}
                                                    aid={props.data.awards[index].id}
                                                    DoUpdate={props.DoUpdate}
                                                    config={props.config}
                                                    documents={props.userdata.awards[index].documents}
                                                    data={props.data}
                                                />
                                            ) : (
                                                ""
                                            )}
                                            {hasDisDocs(index) && props.data.awards[index].status == "pending" ? (
                                                <DisqualifyForm
                                                    setOpenLoader={props.setOpenLoader}
                                                    id={props.id}
                                                    aid={props.data.awards[index].id}
                                                    DoUpdate={props.DoUpdate}
                                                    config={props.config}
                                                    documents={props.userdata.awards[index].documents}
                                                    data={props.data}
                                                />
                                            ) : (
                                                ""
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            ""
                        )}
                    </div>
                ) : (
                    ""
                )
            }

            {
                props.data.status == "active_awarded" && props.data.sellingMethod.indexOf("nonperformingLoans") != -1 ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
                            <div>
                                {Object.keys(props.data.awards).map((index) => {
                                    return (
                                        <div key={index}>
                                            {Object.keys(props.data.contracts).map((cindex) => {
                                                return (
                                                    <div key={cindex}>
                                                        {props.data.contracts[cindex].status == "pending" &&
                                                            props.data.awards[index].id == props.data.contracts[cindex].awardId ? (
                                                            <div>
                                                                {hasProtocolInContract() ? (
                                                                    <div>
                                                                        <DocEditFormContract
                                                                            setOpenLoader={props.setOpenLoader}
                                                                            id={props.id}
                                                                            aid={props.data.awards[index].id}
                                                                            cid={props.data.contracts[cindex].id}
                                                                            DoUpdate={props.DoUpdate}
                                                                            config={props.config}
                                                                            documents={props.userdata.contracts[cindex].documents}
                                                                            data={props.data}
                                                                        />
                                                                        <ContractSignForm
                                                                            setOpenLoader={props.setOpenLoader}
                                                                            id={props.id}
                                                                            aid={props.data.awards[index].id}
                                                                            cid={props.data.contracts[cindex].id}
                                                                            DoUpdate={props.DoUpdate}
                                                                            config={props.config}
                                                                            documents={props.userdata.awards[index].documents}
                                                                            data={props.data}
                                                                            cindex={cindex}
                                                                        />
                                                                    </div>
                                                                ) : (
                                                                    ""
                                                                )}
                                                                <DocEditFormContractProtocol
                                                                    setOpenLoader={props.setOpenLoader}
                                                                    id={props.id}
                                                                    aid={props.data.awards[index].id}
                                                                    cid={props.data.contracts[cindex].id}
                                                                    DoUpdate={props.DoUpdate}
                                                                    config={props.config}
                                                                    documents={props.userdata.contracts[cindex].documents}
                                                                    data={props.data}
                                                                />
                                                                <ProlongationsForm
                                                                    setOpenLoader={props.setOpenLoader}
                                                                    id={props.id}
                                                                    aid={props.data.awards[index].id}
                                                                    DoUpdate={props.DoUpdate}
                                                                    config={props.config}
                                                                    data={props.data}
                                                                //documents={props.userdata.awards[index].documents}
                                                                />
                                                                {waitingPeriodEnd() ? (
                                                                    <BtnWithDialog
                                                                        handleConfirm={handleWaitingPeriodEnd}
                                                                        dialogtitle="Завершити період очікування"
                                                                        btntitle="Завершити період очікування"
                                                                        variant="outlined"
                                                                        color="primary"
                                                                        fullWidth={true}
                                                                    />
                                                                ) : (
                                                                    ""
                                                                )}
                                                            </div>
                                                        ) : (
                                                            <div></div>
                                                        )}
                                                        {props.data.contracts[cindex].status == "active" &&
                                                            props.data.awards[index].id == props.data.contracts[cindex].awardId ? (
                                                            <div>
                                                                <AlertDialogSlide
                                                                    open={completeopen}
                                                                    handleAbort={handleCompleteAbort}
                                                                    handleConfirm={handleComplete}
                                                                    msg="Підтвердіть будь ласка завершення аукціону"
                                                                />
                                                                <Btn
                                                                    className={classes.btn}
                                                                    variant="outlined"
                                                                    color="primary"
                                                                    onClick={handleCompleteOpen}
                                                                    fullWidth
                                                                >
                                                                    Завершити аукціон
                                                                </Btn>
                                                                <DocEditFormContract
                                                                    setOpenLoader={props.setOpenLoader}
                                                                    id={props.id}
                                                                    aid={props.data.awards[index].id}
                                                                    cid={props.data.contracts[cindex].id}
                                                                    DoUpdate={props.DoUpdate}
                                                                    config={props.config}
                                                                    documents={props.userdata.contracts[cindex].documents}
                                                                    data={props.data}
                                                                />
                                                            </div>
                                                        ) : (
                                                            <div></div>
                                                        )}
                                                    </div>
                                                );
                                            })}

                                            {/*//<Award award={props.data.awards[index]} />*/}
                                            {props.data.awards[index].status == "active" ? (
                                                <div>
                                                    <DocEditFormAwardDisqualify
                                                        setOpenLoader={props.setOpenLoader}
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                        data={props.data}
                                                    />
                                                    {hasDisDocs(index) ? (
                                                        <DisqualifyForm
                                                            setOpenLoader={props.setOpenLoader}
                                                            id={props.id}
                                                            aid={props.data.awards[index].id}
                                                            DoUpdate={props.DoUpdate}
                                                            config={props.config}
                                                            documents={props.userdata.awards[index].documents}
                                                            data={props.data}
                                                        />
                                                    ) : (
                                                        ""
                                                    )}
                                                </div>
                                            ) : (
                                                <div></div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div></div>
                        )}
                    </div>
                ) : (
                    <div></div>
                )
            }

            {
                props.data.status == "pending_payment" && props.data.sellingMethod.indexOf("bankRuptcy") != -1 ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
                            <div>
                                {Object.keys(props.data.awards).map((index) => {
                                    return (
                                        props.data.awards[index].status == "pending_payment" && <div key={index}>
                                            <DocEditFormAwardPayment
                                                setOpenLoader={props.setOpenLoader}
                                                id={props.id}
                                                aid={props.data.awards[index].id}
                                                DoUpdate={props.DoUpdate}
                                                config={props.config}
                                                documents={props.userdata.awards[index].documents}
                                                data={props.data}
                                            />
                                            {!props.userdata.awards[index].isPartiallyPaid ? (
                                                <BtnWithDialog
                                                    handleConfirm={handleConfirmPartPayment.bind(this, props.data.awards[index].id)}
                                                    dialogtitle="Підтвердження частвокої оплати"
                                                    btntitle="Часткова оплата"
                                                    variant="outlined"
                                                    color="primary"
                                                    fullWidth={true}
                                                />
                                            ) : (
                                                ""
                                            )}
                                            {hasFullPaymentDocs(index) ? (
                                                <BtnWithDialog
                                                    handleConfirm={handleConfirm.bind(this, props.data.awards[index].id)}
                                                    dialogtitle="Підтвердження повної оплати"
                                                    btntitle="Повна оплата"
                                                    variant="outlined"
                                                    color="primary"
                                                    fullWidth={true}
                                                />
                                            ) : (
                                                ""
                                            )}
                                            <DocEditFormAwardDisqualify
                                                setOpenLoader={props.setOpenLoader}
                                                id={props.id}
                                                aid={props.data.awards[index].id}
                                                DoUpdate={props.DoUpdate}
                                                config={props.config}
                                                documents={props.userdata.awards[index].documents}
                                                data={props.data}
                                            />
                                            {hasDisDocs(index) ? (
                                                <DisqualifyForm
                                                    setOpenLoader={props.setOpenLoader}
                                                    id={props.id}
                                                    aid={props.data.awards[index].id}
                                                    DoUpdate={props.DoUpdate}
                                                    config={props.config}
                                                    documents={props.userdata.awards[index].documents}
                                                    data={props.data}
                                                />
                                            ) : (
                                                ""
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            ""
                        )}
                    </div>
                ) : (
                    ""
                )
            }


            {
                props.data.status == "pending_payment" &&
                    (
                        props.data.sellingMethod.indexOf("sanctionedAssets") != -1
                    ) ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
                            <div>
                                {Object.keys(props.data.awards).map((index) => {
                                    if (props.data.awards[index].status == "pending_payment") {
                                        return (
                                            <div key={index}>
                                                {props.data.awards[index].paymentReceived === true
                                                    ? (<BtnWithDialog
                                                        handleConfirm={handleConfirmWinnerSA.bind(this, props.data.awards[index].id)}
                                                        dialogtitle="Підтвердження переможця"
                                                        btntitle="Підтвердити переможця"
                                                        variant="outlined"
                                                        color="primary"
                                                        fullWidth={true}
                                                    />)
                                                    :
                                                    (<BtnWithDialog
                                                        handleConfirm={handleConfirmPaymentSA.bind(this, props.data.awards[index].id)}
                                                        dialogtitle="Підтвердження оплати"
                                                        btntitle="Підтвердити оплату"
                                                        variant="outlined"
                                                        color="primary"
                                                        fullWidth={true}
                                                    />)}
                                                <DocEditFormAwardDisqualify
                                                    setOpenLoader={props.setOpenLoader}
                                                    id={props.id}
                                                    aid={props.data.awards[index].id}
                                                    DoUpdate={props.DoUpdate}
                                                    config={props.config}
                                                    documents={props.userdata.awards[index].documents}
                                                    data={props.data}
                                                />
                                                {hasDisDocs(index) ? (
                                                    <DisqualifyForm
                                                        setOpenLoader={props.setOpenLoader}
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                        data={props.data}
                                                    />
                                                ) : (
                                                    ""
                                                )}
                                            </div>
                                        );
                                    }
                                })}
                            </div>
                        ) : (
                            ""
                        )}
                    </div>
                ) : (
                    ""
                )
            }

            {
                props.data.status == "pending_payment" &&
                    (
                        props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
                        props.data.sellingMethod.indexOf("largePrivatization") != -1
                    ) ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
                            <div>
                                {Object.keys(props.data.awards).map((index) => {
                                    if (props.data.awards[index].status == "pending_payment") {
                                        return (
                                            <div key={index}>
                                                <BtnWithDialog
                                                    handleConfirm={handleConfirmPaymentSP.bind(this, props.data.awards[index].id)}
                                                    dialogtitle="Підтвердження оплати"
                                                    btntitle="Оплата отримана"
                                                    variant="outlined"
                                                    color="primary"
                                                    fullWidth={true}
                                                />
                                                <DocEditFormAwardDisqualify
                                                    setOpenLoader={props.setOpenLoader}
                                                    id={props.id}
                                                    aid={props.data.awards[index].id}
                                                    DoUpdate={props.DoUpdate}
                                                    config={props.config}
                                                    documents={props.userdata.awards[index].documents}
                                                    data={props.data}
                                                />
                                                {hasDisDocs(index) ? (
                                                    <DisqualifyForm
                                                        setOpenLoader={props.setOpenLoader}
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                        data={props.data}
                                                    />
                                                ) : (
                                                    ""
                                                )}
                                            </div>
                                        );
                                    }
                                })}
                            </div>
                        ) : (
                            ""
                        )}
                    </div>
                ) : (
                    ""
                )
            }

            {
                Object.keys(props.userdata).length != 0 &&
                    props.data.status != "unsuccessful" &&
                    props.data.status != "cancelled" &&
                    props.data.status != "complete" &&
                    (props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
                        props.data.sellingMethod.indexOf("largePrivatization") != -1) ? (
                    <Btn
                        className={classes.btn}
                        variant="outlined"
                        color="primary"
                        onClick={() => {
                            props.setDataForEdit(props.userdata);
                            props.setPage(props.data.sellingMethod.indexOf("smallPrivatization") != -1 ? "form_SPE" : "form_LPE");
                        }}
                        fullWidth
                    >
                        Редагувати аукціон
                    </Btn>
                ) : (
                    ""
                )
            }

            {
                props.data.status == "active_qualification" &&
                    (props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
                        props.data.sellingMethod.indexOf("largePrivatization") != -1) ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
                            <div>
                                {Object.keys(props.data.awards).map((index) => {
                                    if (props.data.awards[index].status == "pending_admission") {
                                        return (
                                            <div key={index}>
                                                <DocEditFormAward
                                                    title="Завантажити/оновити рішення про викуп"
                                                    setOpenLoader={props.setOpenLoader}
                                                    id={props.id}
                                                    aid={props.data.awards[index].id}
                                                    DoUpdate={props.DoUpdate}
                                                    config={props.config}
                                                    documents={props.userdata.awards[index].documents}
                                                    hidden="SPredemption"
                                                    data={props.data}
                                                    documentTypeList={{
                                                        auctionProtocol: {
                                                            uk_UA: "Протокол про результати електронного аукціону",
                                                            en_US: "Auction protocol",
                                                        },
                                                        rejectionProtocol: {
                                                            uk_UA: "Рішення про відмову у затвердженні протоколу або договору",
                                                            en_US: "Rejection protocol",
                                                        },
                                                        act: {
                                                            uk_UA: "Акт про відмову переможця",
                                                            en_US: "Refusal act",
                                                        },
                                                        redemptionDecision: {
                                                            uk_UA: "Рішення про приватизацію шляхом викупу",
                                                            en_US: "Redemption Decision",
                                                        },
                                                        digitalSignature: {
                                                            uk_UA: "Цифровий підпис",
                                                            en_US: "Digital signature",
                                                        },
                                                    }}
                                                />

                                                {hasRedemptionDecision(index) ? (
                                                    <BtnWithDialog
                                                        handleConfirm={handleConfirmRedemption.bind(this, props.data.awards[index].id)}
                                                        dialogtitle="Опублікувати рішення про викуп"
                                                        btntitle="Опублікувати рішення про викуп"
                                                        variant="outlined"
                                                        color="primary"
                                                        fullWidth={true}
                                                    />
                                                ) : (
                                                    ""
                                                )}
                                                <DocEditFormAwardDisqualify
                                                    setOpenLoader={props.setOpenLoader}
                                                    id={props.id}
                                                    aid={props.data.awards[index].id}
                                                    DoUpdate={props.DoUpdate}
                                                    config={props.config}
                                                    documents={props.userdata.awards[index].documents}
                                                    data={props.data}
                                                />
                                                {hasDisDocs(index) ? (
                                                    <DisqualifyForm
                                                        setOpenLoader={props.setOpenLoader}
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                        data={props.data}
                                                    />
                                                ) : (
                                                    ""
                                                )}
                                            </div>
                                        );
                                    }
                                })}
                            </div>
                        ) : (
                            ""
                        )}
                    </div>
                ) : (
                    ""
                )
            }

            {
                Object.keys(props.userdata).length != 0 && props.data.sellingMethod.indexOf("armaProperty") != -1 ?
                    props.data.status == "pending_payment" || props.data.status == "active_awarded" ?
                        <div>
                            {Object.keys(props.data.awards).map((index) => {
                                return (
                                    <div key={index}>
                                        {props.data.awards[index].status == "active" ?
                                            <div>
                                                {Object.keys(props.data.contracts).map((cindex) => {
                                                    return (
                                                        <div key={cindex}>
                                                            {props.data.contracts[cindex].status == "pending" &&
                                                                <div>
                                                                    <PaymentConfirmForm
                                                                        data={props.data}
                                                                        setOpenLoader={props.setOpenLoader}
                                                                        id={props.id}
                                                                        DoUpdate={props.DoUpdate}
                                                                        config={props.config}
                                                                        cid={props.data.contracts[cindex].id}
                                                                        username={
                                                                            props.data.awards[index].buyers[0].identifier.legalName
                                                                                .uk_UA
                                                                        }
                                                                    />

                                                                    {props.data.contracts[cindex].lotPaymentConfirmation &&
                                                                        <ContractReadyForm
                                                                            data={props.data}
                                                                            setOpenLoader={props.setOpenLoader}
                                                                            id={props.id}
                                                                            DoUpdate={props.DoUpdate}
                                                                            config={props.config}
                                                                            cid={props.data.contracts[cindex].id}
                                                                            username={
                                                                                props.data.awards[index].buyers[0].identifier.legalName
                                                                                    .uk_UA
                                                                            }
                                                                        />}
                                                                </div>}
                                                            {props.data.contracts[cindex].status == "signed" &&
                                                                <div>
                                                                    <DocEditFormContract
                                                                        setOpenLoader={props.setOpenLoader}
                                                                        id={props.id}
                                                                        aid={props.data.awards[index].id}
                                                                        cid={props.data.contracts[cindex].id}
                                                                        DoUpdate={props.DoUpdate}
                                                                        config={props.config}
                                                                        documents={props.userdata.contracts[cindex].documents}
                                                                        data={props.data}
                                                                    />
                                                                    <ContractSignForm
                                                                        setOpenLoader={props.setOpenLoader}
                                                                        id={props.id}
                                                                        aid={props.data.awards[index].id}
                                                                        cid={props.data.contracts[cindex].id}
                                                                        DoUpdate={props.DoUpdate}
                                                                        config={props.config}
                                                                        documents={props.userdata.awards[index].documents}
                                                                        data={props.data}
                                                                        cindex={cindex}
                                                                        noNeedDocs={true}
                                                                    />
                                                                </div>}
                                                            {props.data.contracts[cindex].status == "active" &&
                                                                props.data.awards[index].id == props.data.contracts[cindex].awardId && (
                                                                    <div>
                                                                        <AlertDialogSlide
                                                                            open={completeopen}
                                                                            handleAbort={handleCompleteAbort}
                                                                            handleConfirm={handleComplete}
                                                                            msg="Підтвердіть будь ласка завершення аукціону"
                                                                        />
                                                                        <Btn
                                                                            className={classes.btn}
                                                                            variant="outlined"
                                                                            color="primary"
                                                                            onClick={handleCompleteOpen}
                                                                            fullWidth
                                                                        >
                                                                            Завершити аукціон
                                                                        </Btn>
                                                                    </div>
                                                                )}
                                                        </div>
                                                    );
                                                })}
                                                <div>
                                                    <DocEditFormAwardDisqualify
                                                        setOpenLoader={props.setOpenLoader}
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                        data={props.data}
                                                    />
                                                    {hasDisDocs(index) ? (
                                                        <DisqualifyForm
                                                            setOpenLoader={props.setOpenLoader}
                                                            id={props.id}
                                                            aid={props.data.awards[index].id}
                                                            DoUpdate={props.DoUpdate}
                                                            config={props.config}
                                                            documents={props.userdata.awards[index].documents}
                                                            data={props.data}
                                                        />
                                                    ) : (
                                                        ""
                                                    )}
                                                </div>
                                            </div>
                                            : ""}
                                    </div>
                                );
                            })}
                        </div>
                        : ""
                    : ""
            }

            {
                props.data.status == "active_awarded" || props.data.status == "pending_payment" || props.data.status == "pending_admission" ? (
                    <div>
                        {Object.keys(props.userdata).length != 0 ? (
                            <div>
                                {Object.keys(props.data.awards).map((index) => {
                                    return (
                                        <div key={index}>
                                            {/*//<Award award={props.data.awards[index]} />*/}
                                            {props.data.awards[index].status == "active" &&
                                                (props.data.sellingMethod.indexOf("timber") != -1 ||
                                                    //props.data.sellingMethod.indexOf("armaProperty-english") != -1 ||
                                                    props.data.sellingMethod.indexOf("basicSell-english") != -1 ||
                                                    props.data.sellingMethod.indexOf("basicSell-dutch") != -1 ||
                                                    props.data.sellingMethod.indexOf("sanctionedAssets") != -1 ||
                                                    props.data.sellingMethod.indexOf("alienation") != -1 ||
                                                    props.data.sellingMethod.indexOf("commercialSell") != -1 ||
                                                    props.data.sellingMethod.indexOf("subsoil") != -1 ||
                                                    props.data.sellingMethod.indexOf("bankRuptcy") != -1 ||
                                                    props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1 ||
                                                    props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1 ||
                                                    props.data.sellingMethod.indexOf("commercialPropertyLease") != -1 ||
                                                    props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
                                                    props.data.sellingMethod.indexOf("largePrivatization") != -1 ||
                                                    props.data.sellingMethod.indexOf("landRental") != -1 ||
                                                    props.data.sellingMethod.indexOf("landArrested-english") != -1 ||
                                                    props.data.sellingMethod.indexOf("landArrested-priorityEnglish") != -1 ||
                                                    props.data.sellingMethod.indexOf("landSell") != -1) ? (
                                                <div>
                                                    {Object.keys(props.data.contracts).map((cindex) => {
                                                        return (
                                                            <div key={cindex}>
                                                                {props.data.contracts[cindex].status == "paid" ? (
                                                                    <div>
                                                                        <СontractConfirmTermsDone
                                                                            data={props.data}
                                                                            setOpenLoader={props.setOpenLoader}
                                                                            id={props.id}
                                                                            DoUpdate={props.DoUpdate}
                                                                            config={props.config}
                                                                            cid={props.data.contracts[cindex].id}
                                                                            username={
                                                                                props.data.awards[index].buyers[0].identifier.legalName.uk_UA
                                                                            }
                                                                        />
                                                                    </div>
                                                                ) : (
                                                                    ""
                                                                )}
                                                                {props.data.contracts[cindex].status == "signed" ? (
                                                                    <div>
                                                                        {props.data.sellingMethod.indexOf("subsoil") == -1 &&
                                                                            props.data.contracts[cindex].lotPaymentConfirmation ? (
                                                                            <BtnWithDialog
                                                                                handleConfirm={handleConfirmContractAfterPeyment.bind(
                                                                                    this,
                                                                                    props.data.contracts[cindex].id
                                                                                )}
                                                                                dialogtitle={
                                                                                    props.data.sellingMethod.indexOf("landArrested") == -1
                                                                                        ? "Підтвердження договору" : "Підтвердження акту/договору"}
                                                                                btntitle="Підтвердити договір"
                                                                                variant="outlined"
                                                                                color="primary"
                                                                                fullWidth={true}
                                                                            />
                                                                        ) : (
                                                                            ""
                                                                        )}
                                                                        {props.data.sellingMethod.indexOf("subsoil") != -1 ? (
                                                                            <PaymentConfirmFormSubsoil
                                                                                data={props.data}
                                                                                setOpenLoader={props.setOpenLoader}
                                                                                id={props.id}
                                                                                DoUpdate={props.DoUpdate}
                                                                                config={props.config}
                                                                                cid={props.data.contracts[cindex].id}
                                                                                username={
                                                                                    props.data.awards[index].buyers[0].identifier.legalName
                                                                                        .uk_UA
                                                                                }
                                                                            />
                                                                        ) : (
                                                                            <PaymentConfirmForm
                                                                                data={props.data}
                                                                                setOpenLoader={props.setOpenLoader}
                                                                                id={props.id}
                                                                                DoUpdate={props.DoUpdate}
                                                                                config={props.config}
                                                                                cid={props.data.contracts[cindex].id}
                                                                                username={
                                                                                    props.data.awards[index].buyers[0].identifier.legalName
                                                                                        .uk_UA
                                                                                }
                                                                            />
                                                                        )}
                                                                        {props.data.sellingMethod.indexOf("subsoil") == -1 ? (
                                                                            <DocEditFormContractPayment
                                                                                setOpenLoader={props.setOpenLoader}
                                                                                id={props.id}
                                                                                aid={props.data.awards[index].id}
                                                                                cid={props.data.contracts[cindex].id}
                                                                                DoUpdate={props.DoUpdate}
                                                                                config={props.config}
                                                                                documents={props.userdata.contracts[cindex].documents}
                                                                                data={props.data}
                                                                            />
                                                                        ) : (
                                                                            ""
                                                                        )}
                                                                    </div>
                                                                ) : (
                                                                    ""
                                                                )}
                                                                {props.data.contracts[cindex].status == "pending" &&
                                                                    props.data.awards[index].id == props.data.contracts[cindex].awardId ? (
                                                                    <div>
                                                                        <DocEditFormContract
                                                                            setOpenLoader={props.setOpenLoader}
                                                                            id={props.id}
                                                                            aid={props.data.awards[index].id}
                                                                            cid={props.data.contracts[cindex].id}
                                                                            DoUpdate={props.DoUpdate}
                                                                            config={props.config}
                                                                            documents={props.userdata.contracts[cindex].documents}
                                                                            data={props.data}
                                                                        />

                                                                        {props.data.contracts[cindex].preliminaryContractSigned != undefined &&
                                                                            props.data.contracts[cindex].preliminaryContractSigned != true ? (
                                                                            <ContractPreSignForm
                                                                                setOpenLoader={props.setOpenLoader}
                                                                                id={props.id}
                                                                                aid={props.data.awards[index].id}
                                                                                cid={props.data.contracts[cindex].id}
                                                                                DoUpdate={props.DoUpdate}
                                                                                config={props.config}
                                                                                documents={props.userdata.awards[index].documents}
                                                                                data={props.data}
                                                                                cindex={cindex}
                                                                            />
                                                                        ) : (
                                                                            ""
                                                                        )}

                                                                        {
                                                                            props.data.sellingMethod.indexOf("landArrested") == -1 ||
                                                                                (props.data.sellingMethod.indexOf("landArrested") != -1
                                                                                    && props.data.contracts[cindex].securityPaymentConfirmation) ?
                                                                                (<ContractSignForm
                                                                                    setOpenLoader={props.setOpenLoader}
                                                                                    id={props.id}
                                                                                    aid={props.data.awards[index].id}
                                                                                    cid={props.data.contracts[cindex].id}
                                                                                    DoUpdate={props.DoUpdate}
                                                                                    config={props.config}
                                                                                    documents={props.userdata.awards[index].documents}
                                                                                    data={props.data}
                                                                                    cindex={cindex}
                                                                                />)
                                                                                : (
                                                                                    ""
                                                                                )}

                                                                        {props.data.sellingMethod.indexOf("landArrested") != -1 && !props.data.contracts[cindex].securityPaymentConfirmation &&
                                                                            <MuiAlert style={{ marginBottom: "1em" }} className={classes.alert} severity="info" elevation={0} variant="outlined">
                                                                                Увага! Забезпечувальний платіж не сплачено. Без підтвердження сплати
                                                                                забезпечувального платежу неможливе завершення роботи з договором.
                                                                                (Дія на стороні адміністратора майданчика переможця аукціону)
                                                                            </MuiAlert>}
                                                                    </div>
                                                                ) : (
                                                                    <div></div>
                                                                )}
                                                                {props.data.contracts[cindex].status == "active" &&
                                                                    props.data.awards[index].id == props.data.contracts[cindex].awardId ? (
                                                                    <div>
                                                                        <AlertDialogSlide
                                                                            open={completeopen}
                                                                            handleAbort={handleCompleteAbort}
                                                                            handleConfirm={handleComplete}
                                                                            msg="Підтвердіть будь ласка завершення аукціону"
                                                                        />
                                                                        <Btn
                                                                            className={classes.btn}
                                                                            variant="outlined"
                                                                            color="primary"
                                                                            onClick={handleCompleteOpen}
                                                                            fullWidth
                                                                        >
                                                                            Завершити аукціон
                                                                        </Btn>
                                                                        {/*
                                                                    <DocEditFormContract
                                                                        setOpenLoader={props.setOpenLoader}
                                                                        id={props.id}
                                                                        aid={props.data.awards[index].id}
                                                                        cid={props.data.contracts[cindex].id}
                                                                        DoUpdate={props.DoUpdate}
                                                                        config={props.config}
                                                                        documents={props.userdata.contracts[cindex].documents}
                                                                        data={props.data}
                                                                    />
                                                                    */}
                                                                    </div>
                                                                ) : (
                                                                    <div></div>
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                    {props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1 ||
                                                        props.data.sellingMethod.indexOf("landArrested-english") != -1 ||
                                                        props.data.sellingMethod.indexOf("landArrested-priorityEnglish") != -1 ||
                                                        props.data.sellingMethod.indexOf("landRental") != -1 ||
                                                        props.data.sellingMethod.indexOf("basicSell") != -1 ||
                                                        props.data.sellingMethod.indexOf("sanctionedAssets") != -1 ||
                                                        props.data.sellingMethod.indexOf("armaProperty") != -1 ||
                                                        props.data.sellingMethod.indexOf("alienation") != -1 ||
                                                        props.data.sellingMethod.indexOf("commercialSell") != -1 ||
                                                        props.data.sellingMethod.indexOf("subsoil") != -1 ||
                                                        props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1 ||
                                                        props.data.sellingMethod.indexOf("commercialPropertyLease") != -1 ||
                                                        props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
                                                        props.data.sellingMethod.indexOf("largePrivatization") != -1 ||
                                                        (props.data.sellingMethod.indexOf("bankRuptcy") != -1 &&
                                                            props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") == -1) ||
                                                        props.data.sellingMethod.indexOf("landSell") != -1 ? (
                                                        <div>
                                                            <DocEditFormAwardDisqualify
                                                                setOpenLoader={props.setOpenLoader}
                                                                id={props.id}
                                                                aid={props.data.awards[index].id}
                                                                DoUpdate={props.DoUpdate}
                                                                config={props.config}
                                                                documents={props.userdata.awards[index].documents}
                                                                data={props.data}
                                                            />
                                                            {hasDisDocs(index) ? (
                                                                <DisqualifyForm
                                                                    setOpenLoader={props.setOpenLoader}
                                                                    id={props.id}
                                                                    aid={props.data.awards[index].id}
                                                                    DoUpdate={props.DoUpdate}
                                                                    config={props.config}
                                                                    documents={props.userdata.awards[index].documents}
                                                                    data={props.data}
                                                                />
                                                            ) : (
                                                                ""
                                                            )}
                                                        </div>
                                                    ) : (
                                                        ""
                                                    )}
                                                </div>
                                            ) : (
                                                <div></div>
                                            )}
                                            {props.data.awards.length == 1 &&
                                                props.data.awards[index].status == "pending" &&
                                                props.data.sellingMethod.indexOf("timber") != -1 ? (
                                                <div>
                                                    <RejectionForm
                                                        setOpenLoader={props.setOpenLoader}
                                                        id={props.id}
                                                        aid={props.data.awards[index].id}
                                                        DoUpdate={props.DoUpdate}
                                                        config={props.config}
                                                        documents={props.userdata.awards[index].documents}
                                                    />
                                                </div>
                                            ) : (
                                                ""
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div></div>
                        )}
                    </div>
                ) : (
                    <div></div>
                )
            }

            {
                Object.keys(props.userdata).length != 0 &&
                    //props.data.status != "active_auction" &&
                    props.data.status != "unsuccessful" &&
                    props.data.status != "cancelled" &&
                    props.data.status != "complete" ? (
                    <div>
                        {props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") != -1 ? (
                            <CancellationFormWA
                                data={props.data}
                                setOpenLoader={props.setOpenLoader}
                                id={props.id}
                                DoUpdate={props.DoUpdate}
                                config={props.config}
                            />
                        ) : (
                            <CancellationForm
                                data={props.data}
                                setOpenLoader={props.setOpenLoader}
                                id={props.id}
                                DoUpdate={props.DoUpdate}
                                config={props.config}
                            />
                        )}
                    </div>
                ) : (
                    <div></div>
                )
            }

            {
                Object.keys(props.userdata).length != 0
                    && props.data.status == "cancelled"
                    && props.data.sellingMethod.indexOf("armaProperty") == -1 ? (
                    <div>
                        <PostCancellationForm
                            data={props.data}
                            userdata={props.userdata}
                            setOpenLoader={props.setOpenLoader}
                            id={props.id}
                            DoUpdate={props.DoUpdate}
                            config={props.config}
                        />
                    </div>
                ) : (
                    <div></div>
                )
            }

            {
                Object.keys(props.userdata).length != 0 ? (
                    <div>
                        {props.data.sellingMethod.indexOf("legitimatePropertyLease-priorityEnglish") != -1 &&
                            (props.data.status == "unsuccessful" || props.data.status == "cancelled") ? (
                            <Tooltip
                                title="Для публікації аукціону з оренди після втрати переважного права, необхідно змінити або зазначити тип обʼєкта в переліку 'Перший' тип та перейти до публікації аукціону"
                                placement="left"
                            >
                                <Btn
                                    className={classes.btn}
                                    variant="outlined"
                                    color="default"
                                    onClick={() => {
                                        window.open("/site/cdb3/registry/objects/" + props.data.registryId);
                                    }}
                                    fullWidth
                                >
                                    Створити аукціон
                                </Btn>
                            </Tooltip>
                        ) : (
                            ""
                        )}
                        {props.data.sellingMethod.indexOf("legitimatePropertyLease") == -1 ||
                            props.data.sellingMethod.indexOf("legitimatePropertyLease-priorityEnglish") != -1 ? (
                            props.data.sellingMethod.indexOf("smallPrivatization") == -1 &&
                                props.data.sellingMethod.indexOf("largePrivatization") == -1 ? (
                                <div>
                                    {props.data.sellingMethod.indexOf("sanctionedAssets") == -1 && (
                                        <Btn
                                            className={classes.btn}
                                            variant="outlined"
                                            color="default"
                                            onClick={handleSaveDraft}
                                            fullWidth
                                        >
                                            Створити копію аукціону
                                        </Btn>
                                    )}
                                    {!props.config.PROISTEST && <Btn
                                        className={classes.btn}
                                        variant="outlined"
                                        color="default"
                                        onClick={handleSaveNextDraft}
                                        fullWidth
                                    >
                                        Створити копію наступного аукціону
                                    </Btn>}
                                    {!props.config.PROISTEST && <Btn
                                        className={classes.btn}
                                        variant="outlined"
                                        color="default"
                                        onClick={handleSaveNextDutchDraft}
                                        fullWidth
                                    >
                                        Створити копію наступного голландського аукціону
                                    </Btn>}
                                </div>
                            ) : (
                                ""
                            )
                        ) : (
                            <div>
                                {props.data.tenderAttempts == 2 ? (
                                    <div>
                                        <Btn className={classes.btn} variant="outlined" color="default" onClick={handleSaveDraft} fullWidth>
                                            Створити копію аукціону зі зниженням стартової ціни
                                        </Btn>
                                        <Btn
                                            className={classes.btn}
                                            variant="outlined"
                                            color="default"
                                            onClick={() => {
                                                var tmpdata = props.userdata;
                                                tmpdata.tenderAttempts = 3;
                                                tmpdata.previousAuctionId = props.data.auctionId;
                                                tmpdata.auctionPeriod.startDate = "";
                                                tmpdata.sellingMethod = "legitimatePropertyLease-dutch";
                                                tmpdata.repeat = 1;
                                                props.setDataForEdit(tmpdata);
                                                props.setPage("form_LPLease_dutch");
                                            }}
                                            fullWidth
                                        >
                                            Створити аукціон за методом покрокового зниження
                                        </Btn>
                                    </div>
                                ) : props.data.tenderAttempts == 3 ? (
                                    <div>
                                        <Btn
                                            className={classes.btn}
                                            variant="outlined"
                                            color="default"
                                            onClick={() => {
                                                var tmpdata = props.userdata;
                                                tmpdata.tenderAttempts = 3;
                                                tmpdata.previousAuctionId = props.data.auctionId;
                                                tmpdata.auctionPeriod.startDate = "";
                                                tmpdata.sellingMethod = "legitimatePropertyLease-dutch";
                                                tmpdata.repeat = 1;
                                                props.setDataForEdit(tmpdata);
                                                props.setPage("form_LPLease_dutch");
                                            }}
                                            fullWidth
                                        >
                                            Створити копію аукціону за методом покрокового зниження
                                        </Btn>
                                    </div>
                                ) : (
                                    <div>
                                        <Btn className={classes.btn} variant="outlined" color="default" onClick={handleSaveDraft} fullWidth>
                                            Створити копію аукціону
                                        </Btn>
                                        <Btn
                                            className={classes.btn}
                                            variant="outlined"
                                            color="default"
                                            onClick={() => {
                                                var tmpdata = props.userdata;
                                                tmpdata.tenderAttempts = 2;
                                                tmpdata.previousAuctionId = props.data.auctionId;
                                                tmpdata.auctionPeriod.startDate = "";
                                                tmpdata.repeat = 1;
                                                props.setDataForEdit(tmpdata);
                                                props.setPage("form_LPLease");
                                            }}
                                            fullWidth
                                        >
                                            Створити аукціон із зниженням стартової ціни
                                        </Btn>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ) : (
                    <div></div>
                )
            }

            {/*props.data.status == "unsuccessful" ? (
                <div>
                    <Btn className={classes.btn} variant="outlined" color="default" onClick={handleSaveRepeat} fullWidth>
                        Повторна публікація
                    </Btn>
                </div>
            ) : (
                <div></div>
            )*/}
        </div >
    );
}
