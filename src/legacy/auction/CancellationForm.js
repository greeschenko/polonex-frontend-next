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
import Uploader from "../components/uploader/Uploader.js";
import ItemFormDatePicker from "./form/ItemFormDatePicker.js";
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

const CancellationReasonListSubsoil = {
    "1": {
        "en_US": "Existence of a court decision that has entered into force",
        "uk_UA": "Наявність рішення суду, яке набрало законної сили"
    },
    /*
     *"2": {
     *    "en_US": "Recognition of illegal actions in the manner prescribed by law and/or cancellation of decisions regarding proposals to determine the list of subsoil areas, permits for the use of which are put up for auction.",
     *    "uk_UA": "Визнання в установленому законодавством порядку протиправними дій та/або скасування рішень стосовно пропозицій щодо визначення переліку ділянок надр, дозволи на користування якими виставляються на аукціон."
     *},
     */
    "3": {
        "en_US": "Recognizing as unlawful in accordance with the procedure established by law and/or canceling the decisions of the Ministry of Ecology regarding approvals to determine the list of subsoil areas, the permits for the use of which are put up for auction for granting a special permit for geological exploration, including pilot industrial development, of minerals with subsequent extraction of minerals (industrial development of deposits)",
        "uk_UA": "Визнання в установленому законодавством порядку протиправними дій та/або скасування рішень Міндовкілля стосовно погоджень щодо визначення переліку ділянок надр, дозволи на користування якими виставляються на аукціон для надання спеціального дозволу на геологічне вивчення, у тому числі дослідно-промислову розробку, корисних копалин з подальшим видобуванням корисних копалин (промислову розробку родовищ)"
    },
    "4": {
        "en_US": "Changes in the type of subsoil use determined by legislative acts",
        "uk_UA": "Зміна виду користування надрами, визначеного законодавчими актами"
    }
}

const CancellationReasonListSP = {
    "1": {
        "en_US": "Inclusion of the privatization object in the list of state property rights that are not subject to privatization",
        "uk_UA": "Включення об’єкта приватизації до переліку об’єктів права державної власності, що не підлягають приватизації"
    },
    "2": {
        "en_US": "The decision of the local council to cancel the previous decision on the privatization of the relevant communal property",
        "uk_UA": "Ухвалення місцевою радою рішення про скасування попереднього рішення про приватизацію відповідного об’єкта комунальної власності"
    },
    "3": {
        "en_US": "The order of preparation for the auction was violated",
        "uk_UA": "Порушено порядок підготовки до аукціону"
    },
    "4": {
        "en_US": "Occurrence of a technical failure confirmed by the administrator of the electronic trading system",
        "uk_UA": "Виникнення технічного збою, підтвердженого адміністратором електронної торгової системи"
    },
    /*
     *"5": {
     *    "en_US": "Court decision or other grounds",
     *    "uk_UA": "Рішення суду або інші підстави"
     *},
     */
    "6": {
        "en_US": "Court decision",
        "uk_UA": "Рішення суду"
    },
    "7": {
        "en_US": "Other grounds",
        "uk_UA": "Інша підстава за рішенням органу приватизації"
    }
}

const CancellationReasonListLAW = {
    "1": {
        "en_US": "Refused to sign the protocol",
        "uk_UA": "Відмовився від підписання протоколу"
    },
    "2": {
        "en_US": "Refused to sign the act/contract",
        "uk_UA": "Відмовився від укладання акту/договору"
    },
    "3": {
        "en_US": "Failed to pay the proper amount for the purchased lot and/or the amount of the security payment",
        "uk_UA": "Не сплатив належну суму за придбаний лот та/або суму забезпечувального платежу"
    },
    "4": {
        "en_US": "Organizer did not sign the protocol",
        "uk_UA": "Організатор не підписав протокол"
    },
    "5": {
        "en_US": "Organizer did not sign the act/contract",
        "uk_UA": "Організатор не підписав акт/договір"
    }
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

export default function CancellationForm(props) {
    const classes = useStyles();
    const [dialogopen, setDialogopen] = React.useState(false);
    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);

    const [dataupdate, setDataupdate] = React.useState(0);

    const documentTypeList = {
        cancellationDetails: "Причини скасування",
        digitalSignature: "Цифровий підпис",
    };

    const documentTypeListLP = {
        cancellationDetails: "Рішення органу приватизації про відміну електронного аукціон",
        digitalSignature: "Цифровий підпис",
    };

    const initialState = {
        reason: {
            uk_UA: "",
        },
        datePublished: "",
        documents: [],
    };

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);

    React.useEffect(() => {
        console.log("CANCELLATION FORM DATA IS");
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
        var method = "POST";
        var url = "/api/cdb3/procedures/" + props.id + "/cancel";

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
                                    if (one.msg.indexOf('Must be between procedure.datePublished and current date') != -1) {
                                        alert("Фактична дата скасування має бути між датою публікацію аукціону та поточною датою");
                                    } else if (one.msg.indexOf('"reason":"This field is required"') != -1) {
                                        alert("Необхідно додати причину скасування");
                                    } else if (one.msg.indexOf("Required field") != -1) {
                                        alert("Необхідно додати документи, що підтверджують причину скасування");
                                    } else if (one.msg.indexOf('"datePublished":"This field is required"') != -1) {
                                        alert("Фактична дата скасування обовʼязкова до заповнення");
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
                            alert("Аукціон скасовано успішно.");
                            setDialogopen(false);
                            window.location.reload();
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
                color="secondary"
                fullWidth
            >
                Скасувати аукціон
            </Btn>
            <Dialog maxWidth="sm" fullWidth open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Скасування аукціону
                </DialogTitle>
                <DialogContent dividers>
                    {props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина скасування"
                            className={classes.input}
                            multiline
                            rows={3}
                            fullWidth
                            required
                            size="small"
                            name="reason.uk_UA"
                            value={formdata.reason.uk_UA}
                            onChange={handleChange}
                            error={formdataerrs.reason.uk_UA == "" ? false : true}
                            helperText={formdataerrs.reason.uk_UA}
                            variant="outlined"
                            select
                        >
                            {Object.keys(legitimatePropertyLeaseCancellationReasonList).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {legitimatePropertyLeaseCancellationReasonList[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("smallPrivatization") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина скасування"
                            className={classes.input}
                            multiline
                            rows={3}
                            fullWidth
                            required
                            size="small"
                            name="reason.uk_UA"
                            value={formdata.reason.uk_UA}
                            onChange={handleChange}
                            error={formdataerrs.reason.uk_UA == "" ? false : true}
                            helperText={formdataerrs.reason.uk_UA}
                            variant="outlined"
                            select
                        >
                            {Object.keys(CancellationReasonListSP).map((index) => {
                                return (
                                    <MenuItem style={{ whiteSpace: "normal" }} key={index} value={index}>
                                        {CancellationReasonListSP[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("largePrivatization") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина скасування"
                            className={classes.input}
                            multiline
                            rows={3}
                            fullWidth
                            required
                            size="small"
                            name="reason.uk_UA"
                            value={formdata.reason.uk_UA}
                            onChange={handleChange}
                            error={formdataerrs.reason.uk_UA == "" ? false : true}
                            helperText={formdataerrs.reason.uk_UA}
                            variant="outlined"
                            select
                        >
                            {Object.keys(CancellationReasonListSP).map((index) => {
                                return (
                                    <MenuItem style={{ whiteSpace: "normal" }} key={index} value={index}>
                                        {CancellationReasonListSP[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("landArrested-english") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина скасування"
                            className={classes.input}
                            multiline
                            rows={3}
                            fullWidth
                            required
                            size="small"
                            name="reason.uk_UA"
                            value={formdata.reason.uk_UA}
                            onChange={handleChange}
                            error={formdataerrs.reason.uk_UA == "" ? false : true}
                            helperText={formdataerrs.reason.uk_UA}
                            variant="outlined"
                            select
                        >
                            {Object.keys(CancellationReasonListLAW).map((index) => {
                                return (
                                    <MenuItem style={{ whiteSpace: "normal" }} key={index} value={index}>
                                        {CancellationReasonListLAW[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("landArrested-withoutAuction") != -1 ? (
                        ""
                    ) : props.data.sellingMethod.indexOf("basicSell-withoutAuction") != -1 ? (
                        ""
                    ) : props.data.sellingMethod.indexOf("subsoil") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина скасування"
                            className={classes.input}
                            multiline
                            rows={3}
                            fullWidth
                            required
                            size="small"
                            name="reason.uk_UA"
                            value={formdata.reason.uk_UA}
                            onChange={handleChange}
                            error={formdataerrs.reason.uk_UA == "" ? false : true}
                            helperText={formdataerrs.reason.uk_UA}
                            variant="outlined"
                            select
                        >
                            {Object.keys(CancellationReasonListSubsoil).map((index) => {
                                return (
                                    <MenuItem style={{ whiteSpace: "normal" }} key={index} value={index}>
                                        {CancellationReasonListSubsoil[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина скасування"
                            className={classes.input}
                            multiline
                            rows={3}
                            fullWidth
                            required
                            size="small"
                            name="reason.uk_UA"
                            value={formdata.reason.uk_UA}
                            onChange={handleChange}
                            error={formdataerrs.reason.uk_UA == "" ? false : true}
                            helperText={formdataerrs.reason.uk_UA}
                            variant="outlined"
                        />
                    )}
                    <ItemFormDatePicker
                        name={"datePublished"}
                        label="Фактична дата скасування"
                        setFormdata={setFormdata}
                        required={true}
                        error={formdataerrs.datePublished == "" ? false : true}
                        helperText={formdataerrs.datePublished}
                        setFormdataerrs={setFormdataerrs}
                    />
                    <br />
                    <br />
                    {Object.keys(documentTypeList).map((index) => {
                        return (
                            <Uploader
                                key={index}
                                title={props.data.sellingMethod.indexOf("largePrivatization") != -1 ? documentTypeListLP[index] : documentTypeList[index]}
                                hint=""
                                required={false}
                                token={props.config.PROUSERTOCKEN}
                                group="test"
                                url="/api/cdb3/procedures/documents"
                                documentType={index}
                                documentOf="cancellation"
                                maxSize={30000000}
                                docsorslist={docsorslist}
                                setDocSorsList={setDocSorsList}
                                docsorslistchange={docsorslistchange}
                                setDocSorsListChange={setDocSorsListChange}
                                documents={formdata.documents}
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
