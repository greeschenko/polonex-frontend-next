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
import ViewDocsOne from "./ViewDocsOne.js";
import InfoDocsHistory from "./InfoDocsHistory.js";
import ViewDocs from "./ViewDocs.js";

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
    const [docList, setDocList] = React.useState({});
    const [doclistchange, setStatuschange] = React.useState("");
    const [dialogopen, setDialogopen] = React.useState(false);

    React.useEffect(() => {
        console.log("USERDATA IS");
        console.log(props.userdata);
    }, [props.userdata]);

    function handleDialogClose(e) {
        setDialogopen(false);
    }

    React.useEffect(() => {
        const typeList = [
            "renewables",
            "subsoil-english",
            "subsoil-dutch",
            "timber-english",
            "timber-multiAwards",
            "railwayCargo-english",
            "railwayCargo-dutch",
            "dgf-english",
            "dgf-dutch",
            "basicSell-english",
            "basicSell-dutch",
            "basicSell-withoutAuction",
            "legitimatePropertyLease-english",
            "legitimatePropertyLease-dutch",
            "legitimatePropertyLease-priorityEnglish",
            "landArrested-english",
            "landArrested-withoutAuction",
            "landArrested-priorityEnglish",
            "landRental-english",
            "landSell-english",
            "landSell-priorityEnglish",
            "arrestedAssets-english",
            "alienation-english",
            "commercialSell-english",
            "commercialSell-dutch",
            "commercialSell-priorityEnglish",
            "bankRuptcy-english",
            "bankRuptcy-dutch",
            "bankRuptcy-withoutAuction",
            "simpleSell-withoutAuction",
            "regulationsPropertyLease-english",
            "regulationsPropertyLease-dutch",
            "commercialPropertyLease-english",
            "commercialPropertyLease-dutch",
            "smallPrivatization-english",
            "smallPrivatization-dutch",
            "largePrivatization-english",
            "armaProperty-english",
            "armaProperty-dutch",
            "sanctionedAssets-english",
            "sanctionedAssets-dutch",
        ];

        typeList.map((index) => {
            if (props.data.sellingMethod.indexOf(index) != -1) {
                fetch("https://procedure-sandbox.prozorro.sale/api/legal_names/" + index, {
                    method: "GET",
                    //body: JSON.stringify(a),
                    headers: {
                        "Content-Type": "application/json",
                        //"Authorization": "Bearer " + props.app.state.userdata.token
                    },
                    credentials: "same-origin",
                }).then(
                    function(response) {
                        if (response.status === 200) {
                            response.json().then(function(res) {
                                setDocList(res.documentType.bid);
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
        });
    }, [doclistchange]);

    return (
        <div className={classes.root}>
            <Btn
                onClick={() => {
                    setDialogopen(true);
                }}
                variant="outlined"
                color="default"
                fullWidth
            >
                Документи пропозиції
            </Btn>
            <Dialog fullWidth={true} maxWidth="sm" open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Документи пропозиції
                </DialogTitle>
                <DialogContent dividers>
                    <ViewDocs
                        aid={props.id}
                        config={props.config}
                        documents={props.userdata.documents}
                        typeList={docList}
                    />
                    <InfoDocsHistory
                        typeList={docList}
                        setOpenLoader={props.setOpenLoader}
                        token={props.config.PROUSERTOCKEN}
                        url={"/api/cdb3/procedures/" + props.id + "/bid/" + props.userdata.id + "/documents/history/private"}
                    />
                </DialogContent>
            </Dialog>
        </div>
    );
}
