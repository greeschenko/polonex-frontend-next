import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import BtnSquare from "../../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import InputAdornment from "@material-ui/core/InputAdornment";

import OrgsFormOne from "../../components/OrgsFormOne.js";


const useStyles = makeStyles((theme) => ({
    root: {
        paddingTop: "2em",
    },
    bottombtn: {
        paddingTop: "2em",
    },
    addbtn: {
        paddingTop: "2em",
    },
}));

export default function ItemForm(props) {
    const classes = useStyles();

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [iserror, setIsError] = React.useState(props.formdata.items.length);

    React.useEffect(() => {
        if (iserror == 0) {
            props.setDisabledBtn(false);
            props.setFormStep("accounts");
            setTimeout(function() {
                window.scrollTo(0, 0);
            }, 500);
        }
    }, [iserror]);

    const handleDeleteACItem = (i, index) => {
        var sorsitem = JSON.parse(JSON.stringify(props.formdata.items[i].additionalClassifications));
        sorsitem.splice(index, 1);
        const name = "items." + i + ".additionalClassifications";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: sorsitem,
        });
    };

    const handleAddACItem = (i, cl) => {
        const sorsitem = {
            scheme: cl,
            id: "",
        };
        const name = "items." + i + ".additionalClassifications";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: props.formdata.items[i].additionalClassifications.concat(sorsitem),
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: props.formdataerrs.items[i].additionalClassifications.concat(sorsitem),
        });
    };

    const handleClassificatorChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "items." + index + ".classification.id";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[0],
        });

        props.setFormdataerrs({
            _path: updatePath,
            _value: "",
        });
    };

    const handleRegionChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "items." + index + ".address.region.uk_UA";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[1],
        });
    };

    const handleAddressIDChange = (v, index) => {
        var list = [];
        if (v != "") {
            list = v.split(" - ");
        }

        const name = "items." + index + ".address.addressID.id";
        const updatePath = name.split(".");

        props.setFormdata({
            _path: updatePath,
            _value: list[0],
        });
    };

    const handleAddItem = () => {
        const sorsitem = props.initialState.items[0];
        const name = "items";
        const updatePath = name.split(".");

        const [key] = updatePath;

        props.setFormdata({
            [key]: props.formdata.items.concat(sorsitem),
        });

        props.setFormdataerrs({
            [key]: props.formdataerrs.items.concat(sorsitem),
        });
    };

    const handleDeleteItem = (index) => {
        var sorsitem = JSON.parse(JSON.stringify(props.formdata.items));
        sorsitem.splice(index, 1);
        const name = "items";
        const updatePath = name.split(".");

        const [key] = updatePath;

        props.setFormdata({
            [key]: sorsitem,
        });
    };

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        Object.keys(props.formdata.awards).map((index) => {
            var requiredList = [
                "awards." + index + ".buyers.0.identifier.scheme",
                "awards." + index + ".buyers.0.identifier.id",
                "awards." + index + ".buyers.0.identifier.legalName.uk_UA",
                "awards." + index + ".buyers.0.address.streetAddress.uk_UA",
                "awards." + index + ".buyers.0.address.locality.uk_UA",
                "awards." + index + ".buyers.0.address.region.uk_UA",
                //"awards." + index + ".address.addressID.id",
                "awards." + index + ".buyers.0.contactPoint.name.uk_UA",
                "awards." + index + ".buyers.0.contactPoint.email",
                "awards." + index + ".buyers.0.contactPoint.telephone",
                //"items." + index + ".description.uk_UA",
                //"items." + index + ".address.region.uk_UA",
                //"items." + index + ".classification.id",
                //"items." + index + ".unit.code",
                //"items." + index + ".address.addressID.id",
                //"items." + index + ".registrationDetails.registrationStatus",
                //"items." + index + ".additionalClassifications.0.id",
                //"items." + index + ".additionalClassifications.1.id",
                //"items." + index + ".address.addressID.id",
                //"items." + index + ".address.locality.uk_UA",
                //"items." + index + ".itemProps.landArea",
                //"items." + index + ".itemProps.cadastralNumber",
            ];

            /*if (getItemType(props.formdata.items[index].classification.id) == "RealEstateProps") {
                requiredList.push("items." + index + ".itemProps.totalObjectArea");
            }*/

            /*if (getItemType(props.formdata.items[index].classification.id) == "LandProps") {
                requiredList.push("items." + index + ".itemProps.landArea");
                requiredList.push("items." + index + ".itemProps.cadastralNumber");
                requiredList.push("items." + index + ".itemProps.utilitiesAvailability");
                requiredList.push("items." + index + ".itemProps.specialLandPurpose");
            }*/

            console.log(requiredList);

            for (var prop in requiredList) {
                var e = requiredList[prop];
                var v = e.split(".").reduce((o, i) => o[i], props.formdata);
                console.log(e, v);
                if (v == "" || v == undefined) {
                    var updatePath = e.split(".");

                    if (updatePath.length === 1) {
                        const [key] = updatePath;

                        props.setFormdataerrs({
                            [key]: "Поле обовʼязкове для заповнення",
                        });
                    }

                    if (updatePath.length >= 2) {
                        props.setFormdataerrs({
                            _path: updatePath,
                            _value: "Поле обовʼязкове для заповнення",
                        });
                    }
                    haserr = true;
                }
            }

            /*if (getItemType(props.formdata.items[index].classification.id) == "LandProps") {
                var re = /^[0-9]{10}:[0-9]{2}:[0-9]{3}:[0-9]{4}$/;

                if (!re.test(props.formdata.items[index].itemProps.cadastralNumber)) {
                    const name = "items." + index + ".itemProps.cadastralNumber";
                    const updatePath = name.split(".");

                    props.setFormdataerrs({
                        _path: updatePath,
                        _value: "Значення має відповідати формату 0000000000:00:000:0000.",
                    });
                    haserr = true;
                }
            }*/
        });

        if (haserr) {
            return false;
        }

        props.setFormStep("docs");
        setTimeout(function() {
            window.scrollTo(0, 0);
        }, 500);

        /*Object.keys(props.formdata.items).map((index) => {
            setIsError(iserror - 1);
        });*/
    };

    const getItemType = (c) => {
        var res = "";
        //var c = props.formdata.items[index].classification.id;
        var c2 = c.substr(0, 2);

        if (classMap[c2] != undefined) {
            res = classMap[c2];
        } else if (classMap[c] != undefined) {
            res = classMap[c];
        }

        console.log([res, props.formdata]);

        return res;
    };

    return (
        <div className={classes.root}>
            {Object.keys(props.formdata.awards).map((index) => {
                return (
                    <div key={index}>
                        <Grid container spacing={4} justify="flex-start" alignItems="center">
                            <Grid item>
                                <Typography variant="body1">Рішення щодо кваліфікації учасників №{Number(index) + 1}</Typography>
                            </Grid>
                            <Grid item>
                                <BtnSquare
                                    size="small"
                                    type="submit"
                                    variant="outlined"
                                    color="primary"
                                    style={{ marginRight: "0.5em" }}
                                    //onClick={handleAddItem}
                                    disabled={props.disabled}
                                >
                                    <AddIcon />
                                </BtnSquare>
                                {index > 0 || props.formdata.items.length > 1 ? (
                                    <BtnSquare
                                        size="small"
                                        type="submit"
                                        variant="outlined"
                                        color="secondary"
                                        style={{ marginRight: "0.5em" }}
                                        onClick={handleDeleteItem.bind(this, index)}
                                    >
                                        <CloseIcon />
                                    </BtnSquare>
                                ) : (
                                    ""
                                )}
                            </Grid>
                        </Grid>
                        {
                            /*<TextField
                                margin="normal"
                                fullWidth
                                id={"awards." + index + ".status"}
                                name={"awards." + index + ".status"}
                                value={props.formdata.awards[index].status}
                                onChange={props.handleChange}
                                //variant="outlined"
                                label="Статус"
                                error={props.formdataerrs.awards[index].status == "" ? false : true}
                                helperText={props.formdataerrs.awards[index].status}
                                disabled={props.disabled}
                                select
                            >
                                {Object.keys(statusList).map((index) => {
                                    return (
                                        <MenuItem key={index} value={index}>
                                            {statusList[index]}
                                        </MenuItem>
                                    );
                                })}
                            </TextField>*/
                        }
                        {/*<TextField
                            margin="normal"
                            fullWidth
                            id={"awards." + index + ".value.amount"}
                            name={"awards." + index + ".value.amount"}
                            required
                            value={props.formdata.awards[index].value.amount}
                            onChange={props.handleChange}
                            label="Цінова пропозиція"
                            type="number"
                            onKeyUp={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            onClick={(e) => {
                                if (e.target.value == 0) {
                                    e.target.select();
                                }
                            }}
                            InputProps={{
                                endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                            }}
                        />*/}
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"awards." + index + ".title.uk_UA"}
                            name={"awards." + index + ".title.uk_UA"}
                            value={props.formdata.awards[index].title?.uk_UA || ""}
                            onChange={props.handleChange}
                            label="Назва рішення щодо продажу майна зебезпеченому кредитору"
                            //error={props.formdataerrs.title.uk_UA == "" ? false : true}
                            //helperText={props.formdataerrs.title.uk_UA}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id={"awards." + index + ".description.uk_UA"}
                            name={"awards." + index + ".description.uk_UA"}
                            value={props.formdata.awards[index].description?.uk_UA || ""}
                            onChange={props.handleChange}
                            label="Опис рішення щодо продажу майна зебезпеченому кредитору"
                            variant="outlined"
                            multiline
                            rows={2}
                            rowsMax={6}
                            //error={props.formdataerrs.description.uk_UA == "" ? false : true}
                            //helperText={props.formdataerrs.description.uk_UA}
                        />
                        <Typography component="p">Інформація про забезпеченого кредитора</Typography>
                        <div style={{ paddingLeft: "1em" }}>
                            <OrgsFormOne
                                formdata={props.formdata}
                                formdataerrs={props.formdataerrs}
                                object={props.formdata.awards[index].buyers[0]}
                                errobject={props.formdataerrs.awards[index].buyers[0]}
                                objectName={"awards." + index + ".buyers.0"}
                                handleChange={props.handleChange}
                                setFormdata={props.setFormdata}
                                setFormdataerrs={props.setFormdataerrs}
                                AddRepresentativeInfo={true}
                                //isOrg={true}
                                //isUpdate={props.formdata.sellingMethod.indexOf("priority") != -1 ? true : props.isUpdate}
                                isUpdate={true}
                            //showContractTime={props.formdata.sellingMethod.indexOf("priority") != -1}
                            />
                        </div>
                    </div>
                );
            })}
            <div className={classes.bottombtn}>
                <Grid container spacing={4} justify="flex-start" alignItems="center">
                    <Grid xs={6} item>
                        <Btn
                            onClick={() => {
                                props.setFormStep("accounts");
                            }}
                            variant="outlined"
                            color="default"
                        >
                            Назад
                        </Btn>
                    </Grid>
                    <Grid xs={6} item style={{ textAlign: "right" }}>
                        <Btn onClick={handleNext} variant="outlined" color="default">
                            Далі
                        </Btn>
                    </Grid>
                </Grid>
            </div>
        </div>
    );
}
