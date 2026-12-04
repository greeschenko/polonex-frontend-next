import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import Avatar from "@material-ui/core/Avatar";
import Divider from "@material-ui/core/Divider";
import Drawer from "@material-ui/core/Drawer";

import Button from "@material-ui/core/Button";
import IconButton from "@material-ui/core/IconButton";
import Badge from "@material-ui/core/Badge";
import EmailIcon from "@material-ui/icons/Email";
import KeyboardArrowDownIcon from "@material-ui/icons/KeyboardArrowDown";

import UserMenu from "../menu/UserMenu.js";

const drawerWidth = "25vw";

const useStyles = makeStyles((theme) => ({
    drawer: {
        width: drawerWidth,
        flexShrink: 0,
    },
    drawerPaper: {
        width: drawerWidth,
        backgroundColor: "#f5f6fa",
        padding: "0 2em",
    },
    small: {
        width: theme.spacing(3),
        height: theme.spacing(3),
        marginRight: "0.5em",
    },
    avatarwrap: {
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
        marginBottom: "2em",
        justifyContent: "space-between",
    },
}));

export default function MyStepper(props) {
    const classes = useStyles();

    return (
        <Drawer
            className={classes.drawer}
            variant="persistent"
            anchor="right"
            open={true}
            classes={{
                paper: classes.drawerPaper,
            }}
        >
            <UserMenu setPage={props.setPage} setIsGuest={props.setIsGuest} />
            {props.content}
        </Drawer>
    );
}
