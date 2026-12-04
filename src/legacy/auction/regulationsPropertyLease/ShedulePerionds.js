import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import Typography from "@material-ui/core/Typography";
import BtnSquare from "../../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";

import SheduleWeekdays from "./SheduleWeekdays.js";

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

export default function ROFMain(props) {
    const classes = useStyles();

    //const [selectedDate, setSelectedDate] = React.useState(null);

    const handleAddItem = () => {
        const sorsitem = props.initialState.schedule.period[0];
        const name = "schedule.period";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.schedule.period.concat(sorsitem),
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: props.formdataerrs.schedule.period.concat(sorsitem),
        });
    };

    const handleDeleteItem = (index) => {
        var sorsitem = [];
        var sorsitemerrs = [];

        Object.keys(props.formdata.schedule.period).map((i) => {
            if (index != i) {
                sorsitem.push(props.formdata.schedule.period[i]);
            }
        });

        Object.keys(props.formdataerrs.schedule.period).map((i) => {
            if (index != i) {
                sorsitemerrs.push(props.formdataerrs.schedule.period[i]);
            }
        });

        const name = "schedule.period";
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
                            Періоди дії графіку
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
                    {Object.keys(props.formdata.schedule.period).map((index) => {
                        return (
                            <div key={index}>
                                <Grid container spacing={4} justify="flex-start" alignItems="center">
                                    <Grid item>
                                        <Typography variant="body1">Період №{Number(index) + 1}</Typography>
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
                                    <Grid sm={6} item>
                                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                            <DateTimePicker
                                                margin="normal"
                                                label="Дата початку"
                                                fullWidth
                                                ampm={false}
                                                autoOk={true}
                                                //inputVariant="outlined"
                                                //value={null}
                                                value={
                                                    props.formdata.schedule.period[index].startDate &&
                                                    props.formdata.schedule.period[index].startDate != ""
                                                        ? props.formdata.schedule.period[index].startDate
                                                        : null
                                                }
                                                onChange={(date) => {
                                                    const name = "schedule.period." + index + ".startDate";

                                                    const updatePath = name.split(".");

                                                    props.setFormdata({
                                                        _path: updatePath,
                                                        _value: date.toISOString(),
                                                    });

                                                    props.setFormdataerrs({
                                                        _path: updatePath,
                                                        _value: "",
                                                    });
                                                }}
                                                InputProps={{
                                                    endAdornment: (
                                                        <IconButton
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                const name = "schedule.period." + index + ".startDate";

                                                                const updatePath = name.split(".");

                                                                props.setFormdata({
                                                                    _path: updatePath,
                                                                    _value: "",
                                                                });

                                                                props.setFormdataerrs({
                                                                    _path: updatePath,
                                                                    _value: "",
                                                                });
                                                            }}
                                                        >
                                                            <ClearIcon />
                                                        </IconButton>
                                                    ),
                                                }}
                                                format="yyyy/MM/dd HH:mm"
                                                cancelLabel="Відміна"
                                                //error={props.formdataerrs.schedule.period[index].startDate == "" ? false : true}
                                                //helperText={props.formdataerrs.schedule.period[index].startDate}
                                            />
                                        </MuiPickersUtilsProvider>
                                    </Grid>
                                    <Grid sm={6} item>
                                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                                            <DateTimePicker
                                                margin="normal"
                                                label="Дата завершення"
                                                fullWidth
                                                ampm={false}
                                                autoOk={true}
                                                //inputVariant="outlined"
                                                //value={null}
                                                value={
                                                    props.formdata.schedule.period[index].endDate &&
                                                    props.formdata.schedule.period[index].endDate != ""
                                                        ? props.formdata.schedule.period[index].endDate
                                                        : null
                                                }
                                                onChange={(date) => {
                                                    const name = "schedule.period." + index + ".endDate";

                                                    const updatePath = name.split(".");

                                                    props.setFormdata({
                                                        _path: updatePath,
                                                        _value: date.toISOString(),
                                                    });

                                                    props.setFormdataerrs({
                                                        _path: updatePath,
                                                        _value: "",
                                                    });
                                                }}
                                                InputProps={{
                                                    endAdornment: (
                                                        <IconButton
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                const name = "schedule.period." + index + ".endDate";

                                                                const updatePath = name.split(".");

                                                                props.setFormdata({
                                                                    _path: updatePath,
                                                                    _value: "",
                                                                });

                                                                props.setFormdataerrs({
                                                                    _path: updatePath,
                                                                    _value: "",
                                                                });
                                                            }}
                                                        >
                                                            <ClearIcon />
                                                        </IconButton>
                                                    ),
                                                }}
                                                format="yyyy/MM/dd HH:mm"
                                                cancelLabel="Відміна"
                                                //error={props.formdataerrs.schedule.period[index].endDate == "" ? false : true}
                                                //helperText={props.formdataerrs.schedule.period[index].endDate}
                                            />
                                        </MuiPickersUtilsProvider>
                                    </Grid>
                                </Grid>
                                <SheduleWeekdays
                                    formdata={props.formdata}
                                    formdataerrs={props.formdataerrs}
                                    setFormdata={props.setFormdata}
                                    setFormdataerrs={props.setFormdataerrs}
                                    initialState={props.initialState}
                                    handleChange={props.handleChange}
                                    index={index}
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
