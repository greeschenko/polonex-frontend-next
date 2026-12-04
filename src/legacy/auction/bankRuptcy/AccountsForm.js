import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import BtnSquare from "../../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import MenuItem from "@material-ui/core/MenuItem";
import InputAdornment from "@material-ui/core/InputAdornment";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";

import MapSelect from "../../components/MapSelect.js";

import ROFItemsJpcProps from "../../register/ROFItemsJpcProps.js";
import ROFItemsReProps from "../../register/ROFItemsReProps.js";
import ROFItemsVehicleProps from "../../register/ROFItemsVehicleProps.js";

import TreeSelect from "../../components/TreeSelect.js";

import AccountsFormOne from "./AccountsFormOne.js";

const useStyles = makeStyles((theme) => ({
    root: {},
    bottombtn: {
        paddingTop: "2em",
    },
    addbtn: {
        paddingTop: "2em",
    },
}));

const ua_identifiersList = {
    "UA-EDR": {
        country: "Ukraine",
        legalNameEn: "EDRPOU",
        legalNameUa: "ЄДРПОУ",
        pattern: "[0-9]{8}$",
    },
    "UA-IPN": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН",
        pattern: "[0-9]{10}$",
    },
    "UA-PASSPORT": {
        country: "Ukraine",
        legalNameEn: "Passport",
        legalNameUa: "Паспорт",
        pattern: "[А-ЯA-Z]{2}[0-9]{6}$",
    },
    "UA-ID-CARD": {
        country: "Ukraine",
        legalNameEn: "ID Card",
        legalNameUa: "ID-карта",
        pattern: "[0-9]{9}$",
    },
    "UA-IPN-FOP": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН (ФОП)",
        pattern: "[0-9]{10}$",
    },
};

const holderTypeList = {
    balanceHolder: {
        en_US: "Balance holder",
        uk_UA: "Балансоутримувач",
    },
    landlord: {
        en_US: "Landlord",
        uk_UA: "Орендодавець",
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

const currencyList = ["UAH"];

export default function AccountsForm(props) {
    const classes = useStyles();

    /*const isEmptyAccount = (aname) => {
        var res = true;
        var namelist = [
            aname + ".bankName.uk_UA",
            aname + ".accountIdentifications.0.id",
            aname + ".accountIdentifications.1.id",
            aname + ".accountIdentifications.2.id",
            aname + ".accountIdentifications.3.id",
        ];

        Object.keys(namelist).map((index) => {
            var nm = namelist[index];
            var v = nm.split(".").reduce((o, i) => o[i], props.formdata);
            if (v != "") {
                res = false;
            }
        });

        return res;
    };*/

    const handleAddItem = () => {
        const sorsitem = props.initialState.bankAccounts[0];
        const name = "bankAccounts";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.bankAccounts.concat(sorsitem),
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: props.formdataerrs.bankAccounts.concat(sorsitem),
        });
    };

    const handleDeleteItem = (index) => {
        var sorsitem = [];
        var sorsitemerrs = [];

        Object.keys(props.formdata.bankAccounts).map((i) => {
            if (index != i) {
                sorsitem.push(props.formdata.bankAccounts[i]);
            }
        });

        Object.keys(props.formdataerrs.bankAccounts).map((i) => {
            if (index != i) {
                sorsitemerrs.push(props.formdataerrs.bankAccounts[i]);
            }
        });

        const name = "bankAccounts";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: sorsitem,
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: sorsitemerrs,
        });
    };

    const handleAddSubItem = (index) => {
        const sorsitem = props.initialState.bankAccounts[index].accounts;
        const name = "bankAccounts." + index + ".accounts";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.bankAccounts[index].accounts.concat(sorsitem),
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: props.formdataerrs.bankAccounts[index].accounts.concat(sorsitem),
        });
    };

    const handleDeleteSubItem = (index, j) => {
        var sorsitem = [];
        var sorsitemerrs = [];

        Object.keys(props.formdata.bankAccounts[index].accounts).map((i) => {
            if (j != i) {
                sorsitem.push(props.formdata.bankAccounts[index].accounts[i]);
            }
        });

        Object.keys(props.formdataerrs.bankAccounts[index].accounts).map((i) => {
            if (j != i) {
                sorsitemerrs.push(props.formdataerrs.bankAccounts[index].accounts[i]);
            }
        });

        const name = "bankAccounts." + index + ".accounts";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: sorsitem,
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: sorsitemerrs,
        });
    };

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;
        var checklist = {
            registrationFee: 0,
            guarantee: 0,
            advancePayment: 0,
            lease: 0,
        };

        Object.keys(props.formdata.bankAccounts).map((j) => {
            var atname = "bankAccounts." + j + ".accountType";
            var atv = atname.split(".").reduce((o, i) => o[i], props.formdata);

            if (props.formdata.bankAccounts[j].accountType) {
                checklist[props.formdata.bankAccounts[j].accountType] = 1;
            }

            if (atv == "") {
                const updatePath = atname.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "поле обовʼязкове для заповнення",
                });
                haserr = true;
            }

            Object.keys(props.formdata.bankAccounts[j].accounts).map((jj) => {
                var nnm = "bankAccounts." + j + ".accounts." + jj;

                var namelist = [
                    nnm + ".accountIdentifications.0.id",
                    nnm + ".accountIdentifications.1.id",
                    nnm + ".accountIdentifications.2.id",
                    nnm + ".accountIdentifications.3.id",
                ];

                console.log(namelist);

                var v0 = namelist[0].split(".").reduce((o, i) => o[i], props.formdata);
                var v1 = namelist[1].split(".").reduce((o, i) => o[i], props.formdata);
                var v2 = namelist[2].split(".").reduce((o, i) => o[i], props.formdata);
                var v3 = namelist[3].split(".").reduce((o, i) => o[i], props.formdata);
                if (v0 == "" && v1 == "" && v2 == "" && v3 == "") {
                    const updatePath = namelist[3].split(".");

                    props.setFormdataerrs({
                        _path: updatePath,
                        _value: "необхідно заповнити мінімум одне з полів ЄДРПОУ, МФО, Номер рахунку або IBAN",
                    });
                    haserr = true;
                }

                /*Object.keys(namelist).map((ne) => {
                    var rnm = namelist[ne];
                    var v = rnm.split(".").reduce((o, i) => o[i], props.formdata);
                    if (v == "") {
                        const updatePath = rnm.split(".");

                        props.setFormdataerrs({
                            _path: updatePath,
                            _value: "поле обовʼязкове для заповнення",
                        });
                        haserr = true;
                    }
                });*/

                Object.keys(namelist).map((ne) => {
                    var rnm = namelist[ne];
                    var v = rnm.split(".").reduce((o, i) => o[i], props.formdata);
                    if (v != "") {
                        if (ne == 0) {
                            var re = /^[0-9]{8}$/;

                            if (!re.test(v)) {
                                const updatePath = rnm.split(".");

                                props.setFormdataerrs({
                                    _path: updatePath,
                                    _value: "поле має мати значення у форматі 12345678",
                                });
                                haserr = true;
                            }
                        } else if (ne == 1) {
                            var re = /^[0-9]{6}$/;

                            if (!re.test(v)) {
                                const updatePath = rnm.split(".");

                                props.setFormdataerrs({
                                    _path: updatePath,
                                    _value: "поле має мати значення у форматі 123456",
                                });
                                haserr = true;
                            }
                        } else if (ne == 2) {
                            var re = /^[0-9]{5,}$/;

                            if (!re.test(v)) {
                                const updatePath = rnm.split(".");

                                props.setFormdataerrs({
                                    _path: updatePath,
                                    _value: "поле має містити 5 і більше цифр",
                                });
                                haserr = true;
                            }
                        } else if (ne == 3) {
                            var re = /^[a-zA-Z]{2}[0-9]{27}$/;

                            if (!re.test(v)) {
                                const updatePath = rnm.split(".");

                                props.setFormdataerrs({
                                    _path: updatePath,
                                    _value: "поле має мати значення у форматі AA111112222233333444441234567",
                                });
                                haserr = true;
                            }
                        }
                    }
                });
            });
        });

        /*var tmpmsg = "";
        if (checklist["lease"] == 0) {
            tmpmsg += "Тип рахунку 'Орендні платежі' обовʼязковий до заповнення; ";
        }
        if (checklist["guarantee"] == 0) {
            tmpmsg += "Тип рахунку 'Гарантійний внесок' обовʼязковий до заповнення; ";
        }
        if (checklist["advancePayment"] == 0) {
            tmpmsg += "Тип рахунку 'Авансовий внесок' обовʼязковий до заповнення; ";
        }
        if (checklist["registrationFee"] == 0) {
            tmpmsg += "Тип рахунку 'Реєстраційний внесок' обовʼязковий до заповнення; ";
        }

        if (tmpmsg != "") {
            alert(tmpmsg);
            haserr = true;
        }*/

        if (haserr) {
            return false;
        } else {
            if (props.formdata.sellingMethod.indexOf("withoutAuction") != -1) {
                props.setFormStep("awards");
            } else {
                props.setFormStep("docs");
            }
            setTimeout(function () {
                window.scrollTo(0, 0);
            }, 500);
        }
    };

    return (
        <div className={classes.root}>
            <Grid container spacing={4} justify="flex-start" alignItems="center">
                <Grid sm={10} item>
                    <Typography variant="subtitle1" gutterBottom>
                        Рахунки
                    </Typography>
                </Grid>
                <Grid sm={2} item style={{ textAlign: "right" }}>
                    <BtnSquare
                        size="small"
                        type="submit"
                        variant="outlined"
                        disabled={props.isBlock}
                        color="primary"
                        style={{ marginRight: "0.5em" }}
                        onClick={handleAddItem}
                    >
                        <AddIcon />
                    </BtnSquare>
                </Grid>
            </Grid>
            {Object.keys(props.formdata.bankAccounts).map((index) => {
                return (
                    <div key={index}>
                        <Grid container spacing={4} justify="flex-start" alignItems="center">
                            <Grid item>
                                <Typography variant="body1">рахунки №{Number(index) + 1}</Typography>
                            </Grid>
                            <Grid item>
                                {index > 3 ? (
                                    <BtnSquare
                                        size="small"
                                        type="submit"
                                        variant="outlined"
                                        color="secondary"
                                        disabled={props.isBlock}
                                        style={{ marginRight: "0.5em" }}
                                        onClick={handleDeleteItem.bind(this, index)}
                                    >
                                        <CloseIcon />
                                    </BtnSquare>
                                ) : (
                                    ""
                                )}
                            </Grid>
                        </Grid>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"bankAccounts." + index + ".accountType"}
                            name={"bankAccounts." + index + ".accountType"}
                            select
                            required
                            value={props.formdata.bankAccounts[index].accountType}
                            onChange={props.handleChange}
                            label="Тип рахунку"
                            disabled={index == 0 || props.isBlock}
                            error={
                                index <= 3 ||
                                !props.formdataerrs.bankAccounts[index] ||
                                props.formdataerrs.bankAccounts[index].accountType == ""
                                    ? false
                                    : true
                            }
                            helperText={
                                index > 3 && props.formdataerrs.bankAccounts[index] && props.formdataerrs.bankAccounts[index].accountType
                                    ? props.formdataerrs.bankAccounts[index].accountType
                                    : ""
                            }
                        >
                            {Object.keys(accountTypeList).map((i) => {
                                return (
                                    <MenuItem key={i} value={i}>
                                        {accountTypeList[i].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                        <div style={{ paddingLeft: "1em" }}>
                            <Grid container spacing={4} justify="flex-start" alignItems="center">
                                <Grid sm={10} item>
                                    <Typography variant="subtitle1" gutterBottom>
                                        Рахунки
                                    </Typography>
                                </Grid>
                                <Grid sm={2} item style={{ textAlign: "right" }}>
                                    <BtnSquare
                                        size="small"
                                        type="submit"
                                        variant="outlined"
                                        color="primary"
                                        disabled={props.isBlock}
                                        style={{ marginRight: "0.5em" }}
                                        onClick={handleAddSubItem.bind(this, index)}
                                    >
                                        <AddIcon />
                                    </BtnSquare>
                                </Grid>
                            </Grid>
                            {Object.keys(props.formdata.bankAccounts[index].accounts).map((j) => {
                                return (
                                    <div key={index + j}>
                                        <Grid container spacing={4} justify="flex-start" alignItems="center">
                                            <Grid item>
                                                <Typography variant="body1">рахунок №{Number(j) + 1}</Typography>
                                            </Grid>
                                            <Grid item>
                                                {j > 0 ? (
                                                    <BtnSquare
                                                        size="small"
                                                        type="submit"
                                                        variant="outlined"
                                                        color="secondary"
                                                        disabled={props.isBlock}
                                                        style={{ marginRight: "0.5em" }}
                                                        onClick={handleDeleteSubItem.bind(this, index, j)}
                                                    >
                                                        <CloseIcon />
                                                    </BtnSquare>
                                                ) : (
                                                    ""
                                                )}
                                            </Grid>
                                        </Grid>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"bankAccounts." + index + ".accounts." + j + ".bankName.uk_UA"}
                                            name={"bankAccounts." + index + ".accounts." + j + ".bankName.uk_UA"}
                                            value={
                                                props.formdata.bankAccounts[index].accounts[j].bankName
                                                    ? props.formdata.bankAccounts[index].accounts[j].bankName.uk_UA
                                                    : ""
                                            }
                                            onChange={props.handleChange}
                                            label="Назва банку"
                                            disabled={props.isBlock}
                                            //error={props.formdataerrs.bankAccounts[index].accounts[0].bankName.uk_UA == "" ? false : true}
                                            //helperText={props.formdataerrs.bankAccounts[index].accountType}
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"bankAccounts." + index + ".accounts." + j + ".accountIdentifications.0.id"}
                                            name={"bankAccounts." + index + ".accounts." + j + ".accountIdentifications.0.id"}
                                            value={props.formdata.bankAccounts[index].accounts[j].accountIdentifications[0].id}
                                            onChange={props.handleChange}
                                            label="ЄДРПОУ"
                                            disabled={props.isBlock}
                                            error={
                                                !props.formdataerrs.bankAccounts[index] ||
                                                props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[0].id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={
                                                props.formdataerrs.bankAccounts[index] &&
                                                props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[0].id
                                                    ? props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[0].id
                                                    : ""
                                            }
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"bankAccounts." + index + ".accounts." + j + ".accountIdentifications.1.id"}
                                            name={"bankAccounts." + index + ".accounts." + j + ".accountIdentifications.1.id"}
                                            value={props.formdata.bankAccounts[index].accounts[j].accountIdentifications[1].id}
                                            onChange={props.handleChange}
                                            label="МФО"
                                            disabled={props.isBlock}
                                            error={
                                                !props.formdataerrs.bankAccounts[index] ||
                                                props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[1].id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={
                                                props.formdataerrs.bankAccounts[index] &&
                                                props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[1].id
                                                    ? props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[1].id
                                                    : ""
                                            }
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"bankAccounts." + index + ".accounts." + j + ".accountIdentifications.2.id"}
                                            name={"bankAccounts." + index + ".accounts." + j + ".accountIdentifications.2.id"}
                                            value={props.formdata.bankAccounts[index].accounts[j].accountIdentifications[2].id}
                                            onChange={props.handleChange}
                                            label="Номер рахунку"
                                            disabled={props.isBlock}
                                            error={
                                                !props.formdataerrs.bankAccounts[index] ||
                                                props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[2].id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={
                                                props.formdataerrs.bankAccounts[index] &&
                                                props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[2].id
                                                    ? props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[2].id
                                                    : ""
                                            }
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"bankAccounts." + index + ".accounts." + j + ".accountIdentifications.3.id"}
                                            name={"bankAccounts." + index + ".accounts." + j + ".accountIdentifications.3.id"}
                                            value={props.formdata.bankAccounts[index].accounts[j].accountIdentifications[3].id}
                                            onChange={props.handleChange}
                                            label="IBAN"
                                            disabled={props.isBlock}
                                            error={
                                                !props.formdataerrs.bankAccounts[index] ||
                                                props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[3].id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={
                                                props.formdataerrs.bankAccounts[index] &&
                                                props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[3].id
                                                    ? props.formdataerrs.bankAccounts[index].accounts[j].accountIdentifications[3].id
                                                    : ""
                                            }
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"bankAccounts." + index + ".accounts." + j + ".currency"}
                                            name={"bankAccounts." + index + ".accounts." + j + ".currency"}
                                            select
                                            value={props.formdata.bankAccounts[index].accounts[j].currency}
                                            onChange={props.handleChange}
                                            label="Валюта"
                                            disabled={props.isBlock}
                                            //error={props.formdataerrs.bankAccounts[index].accounts[0].currency == "" ? false : true}
                                            //helperText={props.formdataerrs.bankAccounts[index].accounts[0].currency}
                                        >
                                            {Object.keys(currencyList).map((i) => {
                                                return (
                                                    <MenuItem key={i} value={currencyList[i]}>
                                                        {currencyList[i]}
                                                    </MenuItem>
                                                );
                                            })}
                                        </TextField>
                                        <div style={{ paddingLeft: "1em" }}>
                                            <Typography variant="subtitle1" gutterBottom>
                                                Реквізити одержувача
                                            </Typography>
                                            <TextField
                                                margin="normal"
                                                fullWidth
                                                id={"bankAccounts." + index + ".accounts." + j + ".accountHolder.name"}
                                                name={"bankAccounts." + index + ".accounts." + j + ".accountHolder.name"}
                                                value={props.formdata.bankAccounts[index].accounts[j].accountHolder.name}
                                                onChange={props.handleChange}
                                                label="Найменування одержувача"
                                                disabled={props.isBlock}
                                            />
                                            <TextField
                                                margin="normal"
                                                fullWidth
                                                id={"bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.scheme"}
                                                name={"bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.scheme"}
                                                required
                                                select
                                                value={props.formdata.bankAccounts[index].accounts[j].accountHolder.identifier.scheme}
                                                onChange={props.handleChange}
                                                label="Тип ідентифікації"
                                                error={
                                                    props.formdataerrs.bankAccounts[index].accounts[j].accountHolder.identifier.scheme ==
                                                        "" ||
                                                    props.formdataerrs.bankAccounts[index].accounts[j].accountHolder.identifier.scheme ==
                                                        props.formdata.bankAccounts[index].accounts[j].accountHolder.identifier.scheme
                                                        ? false
                                                        : true
                                                }
                                                helperText={
                                                    props.formdataerrs.bankAccounts[index].accounts[j].accountHolder.identifier.scheme &&
                                                    props.formdataerrs.bankAccounts[index].accounts[j].accountHolder.identifier.scheme !=
                                                        props.formdata.bankAccounts[index].accounts[j].accountHolder.identifier.scheme
                                                }
                                                disabled={!props.isUpdate}
                                            >
                                                {Object.keys(ua_identifiersList).map((index) => {
                                                    return (
                                                        <MenuItem key={index} value={index}>
                                                            {ua_identifiersList[index].legalNameUa}
                                                        </MenuItem>
                                                    );
                                                })}
                                            </TextField>
                                            <TextField
                                                margin="normal"
                                                fullWidth
                                                id={"bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.id"}
                                                name={"bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.id"}
                                                required
                                                value={props.formdata.bankAccounts[index].accounts[j].accountHolder.identifier.id}
                                                onChange={props.handleChange}
                                                label="Код ЄДРПОУ або ІПН або паспорт"
                                                error={
                                                    props.formdataerrs.bankAccounts[schemeindex].accounts[j].accountHolder.identifier.id ==
                                                        "" ||
                                                    props.formdataerrs.bankAccounts[index].accounts[j].accountHolder.identifier.id ==
                                                        props.formdata.bankAccounts[schemeindex].accounts[j].accountHolder.identifier.id
                                                        ? false
                                                        : true
                                                }
                                                helperText={
                                                    props.formdataerrs.bankAccounts[index].accounts[j].accountHolder.identifier.id &&
                                                    props.formdataerrs.bankAccounts[index].accounts[j].accountHolder.identifier.id !=
                                                        props.formdata.bankAccounts[index].accounts[j].accountHolder.identifier.id
                                                }
                                                disabled={!props.isUpdate}
                                            />
                                            <TextField
                                                margin="normal"
                                                fullWidth
                                                id={
                                                    "bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.legalName.uk_UA"
                                                }
                                                name={
                                                    "bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.legalName.uk_UA"
                                                }
                                                required
                                                value={
                                                    props.formdata.bankAccounts[index].accounts[j].accountHolder.identifier.legalName.uk_UA
                                                }
                                                onChange={props.handleChange}
                                                label="Повна юридична назва організації"
                                                error={
                                                    props.formdataerrs.bankAccounts[schemeindex].accounts[j].accountHolder.identifier
                                                        .legalName.uk_UA == "" ||
                                                    props.formdataerrs.bankAccounts[index].accounts[j].accountHolder.identifier.legalName
                                                        .uk_UA ==
                                                        props.formdata.bankAccounts[schemeindex].accounts[j].accountHolder.identifier
                                                            .legalName.uk_UA
                                                        ? false
                                                        : true
                                                }
                                                helperText={
                                                    props.formdataerrs.bankAccounts[index].accounts[j].accountHolder.identifier.legalName
                                                        .uk_UA &&
                                                    props.formdataerrs.bankAccounts[index].accounts[j].accountHolder.identifier.legalName
                                                        .uk_UA !=
                                                        props.formdata.bankAccounts[index].accounts[j].accountHolder.identifier.legalName
                                                            .uk_UA
                                                }
                                                disabled={!props.isUpdate}
                                            />
                                        </div>
                                    </div>
                                );
                                {
                                    /*props.formdata.bankAccounts[index].accountType == "advancePayment" ||
                        props.formdata.bankAccounts[index].accountType == "lease" ? (
                            <div>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"bankAccounts." + index + ".holderType"}
                                    name={"bankAccounts." + index + ".holderType"}
                                    select
                                    required
                                    value={props.formdata.bankAccounts[index].holderType}
                                    onChange={props.handleChange}
                                    label="Тип власника об'єкта"
                                    //error={props.formdataerrs.bankAccounts[index].holderType == "" ? false : true}
                                    //helperText={props.formdataerrs.bankAccounts[index].holderType}
                                >
                                    {Object.keys(holderTypeList).map((i) => {
                                        return (
                                            <MenuItem key={i} value={i}>
                                                {holderTypeList[i].uk_UA}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>

                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"bankAccounts." + index + ".percent"}
                                    name={"bankAccounts." + index + ".percent"}
                                    required
                                    value={props.formdata.bankAccounts[index].percent}
                                    onChange={props.handleChange}
                                    label="Відсоток"
                                    //error={props.formdataerrs.bankAccounts[index].percent == "" ? false : true}
                                    //helperText={props.formdataerrs.bankAccounts[index].percent}
                                />
                            </div>
                        ) : (
                            ""
                        )*/
                                }
                            })}
                        </div>
                    </div>
                );
            })}
            <div className={classes.bottombtn}>
                <Grid container spacing={4} justify="flex-start" alignItems="center">
                    <Grid xs={6} item>
                        <Btn
                            onClick={() => {
                                if (props.isAfter) {
                                    props.setFormStep("main");
                                } else {
                                    props.setFormStep("owner");
                                }
                            }}
                            variant="outlined"
                            color="default"
                        >
                            Назад
                        </Btn>
                    </Grid>
                    <Grid xs={6} item style={{ textAlign: "right" }}>
                        <Btn onClick={handleNext} variant="outlined" color="default">
                            Далі
                        </Btn>
                    </Grid>
                </Grid>
            </div>
        </div>
    );
}
