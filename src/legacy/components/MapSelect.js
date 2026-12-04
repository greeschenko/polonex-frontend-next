import React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";

function LocationMarker(props) {
    const [position, setPosition] = React.useState(null);
    const map = useMapEvents({
        click(e) {
            console.log(e);
            setPosition(e.latlng);

            //var url =
            //    "https://nominatim.openstreetmap.org/reverse.php?lat=" +
            //    e.latlng.lat +
            //    "&lon=" +
            //    e.latlng.lng +
            //    "&zoom=18&accept-language=uk&format=jsonv2";

            var url = "/api/cdb3/getaddress/lat/" + e.latlng.lat + "/lon/" + e.latlng.lng

            fetch(url, {
                method: "GET",
                //body: JSON.stringify({
                //bid: Number(newbid),
                //}),
                headers: {
                    "Content-Type": "application/json",
                    //Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            }).then(
                function(response) {
                    if (response.status === 200) {
                        response.json().then(function(res) {
                            console.log(res);

                            res = res.data

                            var name = props.name + ".location.latitude";
                            var updatePath = name.split(".");

                            props.setFormdata({
                                _path: updatePath,
                                _value: res.lat,
                            });

                            props.setFormdataerrs({
                                _path: updatePath,
                                _value: "",
                            });

                            var name = props.name + ".location.longitude";
                            var updatePath = name.split(".");

                            props.setFormdata({
                                _path: updatePath,
                                _value: res.lon,
                            });

                            props.setFormdataerrs({
                                _path: updatePath,
                                _value: "",
                            });

                            var name = props.name + ".address.streetAddress.uk_UA";
                            var updatePath = name.split(".");

                            props.setFormdata({
                                _path: updatePath,
                                _value:
                                    res.address.house_number != null ? res.address.road + " " + res.address.house_number : res.address.road,
                            });

                            props.setFormdataerrs({
                                _path: updatePath,
                                _value: "",
                            });

                            var name = props.name + ".address.locality.uk_UA";
                            var updatePath = name.split(".");

                            props.setFormdata({
                                _path: updatePath,
                                _value: res.address.village
                                    ? "c. " + res.address.village
                                    : res.address.town
                                        ? "м. " + res.address.town
                                        : "м. " + res.address.city,
                            });

                            props.setFormdataerrs({
                                _path: updatePath,
                                _value: "",
                            });

                            if (res.address.state != undefined) {
                                var name = props.name + ".address.region.uk_UA";
                                var updatePath = name.split(".");

                                props.setFormdata({
                                    _path: updatePath,
                                    _value:
                                        res.address.state.search("область") != -1
                                            ? res.address.state
                                            : res.address.state == "Київська міська громада"
                                                ? "Київ"
                                                : "",
                                });

                                props.setFormdataerrs({
                                    _path: updatePath,
                                    _value: "",
                                });
                            }

                            var name = props.name + ".address.postalCode";
                            var updatePath = name.split(".");

                            props.setFormdata({
                                _path: updatePath,
                                _value: res.address.postcode,
                            });

                            props.setFormdataerrs({
                                _path: updatePath,
                                _value: "",
                            });
                        });
                    } else {
                        alert("ERROR: " + response.status + " - " + response.statusText);
                    }
                },
                function(error) {
                    alert(error.message); //=> String
                }
            );

            //map.flyTo(e.latlng, map.getZoom());
            //map.locate();
        },
        //locationfound(e) {
        //setPosition(e.latlng);
        //map.flyTo(e.latlng, map.getZoom());
        //},
    });

    return position === null ? (
        props.lat != "" && props.lng != "" ? (
            <Marker position={{ lat: props.lat, lng: props.lng }}>
                <Popup>You are here</Popup>
            </Marker>
        ) : null
    ) : (
        <Marker position={position}>
            <Popup>You are here</Popup>
        </Marker>
    );
}

const MapSelect = (props) => (
    <MapContainer
        style={{ height: "400px" }}
        center={[props.lat ? props.lat : 50.49, props.lng ? props.lng : 30.52]}
        zoom={10}
        scrollWheelZoom={true}
    >
        <TileLayer
            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker
            lat={props.lat}
            lng={props.lng}
            setFormdata={props.setFormdata}
            setFormdataerrs={props.setFormdataerrs}
            name={props.name}
        />
    </MapContainer>
);

export default MapSelect;
