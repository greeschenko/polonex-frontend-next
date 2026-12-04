import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import TextField from "@material-ui/core/TextField";
import FormControl from "@material-ui/core/FormControl";
import InputLabel from "@material-ui/core/InputLabel";
import Select from "@material-ui/core/Select";
import Link from "@material-ui/core/Link";
import Grid from "@material-ui/core/Grid";
import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";
import { makeStyles } from "@material-ui/core/styles";
import Container from "@material-ui/core/Container";
import InputAdornment from "@material-ui/core/InputAdornment";
import Btn from "../components/Btn.js";

import Paper from "@material-ui/core/Paper";
import InputBase from "@material-ui/core/InputBase";
import SearchIcon from "@material-ui/icons/Search";
import Divider from "@material-ui/core/Divider";
import AddIcon from "@material-ui/icons/Add";
import RemoveIcon from "@material-ui/icons/Remove";
import MailIcon from "@material-ui/icons/Mail";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";

import TablePagination from "@material-ui/core/TablePagination";

import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";

import Hidden from "@material-ui/core/Hidden";

import AuctionMiniCdb2 from "./AuctionMiniCdb2.js";
import ArrowBackIcon from "@material-ui/icons/ArrowBack";

const useStyles = makeStyles((theme) => ({
    "@global": {
        body: {
            backgroundColor: theme.palette.common.white,
        },
    },
    paper: {
        marginTop: theme.spacing(8),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    },
    avatar: {
        margin: theme.spacing(1),
        backgroundColor: theme.palette.secondary.main,
    },
    form: {
        width: "100%", // Fix IE 11 issue.
        marginTop: theme.spacing(1),
    },
    searchwrap: {
        backgroundColor: "#f5f6fa",
        textAlign: "center",
        padding: "3em 2em",
        borderRadius: "1em",
    },
    catbuttonswrap: {
        "& > *": {
            margin: theme.spacing(1),
        },
    },
    root: {
        padding: "2px 4px",
        display: "flex",
        alignItems: "center",
        flexGrow: 1,
        [theme.breakpoints.between("xs", "sm")]: {
            flexDirection: "column",
        },
    },
    input: {
        marginLeft: theme.spacing(1),
        flex: 1,
    },
    iconButton: {
        padding: 10,
    },
    divider: {
        height: 28,
        margin: 4,
    },
    formwrap: {
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
        [theme.breakpoints.between("xs", "sm")]: {
            flexDirection: "column",
        },
    },
    item: {
        backgroundColor: "#f8f9fc",
        cursor: "pointer",
        marginBottom: "1em",
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
        [theme.breakpoints.between("xs", "sm")]: {
            flexDirection: "column",
        },
    },
    item_objecttype: {
        minWidth: "10em",
        maxWidth: "10em",
        textAlign: "left",
        [theme.breakpoints.between("xs", "sm")]: {
            minWidth: "100%",
            maxWidth: "100%",
        },
    },
    item_title: {
        flexGrow: 1,
        [theme.breakpoints.between("xs", "sm")]: {
            minWidth: "100%",
            maxWidth: "100%",
        },
    },
    item_owner: {
        minWidth: "15em",
        maxWidth: "15em",
        textAlign: "right",
        [theme.breakpoints.between("xs", "sm")]: {
            minWidth: "100%",
            maxWidth: "100%",
        },
    },
    item_name: {
        flexGrow: 1,
    },
    item_descr: {
        fontSize: "0.9em",
        color: "#7d7b7b",
    },
    status_date: {
        fontSize: "0.9em",
        color: "#7d7b7b",
    },
    price_wrap: {
        display: "flex",
        alignItems: "flex-end",
        minWidth: "200px",
        "& > *": {
            paddingLeft: "0.5em",
        },
    },
    price_primary: {
        fontWeight: "bold",
        fontSize: "1.2em",
    },
    price_discount: {
        color: "tomato",
    },
    price_old: {
        textDecoration: "line-through",
    },
    right: {
        textAlign: "right",
    },
    small: {
        fontSize: "0.9em",
        padding: "0.75em",
    },
    listfilters: {
        margin: "2em 0",
    },
    paginationwrap: {
        textAlign: "center",
        padding: "2em",
    },
    pagination: {
        display: "inline-block",
    },
    footer: {
        padding: "1em",
    },
    footer_links: {
        textAlign: "right",
        "& > *": {
            margin: theme.spacing(2),
        },
    },
    usractionbtn: {
        marginLeft: "0.5em",
    },
    list: {
        justifyContent: "space-between",
    },
    logoimg: {
        width: "200px",
    },
}));

const typeList = {
    realEstate: "Нерухоме майно",
    jointPropertyComplex: "ЄМК",
    otherProperty: "Інше окреме індивідуально визначене майно",
    vehicle: "Транспортний засіб",
};

const statuslist = {
    all: "Всі статуси",
    active_tendering: "Прийняття заяв на участь",
    active_auction: "Аукціон",
    active_qualification: "Очікується опублікування протоколу",
    active_awarded: "Очікується підписання договору",
    unsuccessful: "Аукціон не відбувся",
    complete: "Аукціон відбувся",
    cancelled: "Аукціон відмінено",
};

const sortlist = {
    "-date": "спочатку нові",
    date: "спочатку старі",
    //"-price": "спочатку дорогі",
    //price: "спочатку дешеві",
};

const listTypeList = {
    First: {
        en_US: "First type list",
        uk_UA: "Перелік першого типу",
    },
    Second: {
        en_US: "Second type list",
        uk_UA: "Перелік другого типу",
    },
    Undefined: {
        en_US: "Undefined",
        uk_UA: "Не визначено",
    },
};

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

export default function Cdb2(props) {
    const classes = useStyles();

    const [selectedtype, setSelectedType] = React.useState("");
    const [selectededrpou, setSelectededrpou] = React.useState("");
    const [selectedaddress, setSelectedaddress] = React.useState("");
    const [selectedlisttype, setSelectedlisttype] = React.useState("");

    const [data, setData] = React.useState({});
    const [statusAnchorEl, setStatusAnchorEl] = React.useState(null);
    const [extendOpen, setExtendOpen] = React.useState(false);

    const [searchData, setSearchData] = React.useState({});
    const [count, setCount] = React.useState(0);
    const [page, setPage] = React.useState(0);
    const [perpage, setPerPage] = React.useState(5);

    const [myOn, setMyOn] = React.useState(false);
    const [user, setUser] = React.useState(0);

    const [sort, setSort] = React.useState("-date");
    const [sortAnchorEl, setSortAnchorEl] = React.useState(null);
    const [datachange, setDataChange] = React.useState(0);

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
        c["user"] = user;
        c["owner"] = selectededrpou;
        c["address"] = selectedaddress;
        c["listtype"] = selectedlisttype;
        setSearchData(c);

        fetch("/api/cdb2/get/all" + encodeQueryData(searchData), {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                //"Authorization": "Bearer " + props.app.state.userdata.token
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
                            //setLoaded(1);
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

    const handleClickSort = (event) => {
        setSortAnchorEl(event.currentTarget);
    };

    const handleClickStatus = (event) => {
        setStatusAnchorEl(event.currentTarget);
    };

    const handleCloseStatus = () => {
        setStatusAnchorEl(null);
    };

    const handleCloseSort = () => {
        setSortAnchorEl(null);
    };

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

    return (
        <Container component="main" maxWidth="xl">
            <CssBaseline />
            <div className={classes.searchwrap}>
                <Typography
                    style={{ color: "rgb(91 104 119)" }}
                    variant="h2"
                    gutterBottom
                    //onClick={() => {
                    //window.location = "/";
                    //}}
                >
                    <img className={classes.logoimg} src="/img/LogoNew.png" alt="" />
                </Typography>
                <div className={classes.catbuttonswrap}>
                    <Btn
                        size="small"
                        type="submit"
                        variant="outlined"
                        color="secondary"
                        className={classes.btn}
                        onClick={() => {
                            props.setPage("landing");
                        }}
                    >
                        <ArrowBackIcon />
                    </Btn>
                    {/*<Btn
                        size="small"
                        type="submit"
                        variant="contained"
                        color="primary"
                        className={classes.btn}
                        //onClick={() => {
                        //props.setPage("landing");
                        //}}
                    >
                        Всі аукціони
                    </Btn>*/}
                    <Btn
                        size="small"
                        type="submit"
                        variant="contained"
                        color="primary"
                        className={classes.btn}
                        //onClick={() => {
                        //props.setPage("register");
                        //}}
                    >
                        Майно
                    </Btn>
                    <Btn
                        size="small"
                        type="submit"
                        variant="outlined"
                        color="primary"
                        className={classes.btn}
                        //onClick={() => {
                        //props.setPage("leaserequest");
                        //}}
                    >
                        Нерухомість
                    </Btn>
                    <Btn
                        size="small"
                        type="submit"
                        variant="outlined"
                        color="primary"
                        className={classes.btn}
                        //onClick={() => {
                        //props.setPage("leaseaction");
                        //}}
                    >
                        Мала приватизація
                    </Btn>
                    <Btn
                        size="small"
                        type="submit"
                        variant="outlined"
                        color="primary"
                        className={classes.btn}
                        //onClick={() => {
                        //props.setPage("leasecontracts");
                        //}}
                    >
                        Оренда замлі
                    </Btn>
                    <Btn
                        size="small"
                        type="submit"
                        variant="outlined"
                        color="primary"
                        className={classes.btn}
                        //onClick={() => {
                        //props.setPage("leasecontracts");
                        //}}
                    >
                        Банкрутство
                    </Btn>
                </div>
                <div className={classes.formwrap}>
                    <Paper style={{ borderRadius: "0.75em" }} component="form" className={classes.root}>
                        <SearchIcon color="primary" />
                        <InputBase
                            className={classes.input}
                            placeholder="Найменування, номер, адреса або інші ключові слова..."
                            inputProps={{
                                "aria-label": "search google maps",
                            }}
                            onChange={handleSearch}
                        />
                        {/*<Hidden xsDown>
                            <Divider className={classes.divider} orientation="vertical" />
                        </Hidden>
                        <Btn endIcon={<ExpandMoreIcon />} onClick={handleClickStatus}>
                            {typeList[selectedtype]}
                        </Btn>*/}
                        <Menu
                            id="status-menu"
                            anchorEl={statusAnchorEl}
                            keepMounted
                            open={Boolean(statusAnchorEl)}
                            onClose={handleCloseStatus}
                        >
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
                        </Menu>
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
                <div style={{ display: extendOpen ? "block" : "none" }} className={classes.extendformwrap}>
                    <Grid container spacing={3}>
                        <Grid sm={4} xs={12} item>
                            <TextField
                                value={selectededrpou}
                                onChange={(e) => {
                                    setSelectededrpou(e.target.value);
                                    setDataChange(datachange + 1);
                                }}
                                margin="normal"
                                fullWidth
                                label="ЄДРПОУ або найменування балансоутримувача"
                                name="lastname"
                            />
                        </Grid>
                        <Grid sm={4} xs={12} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                label="Адреса, Місто, Регіон або Індекс"
                                onChange={(e) => {
                                    setSelectedaddress(e.target.value);
                                    setDataChange(datachange + 1);
                                }}
                            />
                        </Grid>
                        <Grid sm={4} xs={12} item style={{ marginTop: "1em" }}>
                            <FormControl fullWidth>
                                <InputLabel htmlFor="status-helper">Тип переліку</InputLabel>
                                <Select
                                    onChange={(e) => {
                                        setSelectedlisttype(e.target.value);
                                        setDataChange(datachange + 1);
                                    }}
                                >
                                    {Object.keys(listTypeList).map((index) => {
                                        return (
                                            <MenuItem index={index} value={index}>
                                                {listTypeList[index].uk_UA}
                                            </MenuItem>
                                        );
                                    })}
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </div>
            </div>
            <Container component="main" maxWidth="xl">
                <div className={classes.listfilters}>
                    <Grid container spacing={1}>
                        <Grid sm={3} xs={12} item>
                            <Typography className={classes.small} component="b">
                                Знайдено: {count} елементів
                            </Typography>
                        </Grid>
                        <Grid sm={9} xs={12} className={classes.right} item>
                            {props.config.PROUSERROLE == "org" &&
                            (props.config.PROUSERREGISTERPERMISIONS.isPropertyOwner ||
                                props.config.PROUSERREGISTERPERMISIONS.isSellingEntity) ? (
                                <div style={{ display: "inline-block" }}>
                                    <Btn
                                        size="small"
                                        variant="outlined"
                                        color="primary"
                                        className={classes.usractionbtn}
                                        onClick={() => {
                                            props.setPage("registerobjectform");
                                        }}
                                    >
                                        Створити обʼєкт
                                    </Btn>
                                </div>
                            ) : (
                                ""
                            )}
                            {props.config.PROUSERROLE == "org" &&
                            (props.config.PROUSERREGISTERPERMISIONS.isPropertyOwner ||
                                props.config.PROUSERREGISTERPERMISIONS.isSellingEntity) ? (
                                <Btn
                                    size="small"
                                    variant={myOn ? "contained" : "outlined"}
                                    color="primary"
                                    className={classes.usractionbtn}
                                    onClick={() => {
                                        if (myOn === false) {
                                            setUser(props.config.PROUSERID);
                                            setMyOn(true);
                                        } else {
                                            setUser(0);
                                            setMyOn(false);
                                        }
                                        setDataChange(datachange + 1);
                                    }}
                                >
                                    Мої елементи реєстру
                                </Btn>
                            ) : (
                                ""
                            )}
                            {props.config.PROUSERROLE == "org" &&
                            (props.config.PROUSERREGISTERPERMISIONS.isPropertyOwner ||
                                props.config.PROUSERREGISTERPERMISIONS.isSellingEntity) ? (
                                <Btn
                                    className={classes.usractionbtn}
                                    size="small"
                                    variant="outlined"
                                    color="default"
                                    onClick={() => {
                                        props.setPage("drafts");
                                    }}
                                >
                                    Мої чернетки
                                </Btn>
                            ) : (
                                ""
                            )}
                            {props.config.PROUSERROLE == "org" &&
                            props.config.PROUSERWORKGROUP.is_leader == "1" &&
                            (props.config.PROUSERREGISTERPERMISIONS.isPropertyOwner ||
                                props.config.PROUSERREGISTERPERMISIONS.isSellingEntity) ? (
                                <div style={{ display: "inline-block" }}>
                                    <Btn
                                        size="small"
                                        variant="outlined"
                                        color="default"
                                        className={classes.usractionbtn}
                                        onClick={() => {
                                            props.setPage("workgroups");
                                        }}
                                    >
                                        Робоча група
                                    </Btn>
                                </div>
                            ) : (
                                ""
                            )}
                            <Typography className={classes.small} component="b">
                                Сортувати
                            </Typography>
                            <Btn
                                size="small"
                                type="submit"
                                variant="outlined"
                                color="secondary"
                                className={classes.submit}
                                endIcon={<ExpandMoreIcon />}
                                onClick={handleClickSort}
                            >
                                {sortlist[sort]}
                            </Btn>
                            <Menu id="sort-menu" anchorEl={sortAnchorEl} keepMounted open={Boolean(sortAnchorEl)} onClose={handleCloseSort}>
                                {Object.keys(sortlist).map((index) => {
                                    return (
                                        <MenuItem
                                            key={index}
                                            onClick={() => {
                                                var c = searchData;
                                                c["sort"] = index;
                                                setSearchData(c);
                                                setSort(index);
                                                setDataChange(datachange + 1);
                                                setSortAnchorEl(null);
                                            }}
                                        >
                                            {sortlist[index]}
                                        </MenuItem>
                                    );
                                })}
                            </Menu>
                        </Grid>
                    </Grid>
                </div>
                <div className={classes.list}>
                    {data != null && data.length > 0 ? (
                        Object.keys(data).map((index) => {
                            return <AuctionMiniCdb2 index={index} data={data} setPage={props.setPage} config={props.config} />;
                        })
                    ) : (
                        <div>Результатів не знайдено</div>
                    )}
                    <div className={classes.paginationwrap}>
                        <TablePagination
                            className={classes.pagination}
                            component="nav"
                            rowsPerPageOptions={[5, 10, 25]}
                            labelRowsPerPage=" "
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
                </div>
            </Container>
        </Container>
    );
}
