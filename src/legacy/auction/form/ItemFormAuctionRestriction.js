import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import ItemFormAuctionRestrictionExc from "./ItemFormAuctionRestrictionExc.js";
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
];

const ObjectNameList = {
    "Станції РФ «Львівська залізниця» АТ «Укрзалізниця»": "Станції РФ «Львівська залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Одеська залізниця» АТ «Укрзалізниця»": "Станції РФ«Одеська залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Придніпровська залізниця» АТ «Укрзалізниця»": "Станції РФ«Придніпровська залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Південно-Західна залізниця» АТ «Укрзалізниця»": "Станції РФ«Південно-Західна залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Південна залізниця» АТ «Укрзалізниця»": "Станції РФ«Південна залізниця» АТ «Укрзалізниця»",
    "Станції РФ «Донецька залізниця» АТ «Укрзалізниця»": "Станції РФ«Донецька залізниця» АТ «Укрзалізниця»",
    "УЗ та треті країни": "УЗ та треті країни",
    "УЗ": "УЗ",
};

export default function ItemFormAuctionRestriction(props) {
    const classes = useStyles();

    const index = props.index;

    //React.useEffect(() => {
    //console.log(formdata);
    //}, [formdata]);

    const handleAddRestriction = () => {
        const sorsitem = props.initialState.items[0].auctionRestriction[0];
        const name = "items." + index + ".auctionRestriction";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.items[index].auctionRestriction.concat(sorsitem),
        });
    };

    return (
        <div className={classes.root}>
            {Object.keys(props.formdata.items[index].auctionRestriction).map((i) => {
                return (
                    <div className={classes.inneritem} key={i}>
                        <Grid container spacing={4} justify="flex-start" alignItems="center">
                            <Grid item>
                                <Typography variant="body1">Обмеження полігону навантаження/ вивантаження №{Number(i) + 1}</Typography>
                            </Grid>
                            <Grid item>
                                <BtnSquare
                                    size="small"
                                    type="submit"
                                    variant="outlined"
                                    color="default"
                                    style={{ marginRight: "0.5em" }}
                                    onClick={handleAddRestriction}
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
                                    id={"items." + index + ".auctionRestriction." + i + ".loadObject"}
                                    name={"items." + index + ".auctionRestriction." + i + ".loadObject"}
                                    value={props.formdata.items[index].auctionRestriction[i].loadObject}
                                    onChange={props.handleChange}
                                    label="Ознака об'єкту полігону навантаження"
                                    error={!props.formdataerrs.items[index]
                                        || !props.formdataerrs.items[index].auctionRestriction
                                        || !props.formdataerrs.items[index].auctionRestriction[i]
                                        || props.formdataerrs.items[index].auctionRestriction[i].loadObject == "" ? false : true}
                                    helperText={
                                        props.formdataerrs.items[index]
                                            && props.formdataerrs.items[index].auctionRestriction
                                            && props.formdataerrs.items[index].auctionRestriction[i]
                                            ? props.formdataerrs.items[index].auctionRestriction[i].loadObject : ""}
                                >
                                    {Object.keys(loadObjectList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={loadObjectList[index].key}>
                                                {loadObjectList[index].value}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".auctionRestriction." + i + ".loadObjectCode"}
                                    name={"items." + index + ".auctionRestriction." + i + ".loadObjectCode"}
                                    value={props.formdata.items[index].auctionRestriction[i].loadObjectCode}
                                    onChange={props.handleChange}
                                    label="Код об'єкту полігону навантаження"
                                    error={!props.formdataerrs.items[index]
                                        || !props.formdataerrs.items[index].auctionRestriction
                                        || !props.formdataerrs.items[index].auctionRestriction[i]
                                        || props.formdataerrs.items[index].auctionRestriction[i].loadObjectCode == "" ? false : true}
                                    helperText={
                                        props.formdataerrs.items[index]
                                            && props.formdataerrs.items[index].auctionRestriction
                                            && props.formdataerrs.items[index].auctionRestriction[i]
                                            ? props.formdataerrs.items[index].auctionRestriction[i].loadObjectCode : ""}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".auctionRestriction." + i + ".loadObjectName"}
                                    name={"items." + index + ".auctionRestriction." + i + ".loadObjectName"}
                                    value={props.formdata.items[index].auctionRestriction[i].loadObjectName}
                                    onChange={props.handleChange}
                                    label="Найменування об'єкту полігону навантаження"
                                    error={!props.formdataerrs.items[index]
                                        || !props.formdataerrs.items[index].auctionRestriction
                                        || !props.formdataerrs.items[index].auctionRestriction[i]
                                        || props.formdataerrs.items[index].auctionRestriction[i].loadObjectName == "" ? false : true}
                                    helperText={
                                        props.formdataerrs.items[index]
                                            && props.formdataerrs.items[index].auctionRestriction
                                            && props.formdataerrs.items[index].auctionRestriction[i]
                                            ? props.formdataerrs.items[index].auctionRestriction[i].loadObjectName : ""}
                                />
                            </Grid>
                            <Grid xs={6} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    select
                                    id={"items." + index + ".auctionRestriction." + i + ".unloadObject"}
                                    name={"items." + index + ".auctionRestriction." + i + ".unloadObject"}
                                    value={props.formdata.items[index].auctionRestriction[i].unloadObject}
                                    onChange={props.handleChange}
                                    label="Ознака об'єкту полігону вивантаження"
                                    error={!props.formdataerrs.items[index]
                                        || !props.formdataerrs.items[index].auctionRestriction
                                        || !props.formdataerrs.items[index].auctionRestriction[i]
                                        || props.formdataerrs.items[index].auctionRestriction[i].unloadObject == "" ? false : true}
                                    helperText={
                                        props.formdataerrs.items[index]
                                            && props.formdataerrs.items[index].auctionRestriction
                                            && props.formdataerrs.items[index].auctionRestriction[i]
                                            ? props.formdataerrs.items[index].auctionRestriction[i].unloadObject : ""}
                                >
                                    {Object.keys(loadObjectList).map((index) => {
                                        return (
                                            <MenuItem key={index} value={loadObjectList[index].key}>
                                                {loadObjectList[index].value}
                                            </MenuItem>
                                        );
                                    })}
                                </TextField>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".auctionRestriction." + i + ".unloadObjectCode"}
                                    name={"items." + index + ".auctionRestriction." + i + ".unloadObjectCode"}
                                    value={props.formdata.items[index].auctionRestriction[i].unloadObjectCode}
                                    onChange={props.handleChange}
                                    label="Код об'єкту полігону вивантаження"
                                    error={!props.formdataerrs.items[index]
                                        || !props.formdataerrs.items[index].auctionRestriction
                                        || !props.formdataerrs.items[index].auctionRestriction[i]
                                        || props.formdataerrs.items[index].auctionRestriction[i].unloadObjectCode == "" ? false : true}
                                    helperText={
                                        props.formdataerrs.items[index]
                                            && props.formdataerrs.items[index].auctionRestriction
                                            && props.formdataerrs.items[index].auctionRestriction[i]
                                            ? props.formdataerrs.items[index].auctionRestriction[i].unloadObjectCode : ""}
                                />
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id={"items." + index + ".auctionRestriction." + i + ".unloadObjectName"}
                                    name={"items." + index + ".auctionRestriction." + i + ".unloadObjectName"}
                                    value={props.formdata.items[index].auctionRestriction[i].unloadObjectName}
                                    onChange={props.handleChange}
                                    label="Найменування об'єкту полігону вивантаження"
                                    error={!props.formdataerrs.items[index]
                                        || !props.formdataerrs.items[index].auctionRestriction
                                        || !props.formdataerrs.items[index].auctionRestriction[i]
                                        || props.formdataerrs.items[index].auctionRestriction[i].unloadObjectName == "" ? false : true}
                                    helperText={
                                        props.formdataerrs.items[index]
                                            && props.formdataerrs.items[index].auctionRestriction
                                            && props.formdataerrs.items[index].auctionRestriction[i]
                                            ? props.formdataerrs.items[index].auctionRestriction[i].unloadObjectName : ""}
                                />
                            </Grid>
                        </Grid>

                        {/*auctionRestrictionExc: [
                            {
                                exclusionObject: "",
                                exclusionObjectType: "",
                                exclusionObjectCode: "",
                                exclusionObjectName: "",
                            },
                        ],*/}
                        <ItemFormAuctionRestrictionExc
                            initialState={props.initialState}
                            formdata={props.formdata}
                            index={index}
                            i={i}
                            handleChange={props.handleChange}
                            setFormdata={props.setFormdata}
                        />
                    </div>
                );
            })}
        </div>
    );
}
