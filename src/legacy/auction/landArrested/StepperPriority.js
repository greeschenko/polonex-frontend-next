import React from "react";
import clsx from "clsx";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import Stepper from "@material-ui/core/Stepper";
import Step from "@material-ui/core/Step";
import StepLabel from "@material-ui/core/StepLabel";

import FlagIcon from "@material-ui/icons/Flag";
import Check from "@material-ui/icons/Check";

import LooksOneIcon from "@material-ui/icons/LooksOne";
import LooksTwoIcon from "@material-ui/icons/LooksTwo";
import Looks3Icon from "@material-ui/icons/Looks3";
import Looks4Icon from "@material-ui/icons/Looks4";

import CheckBoxOutlineBlankIcon from "@material-ui/icons/CheckBoxOutlineBlank";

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
        1: <CheckBoxOutlineBlankIcon />,
        2: <CheckBoxOutlineBlankIcon />,
        3: <CheckBoxOutlineBlankIcon />,
        4: <CheckBoxOutlineBlankIcon />,
        5: <CheckBoxOutlineBlankIcon />,
        6: <CheckBoxOutlineBlankIcon />,
        7: <CheckBoxOutlineBlankIcon />,
    };

    return (
        <div
            className={clsx(classes.root, {
                [classes.active]: active,
                [classes.completed]: completed,
            })}
        >
            {completed ? <Check className={classes.completed} /> : icons[String(props.icon)]}
        </div>
    );
}

ColorlibStepIcon.propTypes = {
    active: PropTypes.bool,
    completed: PropTypes.bool,
    icon: PropTypes.node,
};

export default function MyStepper(props) {
    const [active, setActive] = React.useState(1);
    const classes = useStyles();

    React.useEffect(() => {
        if (props.formstep == "main") {
            setActive(0);
        } else if (props.formstep == "item") {
            setActive(1);
        } else if (props.formstep == "accounts") {
            setActive(2);
        } else if (props.formstep == "currentTenant") {
            setActive(3);
        } else if (props.formstep == "arrests") {
            setActive(4);
        } else if (props.formstep == "owner") {
            setActive(5);
        } else if (props.formstep == "docs") {
            setActive(6);
        }
    }, [props.formstep]);

    return (
        <Stepper activeStep={active} orientation="vertical" style={{ backgroundColor: "#fafafa" }}>
            <Step key={1}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>{"Параметри аукціону"}</StepLabel>
            </Step>
            <Step key={2}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>{"Активи, що підлягають продажу"}</StepLabel>
            </Step>
            <Step key={3}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>{"Рахунки"}</StepLabel>
            </Step>
            <Step key={4}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>{"Дані про учасників з переважним правом"}</StepLabel>
            </Step>
            <Step key={5}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>{"Виконавчі провадження"}</StepLabel>
            </Step>
            <Step key={6}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>{"Організатор"}</StepLabel>
            </Step>
            <Step key={7}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>{"Документація"}</StepLabel>
            </Step>
            {/*<Step key={4}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    {"Попередній перегляд"}
                </StepLabel>
            </Step>*/}
        </Stepper>
    );
}
