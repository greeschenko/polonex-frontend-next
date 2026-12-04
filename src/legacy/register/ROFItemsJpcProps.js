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
                    id={props.itemsname + "." + props.index + ".jpcProps.quantityAndNomenclature"}
                    name={props.itemsname + "." + props.index + ".jpcProps.quantityAndNomenclature"}
                    value={props.formdata[props.itemsname][props.index].jpcProps.quantityAndNomenclature}
                    onChange={props.handleChange}
                    label="Обсяг та основна номенклатура продукції (робіт, послуг), у тому числі експортної"
                    error={props.formdataerrs[props.itemsname][props.index]?.jpcProps.quantityAndNomenclature == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.jpcProps.quantityAndNomenclature}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".jpcProps.workplacesQuantity"}
                    name={props.itemsname + "." + props.index + ".jpcProps.workplacesQuantity"}
                    value={props.formdata[props.itemsname][props.index].jpcProps.workplacesQuantity}
                    onChange={props.handleChange}
                    label="Кількість робочих місць, ociб"
                    error={props.formdataerrs[props.itemsname][props.index]?.jpcProps.workplacesQuantity == "" ? false : true}
                    helperText={
                        props.formdataerrs[props.itemsname][props.index]?.jpcProps.workplacesQuantity != 0
                            ? props.formdataerrs[props.itemsname][props.index]?.jpcProps.workplacesQuantity
                            : ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".jpcProps.buildingsInformation"}
                    name={props.itemsname + "." + props.index + ".jpcProps.buildingsInformation"}
                    value={props.formdata[props.itemsname][props.index].jpcProps.buildingsInformation}
                    onChange={props.handleChange}
                    label="Відомості про будівлі (споруди, приміщення) єдиного майнового комплексу в обсязі"
                    error={props.formdataerrs[props.itemsname][props.index]?.jpcProps.buildingsInformation == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.jpcProps.buildingsInformation}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".jpcProps.landPlotInformation"}
                    name={props.itemsname + "." + props.index + ".jpcProps.landPlotInformation"}
                    value={props.formdata[props.itemsname][props.index].jpcProps.landPlotInformation}
                    onChange={props.handleChange}
                    label="Відомості про земельну ділянку, на якій розташовано єдиний майновий комплекс"
                    error={props.formdataerrs[props.itemsname][props.index]?.jpcProps.landPlotInformation == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.jpcProps.landPlotInformation}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".jpcProps.mainObligations"}
                    name={props.itemsname + "." + props.index + ".jpcProps.mainObligations"}
                    value={props.formdata[props.itemsname][props.index].jpcProps.mainObligations}
                    onChange={props.handleChange}
                    label="Основні зобов’язання (договірні та позадоговірні)"
                    error={props.formdataerrs[props.itemsname][props.index]?.jpcProps.mainObligations == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.jpcProps.mainObligations}
                    disabled={props.disabled}
                />
                <Typography component="p">Характеристики земельної ділянки</Typography>
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".jpcProps.landProps.landArea"}
                    name={props.itemsname + "." + props.index + ".jpcProps.landProps.landArea"}
                    value={
                        props.formdata[props.itemsname][props.index].jpcProps.landProps
                            ? props.formdata[props.itemsname][props.index].jpcProps.landProps.landArea
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Площа ділянки, га"
                    //error={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.landArea == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.landArea}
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
                    id={props.itemsname + "." + props.index + ".jpcProps.landProps.cadastralNumber"}
                    name={props.itemsname + "." + props.index + ".jpcProps.landProps.cadastralNumber"}
                    value={
                        props.formdata[props.itemsname][props.index].jpcProps.landProps
                            ? props.formdata[props.itemsname][props.index].jpcProps.landProps.cadastralNumber
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Кадастровий номер"
                    //error={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.cadastralNumber == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.cadastralNumber}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".jpcProps.landProps.ownershipType"}
                    name={props.itemsname + "." + props.index + ".jpcProps.landProps.ownershipType"}
                    value={
                        props.formdata[props.itemsname][props.index].jpcProps.landProps
                            ? props.formdata[props.itemsname][props.index].jpcProps.landProps.ownershipType
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Тип власності"
                    //error={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.ownershipType == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.ownershipType}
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
                    id={props.itemsname + "." + props.index + ".jpcProps.landProps.encumbrances"}
                    name={props.itemsname + "." + props.index + ".jpcProps.landProps.encumbrances"}
                    value={
                        props.formdata[props.itemsname][props.index].jpcProps.landProps
                            ? props.formdata[props.itemsname][props.index].jpcProps.landProps.encumbrances
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність обтяжень"
                    //error={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.encumbrances == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.encumbrances}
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
                    id={props.itemsname + "." + props.index + ".jpcProps.landProps.jointOwnership"}
                    name={props.itemsname + "." + props.index + ".jpcProps.landProps.jointOwnership"}
                    value={
                        props.formdata[props.itemsname][props.index].jpcProps.landProps
                            ? props.formdata[props.itemsname][props.index].jpcProps.landProps.jointOwnership
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність співвласників"
                    //error={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.jointOwnership == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.jointOwnership}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".jpcProps.landProps.utilitiesAvailability"}
                    name={props.itemsname + "." + props.index + ".jpcProps.landProps.utilitiesAvailability"}
                    value={
                        props.formdata[props.itemsname][props.index].jpcProps.landProps
                            ? props.formdata[props.itemsname][props.index].jpcProps.landProps.utilitiesAvailability
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Наявність інженерних мереж"
                    //error={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.utilitiesAvailability == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.utilitiesAvailability}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".jpcProps.landProps.landIntendedUse"}
                    name={props.itemsname + "." + props.index + ".jpcProps.landProps.landIntendedUse"}
                    value={
                        props.formdata[props.itemsname][props.index].jpcProps.landProps
                            ? props.formdata[props.itemsname][props.index].jpcProps.landProps.landIntendedUse
                            : ""
                    }
                    onChange={props.handleChange}
                    label="Поточне використання земельної ділянки"
                    //error={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.landIntendedUse == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].jpcProps.landProps.landIntendedUse}
                    disabled={props.disabled}
                />

                {!props.forauction ? (
                    <TextField
                        margin="normal"
                        fullWidth
                        id={props.itemsname + "." + props.index + ".jpcProps.leaseApproverWebsite"}
                        name={props.itemsname + "." + props.index + ".jpcProps.leaseApproverWebsite"}
                        value={props.formdata[props.itemsname][props.index].jpcProps.leaseApproverWebsite}
                        onChange={props.handleChange}
                        label="Посилання на веб-сторінку орендодавця, на якій розміщена додаткова інформація"
                        error={props.formdataerrs[props.itemsname][props.index]?.jpcProps.leaseApproverWebsite == "" ? false : true}
                        helperText={props.formdataerrs[props.itemsname][props.index]?.jpcProps.leaseApproverWebsite}
                        disabled={props.disabled}
                    />
                ) : (
                    ""
                )}
            </div>
        </div>
    );
}
