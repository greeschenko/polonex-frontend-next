import React from "react";
import { withStyles } from "@material-ui/core/styles";
import { orange } from "@material-ui/core/colors";
import Avatar from "@material-ui/core/Avatar";
import CssBaseline from "@material-ui/core/CssBaseline";
import TextField from "@material-ui/core/TextField";
import FormControl from "@material-ui/core/FormControl";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Link from "@material-ui/core/Link";
import Grid from "@material-ui/core/Grid";
import Box from "@material-ui/core/Box";
import LockOutlinedIcon from "@material-ui/icons/LockOutlined";
import Typography from "@material-ui/core/Typography";
import { makeStyles } from "@material-ui/core/styles";
import Container from "@material-ui/core/Container";
import InputAdornment from "@material-ui/core/InputAdornment";
import MailIcon from "@material-ui/icons/Mail";
import LockIcon from "@material-ui/icons/Lock";
import Btn from "./components/Btn.js";
import InputLabel from "@material-ui/core/InputLabel";
import Input from "@material-ui/core/Input";
import Select from "@material-ui/core/Select";
import MenuItem from "@material-ui/core/MenuItem";
import FormHelperText from "@material-ui/core/FormHelperText";

import MyDrawer from "./components/Drawer.js";
import MyStepper from "./components/Stepper.js";

const OrangeCheckbox = withStyles({
    root: {
        color: orange[400],
        "&$checked": {
            color: orange[600],
        },
    },
    checked: {},
})((props) => <Checkbox color="default" {...props} />);

const useStyles = makeStyles((theme) => ({
    "@global": {
        body: {
            backgroundColor: theme.palette.common.white,
        },
    },
    paper: {
        marginTop: theme.spacing(8),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    },
    avatar: {
        margin: theme.spacing(1),
        backgroundColor: theme.palette.secondary.main,
    },
    form: {
        width: "100%", // Fix IE 11 issue.
        marginTop: theme.spacing(1),
    },
    submit: {
        margin: theme.spacing(3, 0, 2),
    },
    buttonwrap: {
        textAlign: "right",
    },
    captchawrap: {
        margin: "1em 0",
    },
    msg: {
        margin: "1em 0",
        padding: "1em 0 1em 2em",
        borderLeft: "4px solid tomato",
    },
}));

export default function SignUp3(props) {
    const classes = useStyles();

    const [formdata, setFormData] = React.useState({});
    const [formdataerrs, setFormDataErrors] = React.useState({});

    const [emailiconhighlite, setEmailiconhighlite] = React.useState(false);
    const [passwordiconhighlite, setPasswordiconhighlite] = React.useState(
        false
    );

    const [erroremail, setErrEmail] = React.useState(false);
    const [errorpass, setErrPass] = React.useState(false);

    const [erroremailmsg, setErrEmailMsg] = React.useState(null);
    const [errorpassmsg, setErrPassMsg] = React.useState(null);

    function submitForm(e) {
        e.preventDefault();
        props.setPage("signup4");
    }

    function emailHighliteOn(e) {
        e.preventDefault();
        setEmailiconhighlite(true);
    }

    function emailHighliteOff(e) {
        e.preventDefault();
        setEmailiconhighlite(false);
    }

    function passwordHighliteOn(e) {
        e.preventDefault();
        setPasswordiconhighlite(true);
    }

    function passwordHighliteOff(e) {
        e.preventDefault();
        setPasswordiconhighlite(false);
    }

    function handleSubmit(e) {
        e.preventDefault();
        const data = new FormData(e.target);
        let a = {};

        for (var pair of data.entries()) {
            if (pair[0] != "rememberme") {
                a[pair[0]] = pair[1];
            } else {
                // TODO set remember user here
            }
        }

        fetch("http://localhost/api/users/login", {
            method: "POST",
            body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                response.json().then(function (res) {
                    if (res.errors === null) {
                        console.log(res.data);
                        if (parent.el.state.rememberuser) {
                            localStorage.setItem("userid", res.data.ID);
                            localStorage.setItem("useremail", res.data.email);
                            localStorage.setItem("userrole", res.data.role);
                            localStorage.setItem("usertoken", res.data.token);
                            localStorage.setItem(
                                "useravatar",
                                res.data.profile.avatar
                            );
                        } else {
                            sessionStorage.setItem("userid", res.data.ID);
                            sessionStorage.setItem("useremail", res.data.email);
                            sessionStorage.setItem("userrole", res.data.role);
                            sessionStorage.setItem("usertoken", res.data.token);
                            sessionStorage.setItem(
                                "useravatar",
                                res.data.profile.avatar
                            );
                        }
                        //TODO set id token email and role
                        /*parent.el.setState({
                        userdata: {
                            id: res.data.ID,
                            token: res.data.token,
                            email: res.data.email,
                            role: res.data.role,
                        },
                    });*/
                        //TODO change page to layout
                    } else {
                        for (var one of res.errors) {
                            console.log(one);
                            if (one.item == "email") {
                                setErrEmail(true);
                                setErrEmailMsg(one.msg);
                            }
                            if (one.item == "password") {
                                setErrPass(true);
                                setErrPassMsg(one.msg);
                            }
                        }
                    }
                });
            },
            function (error) {
                alert(error.message); //=> String
            }
        );
    }

    return (
        <Container component="main">
            <CssBaseline />
            <Grid container direction="row" style={{ paddingTop: "2em" }}>
                <Grid item xs={6}>
                    <Typography component="h1" variant="h4">
                        Завершення реєстрації
                    </Typography>
                    <div className={classes.msg}>
                        Для реєстрації учасника на електронному майданчику
                        PolonEX Вам слід заповнити наведену нижче форму. За
                        результатами розгляду заяви Вам буде направлено
                        повідомлення на вказану Вами адресу електронної пошти.
                    </div>
                    <form
                        className={classes.form}
                        noValidate
                        onSubmit={handleSubmit}
                    >
                        <Typography
                            component="b"
                            style={{ marginTop: "2em", display: "block" }}
                        >
                            Юридична адреса (місце знаходження)
                        </Typography>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="ur_index"
                            label="Індекс"
                            placeholder="Вкажіть індекс"
                            name="ur_index"
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="ur_city"
                            label="Місто"
                            placeholder="Вкажіть місто"
                            name="ur_city"
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="ur_address"
                            label="Адреса"
                            placeholder="Вкажіть адресу"
                            name="ur_address"
                        />
                        <Typography
                            component="b"
                            style={{ marginTop: "2em", display: "block" }}
                        >
                            Поштова адреса
                        </Typography>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="post_index"
                            label="Індекс"
                            placeholder="Вкажіть індекс"
                            name="post_index"
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="post_city"
                            label="Місто"
                            placeholder="Вкажіть місто"
                            name="post_city"
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="post_address"
                            label="Адреса"
                            placeholder="Вкажіть адресу"
                            name="post_address"
                        />
                        <Typography
                            component="b"
                            style={{ marginTop: "2em", display: "block" }}
                        >
                            Контактні дані
                        </Typography>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="contact_lastname"
                            label="Контактна особа, прізвище"
                            name="contact_lastname"
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="contact_name"
                            label="Контактна особа, ім’я"
                            name="contact_name"
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="contact_middlename"
                            label="Контактна особа, по-батькові"
                            name="contact_middlename"
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="contact_position"
                            label="Контактна особа, посада"
                            name="contact_position"
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="contact_phone"
                            label="Телефон"
                            name="contact_phone"
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="contact_email"
                            label="Email"
                            name="contact_email"
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="contact_site"
                            label="Адреса сайту організації"
                            name="contact_site"
                        />
                        <Btn
                            type="submit"
                            variant="outlined"
                            color="primary"
                            onClick={submitForm}
                            className={classes.submit}
                        >
                            Далі
                        </Btn>
                    </form>
                </Grid>
                <Grid item xs={3}></Grid>
                <Grid item xs={3}>
                    <MyDrawer
                        setPage={props.setPage}
                        setIsGuest={props.setIsGuest}
                        content={<MyStepper active={1} />}
                    />
                    {/*
            <Step key={1}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    {"Інформація про учасника торгів"}
                </StepLabel>
            </Step>
            <Step key={2}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    {"Адреса"}
                </StepLabel>
            </Step>
            <Step key={3}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    {"Банківські реквізити"}
                </StepLabel>
            </Step>
            <Step key={4}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    {"Електронні документи"}
                </StepLabel>
            </Step>
            <Step key={5}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    {"Завершення реєстрації"}
                </StepLabel>
            </Step>
                                */}
                </Grid>
            </Grid>
        </Container>
    );
}
