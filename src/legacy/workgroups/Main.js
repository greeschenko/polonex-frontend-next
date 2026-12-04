import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
//import MyDrawer from "../components/Drawer.js";

import Typography from "@material-ui/core/Typography";
import Btn from "../components/Btn.js";
import Drafts from "./Drafts.js";
import Logs from "./Logs.js";
import Published from "./Published.js";
import Users from "./Users.js";

const useStyles = makeStyles((theme) => ({
    root: {},
}));

export default function Main(props) {
    const classes = useStyles();
    const [page, setPage] = React.useState("drafts");

    return (
        <Container component="main" maxWidth="xl">
            <CssBaseline />
            <br />
            <Typography style={{ textAlign: "center", paddingBottom: "1em" }} variant="h5">
                Робоча група
            </Typography>
            <Grid container className={classes.demo} justify="center" spacing={2}>
                <Grid item>
                    <Btn
                        onClick={() => {
                            setPage("drafts");
                        }}
                        size="small"
                        variant={page == "drafts" ? "contained" : "outlined"}
                        color="primary"
                        className={classes.submit}
                    >
                        Чернетки
                    </Btn>
                </Grid>
                <Grid item>
                    <Btn
                        onClick={() => {
                            setPage("published");
                        }}
                        size="small"
                        variant={page == "published" ? "contained" : "outlined"}
                        color="primary"
                        className={classes.submit}
                        disabled
                    >
                        Опубліковано
                    </Btn>
                </Grid>
                <Grid item>
                    <Btn
                        onClick={() => {
                            setPage("users");
                        }}
                        size="small"
                        variant={page == "users" ? "contained" : "outlined"}
                        color="primary"
                        className={classes.submit}
                    >
                        Виконавці
                    </Btn>
                </Grid>
                <Grid item>
                    <Btn
                        onClick={() => {
                            setPage("logs");
                        }}
                        size="small"
                        variant={page == "logs" ? "contained" : "outlined"}
                        color="primary"
                        className={classes.submit}
                    >
                        Лог дій
                    </Btn>
                </Grid>
            </Grid>
            <br />
            {(page == "drafts" && (
                <Drafts setDraftId={props.setDraftId} setPage={props.setPage} config={props.config} setDataForEdit={props.setDataForEdit} />
            )) ||
                (page == "published" && (
                    <Published
                        setDraftId={props.setDraftId}
                        setPage={props.setPage}
                        config={props.config}
                        setDataForEdit={props.setDataForEdit}
                    />
                )) ||
                (page == "users" && (
                    <Users
                        setDraftId={props.setDraftId}
                        setPage={props.setPage}
                        config={props.config}
                        setDataForEdit={props.setDataForEdit}
                    />
                )) ||
                (page == "logs" && (
                    <Logs
                        setDraftId={props.setDraftId}
                        setPage={props.setPage}
                        config={props.config}
                        setDataForEdit={props.setDataForEdit}
                    />
                ))}
        </Container>
    );
}
