import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import DefList from "../components/DefList.js";

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
}));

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

export default function ViewOne(props) {
    const classes = useStyles();

    const checkProps = (v) => {
        switch (v) {
            case true:
                return "Так";
            case false:
                return "Ні";
        }

        return "";
    };

    var data = [
        {
            value: props.data[props.itemsname][props.index].jpcProps.quantityAndNomenclature,
            name: "Обсяг та основна номенклатура продукції (робіт, послуг), у тому числі експортної",
            hint: "",
        },
        {
            value: props.data[props.itemsname][props.index].jpcProps.workplacesQuantity,
            name: "Кількість робочих місць, ociб",
            hint: "",
        },
        {
            value: props.data[props.itemsname][props.index].jpcProps.buildingsInformation,
            name:
                "Відомості про будівлі (споруди, приміщення) єдиного майнового комплексу в обсязі, передбаченому для інформації про нерухоме майно",
            hint: "",
        },
        {
            value: props.data[props.itemsname][props.index].jpcProps.landPlotInformation,
            name: "Відомості про земельну ділянку, на якій розташовано єдиний майновий комплекс",
            hint: "",
        },
        {
            value: props.data[props.itemsname][props.index].jpcProps.mainObligations,
            name: "Основні зобов’язання (договірні та позадоговірні)",
            hint: "",
        },
        {
            value: props.data[props.itemsname][props.index].jpcProps.landProps
                ? props.data[props.itemsname][props.index].jpcProps.landProps.landArea
                : "",
            name: "Площа ділянки, га",
            hint: "",
        },
        {
            value: props.data[props.itemsname][props.index].jpcProps.landProps
                ? props.data[props.itemsname][props.index].jpcProps.landProps.cadastralNumber
                : "",
            name: "Кадастровий номер",
            hint: "",
        },
        {
            value:
                props.data[props.itemsname][props.index].jpcProps.landProps &&
                    props.data[props.itemsname][props.index].jpcProps.landProps.ownershipType
                    ? ownershipTypeList[props.data[props.itemsname][props.index].jpcProps.landProps.ownershipType].uk_UA
                    : "",
            name: "Тип власності",
            hint: "",
        },
        {
            name: "Присутні обтяження",
            value: checkProps(props.data[props.itemsname][props.index].jpcProps.landProps.hasEncumbrances),
            hint: "",
        },
        {
            value:
                props.data[props.itemsname][props.index].jpcProps.landProps &&
                    props.data[props.itemsname][props.index].jpcProps.landProps.encumbrances
                    ? encumbrancesList[props.data[props.itemsname][props.index].jpcProps.landProps.encumbrances].uk_UA
                    : "",
            name: "Інформація про наявні обтяження",
            hint: "",
        },
        {
            name: "Наявні співвласники",
            value: checkProps(props.data[props.itemsname][props.index].jpcProps.landProps.hasJointOwnership),
            hint: "",
        },
        {
            value: props.data[props.itemsname][props.index].jpcProps.landProps
                ? props.data[props.itemsname][props.index].jpcProps.landProps.jointOwnership
                : "",
            name: "Інформація про співвласників",
            hint: "",
        },
        {
            name: "Інженерні мережі наявні",
            value: checkProps(props.data[props.itemsname][props.index].jpcProps.landProps.hasUtilitiesAvailability),
            hint: "",
        },
        {
            value: props.data[props.itemsname][props.index].jpcProps.landProps
                ? props.data[props.itemsname][props.index].jpcProps.landProps.utilitiesAvailability
                : "",
            name: "Інформація про інженерні мережі",
            hint: "",
        },
        {
            value: props.data[props.itemsname][props.index].jpcProps.landProps
                ? props.data[props.itemsname][props.index].jpcProps.landProps.landIntendedUse
                : "",
            name: "Поточне використання земельної ділянки",
            hint: "",
        },
    ];

    if (!props.isauctions) {
        data.push({
            value: props.data[props.itemsname][props.index].jpcProps.leaseApproverWebsite,
            name: "Посилання на веб-сторінку орендодавця, на якій розміщена додаткова інформація",
            hint: "",
        });
    }

    return (
        <div className={classes.root}>
            <DefList shownodata={true} data={data} />
        </div>
    );
}
