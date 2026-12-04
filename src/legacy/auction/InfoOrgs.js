import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import DefList from "../components/DefList.js";

import Typography from "@material-ui/core/Typography";

import RegisterOrg from "../register/RegisterOrg.js";

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
        padding: "2em 0",
    },
}));

const ownershipTypeList = {
    state: {
        en_US: "State",
        uk_UA: "Державна",
    },
    //private: {
    //en_US: "Private",
    //uk_UA: "Приватна",
    //},
    municipal: {
        en_US: "municipal",
        uk_UA: "Комунальна",
    },
    compatible: {
        en_US: "compatible",
        uk_UA: "Сумісна",
    },
    //unknown: {
    //en_US: "Unknown",
    //uk_UA: "Невідомо",
    //},
};

export default function Info(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <DefList
                data={[
                    {
                        name: "Тип власності",
                        value: props.data.relatedOrganizations.ownershipType
                            ? ownershipTypeList[props.data.relatedOrganizations.ownershipType].uk_UA
                            : "",
                        hint: "",
                    },
                ]}
            />

            {props.data.relatedOrganizations.propertyOwner ? (
                <div>
                    <Typography variant="h6">Балансоутримувач</Typography>
                    <div style={{ paddingLeft: "1em" }}>
                        <RegisterOrg data={props.data.relatedOrganizations.propertyOwner} />
                    </div>
                </div>
            ) : (
                ""
            )}
            <Typography variant="h6">Орендодавець</Typography>
            <div style={{ paddingLeft: "1em" }}>
                <RegisterOrg data={props.data.relatedOrganizations.sellingEntity} />
            </div>
            {props.data.relatedOrganizations.currentTenant ? (
                <div>
                    <Typography variant="h6">Чинний орендар</Typography>
                    <div style={{ paddingLeft: "1em" }}>
                        <RegisterOrg data={props.data.relatedOrganizations.currentTenant} />
                    </div>
                </div>
            ) : (
                ""
            )}
            {props.data.relatedOrganizations.currentTenants ? (
                <div>
                    <Typography variant="h6">Дані про учасника з переважним правом</Typography>
                    <div style={{ paddingLeft: "1em" }}>
                        <RegisterOrg data={props.data.relatedOrganizations.currentTenants[0]} />
                    </div>
                </div>
            ) : (
                ""
            )}
        </div>
    );
}
