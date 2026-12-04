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
    const [formdata, setFormdata] = React.useState([]);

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

    const documentTypeListLPL = {
        contractNotice: {
            uk_UA: "Повідомлення про договір",
            en_US: "Contact notice",
        },
        contractSigned: {
            uk_UA: "Підписаний договір",
            en_US: "Signed contract",
        },
        transferAct: {
            uk_UA: "Акт приймання-передачі",
            en_US: "Transfer act",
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

    const documentTypeListSubsoil = {
        contractNotice: {
            uk_UA: "Повідомлення про договір",
            en_US: "Contact notice",
        },
        contractSigned: {
            uk_UA: "Підписаний договір",
            en_US: "Signed contract",
        },
        contractSignedEN: {
            uk_UA: "Підписаний договір (англ.)",
            en_US: "Signed contract En",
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

    const documentTypeListRegulationsPropertyLease = {
        "contractNotice": {
            "uk_UA": "Повідомлення про договір",
            "en_US": "Contact notice"
        },
        "contractSigned": {
            "uk_UA": "Підписаний договір",
            "en_US": "Signed contract"
        },
        "contractAnnexe": {
            "uk_UA": "Додатки до договору",
            "en_US": "Contract annexe"
        },
        "paymentInformation": {
            "uk_UA": "Інформація про розрахунки",
            "en_US": "Payment information"
        },
        "transferAct": {
            "uk_UA": "Акт приймання-передачі",
            "en_US": "Transfer act"
        },
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        }
    };

    const documentTypeListSP = {
        contractNotice: {
            uk_UA: "Повідомлення про договір",
            en_US: "Contact notice",
        },
        contractSigned: {
            uk_UA: "Підписаний договір",
            en_US: "Signed contract",
        },
        preliminaryContract: {
            uk_UA: "Попередній договір",
            en_US: "Preliminary contract",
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

    const documentTypeListBWA = {
        contractSigned: {
            uk_UA: "Підписаний акт/договір",
            en_US: "Signed contract",
        },
        contractAnnexe: {
            uk_UA: "Додатки до акту/договору",
            en_US: "Contract annexe",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListNL = {
        auctionProtocol: {
            uk_UA: "Протокол аукціону",
            en_US: "Auction protocol",
        },
        contractNotice: {
            uk_UA: "Повідомлення про договір",
            en_US: "Contact notice",
        },
        contractSigned: {
            uk_UA: "Підписаний договір",
            en_US: "Signed contract",
        },
        contractAnnexe: {
            uk_UA: "Додатки до договору",
            en_US: "Contract annexe",
        },
        paymentDetails: {
            uk_UA: "Документ, що підтверджує сплату",
            en_US: "Payment details",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListLA = {
        "contractSigned": {
            "uk_UA": "Підписаний акт/договір",
            "en_US": "Signed act/contract"
        },
        "contractAnnexe": {
            "uk_UA": "Додатки до акту/договору",
            "en_US": "Act/contract annexe"
        },
        "paymentInformation": {
            "uk_UA": "Відомості про сплату",
            "en_US": "Payment information"
        },
        /*"securityPayment": {
            "uk_UA": "Підтвердження сплати забезпечувального платежу",
            "en_US": "Security payment"
        },*/
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        }
    }

    const documentTypeListAPE = {
        "contractSigned": {
            "uk_UA": "Підписаний акт/договір",
            "en_US": "Signed act/contract"
        },
        "contractAnnexe": {
            "uk_UA": "Додатки до акту/договору",
            "en_US": "Act/contract annexe"
        },
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        }
    }

    const documentTypeListSAE = {
        "contractSigned": {
            "uk_UA": "Підписаний договір",
            "en_US": "Signed contract"
        },
        "contractAnnexe": {
            "uk_UA": "Додатки до договору",
            "en_US": "Contract annexe"
        },
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        }
    }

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
        setFormdata(tmpdata);
    }, [docsorslistchange]);

    function handleDialogClose(e) {
        setDialogopen(false);
    }

    function handleSave(e) {
        e.preventDefault();
        var method = "PUT";
        var url = "/api/cdb3/procedures/" + props.id + "/contract/" + props.cid + "/documents";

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
                            alert("Документи оновлено успішно.");
                            setDialogopen(false);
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
                {props.data.sellingMethod.indexOf("landArrested") == -1 ? "Завантажити/оновити договір" : "Завантажити/оновити акт/договір"}
            </Btn>
            <Dialog maxWidth="md" fullWidth open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    {props.data.sellingMethod.indexOf("landArrested") == -1
                        ? "Внесення змін до переліку документів договору" : "Внесення змін до переліку документів акту/договору"}
                </DialogTitle>
                {props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1 ? (
                    <DialogContent dividers>
                        <br />
                        {Object.keys(documentTypeListLPL).map((index) => {
                            return (
                                <Uploader
                                    key={index}
                                    title={documentTypeListLPL[index].uk_UA}
                                    //hidden={index != "auctionProtocol" && index != "digitalSignature"}
                                    hint=""
                                    required={false}
                                    token={props.config.PROUSERTOCKEN}
                                    group={index}
                                    url="/api/cdb3/procedures/documents"
                                    documentType={index}
                                    documentOf="contract"
                                    maxSize={30000000}
                                    docsorslist={docsorslist}
                                    setDocSorsList={setDocSorsList}
                                    docsorslistchange={docsorslistchange}
                                    setDocSorsListChange={setDocSorsListChange}
                                    documents={props.documents}
                                    hiddenBtn={index == "digitalSignature"}
                                />
                            );
                        })}
                    </DialogContent>
                ) : props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1 ||
                    props.data.sellingMethod.indexOf("commercialPropertyLease") != -1 ? (
                    <DialogContent dividers>
                        <br />
                        {Object.keys(documentTypeListRegulationsPropertyLease).map((index) => {
                            return (
                                <Uploader
                                    key={index}
                                    title={documentTypeListRegulationsPropertyLease[index].uk_UA}
                                    //hidden={index != "auctionProtocol" && index != "digitalSignature"}
                                    hint=""
                                    required={false}
                                    token={props.config.PROUSERTOCKEN}
                                    group={index}
                                    url="/api/cdb3/procedures/documents"
                                    documentType={index}
                                    documentOf="contract"
                                    maxSize={30000000}
                                    docsorslist={docsorslist}
                                    setDocSorsList={setDocSorsList}
                                    docsorslistchange={docsorslistchange}
                                    setDocSorsListChange={setDocSorsListChange}
                                    documents={props.documents}
                                    hiddenBtn={index == "digitalSignature"}
                                />
                            );
                        })}
                    </DialogContent>
                ) : props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
                    props.data.sellingMethod.indexOf("largePrivatization") != -1 ? (
                    <DialogContent dividers>
                        <br />
                        {Object.keys(documentTypeListSP).map((index) => {
                            return (
                                <Uploader
                                    key={index}
                                    title={documentTypeListSP[index].uk_UA}
                                    //hidden={index != "auctionProtocol" && index != "digitalSignature"}
                                    hint=""
                                    required={false}
                                    token={props.config.PROUSERTOCKEN}
                                    group={index}
                                    url="/api/cdb3/procedures/documents"
                                    documentType={index}
                                    documentOf="contract"
                                    maxSize={30000000}
                                    docsorslist={docsorslist}
                                    setDocSorsList={setDocSorsList}
                                    docsorslistchange={docsorslistchange}
                                    setDocSorsListChange={setDocSorsListChange}
                                    documents={props.documents}
                                    hiddenBtn={index == "digitalSignature"}
                                />
                            );
                        })}
                    </DialogContent>
                ) : props.data.sellingMethod.indexOf("subsoil") != -1 ? (
                    <DialogContent dividers>
                        <br />
                        {Object.keys(documentTypeListSubsoil).map((index) => {
                            return (
                                <Uploader
                                    key={index}
                                    title={documentTypeListSubsoil[index].uk_UA}
                                    //hidden={index != "auctionProtocol" && index != "digitalSignature"}
                                    hint=""
                                    required={false}
                                    token={props.config.PROUSERTOCKEN}
                                    group={index}
                                    url="/api/cdb3/procedures/documents"
                                    documentType={index}
                                    documentOf="contract"
                                    maxSize={30000000}
                                    docsorslist={docsorslist}
                                    setDocSorsList={setDocSorsList}
                                    docsorslistchange={docsorslistchange}
                                    setDocSorsListChange={setDocSorsListChange}
                                    documents={props.documents}
                                    hiddenBtn={index == "digitalSignature"}
                                />
                            );
                        })}
                    </DialogContent>
                ) : props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") != -1 ? (
                    <DialogContent dividers>
                        <br />
                        {Object.keys(documentTypeListBWA).map((index) => {
                            return (
                                <Uploader
                                    key={index}
                                    title={documentTypeListSubsoil[index].uk_UA}
                                    //hidden={index != "auctionProtocol" && index != "digitalSignature"}
                                    hint=""
                                    required={false}
                                    token={props.config.PROUSERTOCKEN}
                                    group={index}
                                    url="/api/cdb3/procedures/documents"
                                    documentType={index}
                                    documentOf="contract"
                                    maxSize={30000000}
                                    docsorslist={docsorslist}
                                    setDocSorsList={setDocSorsList}
                                    docsorslistchange={docsorslistchange}
                                    setDocSorsListChange={setDocSorsListChange}
                                    documents={props.documents}
                                    hiddenBtn={index == "digitalSignature"}
                                />
                            );
                        })}
                    </DialogContent>
                ) : props.data.sellingMethod.indexOf("nonperformingLoans") != -1 ? (
                    <DialogContent dividers>
                        <br />
                        {Object.keys(documentTypeListNL).map((index) => {
                            return (
                                <Uploader
                                    key={index}
                                    title={documentTypeListNL[index].uk_UA}
                                    hidden={index == "auctionProtocol"}
                                    hint=""
                                    required={false}
                                    token={props.config.PROUSERTOCKEN}
                                    group={index}
                                    url="/api/cdb3/procedures/documents"
                                    documentType={index}
                                    documentOf="contract"
                                    maxSize={30000000}
                                    docsorslist={docsorslist}
                                    setDocSorsList={setDocSorsList}
                                    docsorslistchange={docsorslistchange}
                                    setDocSorsListChange={setDocSorsListChange}
                                    documents={props.documents}
                                    hiddenBtn={index == "digitalSignature"}
                                />
                            );
                        })}
                    </DialogContent>
                ) : props.data.sellingMethod.indexOf("landArrested") != -1 ? (
                    <DialogContent dividers>
                        <br />
                        {Object.keys(documentTypeListLA).map((index) => {
                            return (
                                <Uploader
                                    key={index}
                                    title={documentTypeListLA[index].uk_UA}
                                    hidden={index == "paymentInformation" && props.data.contracts[0].status != "signed"}
                                    hint=""
                                    required={false}
                                    token={props.config.PROUSERTOCKEN}
                                    group={index}
                                    url="/api/cdb3/procedures/documents"
                                    documentType={index}
                                    documentOf="contract"
                                    maxSize={30000000}
                                    docsorslist={docsorslist}
                                    setDocSorsList={setDocSorsList}
                                    docsorslistchange={docsorslistchange}
                                    setDocSorsListChange={setDocSorsListChange}
                                    documents={props.documents}
                                    hiddenBtn={index == "digitalSignature"}
                                />
                            );
                        })}
                    </DialogContent>
                ) : props.data.sellingMethod.indexOf("armaProperty") != -1 ? (
                    <DialogContent dividers>
                        <br />
                        {Object.keys(documentTypeListAPE).map((index) => {
                            return (
                                <Uploader
                                    key={index}
                                    title={documentTypeListAPE[index].uk_UA}
                                    hidden={index == "paymentInformation" && props.data.contracts[0].status != "signed"}
                                    hint=""
                                    required={false}
                                    token={props.config.PROUSERTOCKEN}
                                    group={index}
                                    url="/api/cdb3/procedures/documents"
                                    documentType={index}
                                    documentOf="contract"
                                    maxSize={30000000}
                                    docsorslist={docsorslist}
                                    setDocSorsList={setDocSorsList}
                                    docsorslistchange={docsorslistchange}
                                    setDocSorsListChange={setDocSorsListChange}
                                    documents={props.documents}
                                    hiddenBtn={index == "digitalSignature"}
                                />
                            );
                        })}
                    </DialogContent>
                ) : props.data.sellingMethod.indexOf("sanctionedAssets") != -1 ? (
                    <DialogContent dividers>
                        <br />
                        {Object.keys(documentTypeListAPE).map((index) => {
                            return (
                                <Uploader
                                    key={index}
                                    title={documentTypeListSAE[index].uk_UA}
                                    hidden={index == "paymentInformation" && props.data.contracts[0].status != "signed"}
                                    hint=""
                                    required={false}
                                    token={props.config.PROUSERTOCKEN}
                                    group={index}
                                    url="/api/cdb3/procedures/documents"
                                    documentType={index}
                                    documentOf="contract"
                                    maxSize={30000000}
                                    docsorslist={docsorslist}
                                    setDocSorsList={setDocSorsList}
                                    docsorslistchange={docsorslistchange}
                                    setDocSorsListChange={setDocSorsListChange}
                                    documents={props.documents}
                                    hiddenBtn={index == "digitalSignature"}
                                />
                            );
                        })}
                    </DialogContent>
                ) : (
                    <DialogContent dividers>
                        <br />
                        {Object.keys(documentTypeList).map((index) => {
                            return (
                                <Uploader
                                    key={index}
                                    title={documentTypeList[index].uk_UA}
                                    //hidden={index != "auctionProtocol" && index != "digitalSignature"}
                                    hint=""
                                    required={false}
                                    token={props.config.PROUSERTOCKEN}
                                    group={index}
                                    url="/api/cdb3/procedures/documents"
                                    documentType={index}
                                    documentOf="contract"
                                    maxSize={30000000}
                                    docsorslist={docsorslist}
                                    setDocSorsList={setDocSorsList}
                                    docsorslistchange={docsorslistchange}
                                    setDocSorsListChange={setDocSorsListChange}
                                    documents={props.documents}
                                    hiddenBtn={index == "digitalSignature"}
                                />
                            );
                        })}
                    </DialogContent>
                )}
                <DialogActions>
                    <Btn onClick={handleSave} variant="contained" color="primary">
                        Надіслати
                    </Btn>
                </DialogActions>
            </Dialog>
        </div>
    );
}
