import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Box from "@material-ui/core/Box";

import InfoOutlinedIcon from "@material-ui/icons/InfoOutlined";

import Popper from "@material-ui/core/Popper";
import Paper from "@material-ui/core/Paper";
import Fade from "@material-ui/core/Fade";
import Typography from "@material-ui/core/Typography";

import Grid from "@material-ui/core/Grid";

const useStyles = makeStyles((theme) => ({
    root: { padding: "2em 0" },
    item: {
        display: "flex",
        padding: "0.5em 0",
    },
    name: {
        flexBasis: "350px",
        width: "350px",
        paddingRight: "1em",
    },
    info: {
        paddingLeft: "0.5em",
    },
    btn: {
        cursor: "pointer",
    },
    typography: {
        padding: theme.spacing(2),
    },
}));

export default function DefList(props) {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const [open, setOpen] = React.useState(false);
    const [placement, setPlacement] = React.useState();
    const [hint, setHint] = React.useState("");
    const classes = useStyles();

    const handleClick = (newPlacement, index) => (event) => {
        setAnchorEl(event.currentTarget);
        setHint(props.data[index].hint);
        setOpen((prev) => placement !== newPlacement || !prev);
        setPlacement(newPlacement);
    };

    return (
        <div className={classes.root}>
            <Popper open={open} anchorEl={anchorEl} placement={placement} transition>
                {({ TransitionProps }) => (
                    <Fade {...TransitionProps} timeout={350}>
                        <Paper>
                            <Typography className={classes.typography}>{hint}</Typography>
                        </Paper>
                    </Fade>
                )}
            </Popper>
            {Object.keys(props.data).map((index) => {
                return props.data[index].value && props.data[index].value != "" ? (
                    <div className={classes.item} key={index}>
                        <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                            <Grid item>
                                <Box color="text.primary" className={classes.name}>
                                    {props.data[index].name}
                                </Box>
                            </Grid>
                            <Grid item>
                                <Box color="text.secondary">{props.data[index].value}</Box>
                            </Grid>
                        </Grid>
                        {/*<div className={classes.info}>
                                {props.data[index].hint != "" ? (
                                    <InfoOutlinedIcon className={classes.btn} color="primary" onClick={handleClick("top-end", index)} />
                                ) : (
                                    ""
                                )}
                            </div>*/}
                    </div>
                ) : props.shownodata ? (
                    <div className={classes.item} key={index}>
                        <Box color="text.primary" className={classes.name}>
                            {props.data[index].name}
                        </Box>
                        <Box color="text.secondary">не задано</Box>
                        <div className={classes.info}>
                            {props.data[index].hint != "" ? (
                                <InfoOutlinedIcon className={classes.btn} color="primary" onClick={handleClick("top-end", index)} />
                            ) : (
                                ""
                            )}
                        </div>
                    </div>
                ) : (
                    ""
                );
            })}
        </div>
    );
}
