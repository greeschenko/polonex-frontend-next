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

const floorTypeList = {
    aboveGround: {
        en_US: "Above-ground",
        uk_UA: "Надземний",
    },
    pedimental: {
        en_US: "Pedimental",
        uk_UA: "Цокольний",
    },
    basement: {
        en_US: "Basement",
        uk_UA: "Підвальний",
    },
    technical: {
        en_US: "Technical",
        uk_UA: "Технічний",
    },
    attic: {
        en_US: "Attic",
        uk_UA: "Мансардний",
    },
};

const powerSupplyClassList = {
    first: {
        en_US: "First degree",
        uk_UA: "Перший ступінь",
    },
    second: {
        en_US: "Second degree",
        uk_UA: "Другий ступінь",
    },
    over50: {
        en_US: "Over 50 kW",
        uk_UA: "Понад 50кВт",
    },
};

const constructionTechnologyList = {
    monolithicFrame: {
        en_US: "Monolithic frame",
        uk_UA: "Монолітно-каркасна",
    },
    panel: {
        en_US: "Panel",
        uk_UA: "Панель",
    },
    insulatedPanel: {
        en_US: "Insulated panel",
        uk_UA: "Утеплена панель",
    },
    brick: {
        en_US: "Brick",
        uk_UA: "Цегла",
    },
    other: {
        en_US: "Other",
        uk_UA: "Iнше",
    },
};

const servicesList = {
    serviceElectricity: "Чи приєднаний об'єкт до електромережі",
    serviceWater: "Водозабезпечення присутнє",
    serviceSewerage: "Каналізація присутня",
    serviceGas: "Газифікація присутня",
    serviceCentralHeating: "Централізоване опалення присутнє",
    serviceAutonomousHeating: "Автономне опалення присутнє",
    serviceHeatingCounter: "Лічильник опалення присутній",
    serviceVentilation: "Вентиляція присутня",
    serviceAirConditioning: "Кондиціонування присутнє",
    servicePhone: "Телефонізація присутня",
    serviceTV: "Телебачення присутнє",
    serviceInternet: "Інтернет присутній",
    serviceElevator: "Ліфт присутній",
    serviceSecurityAlarm: "Охоронна сигналізація присутня",
    serviceFireAlarm: "Пожежна сигналізація присутня",
};

/*
notLivingArea	number($float)
example: 1285
minimum: 0
x-legalNameUa: Не житлова площа, кв. м
x-legalNameEn: Not living area, sq.m.
numberOfRooms	integer($int32)
minimum: 0
x-legalNameUa: Кількість кімнат або приміщень
x-legalNameEn: Number of rooms or premises
numberOfStoreys	integer($int32)
minimum: 0
x-legalNameUa: Поверховість будинку
x-legalNameEn: Number of storeys
utilityRoomsDescription	string
x-legalNameUa: Інформація про допоміжні, підсобні приміщення та споруди
x-legalNameEn: Utility rooms description
realEstateTenantsInfo	string
x-legalNameUa: Інформація про наявність інших зареєстрованих, крім боржника, мешканців (зокрема дітей), орендарів та інших користувачів приміщення
x-legalNameEn: Real estate tenants information*/

export default function ROFMain(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <Typography component="p">Технічні характеристики, нерухомість</Typography>
            <div style={{ paddingLeft: "1em" }}>
                <TextField
                    margin="normal"
                    fullWidth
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
                    id={props.itemsname + "." + props.index + ".itemProps.totalBuildingArea"}
                    name={props.itemsname + "." + props.index + ".itemProps.totalBuildingArea"}
                    value={props.formdata[props.itemsname][props.index].itemProps.totalBuildingArea}
                    onChange={props.handleChange}
                    label="Загальна площа будівлі, кв.м."
                    error={props.formdataerrs[props.itemsname][props.index].itemProps.totalBuildingArea == "" ? false : true}
                    helperText={
                        props.formdataerrs[props.itemsname][props.index].itemProps.totalBuildingArea != 0
                            ? props.formdataerrs[props.itemsname][props.index].itemProps.totalBuildingArea
                            : ""
                    }
                    disabled={props.disabled}
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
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
                    id={props.itemsname + "." + props.index + ".itemProps.totalObjectArea"}
                    name={props.itemsname + "." + props.index + ".itemProps.totalObjectArea"}
                    value={props.formdata[props.itemsname][props.index].itemProps.totalObjectArea}
                    onChange={props.handleChange}
                    label="Загальна площа об'єкта в будівлі, кв.м."
                    error={props.formdataerrs[props.itemsname][props.index].itemProps.totalObjectArea == "" ? false : true}
                    helperText={
                        props.formdataerrs[props.itemsname][props.index].itemProps.totalObjectArea != 0
                            ? props.formdataerrs[props.itemsname][props.index].itemProps.totalObjectArea
                            : ""
                    }
                    disabled={props.disabled}
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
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
                    id={props.itemsname + "." + props.index + ".itemProps.usableArea"}
                    name={props.itemsname + "." + props.index + ".itemProps.usableArea"}
                    value={props.formdata[props.itemsname][props.index].itemProps.usableArea}
                    onChange={props.handleChange}
                    label="Корисна площа об'єкта в будівлі, кв.м."
                    error={props.formdataerrs[props.itemsname][props.index].itemProps.usableArea == "" ? false : true}
                    helperText={
                        props.formdataerrs[props.itemsname][props.index].itemProps.usableArea != 0
                            ? props.formdataerrs[props.itemsname][props.index].itemProps.usableArea
                            : ""
                    }
                    disabled={props.disabled}
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".itemProps.locationInBuilding"}
                    name={props.itemsname + "." + props.index + ".itemProps.locationInBuilding"}
                    select
                    value={props.formdata[props.itemsname][props.index].itemProps.locationInBuilding}
                    onChange={props.handleChange}
                    label="Місце розташування об’єкта в будівлі"
                    error={props.formdataerrs[props.itemsname][props.index].itemProps.locationInBuilding == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index].itemProps.locationInBuilding}
                    disabled={props.disabled}
                >
                    {Object.keys(floorTypeList).map((i) => {
                        return (
                            <MenuItem key={"floorTypeList" + i} value={i}>
                                {floorTypeList[i].uk_UA}
                            </MenuItem>
                        );
                    })}
                </TextField>
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".itemProps.floors"}
                    name={props.itemsname + "." + props.index + ".itemProps.floors"}
                    value={props.formdata[props.itemsname][props.index].itemProps.floors}
                    onChange={props.handleChange}
                    label="Номер поверху або поверхів"
                    error={props.formdataerrs[props.itemsname][props.index].itemProps.floors == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index].itemProps.floors}
                    disabled={props.disabled}
                />

                <TextField
                    margin="normal"
                    fullWidth
                    type="number"
                    id={props.itemsname + "." + props.index + ".itemProps.constructionYear"}
                    name={props.itemsname + "." + props.index + ".itemProps.constructionYear"}
                    value={props.formdata[props.itemsname][props.index].itemProps.constructionYear}
                    onChange={props.handleChange}
                    label="Рік будівництва"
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
                //error={props.formdataerrs[props.itemsname][props.index].itemProps.constructionYear == "" ? false : true}
                //helperText={props.formdataerrs[props.itemsname][props.index].itemProps.constructionYear}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".itemProps.constructionTechnology"}
                    name={props.itemsname + "." + props.index + ".itemProps.constructionTechnology"}
                    value={props.formdata[props.itemsname][props.index].itemProps.constructionTechnology}
                    onChange={props.handleChange}
                    label="Технологія будівництва"
                    //error={props.formdataerrs[props.itemsname][props.index].itemProps.constructionTechnology == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].itemProps.constructionTechnology}
                    select
                    disabled={props.disabled}
                >
                    {Object.keys(constructionTechnologyList).map((i) => {
                        return (
                            <MenuItem key={"constructionTechnologyList" + i} value={i}>
                                {constructionTechnologyList[i].uk_UA}
                            </MenuItem>
                        );
                    })}
                </TextField>
                <TextField
                    margin="normal"
                    fullWidth
                    type="number"
                    id={props.itemsname + "." + props.index + ".itemProps.livingArea"}
                    name={props.itemsname + "." + props.index + ".itemProps.livingArea"}
                    value={props.formdata[props.itemsname][props.index].itemProps.livingArea}
                    onChange={props.handleChange}
                    label="Житлова площа, кв. м"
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
                //error={props.formdataerrs[props.itemsname][props.index].itemProps.livingArea == "" ? false : true}
                //helperText={props.formdataerrs[props.itemsname][props.index].itemProps.livingArea}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    type="number"
                    id={props.itemsname + "." + props.index + ".itemProps.kitchenArea"}
                    name={props.itemsname + "." + props.index + ".itemProps.kitchenArea"}
                    value={props.formdata[props.itemsname][props.index].itemProps.kitchenArea}
                    onChange={props.handleChange}
                    label="Площа кухні, кв. м"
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
                //error={props.formdataerrs[props.itemsname][props.index].itemProps.kitchenArea == "" ? false : true}
                //helperText={props.formdataerrs[props.itemsname][props.index].itemProps.kitchenArea}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    type="number"
                    id={props.itemsname + "." + props.index + ".itemProps.landArea"}
                    name={props.itemsname + "." + props.index + ".itemProps.landArea"}
                    value={props.formdata[props.itemsname][props.index].itemProps.landArea}
                    onChange={props.handleChange}
                    label="Площа ділянки, кв. м"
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
                //error={props.formdataerrs[props.itemsname][props.index].itemProps.landArea == "" ? false : true}
                //helperText={props.formdataerrs[props.itemsname][props.index].itemProps.landArea}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    type="number"
                    id={props.itemsname + "." + props.index + ".itemProps.notLivingArea"}
                    name={props.itemsname + "." + props.index + ".itemProps.notLivingArea"}
                    value={props.formdata[props.itemsname][props.index].itemProps.notLivingArea}
                    onChange={props.handleChange}
                    label="Не житлова площа, кв. м"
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
                    type="number"
                    id={props.itemsname + "." + props.index + ".itemProps.numberOfRooms"}
                    name={props.itemsname + "." + props.index + ".itemProps.numberOfRooms"}
                    value={props.formdata[props.itemsname][props.index].itemProps.numberOfRooms}
                    onChange={props.handleChange}
                    label="Кількість кімнат або приміщень"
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
                    type="number"
                    id={props.itemsname + "." + props.index + ".itemProps.numberOfStoreys"}
                    name={props.itemsname + "." + props.index + ".itemProps.numberOfStoreys"}
                    value={props.formdata[props.itemsname][props.index].itemProps.numberOfStoreys}
                    onChange={props.handleChange}
                    label="Поверховість будинку"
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
                    id={props.itemsname + "." + props.index + ".itemProps.utilityRoomsDescription"}
                    name={props.itemsname + "." + props.index + ".itemProps.utilityRoomsDescription"}
                    value={props.formdata[props.itemsname][props.index].itemProps.utilityRoomsDescription}
                    onChange={props.handleChange}
                    label="Інформація про допоміжні, підсобні приміщення та споруди"
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".itemProps.realEstateTenantsInfo"}
                    name={props.itemsname + "." + props.index + ".itemProps.realEstateTenantsInfo"}
                    value={props.formdata[props.itemsname][props.index].itemProps.realEstateTenantsInfo}
                    onChange={props.handleChange}
                    label="Інформація про наявність інших зареєстрованих, крім боржника, мешканців (зокрема дітей), орендарів та інших користувачів приміщення"
                    disabled={props.disabled}
                />
            </div>
        </div>
    );
}
