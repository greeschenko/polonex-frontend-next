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

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import ROFCurrentTenant from "./ROFCurrentTenant.js";
import ROFDecisions from "./ROFDecisions.js";
import ROFDocs from "./ROFDocs.js";
import ROFGoverner from "./ROFGoverner.js";
import ROFItems from "./ROFItems.js";
import ROFMain from "./ROFMain.js";
import ROFPropertyOwner from "./ROFPropertyOwner.js";
import ROFRules from "./ROFRules.js";
import ROFSellingEntity from "./ROFSellingEntity.js";
import AssetsStepper from "./AssetsStepper.js";

import AssetsFormOrg from "./AssetsFormOrg.js";
import AssetsFormDocs from "./AssetsFormDocs.js";
import AssetsFormItem from "./AssetsFormItem.js";
import AssetsFormMain from "./AssetsFormMain.js";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0",
    },
    btn: {
        marginBottom: "1em",
    },
}));

const relatedOrganizationsList = {
    propertyOwner: "Балансоутримувач",
    sellingEntity: "Орендодавець",
    governer: "Керуюча організація",
    currentTenant: "Чинний орендар",
};

const ua_identifiersList = {
    "UA-EDR": {
        country: "Ukraine",
        legalNameEn: "EDRPOU",
        legalNameUa: "ЄДРПОУ",
        pattern: "[0-9]{8}$",
    },
    /*"UA-IPN": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН",
        pattern: "[0-9]{10}$",
    },
    "UA-PASSPORT": {
        country: "Ukraine",
        legalNameEn: "Passport",
        legalNameUa: "Паспорт",
        pattern: "[А-ЯA-Z]{2}[0-9]{6}$",
    },
    "UA-ID-CARD": {
        country: "Ukraine",
        legalNameEn: "ID Card",
        legalNameUa: "ID-карта",
        pattern: "[0-9]{9}$",
    },*/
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

function validatePresentationUrls(formdata) {
    if (formdata.presentationUrl && !/^https?:\/\//.test(formdata.presentationUrl)) {
        alert("Презентація обʼєкта: URL має починатися з http:// або https://");
        return false;
    }
    if (formdata.presentationUrlEN && !/^https?:\/\//.test(formdata.presentationUrlEN)) {
        alert("Англомовна презентація об'єкта: URL має починатися з http:// або https://");
        return false;
    }
    return true;
}

function stripEmptyPresentationUrls(data) {
    if (!data.presentationUrl) delete data.presentationUrl;
    if (!data.presentationUrlEN) delete data.presentationUrlEN;
    return data;
}

export default function AssetsForm(props) {
    const classes = useStyles();

    const [objtype, setObjType] = React.useState(null);
    const [formstep, setFormStep] = React.useState("main");

    const [selectedDate, setSelectedDate] = React.useState(null);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    const initialState = {
        title: {
            uk_UA: "",
            en_US: "",
        },
        description: {
            uk_UA: "",
            en_US: "",
        },
        presentationUrl: "",
        presentationUrlEN: "",
        ownershipType: "state",
        decisions: [
            {
                decisionTitle: "",
                decisionNumber: "",
                decisionDate: "",
                decisionOf: "asset",
            },
        ],
        assetHolder: {
            name: {
                uk_UA: "",
                en_US: "",
            },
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
        assetCustodian: {
            name: {
                uk_UA: "",
                en_US: "",
            },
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
        documents: [],
        assetItems: [
            {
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
                        scheme: "dm",
                        id: "",
                    },
                ],
                unit: {
                    //name: {
                    //uk_UA: "штуки",
                    //},
                    code: "",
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
                registrationDetails: {
                    registrationStatus: "",
                    registrationID: "",
                    registrationDate: "",
                },
                location: {
                    latitude: "",
                    longitude: "",
                    elevation: "",
                },
                //basicSellItemTypea: "",
                itemProps: {
                    landArea: 0,
                    cadastralNumber: "",
                    ownershipType: "",
                    encumbrances: "",
                    jointOwnership: "",
                    utilitiesAvailability: "",
                    landIntendedUse: "",
                    totalBuildingArea: 0,
                    totalObjectArea: 0,
                    usableArea: 0,
                    locationInBuilding: "",
                    floors: "",
                    generalCondition: "",
                    powerSupplyCapacity: 0,
                    powerSupplyClass: "",
                    serviceElectricity: null,
                    serviceWater: null,
                    serviceSewerage: null,
                    serviceGas: null,
                    serviceCentralHeating: null,
                    serviceAutonomousHeating: null,
                    serviceHeatingCounter: null,
                    serviceVentilation: null,
                    serviceAirConditioning: null,
                    servicePhone: null,
                    serviceTV: null,
                    serviceInternet: null,
                    serviceElevator: null,
                    serviceSecurityAlarm: null,
                    serviceFireAlarm: null,
                    servicesDescription: "",
                    servicesAccounting: "",
                    landTax: "",
                    constructionYear: 2000,
                    constructionTechnology: "",
                    livingArea: 0,
                    kitchenArea: 0,
                    quantityAndNomenclature: "", //	string
                    workplacesQuantity: 0, //	integer($int64)
                    buildingsInformation: "", //	string
                    landPlotInformation: "", //	string
                    mainObligations: "", //	string
                    landProps: {
                        landArea: 0,
                        cadastralNumber: "",
                        ownershipType: "",
                        encumbrances: "",
                        jointOwnership: "",
                        utilitiesAvailability: "",
                        landIntendedUse: "",
                    },
                    leaseApproverWebsite: "", // string($uri)
                    brand: "",
                    model: "",
                    productionYear: 2000,
                    engineCapacity: 0,
                    fuelType: "",
                    transmission: "",
                    kilometrage: 0,
                    configuration: "",
                    damagedDescription: "",
                    damagePresence: null,
                    color: "",
                    identificationNumber: "",
                    condition: "",
                },
            },
        ],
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

            const tmpdata = props.dataforedit;
            //const tmpdata = Object.assign(initialState, props.dataforedit);

            Object.keys(tmpdata.assetItems).map((index) => {
                if (tmpdata.assetItems[index].placing == undefined) {
                    tmpdata.assetItems[index].placing = {
                        location: {},
                    };
                }

                if (tmpdata.assetItems[index].placing.address == undefined) {
                    tmpdata.assetItems[index].placing.address = {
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

                if (tmpdata.assetItems[index].placing.address.streetAddress == undefined) {
                    tmpdata.assetItems[index].placing.address.streetAddress = {
                        uk_UA: "",
                    };
                }
                if (tmpdata.assetItems[index].placing.address.locality == undefined) {
                    tmpdata.assetItems[index].placing.address.locality = {
                        uk_UA: "",
                    };
                }
                if (tmpdata.assetItems[index].placing.address.region == undefined) {
                    tmpdata.assetItems[index].placing.address.region = {
                        uk_UA: "",
                    };
                }

                if (index != 0) {
                    const sorsitem = initialState.assetItems[0];
                    const name = "assetItems";
                    const updatePath = name.split(".");

                    const [key] = updatePath;

                    setFormdataerrs({
                        [key]: formdataerrs.assetItems.concat(sorsitem),
                    });
                }
            });

            setFormdata(tmpdata);
        } else {
            /*const name = "relatedOrganizations.propertyOwner";
            const updatePath = name.split(".");
            setFormdata({
                _path: updatePath,
                _value: props.config.PROUSERINFO,
            });*/

            const name1 = "assetCustodian";
            const updatePath1 = name1.split(".");
            setFormdata({
                _path: updatePath1,
                _value: props.config.PROUSERINFO,
            });
        }
    }, [props.dataforedit]);

    React.useEffect(() => {
        console.log("FORMDATA IS");
        console.log(formdata);
    }, [formdata]);

    React.useEffect(() => {
        if (objtype != null) {
            console.log("OBJTYPE IS");
            console.log(objtype);
        }
    }, [objtype]);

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
        console.log("UPDATEVALUE");
        console.log(value);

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
            updatePath[3] == "powerSupplyCapacity" ||
            updatePath[3] == "engineCapacity" ||
            updatePath[3] == "kilometrage" ||
            updatePath[3] == "productionYear" ||
            updatePath[3] == "workplacesQuantity" ||
            updatePath[3] == "constructionYear" ||
            updatePath[3] == "livingArea" ||
            updatePath[3] == "kitchenArea" ||
            updatePath[3] == "landArea" ||
            updatePath[4] == "landArea" ||
            updatePath[3] == "value"
        ) {
            value = Number(value);
        }

        if (updatePath[1] == "intendedUse") {
            value = [value];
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
        if (!validatePresentationUrls(formdata)) return false;
        var method = "POST";
        var url = "/api/cdb3/registerasset/drafts";

        if (props.draftid != 0) {
            var method = "PATCH";
            var url = "/api/cdb3/registerasset/drafts/" + props.draftid;
        }

        props.setOpenLoader(true);

        var senddata = JSON.parse(JSON.stringify(formdata));
        stripEmptyPresentationUrls(senddata);

        fetch(url, {
            method: method,
            body: JSON.stringify(senddata),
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
                    props.setOpenLoader(false);
                }
            },
            function (error) {
                alert(error.message); //=> String
            }
        );
    }

    const classMap = {
        "04": "RealEstateProps",
        "05": "JointPropertyComplexProps",
        "06": "LandProps",
        34: "VehicleProps",
        "07121000-3": "RealEstateProps",
        "07122000-0": "JointPropertyComplexProps",
        "07123000-7": "LandProps",
        "07126000-8": "VehicleProps",
        "07221000-4": "RealEstateProps",
        "07222000-1": "JointPropertyComplexProps",
        "07223000-8": "LandProps",
        "07226000-9": "VehicleProps",
    };

    const getItemType = (c) => {
        var res = "";
        //var c = props.formdata.items[index].classification.id;
        var c2 = c.substr(0, 2);

        if (classMap[c2] != undefined) {
            res = classMap[c2];
        } else if (classMap[c] != undefined) {
            res = classMap[c];
        }

        console.log([res, props.formdata]);

        return res;
    };

    function handleSave(e) {
        e.preventDefault();
        if (!validatePresentationUrls(formdata)) return false;
        var method = "POST";
        var url = "/api/cdb3/registerasset";

        if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
            var method = "PATCH";
            var url = "/api/cdb3/registerasset/update/" + props.id;
        }

        /*if (getItemType(formdata.assetItems[0].classification.id) == "RealEstateProps") {
            var fileexistmsg = "";
            var fileexist = false;

            Object.keys(formdata.documents).map((index) => {
                if (formdata.documents[index].documentType == "illustration") {
                    fileexist = true;
                }
            });

            if (!fileexist) {
                fileexistmsg += " Документи з типом 'Ілюстрації' обовʼязкові до завантаження";
            }

            if (fileexistmsg != "") {
                alert(fileexistmsg);

                return false;
            }
        }*/

        props.setOpenLoader(true);

        var senddata = JSON.parse(JSON.stringify(formdata));
        stripEmptyPresentationUrls(senddata);

        fetch(url, {
            method: method,
            body: JSON.stringify(senddata),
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
                            console.log("ERROR! ", res.errors);
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    if (
                                        one.msg ==
                                        '{"message": {"auctionPeriod": {"startDate": "Auction start date have not to be in weekend or holiday"}}}'
                                    ) {
                                        //setFormStep("main");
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
                                window.location = "/site/cdb3/registry/asset/" + props.id;
                            } else {
                                console.log(res);
                                alert("Обʼєкт успішно опубліковано в ЦБД");
                                window.location = "/site/cdb3/registry/asset/" + res.data.id;
                            }
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                    props.setOpenLoader(false);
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

    const copyFromPropertyOwner = (otype) => {
        var tmpdata = formdata.relatedOrganizations.propertyOwner;
        const name = "relatedOrganizations." + otype;
        const updatePath = name.split(".");
        setFormdata({
            _path: updatePath,
            _value: tmpdata,
        });
        return false;
    };

    const copyFromSellingEntity = (otype) => {
        var tmpdata = formdata.relatedOrganizations.sellingEntity;
        const name = "relatedOrganizations." + otype;
        const updatePath = name.split(".");
        setFormdata({
            _path: updatePath,
            _value: tmpdata,
        });
        return false;
    };

    return (
        <Container component="main" maxWidth="lg">
            <CssBaseline />
            <Grid container direction="row" spacing={4}>
                <Grid item xs={9}>
                    <Typography component="h1" variant="h5">
                        {Object.keys(props.dataforedit).length > 0 && props.draftid == 0
                            ? "Оновлення обʼєкта реєстра"
                            : "Створення обʼєкта реєстра"}
                    </Typography>
                    <div>
                        {(formstep == "main" && (
                            <AssetsFormMain
                                setFormStep={setFormStep}
                                formdata={formdata}
                                formdataerrs={formdataerrs}
                                handleChange={handleChange}
                                setFormdata={setFormdata}
                                setFormdataerrs={setFormdataerrs}
                                objtype={objtype}
                                setObjType={setObjType}
                                config={props.config}
                            />
                        )) ||
                            (formstep == "items" && (
                                <AssetsFormItem
                                    name="assetItems"
                                    nextStep="assetHolder"
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    objtype={objtype}
                                    initialState={initialState}
                                />
                            )) ||
                            (formstep == "assetHolder" && (
                                <AssetsFormOrg
                                    title="Інформація про балансоутримувача"
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    setFormStep={setFormStep}
                                    orgType="assetHolder"
                                    nextStep="assetCustodian"
                                    prevStep="items"
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                />
                            )) ||
                            (formstep == "assetCustodian" && (
                                <AssetsFormOrg
                                    title="Інформація про розпорядника об'єкта"
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    setFormStep={setFormStep}
                                    orgType="assetCustodian"
                                    nextStep="docs"
                                    prevStep="assetHolder"
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                />
                            )) ||
                            (formstep == "docs" && (
                                <AssetsFormDocs
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    config={props.config}
                                    isUpdate={Object.keys(props.dataforedit).length > 0 && props.draftid == 0}
                                />
                            ))}
                    </div>
                </Grid>
                <Grid item xs={3}>
                    <div>
                        <AssetsStepper formstep={formstep} setFormStep={setFormStep} />
                    </div>
                    <Btn
                        disabled={formstep == "docs" ? false : true}
                        variant="outlined"
                        color="primary"
                        fullWidth
                        className={classes.btn}
                        onClick={handleSaveDraft}
                    >
                        {props.draftid != 0 ? "Зберегти чернетку" : "Зберегти як чернетку"}
                    </Btn>
                    {props.config.PROUSERWORKGROUP.leader_id == null ||
                    props.config.PROUSERWORKGROUP.leader_id == 0 ||
                    props.config.PROUSERWORKGROUP.is_leader == 1 ? (
                        <Btn
                            disabled={formstep == "docs" ? false : true}
                            onClick={handleSave}
                            variant="contained"
                            color="primary"
                            fullWidth
                            className={classes.btn}
                        >
                            Затвердити та опублікувати в ЦБД
                        </Btn>
                    ) : (
                        ""
                    )}
                </Grid>
            </Grid>
        </Container>
    );
}
