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

import Link from "@material-ui/core/Link";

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

const RoleList = {
    propertyOwner: {
        en_US: "Property owner",
        uk_UA: "Балансоутримувач",
    },
    sellingEntity: {
        en_US: "Landlord",
        uk_UA: "Орендодавець",
    },
    governer: {
        en_US: "Governor",
        uk_UA: "Уповноважений орган управління",
    },
    heritageController: {
        en_US: "Heritage controller",
        uk_UA: "Орган охорони культурної спадщини",
    },
};

const TypeList = {
    requestAnswer: {
        en_US: "Request for an answer",
        uk_UA: "Запит для отримання відповіді",
    },
    intentionNotification: {
        en_US: "Intention notification",
        uk_UA: "Повідомлення про намір",
    },
    decisionPublication: {
        en_US: "Decision publication",
        uk_UA: "Публікація рішення",
    },
    decisionChange: {
        en_US: "Decision change",
        uk_UA: "Зміна рішення",
    },
    petition: {
        en_US: "Petition",
        uk_UA: "Клопотання",
    },
    noAuctionNotification: {
        en_US: "No auction information notice",
        uk_UA: "Інформаційне повідомлення про передачу об’єкта оренди без проведення аукціону",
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
    const [tab1page, setTab1Page] = React.useState("actingEntity");

    const handleChangeTab = (event, newValue) => {
        setTab1Value(newValue);
    };

    React.useEffect(() => {
        if (Object.keys(userdata).length != 0 && props.config.PROUSERROLE == "org") {
            fetch("/api/cdb3/leaseaction/" + props.id + "/descript", {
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
        fetch("/api/cdb3/leaseaction/one/" + props.id, {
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
            fetch("/api/cdb3/leaseaction/" + props.id + "/private", {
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
        props.setPage("leaseactionform");
    }

    function handleCopy(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/leaseaction/drafts";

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

    const getRelated = (name) => {
        var res = "";
        if (data.relatedEntity != undefined && data.relatedEntity.length > 0) {
            Object.keys(data.relatedEntity).map((index) => {
                if (data.relatedEntity[index].entity_type == name) {
                    res = data.relatedEntity[index].id;
                }
            });
        }

        return res;
    };

    return (
        <Container component="main" maxWidth="xl">
            <CssBaseline />
            {loaded == 0 ? (
                <CircularProgress color="inherit" size={20} />
            ) : (
                <Grid container direction="row" style={{ paddingTop: "2em" }}>
                    <Grid item xs={9}>
                        <Grid container direction="row">
                            <Grid item xs={8}>
                                <DefList
                                    data={[
                                        {
                                            name: "Тип дії",
                                            value: TypeList[data.type].uk_UA,
                                            hint: "",
                                        },
                                        {
                                            name: "ID",
                                            value: data._id,
                                            hint: "",
                                        },
                                        {
                                            name: "Ідентифікатор дії",
                                            value: data.leaseActionId,
                                            hint: "",
                                        },
                                        {
                                            name: "Роль організації, що виконує дію",
                                            value: RoleList[data.actingEntityRole].uk_UA,
                                            hint: "",
                                        },
                                        {
                                            name: "Опис дії",
                                            value: data.description,
                                            hint: "",
                                        },
                                        {
                                            name: "Повʼязаний обʼєкт",
                                            value: (
                                                <Link target="_blank" href={"/site/cdb3/registry/objects/" + getRelated("registry")}>
                                                    {getRelated("registry")}
                                                </Link>
                                            ),
                                            hint: "",
                                        },
                                        {
                                            name: "Повʼязана заявка",
                                            value:
                                                getRelated("lease_request") != "" ? (
                                                    <Link
                                                        target="_blank"
                                                        href={"/site/cdb3/registry/requests/" + getRelated("lease_request")}
                                                    >
                                                        {getRelated("lease_request")}
                                                    </Link>
                                                ) : (
                                                    ""
                                                ),
                                            hint: "",
                                        },
                                        {
                                            name: "Повʼязана дія",
                                            value:
                                                getRelated("action") != "" ? (
                                                    <Link target="_blank" href={"/site/cdb3/registry/actions/" + getRelated("action")}>
                                                        {getRelated("action")}
                                                    </Link>
                                                ) : (
                                                    ""
                                                ),
                                            hint: "",
                                        },
                                    ]}
                                />
                            </Grid>
                            <Grid item xs={3}></Grid>
                        </Grid>
                    </Grid>
                    <Grid item xs={3}>
                        {userdataloaded ? (
                            Object.keys(userdata).length != 0 ? (
                                <div>
                                    <Btn variant="outlined" color="primary" fullWidth className={classes.btn} onClick={handleEdit}>
                                        Редагувати дію
                                    </Btn>
                                    <Btn variant="outlined" color="default" fullWidth className={classes.btn} onClick={handleCopy}>
                                        Копіювати дію
                                    </Btn>
                                </div>
                            ) : (
                                <div></div>
                            )
                        ) : (
                            <CircularProgress color="inherit" size={20} />
                        )}
                    </Grid>
                    <Grid item xs={12}>
                        <div style={{ padding: "2em 0" }}>
                            <Tabs
                                value={tab1value}
                                onChange={handleChangeTab}
                                indicatorColor="primary"
                                textColor="primary"
                                //centered
                            >
                                <Tab
                                    label="Інформація про особу, що вчинила дію"
                                    onClick={() => {
                                        setTab1Page("actingEntity");
                                    }}
                                />
                                <Tab
                                    label="Документи"
                                    onClick={() => {
                                        setTab1Page("documents");
                                    }}
                                />
                            </Tabs>
                            <div>
                                {(tab1page == "actingEntity" && <RegisterOrg data={data.actingEntity} />) ||
                                    (tab1page == "documents" && <ViewDocs config={props.config} documents={data.documents} />)}
                            </div>
                        </div>
                    </Grid>
                </Grid>
            )}
            {
                // <MyDrawer content={<Actions />} />
            }
        </Container>
    );
}
