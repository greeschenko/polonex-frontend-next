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
import MailIcon from "@material-ui/icons/Mail";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";

import TablePagination from "@material-ui/core/TablePagination";

import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";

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

const typeList = {
    "": {
        en_US: "All types",
        uk_UA: "Всі типи",
    },
    newLease: {
        en_US: "Application for inclusion in the list",
        uk_UA: "Заява про включення до переліку",
    },
    lease: {
        en_US: "Application for lease object wich is included to the list",
        uk_UA: "Заява на оренду об'єкта включеного в перелік",
    },
    agreementExtension: {
        en_US: "Application for extension of the lease agreement",
        uk_UA: "Заява про продовження договору оренди",
    },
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

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

export default function LeaseRequest(props) {
    const classes = useStyles();

    const [selectedtype, setSelectedType] = React.useState("");

    const [data, setData] = React.useState({});
    const [statusAnchorEl, setStatusAnchorEl] = React.useState(null);
    const [extendOpen, setExtendOpen] = React.useState(false);

    const [searchData, setSearchData] = React.useState({});
    const [count, setCount] = React.useState(0);
    const [page, setPage] = React.useState(0);
    const [perpage, setPerPage] = React.useState(5);

    const [myOn, setMyOn] = React.useState(false);
    const [myWithRequest, setMyWithRequest] = React.useState(false);
    const [user, setUser] = React.useState(0);
    const [org, setOrg] = React.useState(0);
    const [sort, setSort] = React.useState("-date");
    const [sortAnchorEl, setSortAnchorEl] = React.useState(null);
    const [datachange, setDataChange] = React.useState(0);

    const [all, setAll] = React.useState("");

    const handleSwitchMy = () => {
        if (myOn === false) {
            //setUser(props.config.PROUSERID);
            setMyOn(true);
            fetch("/api/cdb3/leaserequest/private", {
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
                                //setLoaded(1);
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
        if (props.objectid != "") {
            setTimeout(function () {
                setAll(props.objectid);
                setSearchData({
                    all: props.objectid,
                });

                setDataChange(datachange + 1);
            }, 1000);
        }
    }, [props.objectid]);

    React.useEffect(() => {
        var c = searchData;
        //c["sort"] = sort;
        c["type"] = selectedtype;
        c["user"] = user;
        c["org"] = org;
        setSearchData(c);

        fetch("/api/cdb3/leaserequest/allnew" + encodeQueryData(searchData), {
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
        setAll(v);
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
                <RegisterMenu setPage={props.setPage} config={props.config} page="leaserequest" />
                <div className={classes.formwrap}>
                    <Paper component="div" className={classes.root}>
                        <SearchIcon color="primary" />
                        <InputBase
                            className={classes.input}
                            placeholder="Найменування або номер елемента реєстру..."
                            value={all}
                            inputProps={{
                                "aria-label": "search google maps",
                            }}
                            onChange={handleSearch}
                        />
                        <Hidden xsDown>
                            <Divider className={classes.divider} orientation="vertical" />
                        </Hidden>
                        <Btn endIcon={<ExpandMoreIcon />} onClick={handleClickStatus}>
                            {typeList[selectedtype] ? typeList[selectedtype].uk_UA : "Всі типи"}
                        </Btn>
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
                                        {typeList[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </Menu>
                    </Paper>
                    <Btn type="submit" variant="contained" color="primary" className={classes.submit}>
                        Пошук
                    </Btn>
                </div>
                <div style={{ display: extendOpen ? "block" : "none" }} className={classes.extendformwrap}>
                    <Grid container spacing={3}>
                        <Grid xs={4} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                id="lastname"
                                label="Класифікатор"
                                name="lastname"
                                disabled
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                aria-label="toggle password visibility"
                                                //onClick={handleClickShowPassword}
                                                //onMouseDown={handleMouseDownPassword}
                                            >
                                                <AddIcon />
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />
                            <TextField margin="normal" fullWidth id="lastname" label="Ідентифікатор" name="lastname" />
                            <FormControl fullWidth>
                                <InputLabel htmlFor="status-helper">Тип обʼєкту</InputLabel>
                                <Select
                                //value={formdata.status}
                                //onChange={handleChange}
                                //error={(formdataerrs.status == '') ? false : true}
                                //input={<Input name="status" id="status-helper" />}
                                >
                                    <MenuItem value="">
                                        <em>None</em>
                                    </MenuItem>
                                    <MenuItem value="draft">Організатор торгів/Ліквідатор</MenuItem>
                                    <MenuItem value="draft">Учасник торгів (фізична особа)</MenuItem>
                                    <MenuItem value="draft">Учасник торгів (юридична особа)</MenuItem>
                                    <MenuItem value="draft">Учасник торгів (фізична особа підприємець)</MenuItem>
                                    <MenuItem value="draft">Учасник торгів (фінансова компанія)</MenuItem>
                                </Select>
                                {/*
                                <FormHelperText style={{color:"red"}}>
                                    {formdataerrs.status}
                                </FormHelperText>
                                    */}
                            </FormControl>
                        </Grid>
                        <Grid xs={4} item>
                            <Grid container spacing={2}>
                                <Grid xs={6} item>
                                    <TextField margin="normal" fullWidth id="lastname" label="Ціна від" name="lastname" />
                                    <TextField margin="normal" fullWidth id="lastname" label="Період від" name="lastname" />
                                </Grid>
                                <Grid xs={6} item>
                                    <TextField margin="normal" fullWidth id="lastname" label="Ціна до" name="lastname" />
                                    <TextField margin="normal" fullWidth id="lastname" label="Період до" name="lastname" />
                                </Grid>
                            </Grid>
                        </Grid>
                        <Grid xs={4} item>
                            <TextField
                                onChange={(e) => {
                                    setSearchData({
                                        owner: e.target.value,
                                    });
                                    setDataChange(datachange + 1);
                                }}
                                margin="normal"
                                fullWidth
                                id="lastname"
                                label="Організатор"
                                name="lastname"
                            />
                            <TextField margin="normal" fullWidth id="lastname" label="Місто / Регіон / Індекс" name="lastname" />
                        </Grid>
                    </Grid>
                </div>
            </div>
            <div className={classes.listfilters}>
                <Grid container>
                    <Grid sm={3} xs={12} item>
                        <Typography className={classes.small} component="b">
                            Знайдено: {count} елементів
                        </Typography>
                    </Grid>
                    <Grid sm={9} xs={12} className={classes.right} item>
                        {props.config.PROUSERROLE == "org" &&
                        (props.config.PROUSERREGISTERPERMISIONS.isPropertyOwner ||
                            props.config.PROUSERREGISTERPERMISIONS.isSellingEntity) ? (
                            <Btn
                                size="small"
                                variant={myWithRequest ? "contained" : "outlined"}
                                color="secondary"
                                className={classes.usractionbtn}
                                onClick={() => {
                                    if (myWithRequest === false) {
                                        setOrg(props.config.PROUSERID);
                                        setMyWithRequest(true);
                                    } else {
                                        setOrg(0);
                                        setMyWithRequest(false);
                                    }
                                    setDataChange(datachange + 1);
                                }}
                            >
                                Заявки до обʼєктів
                            </Btn>
                        ) : (
                            ""
                        )}
                        {props.config.PROUSERROLE == "memb" ||
                        (props.config.PROUSERROLE == "org" && props.config.PROUSERREGISTERPERMISIONS.isRequestor) ? (
                            <div style={{ display: "inline-block" }}>
                                <Btn
                                    size="small"
                                    variant="outlined"
                                    color="primary"
                                    className={classes.usractionbtn}
                                    onClick={() => {
                                        props.setPage("leaserequestform");
                                    }}
                                >
                                    Створити заявку
                                </Btn>
                            </div>
                        ) : (
                            ""
                        )}
                        {props.config.PROUSERROLE == "memb" ||
                        (props.config.PROUSERROLE == "org" && props.config.PROUSERREGISTERPERMISIONS.isRequestor) ? (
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
                                Мої заявки
                            </Btn>
                        ) : (
                            ""
                        )}
                        {props.config.PROUSERROLE == "memb" ||
                        (props.config.PROUSERROLE == "org" && props.config.PROUSERREGISTERPERMISIONS.isRequestor) ? (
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
                                    window.open("/site/cdb3/registry/requests/" + data[index].requestid);
                                    return false;
                                }}
                            >
                                <Grid container spacing={3}>
                                    <Grid sm={2} xs={12} item>
                                        {typeList[data[index].type] ? typeList[data[index].type].uk_UA : data[index].type}
                                    </Grid>
                                    <Grid sm={3} xs={12} item>
                                        {data[index].requestid}
                                    </Grid>
                                    <Grid sm={3} xs={12} item>
                                        {data[index].leaseRequestId}
                                    </Grid>
                                    <Grid sm={2} xs={12} item>
                                        <DateFormater period={data[index].datePublished} />
                                    </Grid>
                                    <Grid sm={2} xs={12} item>
                                        {data[index].owner}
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
                        labelRowsPerPage=" "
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
    );
}
