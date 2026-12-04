import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Paper from '@material-ui/core/Paper';
import Grid from "@material-ui/core/Grid";

const useStyles = makeStyles((theme) => ({
    root: {},
}));

export default function SimplePaper() {
    const classes = useStyles();

    return (
        <Paper className={classes.root} elevation={0} >
            <Grid container alignItems="center" spacing={2}>
                <Grid item>
                    <img width="45" className={classes.logoimg} src="/img/polonex10/fireworks.png" alt="" />
                </Grid>
                <Grid style={{textAlign: "center", color:"green"}} item>
                    Нам 10 років.
                    <br />
                    <small>Дякуємо за довіру.</small>
                </Grid>
                <Grid item>
                    <img width="45" className={classes.logoimg} src="/img/polonex10/champagne.png" alt="" />
                </Grid>
                {/*<Grid item>
                    <img width="50" className={classes.logoimg} src="/img/polonex10/cake.png" alt="" />
                </Grid>*/}
            </Grid>
        </Paper>
    );
}
