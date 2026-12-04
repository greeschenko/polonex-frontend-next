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
        1: <LooksOneIcon />,
        2: <LooksTwoIcon />,
        3: <Looks3Icon />,
        4: <Looks4Icon />,
        5: <FlagIcon />,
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

    const stepsList = {
        main: 0,
        items: 1,
        rules: 2,
        decisions: 3,
        propertyOwner: 4,
        sellingEntity: 5,
        governer: 6,
        currentTenant: 7,
        docs: 8,
    };
    const stepsListDescr = {
        main: "Основні параметри",
        items: "Обʼєкти продажу",
        rules: "Правила",
        decisions: "Рішення",
        propertyOwner: "Балансоутримувач",
        sellingEntity: "Орендодавець",
        governer: "Уповноважений",
        currentTenant: "Чинний орендар",
        docs: "Документи",
    };

    React.useEffect(() => {
        setActive(stepsList[props.formstep]);
    }, [props.formstep]);

    return (
        <Stepper activeStep={active} orientation="vertical" style={{ backgroundColor: "#fafafa" }}>
            {Object.keys(stepsListDescr).map((index) => {
                return (
                    <Step key={index}>
                        <StepLabel>{stepsListDescr[index]}</StepLabel>
                    </Step>
                );
            })}
        </Stepper>
    );
}
