import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import BtnSquare from "../../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import MenuItem from "@material-ui/core/MenuItem";
import InputAdornment from "@material-ui/core/InputAdornment";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";

import MapSelect from "../../components/MapSelect.js";

import ROFItemsJpcProps from "../../register/ROFItemsJpcProps.js";
import ROFItemsReProps from "../../register/ROFItemsReProps.js";
import ROFItemsVehicleProps from "../../register/ROFItemsVehicleProps.js";

import TreeSelect from "../../components/TreeSelect.js";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

const useStyles = makeStyles((theme) => ({
    root: {
        paddingTop: "2em",
    },
    bottombtn: {
        paddingTop: "2em",
    },
    addbtn: {
        paddingTop: "2em",
    },
}));

export default function ArrestsForm(props) {
    const classes = useStyles();

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [iserror, setIsError] = React.useState(props.formdata.items.length);

    React.useEffect(() => {
        if (iserror == 0) {
            props.setDisabledBtn(false);
            props.setFormStep("accounts");
            setTimeout(function() {
                window.scrollTo(0, 0);
            }, 500);
        }
    }, [iserror]);

    const setOneData = (name, value) => {
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: value,
        });
    };

    const handleClassificatorChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "items." + index + ".additionalClassifications.0.id";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[0],
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: "",
        });

        const name1 = "items." + index + ".additionalClassifications." + 0 + ".scheme";
        const updatePath1 = name1.split(".");

        props.setFormdata({
            _path: updatePath1,
            _value: "kvtspz",
        });
    };

    const handleRegionChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "items." + index + ".address.region.uk_UA";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[1],
        });
    };

    const handleAddressIDChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "items." + index + ".address.addressID.id";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[0],
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: "",
        });
    };

    const handleAddACItem = () => {
        const sorsitem = props.initialState.items[0].additionalClassifications[1];
        const name = "items.0.additionalClassifications";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.items[0].additionalClassifications.concat(sorsitem),
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: props.formdataerrs.items[0].additionalClassifications.concat(sorsitem),
        });
    };

    const handleDeleteACItem = (index) => {
        var sorsitem = JSON.parse(JSON.stringify(props.formdata.items[0].additionalClassifications));
        sorsitem.splice(index, 1);
        const name = "items.0.additionalClassifications";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: sorsitem,
        });
    };

    const handleAddItem = () => {
        const sorsitem = props.initialState.arrests[0];
        const name = "arrests";
        const updatePath = name.split(".");

        const [key] = updatePath;

        props.setFormdata({
            [key]: props.formdata.arrests.concat(sorsitem),
        });

        props.setFormdataerrs({
            [key]: props.formdataerrs.arrests.concat(sorsitem),
        });
    };

    const handleDeleteItem = (index) => {
        var sorsitem = JSON.parse(JSON.stringify(props.formdata.arrests));
        sorsitem.splice(index, 1);
        const name = "arrests";
        const updatePath = name.split(".");

        const [key] = updatePath;

        props.setFormdata({
            [key]: sorsitem,
        });
    };

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        Object.keys(props.formdata.items).map((index) => {
            var requiredList = [
                "arrests." + index + ".statementID",
            ];

            for (var prop in requiredList) {
                var e = requiredList[prop];
                var v = e.split(".").reduce((o, i) => o[i], props.formdata);
                if (v == "") {
                    var updatePath = e.split(".");

                    if (updatePath.length === 1) {
                        const [key] = updatePath;

                        props.setFormdataerrs({
                            [key]: "Поле обовʼязкове для заповнення",
                        });
                    }

                    if (updatePath.length >= 2) {
                        props.setFormdataerrs({
                            _path: updatePath,
                            _value: "Поле обовʼязкове для заповнення",
                        });
                    }
                    haserr = true;
                }
            }

            var re = /^[0-9]+$/;

            if (!re.test(props.formdata.arrests[index].statementID)) {
                const name = "arrests." + index + ".statementID";
                const updatePath = name.split(".");

                props.setFormdataerrs({
                    _path: updatePath,
                    _value: "Значення має складатися виключно з цифр",
                });
                haserr = true;
            }
        });

        if (haserr) {
            return false;
        }

        /*Object.keys(props.formdata.items).map((index) => {
            setIsError(iserror - 1);
        });*/

        props.setDisabledBtn(false);
        props.setFormStep(props.next);
        setTimeout(function() {
            window.scrollTo(0, 0);
        }, 500);
    };

    return (
        <div className={classes.root}>
            {Object.keys(props.formdata.arrests).map((index) => {
                return (
                    <div key={index}>
                        {
                            <Grid container spacing={4} justify="flex-start" alignItems="center">
                                <Grid item>
                                    <Typography variant="body1">Виконавче впровадження №{Number(index) + 1}</Typography>
                                </Grid>
                                <Grid item>
                                    <BtnSquare
                                        size="small"
                                        type="submit"
                                        variant="outlined"
                                        color="primary"
                                        style={{ marginRight: "0.5em" }}
                                        onClick={handleAddItem}
                                        disabled={props.disabled}
                                    >
                                        <AddIcon />
                                    </BtnSquare>
                                    {index > 0 || props.formdata.arrests.length > 1 ? (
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
                        }
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id={"arrests." + index + ".statementID"}
                            name={"arrests." + index + ".statementID"}
                            value={props.formdata.arrests[index].statementID}
                            onChange={props.handleChange}
                            label="Номер виконавчого провадження"
                            error={props.formdataerrs.arrests[index]?.statementID}
                            helperText={props.formdataerrs.arrests[index]?.statementID}
                            disabled={props.disabled}
                        />
                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                            <DateTimePicker
                                margin="normal"
                                label="Дата виконавчого провадження"
                                fullWidth
                                ampm={false}
                                autoOk={true}
                                //inputVariant="outlined"
                                //value={null}
                                value={
                                    props.formdata.arrests[index].restrictionDate != ""
                                        ? props.formdata.arrests[index].restrictionDate
                                        : null

                                }
                                onChange={(date) => {
                                    const name = "arrests." + index + ".restrictionDate";

                                    console.log(date);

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
                                format="yyyy/MM/dd HH:mm"
                                cancelLabel="Відміна"
                                error={props.formdataerrs.arrests[index]?.restrictionDate}
                                helperText={props.formdataerrs.arrests[index]?.restrictionDate}
                            />
                        </MuiPickersUtilsProvider>
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"arrests." + index + ".restrictionOrganization"}

                            name={"arrests." + index + ".restrictionOrganization"}
                            value={props.formdata.arrests[index].restrictionOrganization}
                            onChange={props.handleChange}
                            label="Орган що видав"
                            error={props.formdataerrs.arrests[index]?.restrictionOrganization}
                            helperText={props.formdataerrs.arrests[index]?.restrictionOrganization}
                            disabled={props.disabled}
                        />
                        <FormControlLabel
                            value={props.formdata.arrests[index].isRemovable}
                            control={
                                <Checkbox
                                    id={"arrests." + index + ".isRemovable"}
                                    name={"arrests." + index + ".isRemovable"}
                                    value={props.formdata.arrests[index].isRemovable}
                                    checked={props.formdata.arrests[index].isRemovable}
                                    onChange={() => {
                                        const name = "arrests." + index + ".isRemovable";
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata.arrests[index].isRemovable,
                                        });
                                    }}
                                    color="primary"
                                />
                            }
                            label="Арешт може бути знятий після продажу виконавцем"
                            labelPlacement="end"
                        />
                    </div>
                );
            })}
            <div className={classes.bottombtn}>
                <Grid container spacing={4} justify="flex-start" alignItems="center">
                    <Grid xs={6} item>
                        <Btn
                            onClick={() => {
                                props.setFormStep(props.prev);
                                setTimeout(function() {
                                    window.scrollTo(0, 0);
                                }, 500);
                            }}
                            variant="outlined"
                            color="default"
                        >
                            Назад
                        </Btn>
                    </Grid>
                    <Grid xs={6} item style={{ textAlign: "right" }}>
                        <Btn onClick={handleNext} variant="outlined" color="default">
                            Далі
                        </Btn>
                    </Grid>
                </Grid>
            </div>
        </div>
    );
}
