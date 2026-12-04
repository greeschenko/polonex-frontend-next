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
                    id={props.itemsname + "." + props.index + ".reProps.totalBuildingArea"}
                    name={props.itemsname + "." + props.index + ".reProps.totalBuildingArea"}
                    value={props.formdata[props.itemsname][props.index].reProps.totalBuildingArea}
                    onChange={props.handleChange}
                    label="Загальна площа будівлі, кв.м."
                    error={props.formdataerrs[props.itemsname][props.index]?.reProps.totalBuildingArea == "" ? false : true}
                    helperText={
                        props.formdataerrs[props.itemsname][props.index]?.reProps.totalBuildingArea != 0
                            ? props.formdataerrs[props.itemsname][props.index]?.reProps.totalBuildingArea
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
                    id={props.itemsname + "." + props.index + ".reProps.totalObjectArea"}
                    name={props.itemsname + "." + props.index + ".reProps.totalObjectArea"}
                    value={props.formdata[props.itemsname][props.index].reProps.totalObjectArea}
                    onChange={props.handleChange}
                    label="Загальна площа об'єкта в будівлі, кв.м."
                    error={props.formdataerrs[props.itemsname][props.index]?.reProps.totalObjectArea == "" ? false : true}
                    helperText={
                        props.formdataerrs[props.itemsname][props.index]?.reProps.totalObjectArea != 0
                            ? props.formdataerrs[props.itemsname][props.index]?.reProps.totalObjectArea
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
                    id={props.itemsname + "." + props.index + ".reProps.usableArea"}
                    name={props.itemsname + "." + props.index + ".reProps.usableArea"}
                    value={props.formdata[props.itemsname][props.index].reProps.usableArea}
                    onChange={props.handleChange}
                    label="Корисна площа об'єкта в будівлі, кв.м."
                    error={props.formdataerrs[props.itemsname][props.index]?.reProps.usableArea == "" ? false : true}
                    helperText={
                        props.formdataerrs[props.itemsname][props.index]?.reProps.usableArea != 0
                            ? props.formdataerrs[props.itemsname][props.index]?.reProps.usableArea
                            : ""
                    }
                    disabled={props.disabled}
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".reProps.locationInBuilding"}
                    name={props.itemsname + "." + props.index + ".reProps.locationInBuilding"}
                    select
                    value={props.formdata[props.itemsname][props.index].reProps.locationInBuilding}
                    onChange={props.handleChange}
                    label="Місце розташування об’єкта в будівлі"
                    error={props.formdataerrs[props.itemsname][props.index]?.reProps.locationInBuilding == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.reProps.locationInBuilding}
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
                    id={props.itemsname + "." + props.index + ".reProps.floors"}
                    name={props.itemsname + "." + props.index + ".reProps.floors"}
                    value={props.formdata[props.itemsname][props.index].reProps.floors}
                    onChange={props.handleChange}
                    label="Номер поверху або поверхів"
                    error={props.formdataerrs[props.itemsname][props.index]?.reProps.floors == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.reProps.floors}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".reProps.generalCondition"}
                    name={props.itemsname + "." + props.index + ".reProps.generalCondition"}
                    value={props.formdata[props.itemsname][props.index].reProps.generalCondition}
                    onChange={props.handleChange}
                    label="Технічний стан об'єкта"
                    error={props.formdataerrs[props.itemsname][props.index]?.reProps.generalCondition == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.reProps.generalCondition}
                    disabled={props.disabled}
                />
                <FormControlLabel
                    control={
                        <Checkbox
                            id={props.itemsname + "." + props.index + ".reProps.serviceElectricity"}
                            name={props.itemsname + "." + props.index + ".reProps.serviceElectricity"}
                            value={props.formdata[props.itemsname][props.index].reProps.serviceElectricity}
                            checked={props.formdata[props.itemsname][props.index].reProps.serviceElectricity}
                            onChange={() => {
                                const name = props.itemsname + "." + props.index + ".reProps.serviceElectricity";
                                const updatePath = name.split(".");
                                props.setFormdata({
                                    _path: updatePath,
                                    _value: !props.formdata[props.itemsname][props.index].reProps.serviceElectricity,
                                });
                            }}
                            color="primary"
                            disabled={props.disabled}
                        />
                    }
                    label="Чи приєднаний об'єкт до електромережі"
                    labelPlacement="end"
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
                    id={props.itemsname + "." + props.index + ".reProps.powerSupplyCapacity"}
                    name={props.itemsname + "." + props.index + ".reProps.powerSupplyCapacity"}
                    value={props.formdata[props.itemsname][props.index].reProps.powerSupplyCapacity}
                    onChange={props.handleChange}
                    label="Потужність електромережі, кВт"
                    error={props.formdataerrs[props.itemsname][props.index]?.reProps.powerSupplyCapacity == "" ? false : true}
                    helperText={
                        props.formdataerrs[props.itemsname][props.index]?.reProps.powerSupplyCapacity != 0
                            ? props.formdataerrs[props.itemsname][props.index]?.reProps.powerSupplyCapacity
                            : ""
                    }
                    disabled={props.disabled}
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".reProps.powerSupplyClass"}
                    name={props.itemsname + "." + props.index + ".reProps.powerSupplyClass"}
                    select
                    value={props.formdata[props.itemsname][props.index].reProps.powerSupplyClass}
                    onChange={props.handleChange}
                    label="Ступінь потужності електромережі"
                    error={props.formdataerrs[props.itemsname][props.index]?.reProps.powerSupplyClass == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.reProps.powerSupplyClass}
                    disabled={props.disabled}
                >
                    {Object.keys(powerSupplyClassList).map((i) => {
                        return (
                            <MenuItem key={"powerSupplyClassList" + i} value={i}>
                                {powerSupplyClassList[i].uk_UA}
                            </MenuItem>
                        );
                    })}
                </TextField>
                {Object.keys(servicesList).map((i) => {
                    return (
                        <FormControlLabel
                            key={"servicesList" + i}
                            control={
                                <Checkbox
                                    id={props.itemsname + "." + props.index + ".reProps." + i}
                                    name={props.itemsname + "." + props.index + ".reProps." + i}
                                    value={props.formdata[props.itemsname][props.index].reProps[i]}
                                    checked={props.formdata[props.itemsname][props.index].reProps[i]}
                                    onChange={() => {
                                        const name = props.itemsname + "." + props.index + ".reProps." + i;
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata[props.itemsname][props.index].reProps[i],
                                        });
                                    }}
                                    color="primary"
                                    disabled={props.disabled}
                                />
                            }
                            label={servicesList[i]}
                            labelPlacement="end"
                        />
                    );
                })}
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".reProps.servicesDescription"}
                    name={props.itemsname + "." + props.index + ".reProps.servicesDescription"}
                    value={props.formdata[props.itemsname][props.index].reProps.servicesDescription}
                    onChange={props.handleChange}
                    label="Додаткова інформація щодо комунікацій, що є в об'єкті"
                    error={props.formdataerrs[props.itemsname][props.index]?.reProps.servicesDescription == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.reProps.servicesDescription}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".reProps.servicesAccounting"}
                    name={props.itemsname + "." + props.index + ".reProps.servicesAccounting"}
                    value={props.formdata[props.itemsname][props.index].reProps.servicesAccounting}
                    onChange={props.handleChange}
                    label="Інформація про наявність окремих особових рахунків"
                    error={props.formdataerrs[props.itemsname][props.index]?.reProps.servicesAccounting == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.reProps.servicesAccounting}
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".reProps.landTax"}
                    name={props.itemsname + "." + props.index + ".reProps.landTax"}
                    value={props.formdata[props.itemsname][props.index].reProps.landTax}
                    onChange={props.handleChange}
                    label="Інформація щодо компенсації балансоутримувачу сплати земельного податку"
                    error={props.formdataerrs[props.itemsname][props.index]?.reProps.landTax == "" ? false : true}
                    helperText={props.formdataerrs[props.itemsname][props.index]?.reProps.landTax}
                    disabled={props.disabled}
                />

                <TextField
                    margin="normal"
                    fullWidth
                    type="number"
                    id={props.itemsname + "." + props.index + ".reProps.constructionYear"}
                    name={props.itemsname + "." + props.index + ".reProps.constructionYear"}
                    value={props.formdata[props.itemsname][props.index].reProps.constructionYear}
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
                //error={props.formdataerrs[props.itemsname][props.index].reProps.constructionYear == "" ? false : true}
                //helperText={props.formdataerrs[props.itemsname][props.index].reProps.constructionYear}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={props.itemsname + "." + props.index + ".reProps.constructionTechnology"}
                    name={props.itemsname + "." + props.index + ".reProps.constructionTechnology"}
                    value={props.formdata[props.itemsname][props.index].reProps.constructionTechnology}
                    onChange={props.handleChange}
                    label="Технологія будівництва"
                    //error={props.formdataerrs[props.itemsname][props.index].reProps.constructionTechnology == "" ? false : true}
                    //helperText={props.formdataerrs[props.itemsname][props.index].reProps.constructionTechnology}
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
                    id={props.itemsname + "." + props.index + ".reProps.livingArea"}
                    name={props.itemsname + "." + props.index + ".reProps.livingArea"}
                    value={props.formdata[props.itemsname][props.index].reProps.livingArea}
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
                //error={props.formdataerrs[props.itemsname][props.index].reProps.livingArea == "" ? false : true}
                //helperText={props.formdataerrs[props.itemsname][props.index].reProps.livingArea}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    type="number"
                    id={props.itemsname + "." + props.index + ".reProps.kitchenArea"}
                    name={props.itemsname + "." + props.index + ".reProps.kitchenArea"}
                    value={props.formdata[props.itemsname][props.index].reProps.kitchenArea}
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
                //error={props.formdataerrs[props.itemsname][props.index].reProps.kitchenArea == "" ? false : true}
                //helperText={props.formdataerrs[props.itemsname][props.index].reProps.kitchenArea}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    type="number"
                    id={props.itemsname + "." + props.index + ".reProps.landArea"}
                    name={props.itemsname + "." + props.index + ".reProps.landArea"}
                    value={props.formdata[props.itemsname][props.index].reProps.landArea}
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
                //error={props.formdataerrs[props.itemsname][props.index].reProps.landArea == "" ? false : true}
                //helperText={props.formdataerrs[props.itemsname][props.index].reProps.landArea}
                />
            </div>
        </div>
    );
}
