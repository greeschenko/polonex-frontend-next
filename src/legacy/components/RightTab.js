import React from "react";
import Tab from "@material-ui/core/Tab";
import { withStyles } from "@material-ui/core/styles";

const RightTab = withStyles({
    root: {
        minWidth: "100%",
    },
    wrapper: {
        alignItems: "flex-start",
        textTransform: "none",
        padding: "0 1em",
    },
})(Tab);

export default RightTab;
