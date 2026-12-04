import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Box from "@material-ui/core/Box";
import Link from "@material-ui/core/Link";

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
}));

export default function ActionsGuest(props) {
    const classes = useStyles();
    return (
        <div className={classes.root}>
            {props.data.status == "active_tendering" ? (
                <Box color="text.secondary">
                    Для того, щоб подати пропозицію, Вам необхідно
                    <Link
                        href="#"
                        onClick={() => {
                            window.location = "/prozorrosale/user/login";
                            return false;
                        }}
                        style={{ padding: "0.5em" }}
                    >
                        {"авторизуватися"}
                    </Link>
                    або
                    <Link
                        href="#"
                        onClick={() => {
                            window.location = "/prozorrosale/user/regselect";
                            return false;
                        }}
                        style={{ padding: "0.5em" }}
                    >
                        зареєструватися
                    </Link>
                </Box>
            ) : (
                <div></div>
            )}
        </div>
    );
}
