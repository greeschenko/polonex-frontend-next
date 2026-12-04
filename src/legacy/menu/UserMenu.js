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

import UserMsgsMenu from "./UserMsgsMenu.js";
import UserAuctionsMenu from "./UserAuctionsMenu.js";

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
                <IconButton aria-label="auctions" onClick={handleClickAuctions}>
                    <Badge badgeContent={7} color="secondary">
                        <FlagOutlinedIcon color="disabled" />
                    </Badge>
                </IconButton>
                <UserAuctionsMenu
                    anchorEl={auctionsAnchorEl}
                    handleClose={handleCloseAuctions}
                />
                <IconButton aria-label="msgs" onClick={handleClickMsgs}>
                    <Badge badgeContent={4} color="secondary">
                        <EmailIcon color="disabled" />
                    </Badge>
                </IconButton>
                <UserMsgsMenu
                    anchorEl={msgAnchorEl}
                    handleClose={handleCloseMsg}
                />
                <Btn
                    size="small"
                    startIcon={<Avatar className={classes.smallava}>A</Avatar>}
                    onClick={handleClickMenu}
                >
                    {" username"}
                    <KeyboardArrowDownIcon />
                </Btn>
                <MyMenu
                    id="user-menu"
                    anchorEl={menuAnchorEl}
                    keepMounted
                    open={Boolean(menuAnchorEl)}
                    onClose={handleCloseMenu}
                >
                    <MenuItem
                        onClick={() => {
                            props.setPage("profile");
                        }}
                    >
                        <ListItemIcon>
                            <PersonIcon color="primary" fontSize="small" />
                        </ListItemIcon>
                        <Typography variant="inherit">
                            Особистий профіль
                        </Typography>
                    </MenuItem>
                    <MenuItem
                        onClick={() => {
                            props.setPage("wallet");
                        }}
                    >
                        <ListItemIcon>
                            <AccountBalanceWalletIcon
                                color="primary"
                                fontSize="small"
                            />
                        </ListItemIcon>
                        <Typography variant="inherit">
                            <Box>Особистий рахунок</Box>
                            <Box color="text.secondary">76 123 435.45 грн.</Box>
                        </Typography>
                    </MenuItem>
                    <MenuItem
                        onClick={() => {
                            props.setPage("myauctions");
                        }}
                    >
                        <ListItemIcon>
                            <BookmarkIcon color="primary" fontSize="small" />
                        </ListItemIcon>
                        <Typography variant="inherit">
                            Мої аукціони (4)
                        </Typography>
                    </MenuItem>
                    <MenuItem
                        onClick={() => {
                            props.setPage("favor");
                        }}
                    >
                        <ListItemIcon>
                            <StarIcon color="primary" fontSize="small" />
                        </ListItemIcon>
                        <Typography variant="inherit">
                            Обрані аукціони (2)
                        </Typography>
                    </MenuItem>
                    <MenuItem
                        onClick={() => {
                            props.setIsGuest(true);
                            props.setPage("signin");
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
