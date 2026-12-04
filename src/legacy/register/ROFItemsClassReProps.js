import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import MenuItem from "@material-ui/core/MenuItem";

const useStyles = makeStyles((theme) => ({
    root: {},
}));

export default function ROFMain(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <div style={{ paddingLeft: "1em" }}>
                <TextField
                    margin="normal"
                    fullWidth
                    id={"registryObjectItems." + props.index + ".basicInfo.classification.scheme"}
                    name={"registryObjectItems." + props.index + ".basicInfo.classification.scheme"}
                    disabled
                    value={props.formdata.registryObjectItems[props.index].basicInfo.classification.scheme}
                    onChange={props.handleChange}
                    label="Схема класифікатора"
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"registryObjectItems." + props.index + ".basicInfo.classification.id"}
                    name={"registryObjectItems." + props.index + ".basicInfo.classification.id"}
                    select
                    disabled
                    value={props.formdata.registryObjectItems[props.index].basicInfo.classification.id}
                    onChange={props.handleChange}
                    label="Основний Класифікатор"
                >
                    <MenuItem value="04000000-8">{"04000000-8 : Нерухомість"}</MenuItem>
                </TextField>
                {/*<TextField
                        margin="normal"
                        fullWidth
                        disabled
                        id="registryObjectItems.0.basicInfo.additionalClassifications.0.scheme"
                        name="registryObjectItems.0.basicInfo.additionalClassifications.0.scheme"
                        value={props.formdata.registryObjectItems[index].basicInfo.additionalClassifications[0].scheme}
                        onChange={props.handleChange}
                        label="Схема додаткового класифікатора"
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        disabled
                        id="registryObjectItems.0.basicInfo.additionalClassifications.0.id"
                        name="registryObjectItems.0.basicInfo.additionalClassifications.0.id"
                        value={props.formdata.registryObjectItems[index].basicInfo.additionalClassifications[0].id}
                        onChange={props.handleChange}
                        label="Додатковий Класифікатор"
                    />*/}
            </div>
        </div>
    );
}
