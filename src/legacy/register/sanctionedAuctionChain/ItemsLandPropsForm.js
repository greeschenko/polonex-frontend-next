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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landArea"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landArea"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.landArea
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Площа ділянки, га"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landArea
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landArea ?? ""
                    }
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.cadastralNumber"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.cadastralNumber"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.cadastralNumber
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Кадастровий номер"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.cadastralNumber
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.cadastralNumber ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.ownershipType"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.ownershipType"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.ownershipType
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Тип власності"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.ownershipType
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.ownershipType ?? ""
                    }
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.encumbrances"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.encumbrances"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.encumbrances
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність обтяжень"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.encumbrances
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.encumbrances ?? ""
                    }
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.jointOwnership"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.jointOwnership"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.jointOwnership
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність співвласників"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.jointOwnership
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.jointOwnership ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.utilitiesAvailability"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.utilitiesAvailability"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.utilitiesAvailability
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність інженерних мереж"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.utilitiesAvailability
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.utilitiesAvailability ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landIntendedUse"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landIntendedUse"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.landIntendedUse
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Поточне використання земельної ділянки"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landIntendedUse
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landIntendedUse ?? ""
                    }
                    disabled={props.disabled}
                />
            </div>
        </div>
    );
}
