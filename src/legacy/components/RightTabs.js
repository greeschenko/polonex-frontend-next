import React from "react";
import Tabs from "@material-ui/core/Tabs";
import { withStyles } from "@material-ui/core/styles";

const RightTabs = withStyles({
    root: {},
    indicator: {
        left: "0 !important",
    },
})(Tabs);

export default RightTabs;
