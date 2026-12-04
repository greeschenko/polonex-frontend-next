import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import DefList from "../components/DefList.js";

import Typography from "@material-ui/core/Typography";

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
        padding: "2em 0",
    },
}));

export default function Info(props) {
    const classes = useStyles();

    const data = {
        contact: [
            {
                name: "ПІБ",
                value: props.data.contactPoint.name.uk_UA,
                hint: "",
            },
            {
                name: "Email",
                value: props.data.contactPoint.email,
                hint: "",
            },
            {
                name: "Телефон",
                value: props.data.contactPoint.telephone,
                hint: "",
            },
            {
                name: "Факс",
                value: props.data.contactPoint.faxNumber,
                hint: "",
            },
            {
                name: "Вебсайт",
                value: props.data.contactPoint.url,
                hint: "",
            },
        ],
    };

    return (
        <div className={classes.root}>
            <Typography component="h1" variant="h5">
                Особа відповідальна за забезпечення огляду
            </Typography>
            <DefList data={data.contact} />
        </div>
    );
}
