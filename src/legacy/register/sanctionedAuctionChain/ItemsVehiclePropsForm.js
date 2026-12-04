import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

import MenuItem from "@material-ui/core/MenuItem";

import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Typography from "@material-ui/core/Typography";

import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControl from "@material-ui/core/FormControl";
import FormLabel from "@material-ui/core/FormLabel";

import Grid from "@material-ui/core/Grid";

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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.brand"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.brand"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.brand}
                    onChange={props.handleChange}
                    label="Марка транспортного засобу"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.brand
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.brand ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.model"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.model"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.model}
                    onChange={props.handleChange}
                    label="Модель транспортного засобу"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.model
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.model ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.productionYear"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.productionYear"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.productionYear}
                    onChange={props.handleChange}
                    label="Рік випуску"
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.engineCapacity"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.engineCapacity"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.engineCapacity}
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
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.engineCapacity
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.engineCapacity != 0
                            ? props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.engineCapacity
                            : ""
                    }
                    disabled={props.disabled}
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.fuelType"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.fuelType"}
                    select
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.fuelType}
                    onChange={props.handleChange}
                    label="Тип палива"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.fuelType
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.fuelType ?? ""
                    }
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.transmission"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.transmission"}
                    select
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.transmission}
                    onChange={props.handleChange}
                    label="Тип коробки передач"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.transmission
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.transmission ?? ""
                    }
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.kilometrage"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.kilometrage"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.kilometrage}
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
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.kilometrage
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.kilometrage != 0
                            ? props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.kilometrage
                            : ""
                    }
                    disabled={props.disabled}
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.configuration"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.configuration"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.configuration}
                    onChange={props.handleChange}
                    label="Комплектація"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.configuration
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.configuration ?? ""
                    }
                    disabled={props.disabled}
                />
                <br />
                <br />
                <FormControl component="fieldset">
                    <FormLabel component="legend">Потреба у ремонті</FormLabel>
                    <RadioGroup
                        row
                        name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.damagePresence"}
                        value={
                            props.formdata.initialProps[props.itemsname][props.index].itemProps.damagePresence != undefined
                                ? props.formdata.initialProps[props.itemsname][props.index].itemProps.damagePresence
                                : null
                        }
                    //onChange={handleChange}
                    >
                        <FormControlLabel
                            value={null}
                            control={<Radio />}
                            onClick={() => {
                                const name = "initialProps." + props.itemsname + "." + props.index + ".itemProps.damagePresence";
                                const updatePath = name.split(".");
                                props.setFormdata({
                                    _path: updatePath,
                                    _value: null,
                                });
                                // 🔥 очистка опису
                                const name1 = "initialProps." + props.itemsname + "." + props.index + ".itemProps.damagedDescription";
                                const updatePath1 = name1.split(".");
                                props.setFormdata({
                                    _path: updatePath1,
                                    _value: "",
                                });
                            }}
                            label="Не визначено"
                        />
                        <FormControlLabel
                            value={true}
                            control={<Radio />}
                            onClick={() => {
                                const name = "initialProps." + props.itemsname + "." + props.index + ".itemProps.damagePresence";
                                const updatePath = name.split(".");
                                props.setFormdata({
                                    _path: updatePath,
                                    _value: true,
                                });
                            }}
                            label="Так"
                        />
                        <FormControlLabel
                            value={false}
                            control={<Radio />}
                            onClick={() => {
                                const name = "initialProps." + props.itemsname + "." + props.index + ".itemProps.damagePresence";
                                const updatePath = name.split(".");
                                props.setFormdata({
                                    _path: updatePath,
                                    _value: false,
                                });
                                // 🔥 очистка опису
                                const name1 = "initialProps." + props.itemsname + "." + props.index + ".itemProps.damagedDescription";
                                const updatePath1 = name1.split(".");
                                props.setFormdata({
                                    _path: updatePath1,
                                    _value: "",
                                });
                            }}
                            label="Ні"
                        />
                    </RadioGroup>
                </FormControl>
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.damagedDescription"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.damagedDescription"}
                    value={
                        props.formdata?.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.damagedDescription || ""
                    }
                    onChange={props.handleChange}
                    label="Опис пошкоджень"
                    error={
                        props.formdata?.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.damagePresence === true &&
                        !props.formdata?.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.damagedDescription?.trim()
                    }
                    helperText={
                        props.formdata?.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.damagePresence === true &&
                            !props.formdata?.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.damagedDescription?.trim()
                            ? "Поле обов'язкове до заповнення"
                            : props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.damagedDescription ?? ""
                    }
                    disabled={
                        props.disabled ||
                        props.formdata?.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.damagePresence !== true
                    }
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.color"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.color"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.color}
                    onChange={props.handleChange}
                    label="Колір"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.color
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.color ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.identificationNumber"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.identificationNumber"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.identificationNumber}
                    onChange={props.handleChange}
                    label="Номер кузова або шасі"
                    //error={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.identificationNumber == "" ? false : true}
                    //helperText={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.identificationNumber}
                    disabled={props.disabled}
                />

                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.condition"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.condition"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.condition}
                    onChange={props.handleChange}
                    label="Технічний стан"
                    //error={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.condition == "" ? false : true}
                    //helperText={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.condition}
                    disabled={props.disabled}
                />
            </div>
        </div>
    );
}
