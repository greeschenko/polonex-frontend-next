import React from "react";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import DialogContentText from "@material-ui/core/DialogContentText";
import Slide from "@material-ui/core/Slide";

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="down" ref={ref} {...props} />;
});

export default function LandAreaConfirmDialog(props) {
    return (
        <div>
            <Dialog
                open={props.open}
                TransitionComponent={Transition}
                keepMounted
                onClose={props.onFix}
                aria-labelledby="land-area-confirm-dialog-title"
                aria-describedby="land-area-confirm-dialog-description"
            >
                <DialogTitle id="land-area-confirm-dialog-title">Ви вказуєте площу земельної ділянки більше 1000 гектарів.</DialogTitle>
                <DialogContent>
                    <DialogContentText id="land-area-confirm-dialog-description"></DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={props.onFix} color="primary">
                        Виправити площу
                    </Button>
                    <Button onClick={props.onConfirm} color="primary">
                        Підтвердити
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
}