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

export default function DisqualifyForm(props) {
    const classes = useStyles();
    const [dialogopen, setDialogopen] = React.useState(false);
    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);
    const [formdata, setFormdata] = React.useState([]);

    const [terminationReason, setTerminationReason] = React.useState("");
    const [terminationReasonError, setTerminationReasonError] = React.useState("");

    const documentTypeList = {
        rejectionProtocol: {
            uk_UA: "Протокол відхилення",
            en_US: "Rejection protocol",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const terminationReasonList = {
        1: {
            en_US: "Refusal or non-signing of the protocol",
            uk_UA: "Відмовився від підписання протоколу",
        },
        2: {
            en_US: "Refusal or non-signing of the contract",
            uk_UA: "Невідповідність встановленим вимогам",
        },
        3: {
            en_US: "Refusal or non-signing of the contract",
            uk_UA: "Відмовився від підписання договору купівлі-продажу лота",
        },
        4: {
            en_US: "Violation signing the contract deadline",
            uk_UA: "Не підписав договір купівлі-продажу лота в установлений строк",
        },
        5: {
            en_US: "Violation of the prepayment deadline",
            uk_UA: "Вчасно не здійснив передоплату за договором купівлі-продажу лота",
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

    const handleChange = (e) => {
        setTerminationReasonError("");
        setTerminationReason(e.target.value);
    };

    function handleDialogClose(e) {
        setDialogopen(false);
    }

    function handleSave(e) {
        e.preventDefault();
        var method = "PUT";
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + props.aid + "/documents";
        var method1 = "PATCH";
        var url1 = "/api/cdb3/procedures/" + props.id + "/award/" + props.aid + "/disqualify";
        var method2 = "PATCH";
        var url2 = "/api/cdb3/procedures/" + props.id + "/award/" + props.aid + "/status";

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
                if (response.status === 200) {
                    response.json().then(function (res) {
                        if (res.errors != null) {
                            props.setOpenLoader(false);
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
                            fetch(url2, {
                                method: method2,
                                body: JSON.stringify({
                                    status: "cancelled",
                                }),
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
                                                setDialogopen(false);
                                                props.DoUpdate();
                                                alert("Переможця відхилено");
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
                color="secondary"
                fullWidth
            >
                Відхилити учасника
            </Btn>
            <Dialog maxWidth="sm" fullWidth open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Внесення інформації щодо відхилення учасника
                </DialogTitle>
                <DialogContent dividers>
                    {/*<TextField
                        //id="outlined-multiline-flexible"
                        label="Причина дискваліфікації/відмови учаснику"
                        className={classes.input}
                        multiline
                        rows={3}
                        fullWidth
                        required
                        size="small"
                        name="terminationReason"
                        value={terminationReason}
                        onChange={handleChange}
                        error={terminationReasonError == "" ? false : true}
                        helperText={terminationReasonError}
                        variant="outlined"
                    />*/}
                    {Object.keys(documentTypeList).map((index) => {
                        return (
                            <Uploader
                                key={index}
                                title={documentTypeList[index].uk_UA}
                                hidden={index == "auctionProtocol" || index == "digitalSignature"}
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
