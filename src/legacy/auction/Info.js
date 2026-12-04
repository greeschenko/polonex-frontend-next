import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";

import InfoItems from "./InfoItems.js";
import InfoOrg from "./InfoOrg.js";
import InfoContactPoint from "./InfoContactPoint.js";
import InfoOrgOne from "./InfoOrgOne.js";
import InfoOrgs from "./InfoOrgs.js";
import InfoDocs from "./InfoDocs.js";
import InfoHistory from "./InfoHistory.js";
import InfoQuestions from "./InfoQuestions.js";
import InfoBids from "./InfoBids.js";
import InfoCancel from "./InfoCancel.js";
import InfoBank from "./InfoBank.js";
import InfoBanks from "./InfoBanks.js";
import InfoContracts from "./InfoContracts.js";
import InfoProlongations from "./InfoProlongations.js";
import InfoRules from "./InfoRules.js";
import InfoSchedule from "./InfoSchedule.js";
import InfoArrests from "./InfoArrests.js";
import InfoAdditionalInformation from "./InfoAdditionalInformation.js";


const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
    },
    title: {
        paddingBottom: "1em",
    },
}));

export default function Info(props) {
    const classes = useStyles();
    const [value, setValue] = React.useState(0);
    const [datachange, setDataChange] = React.useState(0);

    const [page, setPage] = React.useState("items");

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    React.useEffect(() => {
        if (
            (props.config.PROUSERROLE == "admin" && props.userdata != null && Object.keys(props.userdata).length != 0) ||
            (props.data.bids && props.data.bids.length > 0) ||
            props.data.sellingMethod.indexOf("basicSell-withoutAuction") != -1 ||
            props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") != -1 ||
            props.data.sellingMethod.indexOf("landArrested-withoutAuction") != -1
        ) {
            setPage("bids");
        }
        if (props.data.cancellations && props.data.cancellations.length) {
            setPage("cancel");
        }
        if (props.data.contracts) {
            setPage("contracts");
        }
    }, [props.userdata]);

    return (
        <div className={classes.root}>
            <Tabs
                value={value}
                onChange={handleChange}
                indicatorColor="primary"
                textColor="primary"
                scrollButtons="auto"
                variant="scrollable"
            //centered
            >
                {props.data.contracts ? (
                    <Tab
                        label={props.data.sellingMethod.indexOf("landArrested") == -1 ? "Договір" : "Акт договір"}
                        onClick={() => {
                            setPage("contracts");
                        }}
                    />
                ) : (
                    ""
                )}
                {props.data.cancellations && props.data.cancellations.length > 0 ? (
                    <Tab
                        label="Скасування аукціону"
                        onClick={() => {
                            setPage("cancel");
                        }}
                    />
                ) : (
                    ""
                )}
                {(props.config.PROUSERROLE == "admin" && props.userdata != null && Object.keys(props.userdata).length != 0) ||
                    (props.data.bids && props.data.bids.length > 0) ? (
                    <Tab
                        label={props.data.bids && props.data.bids.length > 0 ? "Рішення" : "Пропозиції"}
                        onClick={() => {
                            setPage("bids");
                        }}
                    />
                ) : (
                    ""
                )}
                {props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") != -1
                    || props.data.sellingMethod.indexOf("basicSell-withoutAuction") != -1
                    || props.data.sellingMethod.indexOf("landArrested-withoutAuction") != -1 ? (
                    <Tab
                        label={"Рішення"}
                        onClick={() => {
                            setPage("bids");
                        }}
                    />
                ) : (
                    ""
                )}
                {props.data.prolongations ? (
                    <Tab
                        label="Пролонгації"
                        onClick={() => {
                            setPage("prolongations");
                        }}
                    />
                ) : (
                    ""
                )}
                <Tab
                    label="Склад лота"
                    onClick={() => {
                        setPage("items");
                    }}
                />
                {props.data.arrests ? (
                    <Tab
                        label="Виконавчі провадження"
                        onClick={() => {
                            setPage("arrests");
                        }}
                    />
                ) : (
                    ""
                )}
                {props.data.schedule && Object.keys(props.data.schedule).length != 0 ? (
                    <Tab
                        label="Графік"
                        onClick={() => {
                            setPage("schedule");
                        }}
                    />
                ) : (
                    ""
                )}
                {props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1 
                    || props.data.sellingMethod.indexOf("regulationsPropertyLease-priorityEnglish") != -1 
                    || props.data.sellingMethod.indexOf("commercialPropertyLease-priorityEnglish") != -1 
                    || props.data.sellingMethod.indexOf("commercialSell-priorityEnglish") != -1 
                    ? (
                    <Tab
                        label="Організації"
                        onClick={() => {
                            setPage("organizations");
                        }}
                    />
                ) : (
                    <Tab
                        label={props.data.sellingMethod.indexOf("armaProperty") != -1 ? "Замовник" : "Організатор"}
                        onClick={() => {
                            setPage("org");
                        }}
                    />
                )}

                {props.data.contactPoint ? (
                    <Tab
                        label="Відповідальна особа"
                        onClick={() => {
                            setPage("contactPoint");
                        }}
                    />
                ) : (
                    ""
                )}

                {props.data.assetHolder ? (
                    <Tab
                        label="Балансоутримувач"
                        onClick={() => {
                            setPage("assetHolder");
                        }}
                    />
                ) : (
                    ""
                )}

                {props.data.previousAuctionBidder ? (
                    <Tab
                        label="Учасник з попереднього аукціону"
                        onClick={() => {
                            setPage("previousAuctionBidder");
                        }}
                    />
                ) : (
                    ""
                )}

                {props.data.currentTenants != undefined ? (
                    <Tab
                        label="Пріоритет учасника"
                        onClick={() => {
                            setPage("currentTenant");
                        }}
                    />
                ) : (
                    ""
                )}

                {props.data.debtorInformation ? (
                    <Tab
                        label="Інформація про боржника"
                        onClick={() => {
                            setPage("debtorInformation");
                        }}
                    />
                ) : (
                    ""
                )}

                {props.data.organizationEntity ? (
                    <Tab
                        label="Організатор"
                        onClick={() => {
                            setPage("organizationEntity");
                        }}
                    />
                ) : (
                    ""
                )}

                {props.data.bankAccount &&
                    ((props.data.status != "active_rectification" &&
                        props.data.status != "active_tendering" &&
                        props.data.status != "active_auction") ||
                        (props.config.PROUSERROLE == "org" && Object.keys(props.userdata).length != 0)) ? (
                    <Tab
                        label="Рахунки"
                        onClick={() => {
                            setPage("bankAccount");
                        }}
                    />
                ) : (
                    ""
                )}
                {props.data.bankAccounts &&
                    ((props.data.status != "active_rectification" &&
                        props.data.status != "active_tendering" &&
                        props.data.status != "active_auction") ||
                        (props.config.PROUSERROLE == "org" && Object.keys(props.userdata).length != 0)) ? (
                    <Tab
                        label="Рахунки"
                        onClick={() => {
                            setPage("bankAccounts");
                        }}
                    />
                ) : (
                    ""
                )}
                {props.data.leaseRules && Object.keys(props.data.leaseRules).length != 0 ? (
                    <Tab
                        label="Правила"
                        onClick={() => {
                            setPage("rules");
                        }}
                    />
                ) : (
                    ""
                )}
                {props.data.additionalInformation && Object.keys(props.data.additionalInformation).length != 0 ? (
                    <Tab
                        label="Додаткова інформація"
                        onClick={() => {
                            setPage("additionalInformation");
                        }}
                    />
                ) : (
                    ""
                )}
                <Tab
                    label="Документи"
                    onClick={() => {
                        setPage("docs");
                    }}
                />
                {/*<Tab
                    label="Історія лоту"
                    onClick={() => {
                        setPage("history");
                    }}
                />*/}
                {props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") == -1
                    && props.data.sellingMethod.indexOf("landArrested-withoutAuction") == -1
                    && props.data.sellingMethod.indexOf("basicSell-withoutAuction") == -1
                    && props.data.sellingMethod.indexOf("largePrivatization") == -1 ? (
                    <Tab
                        label="Запитання"
                        onClick={() => {
                            setPage("questions");
                        }}
                    />
                ) : (
                    ""
                )}
            </Tabs>
            <div>
                {(page == "items" && <InfoItems data={props.data} />) ||
                    (page == "org" && <InfoOrg data={props.data} />) ||
                    (page == "contactPoint" && <InfoContactPoint data={props.data} />) ||
                    (page == "previousAuctionBidder" && <InfoOrgOne data={props.data.previousAuctionBidder} />) ||
                    (page == "currentTenant" && <div>
                        <InfoOrgOne data={props.data.currentTenants[0]} title="Дані про учасників з переважним правом" />
                        {props.data.currentTenants[1] != undefined ?
                            <InfoOrgOne data={props.data.currentTenants[1]} title="Дані про учасників з переважним правом" /> : ""}
                    </div>) ||
                    (page == "debtorInformation" && <InfoOrgOne data={props.data.debtorInformation} />) ||
                    (page == "organizationEntity" && <InfoOrgOne title="Контактні дані організатора аукціону" data={props.data.organizationEntity} />) ||
                    (page == "organizations" && <InfoOrgs data={props.data} />) ||
                    (page == "assetHolder" && <InfoOrgOne data={props.data.assetHolder} />) ||
                    (page == "docs" && (
                        <InfoDocs setOpenLoader={props.setOpenLoader} config={props.config} data={props.data} id={props.id} />
                    )) ||
                    (page == "cancel" && <InfoCancel config={props.config} data={props.data} />) ||
                    (page == "bankAccount" && <InfoBank config={props.config} data={props.data} />) ||
                    (page == "bankAccounts" && <InfoBanks config={props.config} data={props.data} />) ||
                    (page == "bids" && (
                        <InfoBids
                            id={props.id}
                            config={props.config}
                            data={props.data}
                            userdata={props.userdata}
                            DoUpdate={props.DoUpdate}
                            setOpenLoader={props.setOpenLoader}
                        />
                    )) ||
                    (page == "additionalInformation" && (
                        <InfoAdditionalInformation config={props.config} data={props.data}  id={props.id} />
                    )) ||
                    (page == "contracts" && (
                        <InfoContracts id={props.id} setOpenLoader={props.setOpenLoader} config={props.config} data={props.data} />
                    )) ||
                    (page == "arrests" && (
                        <InfoArrests id={props.id} setOpenLoader={props.setOpenLoader} config={props.config} data={props.data} />
                    )) ||
                    (page == "prolongations" && <InfoProlongations config={props.config} data={props.data} />) ||
                    (page == "rules" && <InfoRules config={props.config} data={props.data} />) ||
                    (page == "schedule" && <InfoSchedule config={props.config} data={props.data} />) ||
                    //(page == "history" && <InfoHistory data={props.data} />) ||
                    (page == "questions" && (
                        <InfoQuestions
                            setOpenLoader={props.setOpenLoader}
                            data={props.data}
                            userdata={props.userdata}
                            id={props.id}
                            DoUpdate={props.DoUpdate}
                            questionslist={props.questionslist}
                            config={props.config}
                        />
                    ))}
            </div>
        </div>
    );
}
