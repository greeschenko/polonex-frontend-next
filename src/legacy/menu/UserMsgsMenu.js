import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Popover from "@material-ui/core/Popover";

import ClearIcon from "@material-ui/icons/Clear";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";

import Chip from "@material-ui/core/Chip";

import WarningIcon from "@material-ui/icons/Warning";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";

import Btn from "../components/Btn.js";
import BtnSquare from "../components/BtnSquare.js";

import Box from "@material-ui/core/Box";

const useStyles = makeStyles((theme) => ({
    root: {},
    listwrap: {
        maxHeight: "60vh",
        overflowY: "scroll",
        padding: "1em",
    },
    item: {
        padding: "1em",
        display: "flex",
        borderBottom: "1px solid lightgrey",
    },
    item_btns: {
        paddingLeft: "1em",
        textAlign: "center",
    },
    item_info: {
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
    },
}));

const data = [
    {
        isnew: true,
        type: "danger",
        date: "12 жовтня 2019 00:30:34",
        msg: "Ваша пропозиція очікує кінця кваліфікації переможця",
        link: "/",
    },
    {
        isnew: false,
        type: "success",
        date: "12 жовтня 2019 00:30:34",
        msg: "Ваша пропозиція очікує кінця кваліфікації переможця",
        link: "/",
    },
    {
        isnew: false,
        type: "success",
        date: "12 жовтня 2019 00:30:34",
        msg: "Ваша пропозиція очікує кінця кваліфікації переможця",
        link: "/",
    },
    {
        isnew: false,
        type: "success",
        date: "12 жовтня 2019 00:30:34",
        msg: "Ваша пропозиція очікує кінця кваліфікації переможця",
        link: "/",
    },
    {
        isnew: false,
        type: "success",
        date: "12 жовтня 2019 00:30:34",
        msg: "Ваша пропозиція очікує кінця кваліфікації переможця",
        link: "/",
    },
    {
        isnew: false,
        type: "success",
        date: "12 жовтня 2019 00:30:34",
        msg: "Ваша пропозиція очікує кінця кваліфікації переможця",
        link: "/",
    },
    {
        isnew: false,
        type: "success",
        date: "12 жовтня 2019 00:30:34",
        msg: "Ваша пропозиція очікує кінця кваліфікації переможця",
        link: "/",
    },
];

export default function UserMsgsMenu(props) {
    const classes = useStyles();
    return (
        <Popover
            //id={id}
            open={Boolean(props.anchorEl)}
            anchorEl={props.anchorEl}
            onClose={props.handleClose}
            anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
            }}
            transformOrigin={{
                vertical: "top",
                horizontal: "right",
            }}
        >
            <div className={classes.root}>
                <div className={classes.listwrap}>
                    {Object.keys(data).map((index) => {
                        return (
                            <div className={classes.item} key={index}>
                                <div className={classes.item_content}>
                                    <div className={classes.item_info}>
                                        {data[index].isnew ? (
                                            <Chip
                                                size="small"
                                                label="NEW"
                                                color="secondary"
                                            />
                                        ) : (
                                            ""
                                        )}
                                        {(data[index].type == "success" && (
                                            <CheckCircleIcon
                                                style={{
                                                    color: "lightgreen",
                                                }}
                                            />
                                        )) ||
                                            (data[index].type == "danger" && (
                                                <WarningIcon
                                                    style={{
                                                        color: "tomato",
                                                    }}
                                                />
                                            ))}
                                        <Box color="text.secondary">
                                            {data[index].date}
                                        </Box>
                                    </div>
                                    <Box color="text.primary">
                                        {data[index].msg}
                                    </Box>
                                </div>
                                <div className={classes.item_btns}>
                                    <BtnSquare
                                        size="small"
                                        type="submit"
                                        color="primary"
                                        className={classes.btn}
                                    >
                                        <ArrowForwardIcon />
                                    </BtnSquare>
                                    <BtnSquare
                                        size="small"
                                        type="submit"
                                        color="primary"
                                        className={classes.btn}
                                    >
                                        <ClearIcon />
                                    </BtnSquare>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className={classes.showallbtn}>
                    <Btn variant="contained" fullWidth>
                        Переглянути історію повідомлень
                    </Btn>
                </div>
            </div>
        </Popover>
    );
}
