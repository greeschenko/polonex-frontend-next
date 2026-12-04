import React from "react";
import produce from "immer";
import { set, has } from "lodash";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import TextField from "@material-ui/core/TextField";

import Stepper from "./Stepper.js";
import FormDocs from "./FormDocs.js";
import FormMain from "./FormMain.js";
import FormCurrentTenant from "../announcement/FormCurrentTenant.js";

import Btn from "../../components/Btn.js";

import AccountsForm from "../announcement/AccountsForm.js";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0",
    },
    btn: {
        marginBottom: "1em",
    },
}));

function enhancedReducer(state, updateArg) {
    if (updateArg.constructor === Function) {
        return {
            ...state,
            ...updateArg(state),
        };
    }

    if (updateArg.constructor === Object) {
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

    const [formstep, setFormStep] = React.useState("main");

    const initialState = {
        title: {
            uk_UA: "",
        },
        description: {
            uk_UA: "",
        },
        presentationUrl: "",
        presentationUrlEN: "",
        pipelineMethod: "improvements_announcement",
        saleCondition: "yes",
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
            currentTenantGuaranteeFee: {
                currency: "UAH",
                amount: 0,
            },
            currentTenants: [
                {
                    name: { uk_UA: "" },
                    identifier: { scheme: "", legalName: { uk_UA: "" }, id: "" },
                    address: {
                        streetAddress: { uk_UA: "" },
                        locality: { uk_UA: "" },
                        region: { uk_UA: "" },
                        postalCode: "",
                        countryName: { uk_UA: "Україна" },
                        addressID: { scheme: "koatuu", name: { uk_UA: "" }, id: "" },
                    },
                    representativeInfo: "",
                    contract: {
                        currentContractTime: { dateFrom: "", dateTill: "", term: "" },
                        monthlyRentSum: { currency: "UAH", amount: 0 },
                        rentedArea: 0,
                    },
                    essentialImprovements: {
                        essentialCost: { currency: "UAH", amount: 0 },
                        improvementsTime: { dateFrom: "", dateTill: "", term: "" },
                        compensationTerms: "",
                        essentialConsent: "",
                        orderCost: "",
                    },
                },
            ],
            registrationFee: {
                currency: "UAH",
                amount: 0,
            },
            minimalStep: {
                currency: "UAH",
                amount: 0,
            },
            accessDetails: {
                uk_UA: "",
            },
            priorityRight: true,
            valueAddedTaxCharged: true,
            bankAccounts: [
                {
                    accountType: "guarantee",
                    accounts: [
                        {
                            bankName: { uk_UA: "" },
                            description: { uk_UA: "" },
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
                            paymentPurpose: { uk_UA: "" },
                        },
                    ],
                },
                {
                    accountType: "registrationFee",
                    accounts: [
                        {
                            bankName: { uk_UA: "" },
                            description: { uk_UA: "" },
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
                            paymentPurpose: { uk_UA: "" },
                        },
                    ],
                },
                {
                    accountType: "payment",
                    accounts: [
                        {
                            bankName: { uk_UA: "" },
                            description: { uk_UA: "" },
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
                            paymentPurpose: { uk_UA: "" },
                        },
                    ],
                },
                {
                    accountType: "improvementCompensation",
                    accounts: [
                        {
                            bankName: { uk_UA: "" },
                            description: { uk_UA: "" },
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
                            paymentPurpose: { uk_UA: "" },
                        },
                    ],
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
                decisionOf: "improvements_announcement",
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

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);

    const [formdataerrs, setFormdataerrs] = React.useReducer(enhancedReducer, initialState);

    React.useEffect(() => {
        if (Object.keys(props.dataforedit).length > 0) {
            console.log("DATA FOR EDIT IS");
            console.log(props.dataforedit);

            const tmpdata = props.dataforedit;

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
                                    bankName: { uk_UA: "" },
                                    description: { uk_UA: "" },
                                    accountIdentifications: [
                                        { scheme: "UA-EDR", id: "" },
                                        { scheme: "UA-MFO", id: "" },
                                        { scheme: "UA-accountNumber", id: "" },
                                        { scheme: "UA-IBAN", id: "" },
                                    ],
                                    paymentPurpose: { uk_UA: "" },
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
                                bankName: { uk_UA: "" },
                                description: { uk_UA: "" },
                                accountIdentifications: [
                                    { scheme: "UA-EDR", id: "" },
                                    { scheme: "UA-MFO", id: "" },
                                    { scheme: "UA-accountNumber", id: "" },
                                    { scheme: "UA-IBAN", id: "" },
                                ],
                                paymentPurpose: { uk_UA: "" },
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

            if (!tmpdata.initialProps.currentTenants || tmpdata.initialProps.currentTenants.length == 0) {
                tmpdata.initialProps.currentTenants = initialState.initialProps.currentTenants;
            }
            if (!tmpdata.initialProps.currentTenantGuaranteeFee) {
                tmpdata.initialProps.currentTenantGuaranteeFee = initialState.initialProps.currentTenantGuaranteeFee;
            }
            tmpdata.initialProps.priorityRight = true;

            setFormdata(tmpdata);
        } else {
            const name1 = "assetHolder";
            const updatePath1 = name1.split(".");
            setFormdata({
                _path: updatePath1,
                _value: props.config.PROUSERINFO,
            });

            if (props.config.PROUSERINFO && props.config.PROUSERINFO.identifier) {
                setFormdata({
                    _path: "initialProps.currentTenants.0.identifier.scheme".split("."),
                    _value: props.config.PROUSERINFO.identifier.scheme || "",
                });
                setFormdata({
                    _path: "initialProps.currentTenants.0.identifier.id".split("."),
                    _value: props.config.PROUSERINFO.identifier.id || "",
                });
                setFormdata({
                    _path: "initialProps.currentTenants.0.identifier.legalName.uk_UA".split("."),
                    _value: props.config.PROUSERINFO.identifier.legalName?.uk_UA || "",
                });
                setFormdata({
                    _path: "initialProps.currentTenants.0.name.uk_UA".split("."),
                    _value: props.config.PROUSERINFO.identifier.legalName?.uk_UA || "",
                });
            }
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
                credentials: "same-origin",
            }).then(
                function (response) {
                    if (response.status === 200) {
                        response.json().then(function (res) {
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
                function (error) {
                    alert(error.message);
                }
            );
        }
    }, [formdata]);

    const handleChange = React.useCallback(({ target: { value, name, type } }) => {
        const updatePath = name.split(".");

        if (type === "checkbox") {
            if (updatePath.length === 1) {
                setFormdata((prevState) => ({
                    [name]: !prevState[name],
                }));
            }

            return;
        }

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
            updatePath[3] == "dutchStepQuantity" ||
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
            updatePath[3] == "value" ||
            name == "initialProps.currentTenantGuaranteeFee.amount" ||
            name == "initialProps.currentTenants.0.contract.rentedArea" ||
            name == "initialProps.currentTenants.0.contract.monthlyRentSum.amount" ||
            name == "initialProps.currentTenants.0.essentialImprovements.essentialCost.amount"
        ) {
            value = Number(value);
        }

        if (updatePath[1] == "value") {
            const name = "initialProps.guarantee.amount";
            const updatePath = name.split(".");

            setFormdata({
                _path: updatePath,
                _value: Number((value * 0.2).toFixed(2)),
            });
        }

        if (name.startsWith("extraSpecs.1.periods.0.duration.0.")) {
            var suffix = name.substring("extraSpecs.1".length);
            for (var idx = 2; idx <= 5; idx++) {
                var copyPath = ("extraSpecs." + idx + suffix).split(".");
                setFormdata({ _path: copyPath, _value: value });
                setFormdataerrs({ _path: copyPath, _value: "" });
            }
        }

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
        var url = "/api/cdb3/jobber/improvements_announcements/drafts";

        if (props.draftid != 0) {
            var method = "PATCH";
            var url = "/api/cdb3/jobber/improvements_announcements/drafts/" + props.draftid;
        }

        props.setOpenLoader(true);

        var senddata = JSON.parse(JSON.stringify(formdata));
        stripEmptyPresentationUrls(senddata);
        if (senddata.initialProps.currentTenants && senddata.initialProps.currentTenants.length > 0) {
            delete senddata.initialProps.currentTenants[0].name;
            delete senddata.initialProps.currentTenants[0].address.addressID.name;

            var dateFrom = senddata.initialProps.currentTenants[0].contract.currentContractTime.dateFrom;
            var dateTill = senddata.initialProps.currentTenants[0].contract.currentContractTime.dateTill;
            if (dateFrom && dateTill) {
                var from = new Date(dateFrom);
                var till = new Date(dateTill);
                var years = till.getFullYear() - from.getFullYear();
                var months = till.getMonth() - from.getMonth();
                if (months < 0) { years--; months += 12; }
                var duration = "P" + (years ? years + "Y" : "") + (months ? months + "M" : "");
                if (!years && !months) duration = "P0M";
                senddata.initialProps.currentTenants[0].contract.currentContractTime.term = duration;
            }
        }

        if (senddata.initialProps.extraSpecs) {
            senddata.initialProps.extraSpecs.forEach(function(spec) {
                delete spec.dutchStep;
            });
        }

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
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                    props.setOpenLoader(false);
                }
            },
            function (error) {
                alert(error.message);
            }
        );
    }

    function handleSave(e) {
        e.preventDefault();
        if (!validatePresentationUrls(formdata)) return false;
        var method = "POST";
        var url = "/api/cdb3/jobber/improvements_announcements";

        if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
            var method = "PATCH";
            var url = "/api/cdb3/jobber/improvements_announcements/update/" + props.id;
        }

        var docConstruction = false;
        Object.keys(formdata.documents).map((index) => {
            if (formdata.documents[index].documentType == "constructionExpertise") {
                docConstruction = true;
            }
        });
        if (!docConstruction) {
            alert("Документ 'Висновок будівельної експертизи' обовʼязковий до завантаження");
            return false;
        }

        props.setOpenLoader(true);

        var senddata = JSON.parse(JSON.stringify(formdata));
        stripEmptyPresentationUrls(senddata);
        if (senddata.initialProps.currentTenants && senddata.initialProps.currentTenants.length > 0) {
            delete senddata.initialProps.currentTenants[0].name;
            delete senddata.initialProps.currentTenants[0].address.addressID.name;

            var dateFrom = senddata.initialProps.currentTenants[0].contract.currentContractTime.dateFrom;
            var dateTill = senddata.initialProps.currentTenants[0].contract.currentContractTime.dateTill;
            if (dateFrom && dateTill) {
                var from = new Date(dateFrom);
                var till = new Date(dateTill);
                var years = till.getFullYear() - from.getFullYear();
                var months = till.getMonth() - from.getMonth();
                if (months < 0) { years--; months += 12; }
                var duration = "P" + (years ? years + "Y" : "") + (months ? months + "M" : "");
                if (!years && !months) duration = "P0M";
                senddata.initialProps.currentTenants[0].contract.currentContractTime.term = duration;
            }
        }

        if (senddata.initialProps.extraSpecs) {
            senddata.initialProps.extraSpecs.forEach(function(spec) {
                delete spec.dutchStep;
            });
        }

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
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    if (
                                        one.msg ==
                                        '{"message": {"auctionPeriod": {"startDate": "Auction start date have not to be in weekend or holiday"}}}'
                                    ) {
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
                                window.location = "/site/cdb3/jobber/improvements_announcements/" + (res.data.id || props.id);
                            } else {
                                console.log(res);
                                alert("Інформаційне повідомлення успішно опубліковано в ЦБД");
                                window.location = "/site/cdb3/jobber/improvements_announcements/" + (res.data.id || props.id);
                            }
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                    props.setOpenLoader(false);
                }
            },
            function (error) {
                alert(error.message);
            }
        );
    }

    return (
        <Container component="main" maxWidth="lg">
            <CssBaseline />
            <Grid container direction="row" spacing={4}>
                <Grid item xs={9}>
                    <Typography component="h1" variant="h5">
                        {Object.keys(props.dataforedit).length > 0 && props.draftid == 0
                            ? "Оновлення Інформаційного Повідомлення (Невід'ємні поліпшення)"
                            : "Створення Інформаційного Повідомлення (Невід'ємні поліпшення)"}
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
                                config={props.config}
                            />
                        )) ||
                            (formstep == "currentTenant" && (
                                <FormCurrentTenant
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    handleChange={handleChange}
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    config={props.config}
                                />
                            )) ||
                            (formstep == "accounts" && (
                                <AccountsForm
                                    setFormdata={setFormdata}
                                    setFormdataerrs={setFormdataerrs}
                                    setFormStep={setFormStep}
                                    formdata={formdata}
                                    formdataerrs={formdataerrs}
                                    config={props.config}
                                    handleChange={handleChange}
                                    initialState={initialState}
                                    prev="currentTenant"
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
