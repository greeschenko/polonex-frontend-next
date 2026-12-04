import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import Typography from "@material-ui/core/Typography";

import Paper from "@material-ui/core/Paper";

import Btn from "../components/Btn.js";
import DoneIcon from "@material-ui/icons/Done";

import Grid from "@material-ui/core/Grid";

import ViewDocs from "./ViewDocs.js";
import InfoDocsHistory from "./InfoDocsHistory.js";
import DefList from "../components/DefList.js";

const useStyles = makeStyles((theme) => ({
    root: {},
}));

const hoursByList = {
    day: "на день",
    week: "на тиждень",
    month: "на місяць",
};

const daysByList = {
    week: "на тиждень",
    month: "на місяць",
};

const DateFormater = (date) => {
    var res = "";
    if (date) {
        var start = new Date(date);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return res;
};

function SchedulePeriodFormater(props) {
    if (props.data && props.data.length > 0) {
        return (
            <div>
                {Object.keys(props.data).map((index) => {
                    return (
                        <div>
                            <div>
                                {props.data[index].startDate && props.data[index].endDate
                                    ? DateFormater(props.data[index].startDate) + " - " + DateFormater(props.data[index].endDate)
                                    : ""}
                            </div>
                            {props.data[index].weekdays ? (
                                <div>
                                    {Object.keys(props.data[index].weekdays).map((i) => {
                                        return (
                                            <div>
                                                {props.data[index].weekdays[i].startTime +
                                                    " - " +
                                                    props.data[index].weekdays[i].endTime +
                                                    " (" +
                                                    props.data[index].weekdays[i].weekday.uk_UA +
                                                    ")"}
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                ""
                            )}
                        </div>
                    );
                })}
            </div>
        );
    } else {
        return "";
    }
}

export default function InfoRules(props) {
    const classes = useStyles();
    return (
        <div className={classes.root}>
            <DefList
                data={[
                    {
                        name: "Графік по годинам",
                        value:
                            props.data.schedule && props.data.schedule.hoursBy
                                ? props.data.schedule.hoursBy.value + " годин " + hoursByList[props.data.schedule.hoursBy.by]
                                : "",
                        hint: "",
                    },
                    {
                        name: "Графік по дням",
                        value:
                            props.data.schedule && props.data.schedule.daysBy
                                ? props.data.schedule.daysBy.value + " днів " + daysByList[props.data.schedule.daysBy.by]
                                : "",
                        hint: "",
                    },
                    {
                        name: "Період дії графіку",
                        value: props.data.schedule ? <SchedulePeriodFormater data={props.data.schedule.period} /> : "",
                        hint: "",
                    },
                    {
                        name: "Інший графік використання",
                        value: props.data.schedule ? props.data.schedule.other : "",
                        hint: "",
                    },
                ]}
            />
        </div>
    );
}
