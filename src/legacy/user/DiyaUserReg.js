import React from "react";
import { withStyles } from "@material-ui/core/styles";
import produce from "immer";
import { set, has } from "lodash";
import CssBaseline from "@material-ui/core/CssBaseline";
import TextField from "@material-ui/core/TextField";
import FormControl from "@material-ui/core/FormControl";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Link from "@material-ui/core/Link";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import { makeStyles } from "@material-ui/core/styles";
import Container from "@material-ui/core/Container";
import Btn from "../components/Btn.js";
import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import MenuItem from "@material-ui/core/MenuItem";
import { Checkbox } from '@material-ui/core';
import FormHelperText from '@material-ui/core/FormHelperText';

import DiyaUserRegSuccess from './DiyaUserRegSuccess.js';

import { Document, Page, pdfjs } from 'react-pdf'
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

import { isMobile } from "react-device-detect";
import { QRCodeCanvas } from "qrcode.react";

import Dialog from "@material-ui/core/Dialog";
import MuiDialogTitle from "@material-ui/core/DialogTitle";
import MuiDialogContent from "@material-ui/core/DialogContent";
import IconButton from "@material-ui/core/IconButton";
import CloseIcon from "@material-ui/icons/Close";

import Slide from "@material-ui/core/Slide";

function enhancedReducer(state, updateArg) {
    // check if the type of update argument is a callback function
    if (updateArg.constructor === Function) {
        return {
            ...state,
            ...updateArg(state),
        };
    }

    // if the type of update argument is an object
    if (updateArg.constructor === Object) {
        // does the update object have _path and _value as it's keys
        // if yes then use them to update deep object values
        if (has(updateArg, "_path") && has(updateArg, "_value")) {
            const { _path, _value } = updateArg;

            return produce(state, (draft) => {
                set(draft, _path, _value);
            });
        } else {
            return {
                ...state,
                ...updateArg,
            };
        }
    }
}

const RegionList = {
    "Автономна Республіка Крим": "Автономна Республіка Крим",
    "Вінницька область": "Вінницька область",
    "Волинська область": "Волинська область",
    "Дніпропетровська область": "Дніпропетровська область",
    "Донецька область": "Донецька область",
    "Житомирська область": "Житомирська область",
    "Закарпатська область": "Закарпатська область",
    "Запорізька область": "Запорізька область",
    "Івано-Франківська область": "Івано-Франківська область",
    "Київська область": "Київська область",
    Київ: "Київ",
    "Кіровоградська область": "Кіровоградська область",
    "Луганська область": "Луганська область",
    "Львівська область": "Львівська область",
    "Миколаївська область": "Миколаївська область",
    "Одеська область": "Одеська область",
    "Полтавська область": "Полтавська область",
    "Рівненська область": "Рівненська область",
    Севастополь: "Севастополь",
    "Сумська область": "Сумська область",
    "Тернопільська область": "Тернопільська область",
    "Харківська область": "Харківська область",
    "Херсонська область": "Херсонська область",
    "Хмельницька область": "Хмельницька область",
    "Черкаська область": "Черкаська область",
    "Чернівецька область": "Чернівецька область",
    "Чернігівська область": "Чернігівська область",
};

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
        margin: "1em 0.5em",
        padding: "1em 0 1em 2em",
        borderLeft: "4px solid tomato",
    },
}));

const initialState = {
    email: '',
    phone: '',
    role: '',
    type: 'fiz',
    firstname: '',
    lastname: '',
    middlename: '',
    passport_seria: '',
    passport_number: '',
    passport_date: '',
    passport_place: '',
    ipn: '',
    post_index: '',
    post_city: '',
    post_adress: '',
    post_region: '',
    copy_pasp: '',
    copy_ipn: '',
}

export default function SignUp(props) {
    const classes = useStyles();

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);
    const [formdataerrs, setFormdataerrs] = React.useReducer(enhancedReducer, initialState);

    const [init] = React.useState(0);
    const [loaded, setLoaded] = React.useState(false);

    const [open, setOpen] = React.useState(false);

    const [personaldataconf, setPersonaldataconf] = React.useState(false);
    const [ofertconf, setOfertconf] = React.useState(false);
    const [reglamentconf, setReglamentconf] = React.useState(false);

    const [deeplink, setDeeplink] = React.useState(null);


    React.useEffect(() => {
        if (window.location.hash.split("=")[1] != undefined) {
            props.setOpenLoader(true);

            fetch("/api/diya/decodedata/" + window.location.hash.split("=")[1], {
                method: "GET",
                //body: JSON.stringify(formdata),
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "same-origin",
            }).then(
                function(response) {
                    props.setOpenLoader(false);
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            for (var one of res.errors) {
                                console.log(one);
                            }
                        } else {
                            console.log("DATA", res.data);
                            var rawdata = JSON.parse(res.data.rawdata);
                            rawdata = rawdata.data["internal-passport"][0];
                            console.log("RAWDATA", rawdata);

                            setFormdata({
                                email: res.data.email,
                                phone: res.data.phone,
                                role: res.data.role,
                                type: 'fiz',
                                firstname: rawdata.firstNameUA,
                                lastname: rawdata.lastNameUA,
                                middlename: rawdata.middleNameUA,
                                passport_seria: rawdata.docNumber.substring(0, 2),
                                passport_number: rawdata.docNumber.substring(2, 9),
                                passport_date: rawdata.issueDate,
                                passport_place: rawdata.department,
                                ipn: rawdata.taxpayerNumber,
                                post_index: '',
                                post_city: '',
                                post_adress: '',
                                post_region: '',
                                copy_pasp: "/api/diya/files/" + window.location.hash.split("=")[1] + "_passport.pdf",
                                copy_ipn: "/api/diya/files/" + window.location.hash.split("=")[1] + "_ipn.pdf",
                            });

                            setLoaded(true);
                        }
                    });
                },
                function(error) {
                    alert(error.message); //=> String
                }
            );
        }
    }, [init])


    React.useEffect(() => {
        console.log(formdata);
    }, [formdata])

    React.useEffect(() => {
        console.log(formdataerrs);
    }, [formdataerrs])

    const requestRegComplete = (e) => {
        e.preventDefault();

        var haserr = false;

        var requiredList = [
            "email",
            "phone",
            "role",
            "firstname",
            "lastname",
            "middlename",
            "passport_seria",
            "passport_number",
            "passport_date",
            "passport_place",
            "ipn",
            "post_index",
            "post_city",
            "post_adress",
            "post_region",
        ];

        for (var prop in requiredList) {
            var e = requiredList[prop];
            var v = e.split(".").reduce((o, i) => o[i], formdata);
            if (v == "") {
                var updatePath = e.split(".");

                if (updatePath.length === 1) {
                    const [key] = updatePath;

                    setFormdataerrs({
                        [key]: "Поле обовʼязкове для заповнення",
                    });
                }

                if (updatePath.length >= 2) {
                    setFormdataerrs({
                        _path: updatePath,
                        _value: "Поле обовʼязкове для заповнення",
                    });
                }
                haserr = true;
            }
        }

        var re = /^[+0][0-9]+$/;

        if (formdata.phone != "" && !re.test(formdata.phone)) {
            const name = "phone";
            const updatePath = name.split(".");

            setFormdataerrs({
                _path: updatePath,
                _value: "Значення поля має бути у форматі +380991112233",
            });
            haserr = true;
        }

        var re = /^[0-9]{5}$/;
        if (formdata.post_index != "" && !re.test(formdata.post_index)) {
            const name = "post_index";
            const updatePath = name.split(".");

            setFormdataerrs({
                _path: updatePath,
                _value: "Значення поля має бути у форматі 12345",
            });
            haserr = true;
        }

        if (haserr) {
            return false;
        }

        props.setOpenLoader(true);

        fetch("/prozorrosale/user/createajax", {
            method: "POST",
            body: JSON.stringify(formdata),
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                props.setOpenLoader(false);
                response.json().then(function(res) {
                    if (res.errors != null) {
                        for (var one of res.errors) {
                            console.log(one);
                        }
                    } else {
                        if (res.id != undefined) {
                            console.log("RESSSSSSSSS", res);
                            setOpen(true);
                        } else {
                            for (let prop in res) {
                                const name = prop;
                                const updatePath = name.split(".");

                                setFormdataerrs({
                                    _path: updatePath,
                                    _value: res[prop][0],
                                });
                            }
                        }
                    }
                });
            },
            function(error) {
                alert(error.message); //=> String
            }
        );
    }


    const requestDeepLink = (e) => {
        e.preventDefault();

        var haserr = false;

        var requiredList = [
            "email",
            "phone",
            "role",
        ];

        for (var prop in requiredList) {
            var e = requiredList[prop];
            var v = e.split(".").reduce((o, i) => o[i], formdata);
            if (v == "") {
                var updatePath = e.split(".");

                if (updatePath.length === 1) {
                    const [key] = updatePath;

                    setFormdataerrs({
                        [key]: "Поле обовʼязкове для заповнення",
                    });
                }

                if (updatePath.length >= 2) {
                    setFormdataerrs({
                        _path: updatePath,
                        _value: "Поле обовʼязкове для заповнення",
                    });
                }
                haserr = true;
            }
        }

        var re = /^[+0][0-9]+$/;

        if (formdata.phone != "" && !re.test(formdata.phone)) {
            const name = "phone";
            const updatePath = name.split(".");

            setFormdataerrs({
                _path: updatePath,
                _value: "Значення поля має бути у форматі +380991112233",
            });
            haserr = true;
        }

        if (haserr) {
            return false;
        }

        props.setOpenLoader(true);

        fetch("/api/diya/test", {
            method: "POST",
            body: JSON.stringify(formdata),
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                props.setOpenLoader(false);
                response.json().then(function(res) {
                    if (res.errors != null) {
                        for (var one of res.errors) {
                            console.log(one);
                        }
                    } else {
                        const deeplinkUrl = res.data.deeplink;
                        if (isMobile) {
                            window.location = deeplinkUrl;
                        } else {
                            const link = "https://diia.page.link?link=" + deeplinkUrl + "&apn=ua.gov.diia.app&isi=1489717872&ibi=ua.gov.diia.app";
                            setDeeplink(link);
                        }
                    }
                });
            },
            function(error) {
                alert(error.message); //=> String
            }
        );
    }

    const handleChange = React.useCallback(({ target: { value, name, type } }) => {
        const updatePath = name.split(".");
        setFormdata({
            _path: updatePath,
            _value: value,
        });

        setFormdataerrs({
            _path: updatePath,
            _value: "",
        });
    }, []);

    const styles = (theme) => ({
        root: {
            margin: 0,
            //padding: theme.spacing(2),
        },
        closeButton: {
            position: "absolute",
            right: theme.spacing(1),
            top: theme.spacing(1),
            color: theme.palette.grey[500],
        },
    });

    const DialogTitle = withStyles(styles)((props) => {
        const { children, classes, onClose, ...other } = props;
        return (
            <MuiDialogTitle disableTypography className={classes.root} {...other}>
                <Typography variant="h6">{children}</Typography>
                {onClose ? (
                    <IconButton aria-label="close" className={classes.closeButton} onClick={onClose}>
                        <CloseIcon />
                    </IconButton>
                ) : null}
            </MuiDialogTitle>
        );
    });

    const DialogContent = withStyles((theme) => ({
        root: {
            padding: theme.spacing(2),
        },
    }))(MuiDialogContent);

    const Transition = React.forwardRef(function Transition(props, ref) {
        return <Slide direction="up" ref={ref} {...props} />;
    });

    return (
        <Container component="main" maxWidth="xs">
            <CssBaseline />
            <Dialog fullWidth={true} maxWidth={"sm"} open={deeplink} onClose={() => window.location.reload()} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={() => window.location.reload()}>
                    Проскануйте qr-код для продовження реєстрації
                </DialogTitle>
                <DialogContent dividers>
                    {!isMobile && deeplink && (
                        <div>
                            <QRCodeCanvas value={deeplink} size={524} />
                        </div>
                    )}
                </DialogContent>
            </Dialog>
            <DiyaUserRegSuccess open={open} email={formdata.email} />
            <div className={classes.paper}>
                <Grid
                    container
                    spacing={1}
                    onClick={() => {
                        window.location = "/";
                    }}
                    style={{ cursor: "pointer" }}
                >
                    <Grid item xs={4}>
                        <img className={classes.logoimg} width={145} src="/img/LogoSquare.png" alt="" />
                    </Grid>
                    <Grid item xs={4} style={{ paddingLeft: "2.5em", paddingTop: "1.7em" }}>
                        <img style={{ marginRight: "1em" }} width={70} src="/img/plus.png" alt="" />
                    </Grid>
                    <Grid item xs={4}>
                        <img src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPHN2ZyB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIHZpZXdCb3g9IjAgMCA5NiA5NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICAgIDxwYXRoIGQ9Ik00OCA5NkMyMS4xMiA5NiAxMy44ODMxIDk0LjY0MTIgNy42MjA5MiA4OC4zNzkxQzEuMzI5MjMgODIuMDcyNiAwIDc0Ljg4IDAgNDhDMCAyMS4xMiAxLjM1ODc3IDEzLjkyNzQgNy42MjA5MiA3LjYyMDkyQzEzLjg4MzEgMS4zNTg3NyAyMS4xMiAwIDQ4IDBDNzQuODggMCA4Mi4xMTY5IDEuMzU4NzcgODguMzc5MSA3LjYyMDkyQzk0LjY3MDggMTMuOTI3NCA5NiAyMS4xMiA5NiA0OEM5NiA3NC44OCA5NC42NzA4IDgyLjA3MjYgODguMzc5MSA4OC4zNzkxQzgyLjExNjkgOTQuNjQxMiA3NC44OCA5NiA0OCA5NloiIGZpbGw9ImJsYWNrIiAvPgogICAgPHBhdGggZD0iTTY2LjgzMDggNDcuOTU1NkM2NC45OTk0IDQ3Ljk1NTYgNjMuODAzMSA0Ni43NDQ1IDYzLjgwMzEgNDQuOTU3NEM2My44MDMxIDQzLjE5OTkgNjUuMDE0MiA0Mi4wMDM2IDY2LjgzMDggNDIuMDAzNkg3MS42MTZWNDcuOTU1Nkg2Ni44MzA4Wk03NS42MTg1IDM4LjU0NzZINjYuMzU4MkM2Mi40Mjk2IDM4LjU0NzYgNTkuNzQxNiA0MS4xMTc0IDU5Ljc0MTYgNDQuODA5N0M1OS43NDE2IDQ3LjczNCA2MS40MTA1IDQ5Ljk0OTQgNjQuMDU0MiA1MC43MTc0TDU5LjAwMzEgNTguNDEyMkg2My40NzgyTDY4LjAyNzEgNTEuNDExNkg3MS42MDEzVjU4LjQxMjJINzUuNjE4NVYzOC41NDc2Wk0yNS41MjEzIDQzLjc2MTFWMzcuNzY0OEgzMy4zMDQ3VjU0Ljc2NDJIMjMuNTQyMkMyNC41OTA4IDUyLjkzMjggMjUuNTIxMyA0OC42OTQgMjUuNTIxMyA0My43NjExWk0zNy40MjUzIDMzLjkyNDhIMjEuNTQ4NFY0My45MjM2QzIxLjU0ODQgNDkuMDE5IDIwLjY0NzQgNTIuOTkxOSAxOS40NTExIDU0Ljc3OUgxNy41NDU5VjYzLjg0NzNIMjEuNDc0NVY1OC40ODZIMzYuMzMyNFY2My44NDczSDQwLjI2MVY1NC43NzlIMzcuNDI1M1YzMy45MjQ4Wk00OS40MDMxIDU1LjA0NDhMNDkuMDQ4NyA1NC44MDg1TDUzLjY4NjIgMzguNTQ3Nkg0NC4zMDc3TDQzLjMwMzQgNDIuMTY2TDQ4Ljc1MzMgNDIuMTIxN0w0NS4yMDg3IDU0LjUyNzlDNDQuNTg4NCA1Ni43ODc2IDQ2LjEwOTYgNTguODg0OCA0OC41OTA4IDU4Ljg4NDhDNDkuMzczNiA1OC44ODQ4IDUwLjE0MTYgNTguNjkyOCA1MC45OTgyIDU4LjE0NjRMNTcuMzc4NSA1My44MzM3TDU1LjQyOSA1MC45NTM3TDQ5LjQwMzEgNTUuMDQ0OFpNNTIuMTIwNyAzNC44MTFDNTQuMDk5NyAzNC44MTEgNTQuOTI2OCAzNC4wNzI1IDU0LjkyNjggMzIuMzE1QzU0LjkyNjggMzAuNDgzNiA1NC4wNzAyIDI5Ljc0NTEgNTIuMTIwNyAyOS43NDUxQzUwLjE3MTEgMjkuNzQ1MSA0OS4zMTQ1IDMwLjQ4MzYgNDkuMzE0NSAzMi4zMTVDNDkuMzI5MyAzNC4wNzI1IDUwLjE0MTYgMzQuODExIDUyLjEyMDcgMzQuODExWiIgZmlsbD0id2hpdGUiIC8+Cjwvc3ZnPg==" alt="" />
                    </Grid>
                </Grid>
                <br />
                <br />
                <br />
                <Typography style={{ textAlign: "center" }} component="h1" variant="h5">
                    РЕЄСТРАЦІЯ ФІЗИЧНОЇ ОСОБИ
                </Typography>
                <div className={classes.msg}>
                    На цій сторінці Ви можете зареєструватися як фізична особа
                    в системі PolonEX (акредитований майданчик Prozzoro Продажі) з
                    автоматичною акцептацією та підтвердженням особи через сервіс Дія.Шеринг.
                    Для успішної реєстрації Вам необхідно мати у застосунку Дія
                    паспорт громадянина України та ідентифікаційний код.
                </div>
                <br />
                <form
                    className={classes.form}
                    noValidate
                //onSubmit={handleSubmit}
                >
                    <FormControl
                        component="fieldset"
                        error={true}
                    >
                        {/*<FormLabel component="legend">Xто вы?</FormLabel>*/}
                        <RadioGroup
                            aria-label="gender"
                            name="role"
                            value={formdata.role}
                            onChange={handleChange}
                        >
                            <FormControlLabel value="org" control={<Radio />} label="Організатор торгів (фізична особа)" />
                            <FormControlLabel value="memb" control={<Radio />} label="Учасник торгів (фізична особа)" />
                        </RadioGroup>
                        <FormHelperText error={true}>{formdataerrs.role}</FormHelperText>
                    </FormControl>

                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="email"
                        name="email"
                        value={formdata.email}
                        onChange={handleChange}
                        label="Email"
                        error={formdataerrs.email == "" ? false : true}
                        helperText={formdataerrs.email}
                    />
                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="phone"
                        name="phone"
                        value={formdata.phone}
                        onChange={handleChange}
                        label="Телефон"
                        error={formdataerrs.phone == "" ? false : true}
                        helperText={formdataerrs.phone}
                    />
                    {window.location.hash.split("=")[1] != undefined && loaded && <div>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            disabled
                            id="firstname"
                            name="firstname"
                            value={formdata.firstname}
                            onChange={handleChange}
                            label="Ім’я"
                            error={formdataerrs.firstname == "" ? false : true}
                            helperText={formdataerrs.firstname}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            disabled
                            id="lastname"
                            name="lastname"
                            value={formdata.lastname}
                            onChange={handleChange}
                            label="Прізвище"
                            error={formdataerrs.lastname == "" ? false : true}
                            helperText={formdataerrs.lastname}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            disabled
                            id="middlename"
                            name="middlename"
                            value={formdata.middlename}
                            onChange={handleChange}
                            label="По-батькові"
                            error={formdataerrs.middlename == "" ? false : true}
                            helperText={formdataerrs.middlename}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            disabled
                            id="passport_seria"
                            name="passport_seria"
                            value={formdata.passport_seria}
                            onChange={handleChange}
                            label="серія паспорту"
                            error={formdataerrs.passport_seria == "" ? false : true}
                            helperText={formdataerrs.passport_seria}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            disabled
                            id="passport_number"
                            name="passport_number"
                            value={formdata.passport_number}
                            onChange={handleChange}
                            label="номер паспорту"
                            error={formdataerrs.passport_number == "" ? false : true}
                            helperText={formdataerrs.passport_number}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            disabled
                            id="passport_date"
                            name="passport_date"
                            value={formdata.passport_date}
                            onChange={handleChange}
                            label="коли виданий"
                            error={formdataerrs.passport_date == "" ? false : true}
                            helperText={formdataerrs.passport_date}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            disabled
                            id="passport_place"
                            name="passport_place"
                            value={formdata.passport_place}
                            onChange={handleChange}
                            label="ким виданий"
                            error={formdataerrs.passport_place == "" ? false : true}
                            helperText={formdataerrs.passport_place}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            disabled
                            id="ipn"
                            name="ipn"
                            value={formdata.ipn}
                            onChange={handleChange}
                            label="ІПН"
                            error={formdataerrs.ipn == "" ? false : true}
                            helperText={formdataerrs.ipn}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="post_index"
                            name="post_index"
                            value={formdata.post_index}
                            onChange={handleChange}
                            label="індекс"
                            error={formdataerrs.post_index == "" ? false : true}
                            helperText={formdataerrs.post_index}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="post_city"
                            name="post_city"
                            value={formdata.post_city}
                            onChange={handleChange}
                            label="місто"
                            error={formdataerrs.post_city == "" ? false : true}
                            helperText={formdataerrs.post_city}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="post_region"
                            name="post_region"
                            value={formdata.post_region}
                            onChange={handleChange}
                            label="Область"
                            //                            error={props.formdataerrs.items[index].address.region.uk_UA == "" ? false : true}
                            //                            helperText={props.formdataerrs.items[index].address.region.uk_UA}
                            select
                            error={formdataerrs.post_region == "" ? false : true}
                            helperText={formdataerrs.post_region}
                        >
                            {Object.keys(RegionList).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {RegionList[index]}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="post_adress"
                            name="post_adress"
                            value={formdata.post_adress}
                            onChange={handleChange}
                            label="вул. та інше"
                            error={formdataerrs.post_adress == "" ? false : true}
                            helperText={formdataerrs.post_adress}
                        />
                        <br />
                        <br />
                        <div style={{ height: "450px", overflow: "hidden" }}>
                            <Document
                                file={"/api/diya/files/" + window.location.hash.split("=")[1] + "_passport.pdf"}
                            >
                                <Page pageNumber={1} width={360} />
                            </Document>
                        </div>
                        <div style={{ height: "300px", overflow: "hidden" }}>
                            <Document
                                file={"/api/diya/files/" + window.location.hash.split("=")[1] + "_ipn.pdf"}
                            >
                                <Page pageNumber={1} width={360} />
                            </Document>
                        </div>

                        <FormControlLabel
                            control={
                                <Checkbox
                                    value={personaldataconf}
                                    name="personaldataconf"
                                    onClick={() => {
                                        setPersonaldataconf(!personaldataconf);
                                    }}
                                />
                            }
                            label="Цим підтверджую свою згоду на обробку персональних даних необхідних для реєстрації на електронному майданчику"
                        />
                        <FormControlLabel
                            control={
                                <Checkbox
                                    value={ofertconf}
                                    name="ofertconf"
                                    onClick={() => {
                                        setOfertconf(!ofertconf);
                                    }}
                                />
                            }
                            label={<span><span>Я приймаю умови</span>  <Link href="https://polonex.com.ua/ofert.pdf" > ПУБЛІЧНОЇ ОФЕРТИ </Link></span>}
                        />
                        <FormControlLabel
                            control={
                                <Checkbox
                                    value={reglamentconf}
                                    name="reglamentconf"
                                    onClick={() => {
                                        setReglamentconf(!reglamentconf);
                                    }}
                                />
                            }
                            label={<span><span>З</span> <Link href="http://torgi.fg.gov.ua/upload/tmp/REGLAMENT/%D0%A0%D0%B5%D0%B3%D0%BB%D0%B0%D0%BC%D0%B5%D0%BD%D1%82%20%D0%86%20%D0%95%D0%A2%D0%A1%20%D0%B0%D0%BD%D0%B3%D0%BB%D1%96%D1%94%D1%86%D1%8C_.pdf" > РЕГЛАМЕНТОМ ПРОВЕДЕННЯ ТОРГІВ " </Link> <span>ознайомлений та приймаю його умови</span></span>}
                        />
                    </div>}
                    {window.location.hash.split("=")[1] != undefined &&
                        <Btn
                            fullWidth
                            disabled={(!personaldataconf || !ofertconf || !reglamentconf)}
                            type="submit"
                            variant="contained"
                            color="primary"
                            className={classes.submit}
                            onClick={requestRegComplete}
                        >
                            Завершити реєстрацію
                        </Btn>
                    }
                    {window.location.hash.split("=")[1] == undefined &&
                        <Grid spacing={1} container >
                            <Grid item xs>
                                <Btn
                                    fullWidth
                                    type="submit"
                                    variant="outlined"
                                    color="secondary"
                                    className={classes.submit}
                                    onClick={() => {
                                        window.location = "/";
                                    }}
                                >
                                    Скасувати
                                </Btn>
                            </Grid>
                            <Grid item xs>
                                <Btn
                                    fullWidth
                                    type="submit"
                                    variant="contained"
                                    color="primary"
                                    onClick={requestDeepLink}
                                    className={classes.submit}
                                >
                                    Продовжити
                                </Btn>
                            </Grid>
                        </Grid>}
                    <br />
                    {
                        /*<div>
                            <Grid item xs>
                                {"Вже маєте аккаунт? "}
                                <Link
                                    href="#"
                                    variant="body2"
                                    onClick={() => window.location = "/prozorrosale/user/login"}
                                >
                                    {"Увійти"}
                                </Link>
                            </Grid>
                        </div>*/
                    }
                </form>
            </div>
        </Container>
    );
}
