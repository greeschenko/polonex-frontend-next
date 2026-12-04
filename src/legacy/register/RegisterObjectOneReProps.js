import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import DefList from "../components/DefList.js";

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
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
        uk_UA: "Понад 50 кВт",
    },
};

export default function ViewOne(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <DefList
                shownodata={true}
                data={[
                    {
                        name: "Загальна площа будівлі, до складу якої входить об'єкт оренди, кв.м.",
                        value: props.data[props.itemsname][props.index].reProps.totalBuildingArea,
                        hint: "",
                    },

                    {
                        name: "Загальна площа об'єкту оренди, кв.м.",
                        value: props.data[props.itemsname][props.index].reProps.totalObjectArea,
                        hint: "",
                    },
                    {
                        name: "Корисна площа об'єкту оренди, кв.м.",
                        value: props.data[props.itemsname][props.index].reProps.usableArea,
                        hint: "",
                    },
                    {
                        name: "Рік будівництва",
                        value: props.data[props.itemsname][props.index].reProps.constructionYear,
                        hint: "",
                    },
                    {
                        name: "Технологія будівництва",
                        value: constructionTechnologyList[props.data[props.itemsname][props.index].reProps.constructionTechnology]
                            ? constructionTechnologyList[props.data[props.itemsname][props.index].reProps.constructionTechnology].uk_UA
                            : "",
                        hint: "",
                    },
                    {
                        name: "Житлова площа, кв. м",
                        value: props.data[props.itemsname][props.index].reProps.livingArea,
                        hint: "",
                    },
                    {
                        name: "Площа кухні, кв. м",
                        value: props.data[props.itemsname][props.index].reProps.kitchenArea,
                        hint: "",
                    },
                    {
                        name: "Площа ділянки, кв. м",
                        value: props.data[props.itemsname][props.index].reProps.landArea,
                        hint: "",
                    },
                    {
                        name: "Місце розташування об’єкта в будівлі",
                        value: floorTypeList[props.data[props.itemsname][props.index].reProps.locationInBuilding]
                            ? floorTypeList[props.data[props.itemsname][props.index].reProps.locationInBuilding].uk_UA
                            : "",
                        hint: "",
                    },
                    {
                        name: "Номер поверху або поверхів",
                        value: props.data[props.itemsname][props.index].reProps.floors,
                        hint: "",
                    },
                    {
                        name: "Технічний стан об'єкта оренди",
                        value: props.data[props.itemsname][props.index].reProps.generalCondition,
                        hint: "",
                    },
                    {
                        name: "Чи приєднаний об'єкт оренди до електромережі",
                        value: props.data[props.itemsname][props.index].reProps.serviceElectricity ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Потужність електромережі, кВт",
                        value: props.data[props.itemsname][props.index].reProps.powerSupplyCapacity,
                        hint: "",
                    },
                    {
                        name: "Ступінь потужності електромережі",
                        value: powerSupplyClassList[props.data[props.itemsname][props.index].reProps.powerSupplyClass]
                            ? powerSupplyClassList[props.data[props.itemsname][props.index].reProps.powerSupplyClass].uk_UA
                            : "",
                        hint: "",
                    },
                    {
                        name: "Водозабезпечення присутнє",
                        value: props.data[props.itemsname][props.index].reProps.serviceWater ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Каналізація присутня",
                        value: props.data[props.itemsname][props.index].reProps.serviceSewerage ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Газифікація присутня",
                        value: props.data[props.itemsname][props.index].reProps.serviceGas ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Централізоване опалення присутнє",
                        value: props.data[props.itemsname][props.index].reProps.serviceCentralHeating ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Автономне опалення присутнє",
                        value: props.data[props.itemsname][props.index].reProps.serviceAutonomousHeating ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Лічильник опалення присутній",
                        value: props.data[props.itemsname][props.index].reProps.serviceHeatingCounter ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Вентиляція присутня",
                        value: props.data[props.itemsname][props.index].reProps.serviceVentilation ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Кондиціонування присутнє",
                        value: props.data[props.itemsname][props.index].reProps.serviceAirConditioning ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Телефонізація присутня",
                        value: props.data[props.itemsname][props.index].reProps.servicePhone ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Телебачення присутнє",
                        value: props.data[props.itemsname][props.index].reProps.serviceTV ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Інтернет присутній",
                        value: props.data[props.itemsname][props.index].reProps.serviceInternet ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Ліфт присутній",
                        value: props.data[props.itemsname][props.index].reProps.serviceElevator ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Охоронна сигналізація присутня",
                        value: props.data[props.itemsname][props.index].reProps.serviceSecurityAlarm ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Пожежна сигналізація присутня",
                        value: props.data[props.itemsname][props.index].reProps.serviceFireAlarm ? "Так" : "Ні",
                        hint: "",
                    },
                    {
                        name: "Додаткова інформація щодо комунікацій, що є в об'єкті",
                        value: props.data[props.itemsname][props.index].reProps.servicesDescription,
                        hint: "",
                    },
                    {
                        name: "Інформація про наявність окремих особових рахунків",
                        value: props.data[props.itemsname][props.index].reProps.servicesAccounting,
                        hint: "",
                    },
                    {
                        name: "Інформація щодо компенсації балансоутримувачу сплати земельного податку",
                        value: props.data[props.itemsname][props.index].reProps.landTax,
                        hint: "",
                    },
                ]}
            />
        </div>
    );
}
