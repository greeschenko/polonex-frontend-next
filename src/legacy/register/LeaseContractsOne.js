import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Btn from "../components/Btn.js";
//import MyDrawer from "../components/Drawer.js";

import CircularProgress from "@material-ui/core/CircularProgress";
import DefList from "../components/DefList.js";
import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";

import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";

import RegisterOrg from "./RegisterOrg.js";

import ViewDocs from "../auction/ViewDocs.js";

import RegisterObjectOneJpcProps from "./RegisterObjectOneJpcProps.js";
import RegisterObjectOneReProps from "./RegisterObjectOneReProps.js";
import RegisterObjectOneVehicleProps from "./RegisterObjectOneVehicleProps.js";

import ContractsView from "./ContractsView.js";

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
    btn: { marginBottom: "1em" },
    price_wrap: {
        display: "flex",
        alignItems: "flex-end",
        minWidth: "200px",
        "& > *": {
            paddingRight: "0.5em",
        },
    },
    price_primary: {
        fontWeight: "bold",
        fontSize: "1.4em",
    },
    price_discount: {
        color: "tomato",
    },
    price_old: {
        textDecoration: "line-through",
    },
    item: {
        marginBottom: "1em",
    },
}));

const registrationStateList = {
    properlyRegistered: {
        en_US: "Properly registered",
        uk_UA: "Зареєстровано належним чином",
    },
    oldRegistration: {
        en_US: "Old registration",
        uk_UA: "Давно зареєстровано",
    },
    notRegistered: {
        en_US: "Not registered",
        uk_UA: "Не зареєстровано",
    },
    registrationIsNotRequired: {
        en_US: "Registration is not required",
        uk_UA: "Реєстрація не потрібна",
    },
};

const ownershipTypeList = {
    state: {
        en_US: "Estate",
        uk_UA: "Державна",
    },
    municipal: {
        en_US: "Municipal",
        uk_UA: "Комунальна",
    },
};

const listTypeList = {
    First: {
        en_US: "First type list",
        uk_UA: "Перелік першого типу",
    },
    Second: {
        en_US: "Second type list",
        uk_UA: "Перелік другого типу",
    },
};

function AddressFromater(address) {
    var res = "";
    if (address) {
        if (address.postalCode && address.postalCode != "") {
            res += address.postalCode;
        }
        if (address.countryName && address.countryName.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.countryName.uk_UA;
        }
        if (address.region && address.region.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.region.uk_UA;
        }
        if (address.locality && address.locality.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.locality.uk_UA;
        }
        if (address.streetAddress && address.streetAddress.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.streetAddress.uk_UA;
        }
        if (address.addressID && address.addressID.id != "") {
            res += " (" + address.addressID.id + " - " + address.addressID.name.uk_UA + ")";
        }
    }

    return res;
}

function LocationFromater(location) {
    var res = "";
    if (location) {
        if (location.latitude && location.latitude != "") {
            res += "Широта: " + location.latitude;
        }
        if (location.longitude && location.longitude != "") {
            res += " Довгота: " + location.longitude;
        }
        if (location.elevation && location.elevation != "") {
            res += " Висота: " + location.elevation;
        }
    }

    return res;
}

export default function ViewOne(props) {
    const classes = useStyles();
    const [data, setData] = React.useState({});
    const [datachange, setDataChange] = React.useState(0);
    const [loaded, setLoaded] = React.useState(0);
    const [userdata, setUserData] = React.useState({});
    const [userdataloaded, setUserDataLoaded] = React.useState(true);

    const [tab1value, setTab1Value] = React.useState(0);
    const [tab1page, setTab1Page] = React.useState("objects");

    const handleChangeTab = (event, newValue) => {
        setTab1Value(newValue);
    };

    React.useEffect(() => {
        if (Object.keys(userdata).length != 0 && props.config.PROUSERROLE == "org") {
            fetch("/api/cdb3/registerobject/" + props.id + "/descript", {
                method: "GET",
                //body: JSON.stringify(a),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            }).then(
                function (response) {
                    if (response.status === 200) {
                        response.json().then(function (res) {
                            if (res.errors != null) {
                                console.log(res.errors);
                            } else {
                                console.log(res.data);
                                setData(res.data);
                                setLoaded(1);
                            }
                        });
                    } else {
                        alert("ERROR: " + response.status + " - " + response.statusText);
                    }
                },
                function (error) {
                    alert(error.message);
                }
            );
        } else {
            console.log("USERDATA is EMPTY");
        }
    }, [userdata]);

    React.useEffect(() => {
        fetch("/api/cdb3/registerobject/one/" + props.id, {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                //Authorization: "Bearer " + props.app.state.userdata.token,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        setData(res.data);
                        setLoaded(1);
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message);
            }
        );
        if (props.config.PROUSERROLE == "org") {
            setUserDataLoaded(false);
            fetch("/api/cdb3/registerobject/" + props.id + "/private", {
                method: "GET",
                //body: JSON.stringify(a),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            }).then(
                function (response) {
                    if (response.status === 200) {
                        response.json().then(function (res) {
                            if (res.errors != null) {
                                console.log(res.errors);
                                setUserData({});
                            } else {
                                console.log("ORG USER DATA IS:");
                                console.log(res.data);
                                setUserData(res.data);
                            }
                            setUserDataLoaded(true);
                        });
                    } else {
                        alert("ERROR: " + response.status + " - " + response.statusText);
                    }
                },
                function (error) {
                    alert(error.message);
                }
            );
        }
    }, [datachange]);

    const DoUpdate = () => {
        setDataChange(datachange + 1);
    };

    function handleEdit(e) {
        e.preventDefault();
        props.setDataForEdit(userdata);
        props.setPage("registerobjectform");
    }

    function handleCopy(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/registerobject/drafts";

        fetch(url, {
            method: method,
            body: JSON.stringify(userdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        if (res.errors != null) {
                            console.log(res.errors);
                        } else {
                            console.log(res);
                            alert("Чернетку успішно збережено");
                            props.setPage("drafts");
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
        <Container component="main" maxWidth="xl">
            <CssBaseline />
            {loaded == 0 ? (
                <CircularProgress color="inherit" size={20} />
            ) : (
                <Grid container direction="row" style={{ paddingTop: "2em" }}>
                    <Grid item sm={9} xs={12}>
                        <ContractsView config={props.config} data={data} oid={props.id} cid={props.id2} />
                    </Grid>
                    <Grid item sm={3} xs={12}>
                        {userdataloaded ? (
                            Object.keys(userdata).length != 0 ? (
                                <div>
                                    <Btn
                                        variant="outlined"
                                        color="primary"
                                        fullWidth
                                        className={classes.btn}
                                        onClick={() => {
                                            Object.keys(userdata.contracts).map((index) => {
                                                console.log("TTTTTTTTTT", userdata.contracts[index].id, props.id2);
                                                if (userdata.contracts[index].id == props.id2) {
                                                    var tmpdata = userdata.contracts[index];
                                                    tmpdata.objectID = props.id;
                                                    props.setDataForEdit(tmpdata);
                                                }
                                            });
                                            props.setPage("leasecontractsform");
                                        }}
                                    >
                                        Редагувати контракт
                                    </Btn>
                                    {/*<Btn variant="outlined" color="default" fullWidth className={classes.btn} onClick={handleCopy}>
                                        Копіювати контракт
                                    </Btn>*/}
                                </div>
                            ) : (
                                ""
                            )
                        ) : (
                            <CircularProgress color="inherit" size={20} />
                        )}
                    </Grid>
                </Grid>
            )}
            {
                // <MyDrawer content={<Actions />} />
            }
        </Container>
    );
}
