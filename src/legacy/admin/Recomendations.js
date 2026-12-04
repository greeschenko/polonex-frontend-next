import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
//import MyDrawer from "../components/Drawer.js";

import Typography from "@material-ui/core/Typography";

import AuctionMini from "../components/AuctionMini.js";

export default function Bids(props) {
    const classes = useStyles();
    const [data, setData] = React.useState({});
    const [datachange, setDataChange] = React.useState(0);

    React.useEffect(() => {
        fetch("/api/cdb3/dashboard/recomendations/" + props.config.PROUSERID, {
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
                            setData(res.data);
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
    }, [datachange]);

    return (
        <Container component="main" maxWidth="xl">
            <CssBaseline />
            <Grid direction="row" justify="flex-start" alignItems="center" container spacing={2}>
                <Grid item>
                    <Typography component="h1" variant="h5">
                        Рекомендовані аукціони
                    </Typography>
                </Grid>
            </Grid>
            {datachange !== 0 && (
                <div className={classes.list}>
                    {data != null && data.length > 0 ? (
                        data.map((auction, index) => {
                            return (
                                <AuctionMini
                                    key={auction.id || index}
                                    index={index}
                                    data={auction}
                                    setPage={props.setPage}
                                    config={props.config}
                                    bidpulldata={bidpulldata}
                                    bidpulldatachange={bidpulldatachange}
                                    setBidpulldataChange={setBidpulldataChange}
                                    datachange={datachange}
                                    setDataChange={setDataChange}
                                    myPullAuctionOn={myPullAuctionOn}
                                    userbidsdata={userbidsdata}
                                    setUserbidsdata={setUserbidsdata}
                                    userbidsdatachange={userbidsdatachange}
                                    setUserbidsdatachange={setUserbidsdatachange}
                                    updateSearchData={updateSearchData}
                                />
                            );
                        })
                    ) : (
                        <div>Результатів не знайдено</div>
                    )}
                </div>
            )}
        </Container>
    );
}
