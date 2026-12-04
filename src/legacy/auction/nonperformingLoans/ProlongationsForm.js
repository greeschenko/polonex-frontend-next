import React from "react";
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
import MenuItem from "@material-ui/core/MenuItem";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";

import ItemFormDatePicker from "../form/ItemFormDatePicker.js";
import Uploader from "../../components/uploader/Uploader.js";
import Btn from "../../components/Btn.js";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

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

const legitimatePropertyLeaseCancellationReasonList = {
    1: {
        en_US: "Cancellation of the decision to include the object in the First type list",
        uk_UA: "Скасування рішення про включення об’єкта до Переліку першого типу",
    },
    2: {
        en_US: "Deciding to exclude an object from the First type list",
        uk_UA: "Прийняття рішення про виключення об’єкта з Переліку першого типу",
    },
    3: {
        en_US: "Change of the decision on inclusion of object in the First type list",
        uk_UA: "Зміна рішення про включення об’єкта до Переліку першого типу",
    },
    4: {
        en_US: "Violation of the auction preparation procedure",
        uk_UA: "Порушення порядку підготовки аукціону",
    },
    5: {
        en_US: "Occurrence of a technical failure confirmed by the administrator of the electronic trading system",
        uk_UA: "Виникнення технічного збою, підтвердженого адміністратором електронної торгової системи",
    },
    6: {
        en_US: "Court decision or other grounds,",
        uk_UA: "Рішення суду або інші підстави",
    },
};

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

const documentTypeList = {
    prolongationProtocol: {
        uk_UA: "Документ, що дозволяє пролонгацію",
        en_US: "Document allowing prolongation",
    },
    prolongationConsent: {
        uk_UA: "Згода на продовження терміну підписання",
        en_US: "Consent to prolongation of the contract signing period",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
    },
};

export default function CancellationForm(props) {
    const classes = useStyles();
    const [showbtn, setShowbtn] = React.useState(true);
    const [dialogopen, setDialogopen] = React.useState(false);
    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);

    const [prolongationDate, setProlongationDate] = React.useState(null);
    const [prolongationTerm, setProlongationTerm] = React.useState(null);

    const initialState = {
        awardId: props.aid,
        reason: "",
        prolongationDate: null,
        //prolongationTerm: null,
        documents: [],
    };

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);

    const [formdataerrs, setFormdataerrs] = React.useReducer(enhancedReducer, initialState);

    React.useEffect(() => {
        console.log("PAYMENTCONFIRM FORM DATA IS");
        console.log(formdata);
    }, [formdata]);

    const handleProlongationDateChange = (date) => {
        setProlongationDate(date);
    };

    const handleProlongationTermChange = (date) => {
        setProlongationTerm(date);
    };

    React.useEffect(() => {
        const name = "prolongationDate";

        const updatePath = name.split(".");

        if (prolongationDate != null && prolongationDate != "") {
            var date = prolongationDate.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [prolongationDate]);

    React.useEffect(() => {
        const name = "prolongationTerm";

        const updatePath = name.split(".");

        if (prolongationTerm != null && prolongationTerm != "") {
            var date = prolongationTerm.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [prolongationTerm]);

    React.useEffect(() => {
        console.log("PAYMENTCONFIRM ERROR FORM DATA IS");
        console.log(formdataerrs);
    }, [formdataerrs]);

    React.useEffect(() => {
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
    }, [docsorslistchange]);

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
        var method = "POST";
        var url = "/api/cdb3/procedures/" + props.id + "/prolongations";

        var haserr = false;

        var requiredList = ["reason", "prolongationDate", "prolongationTerm"];

        for (var prop in requiredList) {
            var e = requiredList[prop];
            var v = e.split(".").reduce((o, i) => o[i], formdata);
            if (v == undefined || v == "") {
                var updatePath1 = e.split(".");

                if (updatePath1.length === 1) {
                    const [key] = updatePath1;

                    setFormdataerrs({
                        [key]: "Поле обовʼязкове для заповнення",
                    });
                }

                if (updatePath1.length >= 2) {
                    setFormdataerrs({
                        _path: updatePath1,
                        _value: "Поле обовʼязкове для заповнення",
                    });
                }
                haserr = true;
            }
        }

        if (haserr) {
            return false;
        }

        //const name = "lotPaymentConfirmation";
        //const updatePath = name.split(".");
        //setFormdata({
        //_path: updatePath,
        //_value: true,
        //});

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
                                    if (one.msg.indexOf("Cannot be <= procedure.qualificationPeriod.endDate") != -1) {
                                        const name = "prolongationTerm";
                                        const updatePath = name.split(".");
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: "Строк пролонгації не може бути меньшим чи ріним дати закінчення періода кваліфікації",
                                        });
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
                            alert("Пролонгацію активовано успішно");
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
                if (obj[prop] != undefined && obj[prop].constructor === Object) {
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
            {showbtn ? (
                <Btn
                    onClick={() => {
                        setDialogopen(true);
                    }}
                    variant="outlined"
                    color="primary"
                    fullWidth
                >
                    Пролонгація строку роботи з договором
                </Btn>
            ) : (
                ""
            )}
            <Dialog maxWidth="md" fullWidth open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Пролонгацію строку роботи з договором
                </DialogTitle>
                <DialogContent dividers>
                    {/*<Typography variant="h6">
                        Увага! При натисканні кнопки 'Ні'. Обраний вами варіант підтверджує, що оплата за лот не здійснена учасником{" "}
                        {props.username}, необхідно його дискваліфікувати.
                    </Typography>*/}
                    <TextField
                        margin="normal"
                        fullWidth
                        required
                        id="reason"
                        name="reason"
                        value={formdata.reason}
                        onChange={handleChange}
                        label="Причина рішення згідно якого проводиться пролонгація"
                        variant="outlined"
                        multiline
                        rows={2}
                        rowsMax={6}
                        error={formdataerrs.reason == "" ? false : true}
                        helperText={formdataerrs.reason}
                    />
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Дата набуття чинності рішення"
                            fullWidth
                            required
                            ampm={false}
                            autoOk={true}
                            //inputVariant="outlined"
                            //value={null}
                            value={prolongationDate}
                            onChange={handleProlongationDateChange}
                            format="yyyy/MM/dd HH:mm"
                            cancelLabel="Відміна"
                            error={formdataerrs.prolongationDate && formdataerrs.prolongationDate != "" ? true : false}
                            helperText={formdataerrs.prolongationDate}
                        />
                    </MuiPickersUtilsProvider>
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Строк пролонгації"
                            fullWidth
                            required
                            ampm={false}
                            autoOk={true}
                            //inputVariant="outlined"
                            //value={null}
                            value={prolongationTerm}
                            onChange={handleProlongationTermChange}
                            format="yyyy/MM/dd HH:mm"
                            cancelLabel="Відміна"
                            error={formdataerrs.prolongationTerm && formdataerrs.prolongationTerm != "" ? true : false}
                            helperText={formdataerrs.prolongationTerm}
                        />
                    </MuiPickersUtilsProvider>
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
                             documentOf="prolongation"
                             maxSize={30000000}
                             docsorslist={docsorslist}
                             setDocSorsList={setDocSorsList}
                             docsorslistchange={docsorslistchange}
                             setDocSorsListChange={setDocSorsListChange}
                             documents={formdata.documents}
                         />
                     );
                    })}
                </DialogContent>
                <DialogActions>
                    <Btn onClick={handleDialogClose} variant="outlined" color="secondary">
                        Відміна
                    </Btn>
                    <Btn onClick={handleSave} variant="contained" color="primary">
                        Надіслати
                    </Btn>
                </DialogActions>
            </Dialog>
        </div>
    );
}
