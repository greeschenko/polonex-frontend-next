import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";

//import TelegramIcon from "@material-ui/icons/Telegram";
//import EmailIcon from "@material-ui/icons/Email";
//import WhatsAppIcon from "@material-ui/icons/WhatsApp";

import FacebookIcon from "@material-ui/icons/Facebook";
import YouTubeIcon from "@material-ui/icons/YouTube";

import Btn from "../components/Btn.js";

import IconButton from "@material-ui/core/IconButton";

import Container from "@material-ui/core/Container";

import SvgIcon from "@material-ui/core/SvgIcon";
import SkypeIcon from "../icons/skype.svg";

const useStyles = makeStyles((theme) => ({
    root: {
        color: "#4a50c8",
        //background: "#ffd70042",
    },
    line: {
        //borderTop: "1px solid #005e96",
        padding: "2em",
    },
    phones: {},
    suport: {
        textAlign: "center",
    },
    social: {
        textAlign: "center",
    },
    reglament: {
        textAlign: "right",
    },
}));

export default function Main(props) {
    const classes = useStyles();

    return (
        <Container className={classes.root} component="main" maxWidth="xl">
            <div className={classes.line}>
                <Grid container spacing={2}>
                    <Grid item xs={12} md={3} style={{ textAlign: props.isMobile ? "center" : "left" }}>
                        <b>Контакти</b>
                        <br />
                        +38 (044) 223-40-27
                        <br />
                        +38 (067) 333-40-27
                        <br />
                        Пн. - Пт. 09:00 - 18:00
                        <br />
                        м. Київ, вул. Глибочицька, буд. 32-Б, оф. 144
                    </Grid>
                    <Grid item xs={12} md={3} className={classes.social}>
                        <b>Соцмережі Polonex</b>
                        <br />
                        <IconButton id="facebookicon" href="https://www.facebook.com/polonex.com.ua/" target="_blank" color="primary" aria-label="Polonex у Facebook" rel="noopener noreferrer">
                            <FacebookIcon style={{ fontSize: 40 }} />
                        </IconButton>
                        <IconButton id="youtubeicon" color="primary" disabled aria-label="YouTube">
                            <YouTubeIcon style={{ fontSize: 40 }} />
                        </IconButton>
                        <IconButton id="skypeicon" href="skype:polonex44?chat" aria-label="Skype" rel="noopener noreferrer">
                            <SvgIcon component={SkypeIcon} color="primary" viewBox="0 0 500 500"></SvgIcon>
                        </IconButton>
                    </Grid>
                    {/*<Grid item xs={12} md={3} className={classes.suport} style={{ textAlign: props.isMobile ? "center" : "center" }}>
                        {[>
                        <b>Технічна підтримка Polonex</b>
                        <br />
                        <div>
                            <IconButton href="mailto:greeschenko@gmail.com" target="_blank" color="primary">
                                <EmailIcon style={{ fontSize: 40 }} />
                            </IconButton>
                            <IconButton href="https://t.me/OlexHryschenko" target="_blank" color="primary">
                                <TelegramIcon style={{ fontSize: 40 }} />
                            </IconButton>
                            <IconButton disabled color="primary">
                                <WhatsAppIcon style={{ fontSize: 40 }} />
                            </IconButton>
                        </div>
                        <]}
                        <Btn size="small" color="primary" href="/prozorrosale/auctions/public" target="_blank">
                            Архів (ФГВФО)
                        </Btn>
                        <br />
                        <Btn size="small" color="primary" href="https://etp.polonex.com.ua/" target="_blank">
                            Архів
                        </Btn>
                        <br />
                        <Btn size="small" color="primary" href="/auction/deals/publiclist" target="_blank">
                            Аукціони ОПЗ
                        </Btn>
                    </Grid>*/}
                    <Grid item xs={12} md={3} style={{ textAlign: props.isMobile ? "center" : "right" }}>
                        <Btn size="small" color="inherit" href="/tariffs.html" target="_blank">
                            Винагорода оператора
                        </Btn>
                        <br />
                        <Btn size="small" color="inherit" href="/reglaments.html" target="_blank">
                            Регламенти
                        </Btn>
                        <br />
                        <Btn size="small" color="inherit" href="https://polonex.com.ua/agreement.pdf" target="_blank">
                            Договір приєднання
                        </Btn>
                        <br />
                        <Btn size="small" color="inherit" href="https://docs.google.com/document/d/1LrzQEP8dGy0SGyCTE59-QKRRH_rUjaNdaM6NWaq3kZw/edit?usp=sharing" target="_blank">
                            Інструкція користувача
                        </Btn>
                    </Grid>
                </Grid>
            </div>
        </Container>
    );
}
