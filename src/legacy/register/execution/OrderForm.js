import React from "react";
import InfoDocsHistory from "../../auction/InfoDocsHistory.js";

import { EntitiesFormater } from "../../auction/MainInfo.js";

import { withStyles } from "@material-ui/core/styles";
import produce from "immer";
import { set, has } from "lodash";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Dialog from "@material-ui/core/Dialog";
import MuiDialogTitle from "@material-ui/core/DialogTitle";
import MuiDialogContent from "@material-ui/core/DialogContent";
import MuiDialogActions from "@material-ui/core/DialogActions";
import Slide from "@material-ui/core/Slide";
import CloseIcon from "@material-ui/icons/Close";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import Uploader from "../../components/uploader/Uploader.js";
import Btn from "../../components/Btn.js";
import ItemFormDatePicker from "../../auction/form/ItemFormDatePicker.js";
import MenuItem from "@material-ui/core/MenuItem";

const styles = (theme) => ({
    root: {
        margin: 0,
        padding: theme.spacing(2),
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

export default function CancellationForm(props) {
    const classes = useStyles();
    const [dialogopen, setDialogopen] = React.useState(false);
    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);

    const [dataupdate, setDataupdate] = React.useState(0);

    const documentTypeList = {
        order: {
            uk_UA: "Наказ про приватизацію",
            en_US: "Privatization order",
        },
        addition: {
            uk_UA: "Додаток",
            en_US: "Addition",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const initialState = {
        number: props.data.order?.number || "",
        dateSigned: props.data.order?.dateSigned || "",
        comment: props.data.order?.comment || "",
        documents: props.userdata?.order?.documents || [],
    };

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);

    React.useEffect(() => {
        console.log("ORDER FORM DATA IS");
        console.log(formdata);
    }, [formdata]);

    React.useEffect(() => {
        if (docsorslistchange != 0) {
            var tmpdata = [];

            Object.keys(docsorslist).map((index) => {
                console.log(docsorslist[index]);
                if (docsorslist[index].length > 0) {
                    Object.keys(docsorslist[index]).map((i) => {
                        console.log(docsorslist[index][i]);
                        tmpdata.push(docsorslist[index][i]);
                    });
                }
            });

            const name = "documents";

            const updatePath = name.split(".");

            const [key] = updatePath;

            setFormdata({
                [key]: tmpdata,
            });
        }
    }, [docsorslistchange]);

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

            setFormdataerrs({
                [key]: "",
            });
        }

        // if we have to update nested nodes in the form object
        // use _path and _value to update them.
        if (updatePath.length === 2) {
            setFormdata({
                _path: updatePath,
                _value: value,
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

    function handleSave(e) {
        e.preventDefault();
        var method = "PATCH";
        var url = "/api/cdb3/registerexecution/orderupdate/" + props.id;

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
                                    if (one.msg == '{"message": {"date": "Must be between procedure.datePublished and current date"}}') {
                                        const name = "datePublished";
                                        const updatePath = name.split(".");
                                        const [key] = updatePath;
                                        setFormdataerrs({
                                            [key]: "Дату скасування необхідно вказати між датою публікації аукціону та поточною датою",
                                        });
                                    } else if (one.msg == '{"message": {"documents": {"documents": "Required field"}}}') {
                                        alert("Необхідно додати документи, що підтверджують причину скасування");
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
                            alert("Наказ опубліковано успішно");
                            setDialogopen(false);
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
                color="default"
                fullWidth
            >
                Створити/оновити наказ
            </Btn>
            <Dialog maxWidth="sm" fullWidth open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Створити/оновити наказ
                </DialogTitle>
                <DialogContent dividers>
                    <TextField
                        //id="outlined-multiline-flexible"
                        label="Номер наказу"
                        className={classes.input}
                        fullWidth
                        size="small"
                        name="number"
                        value={formdata.number}
                        onChange={handleChange}
                        //error={formdataerrs.reason.uk_UA == "" ? false : true}
                        //helperText={formdataerrs.reason.uk_UA}
                    />
                    <ItemFormDatePicker
                        name={"dateSigned"}
                        label="Дата наказу"
                        setFormdata={setFormdata}
                        required={false}
                        value={formdata.dateSigned}
                        //error={formdataerrs.datePublished == "" ? false : true}
                        //helperText={formdataerrs.datePublished}
                        setFormdataerrs={setFormdataerrs}
                    />
                    <br />
                    <br />
                    <TextField
                        //id="outlined-multiline-flexible"
                        label="Коментар"
                        className={classes.input}
                        multiline
                        rows={3}
                        fullWidth
                        size="small"
                        name="comment"
                        value={formdata.comment}
                        onChange={handleChange}
                        //error={formdataerrs.reason.uk_UA == "" ? false : true}
                        //helperText={formdataerrs.reason.uk_UA}
                        variant="outlined"
                    />
                    <br />
                    <br />
                    {Object.keys(documentTypeList).map((index) => {
                        return (
                            <Uploader
                                key={index}
                                title={documentTypeList[index].uk_UA}
                                hint=""
                                required={false}
                                token={props.config.PROUSERTOCKEN}
                                group="test"
                                url="/api/cdb3/procedures/documents"
                                documentType={index}
                                documentOf="order"
                                maxSize={30000000}
                                docsorslist={docsorslist}
                                setDocSorsList={setDocSorsList}
                                docsorslistchange={docsorslistchange}
                                setDocSorsListChange={setDocSorsListChange}
                                documents={formdata.documents}
                                //showAddBtn={true}
                                hiddenBtn={index == "digitalSignature"}
                            />
                        );
                    })}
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
