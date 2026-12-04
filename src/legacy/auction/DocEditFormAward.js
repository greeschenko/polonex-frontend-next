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

import ProcedureStaticData from "../staticdata/procedures.json"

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

    const getDocList = () => {
        if (props.documentTypeList != undefined) {
            return props.documentTypeList;
        } else {
            var list = [];
            var res = "";
            var t = props.data.sellingMethod
            t = t.replace("-fast", "");
            t = t.replace("-manual", "");
            t = t.replace("-auction", "");
            t = t.replace("-qualification", "");
            t = t.replace("-initial", "");
            t = t.replace("-prod", "");
            t = t.replace("-ultra", "");
            list = ProcedureStaticData[t];
            res = list.documentType.award

            console.log("RRRRRRRR", res, t);

            return res;
        }
    };

    const genHidden = (index) => {
        if (props.hidden != undefined) {
            if (props.hidden == "SPredemption") {
                return index != "redemptionDecision" && index != "digitalSignature";
            } else if ("landArrested-withoutAuction") {
                return false;
            }
        } else {
            return index != "auctionProtocol" && index != "digitalSignature" && index != "assetNotice";
        }
    };

    const getVisibleList = () => {
        var res = [];
        for (let e in formdata) {
            var el = formdata[e]
            if (el.documentType == "auctionProtocol" || el.documentType == "assetNotice" || el.documentType == "redemptionDecision") {
                res.push(el.id);
            }
        }
        return res;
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
                color="primary"
                fullWidth
            >
                {props.title != undefined ? props.title : "Завантажити/оновити протокол"}
            </Btn>
            <Dialog maxWidth="md" fullWidth open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Внесення змін до переліку документів рішення 2
                </DialogTitle>
                <DialogContent dividers>
                    <br />
                    {Object.keys(getDocList()).map((index) => {
                        return (
                            <Uploader
                                key={index}
                                title={getDocList()[index].uk_UA}
                                hidden={genHidden(index)}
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
