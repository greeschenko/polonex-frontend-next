import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import Box from "@material-ui/core/Box";

import FlagOutlinedIcon from "@material-ui/icons/FlagOutlined";

import Btn from "../components/Btn.js";
import ArrowForwardOutlinedIcon from "@material-ui/icons/ArrowForwardOutlined";

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
        padding: "2em 0",
    },
    number: {
        display: "flex",
        paddingBottom: "1em",
        paddingLeft: "1em",
    },
    listitem: {
        display: "flex",
        borderBottom: "1px solid #ccc",
        "& > *": {
            margin: theme.spacing(1),
        },
    },
}));

const data = {
    number: "вчетверте",
    list: [
        {
            number: "Вперше",
            date: "12 Вересня 2019",
            price: "2 176 789.00",
            src: "#",
        },
        {
            number: "Вдруге",
            date: "12 Вересня 2019",
            price: "2 176 789.00",
            src: "#",
        },
        {
            number: "Втретє",
            date: "12 Вересня 2019",
            price: "2 176 789.00",
            src: "#",
        },
    ],
};

export default function Info() {
    const classes = useStyles();
    return (
        <div className={classes.root}>
            <div className={classes.number}>
                <Box color="text.primary" style={{ marginRight: "1em" }}>
                    Лот публікується
                </Box>
                <Box color="text.secondary">{data.number}</Box>
            </div>
            <div className={classes.listwrap}>
                {Object.keys(data.list).map((index) => {
                    return (
                        <div className={classes.listitem} key={index}>
                            <div>
                                <FlagOutlinedIcon color="primary" />
                            </div>
                            <div>{data.list[index].number}</div>
                            <div>{data.list[index].date}</div>
                            <div style={{ flexGrow: 1 }}>
                                {data.list[index].price}
                            </div>
                            <div>
                                <Btn
                                    variant="outlined"
                                    color="primary"
                                    endIcon={<ArrowForwardOutlinedIcon />}
                                >
                                    Переглянути
                                </Btn>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
