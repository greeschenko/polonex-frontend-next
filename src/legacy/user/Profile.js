import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";
import RightTabs from "../components/RightTabs.js";
import RightTab from "../components/RightTab.js";

import HomeIcon from "@material-ui/icons/Home";
import PersonIcon from "@material-ui/icons/Person";
import RoomIcon from "@material-ui/icons/Room";
import AccountBalanceWalletIcon from "@material-ui/icons/AccountBalanceWallet";
import DescriptionIcon from "@material-ui/icons/Description";
import LockIcon from "@material-ui/icons/Lock";
import SettingsIcon from "@material-ui/icons/Settings";

import ProfileAddress from "./ProfileAddress.js";
import ProfileBank from "./ProfileBank.js";
import ProfileDocs from "./ProfileDocs.js";
import ProfileInfo from "./ProfileInfo.js";
import ProfilePassChange from "./ProfilePassChange.js";
import ProfilePersonal from "./ProfilePersonal.js";
import ProfileSettings from "./ProfileSettings.js";

const useStyles = makeStyles((theme) => ({
    root: {},
    tabs: {
        //borderLeft: `1px solid ${theme.palette.divider}`,
        //height: "100vh",
    },
}));

function a11yProps(index) {
    return {
        id: `vertical-tab-${index}`,
        "aria-controls": `vertical-tabpanel-${index}`,
    };
}

const Label = function (props) {
    return (
        <div style={{ display: "flex" }}>
            {props.icon}
            <Typography style={{ paddingLeft: "0.5em" }} component="span">
                {props.label}
            </Typography>
        </div>
    );
};

export default function Menu(props) {
    const classes = useStyles();
    const [value, setValue] = React.useState(0);
    const [page, setPage] = React.useState("personal");
    return (
        <Container component="main" maxWidth="xl">
            <CssBaseline />
            <Grid container direction="row" style={{ paddingTop: "2em" }}>
                <Grid item xs={8}>
                    <Typography component="h1" variant="h5">
                        Особистий профіль
                    </Typography>
                    {(page == "address" && <ProfileAddress />) ||
                        (page == "bank" && <ProfileBank />) ||
                        (page == "docs" && <ProfileDocs />) ||
                        (page == "info" && <ProfileInfo />) ||
                        (page == "passchange" && <ProfilePassChange />) ||
                        (page == "personal" && <ProfilePersonal />) ||
                        (page == "settings" && <ProfileSettings />)}
                </Grid>
                <Grid item xs={4}>
                    <RightTabs
                        className={classes.tabs}
                        orientation="vertical"
                        variant="scrollable"
                        value={value}
                        indicatorColor="primary"
                        //onChange={handleChange}
                        aria-label="Vertical tabs example"
                    >
                        <RightTab
                            icon={
                                <Label
                                    icon={<HomeIcon />}
                                    label="Особисті дані"
                                />
                            }
                            onClick={() => {
                                setPage("personal");
                                setValue(0);
                            }}
                        />
                        <RightTab
                            icon={
                                <Label
                                    icon={<PersonIcon />}
                                    label="Інформація про учасника торгів"
                                />
                            }
                            onClick={() => {
                                setPage("info");
                                setValue(1);
                            }}
                        />
                        <RightTab
                            icon={<Label icon={<RoomIcon />} label="Адреса" />}
                            onClick={() => {
                                setPage("address");
                                setValue(2);
                            }}
                        />
                        <RightTab
                            icon={
                                <Label
                                    icon={<AccountBalanceWalletIcon />}
                                    label="Банківські реквізити"
                                />
                            }
                            onClick={() => {
                                setPage("bank");
                                setValue(3);
                            }}
                        />
                        <RightTab
                            icon={
                                <Label
                                    icon={<DescriptionIcon />}
                                    label="Електронні документи"
                                />
                            }
                            onClick={() => {
                                setPage("docs");
                                setValue(4);
                            }}
                        />
                        <RightTab
                            icon={
                                <Label
                                    icon={<LockIcon />}
                                    label="Зміна пароля"
                                />
                            }
                            onClick={() => {
                                setPage("passchange");
                                setValue(5);
                            }}
                        />
                        <RightTab
                            icon={
                                <Label
                                    icon={<SettingsIcon />}
                                    label="Налаштування повідомлень"
                                />
                            }
                            onClick={() => {
                                setPage("settings");
                                setValue(6);
                            }}
                        />
                    </RightTabs>
                </Grid>
            </Grid>
        </Container>
    );
}
