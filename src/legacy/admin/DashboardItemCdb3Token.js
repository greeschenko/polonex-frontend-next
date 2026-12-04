import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Btn from "../components/Btn.js";

const useStyles = makeStyles((theme) => ({
    root: {
        borderBottom: "1px solid lightgrey",
        padding: "1px",
        marginBottom: "1px",
    },
    hide: {
        display: "none",
    },
}));

export default function DashboardItemUser(props) {
    const classes = useStyles();

    const [show, setShow] = React.useState(true);

    const handleDone = (id) => {
        var method = "PATCH";
        var url = "/api/cdb3/tokens/" + id + "/" + props.type;

        if (!confirm("Ви впевненні?")) {
            return false;
        }

        fetch(url, {
            method: method,
            //body: JSON.stringify(formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        console.log(res);
                        setShow(false);
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message);
            }
        );
    };

    return (
        <Grid
            key={props.index}
            className={show ? classes.root : classes.hide}
            direction="row"
            justify="flex-start"
            alignItems="center"
            container
            spacing={2}
        >
            <Grid xs={12} md={3} item>
                {props.data.User_email}
            </Grid>
            <Grid xs={12} md={4} item>
                {JSON.parse(props.data.Data).bidders[0].identifier.legalName.uk_UA}
            </Grid>
            <Grid xs={12} md={3} item>
                {JSON.parse(props.data.Data).value ? JSON.parse(props.data.Data).value.amount : ""}
            </Grid>
            <Grid xs={12} md={2} item style={{ textAlign: "right" }}>
                {["winners", "diss", "contracts"].includes(props.type) ? (
                    <Btn
                        size="small"
                        variant={"outlined"}
                        color="secondary"
                        className={classes.btn}
                        onClick={handleDone.bind(this, props.data.ID)}
                    >
                        Опрацьовано
                    </Btn>
                ) : (
                    ""
                )}{" "}
                <Btn
                    size="small"
                    variant={"outlined"}
                    color="primary"
                    className={classes.btn}
                    onClick={() => {
                        window.open("/site/cdb3/" + props.data.Parent);
                        return false;
                    }}
                >
                    Перейти
                </Btn>
            </Grid>
        </Grid>
    );
}
