import React from "react";
import { withStyles } from "@material-ui/core/styles";
import { orange } from "@material-ui/core/colors";
import Avatar from "@material-ui/core/Avatar";
import CssBaseline from "@material-ui/core/CssBaseline";
import TextField from "@material-ui/core/TextField";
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
}));

export default function SignIn(props) {
    const classes = useStyles();

    const [emailiconhighlite, setEmailiconhighlite] = React.useState(false);
    const [passwordiconhighlite, setPasswordiconhighlite] = React.useState(
        false
    );

    const [erroremail, setErrEmail] = React.useState(false);
    const [errorpass, setErrPass] = React.useState(false);

    const [erroremailmsg, setErrEmailMsg] = React.useState(null);
    const [errorpassmsg, setErrPassMsg] = React.useState(null);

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
        <Container component="main" maxWidth="xs">
            <CssBaseline />
            <div className={classes.paper}>
                <Typography component="h1" variant="h5">
                    Авторизація
                </Typography>
                <form
                    className={classes.form}
                    noValidate
                    onSubmit={handleSubmit}
                >
                    <TextField
                        error={erroremail}
                        margin="normal"
                        required
                        fullWidth
                        id="email"
                        label="Email"
                        name="email"
                        autoComplete="email"
                        //autoFocus
                        onFocus={emailHighliteOn}
                        onBlur={emailHighliteOff}
                        helperText={erroremailmsg}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="start">
                                    <MailIcon
                                        color={
                                            emailiconhighlite
                                                ? "primary"
                                                : "disabled"
                                        }
                                    />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <TextField
                        error={errorpass}
                        margin="normal"
                        required
                        fullWidth
                        name="password"
                        label="Пароль"
                        placeholder="Введіть пароль"
                        type="password"
                        id="password"
                        autoComplete="current-password"
                        helperText={errorpassmsg}
                        onFocus={passwordHighliteOn}
                        onBlur={passwordHighliteOff}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="start">
                                    <LockIcon
                                        color={
                                            passwordiconhighlite
                                                ? "primary"
                                                : "disabled"
                                        }
                                    />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <FormControlLabel
                        control={<OrangeCheckbox value="1" name="rememberme" />}
                        label="Запамʼятати мене"
                    />
                    <Btn
                        type="submit"
                        fullWidth
                        variant="contained"
                        color="primary"
                        className={classes.submit}
                    >
                        Увійти
                    </Btn>
                    <Grid container>
                        <Grid item xs>
                            <Link
                                href="#"
                                variant="body2"
                                onClick={() => props.setPage("signre")}
                            >
                                Забули пароль?
                            </Link>
                        </Grid>
                        <Grid item>
                            {"Немає аккаунту? "}
                            <Link
                                href="#"
                                variant="body2"
                                onClick={() => props.setPage("signup")}
                            >
                                {"Зареєструватися"}
                            </Link>
                        </Grid>
                    </Grid>
                </form>
            </div>
        </Container>
    );
}
