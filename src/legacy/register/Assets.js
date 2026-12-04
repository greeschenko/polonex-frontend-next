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

import AlertDialogSlide from "../components/AlertDialogSlide.js";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DatePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import Hidden from "@material-ui/core/Hidden";

import IconButton from "@material-ui/core/IconButton";
import SvgIcon from "@material-ui/core/SvgIcon";
import TelegramIcon from "../icons/Telegram.svg";
import ViberIcon from "../icons/Viber.svg";
import UserMenu from "../landing/UserMenu.js";

import RegisterMenu from "./RegisterMenu.js";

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

const methodList = {
    extension: {
        en_US: "Contract extension",
        uk_UA: "Продовження договору",
    },
    listTypeSecond: {
        en_US: "Leasing from the second type list",
        uk_UA: "Передача в оренду з переліку другого типу",
    },
    auction: {
        en_US: "Leasing through auction",
        uk_UA: "Передача в оренду через аукціон",
    },
    signedBeforeETS: {
        en_US: "Publication of lease agreements concluded before the entry into force of the lists in the ETS",
        uk_UA: "Публікація договорів оренди укладених до введення в дію переліків в ЕТС",
    },
};

const statusList = {
    "": {
        uk_UA: "Всі статуси",
    },
    pending: {
        uk_UA: "Об’єкт опубліковано",
        en_US: "Asset published",
    },
    active_rectification: {
        uk_UA: "Інформаційне Повідомлення опубліковано",
        en_US: "Announcement published",
    },
    active_procedure: {
        uk_UA: "Проведення аукціону",
        en_US: "Auction published",
    },
    active_contracting: {
        uk_UA: "Виконання умов приватизації",
        en_US: "Contracting",
    },
    complete: {
        uk_UA: "Приватизація Об'єкта завершена",
        en_US: "Privatization completed",
    },
    active_redemption: {
        uk_UA: "Приватизація шляхом викупу",
        en_US: "Privatization by redemption",
    },
    archive: {
        uk_UA: "Архів",
        en_US: "Archive",
    },
    deleted: {
        uk_UA: "Об’єкт виключено із переліку",
        en_US: "Asset deleted from Registry",
    },
};

const sortlist = {
    "-date": "спочатку нові",
    date: "спочатку старі",
    //"-price": "спочатку дорогі",
    //price: "спочатку дешеві",
};

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

export default function Assets(props) {
    const classes = useStyles();

    const [selectedtype, setSelectedType] = React.useState("");
    const [selectedstatus, setSelectedStatus] = React.useState("");
    const [owner, setOwner] = React.useState("");
    const [classif, setClassifications] = React.useState("");
    const [address, setAddress] = React.useState("");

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

    const [oid, setOid] = React.useState("");
    const [method, setMethod] = React.useState("");
    const [pricefrom, setPricefrom] = React.useState(null);
    const [priceto, setPriceto] = React.useState(null);
    const [signDateFrom, setSignDateFrom] = React.useState(null);
    const [signDateTo, setSignDateTo] = React.useState(null);
    const [ctimeFrom, setCtimeFrom] = React.useState(null);
    const [ctimeTo, setCtimeTo] = React.useState(null);

    const [msgopen, setMsgopen] = React.useState(false);

    const handleSwitchMy = () => {
        if (myOn === false) {
            //setUser(props.config.PROUSERID);
            setMyOn(true);
            fetch("/api/cdb3/leaseaction/private", {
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
                                //setLoaded(1);
                                setData(res.data);
                                //setCount(res.count);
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
        } else {
            //setUser(0);
            setMyOn(false);
            setDataChange(datachange + 1);
        }
    };

    function encodeQueryData(data) {
        const ret = [];
        ret.push("?");
        for (let d in data) ret.push(encodeURIComponent(d) + "=" + encodeURIComponent(data[d]));
        return ret.join("&");
    }

    React.useEffect(() => {
        var c = searchData;
        c["sort"] = sort;
        c["status"] = selectedstatus;
        c["user"] = user;
        c["owner"] = owner;
        c["classif"] = classif;
        c["address"] = address;

        setSearchData(c);

        fetch("/api/cdb3/registerasset/all" + encodeQueryData(searchData), {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                //"Authorization": "Bearer " + props.app.state.userdata.token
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
                            //setLoaded(1);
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

                <RegisterMenu setPage={props.setPage} config={props.config} page="assets" />

                <div className={classes.formwrap}>
                    <Paper component="div" className={classes.root}>
                        <SearchIcon color="primary" />
                        <InputBase
                            className={classes.input}
                            placeholder="Найменування або номер елемента реєстру..."
                            inputProps={{
                                "aria-label": "search google maps",
                            }}
                            onChange={handleSearch}
                        />
                        <Hidden xsDown>
                            <Divider className={classes.divider} orientation="vertical" />
                        </Hidden>
                        <Btn endIcon={<ExpandMoreIcon />} onClick={handleClickStatus}>
                            {statusList[selectedstatus] ? statusList[selectedstatus].uk_UA : "Всі статуси"}
                        </Btn>
                        <Menu
                            id="status-menu"
                            anchorEl={statusAnchorEl}
                            keepMounted
                            open={Boolean(statusAnchorEl)}
                            onClose={handleCloseStatus}
                        >
                            {Object.keys(statusList).map((index) => {
                                return (
                                    <MenuItem
                                        key={index}
                                        onClick={() => {
                                            setSelectedStatus(index);
                                            setStatusAnchorEl(null);
                                            setDataChange(datachange + 1);
                                        }}
                                    >
                                        {statusList[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </Menu>
                    </Paper>
                    <Btn
                        type="submit"
                        variant="contained"
                        color="primary"
                        className={classes.submit}
                        onClick={() => {
                            setDataChange(datachange + 1);
                        }}
                    >
                        Пошук
                    </Btn>
                    <Btn
                        variant="outlined"
                        color="primary"
                        className={classes.submit}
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
                                onChange={(e) => {
                                    setOwner(e.target.value);
                                }}
                                onKeyDown={(e) => {
                                    if (e.keyCode == 13) {
                                        setDataChange(datachange + 1);
                                    }
                                }}
                                margin="normal"
                                fullWidth
                                id="lastname"
                                label="Організатор (ЄДРПОУ, назва)"
                                name="lastname"
                                value={owner}
                            />
                        </Grid>
                        <Grid sm={4} xs={12} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                label="Назва класифікатора"
                                name="classifications"
                                value={classif}
                                onChange={(e) => {
                                    setClassifications(e.target.value);
                                }}
                                onKeyDown={(e) => {
                                    if (e.keyCode == 13) {
                                        setDataChange(datachange + 1);
                                    }
                                }}
                            />
                        </Grid>
                        <Grid xs={12} sm={4} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                label="Адреса, місто або область"
                                name="lastname"
                                value={address}
                                onChange={(e) => {
                                    setAddress(e.target.value);
                                }}
                                onKeyDown={(e) => {
                                    if (e.keyCode == 13) {
                                        setDataChange(datachange + 1);
                                    }
                                }}
                            />
                        </Grid>
                    </Grid>
                </div>
            </div>
            <div className={classes.listfilters}>
                <Grid container>
                    <Grid sm={3} xs={12} item style={{ display: 'flex', flexDirection: 'row', gap: '8px' }}>
                        <Typography className={classes.small} component="b">
                            Знайдено: {count} елементів
                        </Typography>
                        <Btn
                            id="exportsearchresultsbtn"
                            size="small"
                            variant="outlined"
                            color="default"
                            className={classes.usractionbtn}
                            onClick={() => {
                                var url = "/api/cdb3/registerasset/all" + encodeQueryData(searchData) + "&export=1";
                                window.open(url);
                            }}
                        >
                            Експорт результатів пошуку
                        </Btn>
                    </Grid>
                    <Grid sm={9} xs={12} className={classes.right} item>
                        {props.config.PROUSERROLE == "org" &&
                            //props.config.PROISTEST &&
                            props.config.PROUSERREGISTERPERMISIONS.isPropertyOwner ? (
                            <div style={{ display: "inline-block" }}>
                                <Btn
                                    size="small"
                                    variant="outlined"
                                    color="primary"
                                    className={classes.usractionbtn}
                                    onClick={() => {
                                        props.setPage("assetform");
                                    }}
                                >
                                    Опублікувати обʼєкт МП
                                </Btn>
                            </div>
                        ) : (
                            ""
                        )}
                        {props.config.PROUSERROLE == "org" && props.config.PROUSERREGISTERPERMISIONS.isPropertyOwner ? (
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
                                Мої обʼєкти МП
                            </Btn>
                        ) : (
                            ""
                        )}
                        {props.config.PROUSERROLE == "org" && props.config.PROUSERREGISTERPERMISIONS.isPropertyOwner ? (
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
                                            setPage(0);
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
                        return (
                            <Paper
                                className={classes.item}
                                onClick={() => {
                                    window.open("/site/cdb3/registry/asset/" + data[index].ID);
                                    return false;
                                }}
                            >
                                <Grid container spacing={3}>
                                    <Grid sm={2} xs={12} item>
                                        {statusList[data[index].status] ? statusList[data[index].status].uk_UA : ""}
                                    </Grid>
                                    <Grid sm={5} xs={12} item>
                                        {data[index].title.uk_UA}
                                    </Grid>
                                    <Grid sm={5} xs={12} item>
                                        {data[index].assetId}
                                    </Grid>
                                </Grid>
                            </Paper>
                        );
                    })
                ) : (
                    <div>Результатів не знайдено</div>
                )}
                <div className={classes.paginationwrap}>
                    <TablePagination
                        className={classes.pagination}
                        component="nav"
                        rowsPerPageOptions={[5, 10, 25]}
                        page={page}
                        rowsPerPage={perpage}
                        labelRowsPerPage=" "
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
    );
}
