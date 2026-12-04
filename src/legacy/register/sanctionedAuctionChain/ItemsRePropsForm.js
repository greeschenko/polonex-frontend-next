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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.totalBuildingArea"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.totalBuildingArea"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.totalBuildingArea}
                    onChange={props.handleChange}
                    label="Загальна площа будівлі, кв.м."
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.totalBuildingArea
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.totalBuildingArea != 0
                            ? props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.totalBuildingArea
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.totalObjectArea"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.totalObjectArea"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.totalObjectArea}
                    onChange={props.handleChange}
                    label="Загальна площа об'єкта в будівлі, кв.м."
                    error={!!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.totalObjectArea}
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.totalObjectArea != 0
                            ? props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.totalObjectArea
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.usableArea"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.usableArea"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.usableArea}
                    onChange={props.handleChange}
                    label="Корисна площа об'єкта в будівлі, кв.м."
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.usableArea
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.usableArea != 0
                            ? props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.usableArea
                            : ""
                    }
                    disabled={props.disabled}
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.locationInBuilding"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.locationInBuilding"}
                    select
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.locationInBuilding}
                    onChange={props.handleChange}
                    label="Місце розташування об’єкта в будівлі"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.locationInBuilding
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.locationInBuilding ?? ""
                    }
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.floors"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.floors"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.floors}
                    onChange={props.handleChange}
                    label="Номер поверху або поверхів"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.floors
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.floors ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.generalCondition"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.generalCondition"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.generalCondition}
                    onChange={props.handleChange}
                    label="Технічний стан об'єкта"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.generalCondition
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.generalCondition ?? ""
                    }
                    disabled={props.disabled}
                />
                {/*Object.keys(servicesList).map((i) => {
                    return (
                        <FormControlLabel
                            key={"servicesList" + i}
                            control={
                                <Checkbox
                                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps." + i}
                                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps." + i}
                                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps[i]}
                                    checked={props.formdata.initialProps[props.itemsname][props.index].itemProps[i]}
                                    onChange={() => {
                                        const name = props.itemsname + "." + props.index + ".itemProps." + i;
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata.initialProps[props.itemsname][props.index].itemProps[i],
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
                })*/}
                <br />
                <br />
                <Grid container spacing={4} justify="flex-start" alignItems="center">
                    {Object.keys(servicesList).map((i) => {
                        return (
                            <Grid md={6} sm={12} item>
                                <FormControl component="fieldset">
                                    <FormLabel component="legend">{servicesList[i]}</FormLabel>
                                    <RadioGroup
                                        row
                                        name={"initialProps." + props.itemsname + "." + props.index + ".itemProps." + i}
                                        value={
                                            props.formdata.initialProps[props.itemsname][props.index].itemProps[i] != undefined
                                                ? props.formdata.initialProps[props.itemsname][props.index].itemProps[i]
                                                : null
                                        }
                                    //onChange={handleChange}
                                    >
                                        <FormControlLabel
                                            value={null}
                                            control={<Radio />}
                                            onClick={() => {
                                                const name = "initialProps." + props.itemsname + "." + props.index + ".itemProps." + i;
                                                const updatePath = name.split(".");
                                                props.setFormdata({
                                                    _path: updatePath,
                                                    _value: null,
                                                });
                                            }}
                                            label="Не визначено"
                                        />
                                        <FormControlLabel
                                            value={true}
                                            control={<Radio />}
                                            onClick={() => {
                                                const name = "initialProps." + props.itemsname + "." + props.index + ".itemProps." + i;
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
                                                const name = "initialProps." + props.itemsname + "." + props.index + ".itemProps." + i;
                                                const updatePath = name.split(".");
                                                props.setFormdata({
                                                    _path: updatePath,
                                                    _value: false,
                                                });
                                            }}
                                            label="Ні"
                                        />
                                    </RadioGroup>
                                </FormControl>
                            </Grid>
                        );
                    })}
                </Grid>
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.powerSupplyCapacity"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.powerSupplyCapacity"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.powerSupplyCapacity}
                    onChange={props.handleChange}
                    label="Потужність електромережі, кВт"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.powerSupplyCapacity
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.powerSupplyCapacity != 0
                            ? props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.powerSupplyCapacity
                            : ""
                    }
                    disabled={props.disabled}
                    onWheel={(e) => e.target.blur()}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.powerSupplyClass"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.powerSupplyClass"}
                    select
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.powerSupplyClass}
                    onChange={props.handleChange}
                    label="Ступінь потужності електромережі"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.powerSupplyClass
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.powerSupplyClass ?? ""
                    }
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
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.servicesDescription"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.servicesDescription"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.servicesDescription}
                    onChange={props.handleChange}
                    label="Додаткова інформація щодо комунікацій, що є в об'єкті"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.servicesDescription
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.servicesDescription ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.servicesAccounting"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.servicesAccounting"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.servicesAccounting}
                    onChange={props.handleChange}
                    label="Інформація про наявність окремих особових рахунків"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.servicesAccounting
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.servicesAccounting ?? ""
                    }
                    disabled={props.disabled}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landTax"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landTax"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.landTax}
                    onChange={props.handleChange}
                    label="Інформація щодо компенсації балансоутримувачу сплати земельного податку"
                    error={
                        !!props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landTax
                    }
                    helperText={
                        props.formdataerrs.initialProps?.[props.itemsname]?.[props.index]?.itemProps?.landTax ?? ""
                    }
                    disabled={props.disabled}
                />

                <TextField
                    margin="normal"
                    fullWidth
                    type="number"
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.constructionYear"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.constructionYear"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.constructionYear}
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
                //error={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.constructionYear == "" ? false : true}
                //helperText={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.constructionYear}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.constructionTechnology"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.constructionTechnology"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.constructionTechnology}
                    onChange={props.handleChange}
                    label="Технологія будівництва"
                    //error={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.constructionTechnology == "" ? false : true}
                    //helperText={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.constructionTechnology}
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
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.livingArea"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.livingArea"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.livingArea}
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
                //error={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.livingArea == "" ? false : true}
                //helperText={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.livingArea}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    type="number"
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.kitchenArea"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.kitchenArea"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.kitchenArea}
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
                //error={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.kitchenArea == "" ? false : true}
                //helperText={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.kitchenArea}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    type="number"
                    id={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landArea"}
                    name={"initialProps." + props.itemsname + "." + props.index + ".itemProps.landArea"}
                    value={props.formdata.initialProps[props.itemsname][props.index].itemProps.landArea}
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
                //error={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.landArea == "" ? false : true}
                //helperText={props.formdataerrs.initialProps[props.itemsname][props.index].itemProps.landArea}
                />
            </div>
        </div>
    );
}
