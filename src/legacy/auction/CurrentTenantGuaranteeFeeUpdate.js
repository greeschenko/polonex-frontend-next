import React from "react";
import { withStyles } from "@material-ui/core/styles";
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

import InputAdornment from "@material-ui/core/InputAdornment";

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

export default function CurrentTenantGuaranteeFeeUpdate(props) {
    const classes = useStyles();
    const [dialogopen, setDialogopen] = React.useState(false);
    const [init] = React.useState(1);

    const initialState = {
        currentTenantGuaranteeFee: {
            currency: "UAH",
            amount: 0,
        },
    };

    const [formdata, setFormdata] = React.useReducer(
        enhancedReducer,
        initialState
    );

    const [formdataerrs, setFormdataerrs] = React.useReducer(
        enhancedReducer,
        initialState
    );

    React.useEffect(() => {
        console.log("FORM DATA IS");
        console.log(formdata);
    }, [formdata]);

    React.useEffect(() => {
        const name = "currentTenantGuaranteeFee.amount";
        const updatePath = name.split(".");
        setFormdata({
            _path: updatePath,
            _value: Number(props.data.currentTenantGuaranteeFee.amount),
        });

        setFormdataerrs({
            _path: updatePath,
            _value: "",
        });
    }, [init]);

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
                [key]: Number(value),
            });
        }

        // if we have to update nested nodes in the form object
        // use _path and _value to update them.
        if (updatePath.length === 2) {
            setFormdata({
                _path: updatePath,
                _value: Number(value),
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, []);

    function handleDialogClose(e) {
        setDialogopen(false);
    }

    const isUserDisqualified = () => {
        var res = false;

        if (props.data.disqualifiedBids != undefined) {
            Object.keys(props.data.disqualifiedBids).map((index) => {
                if (props.data.disqualifiedBids[index] == props.config.PROUSERINFO.identifier.id) {
                    res = true;
                }
            });
        }

        return res;
    };

    function getKeyByValue(object, value) {
        return Object.keys(object).find(key => object[key] === value);
    }

    function handleSave(e) {
        e.preventDefault();

        if (formdata.currentTenantGuaranteeFee.amount == "") {
            const name = "currentTenantGuaranteeFee.amount";

            const updatePath = name.split(".");

            setFormdataerrs({
                _path: updatePath,
                _value: "Поле обов'язкове до заповнення'",
            });
            return false;
        }

        var method = "PATCH";
        var url = "/api/cdb3/procedures/patchctgfee/" + props.id;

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
                            setDialogopen(false);
                            clearFormData();
                            clearErrorData();
                            alert("Гарантійний внесок чинного орендаря оновлено успішно.");
                            props.DoUpdate();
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

    return (
        <div className={classes.root}>
            <Btn
                onClick={() => {
                    setDialogopen(true);
                }}
                variant="outlined"
                color={"primary"}
                fullWidth
            >
                Змінити гарантійний внесок чинного орендаря
            </Btn>
            <Dialog fullWidth={true} maxWidth={"md"} open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Зміна гарантійного внеску чинного орендаря
                </DialogTitle>
                <DialogContent dividers>
                    <MuiAlert style={{ marginBottom: "1em" }} className={classes.alert} severity="info" elevation={0} variant="outlined">
                        Увага! Зміна гарантійного внеску чинного орендаря призведе до інвалідації заявок на участь учасників з переважним правом.
                    </MuiAlert>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="currentTenantGuaranteeFee.amount"
                        name="currentTenantGuaranteeFee.amount"
                        required
                        value={formdata.currentTenantGuaranteeFee.amount}
                        onChange={handleChange}
                        label="Гарантійний внесок чинного орендаря"
                        type="number"
                        error={
                            formdataerrs.currentTenantGuaranteeFee.amount == "1" ||
                                formdataerrs.currentTenantGuaranteeFee.amount == ""
                                ? false
                                : true
                        }
                        helperText={
                            formdataerrs.currentTenantGuaranteeFee.amount == "1" ||
                                formdataerrs.currentTenantGuaranteeFee.amount == ""
                                ? ""
                                : formdataerrs.currentTenantGuaranteeFee.amount
                        }
                        InputProps={{
                            endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                        }}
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
                        onWheel={(e) => e.target.blur()}
                    />
                </DialogContent>
                <DialogActions>
                    <Btn onClick={handleSave} variant="contained" color="primary">
                        Надіслати
                    </Btn>
                </DialogActions>
            </Dialog>
        </div>
    );
}
