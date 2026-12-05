import React from "react";
import { Helmet } from "react-helmet";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
//import MyDrawer from "../components/Drawer.js";

import Actions from "./Actions.js";
import Info from "./Info.js";
import MainInfo from "./MainInfo.js";
import Photos from "./Photos.js";
import Sums from "./Sums.js";
import CircularProgress from "@material-ui/core/CircularProgress";
import NumberFormat from "react-number-format";

export default function ViewOne(props) {
    const [data, setData] = React.useState(props.initialData || {});
    const [datachange, setDataChange] = React.useState(0);
    const [loaded, setLoaded] = React.useState(props.initialData ? 1 : 0);
    const [userdata, setUserData] = React.useState({});
    const [userdataloaded, setUserDataLoaded] = React.useState(true);
    const [questionslist, setQuestionslist] = React.useState([]);
    const [curid, setCurid] = React.useState("");

    React.useEffect(() => {
        fetch("/api/cdb3/procedures/" + props.id, {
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
                            setCurid(res.data.ID || props.id);
                            setData(res.data);
                            setLoaded(1);

                            if (props.config.PROUSERROLE == "memb") {
                                setUserDataLoaded(false);
                                fetch("/api/cdb3/procedures/" + res.data.ID + "/privatebid", {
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

                                fetch("/api/cdb3/procedures/" + res.data.ID + "/question/private", {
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
                                                    setQuestionslist([]);
                                                } else {
                                                    setQuestionslist(res.data);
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
                            }
                            if (props.config.PROUSERROLE == "org") {
                                setUserDataLoaded(false);
                                fetch("/api/cdb3/procedures/" + res.data.ID + "/private", {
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
                            if (props.config.PROUSERROLE == "admin") {
                                setUserDataLoaded(false);
                                fetch("/api/cdb3/procedures/" + res.data.ID + "/privatebids", {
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
    }, [datachange]);

    //anonimization function
    React.useEffect(() => {
        if (curid != "") {
            console.log("USERDATA");
            console.log(userdata);
            console.log("USERDATA PROTECT");
            //console.log(data["_protected"]);
            if (
                userdata != null &&
                Object.keys(userdata).length != 0 &&
                (props.config.PROUSERROLE == "memb" || props.config.PROUSERROLE == "org" || props.config.PROUSERROLE == "admin")
            ) {
                console.log("USERDATA is not empty");

                fetch("/api/cdb3/procedures/" + curid + "/descript", {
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

                fetch("/api/cdb3/procedures/" + curid + "/web", {
                    method: "GET",
                    //body: JSON.stringify(a),
                    headers: {
                        "Content-Type": "application/json",
                        //Authorization: "Bearer " + props.config.PROUSERTOCKEN,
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
            }
        }
    }, [curid, userdata]);

    const DoUpdate = () => {
        setDataChange(datachange + 1);
    };

    return (
        <div>
            <Container component="main" maxWidth="xl">
                <CssBaseline />
                {loaded == 0 ? (
                    <CircularProgress color="inherit" size={20} />
                ) : (
                    <Grid container direction="row" style={{ paddingTop: "2em" }}>
                        <Grid item sm={9} xs={12}>
                            <Grid container direction="row">
                                <Grid item sm={8} xs={12}>
                                    <MainInfo config={props.config} data={data} />
                                </Grid>
                                <Grid
                                    style={{
                                        display: "flex",
                                        justifyContent: "center",
                                    }}
                                    item
                                    xs={12}
                                    sm={4}
                                >
                                    <Sums data={data} />
                                </Grid>
                                <Grid item xs={12}>
                                    <Info
                                        setOpenLoader={props.setOpenLoader}
                                        userdata={userdata}
                                        data={data}
                                        id={curid}
                                        DoUpdate={DoUpdate}
                                        questionslist={questionslist}
                                        config={props.config}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Photos config={props.config} data={data} />
                                </Grid>
                            </Grid>
                        </Grid>
                        <Grid item sm={3} xs={12}>
                            <Actions
                                setOpenLoader={props.setOpenLoader}
                                data={data}
                                id={curid}
                                DoUpdate={DoUpdate}
                                config={props.config}
                                userdata={userdata}
                                userdataloaded={userdataloaded}
                                setPage={props.setPage}
                                setDataForEdit={props.setDataForEdit}
                            />
                        </Grid>
                    </Grid>
                )}
                {
                    // <MyDrawer content={<Actions />} />
                }
            </Container>
        </div>
    );
}
