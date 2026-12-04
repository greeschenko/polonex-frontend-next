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

import Grid from "@material-ui/core/Grid";

import MenuItem from "@material-ui/core/MenuItem";

import ContractOrganization from "./ContractOrganization.js";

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

const contractMethodList = {
    extension: {
        en_US: "Contract extension",
        uk_UA: "Продовження договору",
    },
    listTypeSecond: {
        en_US: "Leasing from the second type list",
        uk_UA: "Передача в оренду з переліку другого типу",
    },
    auction: {
        en_US: "Leasing through auction",
        uk_UA: "Передача в оренду через аукціон",
    },
    signedBeforeETS: {
        en_US: "Publication of lease agreements concluded before the entry into force of the lists in the ETS",
        uk_UA: "Публікація договорів оренди укладених до введення в дію переліків в ЕТС",
    },
};

const documentTypeList = {
    contractNotice: {
        uk_UA: "Повідомлення про договір",
        en_US: "",
    },
    contractSigned: {
        uk_UA: "Підписаний договір",
        en_US: "",
    },
    contractAnnexe: {
        uk_UA: "Додатки до договору",
        en_US: "",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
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

export default function FormAddBid(props) {
    const classes = useStyles();
    const [dialogopen, setDialogopen] = React.useState(false);

    const [selectedDate1, setSelectedDate1] = React.useState(null);
    const [selectedDate2, setSelectedDate2] = React.useState(null);
    const [selectedDate3, setSelectedDate3] = React.useState(null);
    const [selectedDate4, setSelectedDate4] = React.useState(null);

    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);

    const initialState = {
        //status: "active",
        contractNumber: "",
        contractMethod: "",
        buyers: [
            {
                name: {
                    uk_UA: "",
                    en_US: "",
                },
                identifier: {
                    scheme: "",
                    legalName: {
                        uk_UA: "",
                        en_US: "",
                    },
                    id: "",
                },
                address: {
                    addressID: {
                        scheme: "koatuu",
                        id: "",
                    },
                    streetAddress: {
                        uk_UA: "",
                        en_US: "",
                    },
                    locality: {
                        uk_UA: "",
                        en_US: "",
                    },
                    region: {
                        uk_UA: "",
                        en_US: "",
                    },
                    postalCode: "",
                    countryName: {
                        uk_UA: "",
                        en_US: "",
                    },
                },
                contactPoint: {
                    name: {
                        uk_UA: "",
                        en_US: "",
                    },
                    email: "",
                    telephone: "",
                },
                representativeInfo: "",
            },
        ],
        title: {
            uk_UA: "",
        },
        description: {
            uk_UA: "",
        },
        value: {
            currency: "UAH",
            amount: "",
        },
        dateSigned: "",
        contractTime: {
            dateFrom: "",
            dateTill: "",
        },
        documents: [],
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

        if (selectedDate3 != null && selectedDate3 != "") {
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

    function handleSaveDraft(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/registerobject/" + props.id + "/contracts/drafts";

        if (props.draftid != 0) {
            var method = "PATCH";
            var url = "/api/cdb3/registerobject/" + props.id + "/contracts/drafts/" + props.draftid;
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
                        props.setOpenLoader(false);
                        if (res.errors != null) {
                            console.log(res.errors);
                        } else {
                            console.log(res);
                            alert("Чернетку успішно збережено");
                            props.DoUpdate();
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

    function handleSave(e) {
        e.preventDefault();

        var method = "POST";
        var url = "/api/cdb3/registerobject/" + props.id + "/contracts";

        if (props.contractid != 0) {
            var method = "PATCH";
            var url = "/api/cdb3/registerobject/" + props.id + "/contracts/" + props.contractid;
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
                color="secondary"
                fullWidth
            >
                Опублікувати договір
            </Btn>
            <Dialog fullWidth={true} maxWidth={"lg"} open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Опублікувати договір
                </DialogTitle>
                <DialogContent dividers>
                    <Grid container direction="row" spacing={4}>
                        <Grid item xs={6}>
                            <TextField
                                label="Номер договору"
                                className={classes.input}
                                fullWidth
                                id="contractNumber"
                                name="contractNumber"
                                value={formdata.contractNumber}
                                onChange={handleChange}
                                error={formdataerrs.contractNumber == "" ? false : true}
                                helperText={formdataerrs.contractNumber}
                            />
                            <TextField
                                label="Метод укладання договору"
                                className={classes.input}
                                fullWidth
                                id="contractMethod"
                                name="contractMethod"
                                value={formdata.contractMethod}
                                onChange={handleChange}
                                error={formdataerrs.contractMethod == "" ? false : true}
                                helperText={formdataerrs.contractMethod}
                                select
                            >
                                {Object.keys(contractMethodList).map((index) => {
                                    return (
                                        <MenuItem key={index} value={index}>
                                            {contractMethodList[index].uk_UA}
                                        </MenuItem>
                                    );
                                })}
                            </TextField>
                            <TextField
                                label="Назва договору"
                                className={classes.input}
                                fullWidth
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
                                label="Опис договору"
                                variant="outlined"
                                multiline
                                rows={2}
                                rowsMax={6}
                                error={formdataerrs.description.uk_UA == "" ? false : true}
                                helperText={formdataerrs.description.uk_UA}
                            />
                            <TextField
                                label="Заключна вартість договору"
                                className={classes.input}
                                fullWidth
                                id="value.amount"
                                name="value.amount"
                                value={formdata.value.amount}
                                onChange={handleChange}
                                error={formdataerrs.value.amount == "" ? false : true}
                                helperText={formdataerrs.value.amount}
                            />
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label="Дата підписання договору"
                                    fullWidth
                                    required
                                    ampm={false}
                                    autoOk={true}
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
                            <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                <DateTimePicker
                                    margin="normal"
                                    label="Дата початку дії договору"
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
                                    label="Дата закінчення дії договору"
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
                            <br />
                            <br />
                            <Typography variant="h6">Документи договору</Typography>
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
                                        url={"/api/cdb3/procedures/documents"}
                                        documentType={index}
                                        documentOf="bid"
                                        maxSize={30000000}
                                        docsorslist={docsorslist}
                                        setDocSorsList={setDocSorsList}
                                        docsorslistchange={docsorslistchange}
                                        setDocSorsListChange={setDocSorsListChange}
                                        documents={props.userdata ? props.userdata.documents : {}}
                                        hidden={index == "digitalSignature" && !props.userdata ? true : false}
                                        hiddenBtn={index == "digitalSignature"}
                                    />
                                );
                            })}
                        </Grid>
                        <Grid item xs={6}>
                            <ContractOrganization
                                formdata={formdata}
                                formdataerrs={formdataerrs}
                                handleChange={handleChange}
                                setFormdata={setFormdata}
                                setFormdataerrs={setFormdataerrs}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Btn onClick={handleSaveDraft} variant="outlined" color="default">
                        Зберегти як чернетку
                    </Btn>
                    <Btn onClick={handleSave} variant="contained" color="primary">
                        Надіслати
                    </Btn>
                </DialogActions>
            </Dialog>
        </div>
    );
}
