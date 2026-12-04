import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import BtnSquare from "../../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import MenuItem from "@material-ui/core/MenuItem";

const useStyles = makeStyles((theme) => ({
    root: {
        paddingTop: "2em",
    },
    inneritem: {
        paddingLeft: "2em",
    },
}));

const loadObjectList = [
    { key: "1", value: "Залізнична адміністрація" },
    { key: "2", value: "Залізниця" },
    { key: "3", value: "Станція" },
    { key: "4", value: "Група адміністрацій" },
    { key: "5", value: "Адміністрація, для якої заборонено транзит" },
];

const loadObjectTypeList = ["полігону навантаження", "полігону вивантаження"];

export default function ItemFormAuctionRestrictionExc(props) {
    const classes = useStyles();

    const index = props.index;
    const i = props.i;

    //React.useEffect(() => {
    //console.log(formdata);
    //}, [formdata]);

    const handleAddElement = () => {
        const sorsitem = props.initialState.items[0].auctionRestriction[0].auctionRestrictionExc[0];
        const name = "items." + index + ".auctionRestriction." + i + ".auctionRestrictionExc";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.items[index].auctionRestriction[i].auctionRestrictionExc.concat(sorsitem),
        });
    };

    return (
        <div className={classes.root}>
            {Object.keys(props.formdata.items[index].auctionRestriction[i].auctionRestrictionExc).map((j) => {
                return (
                    <div key={j} className={classes.inneritem}>
                        <Grid container spacing={4} justify="flex-start" alignItems="center">
                            <Grid item>
                                <Typography variant="body1">Виключення з полігону навантаження/вивантаження №{Number(j) + 1}</Typography>
                            </Grid>
                            <Grid item>
                                <BtnSquare
                                    size="small"
                                    type="submit"
                                    variant="outlined"
                                    color="default"
                                    style={{ marginRight: "0.5em" }}
                                    onClick={handleAddElement}
                                >
                                    <AddIcon />
                                </BtnSquare>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4}>
                            <Grid xs={6} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    select
                                    id={"items." + index + ".auctionRestriction." + i + ".auctionRestrictionExc." + j + ".exclusionObject"}
                                    name={
                                        "items." + index + ".auctionRestriction." + i + ".auctionRestrictionExc." + j + ".exclusionObject"
                                    }
                                    value={props.formdata.items[index].auctionRestriction[i].auctionRestrictionExc[j].exclusionObject}
                                    onChange={props.handleChange}
                                    label="Ознака об'єкту полігону виключення"
                                >
                                    {Object.keys(loadObjectList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={loadObjectList[index].key}>
                                                {loadObjectList[index].value}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                            </Grid>
                            <Grid xs={6} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    select
                                    id={
                                        "items." +
                                        index +
                                        ".auctionRestriction." +
                                        i +
                                        ".auctionRestrictionExc." +
                                        j +
                                        ".exclusionObjectType"
                                    }
                                    name={
                                        "items." +
                                        index +
                                        ".auctionRestriction." +
                                        i +
                                        ".auctionRestrictionExc." +
                                        j +
                                        ".exclusionObjectType"
                                    }
                                    value={props.formdata.items[index].auctionRestriction[i].auctionRestrictionExc[j].exclusionObjectType}
                                    onChange={props.handleChange}
                                    label="Ознака приналежності до"
                                >
                                    <MenuItem value="1">полігону навантаження</MenuItem>
                                    <MenuItem value="2">полігону вивантаження</MenuItem>
                                </TextField>
                            </Grid>
                        </Grid>
                        <Grid container spacing={4}>
                            <Grid xs={6} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={
                                        "items." +
                                        index +
                                        ".auctionRestriction." +
                                        i +
                                        ".auctionRestrictionExc." +
                                        j +
                                        ".exclusionObjectCode"
                                    }
                                    name={
                                        "items." +
                                        index +
                                        ".auctionRestriction." +
                                        i +
                                        ".auctionRestrictionExc." +
                                        j +
                                        ".exclusionObjectCode"
                                    }
                                    value={props.formdata.items[index].auctionRestriction[i].auctionRestrictionExc[j].exclusionObjectCode}
                                    onChange={props.handleChange}
                                    label="Код об'єкту полігону виключення"
                                />
                            </Grid>
                            <Grid xs={6} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={
                                        "items." +
                                        index +
                                        ".auctionRestriction." +
                                        i +
                                        ".auctionRestrictionExc." +
                                        j +
                                        ".exclusionObjectName"
                                    }
                                    name={
                                        "items." +
                                        index +
                                        ".auctionRestriction." +
                                        i +
                                        ".auctionRestrictionExc." +
                                        j +
                                        ".exclusionObjectName"
                                    }
                                    value={props.formdata.items[index].auctionRestriction[i].auctionRestrictionExc[j].exclusionObjectName}
                                    onChange={props.handleChange}
                                    label="Найменування об'єкту полігону виключення"
                                />
                            </Grid>
                        </Grid>
                    </div>
                );
            })}
        </div>
    );
}
