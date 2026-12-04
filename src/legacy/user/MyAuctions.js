import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Typography from "@material-ui/core/Typography";
import AuctionMini from "../components/AuctionMini.js";

const useStyles = makeStyles((theme) => ({
    root: {
        paddingTop: "2em",
    },
    list: {
        margin: "2em 0",
    },
}));

const data = [
    {
        title:
            "Нежитлове приміщення загальною площею 39,3 кв.м за адресою: м. Чернігів, вул. Кирпоноса, 6",
        type: "Англійський аукціон",
        price_primary: "1 987 035.72",
        price_discount: "-50%",
        price_secondary: "787 035.72",
        price_old: "2 672 022.72",
        status: "Прийняття заяв на участь",
        status_date: "по 08.11.2020 16:30",
        isFav: true,
    },
    {
        title:
            "Нежитлове приміщення загальною площею 39,3 кв.м за адресою: м. Чернігів, вул. Кирпоноса, 6",
        type: "Англійський аукціон",
        price_primary: "1 987 035.72",
        price_discount: "-50%",
        price_secondary: "787 035.72",
        price_old: "2 672 022.72",
        status: "Прийняття заяв на участь",
        status_date: "по 08.11.2020 16:30",
        isFav: false,
    },
    {
        title:
            "Нежитлове приміщення загальною площею 39,3 кв.м за адресою: м. Чернігів, вул. Кирпоноса, 6",
        type: "Англійський аукціон",
        price_primary: "1 987 035.72",
        price_discount: "-50%",
        price_secondary: "787 035.72",
        price_old: "2 672 022.72",
        status: "Прийняття заяв на участь",
        status_date: "по 08.11.2020 16:30",
        isFav: false,
    },
    {
        title:
            "Нежитлове приміщення загальною площею 39,3 кв.м за адресою: м. Чернігів, вул. Кирпоноса, 6",
        type: "Англійський аукціон",
        price_primary: "1 987 035.72",
        price_discount: "-50%",
        price_secondary: "787 035.72",
        price_old: "2 672 022.72",
        status: "Прийняття заяв на участь",
        status_date: "по 08.11.2020 16:30",
        isFav: true,
    },
];

export default function Menu(props) {
    const classes = useStyles();
    return (
        <Container className={classes.root} component="main" maxWidth="xl">
            <CssBaseline />
            <Typography component="h1" variant="h5">
                Мої аукціони
            </Typography>
            <div className={classes.list}>
                {Object.keys(data).map((index) => {
                    return (
                        <AuctionMini
                            index={index}
                            data={data}
                            setPage={props.setPage}
                        />
                    );
                })}
            </div>
        </Container>
    );
}
