import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";

import MapIcon from "@material-ui/icons/Map";
import ApartmentIcon from "@material-ui/icons/Apartment";
import DriveEtaIcon from "@material-ui/icons/DriveEta";
import EmojiTransportationIcon from "@material-ui/icons/EmojiTransportation";
import BusinessIcon from "@material-ui/icons/Business";

import GavelIcon from "@material-ui/icons/Gavel";
import PublicIcon from "@material-ui/icons/Public";
import RoomIcon from "@material-ui/icons/Room";
import WorkIcon from "@material-ui/icons/Work";
import WorkOutlineIcon from "@material-ui/icons/WorkOutline";
import AccountBalanceIcon from "@material-ui/icons/AccountBalance";

import DirectionsTransitIcon from "@material-ui/icons/DirectionsTransit";
import CategoryIcon from "@material-ui/icons/Category";
import NatureIcon from "@material-ui/icons/Nature";

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
        marginBottom: "3em",
    },
    paper: {
        height: 150,
        width: 200,
        backgroundColor: "white",
        color: "#666fef",
        cursor: "pointer",
    },
    papermini: {
        height: 150,
        width: 160,
        backgroundColor: "#005e96",
        color: "white",
        cursor: "pointer",
    },
    papericon: {
        textAlign: "center",
        padding: "2em",
    },
    papertitle: {
        textAlign: "center",
    },
    control: {
        padding: theme.spacing(2),
    },
}));

const menuList = [
    {
        label: "Нерухомість",
        icon: <ApartmentIcon fontSize="large" />,
        url: "/prozorrosale/auctions/realestate",
    },
    {
        label: "Земля",
        icon: <MapIcon fontSize="large" />,
        url: "/prozorrosale/auctions/land",
    },
    {
        label: "Права вимоги (ФГВФО)",
        icon: <GavelIcon fontSize="large" />,
        url: "/prozorrosale/auctions/rightofclaim",
    },
    {
        label: "Транспорт",
        icon: <DriveEtaIcon fontSize="large" />,
        url: "/prozorrosale/auctions/transport",
    },
    {
        label: "Майно",
        icon: <EmojiTransportationIcon fontSize="large" />,
        url: "/prozorrosale2/auctions/sale",
    },
    {
        label: "Оренда",
        icon: <WorkIcon fontSize="large" />,
        url: "/prozorrosale2/auctions/lease",
    },
    /*{
        label: "Нерухомість",
        icon: <BusinessIcon fontSize="large" />,
        url: "/prozorrosale2/auctions/realestate",
    },*/
    {
        label: "Мала приватизація",
        icon: <WorkOutlineIcon fontSize="large" />,
        url: "/prozorrosale2/auctions/small-scale-privatization",
    },
    {
        label: "Оренда землі",
        icon: <RoomIcon fontSize="large" />,
        url: "/prozorrosale2/auctions/land-lease",
    },
    {
        label: "Геонадра",
        icon: <PublicIcon fontSize="large" />,
        url: "/prozorrosale2/auctions/geonadra",
    },
    {
        label: "Оренда УЗ",
        icon: <DirectionsTransitIcon fontSize="large" />,
        url: "/site/cdb3",
    },
    {
        label: "Банкрутство",
        icon: <AccountBalanceIcon fontSize="large" />,
        url: "/prozorrosale2/auctions/collapse",
    },
    {
        label: "Брухт",
        icon: <CategoryIcon fontSize="large" />,
        url: "/prozorrosale2/auctions/scrap-metal",
    },
    {
        label: "Ліс",
        icon: <NatureIcon fontSize="large" />,
        url: "/prozorrosale2/auctions/forest",
    },
];

export default function Tilemenu(props) {
    const classes = useStyles();

    return (
        <Grid container className={classes.root} spacing={2}>
            <Grid
                item
                xs={12}
                //xl={2}
            ></Grid>
            <Grid
                item
                xs={12}
                //xl={8}
            >
                <Grid container className={classes.demo} justify="center" spacing={2}>
                    {Object.keys(menuList).map((index) => (
                        <Grid xs={props.isMobile ? 6 : false} key={index} item>
                            <Paper
                                elevation={3}
                                className={props.isMobile ? classes.papermini : classes.paper}
                                onClick={() => {
                                    window.location = menuList[index].url;
                                }}
                            >
                                <div className={classes.papericon}>{menuList[index].icon}</div>
                                <div className={classes.papertitle}>{menuList[index].label}</div>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Grid>
        </Grid>
    );
}

/*const menuList = [
    {
        label: "Комерційна нерухомість",
        icon: "",
        url: "",
    },
    {
        label: "Житлова нерухомість",
        icon: "",
        url: "",
    },
    {
        label: "Приватизація",
        icon: "",
        url: "",
    },
    {
        label: "Оренда нерухомості",
        icon: "",
        url: "",
    },
    {
        label: "Майно банкрутів",
        icon: "",
        url: "",
    },
    {
        label: "Земельні ділянки",
        icon: "",
        url: "",
    },
    {
        label: "Ліс",
        icon: "",
        url: "",
    },
    {
        label: "Транспорт",
        icon: "",
        url: "",
    },
    {
        label: "Оренда вагонів",
        icon: "",
        url: "",
    },
    {
        label: "Геонадра",
        icon: "",
        url: "",
    },
    {
        label: "Меблі та офісна техніка",
        icon: "",
        url: "",
    },
    {
        label: "Вторсировина (металобрухт)",
        icon: "",
        url: "",
    },
    {
        label: "Спиртова галузь",
        icon: "",
        url: "",
    },
];*/
