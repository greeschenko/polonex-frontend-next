import React from "react";
import CssBaseline from "@material-ui/core/CssBaseline";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import InputAdornment from "@material-ui/core/InputAdornment";
import IconButton from "@material-ui/core/IconButton";
import AddIcon from "@material-ui/icons/Add";
import Dialog from "@material-ui/core/Dialog";
import CircularProgress from "@material-ui/core/CircularProgress";
import SearchIcon from "@material-ui/icons/Search";
import CloseIcon from "@material-ui/icons/Close";

const useStyles = makeStyles((theme) => ({
    item: {
        cursor: "pointer",
        padding: "1em",
    },
}));

export default function TreeSelect(props) {
    const classes = useStyles();

    const [value, setValue] = React.useState("");
    const [searchvalue, setSearchValue] = React.useState("");
    const [data, setData] = React.useState([]);
    const [resdata, setResData] = React.useState([]);
    const [open, setOpen] = React.useState(false);
    const [loaded, setLoaded] = React.useState(0);
    const [datachange, setDataChange] = React.useState(0);
    const handleClose = () => {
        setOpen(false);
    };

    const handleSearch = (e) => {
        setSearchValue(e.target.value);
    };

    React.useEffect(() => {
        //console.log(data.filter((name) => name.toLowerCase().includes(searchvalue.toLowerCase())).slice(0, 200));
        setResData(data.filter((name) => name.toLowerCase().includes(searchvalue.toLowerCase())).slice(0, 200));
    }, [searchvalue]);

    /*React.useEffect(() => {
        if (props.value != "") {
            setValue(tmpdata.filter((name) => name.toLowerCase().includes(props.value))[0]);
        }
    }, [props.value]);*/

    React.useEffect(() => {
        fetch(props.url, {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                //Authorization: "Bearer " + props.app.state.userdata.token,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            console.log(res.errors);
                        } else {
                            var tmpdata = [];
                            Object.keys(res.data).map((i) => {
                                var str = "";
                                if (typeof res.data[i] == "string") {
                                    str = i + " - " + res.data[i];
                                } else {
                                    str = i + " - " + res.data[i].uk_UA;
                                }
                                if (props.depth && props.depth != 0) {
                                    var check = i.substring(props.depth, props.depth + 1);
                                    if (check == 0) {
                                        tmpdata.push(str);
                                    }
                                } else {
                                    tmpdata.push(str);
                                }
                            });
                            if (props.value != "") {
                                setValue(tmpdata.filter((name) => name.toLowerCase().includes(props.value + " - "))[0]);
                            }

                            if (props.filters) {
                                var tmplist = [];
                                Object.keys(props.filters).map((i) => {
                                    var tmplistone = [];
                                    tmplistone = tmpdata.filter((name) => props.filters[i].test(name.toLowerCase()));
                                    tmplist = tmplist.concat(tmplistone);
                                });

                                if (props.exclude) {
                                    Object.keys(props.exclude).map((i) => {
                                        tmplist = tmplist.filter((name) => !props.exclude[i].test(name.toLowerCase()));
                                    });
                                }
                                setData(tmplist);
                                setResData(tmplist.slice(0, 200));
                            } else {
                                var tmplist = tmpdata;
                                if (props.exclude) {
                                    Object.keys(props.exclude).map((i) => {
                                        tmplist = tmplist.filter((name) => !props.exclude[i].test(name.toLowerCase()));
                                    });
                                }
                                setData(tmplist);
                                setResData(tmplist.slice(0, 200));
                            }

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
    }, [datachange, props.value]);

    return (
        <div>
            <CssBaseline />
            <Dialog
                minWidth="md"
                style={{ padding: "1em", minWidth: "300px" }}
                onClose={handleClose}
                aria-labelledby="simple-dialog-title"
                open={open}
            >
                <div style={{ padding: "1em" }}>
                    <TextField
                        //margin="normal"
                        fullWidth
                        style={{ minWidth: "300px" }}
                        id="search"
                        label="Пошук результатів (почніть набирати для зміни списку варіантів)"
                        name="search"
                        value={searchvalue}
                        onChange={handleSearch}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                    />
                </div>
                {Object.keys(resdata).map((index) => {
                    return (
                        <div
                            onClick={() => {
                                setValue(resdata[index]);
                                props.onChange(resdata[index], props.index);
                                setOpen(false);
                            }}
                            className={classes.item}
                            key={index}
                        >
                            {resdata[index]}
                        </div>
                    );
                })}
            </Dialog>
            {loaded == 0 ? (
                <CircularProgress color="inherit" size={20} />
            ) : (
                <TextField
                    disabled={props.disabled}
                    margin="normal"
                    fullWidth
                    label={props.label}
                    value={value}
                    onClick={() => {
                        if (!props.disabled) {
                            setOpen(true);
                        }
                    }}
                    error={props.error}
                    helperText={props.helperText}
                    InputLabelProps={{
                        shrink: true,
                    }}
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton
                                    aria-label="toggle password visibility"
                                //onClick={handleClickShowPassword}
                                //onMouseDown={handleMouseDownPassword}
                                >
                                    <AddIcon />
                                </IconButton>
                                {props.noclose == undefined && <IconButton
                                    aria-label="toggle password visibility"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setValue("");
                                        props.onChange("", props.index);
                                        setOpen(false);
                                    }}
                                //onMouseDown={handleMouseDownPassword}
                                >
                                    <CloseIcon />
                                </IconButton>}
                            </InputAdornment>
                        ),
                    }}
                />
            )}
        </div>
    );
}
