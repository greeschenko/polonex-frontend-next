import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";

import MenuItem from "@material-ui/core/MenuItem";

import Typography from "@material-ui/core/Typography";
import BtnSquare from "../../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { TimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import ClearIcon from "@material-ui/icons/Clear";
import { IconButton } from "@material-ui/core";

const useStyles = makeStyles((theme) => ({
    root: { marginTop: "2em" },
    bottombtn: {
        paddingTop: "2em",
        textAlign: "right",
    },
    formControl: {
        margin: theme.spacing(1),
    },
}));

const weekdayList = {
    "": "Не вказано",
    Понеділок: "Понеділок",
    Вівторок: "Вівторок",
    Середа: "Середа",
    Четвер: "Четвер",
    "П'ятниця": "П'ятниця",
    Субота: "Субота",
    Неділя: "Неділя",
};

export default function ROFMain(props) {
    const classes = useStyles();

    //const [selectedDate, setSelectedDate] = React.useState(null);

    const handleAddItem = () => {
        const sorsitem = props.initialState.schedule.period[0].weekdays[0];
        const name = "schedule.period." + props.index + ".weekdays";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.schedule.period[props.index].weekdays.concat(sorsitem),
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: props.formdataerrs.schedule.period[props.index].weekdays.concat(sorsitem),
        });
    };

    const handleDeleteItem = (index) => {
        var sorsitem = [];
        var sorsitemerrs = [];

        Object.keys(props.formdata.schedule.period[props.index].weekdays).map((i) => {
            if (index != i) {
                sorsitem.push(props.formdata.schedule.period[props.index].weekdays[i]);
            }
        });

        Object.keys(props.formdataerrs.schedule.period).map((i) => {
            if (index != i) {
                sorsitemerrs.push(props.formdataerrs.schedule.period[props.index].weekdays[i]);
            }
        });

        const name = "schedule.period." + props.index + ".weekdays";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: sorsitem,
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: sorsitemerrs,
        });
    };

    return (
        <div className={classes.root}>
            <div>
                <Grid container spacing={4} justify="flex-start" alignItems="center">
                    <Grid sm={10} item>
                        <Typography variant="subtitle1" gutterBottom>
                            Дні тижня
                        </Typography>
                    </Grid>
                    <Grid sm={2} item style={{ textAlign: "right" }}>
                        <BtnSquare
                            size="small"
                            type="submit"
                            variant="outlined"
                            color="primary"
                            style={{ marginRight: "0.5em" }}
                            onClick={handleAddItem}
                        >
                            <AddIcon />
                        </BtnSquare>
                    </Grid>
                </Grid>
                <div style={{ paddingLeft: "1em" }}>
                    {Object.keys(props.formdata.schedule.period[props.index].weekdays).map((index) => {
                        return (
                            <div key={index}>
                                <Grid container spacing={4} justify="flex-start" alignItems="center">
                                    <Grid item>
                                        <Typography variant="body1">день №{Number(index) + 1}</Typography>
                                    </Grid>
                                    <Grid item>
                                        {index > 0 ? (
                                            <BtnSquare
                                                size="small"
                                                type="submit"
                                                variant="outlined"
                                                color="secondary"
                                                style={{ marginRight: "0.5em" }}
                                                onClick={handleDeleteItem.bind(this, index)}
                                            >
                                                <CloseIcon />
                                            </BtnSquare>
                                        ) : (
                                            ""
                                        )}
                                    </Grid>
                                </Grid>
                                <Grid container spacing={4} justify="flex-start" alignItems="center">
                                    <Grid sm={4} item>
                                        <TextField
                                            margin="normal"
                                            type="time"
                                            fullWidth
                                            id={"schedule.period." + props.index + ".weekdays." + index + ".startTime"}
                                            name={"schedule.period." + props.index + ".weekdays." + index + ".startTime"}
                                            value={
                                                props.formdata.schedule.period[props.index].weekdays[index].startTime &&
                                                props.formdata.schedule.period[props.index].weekdays[index].startTime != ""
                                                    ? props.formdata.schedule.period[props.index].weekdays[index].startTime
                                                    : null
                                            }
                                            onChange={props.handleChange}
                                            label="Початок"
                                            InputLabelProps={{
                                                shrink: true,
                                            }}
                                            //error={
                                            //props.formdataerrs.schedule.period[props.index].weekdays[index].startTime == ""
                                            //? false
                                            //: true
                                            //}
                                            //helperText={
                                            //props.formdataerrs.schedule.period[props.index].weekdays[index].startTime
                                            //}
                                        />
                                    </Grid>
                                    <Grid sm={4} item>
                                        <TextField
                                            margin="normal"
                                            type="time"
                                            fullWidth
                                            id={"schedule.period." + props.index + ".weekdays." + index + ".endTime"}
                                            name={"schedule.period." + props.index + ".weekdays." + index + ".endTime"}
                                            value={
                                                props.formdata.schedule.period[props.index].weekdays[index].endTime &&
                                                props.formdata.schedule.period[props.index].weekdays[index].endTime != ""
                                                    ? props.formdata.schedule.period[props.index].weekdays[index].endTime
                                                    : null
                                            }
                                            onChange={props.handleChange}
                                            label="Кінець"
                                            InputLabelProps={{
                                                shrink: true,
                                            }}
                                            //error={
                                            //props.formdataerrs.schedule.period[props.index].weekdays[index].endTime == ""
                                            //? false
                                            //: true
                                            //}
                                            //helperText={props.formdataerrs.schedule.period[props.index].weekdays[index].endTime}
                                        />
                                    </Grid>
                                    <Grid sm={4} item>
                                        <TextField
                                            margin="normal"
                                            fullWidth
                                            id={"schedule.period." + props.index + ".weekdays." + index + ".weekday.uk_UA"}
                                            name={"schedule.period." + props.index + ".weekdays." + index + ".weekday.uk_UA"}
                                            value={
                                                props.formdata.schedule.period[props.index].weekdays[index].weekday.uk_UA &&
                                                props.formdata.schedule.period[props.index].weekdays[index].weekday.uk_UA != ""
                                                    ? props.formdata.schedule.period[props.index].weekdays[index].weekday.uk_UA
                                                    : null
                                            }
                                            onChange={props.handleChange}
                                            label="День тижня"
                                            InputLabelProps={{
                                                shrink: true,
                                            }}
                                            //error={
                                            //props.formdataerrs.schedule.period[props.index].weekdays[index].weekday.uk_UA ==
                                            //""
                                            //? false
                                            //: true
                                            //}
                                            //helperText={
                                            //props.formdataerrs.schedule.period[props.index].weekdays[index].weekday.uk_UA
                                            //}
                                            select
                                        >
                                            {Object.keys(weekdayList).map((index) => {
                                                return (
                                                    <MenuItem key={index} value={index}>
                                                        {weekdayList[index]}
                                                    </MenuItem>
                                                );
                                            })}
                                        </TextField>
                                    </Grid>
                                </Grid>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
