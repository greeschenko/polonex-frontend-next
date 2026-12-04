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
import Grid from "@material-ui/core/Grid";
import BtnSquare from "../components/BtnSquare.js";

const OrangeCheckbox = withStyles({
    root: {
        color: orange[400],
        "&$checked": {
            color: orange[600],
        },
    },
    checked: {},
})((props) => <Checkbox color="default" {...props} />);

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
    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);
    const [datachange, setDataChange] = React.useState(0);
    const [checked, setChecked] = React.useState(false);

    const documentTypeList = {
        x_nonSanctionedStatement: {
            uk_UA: "Заява про непоширення обмежувальних заходів (санкції)",
            en_US: "Nonsanctioned statement",
        },
        commercialProposal: {
            uk_UA: "Заява на участь",
            en_US: "Bid",
        },
        qualificationDocuments: {
            uk_UA: "Документи що підтверджують кваліфікацію",
            en_US: "Qualification documents",
        },
        x_tenderersRegisterExtract: {
            uk_UA: "Витяг з ЄДРПОУ",
            en_US: "Register extract",
        },
        eligibilityDocuments: {
            uk_UA: "Документи що підтверджують відповідність",
            en_US: "Eligibility documents",
        },
        x_passport: {
            uk_UA: "Копія паспорта",
            en_US: "Passport",
        },
        x_IPN: {
            uk_UA: "Копія ІПН",
            en_US: "IPN",
        },
        x_nonResidentRegistrations: {
            uk_UA: "Документ про реєстрацію у державі її місцезнаходження (нерезидент)",
            en_US: "Registration document",
        },
        auctionProtocol: {
            uk_UA: "Протокол аукціону",
            en_US: "Auction protocol",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const initialState = {
        bidders: [props.config.PROUSERINFO],
        //status: "draft",
        values: [
            //{
            //amount: 0,
            //currency: "UAH",
            //},
            //{
            //amount: 0,
            //currency: "UAH",
            //},
        ],
        documents: [],
    };

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);

    const [formdataerrs, setFormdataerrs] = React.useReducer(enhancedReducer, initialState);

    //React.useEffect(() => {}, [datachange]);

    const bidpullDelete = (auctionid) => {
        var url = "";
        url = "/api/cdb3/procedures/bidpull/delete";

        var method = "POST";

        fetch(url, {
            method: method,
            body: JSON.stringify({
                auctionid: auctionid,
            }),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    console.log(one);
                                }
                            }
                        } else {
                            console.log(res);
                            props.setBidpulldataChange(props.bidpulldatachange + 1);
                            props.setDataChange(props.datachange + 1);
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
    };

    React.useEffect(() => {
        if (props.open && props.data != null && props.data.length > 0) {
            var tmpvalues = [];
            Object.keys(props.data).map((index) => {
                tmpvalues.push({
                    auctionid: props.data[index].id,
                    amount: "",
                    currency: "UAH",
                });
            });

            console.log(tmpvalues);

            const name = "values";

            const updatePath = name.split(".");

            const [key] = updatePath;

            setFormdata({
                [key]: tmpvalues,
            });

            setFormdataerrs({
                [key]: tmpvalues,
            });
        }
    }, [props.open]);

    React.useEffect(() => {
        console.log("FORM DATA IS");
        console.log(formdata);
    }, [formdata]);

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
        }

        // if we have to update nested nodes in the form object
        // use _path and _value to update them.
        if (updatePath.length >= 2) {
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

    function handleSave(e) {
        e.preventDefault();

        var haserr = false;

        if (props.data == null || props.data.length == 0) {
            alert("Не знайдено аукціонів доступних для подачі заявки");
            return false;
        }

        Object.keys(props.data).map((index) => {
            if (formdata.values[index].amount < props.data[index].price_primary) {
                const name = "values." + index + ".amount";

                const updatePath = name.split(".");

                setFormdataerrs({
                    _path: updatePath,
                    _value: "Пропозиція не може бути меньшою стартової вартості",
                });

                haserr = true;
            }

            if (formdata.values[index].amount == "") {
                const name = "values." + index + ".amount";

                const updatePath = name.split(".");

                setFormdataerrs({
                    _path: updatePath,
                    _value: "Поле обов'язкове до заповнення'",
                });

                haserr = true;
            }
        });

        if (haserr) {
            return false;
        }

        var fileexist = false;
        Object.keys(formdata.documents).map((index) => {
            if (formdata.documents[index].documentType == "x_nonSanctionedStatement") {
                fileexist = true;
            }
        });

        if (!fileexist) {
            alert("Заява про непоширення обмежувальних заходів обов'язкова для завантаження");

            return false;
        }

        if (!checked) {
            alert("Вам необхідно підтвердити згоду з умовами організатора");
            return false;
        }

        var method = "POST";
        var url = "/api/cdb3/procedures/bidmulti";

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
                            props.setBidmultipleformopen(false);
                            clearFormData();
                            clearErrorData();
                            props.setDataChange(props.datachange + 1);
                            props.setBidpulldataChange(props.bidpulldatachange + 1);

                            alert("Ваші пропозиції додано успішно.");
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
            <Dialog
                fullWidth={true}
                maxWidth={"lg"}
                open={props.open}
                onClose={() => {
                    props.setBidmultipleformopen(!props.open);
                }}
                TransitionComponent={Transition}
            >
                <DialogTitle
                    id="customized-dialog-title"
                    onClose={() => {
                        props.setBidmultipleformopen(!props.open);
                    }}
                >
                    Подати групову заявку на участь в аукціонах
                </DialogTitle>
                <DialogContent dividers>
                    {props.data != null && props.data.length > 0 ? (
                        Object.keys(props.data).map((index) => {
                            return (
                                <Grid container spacing={3}>
                                    <Grid item md={5}>
                                        {props.data[index].title}
                                    </Grid>
                                    <Grid item md={3}>
                                        {props.data[index].price_primary} Грн.
                                    </Grid>
                                    <Grid item md={3}>
                                        <TextField
                                            label="Ваша пропозиція"
                                            className={classes.input}
                                            multiline
                                            fullWidth
                                            type="number"
                                            size="small"
                                            name={"values." + index + ".amount"}
                                            value={formdata.values[index] ? formdata.values[index].amount : ""}
                                            onChange={handleChange}
                                            error={formdataerrs.values[index] ? formdataerrs.values[index].amount : ""}
                                            helperText={formdataerrs.values[index] ? formdataerrs.values[index].amount : ""}
                                            variant="outlined"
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
                                        {props.open && props.data && props.data[index].type.indexOf("timber-multiAwards") != -1 ? (
                                            <TextField
                                                //id="outlined-multiline-flexible"
                                                label="Розмір партії деревини"
                                                className={classes.input}
                                                multiline
                                                fullWidth
                                                type="number"
                                                size="small"
                                                name={"values." + index + ".quantity"}
                                                value={formdata.values[index] ? formdata.values[index].quantity : ""}
                                                onChange={handleChange}
                                                error={formdataerrs.values[index] ? formdataerrs.values[index].quantity : ""}
                                                helperText={formdataerrs.values[index] ? formdataerrs.values[index].quantity : ""}
                                                variant="outlined"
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
                                        ) : (
                                            ""
                                        )}
                                    </Grid>
                                    <Grid item md={1}>
                                        <BtnSquare
                                            size="small"
                                            type="submit"
                                            variant={"outlined"}
                                            color="secondary"
                                            className={classes.btn}
                                            onClick={bidpullDelete.bind(this, props.data[index].id)}
                                        >
                                            <CloseIcon />
                                        </BtnSquare>
                                    </Grid>
                                </Grid>
                            );
                        })
                    ) : (
                        <div>{"Недостатньо обраних аукціонів"}</div>
                    )}
                    <FormControlLabel
                        control={
                            <OrangeCheckbox
                                value="1"
                                name="rememberme"
                                checked={checked}
                                onChange={() => {
                                    setChecked(!checked);
                                }}
                            />
                        }
                        label="Підтверджую згоду з умовами організатора."
                    />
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
