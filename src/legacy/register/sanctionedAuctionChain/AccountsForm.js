import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import MenuItem from "@material-ui/core/MenuItem";

import Btn from "../../components/Btn.js";
import BtnSquare from "../../components/BtnSquare.js";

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
    const getCurrencyList = () => {
        if (props.currencyList != undefined) {
            return props.currencyList;
        } else {
            return currencyList
        }
    }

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
        const sorsitem = props.initialState.initialProps.bankAccounts[0];
        const name = "initialProps.bankAccounts";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.initialProps.bankAccounts.concat(sorsitem),
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: props.formdataerrs.initialProps.bankAccounts.concat(sorsitem),
        });
    };

    const handleDeleteItem = (index) => {
        var sorsitem = [];
        var sorsitemerrs = [];

        Object.keys(props.formdata.initialProps.bankAccounts).map((i) => {
            if (index != i) {
                sorsitem.push(props.formdata.initialProps.bankAccounts[i]);
            }
        });

        Object.keys(props.formdataerrs.initialProps.bankAccounts).map((i) => {
            if (index != i) {
                sorsitemerrs.push(props.formdataerrs.initialProps.bankAccounts[i]);
            }
        });

        const name = "initialProps.bankAccounts";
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

    const handleClearItem = (index) => {
        var sorsitem = [];
        const inititem = props.initialState.bankAccounts[0];

        Object.keys(props.formdata.initialProps.bankAccounts).map((i) => {
            if (index != i) {
                sorsitem.push(props.formdata.initialProps.bankAccounts[i]);
            } else {
                sorsitem.push(inititem);
            }
        });

        const name = "initialProps.bankAccounts";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: sorsitem,
        });
    };

    const handleAddSubItem = (index) => {
        const sorsitem = props.initialState.initialProps.bankAccounts[0].accounts;
        const name = "initialProps.bankAccounts." + index + ".accounts";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.initialProps.bankAccounts[index].accounts.concat(sorsitem),
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: props.formdataerrs.initialProps.bankAccounts[index].accounts.concat(sorsitem),
        });
    };

    const handleDeleteSubItem = (index, j) => {
        var sorsitem = [];
        var sorsitemerrs = [];

        Object.keys(props.formdata.initialProps.bankAccounts[index].accounts).map((i) => {
            if (j != i) {
                sorsitem.push(props.formdata.initialProps.bankAccounts[index].accounts[i]);
            }
        });

        Object.keys(props.formdataerrs.initialProps.bankAccounts[index].accounts).map((i) => {
            if (j != i) {
                sorsitemerrs.push(props.formdataerrs.initialProps.bankAccounts[index].accounts[i]);
            }
        });

        const name = "initialProps.bankAccounts." + index + ".accounts";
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

    const isEmpty = () => {
        Object.keys(props.formdata.initialProps.bankAccounts).map((j) => {
            Object.keys(props.formdata.initialProps.bankAccounts[j].accounts).map((jj) => {
                var nnm = "initialProps.bankAccounts." + j + ".accounts." + jj;

                var namelist = [
                    nnm + ".accountIdentifications.0.id",
                    nnm + ".accountIdentifications.1.id",
                    nnm + ".accountIdentifications.2.id",
                    nnm + ".accountIdentifications.3.id",
                    //nnm + ".accountHolder.identifier.scheme",
                    nnm + ".accountHolder.identifier.id",
                    nnm + ".accountHolder.identifier.legalName.uk_UA",
                ];

                for (let prop in namelist) {
                    let e = namelist[prop]
                    if (e.split(".").reduce((o, i) => o[i], props.formdata) != "") {
                        return false;
                    }
                }
            });
        });

        return true;
    }

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;
        var checklist = {
            registrationFee: 0,
            guarantee: 0,
            advancePayment: 0,
            lease: 0,
        };

        if (props.notrequired != undefined && isEmpty) {
            console.log("empty is work");
        } else {
            Object.keys(props.formdata.initialProps.bankAccounts).map((j) => {


                var atname = "initialProps.bankAccounts." + j + ".accountType";
                var atv = atname.split(".").reduce((o, i) => o[i], props.formdata);

                if (props.formdata.initialProps.bankAccounts[j].accountType) {
                    checklist[props.formdata.initialProps.bankAccounts[j].accountType] = 1;
                }

                if (atv == "") {
                    const updatePath = atname.split(".");

                    props.setFormdataerrs({
                        _path: updatePath,
                        _value: "поле обовʼязкове для заповнення",
                    });
                    haserr = true;
                }

                Object.keys(props.formdata.initialProps.bankAccounts[j].accounts).map((jj) => {
                    var nnm = "initialProps.bankAccounts." + j + ".accounts." + jj;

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

                    var reqvlist = [
                        //nnm + ".accountHolder.name",
                        nnm + ".accountHolder.identifier.scheme",
                        nnm + ".accountHolder.identifier.id",
                        nnm + ".accountHolder.identifier.legalName.uk_UA",
                    ];

                    Object.keys(reqvlist).map((ne) => {
                        var rnm = reqvlist[ne];
                        var v = rnm.split(".").reduce((o, i) => {
                            return o[i] || "";
                        }, props.formdata);
                        if (v == "") {
                            const updatePath = rnm.split(".");

                            props.setFormdataerrs({
                                _path: updatePath,
                                _value: "поле обовʼязкове для заповнення",
                            });
                            haserr = true;
                        }
                    });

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
        }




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
            props.setFormStep(props.next);
            setTimeout(function() {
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
            {Object.keys(props.formdata.initialProps.bankAccounts).map((index) => {
                return (
                    <div key={index}>
                        <Grid container spacing={4} justify="flex-start" alignItems="center">
                            <Grid item>
                                <Typography variant="body1">рахунки №{Number(index) + 1}</Typography>
                            </Grid>
                            <Grid item>
                                {index > 0 ? (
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
                                    <BtnSquare
                                        size="small"
                                        type="submit"
                                        variant="outlined"
                                        color="primary"
                                        disabled={props.isBlock}
                                        style={{ marginRight: "0.5em" }}
                                        onClick={handleClearItem.bind(this, index)}
                                    >
                                        <CloseIcon />
                                    </BtnSquare>
                                )}
                            </Grid>
                        </Grid>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"initialProps.bankAccounts." + index + ".accountType"}
                            name={"initialProps.bankAccounts." + index + ".accountType"}
                            select
                            required
                            value={props.formdata.initialProps.bankAccounts[index].accountType}
                            onChange={props.handleChange}
                            label="Тип рахунку"
                            disabled={(index == 0 || props.isBlock) && !props.notrequired}
                            error={
                                index <= 3 ||
                                    !props.formdataerrs.initialProps.bankAccounts[index] ||
                                    props.formdataerrs.initialProps.bankAccounts[index].accountType == ""
                                    ? false
                                    : true
                            }
                            helperText={
                                index > 3 && props.formdataerrs.initialProps.bankAccounts[index] && props.formdataerrs.initialProps.bankAccounts[index].accountType
                                    ? props.formdataerrs.initialProps.bankAccounts[index].accountType
                                    : ""
                            }
                        >
                            {Object.keys(props.accountTypeList).map((i) => {
                                return (
                                    <MenuItem key={i} value={i}>
                                        {props.accountTypeList[i].uk_UA}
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
                            {Object.keys(props.formdata.initialProps.bankAccounts[index].accounts).map((j) => {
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
                                            id={"initialProps.bankAccounts." + index + ".accounts." + j + ".bankName.uk_UA"}
                                            name={"initialProps.bankAccounts." + index + ".accounts." + j + ".bankName.uk_UA"}
                                            value={
                                                props.formdata.initialProps.bankAccounts[index].accounts[j].bankName
                                                    ? props.formdata.initialProps.bankAccounts[index].accounts[j].bankName.uk_UA
                                                    : ""
                                            }
                                            onChange={props.handleChange}
                                            label="Назва банку"
                                            disabled={props.isBlock}
                                        //error={props.formdataerrs.initialProps.bankAccounts[index].accounts[0].bankName.uk_UA == "" ? false : true}
                                        //helperText={props.formdataerrs.initialProps.bankAccounts[index].accountType}
                                        />
                                        {/*<TextField
                                            margin="normal"
                                            fullWidth
                                            id={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountIdentifications.0.id"}
                                            name={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountIdentifications.0.id"}
                                            value={props.formdata.initialProps.bankAccounts[index].accounts[j].accountIdentifications[0].id}
                                            onChange={props.handleChange}
                                            label="ЄДРПОУ"
                                            disabled={props.isBlock}
                                            error={
                                                !props.formdataerrs.initialProps.bankAccounts[index] ||
                                                    props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[0].id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={
                                                props.formdataerrs.initialProps.bankAccounts[index] &&
                                                    props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[0].id
                                                    ? props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[0].id
                                                    : ""
                                            }
                                        />*/}
                                        {/*<TextField
                                            margin="normal"
                                            fullWidth
                                            id={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountIdentifications.1.id"}
                                            name={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountIdentifications.1.id"}
                                            value={props.formdata.initialProps.bankAccounts[index].accounts[j].accountIdentifications[1].id}
                                            onChange={props.handleChange}
                                            label="МФО"
                                            disabled={props.isBlock}
                                            error={
                                                !props.formdataerrs.initialProps.bankAccounts[index] ||
                                                    props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[1].id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={
                                                props.formdataerrs.initialProps.bankAccounts[index] &&
                                                    props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[1].id
                                                    ? props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[1].id
                                                    : ""
                                            }
                                        />*/}
                                        {/*<TextField
                                            margin="normal"
                                            fullWidth
                                            id={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountIdentifications.2.id"}
                                            name={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountIdentifications.2.id"}
                                            value={props.formdata.initialProps.bankAccounts[index].accounts[j].accountIdentifications[2].id}
                                            onChange={props.handleChange}
                                            label="Номер рахунку"
                                            disabled={props.isBlock}
                                            error={
                                                !props.formdataerrs.initialProps.bankAccounts[index] ||
                                                    props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[2].id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={
                                                props.formdataerrs.initialProps.bankAccounts[index] &&
                                                    props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[2].id
                                                    ? props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[2].id
                                                    : ""
                                            }
                                        />*/}
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountIdentifications.3.id"}
                                            name={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountIdentifications.3.id"}
                                            value={props.formdata.initialProps.bankAccounts[index].accounts[j].accountIdentifications[3].id}
                                            onChange={props.handleChange}
                                            label="IBAN"
                                            disabled={props.isBlock}
                                            error={
                                                !props.formdataerrs.initialProps.bankAccounts[index] ||
                                                    props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[3].id == ""
                                                    ? false
                                                    : true
                                            }
                                            helperText={
                                                props.formdataerrs.initialProps.bankAccounts[index] &&
                                                    props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[3].id
                                                    ? props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountIdentifications[3].id
                                                    : ""
                                            }
                                        />

                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"initialProps.bankAccounts." + index + ".accounts." + j + ".paymentPurpose.uk_UA"}
                                            name={"initialProps.bankAccounts." + index + ".accounts." + j + ".paymentPurpose.uk_UA"}
                                            value={
                                                props.formdata.initialProps.bankAccounts[index].accounts[j].paymentPurpose
                                                    ? props.formdata.initialProps.bankAccounts[index].accounts[j].paymentPurpose.uk_UA
                                                    : ""
                                            }
                                            onChange={props.handleChange}
                                            label="Призначення платежу"
                                            disabled={props.isBlock}
                                        //error={props.formdataerrs.initialProps.bankAccounts[index].accounts[0].paymentPurpose.uk_UA == "" ? false : true}
                                        //helperText={props.formdataerrs.initialProps.bankAccounts[index].accountType}
                                        />
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"initialProps.bankAccounts." + index + ".accounts." + j + ".currency"}
                                            name={"initialProps.bankAccounts." + index + ".accounts." + j + ".currency"}
                                            select
                                            value={props.formdata.initialProps.bankAccounts[index].accounts[j].currency}
                                            onChange={props.handleChange}
                                            label="Валюта"
                                            disabled={props.isBlock}
                                        //error={props.formdataerrs.initialProps.bankAccounts[index].accounts[0].currency == "" ? false : true}
                                        //helperText={props.formdataerrs.initialProps.bankAccounts[index].accounts[0].currency}
                                        >
                                            {Object.keys(getCurrencyList()).map((i) => {
                                                return (
                                                    <MenuItem key={i} value={getCurrencyList()[i]}>
                                                        {getCurrencyList()[i]}
                                                    </MenuItem>
                                                );
                                            })}
                                        </TextField>
                                        <div style={{ paddingLeft: "1em" }}>
                                            <Typography variant="subtitle1" gutterBottom>
                                                Реквізити одержувача
                                            </Typography>
                                            {/*<TextField
                                                margin="normal"
                                                fullWidth
                                                id={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountHolder.name"}
                                                name={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountHolder.name"}
                                                value={
                                                    props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder
                                                        ? props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder.name
                                                        : ""
                                                }
                                                onChange={props.handleChange}
                                                label="Найменування одержувача"
                                                disabled={props.isBlock}
                                            />*/}
                                            <TextField
                                                margin="normal"
                                                fullWidth
                                                id={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.scheme"}
                                                name={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.scheme"}
                                                required
                                                select
                                                value={
                                                    props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder &&
                                                        props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier
                                                        ? props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.scheme
                                                        : ""
                                                }
                                                onChange={props.handleChange}
                                                label="Тип ідентифікації"
                                                error={
                                                    !props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder ||
                                                        !props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier ||
                                                        !props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.scheme ||
                                                        props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.scheme == ""
                                                        ? false
                                                        : true
                                                }
                                                helperText={
                                                    props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder &&
                                                        props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier
                                                        ? props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.scheme
                                                        : ""
                                                }
                                                disabled={props.isBlock}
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
                                                id={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.id"}
                                                name={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.id"}
                                                required
                                                value={
                                                    props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder &&
                                                        props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier
                                                        ? props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.id
                                                        : ""
                                                }
                                                onChange={props.handleChange}
                                                label="Код ЄДРПОУ або ІПН або паспорт"
                                                error={
                                                    !props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder ||
                                                        !props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier ||
                                                        !props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.id ||
                                                        props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.id == ""
                                                        ? false
                                                        : true
                                                }
                                                helperText={
                                                    props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder &&
                                                        props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier
                                                        ? props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.id
                                                        : ""
                                                }
                                                disabled={props.isBlock}
                                            />
                                            <TextField
                                                margin="normal"
                                                fullWidth
                                                id={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.legalName.uk_UA"}
                                                name={"initialProps.bankAccounts." + index + ".accounts." + j + ".accountHolder.identifier.legalName.uk_UA"}
                                                required
                                                value={
                                                    props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder &&
                                                        props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier &&
                                                        props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.legalName
                                                        ? props.formdata.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.legalName
                                                            .uk_UA
                                                        : ""
                                                }
                                                onChange={props.handleChange}
                                                label="Повна юридична назва організації"
                                                error={
                                                    !props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder ||
                                                        !props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier ||
                                                        !props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.legalName ||
                                                        !props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.legalName.uk_UA ||
                                                        props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.legalName
                                                            .uk_UA == ""
                                                        ? false
                                                        : true
                                                }
                                                helperText={
                                                    props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder &&
                                                        props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier &&
                                                        props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier.legalName
                                                        ? props.formdataerrs.initialProps.bankAccounts[index].accounts[j].accountHolder.identifier
                                                            .legalName.uk_UA
                                                        : ""
                                                }
                                                disabled={props.isBlock}
                                            />
                                        </div>
                                    </div>
                                );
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
                                props.setFormStep(props.prev);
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
