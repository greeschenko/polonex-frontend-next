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

const roleList = {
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

const typeList = {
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

const elementsTypeList = {
    registry: {
        en_US: "registry object",
        uk_UA: "Обʼєкт реєстру",
    },
    lease_request: {
        en_US: "lease request",
        uk_UA: "Заявка",
    },
    action: {
        en_US: "lease action",
        uk_UA: "Дія",
    },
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

export default function LeaseActionForm(props) {
    const classes = useStyles();

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [dataload, setDataload] = React.useState(false);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    const testState = {
        actingEntity: props.config.PROUSERINFO,
        actingEntityRole: "propertyOwner",
        type: "requestAnswer",
        description: "test description test",
        relatedObjectId: "",
        relatedActionId: "",
        relatedRequestId: "",
        documents: [],
    };

    const initialState = {
        actingEntity: props.config.PROUSERINFO,
        actingEntityRole: "",
        type: "",
        description: "",
        //relatedObjectId: "",
        //relatedActionId: "",
        //relatedRequestId: "",
        relatedEntity: [
            {
                id: "",
                entity_type: "",
            },
        ],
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
            var name = "registryItemId";
            var updatePath = name.split(".");
            var [key] = updatePath;

            setFormdata({
                [key]: props.objectid,
            });
        }
    }, [props.objectid]);

    React.useEffect(() => {
        console.log("FORMDATA IS");
        console.log(formdata);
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
        var url = "/api/cdb3/leaseaction/drafts";

        if (props.draftid != 0) {
            var method = "PATCH";
            var url = "/api/cdb3/leaseaction/drafts/" + props.draftid;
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
        var url = "/api/cdb3/leaseaction";

        if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
            var method = "PATCH";
            var url = "/api/cdb3/leaseaction/" + props.id;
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
                                alert("Дію успішно оновлено");
                                window.location = "/site/cdb3/registry/actions/" + props.id;
                            } else {
                                alert("Дію успішно опубліковано в ЦБД");
                                window.location = "/site/cdb3/registry/actions/" + res.data.id;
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

    const handleAddItem = () => {
        const sorsitem = initialState.relatedEntity[0];
        const name = "relatedEntity";
        const updatePath = name.split(".");

        setFormdata({
            _path: updatePath,
            _value: formdata.relatedEntity.concat(sorsitem),
        });

        setFormdataerrs({
            _path: updatePath,
            _value: formdataerrs.relatedEntity.concat(sorsitem),
        });
    };

    const handleDeleteItem = (index) => {
        var sorsitem = [];
        var sorsitemerrs = [];

        Object.keys(formdata.relatedEntity).map((i) => {
            if (index != i) {
                sorsitem.push(formdata.relatedEntity[i]);
            }
        });

        Object.keys(formdataerrs.relatedEntity).map((i) => {
            if (index != i) {
                sorsitemerrs.push(formdataerrs.relatedEntity[i]);
            }
        });

        const name = "relatedEntity";
        const updatePath = name.split(".");

        setFormdata({
            _path: updatePath,
            _value: sorsitem,
        });

        setFormdataerrs({
            _path: updatePath,
            _value: sorsitemerrs,
        });
    };

    const getElementsTypeList = () => {
        var res = elementsTypeList;
        Object.keys(formdata.relatedEntity).map((i) => {
            delete res[formdata.relatedEntity[i].entity_type];
        });
        return res;
    }

    return (
        <Container component="main" maxWidth="lg">
            <CssBaseline />
            <Grid container direction="row" spacing={4}>
                <Grid item xs={9}>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="actingEntityRole"
                        name="actingEntityRole"
                        select
                        required
                        value={formdata.actingEntityRole}
                        onChange={handleChange}
                        label="Роль організації, що виконує дію"
                        error={formdataerrs.actingEntityRole == "" ? false : true}
                        helperText={formdataerrs.actingEntityRole}
                    >
                        {Object.keys(roleList).map((index) => {
                            return (
                                <MenuItem key={index} value={index}>
                                    {roleList[index].uk_UA}
                                </MenuItem>
                            );
                        })}
                    </TextField>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="type"
                        name="type"
                        select
                        required
                        value={formdata.type}
                        onChange={handleChange}
                        label="Тип дії"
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
                        id="description"
                        name="description"
                        value={formdata.description}
                        onChange={handleChange}
                        label="Опис дії"
                        error={formdataerrs.description == "" ? false : true}
                        helperText={formdataerrs.description}
                    />
                    <br />
                    <br />
                    <Typography variant="h6" gutterBottom>
                        Повʼязані елементи реєстру:
                    </Typography>
                    {Object.keys(formdata.relatedEntity).map((index) => {
                        return (
                            <Grid container direction="row" spacing={4}>
                                <Grid item xs={6}>
                                    <TextField
                                        margin="normal"
                                        fullWidth
                                        id={"relatedEntity." + index + ".id"}
                                        name={"relatedEntity." + index + ".id"}
                                        value={formdata.relatedEntity && formdata.relatedEntity[index] ? formdata.relatedEntity[index].id : ""}
                                        onChange={handleChange}
                                        label="ID повʼязаного елемента реєстра"
                                        //error={
                                        //    formdataerrs.relatedEntity && formdataerrs.relatedEntity[index] && formdataerrs.relatedEntity[index].id == ""
                                        //        ? false
                                        //        : true
                                        //}
                                        //helperText={formdataerrs.relatedEntity && formdataerrs.relatedEntity[index] ? formdataerrs.relatedEntity[index].id : null}
                                    />
                                </Grid>
                                <Grid item xs={4}>
                                    <TextField
                                        margin="normal"
                                        fullWidth
                                        id={"relatedEntity." + index + ".entity_type"}
                                        name={"relatedEntity." + index + ".entity_type"}
                                        select
                                        value={formdata.relatedEntity && formdata.relatedEntity[index] ? formdata.relatedEntity[index].entity_type : ""}
                                        onChange={handleChange}
                                        label="Тип повʼязаного елемента"
                                        error={formdataerrs.type == "" ? false : true}
                                        helperText={formdataerrs.type}
                                    >
                                        {Object.keys(elementsTypeList).map((i) => {
                                            const isDisabled = formdata.relatedEntity.some(
                                                (entity) => entity.entity_type === i
                                            );
                                            return (
                                                <MenuItem key={i} value={i} disabled={isDisabled}>
                                                    {elementsTypeList[i].uk_UA}
                                                </MenuItem>
                                            );
                                        })}
                                    </TextField>
                                </Grid>
                                <Grid item xs={2}>
                                    <BtnSquare
                                        style={{ margin: "2em" }}
                                        size="big"
                                        variant="outlined"
                                        color="secondary"
                                        className={classes.btn}
                                        onClick={handleDeleteItem.bind(this, index)}
                                    >
                                        <CloseIcon />
                                    </BtnSquare>
                                </Grid>
                            </Grid>
                        );
                    })}

                    <br />
                    <br />
                    {Object.keys(formdata.relatedEntity).length < 3 &&
                        <Btn
                            variant="outlined"
                            size="small"
                            fullWidth
                            color="primary"
                            className={classes.btn}
                            onClick={handleAddItem}>
                            <AddIcon /> {"Додати повʼязаний елемент реєстру"}
                        </Btn>}

                    {Object.keys(props.dataforedit).length == 0 || (Object.keys(props.dataforedit).length > 0 && dataload) ? (
                        <div style={{ paddingLeft: "1em" }}>
                            <DocForm formdata={formdata} setFormdata={setFormdata} config={props.config} documentOf="action" />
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
