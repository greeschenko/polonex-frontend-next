import React from "react";
import clsx from "clsx";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import Stepper from "@material-ui/core/Stepper";
import Step from "@material-ui/core/Step";
import StepLabel from "@material-ui/core/StepLabel";

import PersonIcon from "@material-ui/icons/Person";
import RoomIcon from "@material-ui/icons/Room";
import CreditCardIcon from "@material-ui/icons/CreditCard";
import DescriptionIcon from "@material-ui/icons/Description";
import FlagIcon from "@material-ui/icons/Flag";
import Check from "@material-ui/icons/Check";

const useStyles = makeStyles((theme) => ({
    root: {
        margin: 0,
        padding: "1.5em",
        color: "black",
        display: "inline-block",
        textDecoration: "none",
        "&::before": {
            content: '" "',
            display: "none",
            position: "relative",
            top: "3.4em",
            left: "25%",
            width: "50%",
            height: "0.5em",
            backgroundColor: "#0069d9",
            borderRadius: "0.25em",
        },
        "&:hover": {
            marginTop: "-0.5em",
            "&::before": {
                display: "block",
            },
        },
    },
}));

const useColorlibStepIconStyles = makeStyles({
    root: {
        backgroundColor: "#ccc",
        zIndex: 1,
        color: "#fff",
        width: 40,
        height: 40,
        display: "flex",
        borderRadius: "50%",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "-0.5em",
        marginLeft: "-0.5em",
    },
    active: {
        backgroundColor: "blue",
    },
    completed: {
        backgroundColor: "lightblue",
        color: "blue",
    },
});

function ColorlibStepIcon(props) {
    const classes = useColorlibStepIconStyles();
    const { active, completed } = props;

    const icons = {
        1: <PersonIcon />,
        2: <RoomIcon />,
        3: <CreditCardIcon />,
        4: <DescriptionIcon />,
        5: <FlagIcon />,
    };

    return (
        <div
            className={clsx(classes.root, {
                [classes.active]: active,
                [classes.completed]: completed,
            })}
        >
            {completed ? (
                <Check className={classes.completed} />
            ) : (
                icons[String(props.icon)]
            )}
        </div>
    );
}

ColorlibStepIcon.propTypes = {
    active: PropTypes.bool,
    completed: PropTypes.bool,
    icon: PropTypes.node,
};

export default function MyStepper(props) {
    //const classes = useStyles();

    return (
        <Stepper
            activeStep={props.active}
            orientation="vertical"
            style={{ backgroundColor: "#f5f6fa" }}
        >
            <Step key={1}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    {"Інформація про учасника торгів"}
                </StepLabel>
            </Step>
            <Step key={2}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    {"Адреса"}
                </StepLabel>
            </Step>
            <Step key={3}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    {"Банківські реквізити"}
                </StepLabel>
            </Step>
            <Step key={4}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    {"Електронні документи"}
                </StepLabel>
            </Step>
            <Step key={5}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    {"Завершення реєстрації"}
                </StepLabel>
            </Step>
        </Stepper>
    );
}
