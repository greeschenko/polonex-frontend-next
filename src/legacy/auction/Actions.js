import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Box from "@material-ui/core/Box";
import Link from "@material-ui/core/Link";
import Button from "@material-ui/core/Button";
import PrintIcon from "@material-ui/icons/Print";
import HelpIcon from "@material-ui/icons/Help";

import Stepper from "../components/StepperForAuction.js";

import SvgIcon from "@material-ui/core/SvgIcon";
import TelegramIcon from "../icons/Telegram.svg";
import ViberIcon from "../icons/Viber.svg";
import CircularProgress from "@material-ui/core/CircularProgress";

import ActionsAdmin from "./ActionsAdmin.js";
import ActionsGuest from "./ActionsGuest.js";
import ActionsMemb from "./ActionsMemb.js";
import ActionsOrg from "./ActionsOrg.js";

import ShareButtons from "./ShareButtons.js";

const useStyles = makeStyles(() => ({
    //root: {
    //position: "fixed",
    //right: "2em",
    //},
    textwrap: {
        display: "flex",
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
    helpwrap: {
        padding: "1em",
    },
}));

export default function Actions(props) {
    const classes = useStyles();
    const preventDefault = (event) => event.preventDefault();
    return (
        <div className={classes.root}>
            {props.userdataloaded ? (
                (props.config.PROUSERROLE == "guest" && <ActionsGuest data={props.data} />) ||
                (props.config.PROUSERROLE == "memb" && (
                    <ActionsMemb
                        id={props.id}
                        DoUpdate={props.DoUpdate}
                        userdata={props.userdata}
                        data={props.data}
                        config={props.config}
                        setOpenLoader={props.setOpenLoader}
                    />
                )) ||
                (props.config.PROUSERROLE == "org" && (
                    <ActionsOrg
                        id={props.id}
                        DoUpdate={props.DoUpdate}
                        data={props.data}
                        userdata={props.userdata}
                        config={props.config}
                        setPage={props.setPage}
                        setDataForEdit={props.setDataForEdit}
                        setOpenLoader={props.setOpenLoader}
                    />
                )) ||
                (props.config.PROUSERROLE == "admin" && (
                    <ActionsAdmin
                        setPage={props.setPage}
                        id={props.id}
                        DoUpdate={props.DoUpdate}
                        setOpenLoader={props.setOpenLoader}
                        config={props.config}
                        data={props.data}
                    />
                ))
            ) : (
                <CircularProgress color="inherit" size={20} />
            )}
            {props.data.auctionUrl && props.data.status != "active_tendering" ? (
                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={() => {
                        window.open(props.data.auctionUrl);
                        return false;
                    }}
                >
                    Переглянути хід торгів
                </Button>
            ) : (
                <div></div>
            )}
            <ShareButtons />
            {props.data.sellingMethod.indexOf("withoutAuction") == -1 && props.userdataloaded &&
                (props.data.status == "active_qualification" ||
                    props.data.status == "active_awarded" ||
                    props.data.status == "complete" ||
                    props.data.status == "pending_payment" ||
                    props.data.status == "unsuccessful") ? (
                !props.config.PROISTEST && props.userdata != null && Object.keys(props.userdata).length != 0 ? (
                    <Box className={classes.textwrap} component="p" color="text.secondary">
                        <PrintIcon color="disabled" />
                        <Box style={{ paddingLeft: "0.5em" }}>
                            Друкувати протокол електронних торгів
                            <Link
                                style={{ padding: "0.5em" }}
                                rel="noreferrer"
                                onClick={() => {
                                    props.setOpenLoader(true);
                                    fetch("/api/cdb3/getprotocolprivate/" + props.id + "/PDF", {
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
                                                        //console.log(res.data);
                                                        //var newWin = open("url");
                                                        //newWin.document.write(res.data);
                                                        //base64EncodedPDF = System.Convert.ToBase64String(res.data);
                                                        //
                                                        //var decodedString = atob(res.data);
                                                        //console.log(decodedString); // Outputs: "Hello World!"
                                                        //window.open("data:application/pdf;base64, " + res.data);
                                                        //const winUrl = URL.createObjectURL(
                                                        //new Blob([decodedString], { type: "application/pdf" })
                                                        //);

                                                        //const win = window.open(winUrl);

                                                        var htmlstr =
                                                            `<a href="data:application/pdf;base64, ` +
                                                            res.data +
                                                            `" download="file.pdf">Завантажити протокол</a>`;

                                                        var newWin = window.open("url");
                                                        newWin.document.write(htmlstr);
                                                    }

                                                    props.setOpenLoader(false);
                                                });
                                            } else {
                                                alert("ERROR: " + response.status + " - " + response.statusText);
                                            }
                                        },
                                        function(error) {
                                            alert(error.message);
                                        }
                                    );
                                }}
                            >
                                PDF
                            </Link>
                            /
                            <Link
                                style={{ padding: "0.5em" }}
                                rel="noreferrer"
                                onClick={() => {
                                    props.setOpenLoader(true);
                                    fetch("/api/cdb3/getprotocolprivate/" + props.id + "/HTML", {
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
                                                        //console.log(res.data);
                                                        var newWin = window.open("url");
                                                        newWin.document.write(res.data);
                                                    }
                                                });
                                            } else {
                                                alert("ERROR: " + response.status + " - " + response.statusText);
                                            }

                                            props.setOpenLoader(false);
                                        },
                                        function(error) {
                                            alert(error.message);
                                        }
                                    );
                                }}
                            >
                                HTML
                            </Link>
                        </Box>
                    </Box>
                ) : (
                    <Box className={classes.textwrap} component="p" color="text.secondary">
                        <PrintIcon color="disabled" />
                        <Box style={{ paddingLeft: "0.5em" }}>
                            Друкувати протокол електронних торгів
                            <Link
                                href={props.config.PRODOCURL + "/api/protocol/" + props.data.auctionId + "/download"}
                                style={{ padding: "0.5em" }}
                                target="_blank"
                                rel="noreferrer"
                            >
                                PDF
                            </Link>
                            /
                            <Link
                                href={props.config.PRODOCURL + "/api/protocol/" + props.data.auctionId + "/print"}
                                style={{ padding: "0.5em" }}
                                target="_blank"
                                rel="noreferrer"
                            >
                                HTML
                            </Link>
                            /
                            <Link
                                href={props.config.PROAUCTURL + "/api/auctions/" + props.data.auctionId + "/protocol"}
                                style={{ padding: "0.5em" }}
                                target="_blank"
                                rel="noreferrer"
                            >
                                JSON
                            </Link>
                            /
                            <Link
                                href={props.config.PROAUCTURL + "/api/auctions/" + props.data.auctionId + "/protocol/yaml"}
                                style={{ padding: "0.5em" }}
                                target="_blank"
                                rel="noreferrer"
                            >
                                YAML
                            </Link>
                        </Box>
                    </Box>
                )
            ) : (
                <div></div>
            )}
            <Stepper data={props.data} />
            <div className={classes.helpwrap}>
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
        </div>
    );
}
