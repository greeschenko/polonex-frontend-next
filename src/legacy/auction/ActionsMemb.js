import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import UserBid from "./UserBid.js";
import UserAward from "./UserAward.js";
import Btn from "../components/Btn.js";
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';

import writtenNumber from 'written-number';

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
    msg: { padding: "1em", color: "tomato", textAlign: "center" },
}));

export default function ActionsGuest(props) {
    const classes = useStyles();

    const [url, setUrl] = React.useState("");
    const [anchorEl, setAnchorEl] = React.useState(null);

    const preventDefault = (event) => event.preventDefault();

    const isPriority = () => {
        if (props.data.status == "active_tendering") {
            if (
                props.data.status == "active_tendering" &&
                props.data.sellingMethod.indexOf("legitimatePropertyLease-priorityEnglish") != -1 &&
                props.data.relatedOrganizations.currentTenants[0].identifier.id == props.config.PROUSERINFO.identifier.id
            ) {
                return true;
            }
            if (
                props.data.status == "active_tendering" &&
                props.data.sellingMethod.indexOf("regulationsPropertyLease-priorityEnglish") != -1 &&
                props.data.relatedOrganizations.currentTenants[0].identifier.id == props.config.PROUSERINFO.identifier.id
            ) {
                return true;
            }
            if (
                props.data.status == "active_tendering" &&
                props.data.sellingMethod.indexOf("commercialPropertyLease-priorityEnglish") != -1 &&
                props.data.relatedOrganizations.currentTenants[0].identifier.id == props.config.PROUSERINFO.identifier.id
            ) {
                return true;
            }
            if (
                props.data.status == "active_tendering" &&
                props.data.sellingMethod.indexOf("commercialSell-priorityEnglish") != -1 &&
                props.data.relatedOrganizations.currentTenants[0].identifier.id == props.config.PROUSERINFO.identifier.id
            ) {
                return true;
            }
        }
        return false;
    }

    return (
        <div className={classes.root}>
            {/*isPriority() && <div className={classes.msg}>Ваша заява на участь отримала ознаку “Учасник з переважним правом”</div>*/}

            {props.data.status == "active_tendering" &&
                (props.data.sellingMethod.indexOf("landSell-priorityEnglish") != -1 ||
                    props.data.sellingMethod.indexOf("landArrested-priorityEnglish") != -1
                ) &&
                props.data.currentTenants && props.data.currentTenants[0] &&
                props.data.currentTenants[0].identifier.id == props.config.PROUSERINFO.identifier.id ? (
                <div className={classes.msg}>Ваша заява на участь отримала ознаку “Учасник з переважним правом”</div>
            ) : (
                ""
            )}

            {props.data.status == "active_tendering" && (props.data.sellingMethod.indexOf("landSell-priorityEnglish") != -1 || props.data.sellingMethod.indexOf("landArrested-priorityEnglish") != -1) &&
                props.data.currentTenants && props.data.currentTenants[1] &&
                props.data.currentTenants[1].identifier.id == props.config.PROUSERINFO.identifier.id ? (
                <div className={classes.msg}>Ваша заява на участь отримала ознаку “Учасник з переважним правом другої черги”</div>
            ) : (
                ""
            )}

            {props.data.status == "active_tendering" ||
                (props.data.sellingMethod.indexOf("dutch") != -1 && props.data.status == "active_auction") ||
                (props.userdata && Object.keys(props.userdata).length != 0 && props.userdata.participationUrl) ? (
                <div>
                    <UserBid
                        setOpenLoader={props.setOpenLoader}
                        data={props.data}
                        DoUpdate={props.DoUpdate}
                        id={props.id}
                        config={props.config}
                        userdata={props.userdata}
                        isPriority={isPriority()}
                    />
                    <Menu
                        id="simple-menu"
                        anchorEl={anchorEl}
                        keepMounted
                        open={Boolean(anchorEl)}
                        onClose={() => setAnchorEl(null)}
                    >
                        <MenuItem onClick={() => {
                            var tmpurl = url;
                            tmpurl = tmpurl + "&iban=UA023052990000026009046230935";
                            tmpurl = tmpurl + '&bankname=АТ "КБ «ПриватБанк»';
                            setAnchorEl(null);
                            window.open(tmpurl);
                        }}>Приватбанк</MenuItem>
                        <MenuItem onClick={() => {
                            var tmpurl = url;
                            tmpurl = tmpurl + "&iban=UA933348510000000026000159751";
                            tmpurl = tmpurl + '&bankname=АТ «ПУМБ»';
                            setAnchorEl(null);
                            window.open(tmpurl);
                        }}>ПУМБ</MenuItem>
                    </Menu>
                    <div>
                        {props.data.registrationFee && props.data.registrationFee.amount != 0 ? (
                            <Btn
                                variant="outlined"
                                color="default"
                                style={{ marginBottom: "0.5em" }}
                                fullWidth
                                onClick={(e) => {
                                    var amount = props.data.registrationFee.amount;

                                    if (
                                        props.data.sellingMethod.indexOf("landRental") != -1
                                        || props.data.sellingMethod.indexOf("landSell") != -1
                                        || props.data.sellingMethod.indexOf("landArrested") != -1
                                        || props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1
                                    ) {
                                        amount = 864.7
                                    }

                                    if (
                                        props.data.sellingMethod.indexOf("smallPrivatization") != -1
                                    ) {
                                        amount = 1729.4
                                    }

                                    const [hryvnias, kopecks] = amount.toFixed(2).split('.');
                                    const amountText = `${amount} (${writtenNumber(parseInt(hryvnias), { lang: 'uk' })} грн. ${writtenNumber(parseInt(kopecks), { lang: 'uk' })} коп.)`;
                                    var tmpurl =
                                        "/api/cdb3/gen-reg-bill-cdb3?auctionID=" +
                                        props.data.auctionId +
                                        "&regFee=" +
                                        amountText +
                                        "&user_id=" +
                                        props.config.PROUSERID +
                                        "&token=" +
                                        props.config.PROUSERTOCKEN;
                                    if (
                                        props.data.sellingMethod.indexOf("landRental") != -1
                                        || props.data.sellingMethod.indexOf("landSell") != -1
                                        || props.data.sellingMethod.indexOf("landArrested") != -1
                                    ) {
                                        tmpurl = tmpurl + "&iban=UA303052990000026000006226870";
                                    }
                                    if (
                                        props.data.sellingMethod.indexOf("railwayCargo") != -1
                                        || props.data.sellingMethod.indexOf("landRental") != -1
                                        || props.data.sellingMethod.indexOf("landSell") != -1
                                        || props.data.sellingMethod.indexOf("landArrested") != -1
                                        || props.data.sellingMethod.indexOf("commercialSell") != -1
                                        || props.data.sellingMethod.indexOf("basicSell") != -1
                                        || props.data.sellingMethod.indexOf("commercialPropertyLease") != -1
                                        || props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1
                                        || props.data.sellingMethod.indexOf("alienation") != -1
                                        || props.data.sellingMethod.indexOf("armaProperty") != -1
                                    ) {
                                        tmpurl = tmpurl + "&pdv=1";
                                    }

                                    setUrl(tmpurl);

                                    if (
                                        props.data.sellingMethod.indexOf("landRental") != -1
                                        || props.data.sellingMethod.indexOf("landSell") != -1
                                        || props.data.sellingMethod.indexOf("landArrested") != -1
                                    ) {
                                        window.open(tmpurl);
                                    } else {
                                        setAnchorEl(e.currentTarget);
                                    }
                                }}
                            >
                                Оплатити реєстраційний внесок
                            </Btn>
                        ) : (
                            ""
                        )}
                        {props.data.guarantee && props.data.guarantee.amount != 0 ? (
                            <Btn
                                variant="outlined"
                                color="default"
                                style={{ marginBottom: "0.5em" }}
                                fullWidth
                                onClick={(e) => {
                                    const amount = props.data.guarantee.amount;
                                    const [hryvnias, kopecks] = amount.toFixed(2).split('.');
                                    const amountText = `${amount} (${writtenNumber(parseInt(hryvnias), { lang: 'uk' })} грн. ${writtenNumber(parseInt(kopecks), { lang: 'uk' })} коп.)`;
                                    var tmpurl =
                                        "/api/cdb3/gen-bill-cdb3?auctionID=" +
                                        props.data.auctionId +
                                        "&sum=" +
                                        amountText +
                                        "&user_id=" +
                                        props.config.PROUSERID +
                                        "&token=" +
                                        props.config.PROUSERTOCKEN;

                                    setUrl(tmpurl);

                                    if (
                                        props.data.sellingMethod.indexOf("landRental") != -1
                                        || props.data.sellingMethod.indexOf("landSell") != -1
                                        || props.data.sellingMethod.indexOf("landArrested") != -1
                                    ) {
                                        window.open(tmpurl);
                                    } else {
                                        setAnchorEl(e.currentTarget);
                                    }
                                }}
                            >
                                Оплатити гарантійний внесок
                            </Btn>
                        ) : (
                            ""
                        )}
                        {props.data.currentTenantGuaranteeFee && props.data.currentTenantGuaranteeFee.amount != 0 ? (
                            <Btn
                                variant="outlined"
                                color="default"
                                style={{ marginBottom: "0.5em" }}
                                fullWidth
                                onClick={(e) => {
                                    const amount = props.data.currentTenantGuaranteeFee.amount;
                                    const [hryvnias, kopecks] = amount.toFixed(2).split('.');
                                    const amountText = `${amount} (${writtenNumber(parseInt(hryvnias), { lang: 'uk' })} грн. ${writtenNumber(parseInt(kopecks), { lang: 'uk' })} коп.)`;
                                    var tmpurl =
                                        "/api/cdb3/gen-bill-cdb3?auctionID=" +
                                        props.data.auctionId +
                                        "&sum=" +
                                        amountText +
                                        "&user_id=" +
                                        props.config.PROUSERID +
                                        "&token=" +
                                        props.config.PROUSERTOCKEN;
                                    setUrl(tmpurl);

                                    if (
                                        props.data.sellingMethod.indexOf("landRental") != -1
                                        || props.data.sellingMethod.indexOf("landSell") != -1
                                        || props.data.sellingMethod.indexOf("landArrested") != -1
                                    ) {
                                        window.open(tmpurl);
                                    } else {
                                        setAnchorEl(e.currentTarget);
                                    }
                                }}
                            >
                                Оплатити гарантійний внеcок чинного орендаря
                            </Btn>
                        ) : (
                            ""
                        )}
                    </div>
                    {props.data.sellingMethod.indexOf("smallPrivatization") != -1 ? (
                        <Btn
                            variant="outlined"
                            color="default"
                            style={{ marginBottom: "0.5em" }}
                            fullWidth
                            onClick={() => {
                                var url = "/api/cdb3/docgen/membdocs";
                                var filename = "";
                                fetch(url, {
                                    method: "POST",
                                    body: JSON.stringify({
                                        userType: props.config.PROUSERINFO.identifier.scheme == "UA-EDR" ? "UR" : "FIZ",
                                        procedureCode: "SP",
                                        userName: props.config.PROUSERINFO.identifier.legalName.uk_UA,
                                        ipn: props.config.PROUSERINFO.identifier.id,
                                        procedureName: props.data.title.uk_UA,
                                        procedureId: props.data.auctionId,
                                        passportInfo: props.config.PROUSERINFO.identifier.scheme != "UA-EDR"
                                            ? props.config.PROUSEROTHERINFO.passport_number
                                            + " " + props.config.PROUSEROTHERINFO.passport_date
                                            + " " + props.config.PROUSEROTHERINFO.passport_place
                                            : "",
                                    }),
                                    headers: {
                                        "Content-Type": "application/json",
                                        Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                                    },
                                    credentials: "same-origin",
                                })
                                    .then((result) => {
                                        if (!result.ok) {
                                            throw Error(result.statusText);
                                        }

                                        const header = result.headers.get('Content-Disposition');
                                        const parts = header.split(';');
                                        filename = parts[1].split('=')[1].replaceAll("\"", "");

                                        return result.blob();
                                    })
                                    .then((blob) => {
                                        if (blob != null) {
                                            var url = window.URL.createObjectURL(blob);
                                            var a = document.createElement('a');
                                            a.href = url;
                                            a.download = filename;
                                            document.body.appendChild(a);
                                            a.click();
                                            a.remove();
                                        }
                                    })
                                    .catch((err) => {
                                        console.log(err);
                                    });
                            }}
                        >
                            Генерувати документи для участі
                        </Btn>
                    ) : (
                        ""
                    )}
                </div>
            ) : (
                <div></div>
            )}
            {props.data.status == "active_qualification" ||
                props.data.status == "active_awarded" ||
                props.data.status == "pending_payment" ? (
                <UserAward
                    setOpenLoader={props.setOpenLoader}
                    data={props.data}
                    DoUpdate={props.DoUpdate}
                    id={props.id}
                    config={props.config}
                    userdata={props.userdata}
                />
            ) : (
                <div></div>
            )}
        </div>
    );
}
