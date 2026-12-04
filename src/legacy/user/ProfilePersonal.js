import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { withStyles } from "@material-ui/core/styles";
import { orange } from "@material-ui/core/colors";
import CssBaseline from "@material-ui/core/CssBaseline";
import TextField from "@material-ui/core/TextField";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";

const OrangeCheckbox = withStyles({
    root: {
        color: orange[400],
        "&$checked": {
            color: orange[600],
        },
    },
    checked: {},
})((props) => <Checkbox color="default" {...props} />);

const useStyles = makeStyles((theme) => ({
    root: {},
}));

export default function Menu(props) {
    const classes = useStyles();
    return (
        <div>
            <CssBaseline />
            <TextField
                id="standard-name"
                label="Email"
                //value={name}
                //onChange={handleChange}
            />
            <FormControlLabel
                control={<OrangeCheckbox value="1" name="rememberme" />}
                label="Запамʼятати мене"
            />
        </div>
    );
}
