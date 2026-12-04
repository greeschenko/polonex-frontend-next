import React from "react";
import { withStyles } from "@material-ui/core/styles";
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

import Btn from "../components/Btn.js";

import ButtonBase from "@material-ui/core/ButtonBase";

import Dialog from "@material-ui/core/Dialog";
import MuiDialogTitle from "@material-ui/core/DialogTitle";
import MuiDialogContent from "@material-ui/core/DialogContent";
import MuiDialogActions from "@material-ui/core/DialogActions";
import IconButton from "@material-ui/core/IconButton";
import CloseIcon from "@material-ui/icons/Close";

import Slide from "@material-ui/core/Slide";

import DashboardItemUser from "./DashboardItemUser.js";
import DashboardItemCdb3Token from "./DashboardItemCdb3Token.js";
import DashboardItemCdb2Element from "./DashboardItemCdb2Element.js";

import MuiAlert from "@material-ui/lab/Alert";

const styles = (theme) => ({
    root: {
        margin: 0,
        //padding: theme.spacing(2),
    },
    closeButton: {
        position: "absolute",
        right: theme.spacing(1),
        top: theme.spacing(1),
        color: theme.palette.grey[500],
    },
});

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
    paper: {
        width: "100%",
        minHeight: 140,
        textAlign: "center",
        cursor: "pointer",
        padding: "1em",
    },
    papernumber: {
        fontSize: "5em",
        margin: "0.5em 0",
    },
    papertitle: {
        fontSize: "2em",
    },
    button: {
        width: "100%",
    },
}));

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const DialogTitle = withStyles(styles)((props) => {
    const { children, classes, onClose, ...other } = props;
    return (
        <MuiDialogTitle disableTypography className={classes.root} {...other}>
            <Typography variant="h6">{children}</Typography>
            {onClose ? (
                <IconButton aria-label="close" className={classes.closeButton} onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            ) : null}
        </MuiDialogTitle>
    );
});

const DialogContent = withStyles((theme) => ({
    root: {
        padding: theme.spacing(2),
    },
}))(MuiDialogContent);

const DialogActions = withStyles((theme) => ({
    root: {
        margin: 0,
        padding: theme.spacing(1),
    },
}))(MuiDialogActions);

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
    const [datatitle, setDataTitle] = React.useState("");

    const [searchData, setSearchData] = React.useState({});
    const [loaded, setLoaded] = React.useState(0);

    const [newbids, setNewBids] = React.useState({});
    const [newbidscount, setNewBidsCount] = React.useState(0);

    const [invalidbids, setInvalidBids] = React.useState({});
    const [invalidbidscount, setInvalidBidsCount] = React.useState(0);

    const [winners, setWinners] = React.useState({});
    const [winnerscount, setWinnersCount] = React.useState(0);

    const [diss, setDiss] = React.useState({});
    const [disscount, setDissCount] = React.useState(0);

    const [contracts, setContracts] = React.useState({});
    const [contractscount, setContractsCount] = React.useState(0);

    const [regs, setRegs] = React.useState([]);

    const [dialogopen, setDialogopen] = React.useState(false);

    const [itemtype, setItemtype] = React.useState("");

    const [newbids2, setNewBids2] = React.useState({});
    const [newbidscount2, setNewBidsCount2] = React.useState(0);

    const [invalidbids2, setInvalidBids2] = React.useState({});
    const [invalidbidscount2, setInvalidBidsCount2] = React.useState(0);

    const [winners2, setWinners2] = React.useState({});
    const [winnerscount2, setWinnersCount2] = React.useState(0);

    const [diss2, setDiss2] = React.useState({});
    const [disscount2, setDissCount2] = React.useState(0);

    const [contracts2, setContracts2] = React.useState({});
    const [contractscount2, setContractsCount2] = React.useState(0);

    function handleDialogClose(e) {
        setDialogopen(false);
    }

    function encodeQueryData(data) {
        const ret = [];
        ret.push("?");
        for (let d in data) ret.push(encodeURIComponent(d) + "=" + encodeURIComponent(data[d]));
        return ret.join("&");
    }

    const getData = () => {
        if (itemtype == "user") {
            return regs;
        } else if (itemtype == "newbids") {
            return newbids;
        } else if (itemtype == "invalidbids") {
            return invalidbids;
        } else if (itemtype == "winners") {
            return winners;
        } else if (itemtype == "diss") {
            return diss;
        } else if (itemtype == "contracts") {
            return contracts;
        }
//        else if (itemtype == "newbids2") {
//            return newbids2;
//        } else if (itemtype == "invalidbids2") {
//            return invalidbids2;
//        } else if (itemtype == "winners2") {
//            return winners2;
//        } else if (itemtype == "diss2") {
//            return diss2;
//        } else if (itemtype == "contracts2") {
//            return contracts2;
//        }
        return {};
    };

    React.useEffect(() => {
        const id = setInterval(
            () =>
                fetch("/api/cdb3/dashboard/newbids", {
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
                                setNewBids(res.data.new);
                                setNewBidsCount(res.data.new.length);
                                setInvalidBids(res.data.invalid);
                                setInvalidBidsCount(res.data.invalid.length);
                            });
                        } else {
                            alert("ERROR: " + response.status + " - " + response.statusText);
                        }
                    },
                    function(error) {
                        console.log(error.message); //=> String
                    }
                ),
            5000
        );
        return () => clearInterval(id);
    }, []);

    React.useEffect(() => {
        const id = setInterval(
            () =>
                fetch("/prozorrosale/user/candidat-list", {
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
                                setRegs(res);
                            });
                        } else {
                            alert("ERROR: " + response.status + " - " + response.statusText);
                        }
                    },
                    function(error) {
                        console.log(error.message); //=> String
                    }
                ),
            20000
        );
        return () => clearInterval(id);
    }, []);

    React.useEffect(() => {
        const id = setInterval(
            () =>
                fetch("/api/cdb3/dashboard/winners", {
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
                                setWinners(res.data);
                                setWinnersCount(res.count);
                            });
                        } else {
                            alert("ERROR: " + response.status + " - " + response.statusText);
                        }
                    },
                    function(error) {
                        console.log(error.message); //=> String
                    }
                ),
            15000
        );
        return () => clearInterval(id);
    }, []);

    React.useEffect(() => {
        const id = setInterval(
            () =>
                fetch("/api/cdb3/dashboard/diss", {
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
                                setDiss(res.data);
                                setDissCount(res.count);
                            });
                        } else {
                            alert("ERROR: " + response.status + " - " + response.statusText);
                        }
                    },
                    function(error) {
                        console.log(error.message); //=> String
                    }
                ),
            20000
        );
        return () => clearInterval(id);
    }, []);

    React.useEffect(() => {
        const id = setInterval(
            () =>
                fetch("/api/cdb3/dashboard/contracts", {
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
                                setContracts(res.data);
                                setContractsCount(res.count);
                            });
                        } else {
                            alert("ERROR: " + response.status + " - " + response.statusText);
                        }
                    },
                    function(error) {
                        console.log(error.message); //=> String
                    }
                ),
            20000
        );
        return () => clearInterval(id);
    }, []);

    React.useEffect(() => {
        const id = setInterval(
            () =>
                fetch("/api/cdb3/dashboard/contracts", {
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
                                setContracts(res.data);
                                setContractsCount(res.count);
                            });
                        } else {
                            alert("ERROR: " + response.status + " - " + response.statusText);
                        }
                    },
                    function(error) {
                        console.log(error.message); //=> String
                    }
                ),
            20000
        );
        return () => clearInterval(id);
    }, []);

//    React.useEffect(() => {
//        const id = setInterval(
//            () =>
//                fetch("/prozorrosale2/auctions/get-new-bids", {
//                    method: "GET",
//                    //body: JSON.stringify(a),
//                    headers: {
//                        "Content-Type": "application/json",
//                        Authorization: "Bearer " + props.config.PROUSERTOCKEN,
//                    },
//                    credentials: "same-origin",
//                }).then(
//                    function(response) {
//                        if (response.status === 200) {
//                            response.json().then(function(res) {
//                                setNewBids2(res);
//                                setNewBidsCount2(res.length);
//                            });
//                        } else {
//                            alert("ERROR: " + response.status + " - " + response.statusText);
//                        }
//                    },
//                    function(error) {
//                        console.log(error.message); //=> String
//                    }
//                ),
//            20000
//        );
//        return () => clearInterval(id);
//    }, []);

//    React.useEffect(() => {
//        const id = setInterval(
//            () =>
//                fetch("/prozorrosale2/auctions/get-invalid-bids", {
//                    method: "GET",
//                    //body: JSON.stringify(a),
//                    headers: {
//                        "Content-Type": "application/json",
//                        Authorization: "Bearer " + props.config.PROUSERTOCKEN,
//                    },
//                    credentials: "same-origin",
//                }).then(
//                    function(response) {
//                        if (response.status === 200) {
//                            response.json().then(function(res) {
//                                setInvalidBids2(res);
//                                setInvalidBidsCount2(res.length);
//                            });
//                        } else {
//                            alert("ERROR: " + response.status + " - " + response.statusText);
//                        }
//                    },
//                    function(error) {
//                        console.log(error.message); //=> String
//                    }
//                ),
//            20000
//        );
//        return () => clearInterval(id);
//    }, []);

//    React.useEffect(() => {
//        const id = setInterval(
//            () =>
//                fetch("/prozorrosale2/auctions/get-winners", {
//                    method: "GET",
//                    //body: JSON.stringify(a),
//                    headers: {
//                        "Content-Type": "application/json",
//                        Authorization: "Bearer " + props.config.PROUSERTOCKEN,
//                    },
//                    credentials: "same-origin",
//                }).then(
//                    function(response) {
//                        if (response.status === 200) {
//                            response.json().then(function(res) {
//                                setWinners2(res);
//                                setWinnersCount2(res.length);
//                            });
//                        } else {
//                            alert("ERROR: " + response.status + " - " + response.statusText);
//                        }
//                    },
//                    function(error) {
//                        console.log(error.message); //=> String
//                    }
//                ),
//            60000
//        );
//        return () => clearInterval(id);
//    }, []);

//    React.useEffect(() => {
//        const id = setInterval(
//            () =>
//                fetch("/prozorrosale2/auctions/get-diss", {
//                    method: "GET",
//                    //body: JSON.stringify(a),
//                    headers: {
//                        "Content-Type": "application/json",
//                        Authorization: "Bearer " + props.config.PROUSERTOCKEN,
//                    },
//                    credentials: "same-origin",
//                }).then(
//                    function(response) {
//                        if (response.status === 200) {
//                            response.json().then(function(res) {
//                                setDiss2(res);
//                                setDissCount2(res.length);
//                            });
//                        } else {
//                            alert("ERROR: " + response.status + " - " + response.statusText);
//                        }
//                    },
//                    function(error) {
//                        console.log(error.message); //=> String
//                    }
//                ),
//            60000
//        );
//        return () => clearInterval(id);
//    }, []);

//    React.useEffect(() => {
//        const id = setInterval(
//            () =>
//                fetch("/prozorrosale2/auctions/get-contracts", {
//                    method: "GET",
//                    //body: JSON.stringify(a),
//                    headers: {
//                        "Content-Type": "application/json",
//                        Authorization: "Bearer " + props.config.PROUSERTOCKEN,
//                    },
//                    credentials: "same-origin",
//                }).then(
//                    function(response) {
//                        if (response.status === 200) {
//                            response.json().then(function(res) {
//                                setContracts2(res);
//                                setContractsCount2(res.length);
//                            });
//                        } else {
//                            alert("ERROR: " + response.status + " - " + response.statusText);
//                        }
//                    },
//                    function(error) {
//                        console.log(error.message); //=> String
//                    }
//                ),
//            5 * 60000
//        );
//        return () => clearInterval(id);
//    }, []);

    return (
        <Container component="main" maxWidth="xl">
            <CssBaseline />
            {/*
            <MuiAlert className={classes.alert} severity="warning" elevation={0} variant="outlined">
                УВАГА! Функціонал даної сторінки є експерементальним. Прохання перевіряти данні особливо важливих аукціонів окремо.
            </MuiAlert>
            <br />
            <MuiAlert className={classes.alert} severity="warning" elevation={0} variant="outlined">
                УВАГА! Оновлення деяких параметрів може тривати більше 5 хвилин. Параметри оновлюються автоматично, перезавантажувати
                сторінку для оновлення не потрібно.
            </MuiAlert>
            <br />
            */}
            <br />
            <Grid direction="row" justify="flex-start" alignItems="center" container spacing={3}>
                <Grid sm={12} md={3} item>
                    <ButtonBase
                        className={classes.button}
                        onClick={() => {
                            if (regs.length != 0) {
                                setDataTitle("Реєстрації");
                                setItemtype("user");
                                setDialogopen(true);
                            }
                        }}
                    >
                        <Paper className={classes.paper}>
                            <div className={classes.papernumber}>{regs.length}</div>
                            <div className={classes.papertitle}>Реєстрації</div>
                        </Paper>
                    </ButtonBase>
                </Grid>
                <Grid sm={12} md={3} item>
                    <ButtonBase
                        className={classes.button}
                        onClick={() => {
                            if (newbidscount != 0) {
                                setDataTitle("Заявки");
                                setItemtype("newbids");
                                setDialogopen(true);
                            }
                        }}
                    >
                        <Paper className={classes.paper}>
                            <div className={classes.papernumber}>{newbidscount}</div>
                            <div className={classes.papertitle}>Заявки</div>
                        </Paper>
                    </ButtonBase>
                </Grid>
                <Grid sm={12} md={3} item>
                    <ButtonBase
                        className={classes.button}
                        onClick={() => {
                            if (invalidbidscount != 0) {
                                setDataTitle("Інвалідовані заявки");
                                setItemtype("invalidbids");
                                setDialogopen(true);
                            }
                        }}
                    >
                        <Paper className={classes.paper}>
                            <div className={classes.papernumber}>{invalidbidscount}</div>
                            <div className={classes.papertitle}>Інвалідовані заявки</div>
                        </Paper>
                    </ButtonBase>
                </Grid>
                <Grid sm={12} md={3} item>
                    <ButtonBase
                        className={classes.button}
                        onClick={() => {
                            if (winnerscount != 0) {
                                setDataTitle("Переможці");
                                setItemtype("winners");
                                setDialogopen(true);
                            }
                        }}
                    >
                        <Paper className={classes.paper}>
                            <div className={classes.papernumber}>{winnerscount}</div>
                            <div className={classes.papertitle}>Переможці</div>
                        </Paper>
                    </ButtonBase>
                </Grid>
                <Grid sm={12} md={3} item>
                    <ButtonBase
                        className={classes.button}
                        onClick={() => {
                            if (disscount != 0) {
                                setDataTitle("Дискваліфікації");
                                setItemtype("diss");
                                setDialogopen(true);
                            }
                        }}
                    >
                        <Paper className={classes.paper}>
                            <div className={classes.papernumber}>{disscount}</div>
                            <div className={classes.papertitle}>Дискваліфікації</div>
                        </Paper>
                    </ButtonBase>
                </Grid>
                <Grid sm={12} md={3} item>
                    <ButtonBase
                        className={classes.button}
                        onClick={() => {
                            if (contractscount != 0) {
                                setDataTitle("Договір підписано");
                                setItemtype("contracts");
                                setDialogopen(true);
                            }
                        }}
                    >
                        <Paper className={classes.paper}>
                            <div className={classes.papernumber}>{contractscount}</div>
                            <div className={classes.papertitle}>Договір підписано</div>
                        </Paper>
                    </ButtonBase>
                </Grid>
                {/*
                <Grid sm={12} md={3} item>
                    <ButtonBase
                        className={classes.button}
                        onClick={() => {
                            if (newbidscount2 != 0) {
                                setDataTitle("Заявки ЦБД-2");
                                setItemtype("newbids2");
                                setDialogopen(true);
                            }
                        }}
                    >
                        <Paper className={classes.paper}>
                            <div className={classes.papernumber}>{newbidscount2}</div>
                            <div className={classes.papertitle}>Заявки ЦБД-2</div>
                        </Paper>
                    </ButtonBase>
                </Grid>
                <Grid sm={12} md={3} item>
                    <ButtonBase
                        className={classes.button}
                        onClick={() => {
                            if (invalidbidscount2 != 0) {
                                setDataTitle("Інвалідовані заявки ЦБД-2");
                                setItemtype("invalidbids2");
                                setDialogopen(true);
                            }
                        }}
                    >
                        <Paper className={classes.paper}>
                            <div className={classes.papernumber}>{invalidbidscount2}</div>
                            <div className={classes.papertitle}>Інвалідовані заявки ЦБД-2</div>
                        </Paper>
                    </ButtonBase>
                </Grid>
                <Grid sm={12} md={3} item>
                    <ButtonBase
                        className={classes.button}
                        onClick={() => {
                            if (winnerscount2 != 0) {
                                setDataTitle("Переможці ЦБД-2");
                                setItemtype("winners2");
                                setDialogopen(true);
                            }
                        }}
                    >
                        <Paper className={classes.paper}>
                            <div className={classes.papernumber}>{winnerscount2}</div>
                            <div className={classes.papertitle}>Переможці ЦБД-2</div>
                        </Paper>
                    </ButtonBase>
                </Grid>
                <Grid sm={12} md={3} item>
                    <ButtonBase
                        className={classes.button}
                        onClick={() => {
                            if (disscount2 != 0) {
                                setDataTitle("Дискваліфікації ЦБД-2");
                                setItemtype("diss2");
                                setDialogopen(true);
                            }
                        }}
                    >
                        <Paper className={classes.paper}>
                            <div className={classes.papernumber}>{disscount2}</div>
                            <div className={classes.papertitle}>Дискваліфікації ЦБД-2</div>
                        </Paper>
                    </ButtonBase>
                </Grid>
                <Grid sm={12} md={3} item>
                    <ButtonBase
                        className={classes.button}
                        onClick={() => {
                            if (contractscount2 != 0) {
                                setDataTitle("Договір підписано ЦБД-2");
                                setItemtype("contracts2");
                                setDialogopen(true);
                            }
                        }}
                    >
                        <Paper className={classes.paper}>
                            <div className={classes.papernumber}>{contractscount2}</div>
                            <div className={classes.papertitle}>Договір підписано ЦБД-2</div>
                        </Paper>
                    </ButtonBase>
                </Grid>
                */}
            </Grid>
            <Dialog fullWidth={true} maxWidth={"lg"} open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    {datatitle}
                </DialogTitle>
                <DialogContent dividers>
                    {Object.keys(getData()).map((index) => {
                        return (
                            (itemtype == "user" && <DashboardItemUser index={index} data={getData()[index]} />) ||
                            (["newbids", "invalidbids", "winners", "diss", "contracts"].includes(itemtype) && (
                                <DashboardItemCdb3Token index={index} config={props.config} data={getData()[index]} type={itemtype} />
                            )) ||
                            (["newbids2", "invalidbids2", "winners2", "diss2", "contracts2"].includes(itemtype) && (
                                <DashboardItemCdb2Element index={index} config={props.config} data={getData()[index]} type={itemtype} />
                            )) ||
                            ""
                        );
                    })}
                </DialogContent>
            </Dialog>
        </Container>
    );
}
