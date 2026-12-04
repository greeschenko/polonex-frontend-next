import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import DefList from "../components/DefList.js";

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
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

export default function ViewOne(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <DefList
                shownodata={true}
                data={[
                    {
                        value: props.data[props.itemsname][props.index].vehicleProps.brand,
                        name: "Марка транспортного засобу",
                        hint: "",
                    },

                    {
                        value: props.data[props.itemsname][props.index].vehicleProps.model,
                        name: "Модель транспортного засобу",
                        hint: "",
                    },

                    {
                        value: props.data[props.itemsname][props.index].vehicleProps.productionYear,
                        name: "Рік випуску",
                        hint: "",
                    },

                    {
                        value: props.data[props.itemsname][props.index].vehicleProps.engineCapacity,
                        name: "Об’єм двигуна, см³",
                        hint: "",
                    },

                    {
                        value: fuelTypeList[props.data[props.itemsname][props.index].vehicleProps.fuelType]
                            ? fuelTypeList[props.data[props.itemsname][props.index].vehicleProps.fuelType].uk_UA
                            : "",
                        name: "Тип палива",
                        hint: "",
                    },

                    {
                        value: transmissionList[props.data[props.itemsname][props.index].vehicleProps.transmission]
                            ? transmissionList[props.data[props.itemsname][props.index].vehicleProps.transmission].uk_UA
                            : "",
                        name: "Тип коробки передач",
                        hint: "",
                    },

                    {
                        value: props.data[props.itemsname][props.index].vehicleProps.kilometrage,
                        name: "Пробіг, км",
                        hint: "",
                    },

                    {
                        value: props.data[props.itemsname][props.index].vehicleProps.configuration,
                        name: "Комплектація",
                        hint: "",
                    },

                    {
                        value: props.data[props.itemsname][props.index].vehicleProps.damagedDescription,
                        name: "Опис пошкоджень",
                        hint: "",
                    },

                    {
                        value: props.data[props.itemsname][props.index].vehicleProps.damagePresence ? "Так" : "Ні",
                        name: "Потреба у ремонті",
                        hint: "",
                    },

                    {
                        value: props.data[props.itemsname][props.index].vehicleProps.color,
                        name: "Колір",
                        hint: "",
                    },

                    {
                        value: props.data[props.itemsname][props.index].vehicleProps.identificationNumber,
                        name: "Номер кузова або шасі",
                        hint: "",
                    },

                    {
                        value: props.data[props.itemsname][props.index].vehicleProps.condition,
                        name: "Технічний стан",
                        hint: "",
                    },
                ]}
            />
        </div>
    );
}
