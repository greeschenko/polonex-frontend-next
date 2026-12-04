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

const useStyles = makeStyles((theme) => ({
    root: {},
    bottombtn: {
        paddingTop: "2em",
    },
    addbtn: {
        paddingTop: "2em",
    },
}));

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
    /*registrationFee: {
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
    },*/
    payment: {
        en_US: "Lot payments",
        uk_UA: "Плата за лот",
    },
    preparationPayment: {
        en_US: "Lot preparation payments",
        uk_UA: "Плата за підготовку лота",
    },
};

const currencyList = ["UAH", "USD", "EUR"];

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
        const sorsitem = props.initialState.bankAccount;
        const name = "bankAccount";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.bankAccount.concat(sorsitem),
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: props.formdataerrs.bankAccount.concat(sorsitem),
        });
    };

    const handleDeleteItem = (index) => {
        var sorsitem = [];
        var sorsitemerrs = [];

        Object.keys(props.formdata.bankAccount).map((i) => {
            if (index != i) {
                sorsitem.push(props.formdata.bankAccount[i]);
            }
        });

        Object.keys(props.formdataerrs.bankAccount).map((i) => {
            if (index != i) {
                sorsitemerrs.push(props.formdataerrs.bankAccount[i]);
            }
        });

        const name = "bankAccount";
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

        if (haserr) {
            return false;
        } else {
            props.setFormStep("docs");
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
                        color="primary"
                        style={{ marginRight: "0.5em" }}
                        onClick={handleAddItem}
                    >
                        <AddIcon />
                    </BtnSquare>
                </Grid>
            </Grid>
            {Object.keys(props.formdata.bankAccount).map((index) => {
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

                        <Typography variant="subtitle1" gutterBottom style={{ paddingTop: "1em" }}>
                            Банківський рахунок
                        </Typography>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="bankAccount.0.bankName.uk_UA"
                            name="bankAccount.0.bankName.uk_UA"
                            value={props.formdata.bankAccount[0].bankName.uk_UA}
                            onChange={props.handleChange}
                            label="Назва банку"
                            required
                            error={props.formdataerrs.bankAccount[0].bankName.uk_UA == "" ? false : true}
                            helperText={props.formdataerrs.bankAccount[0].bankName.uk_UA}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id="bankAccount.0.accountIdentifications.0.id"
                            name="bankAccount.0.accountIdentifications.0.id"
                            value={props.formdata.bankAccount[0].accountIdentifications[0].id}
                            onChange={props.handleChange}
                            label="ЄДРПОУ"
                            required
                            error={props.formdataerrs.bankAccount[0].accountIdentifications[0].id == "" ? false : true}
                            helperText={props.formdataerrs.bankAccount[0].accountIdentifications[0].id}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id="bankAccount.0.accountIdentifications.1.id"
                            name="bankAccount.0.accountIdentifications.1.id"
                            value={props.formdata.bankAccount[0].accountIdentifications[1].id}
                            onChange={props.handleChange}
                            label="МФО банку"
                            required
                            error={props.formdataerrs.bankAccount[0].accountIdentifications[1].id == "" ? false : true}
                            helperText={props.formdataerrs.bankAccount[0].accountIdentifications[1].id}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id="bankAccount.0.accountIdentifications.2.id"
                            name="bankAccount.0.accountIdentifications.2.id"
                            value={props.formdata.bankAccount[0].accountIdentifications[2].id}
                            onChange={props.handleChange}
                            label="Банківський рахунок"
                            required
                            error={props.formdataerrs.bankAccount[0].accountIdentifications[2].id == "" ? false : true}
                            helperText={props.formdataerrs.bankAccount[0].accountIdentifications[2].id}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id="bankAccount.0.accountIdentifications.3.id"
                            name="bankAccount.0.accountIdentifications.3.id"
                            value={props.formdata.bankAccount[0].accountIdentifications[3].id}
                            onChange={props.handleChange}
                            label="Міжнародний номер банківського рахунку IBAN"
                            required
                            error={props.formdataerrs.bankAccount[0].accountIdentifications[3].id == "" ? false : true}
                            helperText={props.formdataerrs.bankAccount[0].accountIdentifications[3].id}
                        />
                    </div>
                );
            })}
            <div className={classes.bottombtn}>
                <Grid container spacing={4} justify="flex-start" alignItems="center">
                    <Grid xs={6} item>
                        <Btn
                            onClick={() => {
                                props.setFormStep("item");
                                setTimeout(function () {
                                    window.scrollTo(0, 0);
                                }, 500);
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
