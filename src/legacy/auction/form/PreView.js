import React from "react";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0",
    },
}));

export default function PreView(props) {
    const classes = useStyles();

    //React.useEffect(() => {
    //console.log(formdata);
    //}, [formdata]);

    return <div>Preview here</div>;
}
