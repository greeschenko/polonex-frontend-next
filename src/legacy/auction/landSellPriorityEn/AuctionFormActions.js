import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Box from "@material-ui/core/Box";
import Link from "@material-ui/core/Link";
import Button from "@material-ui/core/Button";
import PrintIcon from "@material-ui/icons/Print";
import HelpIcon from "@material-ui/icons/Help";

import Stepper from "./Stepper.js";

import SvgIcon from "@material-ui/core/SvgIcon";
import TelegramIcon from "../../icons/Telegram.svg";
import ViberIcon from "../../icons/Viber.svg";
import CircularProgress from "@material-ui/core/CircularProgress";
import Btn from "../../components/Btn.js";

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
    textwrap: {
        display: "flex",
        marginBottom: "1em",
    },
    btn: {
        marginBottom: "1em",
    },
    phones: {
        paddingLeft: "2.25em",
    },
    phonesiconswrap: {
        display: "flex",
        margin: "1em 0",
    },
    svgicon: {
        marginTop: "-0.12em",
        marginLeft: "0.25em",
    },
}));

export default function AuctionFormActions(props) {
    const classes = useStyles();
    const preventDefault = (event) => event.preventDefault();

    return (
        <div className={classes.root}>
            {/*<Box component="p" color="text.secondary">
                Щоб подати пропозицію, необхідно
                <Link
                    href="#"
                    onClick={preventDefault}
                    style={{ padding: "0.5em" }}
                >
                    авторізуватися
                </Link>
                чи
                <Link
                    href="#"
                    onClick={preventDefault}
                    style={{ padding: "0.5em" }}
                >
                    зареєструватися
                </Link>
            </Box>*/}
            <Stepper formstep={props.formstep} setFormStep={props.setFormStep} />
            {!props.noDraftSave ? (
                <div>
                    <Btn
                        variant="outlined"
                        color="primary"
                        fullWidth
                        className={classes.btn}
                        onClick={props.handleSaveDraft}
                        disabled={props.formstep != "docs"}
                    >
                        {props.draftid != 0 ? "Зберегти чернетку" : "Зберегти як чернетку"}
                    </Btn>
                    <Btn
                        onClick={props.handleSave}
                        disabled={props.formstep != "docs"}
                        variant="contained"
                        color="primary"
                        fullWidth
                        className={classes.btn}
                    >
                        Затвердити та опублікувати в ЦБД
                    </Btn>
                </div>
            ) : (
                <Btn
                    onClick={props.handleSave}
                    //disabled={props.formstep != "docs"}
                    variant="contained"
                    color="primary"
                    fullWidth
                    className={classes.btn}
                >
                    Затвердити та опублікувати в ЦБД
                </Btn>
            )}

            <div className={classes.textwrap} style={{ paddingTop: "2em" }}>
                <HelpIcon style={{ marginTop: "-0.12em" }} color="disabled" />
                <Box style={{ paddingLeft: "0.5em" }} color="text.primary">
                    Потрібна допомога? Звертайся:
                </Box>
            </div>
            <div className={classes.phones}>
                <Box color="text.secondary">(044) 223 40 27</Box>
                <Box className={classes.phonesiconswrap} color="text.secondary">
                    <Box>{"(067) 333 40 27"}</Box>
                    <SvgIcon component={TelegramIcon} viewBox="0 0 100 100" className={classes.svgicon}></SvgIcon>
                    <SvgIcon component={ViberIcon} viewBox="0 0 100 100" className={classes.svgicon}></SvgIcon>
                </Box>
            </div>
        </div>
    );
}
