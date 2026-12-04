import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import Btn from "../components/Btn.js";

import ViewDocsOne from "./ViewDocsOne.js";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0",
    },
    doc: {
        display: "flex",
        borderBottom: "1px solid #ccc",
        "& > *": {
            margin: theme.spacing(1),
        },
    },
    item: {
        fontSize: "0.8em",
    },
}));

export default function InfoDocsHistory(props) {
    const classes = useStyles();
    const [data, setData] = React.useState({});
    const [loaded, setLoaded] = React.useState(false);

    function handleLoad() {
        var method = "GET";
        var url = props.url;

        if (loaded) {
            setData({});
            setLoaded(false);
            return false;
        }

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            //body: JSON.stringify({
            //status: "active",
            //}),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.token,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        props.setOpenLoader(false);
                        if (res.errors != null) {
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    console.log(res.errors);
                                }
                            }
                        } else {
                            var tmplist = [];
                            Object.keys(res.data).map((index) => {
                                Object.keys(res.data[index]).map((i) => {
                                    tmplist.push(res.data[index][i]);
                                });
                            });
                            setData(tmplist);
                            setLoaded(true);
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message); //=> String
            }
        );
    }

    return (
        <div className={classes.root}>
            <Btn onClick={handleLoad} className={classes.btn} variant="outlined" size="small" color="default" fullWidth>
                Історія змін
            </Btn>

            {Object.keys(data).map((index) => {
                return (
                    <div key={index} className={classes.item}>
                        {
                            props.typeList != undefined
                            ?
                            <ViewDocsOne typeList={props.typeList} data={data[index]} />
                            :
                            <ViewDocsOne data={data[index]} />
                         }
                    </div>
                );
            })}
        </div>
    );
}
