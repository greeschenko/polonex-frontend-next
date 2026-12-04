import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Container from "@material-ui/core/Container";
import CssBaseline from "@material-ui/core/CssBaseline";

import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import Pagination from "@material-ui/lab/Pagination";

import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";

const useStyles = makeStyles((theme) => ({
    root: {
        marginTop: "2em",
    },
    table: {
        minWidth: 650,
    },
    account: {
        textAlign: "right",
    },
    paginationwrap: {
        textAlign: "center",
        padding: "2em",
    },
    pagination: {
        display: "inline-block",
    },
}));

const data = [
    {
        id: "342",
        date: "1.05.2020",
        sender: "ТБ Polonex",
        sum: "-322 343.34 грн.",
        msg:
            "Оплата комісіїї в розмірі 3% за участь в аукціоні № UA-EA-2019-02-01-000003-1",
        account: "78 933 843.45 грн.",
    },
    {
        id: "342",
        date: "1.05.2020",
        sender: "ТБ Polonex",
        sum: "-322 343.34 грн.",
        msg:
            "Оплата комісіїї в розмірі 3% за участь в аукціоні № UA-EA-2019-02-01-000003-1",
        account: "78 933 843.45 грн.",
    },
    {
        id: "342",
        date: "1.05.2020",
        sender: "ТБ Polonex",
        sum: "-322 343.34 грн.",
        msg:
            "Оплата комісіїї в розмірі 3% за участь в аукціоні № UA-EA-2019-02-01-000003-1",
        account: "78 933 843.45 грн.",
    },
    {
        id: "342",
        date: "1.05.2020",
        sender: "ТБ Polonex",
        sum: "-322 343.34 грн.",
        msg:
            "Оплата комісіїї в розмірі 3% за участь в аукціоні № UA-EA-2019-02-01-000003-1",
        account: "78 933 843.45 грн.",
    },
    {
        id: "342",
        date: "1.05.2020",
        sender: "ТБ Polonex",
        sum: "-322 343.34 грн.",
        msg:
            "Оплата комісіїї в розмірі 3% за участь в аукціоні № UA-EA-2019-02-01-000003-1",
        account: "78 933 843.45 грн.",
    },
];

export default function Menu(props) {
    const classes = useStyles();
    return (
        <Container className={classes.root} component="main" maxWidth="xl">
            <CssBaseline />
            <Grid container spacing={3}>
                <Grid xs={6} item>
                    <Typography component="h1" variant="h5">
                        Особистий рахунок
                    </Typography>
                </Grid>
                <Grid className={classes.account} xs={6} item>
                    <Box
                        style={{ paddingRight: "0.5em" }}
                        component="span"
                        color="text.primary"
                    >
                        На Вашому рахунку:
                    </Box>
                    <Box
                        style={{ paddingRight: "0.25em" }}
                        component="span"
                        color="primary.main"
                        fontSize="h6.fontSize"
                        fontWeight="fontWeightBold"
                    >
                        76 987 345.45
                    </Box>
                    <Box component="span">грн.</Box>
                </Grid>
            </Grid>
            <Table className={classes.table} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell align="right">ID</TableCell>
                        <TableCell align="right">Створено</TableCell>
                        <TableCell align="right">Відправник</TableCell>
                        <TableCell align="right">Сума</TableCell>
                        <TableCell align="right">Повідомлення</TableCell>
                        <TableCell align="right">Залишок на рахунку</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {Object.keys(data).map((index) => (
                        <TableRow key={index}>
                            <TableCell align="right">
                                {data[index].id}
                            </TableCell>
                            <TableCell align="right">
                                {data[index].date}
                            </TableCell>
                            <TableCell align="right">
                                {data[index].sender}
                            </TableCell>
                            <TableCell align="right">
                                {data[index].sum}
                            </TableCell>
                            <TableCell align="right">
                                {data[index].msg}
                            </TableCell>
                            <TableCell align="right">
                                {data[index].account}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <div className={classes.paginationwrap}>
                <Pagination
                    className={classes.pagination}
                    count={10}
                    variant="outlined"
                    color="primary"
                />
            </div>
        </Container>
    );
}
