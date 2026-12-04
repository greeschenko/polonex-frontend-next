import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import Box from "@material-ui/core/Box";

import DescriptionIcon from "@material-ui/icons/Description";
import VpnKeyIcon from "@material-ui/icons/VpnKey";
import CloudDownloadOutlinedIcon from "@material-ui/icons/CloudDownloadOutlined";

//import Btn from "../components/Btn.js";

const TypeList = {
    illustration: { uk_UA: "Ілюстрація" },
    notice: { uk_UA: "Паспорт торгів" },
    technicalSpecifications: { uk_UA: "Технічні специфікації" },
    evaluationCriteria: { uk_UA: "Перелік даних, які надаються заявниками" },
    x_presentation: { uk_UA: "Презентація" },
    cancellationDetails: { uk_UA: "Причини скасування" },
    digitalSignature: { uk_UA: "Цифровий підпис" },
    commercialProposal: { uk_UA: "Заява на участь" },
    qualificationDocuments: { uk_UA: "Документи що підтверджують відповідність вимогам" },
    eligibilityDocuments: { uk_UA: "Документи що підтверджують відповідність" },
    auctionProtocol: { uk_UA: "Протокол аукціону" },
    //rejectionProtocol: { uk_UA: "Документ, що підтверджує дискваліфікацію" },
    //act: { uk_UA: "Документ, що підтверджує відмову" },
    rejectionProtocol: { uk_UA: "Протокол відхилення" },
    act: { uk_UA: "Акт про відмову" },
    contractProforma: { uk_UA: "Типова форма договору" },
    contractProformaEN: { uk_UA: "Типова форма договору (англ.)" },
    clarifications: { uk_UA: "Погодження змін до опису лоту. Опис причин редагування." },
    x_dgfPublicAssetCertificate: { uk_UA: "Публічний паспорт активу (майна)" },
    bidders: { uk_UA: "Інформація про учасників" },
    x_nda: { uk_UA: "Договір про нерозголошення (NDA)" },
    contractNotice: { uk_UA: "Повідомлення про договір" },
    contractSigned: { uk_UA: "Підписаний договір" },
    contractAnnexe: { uk_UA: "Додатки до договору" },
    paymentDetails: { uk_UA: "Документ, що підтверджує сплату" },
    prolongationProtocol: { uk_UA: "Протокол пролонгації" },
    x_nonSanctionedStatement: { uk_UA: "Заява про непоширення обмежувальних заходів (санкції)" },
    x_tenderersRegisterExtract: { uk_UA: "Витяг з ЄДРПОУ" },
    x_passport: { uk_UA: "Копія паспорта" },
    x_IPN: { uk_UA: "Копія ІПН" },
    x_nonResidentRegistrations: { uk_UA: "Документ про реєстрацію у державі її місцезнаходження (нерезидент)" },
    x_itemPlan: { uk_UA: "Поверховий план об'єкта або план поверха" },
    x_approvedDocument: { uk_UA: "Копія рішень, дозволів та згоди" },
    x_agreementCopy: { uk_UA: "Копії договорів" },
    x_leaseObjectInformation: { uk_UA: "Характеристики та документи об’єкта оренди" },
    x_assessmentDocument: { uk_UA: "Документи щодо оцінки об'єкта" },
    x_currentTenantDocument: { uk_UA: "Документи щодо прав чинного орендаря" },
    x_registrationFeeApproval: { uk_UA: "Документ, що підтверджує сплату реєстраційного внеску" },
    x_guaranteeApproval: { uk_UA: "Документ, що підтверджує сплату гарантійного внеску" },
    x_ultimateBeneficiaryInfo: { uk_UA: "Інформація про кінцевого бенефіціарного власника" },
    paymentInformation: { uk_UA: "Інформація про повний розрахунок" },
    x_auctionDocumentationPackage: { uk_UA: "Пакет аукціонної документації" },
    x_submissionBidProcedure: { uk_UA: "Порядок подання заявок для участі в аукціоні" },
    x_nonSanctionedRequirements: { uk_UA: "Вимоги до заявників (санкції)" },
    x_brokerPaymentConditions: { uk_UA: "Порядок та строки сплати винагороди оператору" },
    x_qualificationSigningTerms: { uk_UA: "Строки підписання протоколу проведення аукціону та договорів купівлі-продажу" },
    contractSignedEN: { uk_UA: "Підписаний договір (англ.)" },
    partialPayment: { uk_UA: "Інформація про часткову оплату" },
    preliminaryContract: {
        uk_UA: "Попередній договір",
        en_US: "Preliminary contract",
    },
    saleProtocol: {
        uk_UA: "Протокол про продаж майна ЗК",
    },
    applicationOfTheSecuredCreditor: {
        uk_UA: "Заява забезпеченого кредитора",
    },
    admissionReason: {
        uk_UA: "Підстави для допуску дискваліфікованого учасника",
        en_US: "Reasons for admission for previously disqualified",
    },
    writtenConsent: {
        uk_UA: "Письмова згода потенційного покупця щодо взяття на себе зобов'язань, визначених умовами продажу",
        en_US: "Written consent with commitments",
    },
    financialStatements: {
        uk_UA: "Остання річна або квартальна фінансова звітність",
        en_US: "Financial statements",
    },
    noRestrictionsStatement: {
        uk_UA:
            'Заява про те, що потенційний покупець не підпадає під обмеження, передбачені статтею 8 ЗУ "Про приватизацію державного майна"',
        en_US: "Buyer is not under restrictions of article 8 of the Law statement",
    },
    objectAcquaintance: {
        uk_UA: "Заява про ознайомлення з об'єктом",
        en_US: "Statement of acquaintance with the object",
    },
    additionalAgreement: {
        uk_UA: "Додаткова угода",
        en_US: "Additional agreement",
    },
    securityPayment: {
        uk_UA: "Підтвердження сплати забезпечувального платежу",
    },
    agreement: {
        uk_UA: "Згода про взяття на себе зобов’язань, визначених умовами продажу",
        en_US: "Agreement to assume the obligations specified in the terms of sale",
    },
};

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
        padding: "1em 0",
    },
    orders: {
        margin: "0.5em 0",
        textAlign: "justify",
    },
    doc: {
        display: "flex",
        borderBottom: "1px solid #ccc",
        "& > *": {
            margin: theme.spacing(1),
        },
        [theme.breakpoints.between("xs", "sm")]: {
            flexDirection: "column",
        },
    },
    docsignature: {
        display: "flex",
        paddingLeft: "1em",
        zoom: "0.8",
        borderBottom: "1px solid #ccc",
        "& > *": {
            margin: theme.spacing(1),
        },
        [theme.breakpoints.between("xs", "sm")]: {
            flexDirection: "column",
        },
    },
    doctitle: {
        flexGrow: 1,
    },
    title: {
        padding: "1em 0",
    },
    uploadAllWrap: {
        textAlign: "right",
        paddingTop: "2.5em !important",
    },
}));

function DateFormater(props) {
    var res = "";
    if (props.date) {
        var start = new Date(props.date);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

export default function ViewDocs(props) {
    const classes = useStyles();

    const getTypeName = (type) => {
        var res = TypeList;
        if (props.typeList != undefined) {
            res = props.typeList;
        }
        return res[type] && res[type].uk_UA ? res[type].uk_UA : "";
    };

    return (
        <div className={props.data.documentType != "digitalSignature" ? classes.doc : classes.docsignature}>
            <div>
                {props.data.documentType == "digitalSignature" ? <VpnKeyIcon color="secondary" /> : <DescriptionIcon color="primary" />}
            </div>
            <div className={classes.doctitle}>
                <Box color="primary.main">{props.data.title.uk_UA}</Box>
                <Box color="text.secondary">{getTypeName(props.data.documentType)}</Box>
            </div>
            <Box color="text.disabled">
                <DateFormater date={props.data.dateModified} />
            </Box>
            <div>
                <CloudDownloadOutlinedIcon
                    style={{ cursor: "pointer" }}
                    color="primary"
                    onClick={() => {
                        if (props.data.url.indexOf("private") != -1 && props.aid && props.config && props.config.PROUSERTOCKEN) {
                            var method = "POST";
                            var url = "/api/cdb3/procedures/" + props.aid + "/getprivatetoken/" + props.data.id;
                            fetch(url, {
                                method: method,
                                //body: JSON.stringify(formdata),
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
                                                alert(res.errors);
                                            } else {
                                                if (res.data.acc_token != "") {
                                                    if (props.config.PROUSERROLE == "org" /*|| props.config.PROUSERROLE == "memb"*/) {
                                                        var dlink =
                                                            props.config.PRODOCURL +
                                                            "/api/procedures/" +
                                                            props.aid +
                                                            "/bids/" +
                                                            props.bid +
                                                            "/documents/" +
                                                            props.data.id +
                                                            "/download?acc_token=" +
                                                            res.data.acc_token;

                                                        console.log(dlink);

                                                        window.open(dlink);
                                                    } else {
                                                        window.open(props.data.url + "?token=" + res.data.acc_token);
                                                    }
                                                } else {
                                                    alert("Доступ заборонено");
                                                }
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
                        } else {
                            window.open(props.data.url);
                        }
                        return false;
                    }}
                />
            </div>
        </div>
    );
}
