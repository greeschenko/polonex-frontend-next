import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import AlertDialogSlide from "./AlertDialogSlide.js";
import Btn from "./Btn.js";

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
    btn: { marginBottom: "1em" },
}));


export default function BtnWithDialog(props) {
    const classes = useStyles();
    const [confirmopen, setConfirmOpen] = React.useState(false);

    const handleConfirmOpen = () => {
        setConfirmOpen(true);
    };

    const handleConfirmAbort = () => {
        setConfirmOpen(false);
    };

    return (
        <div>
            <AlertDialogSlide
                open={confirmopen}
                handleAbort={handleConfirmAbort}
                handleConfirm={props.handleConfirm}
                msg={props.dialogtitle}
            />
            <Btn
                className={classes.btn}
                variant={props.variant}
                color={props.color}
                fullWidth={props.fullWidth}
                onClick={handleConfirmOpen}
            >
                {props.btntitle}
            </Btn>
        </div>
    );
}
