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

const ownershipTypeList = {
    state: {
        en_US: "State",
        uk_UA: "Державна",
    },
    private: {
        en_US: "Private",
        uk_UA: "Приватна",
    },
    municipal: {
        en_US: "municipal",
        uk_UA: "Комунальна",
    },
    compatible: {
        en_US: "compatible",
        uk_UA: "Сумісна",
    },
    unknown: {
        en_US: "Unknown",
        uk_UA: "Невідомо",
    },
};

const encumbrancesList = {
    arrest: {
        en_US: "Seizure of real estate",
        uk_UA: "Арешт нерухомого майна",
    },
    collateral: {
        en_US: "Tax lien",
        uk_UA: "Податкова застава",
    },
    restraintsOnAlienation: {
        en_US: "Prohibitions on the Disposal",
        uk_UA: "Заборона відчуження",
    },
    otherEncumbrances: {
        en_US: "Other encumbrances",
        uk_UA: "Інші обтяження",
    },
    noEncumbrances: {
        en_US: "Encumbrances absent",
        uk_UA: "Обтяження відсутні",
    },
};

export default function ROFMain(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <Typography component="p">Характеристики земельної ділянки</Typography>
            <div style={{ paddingLeft: "1em" }}>
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".landProps.landArea"}
                    name={props.itemsname + "." + props.index + ".landProps.landArea"}
                    value={
                        props.formdata[props.itemsname][props.index].landProps
                            ? props.formdata[props.itemsname][props.index].landProps.landArea
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Площа ділянки, га"
                    //error={props.formdataerrs[props.itemsname][props.index].landProps.landArea == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].landProps.landArea}
                    type="number"
                    disabled={props.disabled}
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
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".landProps.cadastralNumber"}
                    name={props.itemsname + "." + props.index + ".landProps.cadastralNumber"}
                    value={
                        props.formdata[props.itemsname][props.index].landProps
                            ? props.formdata[props.itemsname][props.index].landProps.cadastralNumber
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Кадастровий номер"
                    //error={props.formdataerrs[props.itemsname][props.index].landProps.cadastralNumber == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].landProps.cadastralNumber}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".landProps.ownershipType"}
                    name={props.itemsname + "." + props.index + ".landProps.ownershipType"}
                    value={
                        props.formdata[props.itemsname][props.index].landProps
                            ? props.formdata[props.itemsname][props.index].landProps.ownershipType
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Тип власності"
                    //error={props.formdataerrs[props.itemsname][props.index].landProps.ownershipType == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].landProps.ownershipType}
                    select
                    disabled={props.disabled}
                >
                    {Object.keys(ownershipTypeList).map((i) => {
                        return (
                            <MenuItem key={"ownershipTypeList" + i} value={i}>
                                {ownershipTypeList[i].uk_UA}
                            </MenuItem>
                        );
                    })}
                </TextField>
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".landProps.encumbrances"}
                    name={props.itemsname + "." + props.index + ".landProps.encumbrances"}
                    value={
                        props.formdata[props.itemsname][props.index].landProps
                            ? props.formdata[props.itemsname][props.index].landProps.encumbrances
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність обтяжень"
                    //error={props.formdataerrs[props.itemsname][props.index].landProps.encumbrances == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].landProps.encumbrances}
                    select
                    disabled={props.disabled}
                >
                    {Object.keys(encumbrancesList).map((i) => {
                        return (
                            <MenuItem key={"encumbrancesList" + i} value={i}>
                                {encumbrancesList[i].uk_UA}
                            </MenuItem>
                        );
                    })}
                </TextField>
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".landProps.jointOwnership"}
                    name={props.itemsname + "." + props.index + ".landProps.jointOwnership"}
                    value={
                        props.formdata[props.itemsname][props.index].landProps
                            ? props.formdata[props.itemsname][props.index].landProps.jointOwnership
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність співвласників"
                    //error={props.formdataerrs[props.itemsname][props.index].landProps.jointOwnership == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].landProps.jointOwnership}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".landProps.utilitiesAvailability"}
                    name={props.itemsname + "." + props.index + ".landProps.utilitiesAvailability"}
                    value={
                        props.formdata[props.itemsname][props.index].landProps
                            ? props.formdata[props.itemsname][props.index].landProps.utilitiesAvailability
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність інженерних мереж"
                    //error={props.formdataerrs[props.itemsname][props.index].landProps.utilitiesAvailability == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].landProps.utilitiesAvailability}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".landProps.landIntendedUse"}
                    name={props.itemsname + "." + props.index + ".landProps.landIntendedUse"}
                    value={
                        props.formdata[props.itemsname][props.index].landProps
                            ? props.formdata[props.itemsname][props.index].landProps.landIntendedUse
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Поточне використання земельної ділянки"
                    //error={props.formdataerrs[props.itemsname][props.index].landProps.landIntendedUse == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].landProps.landIntendedUse}
                    disabled={props.disabled}
                />
            </div>
        </div>
    );
}
