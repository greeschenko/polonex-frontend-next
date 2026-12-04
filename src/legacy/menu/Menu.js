import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import IconButton from "@material-ui/core/IconButton";
import SvgIcon from "@material-ui/core/SvgIcon";
import TelegramIcon from "../icons/Telegram.svg";
import ViberIcon from "../icons/Viber.svg";
import MenuBtn from "../components/MenuBtn.js";
import Btn from "../components/Btn.js";
import Hidden from "@material-ui/core/Hidden";

import UserMenu from "./UserMenu.js";

const useStyles = makeStyles((theme) => ({
    root: {
        margin: 0,
        padding: 0,
        width: "100%",
        display: "flex",
        borderBottom: "1px solid #f5f6fa",
    },
    logo: {
        padding: "0.5em 2em",
        marginRight: "2em",
        maxWidth: "80px",
    },
    logoimg: {
        width: "70px",
    },
    contacts: {
        flexGrow: 1,
        textAlign: "center",
    },
    actions: {
        padding: "0 1em",
    },
    phone: {
        display: "inline",
        padding: "1em",
    },
    signinbtn: {
        marginRight: "1em",
    },
}));

export default function Menu(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <div className={classes.logo}>
                <img className={classes.logoimg} src="/polonex2/src/icons/PolonexLogo.svg" alt="" />
            </div>
            <div className={classes.menu}>
                <MenuBtn
                    onClick={() => {
                        props.setPage("layout");
                    }}
                    label="ProZorro.продажі (ФГВФО)"
                />
                <MenuBtn
                    onClick={() => {
                        props.setPage("layout");
                    }}
                    label="ProZorro.продажі (Майно)"
                />
                <MenuBtn
                    onClick={() => {
                        window.open("https://polonex.com.ua/");
                    }}
                    label="Архів"
                />
                <MenuBtn
                    onClick={() => {
                        props.setPage("tariffs");
                    }}
                    label="Винагорода оператора"
                />
                <MenuBtn
                    onClick={() => {
                        props.setPage("help");
                    }}
                    label="Допомога"
                />
            </div>
            <div className={classes.contacts}>
                <Hidden lgDown>
                    <div className={classes.phone}>(044)223 40 27</div>
                    <IconButton aria-label="delete">
                        <SvgIcon component={TelegramIcon} viewBox="0 0 100 100"></SvgIcon>
                    </IconButton>
                    <IconButton aria-label="delete">
                        <SvgIcon component={ViberIcon} viewBox="0 0 100 100"></SvgIcon>
                    </IconButton>
                </Hidden>
            </div>
            <div className={classes.actions}>
                {props.isGuest ? (
                    <div style={{ padding: "1em" }}>
                        <Btn
                            onClick={() => {
                                props.setPage("signin");
                            }}
                            className={classes.signinbtn}
                        >
                            Увійти
                        </Btn>
                        <Btn
                            onClick={() => {
                                props.setPage("signup");
                            }}
                            variant="outlined"
                            color="primary"
                        >
                            Реєстрація
                        </Btn>
                    </div>
                ) : (
                    <UserMenu setPage={props.setPage} setIsGuest={props.setIsGuest} />
                )}
            </div>
            <div>dddddd</div>
        </div>
    );
}
