import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Hidden from "@material-ui/core/Hidden";

import IconButton from "@material-ui/core/IconButton";
import SvgIcon from "@material-ui/core/SvgIcon";
import TelegramIcon from "../icons/Telegram.svg";
import ViberIcon from "../icons/Viber.svg";
import UserMenu from "./UserMenu.js";
import WhatsAppIcon from "@material-ui/icons/WhatsApp";

import Btn from "../components/Btn.js";

import Container from "@material-ui/core/Container";
import Celebrate from "./Celebrate.js";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0em",
    },
    logoimg: {
        width: "150px",
    },
    logotxt: {
        fontSize: "4em",
        color: "#6d76e9",
        textShadow: "4px 2px 3px #d7cfcf",
    },
}));

export default function MainMenu(props) {
    const classes = useStyles();

    return (
        <Container component="main" maxWidth="xl">
            <div className={classes.root}>
                <Grid container alignItems="center" spacing={5}>
                    <Grid
                        item
                        onClick={() => {
                            window.location = "/";
                        }}
                        style={{ cursor: "pointer" }}
                    >
                        {/*<img className={classes.logoimg} src="/polonex2/src/icons/PolonexLogo.svg" alt="" />*/}
                        <img className={classes.logoimg} width={150} height={78} src="/img/LogoNew.png?=0.0.1" alt="" />
                        {/*<div className={classes.logotxt}>PolonEX</div>*/}
                    </Grid>
                    <Grid
                        item
                        onClick={() => {
                            window.location = "/";
                        }}
                        style={{ cursor: "pointer" }}
                    >
                        {/*<img className={classes.logoimg} src="/polonex2/src/icons/PolonexLogo.svg" alt="" />*/}
                        <img
                            width={200}
                            height={56}
                            className={classes.logoimg}
                            src="https://polonex.com.ua/img/logo_prozorro.svg?=0.0.1"
                            alt=""
                        />
                    </Grid>
                    {/*
                        <Grid item style={{ flexGrow: 1 }}>
                            <MyMenu />
                            <Tabs
                                value={menuvalue}
                                onChange={(event, newValue) => {
                                    setMenuvalue(newValue);
                                }}
                                indicatorColor="primary"
                                textColor="primary"
                                scrollButtons="auto"
                                indicatorColor="primary"
                                variant="scrollable"
                                //centered
                            >
                                <Tab
                                    label="ProZorro.продажі"
                                //onClick={() => {
                                //setPage("contracts");
                                //}}
                                />
                                <Tab
                                    label="Аукціони ОПЗ"
                                //onClick={() => {
                                //setPage("contracts");
                                //}}
                                />
                                <Tab
                                    label="Винагорода оператора"
                                //onClick={() => {
                                //setPage("contracts");
                                //}}
                                />
                                <Tab
                                    label="Допомога"
                                //onClick={() => {
                                //setPage("contracts");
                                //}}
                                />
                            </Tabs>
                        </Grid> */}
                    <Grid item style={{ flexGrow: 1 }}>
                        <Hidden smDown>
                            <Grid container alignItems="center" spacing={1}>
                                <Grid item>
                                    <div style={{ padding: "0.25em 1em" }} className={classes.phone}>
                                        (044) 223 40 27
                                    </div>
                                    <div style={{ padding: "0.25em 1em" }} className={classes.phone}>
                                        (067) 333 40 27
                                    </div>
                                    <div style={{ padding: "0.25em 1em" }} className={classes.phone}>
                                        info@polonex.com.ua
                                    </div>
                                </Grid>
                                <Grid item>
                                    <IconButton href="tg://resolve?domain=polonex44" aria-label="delete">
                                        <SvgIcon component={TelegramIcon} viewBox="0 0 100 100"></SvgIcon>
                                    </IconButton>
                                    <IconButton href="viber://chat?number=0673334027" aria-label="delete">
                                        <SvgIcon component={ViberIcon} viewBox="0 0 100 100"></SvgIcon>
                                    </IconButton>
                                    <IconButton href="https://wa.me/0673334027" aria-label="delete">
                                        <WhatsAppIcon />
                                    </IconButton>
                                </Grid>
                            </Grid>
                        </Hidden>
                    </Grid>
                    <Grid item>
                        {/*
                            <Celebrate />
                        */}
                    </Grid>
                    <Grid item>
                        {props.config.PROUSERROLE == "guest" ? (
                            <Grid container alignItems="center" spacing={2}>
                                <Grid item>
                                    <Btn
                                        onClick={() => {
                                            window.location = "/prozorrosale/user/login";
                                        }}
                                        className={classes.signinbtn}
                                    >
                                        Увійти
                                    </Btn>
                                </Grid>
                                <Grid item>
                                    <Btn
                                        onClick={() => {
                                            window.location = "/prozorrosale/user/regselect";
                                        }}
                                        variant="outlined"
                                        color="primary"
                                    >
                                        Реєстрація
                                    </Btn>
                                </Grid>
                            </Grid>
                        ) : (
                            <UserMenu config={props.config} setPage={props.setPage} setIsGuest={props.setIsGuest} />
                        )}
                    </Grid>
                </Grid>
            </div>
        </Container>
    );
}
