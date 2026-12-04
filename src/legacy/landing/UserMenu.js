import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import IconButton from "@material-ui/core/IconButton";
import Btn from "../components/Btn.js";

import Badge from "@material-ui/core/Badge";
import EmailIcon from "@material-ui/icons/Email";
import KeyboardArrowDownIcon from "@material-ui/icons/KeyboardArrowDown";
import Avatar from "@material-ui/core/Avatar";
import FlagOutlinedIcon from "@material-ui/icons/FlagOutlined";

import MyMenu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import Typography from "@material-ui/core/Typography";

import PersonIcon from "@material-ui/icons/Person";
import AccountBalanceWalletIcon from "@material-ui/icons/AccountBalanceWallet";
import BookmarkIcon from "@material-ui/icons/Bookmark";
import StarIcon from "@material-ui/icons/Star";
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import Box from "@material-ui/core/Box";

import UserMsgsMenu from "../components/UserMsgsMenu.js";
import UserAuctionsMenu from "./UserAuctionsMenu.js";
import PersonAddIcon from "@material-ui/icons/PersonAdd";
import FormatListBulletedIcon from "@material-ui/icons/FormatListBulleted";
import DescriptionIcon from "@material-ui/icons/Description";
import PlaylistAddCheckIcon from "@material-ui/icons/PlaylistAddCheck";
import DashboardIcon from "@material-ui/icons/Dashboard";
import BusinessCenterIcon from "@material-ui/icons/BusinessCenter";
import AllInboxIcon from '@material-ui/icons/AllInbox';
import GrainIcon from '@material-ui/icons/Grain';

const useStyles = makeStyles((theme) => ({
    root: {},
    avatarwrap: {
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
        justifyContent: "space-between",
    },
    smallava: {
        width: theme.spacing(3),
        height: theme.spacing(3),
    },
}));

export default function UserMenu(props) {
    const classes = useStyles();

    const [menuAnchorEl, setMenuAnchorEl] = React.useState(null);
    const [msgAnchorEl, setMsgAnchorEl] = React.useState(null);
    const [auctionsAnchorEl, setAuctionsAnchorEl] = React.useState(null);

    const handleClickMenu = (event) => {
        setMenuAnchorEl(event.currentTarget);
    };

    const handleCloseMenu = () => {
        setMenuAnchorEl(null);
    };

    const handleClickMsgs = (event) => {
        setMsgAnchorEl(event.currentTarget);
    };

    const handleCloseMsg = () => {
        setMsgAnchorEl(null);
    };

    const handleClickAuctions = (event) => {
        setAuctionsAnchorEl(event.currentTarget);
    };

    const handleCloseAuctions = () => {
        setAuctionsAnchorEl(null);
    };

    return (
        <div>
            <div className={classes.avatarwrap}>
                {/*<IconButton aria-label="auctions" onClick={handleClickAuctions}>
                    <Badge badgeContent={7} color="secondary">
                        <FlagOutlinedIcon color="disabled" />
                    </Badge>
                </IconButton>
                <UserAuctionsMenu anchorEl={auctionsAnchorEl} handleClose={handleCloseAuctions} />*/}
                {/*<IconButton aria-label="msgs" onClick={handleClickMsgs}>
                    <Badge badgeContent={4} color="secondary">
                        <EmailIcon color="disabled" />
                    </Badge>
                </IconButton>
                <UserMsgsMenu anchorEl={msgAnchorEl} handleClose={handleCloseMsg} />*/}
                {props.config.PROUSERROLE == "admin" || props.config.PROUSERROLE == "memb" || props.config.PROUSERROLE == "org" ? (
                    <UserMsgsMenu config={props.config} setPage={props.setPage} />
                ) : (
                    ""
                )}
                {props.config.PROUSERROLE != "guest" && <Btn
                    size="large"
                    startIcon={
                        <Avatar size="large" className={classes.smallava}>
                            {props.config.PROUSEREMAIL.substr(0, 1).toUpperCase()}
                        </Avatar>
                    }
                    onClick={handleClickMenu}
                >
                    {props.config.PROUSEREMAIL}
                    <KeyboardArrowDownIcon />
                </Btn>}
                <MyMenu id="user-menu" anchorEl={menuAnchorEl} keepMounted open={Boolean(menuAnchorEl)} onClose={handleCloseMenu}>
                    {props.config.PROUSERROLE == "admin" || props.config.PROUSERROLE == "memb" || props.config.PROUSERROLE == "org" ? (
                        <MenuItem
                            onClick={() => {
                                window.open("/prozorrosale/user/profile");
                            }}
                        >
                            <ListItemIcon>
                                <PersonIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Особистий профіль</Typography>
                        </MenuItem>
                    ) : (
                        <MenuItem
                            onClick={() => {
                                window.open("/prozorrosale/user/setinfo");
                            }}
                        >
                            <ListItemIcon>
                                <PersonIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Продовжити реєстрацію</Typography>
                        </MenuItem>
                    )}
                    {/*<MenuItem
                        onClick={() => {
                            props.setPage("wallet");
                        }}
                    >
                        <ListItemIcon>
                            gAccountBalanceWalletIcon color="primary" fontSize="small" />
                        </ListItemIcon>
                        <Typography variant="inherit">
                            <Box>Особистий рахунок</Box>
                            <Box color="text.secondary">76 123 435.45 грн.</Box>
                        </Typography>
                    </MenuItem>*/}
                    {props.config.PROUSERROLE == "memb" ? (
                        <MenuItem
                            onClick={() => {
                                window.location = "/site/cdb3/userpage/" + props.config.PROUSERID;
                            }}
                        >
                            <ListItemIcon>
                                <BookmarkIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Сторінка учасника</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERROLE == "org" ? (
                        <MenuItem
                            onClick={() => {
                                window.location = "/site/cdb3/publishrequest";
                            }}
                        >
                            <ListItemIcon>
                                <AllInboxIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Запити на публікацію</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERROLE == "org" ? (
                        <MenuItem
                            onClick={() => {
                                window.location = "/site/cdb3/userpage/" + props.config.PROUSERID;
                            }}
                        >
                            <ListItemIcon>
                                <BookmarkIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Сторінка організатора</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERROLE == "admin" ? (
                        <MenuItem
                            onClick={() => {
                                window.location = "/prozorrosale/user/create";
                            }}
                        >
                            <ListItemIcon>
                                <PersonAddIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Реєстрація користувача</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERROLE == "admin" ? (
                        <MenuItem
                            onClick={() => {
                                window.location = "/prozorrosale/user/index";
                            }}
                        >
                            <ListItemIcon>
                                <FormatListBulletedIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Список користувачів</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERROLE == "admin" ? (
                        <MenuItem
                            onClick={() => {
                                window.location = "/pages/elements/index";
                            }}
                        >
                            <ListItemIcon>
                                <DescriptionIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Елементи контенту</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERROLE == "admin" ? (
                        <MenuItem
                            onClick={() => {
                                window.location = "/loger/admin";
                            }}
                        >
                            <ListItemIcon>
                                <PlaylistAddCheckIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Журнал дій</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERROLE == "admin" ? (
                        <MenuItem
                            onClick={() => {
                                props.setPage("bids");
                            }}
                        >
                            <ListItemIcon>
                                <FlagOutlinedIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Пропозиції учасників</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERROLE == "admin" ? (
                        <MenuItem
                            onClick={() => {
                                props.setPage("uzautousers");
                            }}
                        >
                            <ListItemIcon>
                                <FlagOutlinedIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Список УЗ</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {/*props.config.PROUSERROLE == "admin" ? (
                        <MenuItem
                            onClick={() => {
                                props.setPage("recomendations");
                            }}
                        >
                            <ListItemIcon>
                                <BusinessCenterIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Рекомендовано учасникам</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )*/}
                    {props.config.PROUSERROLE == "memb" ? (
                        <MenuItem
                            onClick={() => {
                                props.setPage("usersrecomendations");
                            }}
                        >
                            <ListItemIcon>
                                <BusinessCenterIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Рекомендовані аукціони</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERROLE == "admin" ? (
                        <MenuItem
                            onClick={() => {
                                window.location = "/site/cdb3/dashboard";
                            }}
                        >
                            <ListItemIcon>
                                <DashboardIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Адмін панель</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERROLE == "admin" ? (
                        <MenuItem
                            onClick={() => {
                                window.location = "/site/cdb3/aitags";
                            }}
                        >
                            <ListItemIcon>
                                <GrainIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">AI Tags</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERROLE == "admin" ? (
                        <MenuItem
                            onClick={() => {
                                window.location = "/site/cdb3/auditlogs";
                            }}
                        >
                            <ListItemIcon>
                                <FormatListBulletedIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Журнали аудиту</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {props.config.PROUSERISAGENT && props.config.PROUSERISAGENT != "" ? (
                        <MenuItem
                            onClick={() => {
                                window.location = "/site/cdb3/agentpage";
                            }}
                        >
                            <ListItemIcon>
                                <DashboardIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <Typography variant="inherit">Сторінка партнера</Typography>
                        </MenuItem>
                    ) : (
                        ""
                    )}
                    {/*<MenuItem
                        onClick={() => {
                            props.setPage("favor");
                        }}
                        disabled
                    >
                        <ListItemIcon>
                            <StarIcon color="primary" fontSize="small" />
                        </ListItemIcon>
                        <Typography variant="inherit">Обрані аукціони</Typography>
                    </MenuItem>*/}
                    <MenuItem
                        onClick={() => {
                            window.location = "/prozorrosale/user/logout";
                        }}
                    >
                        <ListItemIcon>
                            <ExitToAppIcon color="secondary" fontSize="small" />
                        </ListItemIcon>
                        <Typography variant="inherit">Вийти</Typography>
                    </MenuItem>
                </MyMenu>
            </div>
        </div>
    );
}
