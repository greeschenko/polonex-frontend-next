import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../components/Btn.js";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import InputAdornment from "@material-ui/core/InputAdornment";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import MenuItem from "@material-ui/core/MenuItem";

import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";
import DocForm from "../components/DocForm.js";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "2em",
    },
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

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [init, setInit] = React.useState(0);
    const [showPreviousAuctionId, setShowPreviousAuctionId] = React.useState(false);
    const [showDiscont, setShowDiscont] = React.useState(false);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    const handleNext = (e) => {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/procedures/validate";

        console.log([props.formdata.tenderAttempts, props.formdata.previousAuctionId]);
        if (props.formdata.tenderAttempts > 1 && props.formdata.previousAuctionId == "") {
            const name = "previousAuctionId";
            const updatePath = name.split(".");
            const [key] = updatePath;

            props.setFormdataerrs({
                [key]: "Поле обовʼязкове при повторній публікації аукціону",
            });
            return false;
        }

        if (parseFloat((props.formdata.value.amount / 100).toFixed(2)) > props.formdata.minimalStep.amount) {
            const name = "minimalStep.amount";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "величина кроку аукціону має бути не менша 1% від початкової вартості лоту",
            });
            return false;
        }

        //if (Object.keys(props.userdata).length > 0) {
        //var method = "PATCH";
        //var url = "/api/cdb3/procedures/" + props.id;
        //}

        fetch(url, {
            method: method,
            body: JSON.stringify(props.formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        if (res.errors != null) {
                            console.log(res.errors);
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert("Помилка JSON: " + one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    const updatePath = one.item.split(".");

                                    if (updatePath.length === 1) {
                                        const [key] = updatePath;

                                        props.setFormdataerrs({
                                            [key]: one.msg,
                                        });
                                    }

                                    if (updatePath.length === 2) {
                                        props.setFormdataerrs({
                                            _path: updatePath,
                                            _value: one.msg,
                                        });
                                    }
                                }
                            }
                        } else {
                            console.log(res);
                            props.setFormStep("item");
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message); //=> String
            }
        );
    };

    return (
        <div className={classes.root}>
            <div>
                <Typography component="p">Документи</Typography>
                <div style={{ paddingLeft: "1em" }}>
                    <DocForm formdata={props.formdata} setFormdata={props.setFormdata} config={props.config} documentOf="object" />
                </div>
            </div>
            <br />
            <br />
            <Grid container direction="row" spacing={2}>
                <Grid item xs={6}>
                    <Btn
                        //onClick={handleNext}
                        variant="outlined"
                        color="default"
                        size="small"
                        onClick={() => {
                            props.setFormStep("currentTenant");
                        }}
                    >
                        Назад
                    </Btn>
                </Grid>
                <Grid item xs={6} className={classes.bottombtn}></Grid>
            </Grid>
        </div>
    );
}
