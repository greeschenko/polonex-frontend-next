import React from "react";
import clsx from "clsx";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import Stepper from "@material-ui/core/Stepper";
import Step from "@material-ui/core/Step";
import StepLabel from "@material-ui/core/StepLabel";

import RefreshIcon from "@material-ui/icons/Refresh";

import Check from "@material-ui/icons/Check";
import PersonOutlineIcon from "@material-ui/icons/PersonOutline";
import ListAltIcon from "@material-ui/icons/ListAlt";

import SvgIcon from "@material-ui/core/SvgIcon";
import AuctionIcon from "../icons/Auction.svg";
import EditIcon from "@material-ui/icons/Edit";
import ContactSupportIcon from "@material-ui/icons/ContactSupport";
import AnnouncementIcon from "@material-ui/icons/Announcement";
import TimerIcon from "@material-ui/icons/Timer";

import SyncAltIcon from "@material-ui/icons/SyncAlt";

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
        backgroundColor: "#666fef",
    },
    completed: {
        backgroundColor: "#dfe3f5",
        color: "#666fef",
    },
});

function DateFormater(props) {
    var res = "";
    if (props.period) {
        if (props.period.startDate && props.period.startDate != "") {
            var start = new Date(props.period.startDate);
            res += "з " + start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
        }
        if (props.period.endDate && props.period.endDate != "") {
            var stop = new Date(props.period.endDate);
            res += " по " + stop.toLocaleDateString("uk-UA") + " " + stop.toLocaleTimeString("uk-UA");
        }
    }
    return <div>{res}</div>;
}

function ColorlibStepIcon(props) {
    const classes = useColorlibStepIconStyles();
    const { active, completed } = props;

    const icons = {
        1: <RefreshIcon />,
        2: <EditIcon />,
        3: <SyncAltIcon />,
        4: <SyncAltIcon />,
        5: <ContactSupportIcon />,
        6: <AnnouncementIcon />,
        7: <SvgIcon component={AuctionIcon} viewBox="0 0 100 100"></SvgIcon>,
        8: <PersonOutlineIcon />,
        9: <TimerIcon />,
        10: <TimerIcon />,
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
    //const classes = useStyles();
    const [active, setActive] = React.useState(-1);
    const [datachange, setDataChange] = React.useState(0);
    var nowtime = new Date();

    React.useEffect(() => {
        if (props.data.status == "unsuccessful" || props.data.status == "complete" || props.data.status == "cancelled") {
            setActive(8);
        } else if (
            props.data.status == "active_auction" ||
            (props.data.auctionPeriod &&
                props.data.auctionPeriod.startDate < nowtime.toISOString() &&
                (!props.data.qualificationPeriod ||
                    (props.data.qualificationPeriod && props.data.qualificationPeriod.startDate > nowtime.toISOString())))
        ) {
            setActive(1);
        } else if (props.data.status == "active_tendering") {
            setActive(1);
        } else if (props.data.status == "active_qualification" || props.data.status == "active_awarded") {
            setActive(8);
        } else {
            setActive(8);
        }
    }, [datachange]);

    return (
        <Stepper activeStep={active} orientation="vertical" style={{ marginTop: "1em" }}>
            {props.data.clarificationPeriod ? (
                <Step key={3}>
                    <StepLabel StepIconComponent={ColorlibStepIcon}>
                        <div>{"Період уточнень"}</div>
                        <DateFormater period={props.data.clarificationPeriod} />
                    </StepLabel>
                </Step>
            ) : (
                <div key={3}></div>
            )}
            {props.data.rectificationPeriod ? (
                <Step key={2}>
                    <StepLabel StepIconComponent={ColorlibStepIcon}>
                        <div>{"Період редагування"}</div>
                        <DateFormater period={props.data.rectificationPeriod} />
                    </StepLabel>
                </Step>
            ) : (
                <div key={2}></div>
            )}
            {props.data.transferPriorityPeriod ? (
                <Step key={4}>
                    <StepLabel StepIconComponent={ColorlibStepIcon}>
                        <div>{"Період передачі переважного права"}</div>
                        <DateFormater period={props.data.transferPriorityPeriod} />
                    </StepLabel>
                </Step>
            ) : (
                <div key={4}></div>
            )}
            {props.data.tenderPeriod ? (
                <Step key={1}>
                    <StepLabel StepIconComponent={ColorlibStepIcon}>
                        <div>{"Період подання пропозицій"}</div>
                        <DateFormater period={props.data.tenderPeriod} />
                    </StepLabel>
                </Step>
            ) : (
                <div key={1}></div>
            )}
            {props.data.questionPeriod && props.data.sellingMethod.indexOf("largePrivatization") == -1 ? (
                <Step key={5}>
                    <StepLabel StepIconComponent={ColorlibStepIcon}>
                        <div>{"Період запитань"}</div>
                        <DateFormater period={props.data.questionPeriod} />
                    </StepLabel>
                </Step>
            ) : (
                <div key={5}></div>
            )}
            {props.data.enquiryPeriod && props.data.sellingMethod.indexOf("largePrivatization") == -1 ? (
                <Step key={6}>
                    <StepLabel StepIconComponent={ColorlibStepIcon}>
                        <div>{"Період відповідей"}</div>
                        <DateFormater period={props.data.enquiryPeriod} />
                    </StepLabel>
                </Step>
            ) : (
                <div key={6}></div>
            )}
            {props.data.auctionPeriod ? (
                <Step key={7}>
                    <StepLabel StepIconComponent={ColorlibStepIcon}>
                        <div>{"Період аукціону"}</div>
                        <DateFormater period={props.data.auctionPeriod} />
                    </StepLabel>
                </Step>
            ) : (
                <div key={7}></div>
            )}
            {props.data.qualificationPeriod ? (
                <Step key={8}>
                    <StepLabel StepIconComponent={ColorlibStepIcon}>
                        <div>{"Період кваліфікації"}</div>
                        <DateFormater period={props.data.qualificationPeriod} />
                    </StepLabel>
                </Step>
            ) : (
                <div key={8}></div>
            )}
            {props.data.waitingPeriod ? (
                <Step key={9}>
                    <StepLabel StepIconComponent={ColorlibStepIcon}>
                        <div>{"Період очікування"}</div>
                        <DateFormater period={props.data.waitingPeriod} />
                    </StepLabel>
                </Step>
            ) : (
                <div key={9}></div>
            )}
            {props.data.admissionPeriod ? (
                <Step key={10}>
                    <StepLabel StepIconComponent={ColorlibStepIcon}>
                        <div>{"Період публікації рішення про викуп"}</div>
                        <DateFormater period={props.data.admissionPeriod} />
                    </StepLabel>
                </Step>
            ) : (
                <div key={10}></div>
            )}

            {/*<Step key={4}>
                <StepLabel StepIconComponent={ColorlibStepIcon}>
                    <div>{"Підписання договору"}</div>
                    <div>{"з 18.10.2019 09:58 по 08.11.2019 16:30"}</div>
                </StepLabel>
            </Step>*/}
        </Stepper>
    );
}
