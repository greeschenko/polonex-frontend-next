import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Hidden from "@material-ui/core/Hidden";
import IconButton from "@material-ui/core/IconButton";
import Button from "@material-ui/core/Button";
import SvgIcon from "@material-ui/core/SvgIcon";
import WhatsAppIcon from "@material-ui/icons/WhatsApp";
import TelegramIcon from "./legacy/icons/Telegram.svg";
import ViberIcon from "./legacy/icons/Viber.svg";
import { UserConfig } from "../lib/session";

const useStyles = makeStyles((theme) => ({
  root: {
    padding: "1em 0em",
  },
  logoimg: {
    width: "150px",
  },
  phone: {
    padding: "0.25em 1em",
    fontSize: "0.95em",
  },
  authBox: {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(2),
    flexWrap: "wrap",
    justifyContent: "flex-end",
  },
  email: {
    fontWeight: 600,
    color: "#4a50c8",
    wordBreak: "break-all",
  },
}));

type Props = { config: UserConfig };

export default function SiteHeader({ config }: Props) {
  const classes = useStyles();
  const isGuest = !config.PROUSERROLE || config.PROUSERROLE === "guest";

  return (
    <Container component="header" maxWidth="xl">
      <div className={classes.root}>
        <Grid container alignItems="center" spacing={5}>
          <Grid item>
            <a href="/" aria-label="Polonex — на головну">
              <img
                className={classes.logoimg}
                width={150}
                height={78}
                src="/img/LogoNew.png?=0.0.1"
                alt="Polonex"
              />
            </a>
          </Grid>
          <Grid item>
            <a href="/" aria-label="ProZorro.продажі">
              <img
                width={200}
                height={56}
                className={classes.logoimg}
                src="https://polonex.com.ua/img/logo_prozorro.svg?=0.0.1"
                alt="ProZorro.продажі"
              />
            </a>
          </Grid>

          <Grid item style={{ flexGrow: 1 }}>
            <Hidden mdDown implementation="css">
              <Grid container alignItems="center" spacing={1}>
                <Grid item>
                  <div className={classes.phone}>(044) 223 40 27</div>
                  <div className={classes.phone}>(067) 333 40 27</div>
                  <div className={classes.phone}>
                    <a href="mailto:info@polonex.com.ua">info@polonex.com.ua</a>
                  </div>
                </Grid>
                <Grid item>
                  <IconButton href="tg://resolve?domain=polonex44" aria-label="Telegram">
                    <SvgIcon component={TelegramIcon} viewBox="0 0 100 100" />
                  </IconButton>
                  <IconButton href="viber://chat?number=0673334027" aria-label="Viber">
                    <SvgIcon component={ViberIcon} viewBox="0 0 100 100" />
                  </IconButton>
                  <IconButton href="https://wa.me/0673334027" aria-label="WhatsApp">
                    <WhatsAppIcon />
                  </IconButton>
                </Grid>
              </Grid>
            </Hidden>
          </Grid>

          <Grid item>
            {isGuest ? (
              <div className={classes.authBox}>
                <Button
                  variant="contained"
                  color="primary"
                  href="/prozorrosale/user/login"
                >
                  Увійти
                </Button>
                <Button
                  variant="outlined"
                  color="primary"
                  href="/prozorrosale/user/regselect"
                >
                  Реєстрація
                </Button>
              </div>
            ) : (
              <div className={classes.authBox}>
                <span className={classes.email}>{config.PROUSEREMAIL}</span>
                <Button variant="outlined" color="primary" href="/site/cdb3/dashboard">
                  Кабінет
                </Button>
                <Button variant="text" color="primary" href="/prozorrosale/user/logout">
                  Вийти
                </Button>
              </div>
            )}
          </Grid>
        </Grid>
      </div>
    </Container>
  );
}
