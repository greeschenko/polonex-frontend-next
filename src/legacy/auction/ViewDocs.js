import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import ViewDocsOne from "./ViewDocsOne.js";

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
        padding: "1em 0",
    },
}));

export default function ViewDocs(props) {
    const classes = useStyles();

    const findRelatedDocs = (index, url) => {
        var res = {};
        Object.keys(props.documents).map((j) => {
            var parts = url.split('/');
            var hex = parts[parts.length - 1];
            if (props.documents[j].relatedDocument == index || props.documents[j].relatedDocument == hex) {
                res[j] = index;
            }
        });

        return res;
    };

    return (
        <div className={classes.root}>
            {props.documents &&
                Object.keys(props.documents).map((index) => {
                    return (
                        <div key={index}>
                            {props.documents[index].documentType != "digitalSignature" ? (
                                <div>
                                    <ViewDocsOne
                                        aid={props.aid}
                                        bid={props.bid}
                                        typeList={props.typeList}
                                        config={props.config}
                                        data={props.documents[index]}
                                    />
                                    {Object.keys(findRelatedDocs(props.documents[index].id, props.documents[index].url)).map((j) => {
                                        return (
                                            <div key={j}>
                                                <ViewDocsOne
                                                    aid={props.aid}
                                                    bid={props.bid}
                                                    typeList={props.typeList}
                                                    config={props.config}
                                                    data={props.documents[j]}
                                                />
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                ""
                            )}
                        </div>
                    );
                })}
        </div>
    );
}
