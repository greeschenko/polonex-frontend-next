import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import Btn from "../components/Btn.js";

const useStyles = makeStyles((theme) => ({
    btn: {
        marginLeft: theme.spacing(1),
        marginBottom: "0.5em",
    },
}));

export default function RegisterMenu(props) {
    const classes = useStyles();

    return (
        <div>
            <Btn
                size="small"
                type="submit"
                variant="outlined"
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("landing");
                }}
            >
                Всі аукціони
            </Btn>
            <Btn
                size="small"
                type="submit"
                variant={props.page == "register" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("register");
                }}
            >
                Обʼєкти
            </Btn>
            <Btn
                size="small"
                type="submit"
                variant={props.page == "leaserequest" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("leaserequest");
                }}
            >
                Заявки
            </Btn>
            <Btn
                size="small"
                type="submit"
                variant={props.page == "leaseaction" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("leaseaction");
                }}
            >
                Дії
            </Btn>
            <Btn
                size="small"
                type="submit"
                variant={props.page == "leasecontracts" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("leasecontracts");
                }}
            >
                Договори
            </Btn>
            <Btn
                size="small"
                type="submit"
                variant={props.page == "assets" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("assets");
                }}
            >
                Об'єкти МП
            </Btn>
            <Btn
                size="small"
                type="submit"
                variant={props.page == "execution" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("execution");
                }}
            >
                Контрактинг МП
            </Btn>
            <Btn
                size="small"
                type="submit"
                variant={props.page == "announcements" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("announcements");
                }}
            >
                Інформаційні повідомлення МП
            </Btn>
            <Btn
                size="small"
                type="submit"
                variant={props.page == "improvementsannouncements" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("improvementsannouncements");
                }}
            >
                Інформаційні повідомлення (невід'ємні поліпшення)
            </Btn>
            <Btn
                size="small"
                type="submit"
                variant={props.page == "compensationannouncements" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("compensationannouncements");
                }}
            >
                Інформаційні повідомлення (компенсація)
            </Btn>
            <Btn
                size="small"
                type="submit"
                variant={props.page == "redemption" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("redemption");
                }}
            >
                Пріоритетний викуп МП
            </Btn>
            {<Btn
                size="small"
                type="submit"
                variant={props.page == "assetsLarge" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("assetsLarge");
                }}
            >
                Об'єкти ВП
            </Btn>}
            {<Btn
                size="small"
                type="submit"
                variant={props.page == "executionLarge" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("executionLarge");
                }}
            >
                Контрактинг ВП
            </Btn>}
            {<Btn
                size="small"
                type="submit"
                variant={props.page == "announcementsLarge" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("announcementsLarge");
                }}
            >
                Інформаційні повідомлення ВП
            </Btn>}
            {<Btn
                size="small"
                type="submit"
                variant={props.page == "redemptionLarge" ? "contained" : "outlined"}
                color="primary"
                className={classes.btn}
                onClick={() => {
                    props.setPage("redemptionLarge");
                }}
            >
                Пріоритетний викуп ВП
            </Btn>}
        </div>
    );
}
