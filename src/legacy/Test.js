import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import { makeStyles } from "@material-ui/core/styles";
import TreeSelect from "./components/TreeSelect.js";
import Grid from "@material-ui/core/Grid";

const useStyles = makeStyles((theme) => ({
    root: {},
}));

export default function Layout(props) {
    const [value, setValue] = React.useState("");
    return (
        <div>
            <CssBaseline />
            <Grid container>
                <Grid item md={4}></Grid>
                <Grid item md={4}>
                    <TreeSelect value={value} setValue={setValue} url="/api/cdb3/getdict/koatuu" label="Тест тест тест" />
                </Grid>
                <Grid item md={4}></Grid>
            </Grid>
        </div>
    );
}
