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

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import Grid from "@material-ui/core/Grid";
import ClearIcon from "@material-ui/icons/Clear";
import InputAdornment from "@material-ui/core/InputAdornment";

import ContractOrganization from "../../ContractOrganization.js";
import Btn from "../../../components/Btn.js";
import Uploader from "../../../components/uploader/Uploader.js";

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
    additionalAgreement: {
        uk_UA: "Додаткова угода",
        en_US: "Additional agreement",
    },
    contractSigned: {
        uk_UA: "Підписаний договір",
        en_US: "Signed contract",
    },
    contractNotice: {
        uk_UA: "Повідомлення про договір",
        en_US: "Contract notice",
    },
    contractAnnexe: {
        uk_UA: "Додатки до договору",
        en_US: "Contract annexe",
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

export default function ContractForm(props) {
    const classes = useStyles();
    const [init, setInit] = React.useState(false);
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
        contractTotalValue: {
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
        if (props.cindex != undefined) {
            Object.keys(initialState).map((index) => {
                setFormdata({
                    _path: index.split("."),
                    _value: props.data.contracts[props.cindex][index],
                });
            });

            const name = "documents";

            const updatePath = name.split(".");

            setFormdata({
                _path: updatePath,
                _value: props.userdata.contracts[props.cindex].documents,
            });
        } else {
            Object.keys(initialState).map((index) => {
                if (index != "documents") {
                    setFormdata({
                        _path: index.split("."),
                        _value: props.data.contracts[props.data.contracts.length - 1][index],
                    });
                }
            });

            /*const name = "documents";

            const updatePath = name.split(".");

            setFormdata({
                _path: updatePath,
                _value: [],
            });*/
        }
    }, [init]);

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

        if (updatePath[0] == "value" || updatePath[1] == "value" || updatePath[2] == "value" || updatePath[3] == "value") {
            value = Number(value);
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
            function(response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function(res) {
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
            function(error) {
                alert(error.message); //=> String
            }
        );
    }

    function handleSave(e) {
        e.preventDefault();

        var haserr = false;

        var requiredList = [
            "contractNumber",
            "value.amount",
            "title.uk_UA",
            "description.uk_UA",
            "dateSigned",
            "contractTime.dateFrom",
            "contractTime.dateTill",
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

        /*if (props.formdata.tenderAttempts > 1 && props.formdata.previousAuctionId == "") {
            const name = "previousAuctionId";
            const updatePath = name.split(".");
            const [key] = updatePath;

            props.setFormdataerrs({
                [key]: "Поле обовʼязкове при повторній публікації аукціону",
            });
            haserr = true;
        }

        if (props.formdata.tenderAttempts > 1) {
            var re = /^(BS[ED][0-9]{3}-UA-[0-9]{8}-[0-9]{5}|[a-zA-Z]{2}-[a-zA-Z]{2}-[0-9]{4}-[0-9]{2}-[0-9]{2}-[0-9]{6}-[0-9])$/;

            if (!re.test(props.formdata.previousAuctionId)) {
                const name = "previousAuctionId";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "Значення має відповідати формату BSD000-UA-YYYYMMDD-00000/UA-PS-YYYY-MM-DD-000000-0.",
                });
                haserr = true;
            }
        }*/

        if (haserr) {
            return false;
        }

        var fileexistmsg = "";
        var fileexist = false;

        Object.keys(formdata.documents).map((index) => {
            if (formdata.documents[index].documentType == "additionalAgreement") {
                fileexist = true;
            }
        });

        if (!fileexist) {
            fileexistmsg += " Документи з типом 'Додаткова угода' обовʼязкові до завантаження.";
        }

        /*var fileexist = false;

        Object.keys(formdata.documents).map((index) => {
            if (formdata.documents[index].documentType == "contractSigned") {
                fileexist = true;
            }
        });

        if (!fileexist) {
            fileexistmsg += " Документи з типом 'Підписаний договір' обовʼязкові до завантаження.";
        }*/

        if (fileexistmsg != "") {
            alert(fileexistmsg);

            return false;
        }

        var method = "POST";
        var url = "/api/cdb3/registerexecutionlarge/" + props.id + "/contracts";

        if (props.cindex != undefined) {
            var method = "PATCH";
            var url = "/api/cdb3/registerexecutionlarge/" + props.id + "/contracts/" + props.data.contracts[props.cindex].id;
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
                            props.DoUpdate();
                            if (props.cindex != undefined) {
                                alert("Договір оновлено успішно.");
                            } else {
                                alert("Договір додано успішно.");
                            }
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
                color="primary"
                fullWidth
            >
                {props.title}
            </Btn>
            <Dialog fullWidth={true} maxWidth={"lg"} open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    {props.title}
                </DialogTitle>
                <DialogContent dividers>
                    <Grid container direction="row" spacing={4}>
                        <Grid item xs={6}>
                            <TextField
                                label="Номер договору"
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
                                label="Назва договору"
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
                                label="Опис договору"
                                variant="outlined"
                                multiline
                                rows={2}
                                rowsMax={6}
                                error={formdataerrs.description.uk_UA == "" ? false : true}
                                helperText={formdataerrs.description.uk_UA}
                            />
                            <TextField
                                label="Вартість договору"
                                className={classes.input}
                                fullWidth
                                required
                                id="value.amount"
                                name="value.amount"
                                value={formdata.value.amount}
                                onChange={handleChange}
                                error={formdataerrs.value.amount == "" ? false : true}
                                helperText={formdataerrs.value.amount}
                            />
                            <TextField
                                margin="normal"
                                fullWidth
                                id="contractTotalValue.amount"
                                name={"contractTotalValue.amount"}
                                required
                                value={formdata.contractTotalValue.amount}
                                onChange={handleChange}
                                label="Заключна вартість договору"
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
                                InputProps={{
                                    endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                }}
                                error={
                                    formdataerrs.contractTotalValue.amount == "" ||
                                        formdataerrs.contractTotalValue.amount == 0
                                        ? false
                                        : true
                                }
                                helperText={formdataerrs.contractTotalValue.amount}
                                onWheel={(e) => e.target.blur()}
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
                                    value={formdata.dateSigned && formdata.dateSigned != "" ? formdata.dateSigned : null}
                                    onChange={(date) => {
                                        const name = "dateSigned";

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
                                    InputProps={{
                                        endAdornment: (
                                            <IconButton
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    const name = "dateSigned";

                                                    const updatePath = name.split(".");

                                                    setFormdata({
                                                        _path: updatePath,
                                                        _value: "",
                                                    });

                                                    setFormdataerrs({
                                                        _path: updatePath,
                                                        _value: "",
                                                    });
                                                }}
                                            >
                                                <ClearIcon />
                                            </IconButton>
                                        ),
                                    }}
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
                                    value={
                                        formdata.contractTime && formdata.contractTime.dateFrom && formdata.contractTime.dateFrom != ""
                                            ? formdata.contractTime.dateFrom
                                            : null
                                    }
                                    onChange={(date) => {
                                        const name = "contractTime.dateFrom";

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
                                    InputProps={{
                                        endAdornment: (
                                            <IconButton
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    const name = "contractTime.dateFrom";

                                                    const updatePath = name.split(".");

                                                    setFormdata({
                                                        _path: updatePath,
                                                        _value: "",
                                                    });

                                                    setFormdataerrs({
                                                        _path: updatePath,
                                                        _value: "",
                                                    });
                                                }}
                                            >
                                                <ClearIcon />
                                            </IconButton>
                                        ),
                                    }}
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
                                    value={
                                        formdata.contractTime && formdata.contractTime.dateTill && formdata.contractTime.dateTill != ""
                                            ? formdata.contractTime.dateTill
                                            : null
                                    }
                                    onChange={(date) => {
                                        const name = "contractTime.dateTill";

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
                                    InputProps={{
                                        endAdornment: (
                                            <IconButton
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    const name = "contractTime.dateTill";

                                                    const updatePath = name.split(".");

                                                    setFormdata({
                                                        _path: updatePath,
                                                        _value: "",
                                                    });

                                                    setFormdataerrs({
                                                        _path: updatePath,
                                                        _value: "",
                                                    });
                                                }}
                                            >
                                                <ClearIcon />
                                            </IconButton>
                                        ),
                                    }}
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
                                        documentOf="contract"
                                        maxSize={30000000}
                                        docsorslist={docsorslist}
                                        setDocSorsList={setDocSorsList}
                                        docsorslistchange={docsorslistchange}
                                        setDocSorsListChange={setDocSorsListChange}
                                        //documents={
                                        //props.userdata && props.userdata.contracts[1] ? props.userdata.contracts[1].documents : {}
                                        //}
                                        documents={formdata.documents}
                                        hidden={index == "digitalSignature" && !props.userdata ? true : false}
                                        hiddenBtn={index == "digitalSignature"}
                                    />
                                );
                            })}
                        </Grid>
                        <Grid item xs={6}>
                            <ContractOrganization
                                title="Покупець"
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
                    <Btn onClick={handleSave} variant="contained" color="primary">
                        Надіслати
                    </Btn>
                </DialogActions>
            </Dialog>
        </div>
    );
}
