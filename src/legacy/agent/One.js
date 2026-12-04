import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";

import CircularProgress from "@material-ui/core/CircularProgress";

import NumberFormat from "react-number-format";

import SearchIcon from "@material-ui/icons/Search";
import InputBase from "@material-ui/core/InputBase";
import Divider from "@material-ui/core/Divider";
import Btn from "../components/Btn.js";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import AddIcon from "@material-ui/icons/Add";

import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";

import ArrowForwardIcon from "@material-ui/icons/ArrowForward";
import BtnSquare from "../components/BtnSquare.js";

const StatusList = {
    allallall: "Всі статуси процедури",
    active_rectification: "Редагування доступне",
    active_tendering: "Прийняття заяв на участь",
    active_auction: "Аукціон",
    active_qualification: "Очікується опублікування протоколу",
    active_awarded: "Очікується підписання договору",
    unsuccessful: "Аукціон не відбувся",
    complete: "Аукціон завершено. Договір підписано.",
    cancelled: "Аукціон відмінено",
    pending_payment: "Очікується оплата",
};

const BidStatusList = {
    all: {
        uk_UA: "Всі статуси пропозицій",
        en_US: "",
    },
    draft: {
        uk_UA: "Чернетка заяви",
        en_US: "Draft of bid",
    },
    active: {
        uk_UA: "Підтверджена заява",
        en_US: "Active bid",
    },
    invalid: {
        uk_UA: "Інвалідована заява",
        en_US: "Deleted bid",
    },
    inactive: {
        uk_UA: "Деактивована заява",
        en_US: "Inactive bid",
    },
    deleted: {
        uk_UA: "Видалена заява",
        en_US: "Deleted bid",
    },
};

const AwardStatusList = {
    all: {
        uk_UA: "Всі статуси рішень",
        en_US: "",
    },
    "pending": {
        "uk_UA": "Очікується протокол",
        "en_US": "Protocol waiting"
    },
    "pending_waiting": {
        "uk_UA": "Очікується рішення",
        "en_US": "Decision waiting"
    },
    "active": {
        "uk_UA": "Переможець. Очікується договір",
        "en_US": "Winner. Contract waiting"
    },
    "unsuccessful": {
        "uk_UA": "Дискваліфіковано",
        "en_US": "Award disqualified"
    },
    "cancelled": {
        "uk_UA": "Учасник не став переможцем",
        "en_US": "Award cancelled"
    }
};

const useStyles = makeStyles((theme) => ({
    root: { padding: "1em" },
    item: { padding: "1em", marginBottom: "0.5em" },
    search: { padding: "0 1em" },
    input: { width: "100%" },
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

const DateFormater = (date) => {
    var res = "";
    if (date) {
        var start = new Date(date);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return res;
};

function Title(props) {
    const [titleNoWrap, setTitleNoWrap] = React.useState(true);

    return (
        <Typography
            noWrap={titleNoWrap}
            onClick={(e) => {
                setTitleNoWrap(!titleNoWrap);
            }}
        //component="h1"
        //variant="h5"
        //className={classes.title}
        >
            {props.title}
        </Typography>
    );
}

export default function Bids(props) {
    const classes = useStyles();
    const [data, setData] = React.useState({});
    const [userdata, setUserdata] = React.useState({});
    const [datachange, setDataChange] = React.useState(0);
    const [loaded, setLoaded] = React.useState(0);
    const [searchData, setSearchData] = React.useState({});
    const [statusAnchorEl, setStatusAnchorEl] = React.useState(null);
    const [bstatusAnchorEl, setBStatusAnchorEl] = React.useState(null);
    const [astatusAnchorEl, setAStatusAnchorEl] = React.useState(null);

    const [selectedtype, setSelectedType] = React.useState("allallall");
    const [selectedBstatus, setSelectedBstatus] = React.useState("all");
    const [selectedAstatus, setSelectedAstatus] = React.useState("all");

    const [searchstr, setSearchstr] = React.useState("");

    const handleCloseStatus = () => {
        setStatusAnchorEl(null);
    };

    const handleClickStatus = (event) => {
        setStatusAnchorEl(event.currentTarget);
    };

    React.useEffect(() => {
        var c = searchData;
        //c["sort"] = sort;
        setSearchData(c);

        fetch("/prozorrosale/user/get-one-user?id=" + props.id + "&code=aefeee0598943debe4dcf664572295fb", {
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
                        setUserdata(res);
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message); //=> String
            }
        );

        setLoaded(0);
        const now = new Date()
        const formatdate = now.toISOString().slice(0, 16)
        const code = btoa(formatdate + props.id)
        //fetch("/api/cdb3/user/activity/" + props.id + encodeQueryData(searchData), {
        fetch("/api/cdb3/user/activity/" + props.id + "?code=" + code, {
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
                        setData(res.data);
                        setLoaded(1);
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
        setSearchstr(v.trim());
    }

    return (
        <Container className={classes.root} component="main" maxWidth="lg">
            <CssBaseline />
            <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                <Grid item>
                    <Typography component="h1" variant="h5">
                        ({RoleList[userdata.role] ? RoleList[userdata.role] : "Кандидат"}) {userdata.name}
                    </Typography>
                </Grid>
            </Grid>
            <br />
            <div className={classes.formwrap}>
                <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                    <Grid item sm={12} md={11}>
                        <Paper component="form" className={classes.search}>
                            <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                                <Grid item>
                                    <SearchIcon color="primary" />
                                </Grid>
                                <Grid item style={{ flexGrow: 1 }}>
                                    <InputBase
                                        className={classes.input}
                                        placeholder="Найменування або номер елемента реєстру..."
                                        inputProps={{
                                            "aria-label": "search google maps",
                                        }}
                                        onChange={handleSearch}
                                    />
                                    <Divider className={classes.divider} orientation="vertical" />
                                </Grid>
                            </Grid>
                        </Paper>
                    </Grid>
                    <Grid item sm={12} md={1}>
                        <Btn type="submit" variant="contained" fullWidth color="primary" className={classes.submit}>
                            Пошук
                        </Btn>
                    </Grid>
                </Grid>
            </div>
            <br />
            <div>
                <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                    <Grid item>
                        <Btn endIcon={<ExpandMoreIcon />} onClick={handleClickStatus}>
                            {StatusList[selectedtype]}
                        </Btn>
                        <Menu
                            id="status-menu"
                            anchorEl={statusAnchorEl}
                            keepMounted
                            open={Boolean(statusAnchorEl)}
                            onClose={handleCloseStatus}
                        >
                            {Object.keys(StatusList).map((index) => {
                                return (
                                    <MenuItem
                                        key={index}
                                        onClick={() => {
                                            setSelectedType(index);
                                            setStatusAnchorEl(null);
                                        }}
                                    >
                                        {StatusList[index]}
                                    </MenuItem>
                                );
                            })}
                        </Menu>
                    </Grid>
                    {props.config.PROUSERROLE == "memb" &&
                        <Grid item>
                            <Btn endIcon={<ExpandMoreIcon />} onClick={(event) => { setBStatusAnchorEl(event.currentTarget) }}>
                                {BidStatusList[selectedBstatus].uk_UA}
                            </Btn>
                            <Menu
                                id="status-menu"
                                anchorEl={bstatusAnchorEl}
                                keepMounted
                                open={Boolean(bstatusAnchorEl)}
                                onClose={() => { setBStatusAnchorEl(null) }}
                            >
                                {Object.keys(BidStatusList).map((index) => {
                                    return (
                                        <MenuItem
                                            key={index}
                                            onClick={() => {
                                                setSelectedBstatus(index);
                                                setBStatusAnchorEl(null);
                                            }}
                                        >
                                            {BidStatusList[index].uk_UA}
                                        </MenuItem>
                                    );
                                })}
                            </Menu>
                        </Grid>
                    }
                    {props.config.PROUSERROLE == "memb" &&
                        <Grid item>
                            <Btn endIcon={<ExpandMoreIcon />} onClick={(event) => { setAStatusAnchorEl(event.currentTarget) }}>
                                {AwardStatusList[selectedAstatus].uk_UA}
                            </Btn>
                            <Menu
                                id="status-menu"
                                anchorEl={astatusAnchorEl}
                                keepMounted
                                open={Boolean(astatusAnchorEl)}
                                onClose={() => { setAStatusAnchorEl(null) }}
                            >
                                {Object.keys(AwardStatusList).map((index) => {
                                    return (
                                        <MenuItem
                                            key={index}
                                            onClick={() => {
                                                setSelectedAstatus(index);
                                                setAStatusAnchorEl(null);
                                            }}
                                        >
                                            {AwardStatusList[index].uk_UA}
                                        </MenuItem>
                                    );
                                })}
                            </Menu>
                        </Grid>
                    }
                </Grid>
            </div>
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
                    if (
                        (selectedtype == "allallall" || data[index].status == selectedtype) &&
                        (selectedBstatus == "all" || selectedBstatus == "" || data[index].bstatus == selectedBstatus) &&
                        (selectedAstatus == "all" || selectedAstatus == "" || data[index].astatus == selectedAstatus) &&
                        (searchstr == "" ||
                            data[index].title.uk_UA.indexOf(searchstr) != -1 ||
                            data[index].auctionId.indexOf(searchstr) != -1)
                    ) {
                        return (
                            <Paper
                                //onClick={() => {
                                //window.open("/site/cdb3/" + data[index].id);
                                //}}
                                key={index}
                                className={classes.item}
                            >
                                <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                                    <Grid className={classes.item} item sm={12} md={5}>
                                        <div style={{ fontSize: "0.8em", color: "#666fef" }}>
                                            [{data[index].auctionId}] {DateFormater(data[index].date)}
                                        </div>
                                        <div style={{ fontWeight: "bold" }}>
                                            <Title title={data[index].title.uk_UA} />
                                        </div>
                                    </Grid>
                                    <Grid className={classes.item} item sm={12} md={2}>
                                        <NumberFormat
                                            value={data[index].value.amount}
                                            displayType={"text"}
                                            thousandSeparator={" "}
                                            prefix={"Вартість: "}
                                        />
                                        <br />
                                        {data[index].bidvalue && data[index].bidvalue.amount != 0 ? (
                                            <NumberFormat
                                                value={data[index].bidvalue.amount}
                                                displayType={"text"}
                                                thousandSeparator={" "}
                                                prefix={"Пропозиція: "}
                                            />
                                        ) : (
                                            ""
                                        )}
                                    </Grid>
                                    <Grid className={classes.item} item sm={12} md={4}>
                                        {StatusList[data[index].status] ? "Процедура: " + StatusList[data[index].status] : ""}
                                        <br />
                                        {data[index].bstatus && BidStatusList[data[index].bstatus] ? "Пропозиція: " + BidStatusList[data[index].bstatus].uk_UA : ""}
                                        <br />
                                        {data[index].astatus && AwardStatusList[data[index].astatus] ? "Рішення: " + AwardStatusList[data[index].astatus].uk_UA : ""}
                                    </Grid>
                                    <Grid className={classes.item} item sm={12} md={1}>
                                        <BtnSquare
                                            size="small"
                                            type="submit"
                                            variant="outlined"
                                            color="primary"
                                            className={classes.btn}
                                            onClick={() => {
                                                window.open("/site/cdb3/" + data[index].id);
                                            }}
                                        >
                                            <ArrowForwardIcon />
                                        </BtnSquare>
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
                    }
                })
            ) : (
                "Результатів не знайдено."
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
