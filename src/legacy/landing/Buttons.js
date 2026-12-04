import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Btn from "../components/Btn.js";

const useStyles = makeStyles((theme) => ({
    root: {
        marginBottom: "1em",
        //marginTop: "3em",
    },
}));

export default function Main(props) {
    const classes = useStyles();

    return (
        <Grid container className={classes.root} justify="center" spacing={6}>
            <Grid style={{ textAlign: "center" }} item>
                <Btn
                    size="large"
                    variant="contained"
                    color="primary"
                    className={classes.btn}
                    style={{ width: "230px" }}
                    onClick={() => {
                        props.setDialogopen(true);
                    }}
                >
                    Замовити консультацію
                </Btn>
            </Grid>
            <Grid style={{ textAlign: "center" }} item>
                {props.config.PROUSERROLE != "guest" ? (
                    <Btn
                        size="large"
                        variant="contained"
                        color="primary"
                        className={classes.btn}
                        style={{ width: "230px" }}
                        href="/site/cdb3"
                    >
                        Розпочати роботу
                    </Btn>
                ) : (
                    <Btn
                        size="large"
                        variant="contained"
                        color="primary"
                        className={classes.btn}
                        style={{ width: "230px" }}
                        href="/prozorrosale/user/regselect"
                    //onClick={() => {
                    //props.setPage("register");
                    //}}
                    >
                        Розпочати реєстрацію
                    </Btn>
                )}
            </Grid>
        </Grid>
    );
}
