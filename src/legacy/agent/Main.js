import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";

import CircularProgress from "@material-ui/core/CircularProgress";

const useStyles = makeStyles((theme) => ({
    root: { padding: "1em" },
    item: { padding: "1em", cursor: "pointer" },
}));

function encodeQueryData(data) {
    const ret = [];
    ret.push("?");
    for (let d in data) ret.push(encodeURIComponent(d) + "=" + encodeURIComponent(data[d]));
    return ret.join("&");
}

const RoleList = {
    memb: "Учасник",
    org: "Організатор",
    admin: "Адмін",
};

export default function Bids(props) {
    const classes = useStyles();
    const [data, setData] = React.useState({});
    const [datachange, setDataChange] = React.useState(0);
    const [loaded, setLoaded] = React.useState(0);
    const [searchData, setSearchData] = React.useState({});

    React.useEffect(() => {
        var c = searchData;
        //c["sort"] = sort;
        setSearchData(c);

        setLoaded(0);
        fetch("/prozorrosale/user/ref-list" + encodeQueryData(searchData), {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        console.log(res);
                        setData(res);
                        setLoaded(1);
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message); //=> String
            }
        );
    }, [datachange]);

    return (
        <Container className={classes.root} component="main" maxWidth="lg">
            <CssBaseline />
            <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                <Grid item>
                    <Typography component="h1" variant="h5">
                        Сторінка партнера
                    </Typography>
                </Grid>
            </Grid>
            <br />
            <br />
            {/*<AlertDialogSlide
                open={deleteopen}
                handleAbort={handleDeleteAbort}
                handleConfirm={handleDelete}
                msg="Підтвердіть будь ласка видалення чернетки"
            />*/}

            {loaded == 0 ? (
                <CircularProgress color="inherit" size={20} />
            ) : data != null ? (
                Object.keys(data).map((index) => {
                    return (
                        <Paper
                            onClick={() => {
                                window.open("/site/cdb3/agentpage/" + data[index].id);
                            }}
                            key={index}
                            className={classes.item}
                        >
                            <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                                <Grid className={classes.item} item sm={12} md={4}>
                                    {data[index].email}
                                </Grid>
                                <Grid className={classes.item} item sm={12} md={4}>
                                    {data[index].name}
                                </Grid>
                                <Grid className={classes.item} item sm={12} md={4}>
                                    {RoleList[data[index].role] ? RoleList[data[index].role] : "Кандидат"}
                                </Grid>
                                {/*<Grid item>{data[index].bid.bidders[0].identifier.legalName.uk_UA}</Grid>
                                <Grid item>
                                    {data[index].bid.value != undefined ? (
                                        <NumberFormat
                                            value={data[index].bid.value.amount}
                                            displayType={"text"}
                                            thousandSeparator={" "}
                                            //prefix={"$"}
                                        />
                                    ) : (
                                        ""
                                    )}
                                </Grid>
                                <Grid item>{data[index].bid.status}</Grid>*/}
                            </Grid>
                        </Paper>
                    );
                })
            ) : (
                "Користувачів не знайдено."
            )}
            {/*<div className={classes.paginationwrap}>
                <TablePagination
                    className={classes.pagination}
                    component="nav"
                    rowsPerPageOptions={[5, 10, 25]}
                    page={page}
                    rowsPerPage={perpage}
                    count={count}
                    onChangePage={(e, p) => {
                        var c = searchData;
                        c["offset"] = p * perpage;
                        setSearchData(c);
                        setDataChange(datachange + 1);
                        setPage(p);
                    }}
                    onChangeRowsPerPage={(e) => {
                        setPerPage(e.target.value);
                        var c = searchData;
                        c["limit"] = e.target.value;
                        setSearchData(c);
                        setDataChange(datachange + 1);
                    }}
                />
            </div>*/}
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
        </Container>
    );
}
