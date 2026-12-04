import React from "react";
import Button from "@material-ui/core/Button";
import { withStyles } from "@material-ui/core/styles";

const Btn = withStyles({
    root: {
        textTransform: "none",
        minWidth: "40px",
        width: "40px",
        height: "40px",
        padding: "0",
        borderRadius: "0.75em",
    },
})(Button);

export default Btn;
