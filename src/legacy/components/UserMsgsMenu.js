import React from "react";
import { withStyles } from "@material-ui/core/styles";
import { makeStyles } from "@material-ui/core/styles";
import Popover from "@material-ui/core/Popover";

import ClearIcon from "@material-ui/icons/Clear";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";

import Chip from "@material-ui/core/Chip";

import WarningIcon from "@material-ui/icons/Warning";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";

import Btn from "../components/Btn.js";
import BtnSquare from "../components/BtnSquare.js";

import Box from "@material-ui/core/Box";
import IconButton from "@material-ui/core/IconButton";
import Badge from "@material-ui/core/Badge";
import EmailIcon from "@material-ui/icons/Email";

import CircularProgress from "@material-ui/core/CircularProgress";

import Dialog from "@material-ui/core/Dialog";
import MuiDialogTitle from "@material-ui/core/DialogTitle";
import MuiDialogContent from "@material-ui/core/DialogContent";
import MuiDialogActions from "@material-ui/core/DialogActions";
import Slide from "@material-ui/core/Slide";
import CloseIcon from "@material-ui/icons/Close";

import Typography from "@material-ui/core/Typography";

const styles = (theme) => ({
    root: {
        margin: 0,
        padding: theme.spacing(2),
    },
    closeButton: {
        position: "absolute",
        right: theme.spacing(1),
        top: theme.spacing(1),
        color: theme.palette.grey[500],
    },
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

const useStyles = makeStyles((theme) => ({
    root: {},
    listwrap: {
        maxHeight: "60vh",
        overflowY: "scroll",
        padding: "1em",
    },
    item: {
        padding: "1em",
        display: "flex",
        borderBottom: "1px solid lightgrey",
    },
    item_content: {
        flexGrow: 1,
    },
    item_btns: {
        paddingLeft: "1em",
        textAlign: "center",
    },
    item_info: {
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
    },
}));

const DateToPropString = (date) => {
    var res = "";
    if (date) {
        var start = new Date(date);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return res;
};

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

export default function UserMsgsMenu(props) {
    const classes = useStyles();
    const [anchorEl, setMsgAnchorEl] = React.useState(null);
    const [data, setData] = React.useState({});
    const [count, setCount] = React.useState(0);
    const [datachange, setDataChange] = React.useState(0);
    const [deletecandidat, setDeletecandidat] = React.useState(0);
    const [dialogopen, setDialogopen] = React.useState(false);

    function handleClickGo(url) {
        window.open(url);
    }

    const handleClickMsgs = (event) => {
        setMsgAnchorEl(event.currentTarget);
    };

    const handleCloseMsg = () => {
        setMsgAnchorEl(null);
    };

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
                    console.log("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                console.log(error.message); //=> String
            }
        );
    }

    function handleDeleteAll() {
        var method = "DELETE";
        var url = "/api/cdb3/sysmsgs/delete/all";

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
                            setDialogopen(false);
                            setMsgAnchorEl(null);
                        }
                    });
                } else {
                    console.log("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                console.log(error.message); //=> String
            }
        );
    }

    React.useEffect(() => {
        fetch("/api/cdb3/sysmsgs", {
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
                    console.log("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                console.log(error.message); //=> String
            }
        );
    }, [datachange]);

    return (
        <div>
            <IconButton aria-label="msgs" onClick={handleClickMsgs}>
                <Badge badgeContent={count} color="secondary">
                    <EmailIcon color="disabled" />
                </Badge>
            </IconButton>
            <Popover
                //id={id}
                open={Boolean(anchorEl)}
                anchorEl={anchorEl}
                onClose={handleCloseMsg}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                }}
                transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
            >
                <div className={classes.root}>
                    <div className={classes.listwrap}>
                        {Object.keys(data).map((index) => {
                            return (
                                <div className={classes.item} key={index}>
                                    <div className={classes.item_content}>
                                        <div className={classes.item_info}>
                                            {data[index].isnew ? <Chip size="small" label="NEW" color="secondary" /> : ""}
                                            {(data[index].type == "success" && (
                                                <CheckCircleIcon
                                                    style={{
                                                        color: "lightgreen",
                                                    }}
                                                />
                                            )) ||
                                                (data[index].type == "danger" && (
                                                    <WarningIcon
                                                        style={{
                                                            color: "tomato",
                                                        }}
                                                    />
                                                ))}
                                            <Box color="text.secondary">{data[index].date}</Box>
                                        </div>
                                        <Box color="text.primary">{data[index].content}</Box>
                                        <Box color="text.secondary">{DateToPropString(data[index].CreatedAt)}</Box>
                                    </div>
                                    <div className={classes.item_btns}>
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
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div className={classes.showallbtn}>
                        <Btn
                            //variant="contained"
                            color="primary"
                            fullWidth
                            onClick={() => {
                                props.setPage("sysmsgs");
                            }}
                        >
                            Переглянути всі повідомлення
                        </Btn>
                        <Btn
                            //variant="contained"
                            color="secondary"
                            fullWidth
                            onClick={() => setDialogopen(true)}
                        >
                            Очистити повідомлення
                        </Btn>
                        <Dialog maxWidth="sm" fullWidth open={dialogopen} onClose={() => setDialogopen(false)} TransitionComponent={Transition}>
                            <DialogTitle id="customized-dialog-title" onClose={() => setDialogopen(false)}>
                                Підтвердити очищення повідомлень
                            </DialogTitle>
                            {/*
                                <DialogContent dividers>
                                <Typography variant="h6">
                                    Увага! При натисканні кнопки 'Ні'. Обраний вами варіант підтверджує, що оплата за лот не здійснена учасником{" "}
                                    {props.username}, необхідно його дискваліфікувати.
                                </Typography>
                                <br />
                                <br />
                            </DialogContent>
                                */}
                            <DialogActions>
                                <Btn onClick={() => setDialogopen(false)} variant="outlined" color="secondary">
                                    Ні
                                </Btn>
                                <Btn onClick={handleDeleteAll} variant="contained" color="primary">
                                    Так
                                </Btn>
                            </DialogActions>
                        </Dialog>
                    </div>
                </div>
            </Popover>
        </div>
    );
}
