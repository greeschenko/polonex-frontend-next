import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import AuctionMini from "../components/AuctionMini.js";

import CircularProgress from "@material-ui/core/CircularProgress";

export default function Bids(props) {

    const [loaded, setLoaded] = React.useState(0);
    const [data, setData] = React.useState([]);
    const [datachange, setDataChange] = React.useState(0);
    const [noRecommendations, setNoRecommendations] = React.useState(false);

    React.useEffect(() => {

        setLoaded(0);

        fetch("/api/cdb3/dashboard/recomendations/" + props.config.PROUSERID, {
            method: "GET",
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
                            setData(res.data || []);
                            setNoRecommendations(false);
                            setLoaded(1);
                        }

                    });

                } else if (response.status === 404) {

                    setNoRecommendations(true);
                    setData([]);
                    setLoaded(1);

                } else {

                    alert("ERROR: " + response.status + " - " + response.statusText);
                    setLoaded(1);

                }

            },
            function(error) {
                alert(error.message);
                setLoaded(1);
            }
        );

    }, [datachange]);

    return (
        <Container component="main" maxWidth="xl">

            <CssBaseline />

            <Grid direction="row" justify="flex-start" alignItems="center" container spacing={4}>
                <Grid item>
                    <Typography component="h1" variant="h5">
                        Рекомендовані аукціони
                    </Typography>
                </Grid>
            </Grid>

            <br />
            <br />

            {noRecommendations && (
                <div style={{ marginTop: 20 }}>
                    Поки що немає рекомендацій для вас
                </div>
            )}

            {!noRecommendations && data != null && data.length > 0 && (
                <div>
                    {Object.keys(data).map((index) => {
                        return (
                            <AuctionMini
                                key={index}
                                index={index}
                                data={data}
                                setPage={props.setPage}
                                config={props.config}
                            />
                        );
                    })}
                </div>
            )}

            {loaded == 0 ? (
                <span>
                    <CircularProgress color="inherit" size={20} /> {"пошук ..."}
                </span>
            ) : (
                !noRecommendations && data.length === 0 && (
                    <div style={{ marginTop: 20 }}>
                        Результатів не знайдено
                    </div>
                )
            )}


        </Container>
    );
}
