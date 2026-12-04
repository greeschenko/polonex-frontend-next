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

    function handleDeleteAbort() {
        setDeleteOpen(false);
        setDeleteItem(0);
    }

    function handleDeleteAsk(id) {
        setDeleteOpen(true);
        setDeleteItem(id);
    }

    function handleClickEdit(id, content, type) {
        const c = JSON.parse(content);
        props.setDataForEdit(c);
        props.setDraftId(id);
        if (c.sellingMethod && c.sellingMethod.indexOf("railwayCargo") != -1) {
            if (c.sellingMethod.indexOf("dutch") != -1) {
                props.setPage("form_uz_dutch");
            } else {
                props.setPage("form_uz");
            }
        } else {
            if (type == "RegistryObject") {
                props.setPage("registerobjectform");
            } else if (type == "LeaseRequest") {
                props.setPage("leaserequestform");
            } else if (type == "LeaseAction") {
                props.setPage("leaseactionform");
            }
        }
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
        c["workgroup"] = JSON.stringify(props.config.PROUSERWORKGROUP.groupids);
        setSearchData(c);

        fetch("/api/cdb3/logs/all" + encodeQueryData(searchData), {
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
                            setCount(res.count);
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
            <CssBaseline />
            <div className={classes.formwrap}>
                <Paper component="form" className={classes.root}>
                    <SearchIcon color="primary" />
                    <InputBase
                        className={classes.input}
                        placeholder="Найменування або номер елемента реєстру..."
                        inputProps={{
                            "aria-label": "search google maps",
                        }}
                        onChange={handleSearch}
                    />
                    {/*<Divider className={classes.divider} orientation="vertical" />
                    <Btn endIcon={<ExpandMoreIcon />} onClick={handleClickStatus}>
                        {typeList[selectedtype]}
                    </Btn>
                    <Menu id="status-menu" anchorEl={statusAnchorEl} keepMounted open={Boolean(statusAnchorEl)} onClose={handleCloseStatus}>
                        {Object.keys(typeList).map((index) => {
                            return (
                                <MenuItem
                                    key={index}
                                    onClick={() => {
                                        setSelectedType(index);
                                        setStatusAnchorEl(null);
                                        setDataChange(datachange + 1);
                                    }}
                                >
                                    {typeList[index]}
                                </MenuItem>
                            );
                        })}
                    </Menu>*/}
                </Paper>
                <Btn type="submit" variant="contained" color="primary" className={classes.submit}>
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
                </Btn>
            </div>
            {count == 0 ? (
                <div>Результатів не знайдено</div>
            ) : (
                <div>
                    {Object.keys(data).map((index) => {
                        return (
                            <Paper key={index} className={classes.item}>
                                <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                                    <Grid item xs={2}>
                                        {data[index].user_id}
                                    </Grid>
                                    <Grid item xs={3}>
                                        {data[index].ip}
                                    </Grid>
                                    <Grid item xs={3}>
                                        {data[index].msg}
                                    </Grid>
                                    <Grid item xs={2}>
                                        {data[index].code}
                                    </Grid>
                                    <Grid item xs={2}>
                                        <DateFormater period={data[index].UpdatedAt} />
                                    </Grid>
                                </Grid>
                            </Paper>
                        );
                    })}
                </div>
            )}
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
