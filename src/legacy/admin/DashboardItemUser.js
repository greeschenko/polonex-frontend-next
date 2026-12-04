import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Link from "@material-ui/core/Link";

const useStyles = makeStyles((theme) => ({
    root: {
        borderBottom: "1px solid lightgrey",
        padding: "1px",
        marginBottom: "1px",
    },
}));

export default function DashboardItemUser(props) {
    const classes = useStyles();

    return (
        <Grid key={props.index} className={classes.root} direction="row" justify="flex-start" alignItems="center" container spacing={2}>
            <Grid xs={12} md={5} item>
                {props.data.email}
            </Grid>
            <Grid xs={12} md={5} item>
                {props.data.name}
            </Grid>
            <Grid xs={12} md={2} item style={{ textAlign: "right" }}>
                <Link target="_blank" href={props.data.url}>
                    Перейти
                </Link>
            </Grid>
        </Grid>
    );
}
