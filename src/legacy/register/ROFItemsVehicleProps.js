import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

import MenuItem from "@material-ui/core/MenuItem";

import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Typography from "@material-ui/core/Typography";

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

const fuelTypeList = {
    gasoline: {
        en_US: "Gasoline",
        uk_UA: "Бензин",
    },
    diesel: {
        en_US: "Diesel",
        uk_UA: "Дизель",
    },
    naturalGas: {
        en_US: "Natural gas",
        uk_UA: "Газ",
    },
    liquefiedPetroleumGas: {
        en_US: "Liquefied petroleum gas",
        uk_UA: "Зріджений нафтовий газ",
    },
    electric: {
        en_US: "Electric",
        uk_UA: "Електро",
    },
    hybrid: {
        en_US: "Hybrid",
        uk_UA: "Гібридний",
    },
    other: {
        en_US: "Other",
        uk_UA: "Інший",
    },
};

const transmissionList = {
    manual: {
        en_US: "Manual",
        uk_UA: "Механічна",
    },
    automatic: {
        en_US: "Automatic",
        uk_UA: "Автоматична",
    },
    semiAutomatic: {
        en_US: "Semi automatic",
        uk_UA: "Напівавтоматична",
    },
    other: {
        en_US: "Other",
        uk_UA: "Інше",
    },
};

export default function ROFMain(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <Typography component="p">Специфічні поля для типу об'єкта Транспортний засіб</Typography>
            <div style={{ paddingLeft: "1em" }}>
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.brand"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.brand"}
                    value={props.formdata[props.itemsname][props.index].vehicleProps.brand}
                    onChange={props.handleChange}
                    label="Марка транспортного засобу"
                    error={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.brand == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.brand}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.model"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.model"}
                    value={props.formdata[props.itemsname][props.index].vehicleProps.model}
                    onChange={props.handleChange}
                    label="Модель транспортного засобу"
                    error={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.model == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.model}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.productionYear"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.productionYear"}
                    value={props.formdata[props.itemsname][props.index].vehicleProps.productionYear}
                    onChange={props.handleChange}
                    label="Рік випуску"
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.engineCapacity"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.engineCapacity"}
                    value={props.formdata[props.itemsname][props.index].vehicleProps.engineCapacity}
                    onChange={props.handleChange}
                    label="Об’єм двигуна, см³"
                    type="number"
                    onKeyUp={(e) => {
                        if (e.target.value == 0) {
                            e.target.select();
                        }
                    }}
                    onClick={(e) => {
                        if (e.target.value == 0) {
                            e.target.select();
                        }
                    }}
                    error={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.engineCapacity == "" ? false : true}
                    helperText={
                        props.formdataerrs[props.itemsname][props.index]?.vehicleProps.engineCapacity != 0
                            ? props.formdataerrs[props.itemsname][props.index]?.vehicleProps.engineCapacity
                            : ""
                    }
                    disabled={props.disabled}
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.fuelType"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.fuelType"}
                    select
                    value={props.formdata[props.itemsname][props.index].vehicleProps.fuelType}
                    onChange={props.handleChange}
                    label="Тип палива"
                    error={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.fuelType == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.fuelType}
                    disabled={props.disabled}
                >
                    {Object.keys(fuelTypeList).map((i) => {
                        return (
                            <MenuItem key={"fuelTypeList" + i} value={i}>
                                {fuelTypeList[i].uk_UA}
                            </MenuItem>
                        );
                    })}
                </TextField>
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.transmission"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.transmission"}
                    select
                    value={props.formdata[props.itemsname][props.index].vehicleProps.transmission}
                    onChange={props.handleChange}
                    label="Тип коробки передач"
                    error={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.transmission == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.transmission}
                    disabled={props.disabled}
                >
                    {Object.keys(transmissionList).map((i) => {
                        return (
                            <MenuItem key={"transmissionList" + i} value={i}>
                                {transmissionList[i].uk_UA}
                            </MenuItem>
                        );
                    })}
                </TextField>
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.kilometrage"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.kilometrage"}
                    value={props.formdata[props.itemsname][props.index].vehicleProps.kilometrage}
                    onChange={props.handleChange}
                    label="Пробіг, км"
                    type="number"
                    onKeyUp={(e) => {
                        if (e.target.value == 0) {
                            e.target.select();
                        }
                    }}
                    onClick={(e) => {
                        if (e.target.value == 0) {
                            e.target.select();
                        }
                    }}
                    error={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.kilometrage == "" ? false : true}
                    helperText={
                        props.formdataerrs[props.itemsname][props.index]?.vehicleProps.kilometrage != 0
                            ? props.formdataerrs[props.itemsname][props.index]?.vehicleProps.kilometrage
                            : ""
                    }
                    disabled={props.disabled}
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.configuration"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.configuration"}
                    value={props.formdata[props.itemsname][props.index].vehicleProps.configuration}
                    onChange={props.handleChange}
                    label="Комплектація"
                    error={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.configuration == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.configuration}
                    disabled={props.disabled}
                />
                <FormControlLabel
                    control={
                        <Checkbox
                            id={props.itemsname + "." + props.index + ".vehicleProps.damagePresence"}
                            name={props.itemsname + "." + props.index + ".vehicleProps.damagePresence"}
                            value={props.formdata[props.itemsname][props.index].vehicleProps.damagePresence}
                            checked={props.formdata[props.itemsname][props.index].vehicleProps.damagePresence}
                            onChange={() => {
                                const name = props.itemsname + "." + props.index + ".vehicleProps.damagePresence";
                                const updatePath = name.split(".");
                                props.setFormdata({
                                    _path: updatePath,
                                    _value: !props.formdata[props.itemsname][props.index].vehicleProps.damagePresence,
                                });
                            }}
                            color="primary"
                            disabled={props.disabled}
                        />
                    }
                    label={"Потреба у ремонті"}
                    labelPlacement="end"
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.damagedDescription"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.damagedDescription"}
                    value={props.formdata[props.itemsname][props.index].vehicleProps.damagedDescription}
                    onChange={props.handleChange}
                    label="Опис пошкоджень"
                    error={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.damagedDescription == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.damagedDescription}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.color"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.color"}
                    value={props.formdata[props.itemsname][props.index].vehicleProps.color}
                    onChange={props.handleChange}
                    label="Колір"
                    error={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.color == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.vehicleProps.color}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.identificationNumber"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.identificationNumber"}
                    value={props.formdata[props.itemsname][props.index].vehicleProps.identificationNumber}
                    onChange={props.handleChange}
                    label="Номер кузова або шасі"
                    //error={props.formdataerrs[props.itemsname][props.index].vehicleProps.identificationNumber == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].vehicleProps.identificationNumber}
                    disabled={props.disabled}
                />

                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".vehicleProps.condition"}
                    name={props.itemsname + "." + props.index + ".vehicleProps.condition"}
                    value={props.formdata[props.itemsname][props.index].vehicleProps.condition}
                    onChange={props.handleChange}
                    label="Технічний стан"
                    //error={props.formdataerrs[props.itemsname][props.index].vehicleProps.condition == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].vehicleProps.condition}
                    disabled={props.disabled}
                />
            </div>
        </div>
    );
}
