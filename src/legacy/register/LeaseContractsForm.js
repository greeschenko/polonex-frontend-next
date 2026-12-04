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

import Uploader from "../components/uploader/Uploader.js";

import ContractOrganization from "./ContractOrganization.js";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0",
    },
    btn: {
        marginBottom: "1em",
    },
}));

const statusList = {
    pending: {
        en_US: "Awaiting publication",
        uk_UA: "Очікує публікації",
    },
    active: {
        en_US: "Active",
        uk_UA: "Діючий",
    },
    inactive: {
        en_US: "Inactive",
        uk_UA: "Недіючий",
    },
    cancelled: {
        en_US: "Cancelled",
        uk_UA: "Розірвано",
    },
};

const contractMethodList = {
    extension: {
        en_US: "Contract extension",
        uk_UA: "Продовження договору",
    },
    listTypeSecond: {
        en_US: "Leasing from the second type list",
        uk_UA: "Передача в оренду з переліку другого типу",
    },
    auction: {
        en_US: "Leasing through auction",
        uk_UA: "Передача в оренду через аукціон",
    },
    signedBeforeETS: {
        en_US: "Publication of lease agreements concluded before the entry into force of the lists in the ETS",
        uk_UA: "Публікація договорів оренди укладених до введення в дію переліків в ЕТС",
    },
};

const documentTypeList = {
    contractNotice: {
        uk_UA: "Повідомлення про договір",
        en_US: "",
    },
    contractSigned: {
        uk_UA: "Підписаний договір",
        en_US: "",
    },
    contractAnnexe: {
        uk_UA: "Додатки до договору",
        en_US: "",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
    },
};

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

    const [selectedDate1, setSelectedDate1] = React.useState(null);
    const [selectedDate2, setSelectedDate2] = React.useState(null);
    const [selectedDate3, setSelectedDate3] = React.useState(null);
    const [selectedDate4, setSelectedDate4] = React.useState(null);

    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);

    React.useEffect(() => {
        var tmpdata = [];

        Object.keys(docsorslist).map((index) => {
            console.log(docsorslist[index]);
            if (docsorslist[index].length > 0) {
                Object.keys(docsorslist[index]).map((i) => {
                    console.log(docsorslist[index][i]);
                    tmpdata.push(docsorslist[index][i]);
                });
            }
        });

        const name = "documents";

        const updatePath = name.split(".");

        const [key] = updatePath;

        setFormdata({
            [key]: tmpdata,
        });
    }, [docsorslistchange]);

    React.useEffect(() => {
        const name = "dateSigned";

        const updatePath = name.split(".");

        if (selectedDate1 != null && selectedDate1 != "") {
            var date = selectedDate1.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [selectedDate1]);

    React.useEffect(() => {
        const name = "contractTime.dateFrom";

        const updatePath = name.split(".");

        if (selectedDate2 != null && selectedDate2 != "") {
            var date = selectedDate2.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [selectedDate2]);

    React.useEffect(() => {
        const name = "contractTime.dateTill";

        const updatePath = name.split(".");

        if (selectedDate3 != null && selectedDate3 != "") {
            var date = selectedDate3.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [selectedDate3]);

    React.useEffect(() => {
        const name = "x_prepaymentDetails.date";

        const updatePath = name.split(".");

        if (selectedDate4 != null && selectedDate4 != "") {
            var date = selectedDate4.toISOString();

            setFormdata({
                _path: updatePath,
                _value: date,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [selectedDate4]);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    const testState = {};

    const initialState = {
        objectID: "",
        contractNumber: "",
        contractMethod: "",
        status: "",
        buyers: [
            {
                identifier: {
                    scheme: "",
                    legalName: {
                        uk_UA: "",
                        en_US: "",
                    },
                    id: "",
                },
                address: {
                    addressID: {
                        scheme: "koatuu",
                        id: "",
                    },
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
                },
                representativeInfo: "",
            },
        ],
        title: {
            uk_UA: "",
        },
        description: {
            uk_UA: "",
        },
        value: {
            currency: "UAH",
            amount: "",
        },
        dateSigned: "",
        contractTime: {
            dateFrom: "",
            dateTill: "",
        },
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
            var name = "registryObjectId";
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
                function(response) {
                    if (response.status === 200) {
                        response.json().then(function(res) {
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
                function(error) {
                    alert(error.message); //=> String
                }
            );
        }
    }, [props.objectid]);

    React.useEffect(() => {
        if (selectedDate1 == null && formdata.dateSigned != "") {
            setSelectedDate1(new Date(formdata.dateSigned));
        }
        if (selectedDate2 == null && formdata.contractTime.dateFrom != "") {
            setSelectedDate2(new Date(formdata.contractTime.dateFrom));
        }
        if (selectedDate3 == null && formdata.contractTime.dateTill != "") {
            setSelectedDate3(new Date(formdata.contractTime.dateTill));
        }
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

    const handleDateChange1 = (date) => {
        setSelectedDate1(date);
    };

    const handleDateChange2 = (date) => {
        setSelectedDate2(date);
    };

    const handleDateChange3 = (date) => {
        setSelectedDate3(date);
    };

    const handleDateChange4 = (date) => {
        setSelectedDate4(date);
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

        if (name == "objectID") {
            fetch("/api/cdb3/registerobject/one/" + value, {
                method: "GET",
                //body: JSON.stringify(formdata),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            }).then(
                function(response) {
                    if (response.status === 200) {
                        response.json().then(function(res) {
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
                function(error) {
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
        var url = "/api/cdb3/registercontracts/drafts";

        if (props.draftid != 0) {
            var method = "PATCH";
            var url = "/api/cdb3/registercontracts/drafts/" + props.draftid;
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
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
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
            function(error) {
                alert(error.message); //=> String
            }
        );
    }

    function handleSave(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/registerobject/" + formdata.objectID + "/contracts";

        if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
            var method = "PATCH";
            var url = "/api/cdb3/registerobject/" + formdata.objectID + "/contracts/" + formdata.id + "/update";
        }

        var errcount = 0;

        var requiredList = [
            "status",
            "objectID",
            "contractNumber",
            "contractMethod",
            "title.uk_UA",
            "description.uk_UA",
            "value.amount",
            "dateSigned",
            "contractTime.dateFrom",
            "contractTime.dateTill",
            "buyers.0.identifier.scheme",
            "buyers.0.identifier.legalName.uk_UA",
            "buyers.0.identifier.id",
            "buyers.0.address.streetAddress.uk_UA",
            "buyers.0.address.locality.uk_UA",
            "buyers.0.address.region.uk_UA",
            "buyers.0.contactPoint.name.uk_UA",
            "buyers.0.contactPoint.email",
            "buyers.0.contactPoint.telephone",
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
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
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
                                alert("Договір оновлено успішно");
                                window.location = "/site/cdb3/registry/objects/" + formdata.objectID + "/contracts/" + formdata.id;
                            } else {
                                alert("Договір успішно опубліковано в ЦБД");
                                window.location = "/site/cdb3/registry/objects/" + formdata.objectID + "/contracts/" + res.data.id;
                            }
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

    React.useEffect(() => {
        if (props.objectid != "") {
            var name = "objectID";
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
                function(response) {
                    if (response.status === 200) {
                        response.json().then(function(res) {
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
                function(error) {
                    alert(error.message); //=> String
                }
            );
        }
    }, [props.objectid]);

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
                        label="Id об'єкту реєстру"
                        className={classes.input}
                        fullWidth
                        id="objectID"
                        name="objectID"
                        value={formdata.objectID}
                        onChange={handleChange}
                        error={formdataerrs.objectID == "" ? false : true}
                        helperText={formdataerrs.objectID}
                        required
                    />
                    <TextField
                        label="Номер договору"
                        className={classes.input}
                        fullWidth
                        id="contractNumber"
                        name="contractNumber"
                        value={formdata.contractNumber}
                        onChange={handleChange}
                        error={formdataerrs.contractNumber == "" ? false : true}
                        helperText={formdataerrs.contractNumber}
                        required
                    />
                    <TextField
                        label="Метод укладання договору"
                        className={classes.input}
                        fullWidth
                        id="contractMethod"
                        name="contractMethod"
                        value={formdata.contractMethod}
                        onChange={handleChange}
                        error={formdataerrs.contractMethod == "" ? false : true}
                        helperText={formdataerrs.contractMethod}
                        select
                        required
                    >
                        {Object.keys(contractMethodList).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {contractMethodList[index].uk_UA}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                    <TextField
                        label="Статус"
                        className={classes.input}
                        fullWidth
                        id="status"
                        name="status"
                        value={formdata.status}
                        onChange={handleChange}
                        error={formdataerrs.status == "" ? false : true}
                        helperText={formdataerrs.status}
                        select
                        required
                    >
                        {Object.keys(statusList).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {statusList[index].uk_UA}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                    <TextField
                        label="Назва договору"
                        className={classes.input}
                        fullWidth
                        id="title.uk_UA"
                        name="title.uk_UA"
                        value={formdata.title.uk_UA}
                        onChange={handleChange}
                        error={formdataerrs.title.uk_UA == "" ? false : true}
                        helperText={formdataerrs.title.uk_UA}
                        required
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="description.uk_UA"
                        name="description.uk_UA"
                        value={formdata.description.uk_UA}
                        onChange={handleChange}
                        label="Опис договору"
                        variant="outlined"
                        multiline
                        rows={2}
                        rowsMax={6}
                        error={formdataerrs.description.uk_UA == "" ? false : true}
                        helperText={formdataerrs.description.uk_UA}
                    />
                    <TextField
                        label="Ставка оренди відповідно до договору, грн."
                        className={classes.input}
                        fullWidth
                        type="number"
                        id="value.amount"
                        name="value.amount"
                        value={formdata.value.amount}
                        onChange={handleChange}
                        error={formdataerrs.value.amount == "" ? false : true}
                        helperText={formdataerrs.value.amount}
                        required
                        onWheel={(e) => e.target.blur()}
                    />
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Дата підписання договору"
                            fullWidth
                            required
                            ampm={false}
                            autoOk={true}
                            //inputVariant="outlined"
                            //value={null}
                            value={selectedDate1}
                            onChange={handleDateChange1}
                            format="yyyy/MM/dd HH:mm"
                            cancelLabel="Відміна"
                            error={formdataerrs.dateSigned == "" ? false : true}
                            helperText={formdataerrs.dateSigned}
                        />
                    </MuiPickersUtilsProvider>
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Дата початку дії договору"
                            fullWidth
                            required
                            ampm={false}
                            autoOk={true}
                            //inputVariant="outlined"
                            //value={null}
                            value={selectedDate2}
                            onChange={handleDateChange2}
                            format="yyyy/MM/dd HH:mm"
                            cancelLabel="Відміна"
                            error={formdataerrs.contractTime.dateFrom == "" ? false : true}
                            helperText={formdataerrs.contractTime.dateFrom}
                        />
                    </MuiPickersUtilsProvider>
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Дата закінчення дії договору"
                            fullWidth
                            required
                            ampm={false}
                            autoOk={true}
                            //inputVariant="outlined"
                            //value={null}
                            value={selectedDate3}
                            onChange={handleDateChange3}
                            format="yyyy/MM/dd HH:mm"
                            cancelLabel="Відміна"
                            error={formdataerrs.contractTime.dateTill == "" ? false : true}
                            helperText={formdataerrs.contractTime.dateTill}
                        />
                    </MuiPickersUtilsProvider>
                    <ContractOrganization
                        formdata={formdata}
                        formdataerrs={formdataerrs}
                        handleChange={handleChange}
                        setFormdata={setFormdata}
                        setFormdataerrs={setFormdataerrs}
                    />
                    <br />
                    <br />
                    <Grid container spacing={4}>
                        <Grid item>
                            <Typography variant="h6">Документи договору</Typography>
                        </Grid>
                        <Grid item>
                            <Btn variant="outlined" color="secondary" size="small" className={classes.btn} onClick={() => {
                                var tmpdata = [];

                                const name = "documents";

                                const updatePath = name.split(".");

                                const [key] = updatePath;

                                setFormdata({
                                    [key]: tmpdata,
                                });
                                alert("дані прикріплених документів очищено з запиту на оновлення");
                            }}>
                                {"Очистити документи"}
                            </Btn>
                        </Grid>
                    </Grid>
                    <br />
                    {Object.keys(documentTypeList).map((index) => {
                        return (
                            <Uploader
                                key={index}
                                title={documentTypeList[index].uk_UA}
                                hint=""
                                required={false}
                                token={props.config.PROUSERTOCKEN}
                                group="test"
                                url={"/api/cdb3/procedures/documents"}
                                documentType={index}
                                documentOf="leaseContract"
                                maxSize={30000000}
                                docsorslist={docsorslist}
                                setDocSorsList={setDocSorsList}
                                docsorslistchange={docsorslistchange}
                                setDocSorsListChange={setDocSorsListChange}
                                documents={Object.keys(props.dataforedit).length > 0 ? props.dataforedit.documents : {}}
                                hidden={index == "digitalSignature" && !props.userdata ? true : false}
                                hiddenBtn={index == "digitalSignature"}
                            />
                        );
                    })}
                </Grid>
                <Grid item xs={3}>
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
