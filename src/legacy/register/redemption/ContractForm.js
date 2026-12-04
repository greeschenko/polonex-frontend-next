import React from "react";
import { withStyles } from "@material-ui/core/styles";
import { orange } from "@material-ui/core/colors";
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
import Checkbox from "@material-ui/core/Checkbox";
import FormControlLabel from "@material-ui/core/FormControlLabel";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import Grid from "@material-ui/core/Grid";

import MenuItem from "@material-ui/core/MenuItem";
import InputAdornment from "@material-ui/core/InputAdornment";

import ContractOrganization from "./ContractOrganization.js";
import Btn from "../../components/Btn.js";
import Uploader from "../../components/uploader/Uploader.js";

import ClearIcon from "@material-ui/icons/Clear";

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
    contractSigned: {
        uk_UA: "Підписаний договір",
        en_US: "Signed contract",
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

    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);

    React.useEffect(() => {
        if (docsorslistchange != 0) {
            var tmpdata = [];

            Object.keys(docsorslist).map((index) => {
                console.log("DOCSORSLIST", docsorslist[index]);
                if (docsorslist[index].length > 0) {
                    Object.keys(docsorslist[index]).map((i) => {
                        console.log("DOCSORSLIST ITEM", docsorslist[index][i]);
                        tmpdata.push(docsorslist[index][i]);
                    });
                }
            });

            const name = "contracts." + 0 + ".documents";

            const updatePath = name.split(".");

            const [key] = updatePath;

            props.setFormdata({
                _path: updatePath,
                _value: tmpdata,
            });
        }

        console.log("FORM DATA IN DOC FUNCTION", props.formdata);
        console.log("CONTRACT NUMBER = ", props.formdata.contracts[0].contractNumber != undefined ? "exist" : "notexist");
    }, [docsorslistchange]);

    /*React.useEffect(() => {
        if (props.cindex != undefined) {
            Object.keys(initialState).map((index) => {
                props.setFormdata({
                    _path: index.split("."),
                    _value: props.data.contracts[props.cindex][index],
                });
            });

            const name = "documents";

            const updatePath = name.split(".");

            props.setFormdata({
                _path: updatePath,
                _value: props.userdata.contracts[props.cindex].documents,
            });
        } else {
            Object.keys(initialState).map((index) => {
                if (index != "documents") {
                    props.setFormdata({
                        _path: index.split("."),
                        _value: props.data.contracts[0][index],
                    });
                }
            });

            [>const name = "documents";

            const updatePath = name.split(".");

            props.setFormdata({
                _path: updatePath,
                _value: [],
            });<]
        }
    }, [init]);*/

    const handleNext = (e) => {
        e.preventDefault();

        var haserr = false;

        var requiredList = [
            "contracts." + 0 + ".contractNumber",
            "contracts." + 0 + ".value.amount",
            "contracts." + 0 + ".title.uk_UA",
            "contracts." + 0 + ".description.uk_UA",
            "contracts." + 0 + ".dateSigned",
            "contracts." + 0 + ".contractTime.dateFrom",
            //"contracts." + 0 + ".contractTime.dateTill",

            "contracts." + 0 + ".buyers.0.identifier.scheme",
            "contracts." + 0 + ".buyers.0.identifier.legalName.uk_UA",
            "contracts." + 0 + ".buyers.0.identifier.id",
            "contracts." + 0 + ".buyers.0.address.streetAddress.uk_UA",
            "contracts." + 0 + ".buyers.0.address.locality.uk_UA",
            "contracts." + 0 + ".buyers.0.address.region.uk_UA",
            "contracts." + 0 + ".buyers.0.address.countryName.uk_UA",
            "contracts." + 0 + ".buyers.0.contactPoint.name.uk_UA",
            "contracts." + 0 + ".buyers.0.contactPoint.email",
            "contracts." + 0 + ".buyers.0.contactPoint.telephone",
        ];

        if (props.formdata.saleCondition == "yes") {
            requiredList.push("contracts." + 0 + ".contractTime.dateTill");
        }

        for (var prop in requiredList) {
            var e = requiredList[prop];
            var v = e.split(".").reduce((o, i) => o[i], props.formdata);
            if (v == "") {
                var updatePath = e.split(".");

                if (updatePath.length === 1) {
                    const [key] = updatePath;

                    props.setFormdataerrs({
                        [key]: "Поле обовʼязкове для заповнення",
                    });
                }

                if (updatePath.length >= 2) {
                    props.setFormdataerrs({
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

        var fileexistmsg = "";
        var fileexist = false;

        Object.keys(props.formdata.contracts[0].documents).map((index) => {
            if (props.formdata.contracts[0].documents[index].documentType == "contractSigned") {
                fileexist = true;
            }
        });

        if (!fileexist) {
            fileexistmsg += " Документи з типом 'Підписаний договір' обовʼязкові до завантаження.";
        }

        if (fileexistmsg != "") {
            alert(fileexistmsg);

            return false;
        }

        props.setFormStep(props.next);
    };

    return (
        <div className={classes.root}>
            <Typography variant="h6">{props.title}</Typography>
            <Grid container direction="row" spacing={4}>
                <Grid item xs={12}>
                    <TextField
                        label="Номер договору"
                        className={classes.input}
                        fullWidth
                        required
                        id="contractNumber"
                        name={"contracts." + 0 + ".contractNumber"}
                        value={props.formdata.contracts[0].contractNumber}
                        onChange={props.handleChange}
                        error={props.formdataerrs.contracts[0].contractNumber == "" ? false : true}
                        helperText={props.formdataerrs.contracts[0].contractNumber}
                    />
                    <TextField
                        label="Назва договору"
                        className={classes.input}
                        fullWidth
                        required
                        id="title.uk_UA"
                        name={"contracts." + 0 + ".title.uk_UA"}
                        value={props.formdata.contracts[0].title.uk_UA}
                        onChange={props.handleChange}
                        error={props.formdataerrs.contracts[0].title.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.contracts[0].title.uk_UA}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="description.uk_UA"
                        name={"contracts." + 0 + ".description.uk_UA"}
                        required
                        value={props.formdata.contracts[0].description.uk_UA}
                        onChange={props.handleChange}
                        label="Опис договору"
                        variant="outlined"
                        multiline
                        rows={2}
                        rowsMax={6}
                        error={props.formdataerrs.contracts[0].description.uk_UA == "" ? false : true}
                        helperText={props.formdataerrs.contracts[0].description.uk_UA}
                    />
                    <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                        <Grid xs={8} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                id="value.amount"
                                name={"contracts." + 0 + ".value.amount"}
                                required
                                value={props.formdata.contracts[0].value.amount}
                                onChange={props.handleChange}
                                label="Вартість договору"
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
                                    props.formdataerrs.contracts[0].value.amount == "" || props.formdataerrs.contracts[0].value.amount == 0
                                        ? false
                                        : true
                                }
                                helperText={props.formdataerrs.contracts[0].value.amount}
                                onWheel={(e) => e.target.blur()}
                            />
                        </Grid>
                        <Grid xs={4} item>
                            <FormControlLabel
                                value={props.formdata.contracts[0].value.valueAddedTaxIncluded}
                                control={
                                    <Checkbox
                                        id="value.valueAddedTaxIncluded"
                                        name={"contracts." + 0 + ".value.valueAddedTaxIncluded"}
                                        value={props.formdata.contracts[0].value.valueAddedTaxIncluded}
                                        checked={props.formdata.contracts[0].value.valueAddedTaxIncluded}
                                        onChange={() => {
                                            const name = "contracts." + 0 + ".value.valueAddedTaxIncluded";
                                            const updatePath = name.split(".");
                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: !props.formdata.contracts[0].value.valueAddedTaxIncluded,
                                            });
                                        }}
                                        color="primary"
                                    />
                                }
                                label="з ПДВ"
                                labelPlacement="end"
                            />
                        </Grid>
                    </Grid>
                    <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                        <Grid xs={8} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                id="contractTotalValue.amount"
                                name={"contracts." + 0 + ".contractTotalValue.amount"}
                                required
                                value={props.formdata.contracts[0].contractTotalValue.amount}
                                onChange={props.handleChange}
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
                                    props.formdataerrs.contracts[0].contractTotalValue.amount == "" ||
                                        props.formdataerrs.contracts[0].contractTotalValue.amount == 0
                                        ? false
                                        : true
                                }
                                helperText={props.formdataerrs.contracts[0].contractTotalValue.amount}
                                onWheel={(e) => e.target.blur()}
                            />
                        </Grid>
                        <Grid xs={4} item>
                            <FormControlLabel
                                value={props.formdata.contracts[0].contractTotalValue.valueAddedTaxIncluded}
                                control={
                                    <Checkbox
                                        id="value.valueAddedTaxIncluded"
                                        name={"contracts." + 0 + ".contractTotalValue.valueAddedTaxIncluded"}
                                        value={props.formdata.contracts[0].contractTotalValue.valueAddedTaxIncluded}
                                        checked={props.formdata.contracts[0].contractTotalValue.valueAddedTaxIncluded}
                                        onChange={() => {
                                            const name = "contracts." + 0 + ".contractTotalValue.valueAddedTaxIncluded";
                                            const updatePath = name.split(".");
                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: !props.formdata.contracts[0].contractTotalValue.valueAddedTaxIncluded,
                                            });
                                        }}
                                        color="primary"
                                    />
                                }
                                label="з ПДВ"
                                labelPlacement="end"
                            />
                        </Grid>
                    </Grid>
                    <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                        <Grid xs={8} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                id="reducedValue.amount"
                                name={"contracts." + 0 + ".reducedValue.amount"}
                                value={props.formdata.contracts[0].reducedValue?.amount || 0}
                                onChange={props.handleChange}
                                label="Ціна, зменшена на суму компенсації"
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
                                    props.formdataerrs.contracts[0].reducedValue?.amount == "" ||
                                        props.formdataerrs.contracts[0].reducedValue?.amount == 0
                                        ? false
                                        : true
                                }
                                helperText={props.formdataerrs.contracts[0].reducedValue?.amount || ""}
                                onWheel={(e) => e.target.blur()}
                            />
                        </Grid>
                        <Grid xs={4} item>
                            <FormControlLabel
                                value={props.formdata.contracts[0].reducedValue?.valueAddedTaxIncluded}
                                control={
                                    <Checkbox
                                        id="value.valueAddedTaxIncluded"
                                        name={"contracts." + 0 + ".reducedValue.valueAddedTaxIncluded"}
                                        value={props.formdata.contracts[0].reducedValue?.valueAddedTaxIncluded}
                                        checked={props.formdata.contracts[0].reducedValue?.valueAddedTaxIncluded}
                                        onChange={() => {
                                            const name = "contracts." + 0 + ".reducedValue.valueAddedTaxIncluded";
                                            const updatePath = name.split(".");
                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: !props.formdata.contracts[0].reducedValue?.valueAddedTaxIncluded,
                                            });
                                        }}
                                        color="primary"
                                    />
                                }
                                label="з ПДВ"
                                labelPlacement="end"
                            />
                        </Grid>
                    </Grid>
                    <FormControlLabel
                        value={props.formdata.valueAddedTaxCharged}
                        control={
                            <Checkbox
                                id="valueAddedTaxCharged"
                                name={"contracts." + 0 + ".valueAddedTaxCharged"}
                                value={props.formdata.contracts[0].valueAddedTaxCharged}
                                checked={props.formdata.contracts[0].valueAddedTaxCharged}
                                onChange={() => {
                                    const name = "contracts." + 0 + ".valueAddedTaxCharged";
                                    const updatePath = name.split(".");
                                    props.setFormdata({
                                        _path: updatePath,
                                        _value: !props.formdata.contracts[0].valueAddedTaxCharged,
                                    });
                                }}
                                color="primary"
                            />
                        }
                        label="На фінальну суму нараховується ПДВ"
                        labelPlacement="end"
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
                            value={
                                props.formdata.contracts[0].dateSigned && props.formdata.contracts[0].dateSigned != ""
                                    ? props.formdata.contracts[0].dateSigned
                                    : null
                            }
                            onChange={(date) => {
                                const name = "contracts." + 0 + ".dateSigned";

                                const updatePath = name.split(".");

                                props.setFormdata({
                                    _path: updatePath,
                                    _value: date.toISOString(),
                                });

                                props.setFormdataerrs({
                                    _path: updatePath,
                                    _value: "",
                                });
                            }}
                            InputProps={{
                                endAdornment: (
                                    <IconButton
                                        onClick={(e) => {
                                            e.preventDefault();
                                            const name = "contracts." + 0 + ".dateSigned";

                                            const updatePath = name.split(".");

                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: "",
                                            });

                                            props.setFormdataerrs({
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
                            error={props.formdataerrs.contracts[0].dateSigned == "" ? false : true}
                            helperText={props.formdataerrs.contracts[0].dateSigned}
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
                                props.formdata.contracts[0].contractTime &&
                                    props.formdata.contracts[0].contractTime.dateFrom &&
                                    props.formdata.contracts[0].contractTime.dateFrom != ""
                                    ? props.formdata.contracts[0].contractTime.dateFrom
                                    : null
                            }
                            onChange={(date) => {
                                const name = "contracts." + 0 + ".contractTime.dateFrom";

                                const updatePath = name.split(".");

                                props.setFormdata({
                                    _path: updatePath,
                                    _value: date.toISOString(),
                                });

                                props.setFormdataerrs({
                                    _path: updatePath,
                                    _value: "",
                                });
                            }}
                            InputProps={{
                                endAdornment: (
                                    <IconButton
                                        onClick={(e) => {
                                            e.preventDefault();
                                            const name = "contracts." + 0 + ".contractTime.dateFrom";

                                            const updatePath = name.split(".");

                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: "",
                                            });

                                            props.setFormdataerrs({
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
                            error={props.formdataerrs.contracts[0].contractTime.dateFrom == "" ? false : true}
                            helperText={props.formdataerrs.contracts[0].contractTime.dateFrom}
                        />
                    </MuiPickersUtilsProvider>
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Дата закінчення дії договору"
                            fullWidth
                            required={props.formdata.saleCondition == "yes"}
                            ampm={false}
                            autoOk={true}
                            //inputVariant="outlined"
                            //value={null}
                            value={
                                props.formdata.contracts[0].contractTime &&
                                    props.formdata.contracts[0].contractTime.dateTill &&
                                    props.formdata.contracts[0].contractTime.dateTill != ""
                                    ? props.formdata.contracts[0].contractTime.dateTill
                                    : null
                            }
                            onChange={(date) => {
                                const name = "contracts." + 0 + ".contractTime.dateTill";

                                const updatePath = name.split(".");

                                props.setFormdata({
                                    _path: updatePath,
                                    _value: date.toISOString(),
                                });

                                props.setFormdataerrs({
                                    _path: updatePath,
                                    _value: "",
                                });
                            }}
                            InputProps={{
                                endAdornment: (
                                    <IconButton
                                        onClick={(e) => {
                                            e.preventDefault();
                                            const name = "contracts." + 0 + ".contractTime.dateTill";

                                            const updatePath = name.split(".");

                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: "",
                                            });

                                            props.setFormdataerrs({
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
                            error={props.formdataerrs.contracts[0].contractTime.dateTill == "" ? false : true}
                            helperText={props.formdataerrs.contracts[0].contractTime.dateTill}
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
                                required={index == "contractSigned"}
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
                                documents={props.formdata.contracts[0].documents}
                                //hidden={index == "digitalSignature" && !props.userdata ? true : false}
                                hiddenBtn={index == "digitalSignature"}
                            />
                        );
                    })}
                </Grid>
                <Grid item xs={12}>
                    <ContractOrganization
                        title="Покупець"
                        cid={0}
                        formdata={props.formdata}
                        formdataerrs={props.formdataerrs}
                        handleChange={props.handleChange}
                        setFormdata={props.setFormdata}
                        setFormdataerrs={props.setFormdataerrs}
                    />
                </Grid>
            </Grid>
            <div className={classes.bottombtn}>
                <Grid container spacing={4} justify="flex-start" alignItems="center">
                    <Grid xs={6} item>
                        <Btn
                            onClick={() => {
                                props.setFormStep(props.prev);
                            }}
                            variant="outlined"
                            color="default"
                        >
                            Назад
                        </Btn>
                    </Grid>
                    <Grid xs={6} item style={{ textAlign: "right" }}>
                        <Btn onClick={handleNext} variant="outlined" color="default">
                            Далі
                        </Btn>
                    </Grid>
                </Grid>
            </div>
        </div>
    );
}
