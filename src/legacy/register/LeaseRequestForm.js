import React from "react";
import produce from "immer";
import { set, has } from "lodash";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import TextField from "@material-ui/core/TextField";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import InputAdornment from "@material-ui/core/InputAdornment";
import Checkbox from "@material-ui/core/Checkbox";
import AddIcon from "@material-ui/icons/Add";
import BtnSquare from "../components/BtnSquare.js";
import Btn from "../components/Btn.js";
import MenuItem from "@material-ui/core/MenuItem";
import CloseIcon from "@material-ui/icons/Close";

import DocForm from "../components/DocForm.js";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0",
    },
    btn: {
        marginBottom: "1em",
    },
}));

const RegionList = {
    "Автономна Республіка Крим": "Автономна Республіка Крим",
    "Вінницька область": "Вінницька область",
    "Волинська область": "Волинська область",
    "Дніпропетровська область": "Дніпропетровська область",
    "Донецька область": "Донецька область",
    "Житомирська область": "Житомирська область",
    "Закарпатська область": "Закарпатська область",
    "Запорізька область": "Запорізька область",
    "Івано-Франківська область": "Івано-Франківська область",
    "Київська область": "Київська область",
    Київ: "Київ",
    "Кіровоградська область": "Кіровоградська область",
    "Луганська область": "Луганська область",
    "Львівська область": "Львівська область",
    "Миколаївська область": "Миколаївська область",
    "Одеська область": "Одеська область",
    "Полтавська область": "Полтавська область",
    "Рівненська область": "Рівненська область",
    Севастополь: "Севастополь",
    "Сумська область": "Сумська область",
    "Тернопільська область": "Тернопільська область",
    "Харківська область": "Харківська область",
    "Херсонська область": "Херсонська область",
    "Хмельницька область": "Хмельницька область",
    "Черкаська область": "Черкаська область",
    "Чернівецька область": "Чернівецька область",
    "Чернігівська область": "Чернігівська область",
};

function enhancedReducer(state, updateArg) {
    // check if the type of update argument is a callback function
    if (updateArg.constructor === Function) {
        return {
            ...state,
            ...updateArg(state),
        };
    }

    // if the type of update argument is an object
    if (updateArg.constructor === Object) {
        // does the update object have _path and _value as it's keys
        // if yes then use them to update deep object values
        if (has(updateArg, "_path") && has(updateArg, "_value")) {
            const { _path, _value } = updateArg;

            return produce(state, (draft) => {
                set(draft, _path, _value);
            });
        } else {
            return {
                ...state,
                ...updateArg,
            };
        }
    }
}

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

export default function LeaseRequestForm(props) {
    const classes = useStyles();

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [dataload, setDataload] = React.useState(false);
    const [permission, setPermission] = React.useState(false);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    const testState = {
        requestor: {
            name: {
                uk_UA: "Polonex test requestor",
                en_US: "",
            },
            email: "polonextestorg@gmail.com",
            telephone: "+380933454343",
            faxNumber: "+380933454343",
            url: "https://site.com",
        },
        sellingEntity: {
            name: {
                uk_UA: "TEST COMPANY 1",
                en_US: "",
            },
            identifier: {
                scheme: "UA-EDR",
                legalName: {
                    uk_UA: "TEST COMPANY 1",
                    en_US: "",
                },
                id: "12346783",
            },
            address: {
                streetAddress: {
                    uk_UA: "test",
                    en_US: "",
                },
                locality: {
                    uk_UA: "test",
                    en_US: "",
                },
                region: {
                    uk_UA: "Київська область",
                    en_US: "",
                },
                postalCode: "03432",
                countryName: {
                    uk_UA: "Україна",
                    en_US: "",
                },
            },
            contactPoint: {
                name: {
                    uk_UA: "Test Testovich",
                    en_US: "",
                },
                email: "polonextestorg@gmail.com",
                telephone: "+380933454343",
                faxNumber: "+380933454343",
                url: "https://site.com",
            },
            representativeInfo: "test test test",
        },
        type: "ngo",
        relatedObjectId: "5f89637b4fc98cebda504f3f",
        description: "test description",
        documents: [],
    };

    const contactPoint = props.config.PROUSERINFO?.contactPoint || {};
    const initialState = {
        requestor: {
            ...contactPoint,
            name: props.config.PROUSERINFO?.identifier?.legalName || contactPoint.name,
        },
        sellingEntity: {
            name: {
                uk_UA: "",
                en_US: "",
            },
            identifier: {
                scheme: "UA-EDR",
                legalName: {
                    uk_UA: "",
                    en_US: "",
                },
                id: "",
            },
            address: {
                streetAddress: {
                    uk_UA: "",
                    en_US: "",
                },
                locality: {
                    uk_UA: "",
                    en_US: "",
                },
                region: {
                    uk_UA: "",
                    en_US: "",
                },
                postalCode: "",
                countryName: {
                    uk_UA: "Україна",
                    en_US: "",
                },
            },
            contactPoint: {
                name: {
                    uk_UA: "",
                    en_US: "",
                },
                email: "",
                telephone: "",
                faxNumber: "",
                url: "",
            },
            representativeInfo: "",
        },
        type: "",
        relatedObjectId: "",
        description: "",
        documents: [],
    };

    const genPropsName = (list, item, pre) => {
        if (pre != "" && pre.substr(pre.length - 1) != ".") {
            pre += ".";
        }
        for (var prop in item) {
            var e = item[prop];
            if (typeof e === "object") {
                list = genPropsName(list, e, pre + prop);
            } else {
                list.push(pre + prop);
            }
        }
        return list;
    };

    //console.log(genPropsName([], initialState, ""));
    //const propslist = genPropsName([], initialState, "");

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);

    const [formdataerrs, setFormdataerrs] = React.useReducer(enhancedReducer, initialState);

    React.useEffect(() => {
        if (Object.keys(props.dataforedit).length > 0) {
            console.log("DATA FOR EDIT IS");
            console.log(props.dataforedit);

            var tmpdata = props.dataforedit;

            if (tmpdata.sellingEntity.name == undefined) {
                tmpdata.sellingEntity.name = {
                    uk_UA: "",
                };
            }

            /*Object.keys(tmpdata.items).map((index) => {
                if (tmpdata.items[index].address == undefined) {
                    tmpdata.items[index].address = {
                        streetAddress: {
                            uk_UA: "",
                        },
                        locality: {
                            uk_UA: "",
                        },
                        region: {
                            uk_UA: "",
                        },
                        postalCode: "",
                        countryName: {
                            uk_UA: "Україна",
                        },
                    };
                }
            });*/

            setFormdata(tmpdata);
            setDataload(true);
        }
    }, [props.dataforedit]);

    React.useEffect(() => {
        if (props.objectid != "") {
            var name = "relatedObjectId";
            var updatePath = name.split(".");
            var [key] = updatePath;

            setFormdata({
                [key]: props.objectid,
            });

            fetch("/api/cdb3/registerobject/one/" + props.objectid, {
                method: "GET",
                //body: JSON.stringify(formdata),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            }).then(
                function (response) {
                    if (response.status === 200) {
                        response.json().then(function (res) {
                            if (res.data === null) {
                                setFormdataerrs({
                                    _path: updatePath,
                                    _value: "Обʼєкт з вказаним ID не занайдено",
                                });

                                return false;
                            } else {
                                const name1 = "sellingEntity";

                                setFormdata({
                                    [name1]: res.data.relatedOrganizations.sellingEntity,
                                });

                                setFormdataerrs({
                                    _path: updatePath,
                                    _value: "",
                                });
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
    }, [props.objectid]);

    React.useEffect(() => {
        //console.log("FORMDATA IS");
        //console.log(formdata);
        //if (selectedDate == null && formdata.valuesCharacteristics.marketValueValuationDate != "") {
        //console.log("DATE DATE");
        //console.log(new Date(formdata.valuesCharacteristics.marketValueValuationDate));
        //setSelectedDate(new Date(formdata.valuesCharacteristics.marketValueValuationDate));
        //}
    }, [formdata]);

    React.useEffect(() => {
        const name = "valuesCharacteristics.marketValueValuationDate";

        const updatePath = name.split(".");

        if (selectedDate != null && selectedDate != "") {
            var date = selectedDate.toISOString();
            /*if (props.formdata.sellingMethod == "railwayCargo-english") {
                const datelist = date.split("T");
                date = datelist[0];
            }*/

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }

        console.log(selectedDate);
    }, [selectedDate]);

    React.useEffect(() => {
        console.log(formdataerrs);
    }, [formdataerrs]);

    const handleTestForm = () => {
        var tmpdata = testState;
        setFormdata(tmpdata);
    };

    const handleChange = React.useCallback(({ target: { value, name, type } }) => {
        const updatePath = name.split(".");

        // if the input is a checkbox then use callback function to update
        // the toggle state based on previous state
        if (type === "checkbox") {
            if (updatePath.length === 1) {
                setFormdata((prevState) => ({
                    [name]: !prevState[name],
                }));
            }

            return;
        }

        // if we have to update the root level nodes in the form
        if (updatePath.length === 1) {
            const [key] = updatePath;

            setFormdata({
                [key]: value,
            });

            setFormdataerrs({
                [key]: "",
            });
        }

        console.log("UPDATEPATH");
        console.log(updatePath);

        if (
            updatePath[0] == "value" ||
            updatePath[0] == "minimalStep" ||
            updatePath[0] == "registrationFee" ||
            updatePath[2] == "quantity" ||
            updatePath[2] == "amount" ||
            updatePath[1] == "discountPercent" ||
            updatePath[2] == "lengthYears" ||
            updatePath[2] == "lengthMonths" ||
            updatePath[2] == "lengthDays" ||
            updatePath[3] == "totalBuildingArea" ||
            updatePath[3] == "totalObjectArea" ||
            updatePath[3] == "usableArea" ||
            updatePath[3] == "powerSupplyCapacity"
        ) {
            value = Number(value);
        }

        if (name == "relatedObjectId") {
            fetch("/api/cdb3/registerobject/one/" + value, {
                method: "GET",
                //body: JSON.stringify(formdata),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            }).then(
                function (response) {
                    if (response.status === 200) {
                        response.json().then(function (res) {
                            if (res.data === null) {
                                setFormdataerrs({
                                    _path: updatePath,
                                    _value: "Обʼєкт з вказаним ID не занайдено",
                                });

                                return false;
                            } else {
                                const name1 = "sellingEntity";

                                setFormdata({
                                    [name1]: res.data.relatedOrganizations.sellingEntity,
                                });

                                setFormdataerrs({
                                    _path: updatePath,
                                    _value: "",
                                });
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

        // if we have to update nested nodes in the form object
        // use _path and _value to update them.
        if (updatePath.length > 1) {
            setFormdata({
                _path: updatePath,
                _value: value,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, []);

    function handleSaveDraft(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/leaserequest/drafts";

        if (props.draftid != 0) {
            var method = "PATCH";
            var url = "/api/cdb3/leaserequest/drafts/" + props.draftid;
        }

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify(formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        props.setOpenLoader(false);
                        if (res.errors != null) {
                            console.log(res.errors);
                        } else {
                            console.log(res);
                            alert("Чернетку успішно збережено");
                            props.setPage("drafts");
                            //setDialogopen(false);
                            //clearFormData();
                            //clearErrorData();
                            //props.DoUpdate();
                            //if (Object.keys(props.userdata).length > 0) {
                            //alert("Вашу пропозицію оновлено успішно.");
                            //} else {
                            //alert("Вашу пропозицію додано успішно.");
                            //}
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

    function handleSave(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/leaserequest";

        //if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
        //var method = "PATCH";
        //var url = "/api/cdb3/registerobject/update/" + props.id;
        //}

        var errcount = 0;

        var requiredList = [
            "requestor.name.uk_UA",
            "requestor.email",
            "requestor.telephone",
            "sellingEntity.identifier.scheme",
            "sellingEntity.identifier.legalName.uk_UA",
            "sellingEntity.identifier.id",
            "sellingEntity.address.streetAddress.uk_UA",
            "sellingEntity.address.locality.uk_UA",
            "sellingEntity.address.region.uk_UA",
            "sellingEntity.address.countryName.uk_UA",
            "sellingEntity.contactPoint.name.uk_UA",
            "sellingEntity.contactPoint.email",
            "sellingEntity.contactPoint.telephone",
            "type",
            "relatedObjectId",
        ];

        for (var prop in requiredList) {
            var e = requiredList[prop];
            var v = e.split(".").reduce((o, i) => o[i], formdata);
            if (v == "") {
                var updatePath = e.split(".");

                if (updatePath.length === 1) {
                    const [key] = updatePath;

                    setFormdataerrs({
                        [key]: "Поле обовʼязкове для заповнення",
                    });
                }

                if (updatePath.length >= 2) {
                    setFormdataerrs({
                        _path: updatePath,
                        _value: "Поле обовʼязкове для заповнення",
                    });
                }
                errcount++;
            }
        }

        if (errcount != 0) {
            return false;
        }

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify(formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        props.setOpenLoader(false);
                        if (res.errors != null) {
                            console.log(res.errors);
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    if (
                                        one.msg ==
                                        '{"message": {"auctionPeriod": {"startDate": "Auction start date have not to be in weekend or holiday"}}}'
                                    ) {
                                        setFormStep("main");
                                        const name = "auctionPeriod.startDate";
                                        const updatePath = name.split(".");
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: "Дата початку аукціону не має бути свʼятковим або вихідним днем",
                                        });
                                    } else {
                                        alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                    }
                                } else {
                                    const updatePath = one.item.split(".");

                                    if (updatePath.length === 1) {
                                        const [key] = updatePath;

                                        setFormdataerrs({
                                            [key]: one.msg,
                                        });
                                    }

                                    if (updatePath.length >= 2) {
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: one.msg,
                                        });
                                    }
                                }
                            }
                        } else {
                            if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
                                alert("Обʼєкт успішно оновлено");
                                window.location = "/site/cdb3/registry/objects/" + props.id;
                            } else {
                                alert("Заявку успішно опубліковано в ЦБД");
                                //console.log(res.data);
                                window.location = "/site/cdb3/registry/requests/" + res.data.id;
                            }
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

    function objectKeysToString(obj, storage, prefix) {
        if (obj.constructor === Object) {
            for (var prop in obj) {
                if (obj[prop].constructor === Object) {
                    objectKeysToString(obj[prop], storage, prop);
                } else {
                    if (prefix == undefined) {
                        storage.push(prop);
                    } else {
                        storage.push(prefix + "." + prop);
                    }
                }
            }
        }

        return storage;
    }

    return (
        <Container component="main" maxWidth="lg">
            <CssBaseline />
            <Grid container direction="row" spacing={4}>
                <Grid item xs={9}>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="type"
                        name="type"
                        select
                        required
                        value={formdata.type}
                        onChange={handleChange}
                        label="Тип заяви"
                        error={formdataerrs.type == "" ? false : true}
                        helperText={formdataerrs.type}
                    >
                        {Object.keys(typeList).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {typeList[index].uk_UA}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                    <TextField
                        margin="normal"
                        fullWidth
                        required
                        id="relatedObjectId"
                        name="relatedObjectId"
                        value={formdata.relatedObjectId}
                        onChange={handleChange}
                        label="Id об'єкту реєстру"
                        error={formdataerrs.relatedObjectId == "" ? false : true}
                        helperText={formdataerrs.relatedObjectId}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="description"
                        name="description"
                        value={formdata.description}
                        onChange={handleChange}
                        label="Опис заяви"
                        variant="outlined"
                        multiline
                        rows={2}
                        rowsMax={6}
                        error={formdataerrs.description == "" ? false : true}
                        helperText={formdataerrs.description}
                    />
                    <br />
                    <br />
                    {/*<Typography component="p">Інформація про заявника</Typography>
                    <div style={{ paddingLeft: "1em", marginBottom: "2em" }}>
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="requestor.name.uk_UA"
                            name="requestor.name.uk_UA"
                            value={formdata.requestor.name.uk_UA}
                            onChange={handleChange}
                            label="ПІБ"
                            error={formdataerrs.requestor.name.uk_UA == "" ? false : true}
                            helperText={formdataerrs.requestor.name.uk_UA}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="requestor.email"
                            name="requestor.email"
                            value={formdata.requestor.email}
                            onChange={handleChange}
                            label="Адреса електронної пошти"
                            error={formdataerrs.requestor.email == "" ? false : true}
                            helperText={formdataerrs.requestor.email}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="requestor.telephone"
                            name="requestor.telephone"
                            value={formdata.requestor.telephone}
                            onChange={handleChange}
                            label="Номер телефону"
                            error={formdataerrs.requestor.telephone == "" ? false : true}
                            helperText={formdataerrs.requestor.telephone}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id="requestor.faxNumber"
                            name="requestor.faxNumber"
                            value={formdata.requestor.faxNumber}
                            onChange={handleChange}
                            label="Номер факсу"
                            error={formdataerrs.requestor.faxNumber == "" ? false : true}
                            helperText={formdataerrs.requestor.faxNumber}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id="requestor.url"
                            name="requestor.url"
                            value={formdata.requestor.url}
                            onChange={handleChange}
                            label="Веб адреса"
                            error={formdataerrs.requestor.url == "" ? false : true}
                            helperText={formdataerrs.requestor.url}
                        />
                    </div>*/}

                    {/*
                        <Typography component="p">Інформація про орендодавця</Typography>
                             <div style={{ paddingLeft: "1em", marginBottom: "2em" }}>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="sellingEntity.name.uk_UA"
                            name="sellingEntity.name.uk_UA"
                            value={formdata.sellingEntity.name.uk_UA}
                            onChange={handleChange}
                            label="Найменування Організатора аукціону"
                            error={formdataerrs.sellingEntity.name.uk_UA == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.name.uk_UA}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            disabled
                            required
                            id="sellingEntity.identifier.scheme"
                            name="sellingEntity.identifier.scheme"
                            value={formdata.sellingEntity.identifier.scheme}
                            onChange={handleChange}
                            label="Тип ідентифікації Організатора аукціону"
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="sellingEntity.identifier.legalName.uk_UA"
                            name="sellingEntity.identifier.legalName.uk_UA"
                            value={formdata.sellingEntity.identifier.legalName.uk_UA}
                            onChange={handleChange}
                            label="Повна юридична назва Організатора аукціону"
                            error={formdataerrs.sellingEntity.identifier.legalName.uk_UA == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.identifier.legalName.uk_UA}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="sellingEntity.identifier.id"
                            name="sellingEntity.identifier.id"
                            value={formdata.sellingEntity.identifier.id}
                            onChange={handleChange}
                            label="Ідентифікатор Організатора аукціону"
                            error={formdataerrs.sellingEntity.identifier.id == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.identifier.id}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="sellingEntity.address.streetAddress.uk_UA"
                            name="sellingEntity.address.streetAddress.uk_UA"
                            value={formdata.sellingEntity.address.streetAddress.uk_UA}
                            onChange={handleChange}
                            label="Адреса"
                            error={formdataerrs.sellingEntity.address.streetAddress.uk_UA == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.address.streetAddress.uk_UA}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="sellingEntity.address.locality.uk_UA"
                            name="sellingEntity.address.locality.uk_UA"
                            value={formdata.sellingEntity.address.locality.uk_UA}
                            onChange={handleChange}
                            label="Населений пункт"
                            error={formdataerrs.sellingEntity.address.locality.uk_UA == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.address.locality.uk_UA}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="sellingEntity.address.region.uk_UA"
                            name="sellingEntity.address.region.uk_UA"
                            value={formdata.sellingEntity.address.region.uk_UA}
                            onChange={handleChange}
                            label="Область"
                            error={formdataerrs.sellingEntity.address.region.uk_UA == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.address.region.uk_UA}
                            select
                        >
                            {Object.keys(RegionList).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {RegionList[index]}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="sellingEntity.address.postalCode"
                            name="sellingEntity.address.postalCode"
                            value={formdata.sellingEntity.address.postalCode}
                            onChange={handleChange}
                            label="Поштовий індекс"
                            error={formdataerrs.sellingEntity.address.postalCode == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.address.postalCode}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="sellingEntity.address.countryName.uk_UA"
                            name="sellingEntity.address.countryName.uk_UA"
                            value={formdata.sellingEntity.address.countryName.uk_UA}
                            onChange={handleChange}
                            label="Країна"
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="sellingEntity.contactPoint.name.uk_UA"
                            name="sellingEntity.contactPoint.name.uk_UA"
                            value={formdata.sellingEntity.contactPoint.name.uk_UA}
                            onChange={handleChange}
                            label="Представник ПІБ"
                            error={formdataerrs.sellingEntity.contactPoint.name.uk_UA == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.contactPoint.name.uk_UA}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="sellingEntity.contactPoint.email"
                            name="sellingEntity.contactPoint.email"
                            value={formdata.sellingEntity.contactPoint.email}
                            onChange={handleChange}
                            label="Представник Адреса електронної пошти"
                            error={formdataerrs.sellingEntity.contactPoint.email == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.contactPoint.email}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            id="sellingEntity.contactPoint.telephone"
                            name="sellingEntity.contactPoint.telephone"
                            value={formdata.sellingEntity.contactPoint.telephone}
                            onChange={handleChange}
                            label="Представник Номер телефону"
                            error={formdataerrs.sellingEntity.contactPoint.telephone == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.contactPoint.telephone}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id="sellingEntity.contactPoint.faxNumber"
                            name="sellingEntity.contactPoint.faxNumber"
                            value={formdata.sellingEntity.contactPoint.faxNumber}
                            onChange={handleChange}
                            label="Представник Номер Номер факсу"
                            error={formdataerrs.sellingEntity.contactPoint.faxNumber == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.contactPoint.faxNumber}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id="sellingEntity.contactPoint.url"
                            name="sellingEntity.contactPoint.url"
                            value={formdata.sellingEntity.contactPoint.url}
                            onChange={handleChange}
                            label="Представник Номер Веб адреса"
                            error={formdataerrs.sellingEntity.contactPoint.url == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.contactPoint.url}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id="sellingEntity.representativeInfo"
                            name="sellingEntity.representativeInfo"
                            value={formdata.sellingEntity.representativeInfo}
                            onChange={handleChange}
                            label="Інформація щодо підтвердження повноважень"
                            error={formdataerrs.sellingEntity.representativeInfo == "" ? false : true}
                            helperText={formdataerrs.sellingEntity.representativeInfo}
                        />
                    </div>*/}

                    <FormControlLabel
                        value={permission}
                        control={
                            <Checkbox
                                id="permission"
                                name="permission"
                                value={permission}
                                checked={permission}
                                onChange={() => {
                                    setPermission(!permission);
                                }}
                                color="primary"
                            />
                        }
                        label="Підтвердити згоду на використання особистих даних"
                        labelPlacement="end"
                    />

                    {Object.keys(props.dataforedit).length == 0 || (Object.keys(props.dataforedit).length > 0 && dataload) ? (
                        <div style={{ paddingLeft: "1em" }}>
                            <DocForm
                                customTypeList={{
                                    technicalSpecifications: {
                                        uk_UA: "Документи заяви",
                                        en_US: "",
                                    },
                                }}
                                formdata={formdata}
                                setFormdata={setFormdata}
                                config={props.config}
                                documentOf="leaseRequest"
                            />
                        </div>
                    ) : (
                        ""
                    )}
                </Grid>
                <Grid item xs={3}>
                    {props.config.PROISTEST ? (
                        <Btn variant="outlined" color="default" fullWidth className={classes.btn} onClick={handleTestForm}>
                            Заповнити тестовими даними
                        </Btn>
                    ) : (
                        ""
                    )}
                    <Btn variant="outlined" color="primary" fullWidth className={classes.btn} onClick={handleSaveDraft}>
                        {props.draftid != 0 ? "Зберегти чернетку" : "Зберегти як чернетку"}
                    </Btn>
                    <Btn onClick={handleSave} variant="contained" color="primary" fullWidth className={classes.btn}>
                        Затвердити та опублікувати в ЦБД
                    </Btn>
                </Grid>
            </Grid>
        </Container>
    );
}
