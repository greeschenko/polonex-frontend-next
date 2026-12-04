import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Typography from '@material-ui/core/Typography';
//import MyDrawer from "../components/Drawer.js";

import TablePagination from "@material-ui/core/TablePagination";
import Paper from "@material-ui/core/Paper";
import IconButton from "@material-ui/core/IconButton";
import EditIcon from "@material-ui/icons/Edit";
import CloseIcon from "@material-ui/icons/Close";
import FileCopyIcon from '@material-ui/icons/FileCopy';
import AlertDialogSlide from "../components/AlertDialogSlide.js";

import SearchIcon from "@material-ui/icons/Search";
import InputBase from "@material-ui/core/InputBase";
import Divider from "@material-ui/core/Divider";
import Btn from "../components/Btn.js";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import AddIcon from "@material-ui/icons/Add";

import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";

import PublishrequestsForm from "./PublishrequestsForm.js"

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

const getTypeName = (c, t) => {
    var res = "";
    Object.keys(TypeList).map((index) => {
        if (c.indexOf(index) != -1) {
            res = TypeList[index];
        }
    });

    Object.keys(RegisterTypeList).map((index) => {
        if (t == index) {
            res = RegisterTypeList[index];
        }
    });

    return res;
};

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
    const [formopen, setFormOpen] = React.useState(false);
    const [data, setData] = React.useState({});
    const [datachange, setDataChange] = React.useState(0);

    const [searchData, setSearchData] = React.useState({});

    const [count, setCount] = React.useState(0);
    const [page, setPage] = React.useState(0);
    const [perpage, setPerPage] = React.useState(5);

    const [deleteopen, setDeleteOpen] = React.useState(false);
    const [deleteitem, setDeleteItem] = React.useState(0);

    const [extendOpen, setExtendOpen] = React.useState(false);

    const [selectedtype, setSelectedType] = React.useState("allallall");
    const [statusAnchorEl, setStatusAnchorEl] = React.useState(null);

    const [upid, setUpid] = React.useState(0);
    const [uptitle, setUptitle] = React.useState("");
    const [updocs, setUpdocs] = React.useState([]);

    const handleCloseStatus = () => {
        setStatusAnchorEl(null);
    };

    function handleDeleteAbort() {
        setDeleteOpen(false);
        setDeleteItem(0);
    }

    function handleDeleteAsk(id) {
        setDeleteOpen(true);
        setDeleteItem(id);
    }

    function handleClickEdit(id, title, content) {
        const c = JSON.parse(content);
        setUpid(id);
        setUptitle(title);
        setUpdocs(c)
        setFormOpen(true);
    }

    function handleDelete() {
        var method = "DELETE";
        var url = "/api/cdb3/procedures/publishrequests/" + deleteitem;
        fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            console.log(res.error);
                        } else {
                            setDataChange(datachange + 1);
                            setDeleteItem(0);
                            setDeleteOpen(false);
                            //alert("Чернетку видалено");
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message); //=> String
            }
        );
    }

    function encodeQueryData(data) {
        const ret = [];
        ret.push("?");
        for (let d in data) ret.push(encodeURIComponent(d) + "=" + encodeURIComponent(data[d]));
        return ret.join("&");
    }

    React.useEffect(() => {
        var c = searchData;
        //c["sort"] = sort;
        c["type"] = selectedtype;
        setSearchData(c);

        fetch("/api/cdb3/procedures/publishrequests" + encodeQueryData(searchData), {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            console.log(res.errors);
                        } else {
                            console.log(res.data);
                            setData(res.data);
                            setCount(res.count);
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message); //=> String
            }
        );
    }, [datachange]);

    function handleSearch(e) {
        var v = e.target.value;
        if (v.length == 0) {
            setSearchData({});
        }
        if (v.length >= 2) {
            setSearchData({
                all: v,
            });
        }
        setDataChange(datachange + 1);
    }

    const handleClickStatus = (event) => {
        setStatusAnchorEl(event.currentTarget);
    };

    return (
        <Container component="main" maxWidth="xl">
            <PublishrequestsForm
                open={formopen}
                setOpen={setFormOpen}
                config={props.config}
                upid={upid}
                uptitle={uptitle}
                updocs={updocs}
                setUpid={setUpid}
                setUptitle={setUptitle}
                setUpdocs={setUpdocs}
                setPage={props.setPage}
                setDataForEdit={props.setDataForEdit}
            />
            <Grid container spacing={2}>
                <Grid item xs={9}>
                    <Typography variant="h5" component="h1">
                        Заявки до адміністрації на публікацію ауціонів
                    </Typography>
                </Grid>
                <Grid item xs={3} style={{ textAlign: "right" }}>
                    <Btn
                        variant="outlined"
                        color="primary"
                        onClick={() => {
                            setFormOpen(!formopen);
                        }}
                    >
                        Додати заявку
                    </Btn>
                </Grid>
            </Grid>
            <CssBaseline />
            <AlertDialogSlide
                open={deleteopen}
                handleAbort={handleDeleteAbort}
                handleConfirm={handleDelete}
                msg="Підтвердіть будь ласка видалення запиту"
            />
            <div className={classes.formwrap}>
                <Paper component="form" className={classes.root}>
                    <SearchIcon color="primary" />
                    <InputBase
                        className={classes.input}
                        placeholder="Найменування..."
                        inputProps={{
                            "aria-label": "search google maps",
                        }}
                        onChange={handleSearch}
                    />
                    {/*
                    <Divider className={classes.divider} orientation="vertical" />
                    <Btn endIcon={<ExpandMoreIcon />} onClick={handleClickStatus}>
                        {TypeList[selectedtype]}
                    </Btn>
                    <Menu id="status-menu" anchorEl={statusAnchorEl} keepMounted open={Boolean(statusAnchorEl)} onClose={handleCloseStatus}>
                        {Object.keys(TypeList).map((index) => {
                            return (
                                <MenuItem
                                    key={index}
                                    onClick={() => {
                                        setSelectedType(index);
                                        setStatusAnchorEl(null);
                                        setDataChange(datachange + 1);
                                    }}
                                >
                                    {TypeList[index]}
                                </MenuItem>
                            );
                        })}
                    </Menu>
                    */}
                </Paper>
                {/*<Btn type="submit" variant="contained" color="primary" className={classes.submit}>
                    Пошук
                </Btn>
                <Btn
                    variant="outlined"
                    color="primary"
                    className={classes.submit}
                    disabled
                    onClick={() => {
                        setExtendOpen(!extendOpen);
                    }}
                >
                    {extendOpen ? <RemoveIcon /> : <AddIcon />}
                </Btn>*/}
            </div>
            {Object.keys(data).map((index) => {
                return (
                    <Paper key={index} className={classes.item}>
                        <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                            <Grid item xs={8}>
                                {data[index].title || "Чернетка"}
                            </Grid>
                            <Grid item xs={3}>
                                <DateFormater period={data[index].UpdatedAt} />
                            </Grid>
                            <Grid item xs={1}>
                                {/*<IconButton
                                    className={classes.iconButton}
                                    aria-label="Copy"
                                    size="small"
                                    onClick={handleCopy.bind(this, data[index].ID)}
                                >
                                    <FileCopyIcon />
                                </IconButton>*/}
                                <IconButton
                                    className={classes.iconButton}
                                    aria-label="Edit"
                                    size="small"
                                    onClick={handleClickEdit.bind(this, data[index].ID, data[index].title, data[index].documents)}
                                >
                                    <EditIcon />
                                </IconButton>
                                <IconButton
                                    size="small"
                                    className={classes.iconButton}
                                    aria-label="Delete"
                                    onClick={handleDeleteAsk.bind(this, data[index].ID)}
                                >
                                    <CloseIcon />
                                </IconButton>
                            </Grid>
                        </Grid>
                    </Paper>
                );
            })}
            <div className={classes.paginationwrap}>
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
            </div>
        </Container>
    );
}
