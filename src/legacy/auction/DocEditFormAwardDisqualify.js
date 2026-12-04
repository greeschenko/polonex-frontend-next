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

    const getTypeList = () => {
        var res = [];
        if (props.data.sellingMethod.indexOf("subsoil") != -1) {
            res = documentTypeListSubsoil;
        } else if (
            props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1 ||
            props.data.sellingMethod.indexOf("commercialPropertyLease") != -1
        ) {
            res = documentTypeListRL;
        } else if (props.data.sellingMethod.indexOf("nonperformingLoans") != -1) {
            res = documentTypeListNL;
        } else if (props.data.sellingMethod.indexOf("landArrested") != -1) {
            res = documentTypeListLA;
        } else if (props.data.sellingMethod.indexOf("commercialSell-priorityEnglish") != -1) {
            res = documentTypeListCSP;
        } else if (props.data.sellingMethod.indexOf("armaProperty") != -1) {
            res = documentTypeListAPE;
        } else if (props.data.sellingMethod.indexOf("sanctionedAssets") != -1) {
            res = documentTypeListSAE;
        } else if (
            props.data.sellingMethod.indexOf("smallPrivatization") != -1 ||
            props.data.sellingMethod.indexOf("largePrivatization") != -1
        ) {
            res = documentTypeListSP;
        } else {
            res = documentTypeList;
        }
        return res;
    };

    const getVisibleList = () => {
        var res = [];
        for (let e in formdata) {
            var el = formdata[e]
            if (el.documentType == "rejectionProtocol" || el.documentType == "act") {
                res.push(el.id);
            }
        }

        return res;
    }

    const documentTypeList = {
        auctionProtocol: {
            uk_UA: "Протокол аукціону",
            en_US: "Auction protocol",
        },
        rejectionProtocol: {
            uk_UA: "Протокол відхилення",
            en_US: "Rejection protocol",
        },
        act: {
            uk_UA: "Акт про відмову",
            en_US: "Cancellation act",
        },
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

    const documentTypeListSP = {
        auctionProtocol: {
            uk_UA: "Протокол про результати електронного аукціону",
            en_US: "Auction protocol",
        },
        rejectionProtocol: {
            uk_UA: "Рішення про відмову у затвердженні протоколу або договору",
            en_US: "Rejection protocol",
        },
        act: {
            uk_UA: "Акт про відмову переможця",
            en_US: "Refusal act",
        },
        redemptionDecision: {
            uk_UA: "Рішення про приватизацію шляхом викупу",
            en_US: "Redemption Decision",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListRL = {
        auctionProtocol: {
            uk_UA: "Протокол аукціону",
            en_US: "Auction protocol",
        },
        rejectionProtocol: {
            uk_UA: "Документ, що підтверджує дискваліфікацію",
            en_US: "Rejection protocol",
        },
        act: {
            uk_UA: "Документ, що підтверджує відмову",
            en_US: "Refusal act",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListNL = {
        rejectionProtocol: {
            uk_UA: "Документ, що підтверджує дискваліфікацію",
            en_US: "Rejection protocol",
        },
        act: {
            uk_UA: "Документ, що підтверджує відмову",
            en_US: "Refusal act",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListCSP = {
        "auctionProtocol": {
            "uk_UA": "Протокол аукціону",
            "en_US": "Auction protocol"
        },
        "rejectionProtocol": {
            "uk_UA": "Документ, що підтверджує дискваліфікацію",
            "en_US": "Rejection protocol"
        },
        "act": {
            "uk_UA": "Документ, що підтверджує відмову",
            "en_US": "Refusal act"
        },
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        }
    };

    const documentTypeListLA = {
        "auctionProtocol": {
            "uk_UA": "Протокол про результати земельних торгів",
            "en_US": "Auction protocol"
        },
        "rejectionProtocol": {
            "uk_UA": "Рішення Організатора про відмову (дискваліфікацію)",
            "en_US": "Rejection protocol"
        },
        "act": {
            "uk_UA": "Акт що підтверджує відмову переможця",
            "en_US": "Refusal act"
        },
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        }
    };

    const documentTypeListAPE = {
        "auctionProtocol": {
            "uk_UA": "Протокол про результати електронного аукціону",
            "en_US": "Auction protocol"
        },
        "rejectionProtocol": {
            "uk_UA": "Рішення Організатора про відмову (дискваліфікацію)",
            "en_US": "Rejection protocol"
        },
        "act": {
            "uk_UA": "Акт про відмову переможця",
            "en_US": "Refusal act"
        },
        "assetNotice": {
            "uk_UA": "Рішення про реалізацію",
            "en_US": "Basis of sale"
        },
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        }
    };


    const documentTypeListSAE = {
        "auctionProtocol": {
            "uk_UA": "Протокол аукціону",
            "en_US": "Auction protocol"
        },
        "rejectionProtocol": {
            "uk_UA": "Документ, що підтверджує дискваліфікацію",
            "en_US": "Rejection protocol"
        },
        "act": {
            "uk_UA": "Документ, що підтверджує відмову",
            "en_US": "Refusal act"
        },
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        }
    };


    const documentTypeListSubsoil = {
        auctionProtocol: {
            uk_UA: "Протокол аукціону",
            en_US: "Auction protocol",
        },
        rejectionProtocol: {
            uk_UA: "Протокол відхилення",
            en_US: "Rejection protocol",
        },
        act: {
            uk_UA: "Акт про відмову",
            en_US: "Cancellation act",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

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
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + props.aid + "/documents";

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
                color="secondary"
                fullWidth
            >
                Завантажити/оновити документи дискваліфікації
            </Btn>
            <Dialog maxWidth="md" fullWidth open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Внесення змін до переліку документів рішення
                </DialogTitle>
                <DialogContent dividers>
                    <br />
                    {Object.keys(getTypeList()).map((index) => {
                        return (
                            <Uploader
                                key={index}
                                title={getTypeList()[index].uk_UA}
                                hidden={index != "rejectionProtocol" && index != "act" && index != "digitalSignature"}
                                hint=""
                                required={false}
                                token={props.config.PROUSERTOCKEN}
                                group={index}
                                url="/api/cdb3/procedures/documents"
                                documentType={index}
                                documentOf="award"
                                maxSize={30000000}
                                docsorslist={docsorslist}
                                setDocSorsList={setDocSorsList}
                                docsorslistchange={docsorslistchange}
                                setDocSorsListChange={setDocSorsListChange}
                                documents={props.documents}
                                relatedVisible={getVisibleList()}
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
