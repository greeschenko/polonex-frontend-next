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

import LeaseRequestDocEditForm from "./LeaseRequestDocEditForm.js";

import PrintIcon from "@material-ui/icons/Print";

function DateFormater(props) {
    var res = "";
    if (props.period) {
        var start = new Date(props.period);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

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

const typeList = {
    newLease: {
        en_US: "Application for inclusion in the list",
        uk_UA: "Заява про включення до переліку",
    },
    lease: {
        en_US: "Application for lease object wich is included to the list",
        uk_UA: "Заява на оренду об'єкта включеного в перелік",
    },
    agreementExtension: {
        en_US: "Application for extension of the lease agreement",
        uk_UA: "Заява про продовження договору оренди",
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
    const [tab1page, setTab1Page] = React.useState("sellingEntity");

    const [printpageOn, setPrintpageOn] = React.useState(false);

    const handleChangeTab = (event, newValue) => {
        setTab1Value(newValue);
    };

    React.useEffect(() => {
        if (Object.keys(userdata).length != 0 && (props.config.PROUSERROLE == "admin" || props.config.PROUSERROLE == "org")) {
            fetch("/api/cdb3/leaserequest/" + props.id + "/descript", {
                method: "GET",
                //body: JSON.stringify(a),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            }).then(
                function(response) {
                    if (response.status === 200) {
                        response.json().then(function(res) {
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
                function(error) {
                    alert(error.message);
                }
            );
        } else {
            console.log("USERDATA is EMPTY");
        }
    }, [userdata]);

    React.useEffect(() => {
        fetch("/api/cdb3/leaserequest/one/" + props.id, {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        setData(res.data);
                        setLoaded(1);
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message);
            }
        );
        if (props.config.PROUSERROLE == "admin" || props.config.PROUSERROLE == "org" || props.config.PROUSERROLE == "memb") {
            setUserDataLoaded(false);
            fetch("/api/cdb3/leaserequest/" + props.id + "/private", {
                method: "GET",
                //body: JSON.stringify(a),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            }).then(
                function(response) {
                    if (response.status === 200) {
                        response.json().then(function(res) {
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
                function(error) {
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
        props.setDataForEdit(data);
        props.setPage("registerobjectform");
    }

    function handleCopy(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/leaserequest/drafts";

        fetch(url, {
            method: method,
            body: JSON.stringify(userdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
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
            function(error) {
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
                        <Grid container direction="row">
                            <Grid item xs={12}>
                                <DefList
                                    data={[
                                        {
                                            name: "ID",
                                            value: data._id,
                                            hint: "",
                                        },
                                        {
                                            name: "Ідентифікатор заяви",
                                            value: data.leaseRequestId,
                                            hint: "",
                                        },

                                        {
                                            name: "Тип заяви",
                                            value: typeList[data.type] ? typeList[data.type].uk_UA : "",
                                            hint: "",
                                        },
                                        {
                                            name: "Дата публікації",
                                            value: <DateFormater period={data.datePublished} />,
                                            hint: "",
                                        },
                                        {
                                            name: "Id об'єкту реєстру",
                                            value: (
                                                <Link href={"/site/cdb3/registry/objects/" + data.relatedObjectId}>
                                                    {data.relatedObjectId}
                                                </Link>
                                            ),
                                            hint: "",
                                        },
                                        {
                                            name: "Опис заяви",
                                            value: data.description,
                                            hint: "",
                                        },
                                    ]}
                                />
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid item sm={3} xs={12}>
                        {userdataloaded ? (
                            Object.keys(userdata).length != 0 && userdata.relatedObjectId != "" ? (
                                <div>
                                    <LeaseRequestDocEditForm
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        DoUpdate={DoUpdate}
                                        config={props.config}
                                        userdata={userdata}
                                    />
                                    <Btn variant="outlined" color="default" fullWidth className={classes.btn} onClick={handleCopy}>
                                        Копіювати заяву
                                    </Btn>
                                </div>
                            ) : (
                                <div></div>
                            )
                        ) : (
                            <CircularProgress color="inherit" size={20} />
                        )}
                        <Btn
                            variant="outlined"
                            color="default"
                            fullWidth
                            className={classes.btn}
                            onClick={() => {
                                props.setObjectId(props.id);
                                props.setPage("leaseaction");
                            }}
                        >
                            Переглянути дії
                        </Btn>
                        <div style={{ textAlign: "right" }}>
                            <Btn
                                variant={printpageOn ? "contained" : "outlined"}
                                color={printpageOn ? "primary" : "default"}
                                onClick={() => {
                                    setPrintpageOn(!printpageOn);
                                    if (printpageOn) {
                                        $("#w3").show();
                                        $("#w0").show();
                                    } else {
                                        $("#w3").hide();
                                        $("#w0").hide();
                                    }
                                }}
                            >
                                <PrintIcon />
                            </Btn>
                        </div>
                    </Grid>
                    <Grid item xs={12}>
                        <div style={{ padding: "2em 0" }}>
                            <Tabs
                                value={tab1value}
                                onChange={handleChangeTab}
                                indicatorColor="primary"
                                textColor="primary"
                                style={{ display: printpageOn ? "none" : "block" }}
                                scrollButtons="auto"
                                variant="scrollable"
                            //centered
                            >
                                <Tab
                                    label="Інформація про орендодавця"
                                    onClick={() => {
                                        setTab1Page("sellingEntity");
                                    }}
                                />
                                {props.config.PROUSERROLE == "admin" ||
                                    Object.keys(userdata).length != 0 ||
                                    (props.config.PROUSERROLE == "org" &&
                                        data.sellingEntity.identifier.id == props.config.PROUSERINFO.identifier.id) ? (
                                    <Tab
                                        label="Інформація про заявника"
                                        onClick={() => {
                                            setTab1Page("requestor");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                                {props.config.PROUSERROLE == "admin" ||
                                    Object.keys(userdata).length != 0 ||
                                    (props.config.PROUSERROLE == "org" &&
                                        data.sellingEntity.identifier.id == props.config.PROUSERINFO.identifier.id) ? (
                                    <Tab
                                        label="Документи"
                                        onClick={() => {
                                            setTab1Page("documents");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                            </Tabs>
                            {printpageOn ? (
                                <div>
                                    <RegisterOrg data={data.sellingEntity} />
                                    {props.config.PROUSERROLE == "admin" ||
                                        Object.keys(userdata).length != 0 ||
                                        (props.config.PROUSERROLE == "org" &&
                                            data.sellingEntity.identifier.id == props.config.PROUSERINFO.identifier.id) ? (
                                        <div>
                                            <Typography component="h1" variant="h5">
                                                Заявник
                                            </Typography>
                                            <DefList
                                                data={[
                                                    {
                                                        name: "Найменування",
                                                        value: data.requestor.name.uk_UA,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Email",
                                                        value: data.requestor.email,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Телефон",
                                                        value: data.requestor.telephone,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Сайт",
                                                        value: <Link href={data.requestor.url}>{data.requestor.url}</Link>,
                                                        hint: "",
                                                    },
                                                ]}
                                            />
                                        </div>
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "admin" ||
                                        Object.keys(userdata).length != 0 ||
                                        (props.config.PROUSERROLE == "org" &&
                                            data.sellingEntity.identifier.id == props.config.PROUSERINFO.identifier.id) ? (
                                        <ViewDocs config={props.config} documents={data.documents} />
                                    ) : (
                                        ""
                                    )}
                                </div>
                            ) : (
                                <div>
                                    {(tab1page == "sellingEntity" && <RegisterOrg data={data.sellingEntity} />) ||
                                        (tab1page == "requestor" && (
                                            <div>
                                                <Typography component="h1" variant="h5">
                                                    Заявник
                                                </Typography>
                                                <DefList
                                                    data={[
                                                        {
                                                            name: "Найменування",
                                                            value: data.requestor.name.uk_UA,
                                                            hint: "",
                                                        },
                                                        {
                                                            name: "Email",
                                                            value: data.requestor.email,
                                                            hint: "",
                                                        },
                                                        {
                                                            name: "Телефон",
                                                            value: data.requestor.telephone,
                                                            hint: "",
                                                        },
                                                        {
                                                            name: "Сайт",
                                                            value: <Link href={data.requestor.url}>{data.requestor.url}</Link>,
                                                            hint: "",
                                                        },
                                                    ]}
                                                />
                                            </div>
                                        )) ||
                                        (tab1page == "documents" && <ViewDocs config={props.config} documents={data.documents} />)}
                                </div>
                            )}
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
