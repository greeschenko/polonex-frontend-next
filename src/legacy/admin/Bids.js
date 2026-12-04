import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
//import MyDrawer from "../components/Drawer.js";

import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";
import CircularProgress from "@material-ui/core/CircularProgress";
import BtnSquare from "../components/BtnSquare.js";
import CachedIcon from "@material-ui/icons/Cached";

import NumberFormat from "react-number-format";

import TablePagination from "@material-ui/core/TablePagination";

import SearchIcon from "@material-ui/icons/Search";
import InputBase from "@material-ui/core/InputBase";
import Divider from "@material-ui/core/Divider";
import Btn from "../components/Btn.js";

import ExpandMoreIcon from "@material-ui/icons/ExpandMore";

import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DatePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import ClearIcon from "@material-ui/icons/Clear";

import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";

import TextField from "@material-ui/core/TextField";

const statuslist = {
    all: {
        uk_UA: "Всі статуси",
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
    inactive: {
        uk_UA: "Деактивована заява",
        en_US: "Inactive bid",
    },
};

const useStyles = makeStyles((theme) => ({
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
        cursor: "pointer",
    },
    table: {
        minWidth: 650,
    },
}));

const StatusList = {
    all: "Всі статуси",
    active_rectification: "Редагування доступне",
    active_tendering: "Прийняття заяв на участь",
    active_auction: "Аукціон",
    active_qualification: "Очікується опублікування протоколу",
    active_awarded: "Очікується підписання договору",
    unsuccessful: "Аукціон не відбувся",
    complete: "Аукціон завершено.",
    cancelled: "Аукціон відмінено",
    pending_payment: "Очікується оплата",
    pending_admission: "Аукціон завершено. Очікується виконання умов договору",
};

const BidStatusList = {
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
        uk_UA: "Всі статуси",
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

//"Очікується протокол",
//"Очікується рішення",
//"Очікується оплата",
//"Переможець. Очікується договір",
//"Дискваліфіковано",
//"Учасник не став переможцем",

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

export default function Bids(props) {
    const classes = useStyles();
    const [data, setData] = React.useState({});
    const [datachange, setDataChange] = React.useState(0);

    const [searchData, setSearchData] = React.useState({});
    const [loaded, setLoaded] = React.useState(0);

    const [count, setCount] = React.useState(0);
    const [page, setPage] = React.useState(0);
    const [perpage, setPerPage] = React.useState(10);

    const [deleteopen, setDeleteOpen] = React.useState(false);
    const [deleteitem, setDeleteItem] = React.useState(0);

    const [searchstr, setSearchstr] = React.useState("");

    const [uname, setUname] = React.useState("");

    const [pname, setPname] = React.useState("");

    const [status, setStatus] = React.useState("draft");
    const [statusAnchorEl, setStatusAnchorEl] = React.useState(null);

    const [pstatus, setPStatus] = React.useState("all");
    const [pstatusAnchorEl, setPStatusAnchorEl] = React.useState(null);

    const [astatus, setAStatus] = React.useState("all");
    const [astatusAnchorEl, setAStatusAnchorEl] = React.useState(null);

    const [valueFrom, setValueFrom] = React.useState(null);
    const [valueTo, setValueTo] = React.useState(null);

    const [dateFrom, setDateFrom] = React.useState(null);
    const [dateTo, setDateTo] = React.useState(null);

    const [pdateFrom, setPDateFrom] = React.useState(null);
    const [pdateTo, setPDateTo] = React.useState(null);

    const handleClickStatus = (event) => {
        setStatusAnchorEl(event.currentTarget);
    };

    const handleCloseStatus = () => {
        setStatusAnchorEl(null);
    };

    function encodeQueryData(data) {
        const ret = [];
        ret.push("?");
        for (let d in data) ret.push(encodeURIComponent(d) + "=" + encodeURIComponent(data[d]));
        return ret.join("&");
    }

    React.useEffect(() => {
        var c = searchData;
        //c["sort"] = sort;
        c["all"] = searchstr;
        c["uname"] = uname;
        c["pname"] = pname;
        c["datefrom"] = dateFrom;
        c["dateto"] = dateTo;
        c["status"] = status;
        c["pstatus"] = pstatus;
        c["pdatefrom"] = pdateFrom;
        c["pdateto"] = pdateTo;
        c["valueFrom"] = valueFrom;
        c["valueTo"] = valueTo;
        c["astatus"] = astatus;
        setSearchData(c);

        fetch("/api/cdb3/bidsall" + encodeQueryData(searchData), {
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
                            setLoaded(1);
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
        setSearchstr(v.trim());
    }

    function handleSearchU(e) {
        var v = e.target.value;
        setUname(v.trim());
    }

    function handleSearchP(e) {
        var v = e.target.value;
        setPname(v.trim());
    }

    return (
        <Container component="main" maxWidth="xl">
            <CssBaseline />
            <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                <Grid item>
                    <Typography component="h1" variant="h5">
                        Пропозиції учасників
                    </Typography>
                </Grid>
                <Grid item>
                    <BtnSquare
                        onClick={() => {
                            setLoaded(0);
                            setDataChange(datachange + 1);
                        }}
                        size="small"
                        variant="outlined"
                        color="primary"
                        className={classes.btn}
                    >
                        <CachedIcon />
                    </BtnSquare>
                </Grid>
            </Grid>
            <br />
            <TableContainer component={Paper}>
                <Table className={classes.table} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Користувач</TableCell>
                            <TableCell align="right">Аукціон</TableCell>
                            <TableCell align="right">Пропозиція</TableCell>
                            <TableCell align="right">Дата пропозиції</TableCell>
                            <TableCell align="right">Статус пропрозиції</TableCell>
                            <TableCell align="right">Статус рішення</TableCell>
                            <TableCell align="right">Статус аукціону</TableCell>
                            <TableCell align="right">Початок аукціону</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                <TextField
                                    margin="normal"
                                    placeholder="Найменування учасника..."
                                    fullWidth
                                    //id="title.uk_UA"
                                    name="title.uk_UA"
                                    required
                                    onChange={handleSearchU}
                                    //label="Назва аукціону"
                                    onKeyDown={(e) => {
                                        if (e.keyCode == 13) {
                                            setDataChange(datachange + 1);
                                            return false;
                                        }
                                    }}
                                />
                            </TableCell>
                            <TableCell align="right">
                                <TextField
                                    margin="normal"
                                    placeholder="Номер аукціону..."
                                    fullWidth
                                    //id="title.uk_UA"
                                    name="title.uk_UA"
                                    required
                                    onChange={handleSearchP}
                                    //label="Назва аукціону"
                                    onKeyDown={(e) => {
                                        if (e.keyCode == 13) {
                                            setDataChange(datachange + 1);
                                            return false;
                                        }
                                    }}
                                />
                            </TableCell>
                            <TableCell align="right">
                                {/*
                                <TextField
                                    margin="normal"
                                    placeholder="від"
                                    name="title.uk_UA"
                                    required
                                    value={valueFrom}
                                    onChange={(e) => {
                                        var v = e.target.value;
                                        setValueFrom(v.trim());
                                    }}
                                    //label="Назва аукціону"
                                    onKeyDown={(e) => {
                                        if (e.keyCode == 13) {
                                            setDataChange(datachange + 1);
                                            return false;
                                        }
                                    }}
                                />
                                <TextField
                                    margin="normal"
                                    placeholder="до"
                                    name="title.uk_UA"
                                    required
                                    value={valueTo}
                                    onChange={(e) => {
                                        var v = e.target.value;
                                        setValueTo(v.trim());
                                    }}
                                    //label="Назва аукціону"
                                    onKeyDown={(e) => {
                                        if (e.keyCode == 13) {
                                            setDataChange(datachange + 1);
                                            return false;
                                        }
                                    }}
                                />
                                */}
                            </TableCell>
                            <TableCell align="right">
                                <MuiPickersUtilsProvider style={{ margin: 0 }} utils={DateFnsUtils} locale={ukLocale}>
                                    <DatePicker
                                        margin="normal"
                                        label="Дата подачі від"
                                        ampm={false}
                                        autoOk={true}
                                        //inputVariant="outlined"
                                        //value={null}
                                        value={dateFrom}
                                        onChange={(date) => {
                                            setDateFrom(date.toISOString());
                                            setDataChange(datachange + 1);
                                        }}
                                        format="yyyy/MM/dd HH:mm"
                                        cancelLabel="Відміна"
                                        onKeyDown={(e) => {
                                            if (e.keyCode == 13) {
                                                setDataChange(datachange + 1);
                                            }
                                        }}
                                        InputProps={{
                                            endAdornment: (
                                                <ClearIcon
                                                    onClick={(e) => {
                                                        setDateFrom(null);
                                                        setDataChange(datachange + 1);
                                                    }}
                                                    style={{ cursor: "pointer" }}
                                                />
                                            ),
                                        }}
                                    />
                                </MuiPickersUtilsProvider>
                                <MuiPickersUtilsProvider style={{ margin: 0 }} utils={DateFnsUtils} locale={ukLocale}>
                                    <DatePicker
                                        margin="normal"
                                        label="Дата подачі до"
                                        ampm={false}
                                        autoOk={true}
                                        //inputVariant="outlined"
                                        //value={null}
                                        value={dateTo}
                                        onChange={(date) => {
                                            setDateTo(date.toISOString());
                                            setDataChange(datachange + 1);
                                        }}
                                        format="yyyy/MM/dd HH:mm"
                                        cancelLabel="Відміна"
                                        onKeyDown={(e) => {
                                            if (e.keyCode == 13) {
                                                setDataChange(datachange + 1);
                                            }
                                        }}
                                        InputProps={{
                                            endAdornment: (
                                                <ClearIcon
                                                    onClick={(e) => {
                                                        setDateTo(null);
                                                        setDataChange(datachange + 1);
                                                    }}
                                                    style={{ cursor: "pointer" }}
                                                />
                                            ),
                                        }}
                                    />
                                </MuiPickersUtilsProvider>
                            </TableCell>
                            <TableCell align="right">
                                <Btn endIcon={<ExpandMoreIcon />} onClick={handleClickStatus}>
                                    {statuslist[status].uk_UA}
                                </Btn>
                                <Menu
                                    id="status-menu"
                                    anchorEl={statusAnchorEl}
                                    keepMounted
                                    open={Boolean(statusAnchorEl)}
                                    onClose={handleCloseStatus}
                                >
                                    {Object.keys(statuslist).map((index) => {
                                        return (
                                            <MenuItem
                                                key={index}
                                                onClick={() => {
                                                    setStatus(index);
                                                    setStatusAnchorEl(null);
                                                    setDataChange(datachange + 1);
                                                }}
                                            >
                                                {statuslist[index].uk_UA}
                                            </MenuItem>
                                        );
                                    })}
                                </Menu>
                            </TableCell>
                            <TableCell align="right">
                                <Btn
                                    endIcon={<ExpandMoreIcon />}
                                    onClick={(e) => {
                                        setAStatusAnchorEl(e.currentTarget);
                                    }}
                                >
                                    {AwardStatusList[astatus].uk_UA}
                                </Btn>
                                <Menu
                                    id="status-menu"
                                    anchorEl={astatusAnchorEl}
                                    keepMounted
                                    open={Boolean(astatusAnchorEl)}
                                    onClose={() => {
                                        setAStatusAnchorEl(null);
                                    }}
                                >
                                    {Object.keys(AwardStatusList).map((index) => {
                                        return (
                                            <MenuItem
                                                key={index}
                                                onClick={() => {
                                                    setAStatus(index);
                                                    setAStatusAnchorEl(null);
                                                    setDataChange(datachange + 1);
                                                }}
                                            >
                                                {AwardStatusList[index].uk_UA}
                                            </MenuItem>
                                        );
                                    })}
                                </Menu>
                            </TableCell>
                            <TableCell align="right">
                                <Btn
                                    endIcon={<ExpandMoreIcon />}
                                    onClick={(e) => {
                                        setPStatusAnchorEl(e.currentTarget);
                                    }}
                                >
                                    {StatusList[pstatus]}
                                </Btn>
                                <Menu
                                    id="status-menu"
                                    anchorEl={pstatusAnchorEl}
                                    keepMounted
                                    open={Boolean(pstatusAnchorEl)}
                                    onClose={() => {
                                        setPStatusAnchorEl(null);
                                    }}
                                >
                                    {Object.keys(StatusList).map((index) => {
                                        return (
                                            <MenuItem
                                                key={index}
                                                onClick={() => {
                                                    setPStatus(index);
                                                    setPStatusAnchorEl(null);
                                                    setDataChange(datachange + 1);
                                                }}
                                            >
                                                {StatusList[index]}
                                            </MenuItem>
                                        );
                                    })}
                                </Menu>
                            </TableCell>
                            <TableCell align="right">
                                <MuiPickersUtilsProvider style={{ margin: 0 }} utils={DateFnsUtils} locale={ukLocale}>
                                    <DatePicker
                                        margin="normal"
                                        label="Дата аукціону від"
                                        ampm={false}
                                        autoOk={true}
                                        //inputVariant="outlined"
                                        //value={null}
                                        value={pdateFrom}
                                        onChange={(date) => {
                                            setPDateFrom(date.toISOString());
                                            setDataChange(datachange + 1);
                                        }}
                                        format="yyyy/MM/dd HH:mm"
                                        cancelLabel="Відміна"
                                        onKeyDown={(e) => {
                                            if (e.keyCode == 13) {
                                                setDataChange(datachange + 1);
                                            }
                                        }}
                                        InputProps={{
                                            endAdornment: (
                                                <ClearIcon
                                                    onClick={() => {
                                                        setPDateFrom(null);
                                                        setDataChange(datachange + 1);
                                                    }}
                                                    style={{ cursor: "pointer" }}
                                                />
                                            ),
                                        }}
                                    />
                                </MuiPickersUtilsProvider>
                                <MuiPickersUtilsProvider style={{ margin: 0 }} utils={DateFnsUtils} locale={ukLocale}>
                                    <DatePicker
                                        margin="normal"
                                        label="Дата аукціону до"
                                        ampm={false}
                                        autoOk={true}
                                        //inputVariant="outlined"
                                        //value={null}
                                        value={pdateTo}
                                        onChange={(date) => {
                                            setPDateTo(date.toISOString());
                                            setDataChange(datachange + 1);
                                        }}
                                        format="yyyy/MM/dd HH:mm"
                                        cancelLabel="Відміна"
                                        onKeyDown={(e) => {
                                            if (e.keyCode == 13) {
                                                setDataChange(datachange + 1);
                                            }
                                        }}
                                        InputProps={{
                                            endAdornment: (
                                                <ClearIcon
                                                    onClick={() => {
                                                        setPDateTo(null);
                                                        setDataChange(datachange + 1);
                                                    }}
                                                    style={{ cursor: "pointer" }}
                                                />
                                            ),
                                        }}
                                    />
                                </MuiPickersUtilsProvider>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loaded == 0 ? (
                            <CircularProgress color="inherit" size={20} />
                        ) : data != null ? (
                            Object.keys(data).map((index) => (
                                <TableRow
                                    onClick={() => {
                                        window.open("/site/cdb3/" + data[index].Parent);
                                    }}
                                    key={index}
                                >
                                    <TableCell component="th" scope="row">
                                        {data[index].Buser}
                                    </TableCell>
                                    <TableCell align="right">{data[index].Bauction}</TableCell>
                                    <TableCell align="right">
                                        {data[index].Bvalue != "" ? (
                                            <NumberFormat
                                                value={data[index].Bvalue}
                                                displayType={"text"}
                                                thousandSeparator={" "}
                                            //prefix={"$"}
                                            />
                                        ) : (
                                            ""
                                        )}
                                    </TableCell>
                                    <TableCell align="right">
                                        <DateFormater period={data[index].Bdate} />
                                    </TableCell>
                                    {/*<TableCell align="right">{BidStatusList[data[index].Bstatus].uk_UA}</TableCell>
                                    <TableCell align="right">{data[index].Awardstatus != "" ? AwardStatusList[data[index].Awardstatus].uk_UA : ""}</TableCell>*/}
                                    <TableCell align="right">
                                        {BidStatusList?.[data?.[index]?.Bstatus]?.uk_UA ?? ""}
                                    </TableCell>
                                    <TableCell align="right">
                                        {AwardStatusList?.[data?.[index]?.Awardstatus]?.uk_UA ?? ""}
                                    </TableCell>
                                    <TableCell align="right">{StatusList[data[index].Pstatus]}</TableCell>
                                    <TableCell align="right">
                                        <DateFormater period={data[index].Pauctionstart} />
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            "Пропозицій не знайдено."
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <div className={classes.paginationwrap}>
                <TablePagination
                    className={classes.pagination}
                    component="nav"
                    rowsPerPageOptions={[10, 25, 50]}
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
