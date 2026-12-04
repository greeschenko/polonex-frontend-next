import React from "react";
import { withStyles } from "@material-ui/core/styles";
import { orange } from "@material-ui/core/colors";
import produce from "immer";
import { set, has } from "lodash";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Btn from "../components/Btn.js";
import Dialog from "@material-ui/core/Dialog";
import MuiDialogTitle from "@material-ui/core/DialogTitle";
import MuiDialogContent from "@material-ui/core/DialogContent";
import MuiDialogActions from "@material-ui/core/DialogActions";
import Slide from "@material-ui/core/Slide";
import CloseIcon from "@material-ui/icons/Close";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import Checkbox from "@material-ui/core/Checkbox";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Uploader from "../components/uploader/Uploader.js";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import MuiAlert from "@material-ui/lab/Alert";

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

const useStyles = makeStyles((theme) => ({
    root: {
        paddingBottom: "1em",
    },
    input: {
        marginBottom: "1em",
    },
}));

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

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

const DialogActions = withStyles((theme) => ({
    root: {
        margin: 0,
        padding: theme.spacing(1),
    },
}))(MuiDialogActions);

export default function ContractPreSignForm(props) {
    const classes = useStyles();
    const [dialogopen, setDialogopen] = React.useState(false);

    const [selectedDate1, setSelectedDate1] = React.useState(null);
    const [selectedDate2, setSelectedDate2] = React.useState(null);
    const [selectedDate3, setSelectedDate3] = React.useState(null);
    const [selectedDate4, setSelectedDate4] = React.useState(null);

    const initialState = {
        preliminaryContract: {
            contractNumber: "",
            dateSigned: null,
            title: {
                uk_UA: "",
            },
            description: {
                uk_UA: "",
            },
        },
        preliminaryContractSigned: true,
    };

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);

    const handleDateChange1 = (date) => {
        setSelectedDate1(date);
    };

    const handleDateChange2 = (date) => {
        setSelectedDate2(date);
    };

    const handleDateChange3 = (date) => {
        setSelectedDate3(date);
    };

    const handleDateChange4 = (date) => {
        setSelectedDate4(date);
    };

    React.useEffect(() => {
        const name = "dateSigned";

        const updatePath = name.split(".");

        if (selectedDate1 != null && selectedDate1 != "") {
            var date = selectedDate1.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [selectedDate1]);

    React.useEffect(() => {
        console.log("CONTRACT SORS DATA");
        console.log(props.data);

        if (props.data.contracts[props.cindex].preliminaryContract != undefined) {
            setFormdata({
                _path: "preliminaryContract.contractNumber".split("."),
                _value: props.data.contracts[props.cindex].preliminaryContract.contractNumber,
            });

            setFormdata({
                _path: "preliminaryContract.title.uk_UA".split("."),
                _value: props.data.contracts[props.cindex].preliminaryContract.title
                    ? props.data.contracts[props.cindex].preliminaryContract.title.uk_UA
                    : "",
            });

            setFormdata({
                _path: "preliminaryContract.description.uk_UA".split("."),
                _value: props.data.contracts[props.cindex].preliminaryContract.description
                    ? props.data.contracts[props.cindex].preliminaryContract.description.uk_UA
                    : "",
            });

            setFormdata({
                _path: "preliminaryContract.dateSigned".split("."),
                _value: props.data.contracts[props.cindex].preliminaryContract.dateSigned,
            });
        }
    }, [props.data]);

    React.useEffect(() => {
        console.log("CONTRACT SIGN FORM DATA IS");
        console.log(formdata);
    }, [formdata]);

    const [formdataerrs, setFormdataerrs] = React.useReducer(enhancedReducer, initialState);

    const handleChange = React.useCallback(({ target: { value, name, type } }) => {
        const updatePath = name.split(".");

        console.log(updatePath);

        // if the input is a checkbox then use callback function to update
        // the toggle state based on previous state
        if (type === "checkbox") {
            setFormdata((prevState) => ({
                [name]: !prevState[name],
            }));

            return;
        }

        // if we have to update the root level nodes in the form
        if (updatePath.length === 1) {
            const [key] = updatePath;

            setFormdata({
                [key]: value,
            });
        }

        // if we have to update nested nodes in the form object
        // use _path and _value to update them.
        if (updatePath.length >= 2) {
            setFormdata({
                _path: updatePath,
                _value: updatePath[1] == "amount" || updatePath[2] == "amount" ? Number(value) : value,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, []);

    function handleDialogClose(e) {
        e.preventDefault();
        setDialogopen(false);
    }

    function handleSave(e) {
        e.preventDefault();

        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/contract/" + props.cid;
        var haserr = false;

        var requiredList = [
            "preliminaryContract.contractNumber",
            "preliminaryContract.dateSigned",
            "preliminaryContract.title.uk_UA",
            "preliminaryContract.description.uk_UA",
        ];

        for (var prop in requiredList) {
            var e = requiredList[prop];
            var v = e.split(".").reduce((o, i) => o[i], formdata);
            if (v == "" || v == null) {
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

        if (haserr) {
            return false;
        }

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify(formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function (res) {
                        if (res.errors != null) {
                            //clearErrorData();
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    const updatePath = one.item.split(".");

                                    if (updatePath.length === 1) {
                                        const [key] = updatePath;

                                        setFormdataerrs({
                                            [key]: one.msg,
                                        });
                                    }

                                    if (updatePath.length === 2) {
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: one.msg,
                                        });
                                    }
                                }
                            }
                        } else {
                            console.log(res);
                            alert("Дані попередннього договору надіслано успішно.");
                            window.location.reload();
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message); //=> String
            }
        );
    }

    function handleSign(e) {
        e.preventDefault();

        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/contract/" + props.cid + "/sign";

        if (
            (props.data.sellingMethod.indexOf("landRental") != -1 ||
                props.data.sellingMethod.indexOf("landSell") != -1 ||
                props.data.sellingMethod.indexOf("subsoil") != -1) &&
            props.data.contracts[props.cindex].status != "signed"
        ) {
            url = "/api/cdb3/procedures/" + props.id + "/contract/" + props.cid + "/signandwait";
        }

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify(formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function (res) {
                        if (res.errors != null) {
                            clearErrorData();
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    const updatePath = one.item.split(".");

                                    if (updatePath.length === 1) {
                                        const [key] = updatePath;

                                        setFormdataerrs({
                                            [key]: one.msg,
                                        });
                                    }

                                    if (updatePath.length === 2) {
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: one.msg,
                                        });
                                    }
                                }
                            }
                        } else {
                            console.log(res);
                            alert("Попередній договір підтверджено успішно.");
                            window.location.reload();

                            //setDialogopen(false);
                            //clearFormData();
                            //clearErrorData();
                            //props.DoUpdate();
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message); //=> String
            }
        );
    }

    function clearFormData() {
        var list = objectKeysToString(initialState, []);
        list.forEach(function name(name, index) {
            const updatePath = name.split(".");

            if (updatePath.length === 1) {
                const [key] = updatePath;

                setFormdata({
                    [key]: "",
                });
            }

            if (updatePath.length === 2) {
                setFormdata({
                    _path: updatePath,
                    _value: "",
                });
            }
        });
    }

    function clearErrorData() {
        var list = objectKeysToString(initialState, []);
        list.forEach(function name(name, index) {
            const updatePath = name.split(".");

            if (updatePath.length === 1) {
                const [key] = updatePath;

                setFormdataerrs({
                    [key]: "",
                });
            }

            if (updatePath.length === 2) {
                setFormdataerrs({
                    _path: updatePath,
                    _value: "",
                });
            }
        });
    }

    function objectKeysToString(obj, storage, prefix) {
        if (obj.constructor === Object) {
            for (var prop in obj) {
                if (obj[prop].constructor === Object) {
                    objectKeysToString(obj[prop], storage, prop);
                } else {
                    if (prefix == undefined) {
                        storage.push(prop);
                    } else {
                        storage.push(prefix + "." + prop);
                    }
                }
            }
        }

        return storage;
    }

    const hasRequiredDocs = () => {
        var res1 = false;
        for (var ii in props.data.contracts[props.cindex].documents) {
            if (props.data.contracts[props.cindex].documents[ii].documentType == "preliminaryContract") {
                res1 = true;
            }
        }

        if (res1) {
            return true;
        }
        return false;
    };

    return (
        <div className={classes.root}>
            {hasRequiredDocs() ? (
                <Btn
                    onClick={() => {
                        setDialogopen(true);
                    }}
                    variant="outlined"
                    color="primary"
                    fullWidth
                >
                    Підтвердити попередній договір
                </Btn>
            ) : (
                <MuiAlert className={classes.alert} severity="info" elevation={0} variant="outlined">
                    Увага! Для підписання попереднього договору необхідно завантажити документи з типом "Попередній договір"
                    {props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1 ? ' та "Акт приймання-передачі" ' : ""}
                </MuiAlert>
            )}
            <Dialog fullWidth={true} maxWidth={"lg"} open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Внесення інформації для підтверження попереднього договору
                </DialogTitle>
                <DialogContent dividers>
                    <TextField
                        label="Номер попереднього договору"
                        className={classes.input}
                        fullWidth
                        required
                        id="preliminaryContract.contractNumber"
                        name="preliminaryContract.contractNumber"
                        value={formdata.preliminaryContract.contractNumber}
                        onChange={handleChange}
                        error={formdataerrs.preliminaryContract.contractNumber == "" ? false : true}
                        helperText={formdataerrs.preliminaryContract.contractNumber}
                    />
                    <TextField
                        label="Назва попереднього договору"
                        className={classes.input}
                        fullWidth
                        required
                        id="preliminaryContract.title.uk_UA"
                        name="preliminaryContract.title.uk_UA"
                        value={formdata.preliminaryContract.title.uk_UA}
                        onChange={handleChange}
                        error={formdataerrs.preliminaryContract.title.uk_UA == "" ? false : true}
                        helperText={formdataerrs.preliminaryContract.title.uk_UA}
                    />
                    <TextField
                        label="Опис попереднього договору"
                        margin="normal"
                        fullWidth
                        id="preliminaryContract.description.uk_UA"
                        name="preliminaryContract.description.uk_UA"
                        required
                        value={formdata.preliminaryContract.description.uk_UA}
                        onChange={handleChange}
                        variant="outlined"
                        multiline
                        rows={2}
                        rowsMax={6}
                        error={formdataerrs.preliminaryContract.description.uk_UA == "" ? false : true}
                        helperText={formdataerrs.preliminaryContract.description.uk_UA}
                    />
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Дата підписання попереднього договору"
                            fullWidth
                            ampm={false}
                            autoOk={true}
                            required
                            //inputVariant="outlined"
                            //value={null}
                            value={
                                formdata.preliminaryContract &&
                                formdata.preliminaryContract.dateSigned &&
                                formdata.preliminaryContract.dateSigned != ""
                                    ? formdata.preliminaryContract.dateSigned
                                    : null
                            }
                            onChange={(date) => {
                                const name = "preliminaryContract.dateSigned";

                                const updatePath = name.split(".");

                                setFormdata({
                                    _path: updatePath,
                                    _value: date.toISOString(),
                                });

                                setFormdataerrs({
                                    _path: updatePath,
                                    _value: "",
                                });
                            }}
                            format="yyyy/MM/dd HH:mm"
                            cancelLabel="Відміна"
                            error={
                                !formdataerrs.preliminaryContract.dateSigned || formdataerrs.preliminaryContract.dateSigned == ""
                                    ? false
                                    : true
                            }
                            helperText={formdataerrs.preliminaryContract.dateSigned}
                        />
                    </MuiPickersUtilsProvider>
                </DialogContent>
                <DialogActions>
                    <Btn onClick={handleSave} variant="outlined" color="primary">
                        Зберегти дані
                    </Btn>
                </DialogActions>
            </Dialog>
        </div>
    );
}
