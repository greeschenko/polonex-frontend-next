import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
//import MyDrawer from "../components/Drawer.js";

import TablePagination from "@material-ui/core/TablePagination";
import Paper from "@material-ui/core/Paper";
import AlertDialogSlide from "../components/AlertDialogSlide.js";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";

import SearchIcon from "@material-ui/icons/Search";
import InputBase from "@material-ui/core/InputBase";
import Btn from "../components/Btn.js";
import BtnSquare from "../components/BtnSquare.js";


import ClearIcon from "@material-ui/icons/Clear";
import CircularProgress from "@material-ui/core/CircularProgress";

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

const TypeList = {
    allallall: "Всі типи",

    "subsoil-english": "Надра (англійський)",
    "railwayCargo-english": "Вагони УЗ (англійський)",
    "railwayCargo-dutch": "Вагони УЗ (голландський)",
    renewables: "Зелена енергетика",
    "timber-english": "Ліс (англійський)",
    "timber-multiAwards": "Ліс (мультиавард)",
    "dgf-english": "ФГВФО (англійський)",
    "dgf-dutch": "ФГВФО (голландський)",
    "legitimatePropertyLease-english": "Оренда ЗУ (англійський)",
    "legitimatePropertyLease-dutch": "Оренда ЗУ (голландський)",
    "legitimatePropertyLease-priorityEnglish": "Оренда ЗУ (переважне право)",
    "subsoil-english": "Надра (англійський)",
    "subsoil-dutch": "Надра (голландський)",
    "landRental-english": "Оренда землі (англійський)",
    "landSell-english": "Продаж землі (англійський)",
    "landSell-priorityEnglish": "Продаж землі (переважне право)",

    "basicSell-english": "Продаж майна (англійський)",
    "basicSell-dutch": "Продаж майна (голландський)",

    "alienation": "Відчуження майна",

    "commercialSell-english": "Продаж комерційного майна (англійський)",
    "commercialSell-dutch": "Продаж комерційного майна (голландський)",

    RegistryObject: "Обʼєкт реєстру",
    LeaseAction: "Дія реєстру",
    LeaseRequest: "Заявка реєстру",
    LeaseContracts: "Контракт реєстру",
};

const RegisterTypeList = {
    RegistryObject: "Обʼєкт реєстру",
    LeaseAction: "Дія реєстру",
    LeaseRequest: "Заявка реєстру",
    LeaseContracts: "Контракт реєстру",
};

const getTypeName = (c, t) => {
    var res = "";
    Object.keys(TypeList).map((index) => {
        if (c.indexOf(index) != -1) {
            res = TypeList[index];
        }
    });

    Object.keys(RegisterTypeList).map((index) => {
        if (t.indexOf(index) != -1) {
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
    const [data, setData] = React.useState({});
    const [datachange, setDataChange] = React.useState(0);

    const [searchData, setSearchData] = React.useState({});

    const [count, setCount] = React.useState(0);
    const [page, setPage] = React.useState(0);
    const [perpage, setPerPage] = React.useState(30);

    const [deleteopen, setDeleteOpen] = React.useState(false);
    const [deleteitem, setDeleteItem] = React.useState(0);

    const [extendOpen, setExtendOpen] = React.useState(false);

    const [selectedtype, setSelectedType] = React.useState("allallall");
    const [statusAnchorEl, setStatusAnchorEl] = React.useState(null);


    const [deletecandidat, setDeletecandidat] = React.useState(0);

    function handleClickGo(url) {
        window.open(url);
    }

    function handleDeleteAbort() {
        setDeleteOpen(false);
        setDeleteItem(0);
    }

    function handleDeleteAsk(id) {
        setDeleteOpen(true);
        setDeleteItem(id);
    }

    function handleDelete(id) {
        var method = "DELETE";
        var url = "/api/cdb3/sysmsgs/" + id;
        setDeletecandidat(id);
        fetch(url, {
            method: method,
            //body: JSON.stringify({
            //status: "active",
            //}),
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
                        }
                    });
                } else {
                    setDeletecandidat(0);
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
        //c["type"] = selectedtype;
        setSearchData(c);

        fetch("/api/cdb3/sysmsgs" + encodeQueryData(searchData), {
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
            <CssBaseline />
            <AlertDialogSlide
                open={deleteopen}
                handleAbort={handleDeleteAbort}
                handleConfirm={handleDelete}
                msg="Підтвердіть будь ласка видалення чернетки"
            />
            <div className={classes.formwrap}>
                <Paper component="form" className={classes.root}>
                    <SearchIcon color="primary" />
                    <InputBase
                        className={classes.input}
                        placeholder="Пошук по назві або за змістом..."
                        inputProps={{
                            "aria-label": "search google maps",
                        }}
                        onChange={handleSearch}
                    />
                    {
                        /*<Divider className={classes.divider} orientation="vertical" />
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
                        </Menu>*/
                    }
                </Paper>
                <Btn type="submit" variant="outlined" color="primary" className={classes.submit}>
                    Пошук
                </Btn>
                <Btn
                    type="submit"
                    variant="outlined"
                    color="default"
                    className={classes.submcontainedit}
                    onClick={()=>{
                        setDataChange(datachange + 1);
                    }}
                >
                    Оновити
                </Btn>
                <Btn type="submit" variant="outlined" color="secondary" disabled className={classes.submit}>
                    Видалити всі
                </Btn>
            </div>
            {Object.keys(data).map((index) => {
                return (
                    <Paper key={index} className={classes.item}>
                        <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                            <Grid item xs={3}>
                                {data[index].title}
                            </Grid>
                            <Grid item xs={5}>
                                {data[index].content}
                            </Grid>
                            <Grid item xs={3}>
                                <DateFormater period={data[index].UpdatedAt} />
                            </Grid>
                            <Grid item xs={1}>
                                <BtnSquare
                                    onClick={handleClickGo.bind(this, data[index].url)}
                                    size="small"
                                    type="submit"
                                    color="primary"
                                    className={classes.btn}
                                >
                                    <ArrowForwardIcon />
                                </BtnSquare>
                                {deletecandidat == data[index].ID ? (
                                    <CircularProgress color="inherit" size={14} />
                                ) : (
                                    <BtnSquare
                                        onClick={handleDelete.bind(this, data[index].ID)}
                                        size="small"
                                        type="submit"
                                        color="primary"
                                        className={classes.btn}
                                    >
                                        <ClearIcon />
                                    </BtnSquare>
                                )}
                            </Grid>
                        </Grid>
                    </Paper>
                );
            })}
            <div className={classes.paginationwrap}>
                <TablePagination
                    className={classes.pagination}
                    component="nav"
                    rowsPerPageOptions={[30, 60, 100]}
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
