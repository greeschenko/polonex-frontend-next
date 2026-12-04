import React from "react";
import { withStyles } from "@material-ui/core/styles";
import { makeStyles } from "@material-ui/core/styles";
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
        padding: "1em 0",
    },
    input: {
        marginBottom: "1em",
    },
}));

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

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

export default function UserBidDocEditForm(props) {
    const classes = useStyles();
    const [dialogopen, setDialogopen] = React.useState(false);
    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);
    const [formdata, setFormdata] = React.useState([]);

    const getDocTypeList = () => {
        var list = [];
        var res = "";
        /*if (props.data[props.index].type.indexOf("bankRuptcy-withoutAuction") != -1) {
            res = StatusListWA;
        } else if (props.data[props.index].type.indexOf("simpleSell-withoutAuction") != -1) {
            res = StatusListSimpleSellWA;
        } else if (props.data[props.index].type.indexOf("smallPrivatization") != -1) {
            res = StatusListSimpleSP;
        } else if (props.data[props.index].type.indexOf("nonperformingLoans") != -1) {
            res = StatusListSimpleNL;
        } else {
            res = StatusList;
        }*/
        var t = props.data.sellingMethod
        t = t.replace("-fast", "");
        t = t.replace("-manual", "");
        t = t.replace("-auction", "");
        t = t.replace("-qualification", "");
        t = t.replace("-initial", "");
        t = t.replace("-prod", "");
        t = t.replace("-ultra", "");
        list = ProcedureStaticData[t];
        res = list.documentType.bid

        return res;
    };

    const getVisibleList = () => {
        var res = [];
        for (let e in formdata) {
            var el = formdata[e]
            if (el.documentType == "auctionProtocol") {
                res.push(el.id);
            }
        }
        return res;
    }

    const documentTypeList = {
        commercialProposal: {
            uk_UA: "Заява на участь",
            en_US: "Bid",
        },
        qualificationDocuments: {
            uk_UA: "Документи що підтверджують кваліфікацію",
            en_US: "Qualification document",
        },
        eligibilityDocuments: {
            uk_UA: "Документи що підтверджують відповідність",
            en_US: "Eligibility document",
        },
        auctionProtocol: {
            uk_UA: "Протокол аукціону",
            en_US: "Auction protocol",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
        x_nonSanctionedStatement: {
            uk_UA: "Заява про непоширення обмежувальних заходів (санкції)",
            en_US: "Nonsanctioned statement",
        },
        x_tenderersRegisterExtract: {
            uk_UA: "Витяг з ЄДРПОУ",
            en_US: "Register extract",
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
    };

    React.useEffect(() => {
        console.log("USERBID FORM DATA IS");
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
        var url = "/api/cdb3/procedures/" + props.id + "/bid/" + props.userdata.id + "/documents";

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
            function (error) {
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
                Завантажити протокол
            </Btn>
            <Dialog maxWidth="sm" fullWidth open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Внесення змін до переліку документів заяви
                </DialogTitle>
                <DialogContent dividers>
                    <br />
                    {Object.keys(getDocTypeList()).map((index) => {
                        return (
                            <Uploader
                                key={index}
                                title={getDocTypeList()[index].uk_UA}
                                hint=""
                                required={false}
                                token={props.config.PROUSERTOCKEN}
                                group={index}
                                url={
                                    props.data.sellingMethod.indexOf("dgf") == -1
                                        ? "/api/cdb3/procedures/documents"
                                        : "/api/cdb3/procedures/documentsdgf"
                                }
                                documentType={index}
                                documentOf="bid"
                                maxSize={30000000}
                                docsorslist={docsorslist}
                                setDocSorsList={setDocSorsList}
                                docsorslistchange={docsorslistchange}
                                setDocSorsListChange={setDocSorsListChange}
                                documents={props.userdata.documents}
                                relatedVisible={getVisibleList()}
                                hidden={index != "auctionProtocol" && index != "digitalSignature"}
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
