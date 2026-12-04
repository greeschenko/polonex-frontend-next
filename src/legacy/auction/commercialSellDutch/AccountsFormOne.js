import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import BtnSquare from "../../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import MenuItem from "@material-ui/core/MenuItem";
import InputAdornment from "@material-ui/core/InputAdornment";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";

import MapSelect from "../../components/MapSelect.js";

import ROFItemsJpcProps from "../../register/ROFItemsJpcProps.js";
import ROFItemsReProps from "../../register/ROFItemsReProps.js";
import ROFItemsVehicleProps from "../../register/ROFItemsVehicleProps.js";

const useStyles = makeStyles((theme) => ({
    root: {
        paddingLeft: "1em",
        paddingBottom: "1em",
    },
    bottombtn: {
        paddingTop: "2em",
    },
    addbtn: {
        paddingTop: "2em",
    },
}));

export default function AccountsForm(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <TextField
                margin="normal"
                fullWidth
                id={props.name + ".bankName.uk_UA"}
                name={props.name + ".bankName.uk_UA"}
                value={props.formobject.bankName ? props.formobject.bankName.uk_UA : ""}
                onChange={props.handleChange}
                label="Назва банку"
                error={props.formerrobject.bankName.uk_UA == "" ? false : true}
                helperText={props.formerrobject.bankName.uk_UA}
            />
            <TextField
                margin="normal"
                fullWidth
                id={props.name + ".description.uk_UA"}
                name={props.name + ".description.uk_UA"}
                value={props.formobject.description ? props.formobject.description.uk_UA : ""}
                onChange={props.handleChange}
                label="Опис"
                error={props.formerrobject.description.uk_UA == "" ? false : true}
                helperText={props.formerrobject.description.uk_UA}
            />
            <TextField
                margin="normal"
                fullWidth
                id={props.name + ".accountIdentifications.0.id"}
                name={props.name + ".accountIdentifications.0.id"}
                value={props.formobject.accountIdentifications[0].id}
                onChange={props.handleChange}
                label="ЄДРПОУ"
                error={props.formerrobject.accountIdentifications[0].id == "" ? false : true}
                helperText={props.formerrobject.accountIdentifications[0].id}
            />
            <TextField
                margin="normal"
                fullWidth
                id={props.name + ".accountIdentifications.1.id"}
                name={props.name + ".accountIdentifications.1.id"}
                value={props.formobject.accountIdentifications[1].id}
                onChange={props.handleChange}
                label="МФО банку"
                error={props.formerrobject.accountIdentifications[1].id == "" ? false : true}
                helperText={props.formerrobject.accountIdentifications[1].id}
            />
            <TextField
                margin="normal"
                fullWidth
                id={props.name + ".accountIdentifications.2.id"}
                name={props.name + ".accountIdentifications.2.id"}
                value={props.formobject.accountIdentifications[2].id}
                onChange={props.handleChange}
                label="Банківський рахунок"
                error={props.formerrobject.accountIdentifications[2].id == "" ? false : true}
                helperText={props.formerrobject.accountIdentifications[2].id}
            />
            <TextField
                margin="normal"
                fullWidth
                id={props.name + ".accountIdentifications.3.id"}
                name={props.name + ".accountIdentifications.3.id"}
                value={props.formobject.accountIdentifications[3].id}
                onChange={props.handleChange}
                label="Міжнародний номер банківського рахунку IBAN"
                error={props.formerrobject.accountIdentifications[3].id == "" ? false : true}
                helperText={props.formerrobject.accountIdentifications[3].id}
            />
        </div>
    );
}
