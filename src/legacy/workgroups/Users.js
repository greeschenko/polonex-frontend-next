import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
//import MyDrawer from "../components/Drawer.js";

import TablePagination from "@material-ui/core/TablePagination";
import Paper from "@material-ui/core/Paper";
import IconButton from "@material-ui/core/IconButton";
import EditIcon from "@material-ui/icons/Edit";
import CloseIcon from "@material-ui/icons/Close";
import AlertDialogSlide from "../components/AlertDialogSlide.js";

import SearchIcon from "@material-ui/icons/Search";
import InputBase from "@material-ui/core/InputBase";
import Divider from "@material-ui/core/Divider";
import Btn from "../components/Btn.js";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import AddIcon from "@material-ui/icons/Add";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "2px 4px",
        display: "flex",
        alignItems: "center",
        flexGrow: 1,
    },
    paginationwrap: {
        textAlign: "center",
        padding: "2em",
    },
    pagination: {
        display: "inline-block",
    },
    item: {
        marginBottom: "0.5em",
        padding: "1em",
    },
    formwrap: {
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
    },
    input: {
        marginLeft: theme.spacing(1),
        flex: 1,
    },
}));

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

export default function ViewOne(props) {
    const classes = useStyles();
    const [data, setData] = React.useState({});
    const [datachange, setDataChange] = React.useState(0);

    const [searchData, setSearchData] = React.useState({});

    const [count, setCount] = React.useState(0);
    const [page, setPage] = React.useState(0);
    const [perpage, setPerPage] = React.useState(5);

    const [deleteopen, setDeleteOpen] = React.useState(false);
    const [deleteitem, setDeleteItem] = React.useState(0);

    const [extendOpen, setExtendOpen] = React.useState(false);

    function encodeQueryData(data) {
        const ret = [];
        ret.push("?");
        for (let d in data) ret.push(encodeURIComponent(d) + "=" + encodeURIComponent(data[d]));
        return ret.join("&");
    }

    React.useEffect(() => {
        var c = searchData;
        //c["sort"] = sort;
        c["id"] = props.config.PROUSERID;
        setSearchData(c);

        fetch("/prozorrosale/user/mygroupusers" + encodeQueryData(searchData), {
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
                        if (res.errors != null) {
                            console.log(res.errors);
                        } else {
                            console.log(res.data);
                            setData(res.data);
                            //setCount(res.count);
                        }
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
        <Container component="main" maxWidth="xl">
            <CssBaseline />

            {data == undefined || data.length == 0 ? (
                <div>Результатів не знайдено</div>
            ) : (
                <div>
                    {Object.keys(data).map((index) => {
                        return (
                            <Paper key={index} className={classes.item}>
                                <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                                    <Grid item xs={6}>
                                        {data[index].email}
                                    </Grid>
                                    <Grid item xs={3}>
                                        {data[index].lastname}
                                    </Grid>
                                    <Grid item xs={3}>
                                        {data[index].firstname}
                                    </Grid>
                                </Grid>
                            </Paper>
                        );
                    })}
                </div>
            )}
        </Container>
    );
}
