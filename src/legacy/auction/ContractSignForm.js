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

export default function FormAddBid(props) {
    const classes = useStyles();
    const [dialogopen, setDialogopen] = React.useState(false);

    const [selectedDate1, setSelectedDate1] = React.useState(null);
    const [selectedDate2, setSelectedDate2] = React.useState(null);
    const [selectedDate3, setSelectedDate3] = React.useState(null);
    const [selectedDate4, setSelectedDate4] = React.useState(null);
    const [selectedDate5, setSelectedDate5] = React.useState(null);
    const [selectedDate6, setSelectedDate6] = React.useState(null);

    const initialState = {
        //status: "active",
        contractNumber: "",
        title: {
            uk_UA: "",
        },
        description: {
            uk_UA: "",
        },
        contractTotalValue: {
            currency: "UAH",
            amount: 0,
        },
        dateSigned: "",
        contractTime: {
            dateFrom: "",
            dateTill: "",
        },
        contractTimeAdded: {
            dateFrom: "",
            dateTill: "",
        },
        x_prepaymentDetails: {
            date: "",
            prepayment: {
                currency: "UAH",
                amount: 0,
            },
        },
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

    const handleDateChange5 = (date) => {
        setSelectedDate5(date);
    };

    const handleDateChange6 = (date) => {
        setSelectedDate6(date);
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
        const name = "contractTime.dateFrom";

        const updatePath = name.split(".");

        if (selectedDate2 != null && selectedDate2 != "") {
            var date = selectedDate2.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [selectedDate2]);

    React.useEffect(() => {
        const name = "contractTime.dateTill";

        const updatePath = name.split(".");

        console.log("TTTTTTTTT", selectedDate3);

        if (selectedDate3 != undefined && selectedDate3 != null && selectedDate3 != "") {
            var date = selectedDate3.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [selectedDate3]);

    React.useEffect(() => {
        const name = "contractTimeAdded.dateFrom";

        const updatePath = name.split(".");

        if (selectedDate5 != null && selectedDate5 != "") {
            var date = selectedDate5.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [selectedDate5]);

    React.useEffect(() => {
        const name = "contractTimeAdded.dateTill";

        const updatePath = name.split(".");

        if (selectedDate6 != undefined && selectedDate6 != null && selectedDate6 != "") {
            var date = selectedDate6.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [selectedDate6]);

    React.useEffect(() => {
        const name = "x_prepaymentDetails.date";

        const updatePath = name.split(".");

        if (selectedDate4 != null && selectedDate4 != "") {
            var date = selectedDate4.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [selectedDate4]);

    React.useEffect(() => {
        console.log("CONTRACT SORS DATA");
        console.log(props.data);

        setFormdata({
            _path: "contractNumber".split("."),
            _value: props.data.contracts[props.cindex].contractNumber,
        });

        setFormdata({
            _path: "title.uk_UA".split("."),
            _value: props.data.contracts[props.cindex].title ? props.data.contracts[props.cindex].title.uk_UA : "",
        });

        setFormdata({
            _path: "description.uk_UA".split("."),
            _value: props.data.contracts[props.cindex].description ? props.data.contracts[props.cindex].description.uk_UA : "",
        });

        setFormdata({
            _path: "contractTotalValue.amount".split("."),
            _value: props.data.contracts[props.cindex].contractTotalValue
                ? props.data.contracts[props.cindex].contractTotalValue.amount
                : 0,
        });

        if (props.data.contracts[props.cindex].dateSigned && props.data.contracts[props.cindex].dateSigned != "") {
            setFormdata({
                _path: "dateSigned".split("."),
                _value: props.data.contracts[props.cindex].dateSigned,
            });

            setSelectedDate1(new Date(props.data.contracts[props.cindex].dateSigned));
        }

        if (
            props.data.contracts[props.cindex].contractTime &&
            Object.keys(props.data.contracts[props.cindex].contractTime).length > 0 &&
            props.data.contracts[props.cindex].contractTime.dateFrom != ""
        ) {
            setFormdata({
                _path: "contractTime.dateFrom".split("."),
                _value: props.data.contracts[props.cindex].contractTime.dateFrom,
            });

            setSelectedDate2(new Date(props.data.contracts[props.cindex].contractTime.dateFrom));
        }

        if (
            props.data.contracts[props.cindex].contractTime &&
            Object.keys(props.data.contracts[props.cindex].contractTime).length > 0 &&
            props.data.contracts[props.cindex].contractTime.dateTill != undefined &&
            props.data.contracts[props.cindex].contractTime.dateTill != ""
        ) {
            setFormdata({
                _path: "contractTime.dateTill".split("."),
                _value: props.data.contracts[props.cindex].contractTime.dateTill,
            });

            setSelectedDate3(new Date(props.data.contracts[props.cindex].contractTime.dateTill));
        }

        if (
            props.data.contracts[props.cindex].contractTimeAdded &&
            Object.keys(props.data.contracts[props.cindex].contractTimeAdded).length > 0 &&
            props.data.contracts[props.cindex].contractTimeAdded.dateFrom != ""
        ) {
            setFormdata({
                _path: "contractTimeAdded.dateFrom".split("."),
                _value: props.data.contracts[props.cindex].contractTimeAdded.dateFrom,
            });

            setSelectedDate5(new Date(props.data.contracts[props.cindex].contractTimeAdded.dateFrom));
        }

        if (
            props.data.contracts[props.cindex].contractTimeAdded &&
            Object.keys(props.data.contracts[props.cindex].contractTimeAdded).length > 0 &&
            props.data.contracts[props.cindex].contractTimeAdded.dateTill != undefined &&
            props.data.contracts[props.cindex].contractTimeAdded.dateTill != ""
        ) {
            setFormdata({
                _path: "contractTimeAdded.dateTill".split("."),
                _value: props.data.contracts[props.cindex].contractTimeAdded.dateTill,
            });

            setSelectedDate6(new Date(props.data.contracts[props.cindex].contractTimeAdded.dateTill));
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
            function(response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function(res) {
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
                            setDialogopen(false);
                            clearFormData();
                            clearErrorData();
                            props.DoUpdate();
                            alert("Дані договору збережено успішно.");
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
    }

    function handleSign(e) {
        e.preventDefault();

        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/contract/" + props.cid + "/sign";

        var haserr = false;

        var requiredList = [
            "contractNumber",
            "title.uk_UA",
            "description.uk_UA",
            "dateSigned",
            //"contractTime.dateFrom",
            //"contractTime.dateTill",
            "contractTotalValue.amount",
        ];

        for (var prop in requiredList) {
            var e = requiredList[prop];
            var v = e.split(".").reduce((o, i) => o[i], formdata);
            if (v == "" || v == null || v == 0) {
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


        if (
            (props.data.sellingMethod.indexOf("landRental") != -1 ||
                props.data.sellingMethod.indexOf("landSell") != -1 ||
                props.data.sellingMethod.indexOf("landArrested") != -1 ||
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
            function(response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            clearErrorData();
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    if (one.msg.indexOf("documentType=contractSigned is required") != -1) {
                                        alert("Для підтвердження договору завантажте спочатку документ з типом 'Підписаний договір'");
                                    } else {
                                        alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                    }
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
                            setDialogopen(false);
                            clearFormData();
                            clearErrorData();
                            props.DoUpdate();
                            alert("Договір підписано успішно.");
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
        var res2 = false;
        for (var ii in props.data.contracts[props.cindex].documents) {
            if (props.data.contracts[props.cindex].documents[ii].documentType == "contractSigned") {
                res1 = true;
            }
            if (props.data.contracts[props.cindex].documents[ii].documentType == "transferAct") {
                res2 = true;
            }
        }

        if (props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1) {
            if (res1 && res2) {
                return true;
            }
        } else {
            if (res1) {
                return true;
            }
        }
        return false;
    };

    return (
        <div className={classes.root}>
            {hasRequiredDocs() || props.noNeedDocs != undefined ? (
                <Btn
                    onClick={() => {
                        setDialogopen(true);
                    }}
                    variant="outlined"
                    color="primary"
                    fullWidth
                >
                    {props.data.sellingMethod.indexOf("landArrested") == -1
                        ? "Підтвердити/Редагувати договір"
                        : "Підтвердити/Редагувати акт/договір"}
                </Btn>
            ) : (
                <MuiAlert className={classes.alert} severity="info" elevation={0} variant="outlined">
                    Увага! Для підписання договору необхідно завантажити документи з типом "Підписаний договір"
                    {props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1 ? ' та "Акт приймання-передачі" ' : ""}
                </MuiAlert>
            )}
            <Dialog fullWidth={true} maxWidth={"sm"} open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    {props.data.sellingMethod.indexOf("landArrested") == -1
                        ? "Внесення інформації для підтверження договору"
                        : "Внесення інформації для підтверження акту/договору"}
                </DialogTitle>
                <DialogContent dividers>
                    <TextField
                        label={props.data.sellingMethod.indexOf("landArrested") == -1 ? "Номер договору" : "Номер акту/договору"}
                        className={classes.input}
                        fullWidth
                        required
                        id="contractNumber"
                        name="contractNumber"
                        value={formdata.contractNumber}
                        onChange={handleChange}
                        error={formdataerrs.contractNumber == "" ? false : true}
                        helperText={formdataerrs.contractNumber}
                    />
                    <TextField
                        label={props.data.sellingMethod.indexOf("landArrested") == -1 ? "Назва договору" : "Назва акту/договору"}
                        className={classes.input}
                        fullWidth
                        required
                        id="title.uk_UA"
                        name="title.uk_UA"
                        value={formdata.title.uk_UA}
                        onChange={handleChange}
                        error={formdataerrs.title.uk_UA == "" ? false : true}
                        helperText={formdataerrs.title.uk_UA}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="description.uk_UA"
                        name="description.uk_UA"
                        required
                        value={formdata.description.uk_UA}
                        onChange={handleChange}
                        label={props.data.sellingMethod.indexOf("landArrested") == -1 ? "Опис договору" : "Опис акту/договору"}
                        variant="outlined"
                        multiline
                        rows={2}
                        rowsMax={6}
                        error={formdataerrs.description.uk_UA == "" ? false : true}
                        helperText={formdataerrs.description.uk_UA}
                    />
                    <TextField
                        label={
                            props.data.sellingMethod.indexOf("commercialPropertyLease") == -1
                                ? props.data.sellingMethod.indexOf("landArrested") == -1
                                    ? "Заключна вартість договору" : "Заключна вартість акту/договору"
                                : "Заключна вартість договору з урахуванням податків"
                        }
                        className={classes.input}
                        fullWidth
                        required
                        id="contractTotalValue.amount"
                        name="contractTotalValue.amount"
                        value={formdata.contractTotalValue.amount == 0 ? "" : formdata.contractTotalValue.amount}
                        onChange={handleChange}
                        type="number"
                        onKeyUp={(e) => {
                            if (e.target.value == 0) {
                                e.target.select();
                            }
                        }}
                        onClick={(e) => {
                            if (e.target.value == 0) {
                                e.target.select();
                            }
                        }}
                        error={formdataerrs.contractTotalValue.amount == "" ? false : true}
                        helperText={formdataerrs.contractTotalValue.amount != 0 ? formdataerrs.contractTotalValue.amount : ""}
                        onWheel={(e) => e.target.blur()}
                    />
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label={props.data.sellingMethod.indexOf("landArrested") == -1
                                ? "Дата підписання договору" : "Дата підписання акту/договору"}
                            fullWidth
                            ampm={false}
                            autoOk={true}
                            required
                            //inputVariant="outlined"
                            //value={null}
                            value={selectedDate1}
                            onChange={handleDateChange1}
                            format="yyyy/MM/dd HH:mm"
                            cancelLabel="Відміна"
                            error={formdataerrs.dateSigned == "" ? false : true}
                            helperText={formdataerrs.dateSigned}
                        />
                    </MuiPickersUtilsProvider>
                    {props.data.sellingMethod.indexOf("landSell") == -1 &&
                        props.data.sellingMethod.indexOf("landArrested") == -1 &&
                        props.data.sellingMethod.indexOf("bankRuptcy") == -1 &&
                        props.data.sellingMethod.indexOf("nonperformingLoans") == -1 &&
                        props.data.sellingMethod.indexOf("smallPrivatization") == -1 &&
                        props.data.sellingMethod.indexOf("largePrivatization") == -1 ? (
                        <div>
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label={
                                        props.data.sellingMethod.indexOf("regulationsPropertyLease") == -1 &&
                                            props.data.sellingMethod.indexOf("commercialPropertyLease") == -1
                                            ? "Дата початку дії договору"
                                            : "Період з"
                                    }
                                    fullWidth
                                    //required
                                    ampm={false}
                                    autoOk={true}
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={selectedDate2}
                                    onChange={handleDateChange2}
                                    format="yyyy/MM/dd HH:mm"
                                    cancelLabel="Відміна"
                                    error={formdataerrs.contractTime.dateFrom == "" ? false : true}
                                    helperText={formdataerrs.contractTime.dateFrom}
                                />
                            </MuiPickersUtilsProvider>
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label={
                                        props.data.sellingMethod.indexOf("regulationsPropertyLease") == -1 &&
                                            props.data.sellingMethod.indexOf("commercialPropertyLease") == -1
                                            ? "Дата закінчення дії договору"
                                            : "Період по"
                                    }
                                    fullWidth
                                    //required
                                    ampm={false}
                                    autoOk={true}
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={selectedDate3}
                                    onChange={handleDateChange3}
                                    format="yyyy/MM/dd HH:mm"
                                    cancelLabel="Відміна"
                                    error={formdataerrs.contractTime.dateTill == "" ? false : true}
                                    helperText={formdataerrs.contractTime.dateTill}
                                />
                            </MuiPickersUtilsProvider>
                        </div>
                    ) : (
                        ""
                    )}
                    {props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
                        props.data.sellingMethod.indexOf("largePrivatization") != -1 ? (
                        <div>
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label={"Строк виконання умов приватизації від"}
                                    fullWidth
                                    required
                                    ampm={false}
                                    autoOk={true}
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={selectedDate2}
                                    onChange={handleDateChange2}
                                    format="yyyy/MM/dd HH:mm"
                                    cancelLabel="Відміна"
                                    error={formdataerrs.contractTime.dateFrom == "" ? false : true}
                                    helperText={formdataerrs.contractTime.dateFrom}
                                />
                            </MuiPickersUtilsProvider>
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label={"Строк виконання умов приватизації до"}
                                    fullWidth
                                    required
                                    ampm={false}
                                    autoOk={true}
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={selectedDate3}
                                    onChange={handleDateChange3}
                                    format="yyyy/MM/dd HH:mm"
                                    cancelLabel="Відміна"
                                    error={formdataerrs.contractTime.dateTill == "" ? false : true}
                                    helperText={formdataerrs.contractTime.dateTill}
                                />
                            </MuiPickersUtilsProvider>
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label={"Строк дії договору від"}
                                    fullWidth
                                    //required
                                    ampm={false}
                                    autoOk={true}
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={selectedDate5}
                                    onChange={handleDateChange5}
                                    format="yyyy/MM/dd HH:mm"
                                    cancelLabel="Відміна"
                                    error={formdataerrs.contractTimeAdded.dateFrom == "" ? false : true}
                                    helperText={formdataerrs.contractTimeAdded.dateFrom}
                                />
                            </MuiPickersUtilsProvider>
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label={"Строк дії договору до"}
                                    fullWidth
                                    //required
                                    ampm={false}
                                    autoOk={true}
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={selectedDate6}
                                    onChange={handleDateChange6}
                                    format="yyyy/MM/dd HH:mm"
                                    cancelLabel="Відміна"
                                    error={formdataerrs.contractTimeAdded.dateTill == "" ? false : true}
                                    helperText={formdataerrs.contractTimeAdded.dateTill}
                                />
                            </MuiPickersUtilsProvider>
                        </div>
                    ) : (
                        ""
                    )}
                    {props.data.sellingMethod.indexOf("legitimatePropertyLease") == -1 &&
                        props.data.sellingMethod.indexOf("basicSell") == -1 &&
                        props.data.sellingMethod.indexOf("armaProperty") == -1 &&
                        props.data.sellingMethod.indexOf("alienation") == -1 &&
                        props.data.sellingMethod.indexOf("commercialSell") == -1 &&
                        props.data.sellingMethod.indexOf("subsoil") == -1 &&
                        props.data.sellingMethod.indexOf("bankRuptcy") == -1 &&
                        props.data.sellingMethod.indexOf("regulationsPropertyLease") == -1 &&
                        props.data.sellingMethod.indexOf("commercialPropertyLease") == -1 &&
                        props.data.sellingMethod.indexOf("smallPrivatization") == -1 &&
                        props.data.sellingMethod.indexOf("largePrivatization") == -1 &&
                        props.data.sellingMethod.indexOf("landRental") == -1 &&
                        props.data.sellingMethod.indexOf("landArrested") == -1 &&
                        props.data.sellingMethod.indexOf("nonperformingLoans") == -1 &&
                        props.data.sellingMethod.indexOf("sanctionedAssets") == -1 &&
                        props.data.sellingMethod.indexOf("landSell") == -1 ? (
                        <div>
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label="Дата передоплати"
                                    fullWidth
                                    ampm={false}
                                    autoOk={true}
                                    //inputVariant="outlined"
                                    //value={null}
                                    value={selectedDate4}
                                    onChange={handleDateChange4}
                                    format="yyyy/MM/dd HH:mm"
                                    cancelLabel="Відміна"
                                    error={formdataerrs.x_prepaymentDetails.date == "" ? false : true}
                                    helperText={formdataerrs.x_prepaymentDetails.date}
                                />
                            </MuiPickersUtilsProvider>
                            <TextField
                                label="Розмір передоплати"
                                className={classes.input}
                                fullWidth
                                id="x_prepaymentDetails.prepayment.amount"
                                name="x_prepaymentDetails.prepayment.amount"
                                value={formdata.x_prepaymentDetails.prepayment.amount}
                                onChange={handleChange}
                                error={formdataerrs.x_prepaymentDetails.prepayment.amount == "" ? false : true}
                                helperText={
                                    formdataerrs.x_prepaymentDetails.prepayment.amount &&
                                        formdataerrs.x_prepaymentDetails.prepayment.amount != 0
                                        ? formdataerrs.x_prepaymentDetails.prepayment.amount
                                        : ""
                                }
                            />
                        </div>
                    ) : (
                        ""
                    )}
                </DialogContent>
                <DialogActions>
                    <Btn onClick={handleSave} variant="outlined" color="primary">
                        Зберегти дані
                    </Btn>
                    {props.data.sellingMethod.indexOf("landRental") != -1 || props.data.sellingMethod.indexOf("landSell") != -1 ? (
                        props.data.contracts[props.cindex].status != "signed" ? (
                            <Btn onClick={handleSign} variant="contained" color="primary">
                                Підтвердити договір
                            </Btn>
                        ) : (
                            <Btn onClick={handleSign} variant="contained" color="primary">
                                Підтвердити оплату
                            </Btn>
                        )
                    ) : (
                        <Btn onClick={handleSign} variant="contained" color="primary">
                            Підтвердити договір
                        </Btn>
                    )}
                </DialogActions>
            </Dialog>
        </div>
    );
}
