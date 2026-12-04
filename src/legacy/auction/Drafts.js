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

import { DatePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import ukLocale from "date-fns/locale/uk";
import ClearIcon from "@material-ui/icons/Clear";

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

    "landArrested-english": "Продаж арештованої землі (англійський)",
    "landArrested-withoutAuction": "Продаж арештованої землі (викуп)",
    "landArrested-priorityEnglish": "Продаж арештованої землі (переважне право)",

    "basicSell-english": "Продаж майна (англійський)",
    "basicSell-dutch": "Продаж майна (голландський)",
    "basicSell-withoutAuction": "Продаж майна (викуп)",

    alienation: "Відчуження майна",

    "commercialSell-english": "Продаж комерційного майна (англійський)",
    "commercialSell-dutch": "Продаж комерційного майна (голландський)",
    "commercialSell-priorityEnglish": "Продаж комерційного майна (переважне право)",

    "bankRuptcy-english": "Продаж майна банкрутів (англійський)",

    "bankRuptcy-dutch": "Продаж майна банкрутів (голландський)",

    "bankRuptcy-withoutAuction": "Продаж майна банкрутів (без аукціона)",

    "simpleSell-withoutAuction": "Спрощена процедура без аукціону",

    "regulationsPropertyLease-english": "Оренд майна за регламентом (англійський)",

    "regulationsPropertyLease-dutch": "Оренд майна за регламентом (голландський)",

    "regulationsPropertyLease-priorityEnglish": "Оренд майна за регламентом (переважне право)",

    "commercialPropertyLease-english": "Комерційна оренда (англійський)",

    "commercialPropertyLease-dutch": "Комерційна оренда (голландський)",

    "commercialPropertyLease-priorityEnglish": "Комерційна оренда (переважне право)",

    "armaProperty-english": "Продаж АРМА (англійський)",

    "armaProperty-dutch": "Продаж АРМА (голландський)",

    "sanctionedAssets-english": "Продаж санкційного майна (англійський)",
    "sanctionedAssets-dutch": "Продаж санкційного майна (голландський)",

    AnnouncementLarge: "Інформаційне повідомлення ВП",
    RedemptionLarge: "Пріоритетний викуп ВП",
    RegistryAssetLarge: "Обʼєкт ВП",
    Announcement: "Інформаційне повідомлення МП",
    Redemption: "Пріоритетний викуп МП",
    RegistryAsset: "Обʼєкт МП",
    "nonperformingLoans-english": "Продаж кредитів (англійський)",
    "nonperformingLoans-dutch": "Продаж кредитів (голландський)",
    RegistryObject: "Обʼєкт реєстру",
    LeaseAction: "Дія реєстру",
    LeaseRequest: "Заявка реєстру",
    LeaseContracts: "Контракт реєстру",

    Sanctionedchain: "Ланцюжок санкційне майно",

    ImprovementsAnnouncement: "Інформаційне повідомлення (невід'ємні поліпшення)",
    CompensationAnnouncement: "Інформаційне повідомлення (компенсація)",
};

const RegisterTypeList = {
    AnnouncementLarge: "Інформаційне повідомлення ВП",
    RedemptionLarge: "Пріоритетний викуп ВП",
    RegistryAssetLarge: "Обʼєкт ВП",
    Announcement: "Інформаційне повідомлення МП",
    Redemption: "Пріоритетний викуп МП",
    RegistryAsset: "Обʼєкт МП",
    RegistryObject: "Обʼєкт реєстру",
    LeaseAction: "Дія реєстру",
    LeaseRequest: "Заявка реєстру",
    LeaseContracts: "Контракт реєстру",
    Sanctionedchain: "Ланцюжок санкційне майно",

    ImprovementsAnnouncement: "Інформаційне повідомлення (невід'ємні поліпшення)",
    CompensationAnnouncement: "Інформаційне повідомлення (компенсація)",
};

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
        } else if (c.sellingMethod && c.sellingMethod.indexOf("bankRuptcy-english") != -1) {
            props.setPage("form_bankRuptcy");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("bankRuptcy-dutch") != -1) {
            props.setPage("form_bankRuptcyDutch");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("bankRuptcy-withoutAuction") != -1) {
            props.setPage("form_bankRuptcyWA");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("simpleSell-withoutAuction") != -1) {
            props.setPage("form_simpleSellWA");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("basicSell-english") != -1) {
            props.setPage("form_basicSell");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("sanctionedAssets-english") != -1) {
            props.setPage("form_SAE");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("sanctionedAssets-dutch") != -1) {
            props.setPage("form_SAD");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("armaProperty-english") != -1) {
            props.setPage("form_APE");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("armaProperty-dutch") != -1) {
            props.setPage("form_APD");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("nonperformingLoans-english") != -1) {
            props.setPage("form_NLE");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("nonperformingLoans-dutch") != -1) {
            props.setPage("form_NLD");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("regulationsPropertyLease-english") != -1) {
            props.setPage("form_RLE");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("regulationsPropertyLease-dutch") != -1) {
            props.setPage("form_RLD");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("regulationsPropertyLease-priorityEnglish") != -1) {
            props.setPage("form_RLP");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("commercialPropertyLease-english") != -1) {
            props.setPage("form_CLE");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("commercialPropertyLease-dutch") != -1) {
            props.setPage("form_CLD");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("commercialPropertyLease-priorityEnglish") != -1) {
            props.setPage("form_CLP");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("basicSell-dutch") != -1) {
            props.setPage("form_basicSellDutch");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("basicSell-withoutAuction") != -1) {
            props.setPage("form_basicSellWA");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("commercialSell-english") != -1) {
            props.setPage("form_commercialSell");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("commercialSell-dutch") != -1) {
            props.setPage("form_commercialSellDutch");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("commercialSell-priorityEnglish") != -1) {
            props.setPage("form_CSP");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("alienation") != -1) {
            props.setPage("form_alienation");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("subsoil-english") != -1) {
            props.setPage("form_subsoil");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("subsoil-dutch") != -1) {
            props.setPage("form_subsoil_dutch");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("timber-english") != -1) {
            props.setPage("form_timber");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("timber-multiAwards") != -1) {
            props.setPage("form_timber_multiawards");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("landRental-english") != -1) {
            props.setPage("form_landRental");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("landSell-english") != -1) {
            props.setPage("form_landSell");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("landSell-priorityEnglish") != -1) {
            props.setPage("form_landSell_priorityEn");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("landArrested-english") != -1) {
            props.setPage("form_landArrested");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("landArrested-withoutAuction") != -1) {
            props.setPage("form_landArrestedWA");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("landArrested-priorityEnglish") != -1) {
            props.setPage("form_landArrestedPriority");
        } else if (c.sellingMethod && c.sellingMethod.indexOf("legitimatePropertyLease") != -1) {
            if (c.sellingMethod.indexOf("dutch") != -1) {
                props.setPage("form_LPLease_dutch");
            } else if (c.sellingMethod.indexOf("priorityEnglish") != -1) {
                props.setPage("form_LPLease_priority");
            } else {
                props.setPage("form_LPLease");
            }
        } else {
            if (type == "RegistryObject") {
                props.setPage("registerobjectform");
            } else if (type == "Announcement") {
                props.setPage("announcementform");
            } else if (type == "Sanctionedchain") {
                props.setPage("form_JSC");
            } else if (type == "Redemption") {
                props.setPage("redemptionform");
            } else if (type == "RegistryAsset") {
                props.setPage("assetform");
            } else if (type == "AnnouncementLarge") {
                props.setPage("announcementlargeform");
            } else if (type == "RedemptionLarge") {
                props.setPage("redemptionlargeform");
            } else if (type == "RegistryAssetLarge") {
                props.setPage("assetlargeform");
            } else if (type == "LeaseRequest") {
                props.setPage("leaserequestform");
            } else if (type == "LeaseAction") {
                props.setPage("leaseactionform");
            } else if (type == "LeaseContracts") {
                props.setPage("leasecontractsform");
            } else if (type == "ImprovementsAnnouncement") {
                props.setPage("improvementsform");
            } else if (type == "CompensationAnnouncement") {
                props.setPage("compensationform");
            }
        }

        location.hash = "drafts/edit";
    }

    function handleDelete() {
        var method = "DELETE";
        var url = "/api/cdb3/procedures/drafts/" + deleteitem;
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

    function handleCopy(id) {
        var method = "POST";
        var url = "/api/cdb3/procedures/draftscopy/" + id;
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

    function prepareDates(data) {
        const res = { ...data };
        if (res.created_from) res.created_from = res.created_from.replace("T", " ") + ":00";
        if (res.created_to) res.created_to = res.created_to.replace("T", " ") + ":00";
        return res;
    }

    React.useEffect(() => {
        var c = searchData;
        //c["sort"] = sort;
        c["type"] = selectedtype;
        setSearchData(c);

        fetch("/api/cdb3/procedures/drafts" + encodeQueryData(prepareDates(searchData)), {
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

    const updateSearchData = (updatedValue) => {
        setSearchData((searchData) => ({
            ...searchData,
            ...updatedValue,
        }));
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
                        placeholder="Найменування або номер елемента реєстру..."
                        inputProps={{
                            "aria-label": "search google maps",
                        }}
                        onChange={handleSearch}
                    />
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
                </Paper>
                {
                /*<Btn type="submit" variant="contained" color="primary" className={classes.submit}>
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
                */}
            </div>

            <Grid container spacing={2} alignItems="center">
                <Grid item xs={6} md={3}>
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DatePicker
                            margin="normal"
                            label="Створено від"
                            fullWidth
                            ampm={false}
                            autoOk={true}
                            value={searchData.dateFrom || null}
                            onChange={(date) => {
                                date.setUTCHours(0, 0, 0, 0);
                                updateSearchData({ dateFrom: date.toISOString() });
                                setDataChange(datachange + 1);
                            }}
                            format="yyyy/MM/dd"
                            cancelLabel="Відміна"
                            onKeyDown={(e) => {
                                if (e.keyCode === 13) {
                                    setDataChange(datachange + 1);
                                }
                            }}
                            InputProps={{
                                endAdornment: (
                                    <ClearIcon
                                        onClick={(e) => {
                                            e.stopPropagation(); // не дозволяємо клік відкривати DatePicker
                                            updateSearchData({ dateFrom: null });
                                            setDataChange(datachange + 1);
                                        }}
                                        style={{ cursor: "pointer" }}
                                    />
                                ),
                            }}
                        />
                    </MuiPickersUtilsProvider>
                </Grid>

                <Grid item xs={6} md={3}>
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DatePicker
                            margin="normal"
                            label="Створено до"
                            fullWidth
                            ampm={false}
                            autoOk={true}
                            //inputVariant="outlined"
                            //value={null}
                            value={searchData.dateTo || null}
                            onChange={(date) => {
                                date.setUTCHours(23, 59, 59, 999);
                                updateSearchData({ dateTo: date.toISOString() });
                                setDataChange(datachange + 1);
                            }}
                            format="yyyy/MM/dd"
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
                                            e.stopPropagation(); // не дозволяємо клік відкривати DatePicker
                                            updateSearchData({ dateTo: null });
                                            setDataChange(datachange + 1);
                                        }}
                                        style={{ cursor: "pointer" }}
                                    />
                                ),
                            }}
                        />
                    </MuiPickersUtilsProvider>
                </Grid>
            </Grid>

            <br />
            <br />

            {Object.keys(data).map((index) => {
                return (
                    <Paper key={index} className={classes.item}>
                        <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                            <Grid item xs={3}>
                                {data[index].ptitle || "Чернетка"}
                            </Grid>
                            <Grid item xs={2}>
                                {data[index].lotId || ""}
                            </Grid>
                            <Grid item xs={2}>
                                {data[index].amount || "" }
                            </Grid>
                            <Grid item xs={2}>
                                {getTypeName(data[index].content, data[index].type)}
                            </Grid>
                            <Grid item xs={2}>
                                <DateFormater period={data[index].UpdatedAt} />
                            </Grid>
                            <Grid item xs={1}>
                                <IconButton
                                    className={classes.iconButton}
                                    aria-label="Copy"
                                    size="small"
                                    onClick={handleCopy.bind(this, data[index].ID)}
                                >
                                    <FileCopyIcon />
                                </IconButton>
                                <IconButton
                                    className={classes.iconButton}
                                    aria-label="Edit"
                                    size="small"
                                    onClick={handleClickEdit.bind(this, data[index].ID, data[index].content, data[index].type)}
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
