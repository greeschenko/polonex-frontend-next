import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import DefList from "../components/DefList.js";
import Grid from "@material-ui/core/Grid";

import ViewDocs from "./ViewDocs.js";

import Typography from "@material-ui/core/Typography";
import InfoBankOne from "./InfoBankOne.js";

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
    },
}));

const typeList = {
    "UA-EDR": {
        en_US: "EDRPOU",
        uk_UA: "ЄДРПОУ",
        pattern: "[0-9]{8}$",
    },
    "UA-MFO": {
        en_US: "MFO",
        uk_UA: "МФО банку",
        pattern: "[0-9]{6}$",
    },
    "UA-accountNumber": {
        en_US: "Account number",
        uk_UA: "Банківський рахунок",
        pattern: "[0-9]{5,}$",
    },
    "UA-IBAN": {
        en_US: "IBAN",
        uk_UA: "Номер банківського рахунку в форматі IBAN",
        pattern: "[a-zA-Z]{2}[0-9]{27}$",
    },
};

const accountTypeList = {
    registrationFee: {
        en_US: "Registration fee",
        uk_UA: "Реєстраційний внесок",
    },
    guarantee: {
        en_US: "Guarantee",
        uk_UA: "Гарантійний внесок",
    },
    organizer: {
        en_US: "Organizer",
        uk_UA: "Організатор",
    },
    advancePayment: {
        en_US: "Advance payment",
        uk_UA: "Авансовий внесок",
    },
    securityDeposit: {
        en_US: "Security deposit",
        uk_UA: "Забезпечувальний депозит",
    },
    improvementCompensation: {
        en_US: "Compensation for permanent improvements",
        uk_UA: "Компенсація невід’ємних поліпшень",
    },
    lease: {
        en_US: "Lease payments",
        uk_UA: "Орендні платежі",
    },
    other: {
        en_US: "Other payments",
        uk_UA: "Інші платежі",
    },
    payment: {
        en_US: "Lot payments",
        uk_UA: "Плата за лот",
    },
    preparationPayment: {
        en_US: "Lot preparation payments",
        uk_UA: "Плата за підготовку лота",
    },
};

function AccountsFormater(props) {
    if (props.data && props.data.length > 0) {
        return (
            <div>
                {Object.keys(props.data).map((index) => {
                    return (
                        <DefList
                            key={index}
                            data={[
                                {
                                    name: "Назва банку",
                                    value: props.data[index].bankName ? props.data[index].bankName.uk_UA : "",
                                    hint: "",
                                },
                                {
                                    name: "Опис",
                                    value: props.data[index].description ? props.data[index].description.uk_UA : "",
                                    hint: "",
                                },
                                {
                                    name: props.data[index].accountIdentifications[0]
                                        ? typeList[props.data[index].accountIdentifications[0].scheme].uk_UA
                                        : "",
                                    value: props.data[index].accountIdentifications[0]
                                        ? props.data[index].accountIdentifications[0].id
                                        : "",
                                    hint: "",
                                },
                                {
                                    name: props.data[index].accountIdentifications[1]
                                        ? typeList[props.data[index].accountIdentifications[1].scheme].uk_UA
                                        : "",
                                    value: props.data[index].accountIdentifications[1]
                                        ? props.data[index].accountIdentifications[1].id
                                        : "",
                                    hint: "",
                                },
                                {
                                    name: props.data[index].accountIdentifications[2]
                                        ? typeList[props.data[index].accountIdentifications[2].scheme].uk_UA
                                        : "",
                                    value: props.data[index].accountIdentifications[2]
                                        ? props.data[index].accountIdentifications[2].id
                                        : "",
                                    hint: "",
                                },
                                {
                                    name: props.data[index].accountIdentifications[3]
                                        ? typeList[props.data[index].accountIdentifications[3].scheme].uk_UA
                                        : "",
                                    value: props.data[index].accountIdentifications[3]
                                        ? props.data[index].accountIdentifications[3].id
                                        : "",
                                    hint: "",
                                },
                                {
                                    name: "Призначення платежу",
                                    value: props.data[index].paymentPurpose ? props.data[index].paymentPurpose.uk_UA : "",
                                    hint: "",
                                },
                                {
                                    name: "Валюта",
                                    value: props.data[index].currency,
                                    hint: "",
                                },
                                {
                                    name: "Реквізити одержувача",
                                    value:
                                        //props.data[index].accountHolder.name.uk_UA +
                                        //" " +
                                        props.data[index].accountHolder.identifier.scheme +
                                        " " +
                                        props.data[index].accountHolder.identifier.id +
                                        " " +
                                        props.data[index].accountHolder.identifier.legalName.uk_UA +
                                        " ",
                                    hint: "",
                                },
                            ]}
                        />
                    );
                })}
            </div>
        );
    } else {
        return "";
    }
}

export default function InfoBanks(props) {
    const classes = useStyles();
    var Accounts = {};

    if (props.data.bankAccounts != undefined) {
        Accounts = props.data.bankAccounts;
    } else if (props.data.initialProps.bankAccounts != undefined) {
        Accounts = props.data.initialProps.bankAccounts;
    }

    return (
        <div className={classes.root}>
            {Object.keys(Accounts).map((index) => {
                return (
                    <div>
                        <DefList
                            key={index}
                            data={[
                                {
                                    name: "Тип рахунку",
                                    value: accountTypeList[Accounts[index].accountType].uk_UA || "",
                                    hint: "",
                                },
                                {
                                    name: "Рахунки",
                                    value: <AccountsFormater data={Accounts[index].accounts} />,
                                    hint: "",
                                },
                            ]}
                        />
                    </div>
                );
            })}
        </div>
    );
}
