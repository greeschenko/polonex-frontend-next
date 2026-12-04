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
import MenuItem from "@material-ui/core/MenuItem";
import CloseIcon from "@material-ui/icons/Close";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import Stepper from "./Stepper.js";
import FormOrg from "./FormOrg.js";
import FormDocs from "./FormDocs.js";
import FormItem from "./FormItem.js";
import FormMain from "./FormMain.js";

import BtnSquare from "../../components/BtnSquare.js";
import Btn from "../../components/Btn.js";

import AccountsForm from "./AccountsForm.js";
//import AccountsForm from "../../components/AccountsForm.js";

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
        },
        description: {
            uk_UA: "",
        },
        presentationUrl: "",
        presentationUrlEN: "",
        pipelineMethod: "announcement",
        saleCondition: "no",
        documents: [],
        initialProps: {
            value: {
                currency: "UAH",
                amount: 0,
                valueAddedTaxIncluded: false,
            },
            guarantee: {
                currency: "UAH",
                amount: 0,
            },
            registrationFee: {
                currency: "UAH",
                amount: 0,
            },
            minimalStep: {
                currency: "UAH",
                amount: 0,
            },
            dutchStep: {
                dutchStepQuantity: 99,
                //dutchStepPercent: 1,
            },
            accessDetails: {
                uk_UA: "",
            },
            valueAddedTaxCharged: true,
            bankAccounts: [
                {
                    accountType: "guarantee",
                    accounts: [
                        {
                            bankName: {
                                uk_UA: "",
                            },
                            description: {
                                uk_UA: "",
                            },
                            accountIdentifications: [
                                { scheme: "UA-EDR", id: "" },
                                { scheme: "UA-MFO", id: "" },
                                { scheme: "UA-accountNumber", id: "" },
                                { scheme: "UA-IBAN", id: "" },
                            ],
                            currency: "UAH",
                            accountHolder: {
                                identifier: {
                                    scheme: "",
                                    legalName: { uk_UA: "" },
                                    id: "",
                                },
                            },
                            paymentPurpose: {
                                uk_UA: "",
                            },
                        },
                    ],
                    //holderType: "",
                    //percent: 0,
                },
                {
                    accountType: "registrationFee",
                    accounts: [
                        {
                            bankName: {
                                uk_UA: "",
                            },
                            description: {
                                uk_UA: "",
                            },
                            accountIdentifications: [
                                { scheme: "UA-EDR", id: "" },
                                { scheme: "UA-MFO", id: "" },
                                { scheme: "UA-accountNumber", id: "" },
                                { scheme: "UA-IBAN", id: "" },
                            ],
                            currency: "UAH",
                            accountHolder: {
                                identifier: {
                                    scheme: "",
                                    legalName: { uk_UA: "" },
                                    id: "",
                                },
                            },
                            paymentPurpose: {
                                uk_UA: "",
                            },
                        },
                    ],
                    //holderType: "",
                    //percent: 0,
                },
                {
                    accountType: "payment",
                    accounts: [
                        {
                            bankName: {
                                uk_UA: "",
                            },
                            description: {
                                uk_UA: "",
                            },
                            accountIdentifications: [
                                { scheme: "UA-EDR", id: "" },
                                { scheme: "UA-MFO", id: "" },
                                { scheme: "UA-accountNumber", id: "" },
                                { scheme: "UA-IBAN", id: "" },
                            ],
                            currency: "UAH",
                            accountHolder: {
                                identifier: {
                                    scheme: "",
                                    legalName: { uk_UA: "" },
                                    id: "",
                                },
                            },
                            paymentPurpose: {
                                uk_UA: "",
                            },
                        },
                    ],
                    //holderType: "",
                    //percent: 0,
                },
            ],
        },
        relatedEntities: [
            {
                _id: props.objectid,
                type: "asset",
                objectId: props.objectid2,
            },
        ],
        decisions: [
            {
                decisionTitle: "",
                decisionNumber: "",
                decisionDate: "",
                decisionOf: "announcement",
            },
        ],
        extraSpecs: [
            {
                periods: [
                    {
                        periodName: "auctionPeriod",
                        startDate: null,
                    },
                ],
            },
            {
                periods: [
                    {
                        periodName: "tenderPeriod",
                        duration: [
                            {
                                quantity: 3,
                                unit: "b_day",
                            },
                        ],
                    },
                ],
            },
            {
                periods: [
                    {
                        periodName: "tenderPeriod",
                        duration: [
                            {
                                quantity: 3,
                                unit: "b_day",
                            },
                        ],
                    },
                ],
                dutchStep: {
                    dutchStepQuantity: 99,
                },
            },
            {
                periods: [
                    {
                        periodName: "tenderPeriod",
                        duration: [
                            {
                                quantity: 3,
                                unit: "b_day",
                            },
                        ],
                    },
                ],
                dutchStep: {
                    dutchStepQuantity: 99,
                },
            },
        ],
        periods: null,
        _meta: {},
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

            Object.keys(tmpdata.initialProps.bankAccounts).map((i) => {
                var name = "initialProps.bankAccounts." + i;
                var updatePath = name.split(".");

                if (updatePath.length >= 2) {
                    setFormdataerrs({
                        _path: updatePath,
                        _value: {
                            accountType: "",
                            accounts: [
                                {
                                    bankName: {
                                        uk_UA: "",
                                    },
                                    description: {
                                        uk_UA: "",
                                    },
                                    accountIdentifications: [
                                        { scheme: "UA-EDR", id: "" },
                                        { scheme: "UA-MFO", id: "" },
                                        { scheme: "UA-accountNumber", id: "" },
                                        { scheme: "UA-IBAN", id: "" },
                                    ],
                                    paymentPurpose: {
                                        uk_UA: "",
                                    },
                                    currency: "UAH",
                                },
                            ],
                        },
                    });
                }

                Object.keys(tmpdata.initialProps.bankAccounts[i].accounts).map((j) => {
                    var name1 = "initialProps.bankAccounts." + i + ".accounts." + j;
                    var updatePath1 = name1.split(".");

                    if (updatePath.length >= 2) {
                        setFormdataerrs({
                            _path: updatePath1,
                            _value: {
                                bankName: {
                                    uk_UA: "",
                                },
                                description: {
                                    uk_UA: "",
                                },
                                accountIdentifications: [
                                    { scheme: "UA-EDR", id: "" },
                                    { scheme: "UA-MFO", id: "" },
                                    { scheme: "UA-accountNumber", id: "" },
                                    { scheme: "UA-IBAN", id: "" },
                                ],
                                paymentPurpose: {
                                    uk_UA: "",
                                },
                                currency: "UAH",
                            },
                        });
                    }

                    var tmpList = [];
                    Object.keys(tmpdata.initialProps.bankAccounts[i].accounts[j].accountIdentifications).map((jj) => {
                        if (tmpdata.initialProps.bankAccounts[i].accounts[j].accountIdentifications[jj].scheme == "UA-EDR") {
                            tmpList[0] = tmpdata.initialProps.bankAccounts[i].accounts[j].accountIdentifications[jj];
                        } else if (tmpdata.initialProps.bankAccounts[i].accounts[j].accountIdentifications[jj].scheme == "UA-MFO") {
                            tmpList[1] = tmpdata.initialProps.bankAccounts[i].accounts[j].accountIdentifications[jj];
                        } else if (
                            tmpdata.initialProps.bankAccounts[i].accounts[j].accountIdentifications[jj].scheme == "UA-accountNumber"
                        ) {
                            tmpList[2] = tmpdata.initialProps.bankAccounts[i].accounts[j].accountIdentifications[jj];
                        } else if (tmpdata.initialProps.bankAccounts[i].accounts[j].accountIdentifications[jj].scheme == "UA-IBAN") {
                            tmpList[3] = tmpdata.initialProps.bankAccounts[i].accounts[j].accountIdentifications[jj];
                        }
                    });
                    if (!tmpList[0]) {
                        tmpList[0] = { scheme: "UA-EDR", id: "" };
                    }
                    if (!tmpList[1]) {
                        tmpList[1] = { scheme: "UA-MFO", id: "" };
                    }
                    if (!tmpList[2]) {
                        tmpList[2] = { scheme: "UA-accountNumber", id: "" };
                    }
                    if (!tmpList[3]) {
                        tmpList[3] = { scheme: "UA-IBAN", id: "" };
                    }
                    tmpdata.initialProps.bankAccounts[i].accounts[j].accountIdentifications = tmpList;
                });
            });

            setFormdata(tmpdata);
        } else {
            /*const name = "relatedOrganizations.propertyOwner";
            const updatePath = name.split(".");
            setFormdata({
                _path: updatePath,
                _value: props.config.PROUSERINFO,
            });*/

            const name1 = "assetHolder";
            const updatePath1 = name1.split(".");
            setFormdata({
                _path: updatePath1,
                _value: props.config.PROUSERINFO,
            });
        }
    }, [props.dataforedit]);

    const assetPrefilled = React.useRef(false);

    React.useEffect(() => {
        console.log("FORMDATA IS");
        console.log(formdata);

        if (Object.keys(props.dataforedit).length == 0 && !assetPrefilled.current) {
            assetPrefilled.current = true;
            fetch("/api/cdb3/registerasset/one/" + props.objectid, {
                method: "GET",
                //body: JSON.stringify(formdata),
                //headers: {
                //"Content-Type": "application/json",
                //Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                //},
                credentials: "same-origin",
            }).then(
                function(response) {
                    if (response.status === 200) {
                        response.json().then(function(res) {
                            props.setOpenLoader(false);
                            if (res.errors != null) {
                                console.log(res.errors);
                            } else {
                                const name = "title.uk_UA";
                                const name1 = "description.uk_UA";

                                const updatePath = name.split(".");
                                const updatePath1 = name1.split(".");

                                setFormdata({
                                    _path: updatePath,
                                    _value: res.data.title.uk_UA,
                                });

                                setFormdata({
                                    _path: updatePath1,
                                    _value: res.data.description.uk_UA,
                                });

                                setFormdata({
                                    _path: "presentationUrl".split("."),
                                    _value: res.data.presentationUrl || "",
                                });

                                setFormdata({
                                    _path: "presentationUrlEN".split("."),
                                    _value: res.data.presentationUrlEN || "",
                                });
                            }
                        });
                    } else {
                        alert("ERROR: " + response.status + " - " + response.statusText);
                        props.setOpenLoader(false);
                    }
                },
                function(error) {
                    alert(error.message); //=> String
                }
            );
        }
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
            updatePath[1] == "dutchStepQuantity" ||
            updatePath[2] == "dutchStepQuantity" ||
            updatePath[0] == "minimalStep" ||
            updatePath[0] == "registrationFee" ||
            updatePath[2] == "quantity" ||
            updatePath[6] == "quantity" ||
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

        if (updatePath[1] == "value") {
            console.log("TEST TEST TEST");
            const name = "initialProps.guarantee.amount";

            const updatePath = name.split(".");

            setFormdata({
                _path: updatePath,
                _value: Number((value * 0.2).toFixed(2)),
            });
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
        var url = "/api/cdb3/jobber/announcements/drafts";

        if (props.draftid != 0) {
            var method = "PATCH";
            var url = "/api/cdb3/jobber/announcements/drafts/" + props.draftid;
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
                    props.setOpenLoader(false);
                }
            },
            function(error) {
                alert(error.message); //=> String
            }
        );
    }

    function handleSave(e) {
        e.preventDefault();
        if (!validatePresentationUrls(formdata)) return false;
        var method = "POST";
        var url = "/api/cdb3/jobber/announcements";

        if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
            var method = "PATCH";
            var url = "/api/cdb3/jobber/announcements/update/" + props.id;
        }

        /*var fileexistmsg = "";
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
                                        //setFormStep("main");
                                        const name = "auctionPeriod.startDate";
                                        const updatePath = name.split(".");
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: "Дата початку аукціону не має бути свʼятковим або вихідним днем",
                                        });
                                    } else if (one.msg.indexOf("documentType=illustration") != -1) {
                                        alert(
                                            "Необхідно завантажити документ з типом 'Ілюстрації' до повʼязаного обʼєкта при публікації інформаційного повідомлення"
                                        );
                                    } else if (one.msg.indexOf("Related asset should be in pending state") != -1) {
                                        alert("Неможливо опублікувати інформаційне повідомлення, поки по повʼязаному обʼєкту тривають аукціони.");
                                    } else if (one.msg.indexOf("must be greater than or equal to ") != -1) {
                                        setFormStep("main");
                                        const msgdata = JSON.parse(one.msg);
                                        const datestr = msgdata.message.extraSpecs[0].periods.startDate.replace(
                                            "must be greater than or equal to ",
                                            ""
                                        );
                                        const date = new Date(datestr);
                                        const dateres = date.toLocaleDateString("uk-UA") + " " + date.toLocaleTimeString("uk-UA");
                                        setFormdataerrs({
                                            _path: "extraSpecs.0.periods.0.startDate".split("."),
                                            _value: "Дата початку аукціону повинна бути більшою " + dateres,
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
                                alert("Інформаційне повідомлення успішно оновлено");
                                window.location = "/site/cdb3/jobber/announcement/" + props.id;
                            } else {
                                console.log(res);
                                alert("Інформаційне повідомлення успішно опубліковано в ЦБД");
                                window.location = "/site/cdb3/jobber/announcement/" + res.data.id;
                            }
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                    props.setOpenLoader(false);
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
                            ? "Оновлення інформаційного повідомлення"
                            : "Створення інформаційного повідомлення"}
                    </Typography>
                    <div>
                        {(formstep == "main" && (
                            <FormMain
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
                            (formstep == "accounts" && (
                                <AccountsForm
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    //setDisabledBtn={setDisabledBtn}
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    config={props.config}
                                    handleChange={handleChange}
                                    initialState={initialState}
                                    prev="main"
                                    next="docs"
                                    accountTypeList={{
                                        registrationFee: {
                                            en_US: "Registration fee",
                                            uk_UA: "Реєстраційний внесок",
                                        },
                                        guarantee: {
                                            en_US: "Guarantee",
                                            uk_UA: "Гарантійний внесок",
                                        },
                                        payment: {
                                            en_US: "Lot payments",
                                            uk_UA: "Плата за лот",
                                        },
                                    }}
                                />
                            )) ||
                            (formstep == "docs" && (
                                <FormDocs
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    config={props.config}
                                    isEdit={Object.keys(props.dataforedit).length > 0 && props.draftid == 0}
                                />
                            ))}
                    </div>
                </Grid>
                <Grid item xs={3}>
                    <div>
                        <Stepper formstep={formstep} setFormStep={setFormStep} />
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
