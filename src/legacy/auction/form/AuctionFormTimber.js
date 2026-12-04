import React from "react";
import produce from "immer";
import { set, has } from "lodash";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import AuctionFormActions from "./AuctionFormActions.js";
import Typography from "@material-ui/core/Typography";

import MainFormTimber from "./MainFormTimber.js";
import ItemFormTimber from "./ItemFormTimber.js";
import DocFormTimber from "./DocFormTimber.js";
import PreView from "./PreView.js";

import Chip from "@material-ui/core/Chip";
import InfoIcon from "@material-ui/icons/Info";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0",
    },
}));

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

export default function FormAddBid(props) {
    const classes = useStyles();

    const [formstep, setFormStep] = React.useState("main");
    const [disabledBtn, setDisabledBtn] = React.useState(true);

    /*{"bankAccount": "This field is required",
        "address": "This field is required",
        "additionalClassifications": {"0": {"id": {"id": "id should be one of [QB49-3] for the 'CPVS' scheme value"}}},
        "unitValue": "This field is required",
    */

    const initialState = {
        sellingMethod: "timber-english",
        sellingEntity: props.config.PROUSERINFO,
        lotId: "",
        title: {
            uk_UA: "",
        },
        description: {
            uk_UA: "",
        },
        accessDetails: {
            uk_UA: "",
        },
        x_documentRequirements: {
            uk_UA: "",
        },
        x_additionalInformation: {
            uk_UA: "",
        },
        bankAccount: [
            {
                bankName: {
                    uk_UA: "",
                },
                accountIdentifications: [
                    {
                        scheme: "UA-EDR",
                        id: "",
                    },
                    {
                        scheme: "UA-MFO",
                        id: "",
                    },
                    {
                        scheme: "UA-accountNumber",
                        id: "",
                    },
                    {
                        scheme: "UA-IBAN",
                        id: "",
                    },
                ],
            },
        ],
        value: {
            currency: "UAH",
            amount: 1,
            valueAddedTaxIncluded: false,
        },
        guarantee: {
            currency: "UAH",
            amount: 1,
            valueAddedTaxIncluded: false,
        },
        minimalStep: {
            currency: "UAH",
            amount: 1,
            valueAddedTaxIncluded: false,
        },
        registrationFee: {
            currency: "UAH",
            amount: 0,
            valueAddedTaxIncluded: true,
        },
        tenderAttempts: 1,
        previousAuctionId: "",
        discount: {
            previousAuctionValue: {
                currency: "UAH",
                amount: 0,
                valueAddedTaxIncluded: true,
            },
            discountPercent: 0,
            discount: false,
        },
        auctionPeriod: {
            startDate: "",
        },
        items: [
            {
                unitValue: {
                    currency: "UAH",
                    amount: 1,
                    valueAddedTaxIncluded: false,
                },
                description: {
                    uk_UA: "",
                },
                classification: {
                    scheme: "CAV",
                    //description: {
                    //uk_UA: "",
                    //},
                    id: "",
                },
                additionalClassifications: [
                    {
                        scheme: "CPVS",
                        id: "QB49-3",
                    },
                    {
                        scheme: "timberSortment",
                        id: "",
                    },
                    {
                        scheme: "timberSpecies",
                        id: "",
                    },
                    {
                        scheme: "timberClass",
                        id: "",
                    },
                    {
                        scheme: "timberStorage",
                        id: "",
                    },
                    {
                        scheme: "timberDiameter",
                        id: "",
                    },
                    {
                        scheme: "timberLength",
                        id: "1,5 - 99,9",
                    },
                    {
                        scheme: "timberProductionYear",
                        id: "",
                    },
                    {
                        scheme: "timberProductionQuarter",
                        id: "",
                    },
                ],
                unit: {
                    //name: {
                    //uk_UA: "штуки",
                    //},
                    code: "MTQ",
                },
                quantity: 1,
                address: {
                    addressID: {
                        scheme: "koatuu",
                        id: "",
                    },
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
                },
            },
        ],
        documents: [],
    };

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);

    const [formdataerrs, setFormdataerrs] = React.useReducer(enhancedReducer, initialState);

    React.useEffect(() => {
        if (Object.keys(props.dataforedit).length > 0) {
            console.log("DATA FOR EDIT IS");
            console.log(props.dataforedit);

            var tmpdata = props.dataforedit;

            Object.keys(tmpdata.items).map((index) => {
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
            });

            tmpdata.sellingEntity = props.config.PROUSERINFO;

            setFormdata(tmpdata);
        }
    }, [props.dataforedit]);

    React.useEffect(() => {
        console.log("FORMDATA IS");
        console.log(formdata);
    }, [formdata]);

    React.useEffect(() => {
        console.log(formdataerrs);
    }, [formdataerrs]);

    const handleChange = React.useCallback(({ target: { value, name, type } }) => {
        const updatePath = name.split(".");

        console.log([updatePath, value]);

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

        if (
            updatePath[0] == "value" ||
            updatePath[0] == "guarantee" ||
            updatePath[0] == "minimalStep" ||
            updatePath[0] == "registrationFee" ||
            updatePath[2] == "quantity" ||
            updatePath[2] == "amount" ||
            updatePath[1] == "discountPercent" ||
            updatePath[2] == "unitValue"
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
        var url = "/api/cdb3/procedures/drafts";

        if (props.draftid != 0) {
            var method = "PATCH";
            var url = "/api/cdb3/procedures/drafts/" + props.draftid;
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
        var url = "/api/cdb3/procedures";

        if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
            var method = "PATCH";
            var url = "/api/cdb3/procedures/" + props.id;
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
                                    //const updatePath = one.item.split(".");
                                    //if (updatePath.length === 1) {
                                    //const [key] = updatePath;
                                    //setFormdataerrs({
                                    //[key]: one.msg,
                                    //});
                                    //}
                                    //if (updatePath.length === 2) {
                                    //setFormdataerrs({
                                    //_path: updatePath,
                                    //_value: one.msg,
                                    //});
                                    //}
                                }
                            }
                        } else {
                            console.log(res);

                            if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
                                alert("Процедуру успішно оновлено в ЦБД");
                                window.location = "/site/cdb3/" + props.id;
                            } else {
                                alert("Процедуру успішно опубліковано в ЦБД");
                                window.location = "/site/cdb3/" + res.data.id;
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
                    <Typography component="h1" variant="h5">
                        Створення аукціону
                    </Typography>
                    <Chip
                        icon={<InfoIcon />}
                        label="Увага! Перед створенням аукціону перевірте відповідність області новому формату у Ваших контактних даних"
                        //onDelete={handleDelete}
                        color="secondary"
                        variant="outlined"
                    />
                    {(formstep == "main" && (
                        <MainFormTimber
                            setFormdata={setFormdata}
                            setFormStep={setFormStep}
                            formdata={formdata}
                            handleChange={handleChange}
                            config={props.config}
                            formdataerrs={formdataerrs}
                            setFormdataerrs={setFormdataerrs}
                        />
                    )) ||
                        (formstep == "item" && (
                            <ItemFormTimber
                                setFormStep={setFormStep}
                                setFormdata={setFormdata}
                                formdata={formdata}
                                handleChange={handleChange}
                                config={props.config}
                                initialState={initialState}
                                formdataerrs={formdataerrs}
                                setFormdataerrs={setFormdataerrs}
                                setDisabledBtn={setDisabledBtn}
                            />
                        )) ||
                        (formstep == "docs" && (
                            <DocFormTimber
                                setDisabledBtn={setDisabledBtn}
                                setFormStep={setFormStep}
                                formdata={formdata}
                                setFormdata={setFormdata}
                                config={props.config}
                            />
                        )) ||
                        (formstep == "preview" && <PreView setFormStep={setFormStep} config={props.config} />)}
                </Grid>
                <Grid item xs={3}>
                    <AuctionFormActions
                        disabledBtn={disabledBtn}
                        handleSave={handleSave}
                        handleSaveDraft={handleSaveDraft}
                        formstep={formstep}
                        setFormStep={setFormStep}
                        config={props.config}
                        formdata={formdata}
                        draftid={props.draftid}
                    />
                </Grid>
            </Grid>
        </Container>
    );
}
