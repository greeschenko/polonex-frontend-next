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
            <Typography component="p">Специфічні поля для типу об'єкта ЄМК</Typography>
            <div style={{ paddingLeft: "1em" }}>
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.quantityAndNomenclature"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.quantityAndNomenclature"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.quantityAndNomenclature}
                    onChange={props.handleChange}
                    label="Обсяг та основна номенклатура продукції (робіт, послуг), у тому числі експортної"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.quantityAndNomenclature
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.quantityAndNomenclature ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.workplacesQuantity"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.workplacesQuantity"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.workplacesQuantity}
                    onChange={props.handleChange}
                    label="Кількість робочих місць, ociб"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.workplacesQuantity
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.workplacesQuantity != 0
                            ? props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.workplacesQuantity
                            : ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.buildingsInformation"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.buildingsInformation"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.buildingsInformation}
                    onChange={props.handleChange}
                    label="Відомості про будівлі (споруди, приміщення) єдиного майнового комплексу в обсязі"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.buildingsInformation
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.buildingsInformation ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landPlotInformation"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landPlotInformation"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.landPlotInformation}
                    onChange={props.handleChange}
                    label="Відомості про земельну ділянку, на якій розташовано єдиний майновий комплекс"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landPlotInformation
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landPlotInformation ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.mainObligations"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.mainObligations"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.mainObligations}
                    onChange={props.handleChange}
                    label="Основні зобов’язання (договірні та позадоговірні)"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.mainObligations
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.mainObligations ?? ""
                    }
                    disabled={props.disabled}
                />
                <Typography component="p">Характеристики земельної ділянки</Typography>
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.landArea"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.landArea"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps.landArea
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Площа ділянки, га"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.landArea
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.landArea ?? ""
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.cadastralNumber"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.cadastralNumber"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps.cadastralNumber
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Кадастровий номер"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.cadastralNumber
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.cadastralNumber ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.ownershipType"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.ownershipType"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps.ownershipType
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Тип власності"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.ownershipType
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.ownershipType ?? ""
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.encumbrances"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.encumbrances"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps.encumbrances
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність обтяжень"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.encumbrances
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.encumbrances ?? ""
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.jointOwnership"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.jointOwnership"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps.jointOwnership
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність співвласників"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.jointOwnership
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.jointOwnership ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.utilitiesAvailability"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.utilitiesAvailability"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps.utilitiesAvailability
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність інженерних мереж"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.utilitiesAvailability
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.utilitiesAvailability ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.landIntendedUse"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landProps.landIntendedUse"}
                    value={
                        props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps
                            ? props.formdata.initialProps[props.itemsname][props.index].itemProps.landProps.landIntendedUse
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Поточне використання земельної ділянки"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.landIntendedUse
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landProps?.landIntendedUse ?? ""
                    }
                    disabled={props.disabled}
                />

                {!props.forauction ? (
                    <TextField
                        margin="normal"
                        fullWidth
                        id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.leaseApproverWebsite"}
                        name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.leaseApproverWebsite"}
                        value={props.formdata.initialProps[props.itemsname][props.index].itemProps.leaseApproverWebsite}
                        onChange={props.handleChange}
                        label="Посилання на веб-сторінку, на якій розміщена додаткова інформація"
                        error={
                            !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.leaseApproverWebsite
                        }
                        helperText={
                            props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.leaseApproverWebsite ?? ""
                        }
                        disabled={props.disabled}
                    />
                ) : (
                    ""
                )}
            </div>
        </div>
    );
}
