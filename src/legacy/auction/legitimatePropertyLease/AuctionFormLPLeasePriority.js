import React from "react";
import produce from "immer";
import { set, has } from "lodash";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import AuctionFormActions from "./AuctionFormActions.js";
import Typography from "@material-ui/core/Typography";

import DocForm from "./DocForm.js";
import MainFormPriority from "./MainFormPriority.js";
import ItemForm from "./ItemForm.js";

import RulesForm from "./RulesForm.js";
import OrgsForm from "./OrgsForm.js";

import AccountsForm from "../../components/AccountsForm.js";

import Chip from "@material-ui/core/Chip";
import InfoIcon from "@material-ui/icons/Info";

import MuiAlert from "@material-ui/lab/Alert";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0",
    },
    alert: {
        margin: "0.5em 0",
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
        sellingMethod: "legitimatePropertyLease-priorityEnglish",
        martialLawDisclaimer: true,
        registryId: "",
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
        relatedOrganizations: {
            propertyOwner: {
                name: {
                    uk_UA: "",
                },
                identifier: {
                    scheme: "",
                    legalName: {
                        uk_UA: "",
                    },
                    id: "",
                },
                address: {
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
                contactPoint: {
                    name: {
                        uk_UA: "",
                    },
                    email: "",
                    telephone: "",
                    url: "",
                },
                representativeInfo: "",
            },
            sellingEntity: {
                name: {
                    uk_UA: "",
                },
                identifier: {
                    scheme: "",
                    legalName: {
                        uk_UA: "",
                    },
                    id: "",
                },
                address: {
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
                contactPoint: {
                    name: {
                        uk_UA: "",
                    },
                    email: "",
                    telephone: "",
                    url: "",
                },
                representativeInfo: "",
            },
            currentTenants: [
                {
                    name: {
                        uk_UA: "",
                    },
                    identifier: {
                        scheme: "",
                        legalName: {
                            uk_UA: "",
                        },
                        id: "",
                    },
                    address: {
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
                    contactPoint: {
                        name: {
                            uk_UA: "",
                        },
                        email: "",
                        telephone: "",
                        url: "",
                    },
                    representativeInfo: "",
                }
            ],
            ownershipType: "",
        },
        leaseRules: {
            schedule: {
                hoursBy: {
                    value: 0,
                    by: "",
                },
                daysBy: {
                    value: 0,
                    by: "",
                },
                period: [
                    {
                        startDate: "",
                        endDate: "",
                        weekdays: [
                            {
                                startTime: "",
                                endTime: "",
                                weekday: {
                                    uk_UA: "",
                                },
                            },
                        ],
                    },
                ],
                other: "",
            },
            intendedUse: [],
            intendedUseRestrictionMethod: "",
            intendedUseRestrictionDescription: "",
            additionalLeaseConditions: "",
            subleaseAllowed: false,
        },
        bankAccounts: [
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
                    },
                ],
                //holderType: "",
                //percent: 0,
            },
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
                    },
                ],
                //holderType: "",
                //percent: 0,
            },
            {
                accountType: "advancePayment",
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
                    },
                ],
                //holderType: "",
                //percent: 0,
            },
            {
                accountType: "lease",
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
                    },
                ],
                //holderType: "",
                //percent: 0,
            },
        ],
        x_additionalInformation: {
            uk_UA: "",
        },
        value: {
            currency: "UAH",
            valueAddedTaxIncluded: true,
            amount: 1,
        },
        valueAddedTaxCharged: false,
        calcOnBookValue: false,
        valuePeriod: "",
        leaseDuration: "",
        discount: {
            discount: false,
            previousAuctionValue: {
                currency: "UAH",
                amount: 1,
            },
            discountPercent: 1,
        },
        guarantee: {
            currency: "UAH",
            amount: 1,
        },
        registrationFee: {
            currency: "UAH",
            amount: 1,
        },
        minimalStep: {
            currency: "UAH",
            amount: 1,
        },
        currentTenantGuaranteeFee: {
            currency: "UAH",
            amount: 1,
        },
        minNumberOfQualifiedBids: 1,
        tenderAttempts: 1,
        items: [
            {
                title: {
                    uk_UA: "",
                },
                description: {
                    uk_UA: "",
                },
                classification: {
                    scheme: "CAV",
                    description: {},
                    id: "",
                },
                additionalClassification: {
                    scheme: "CPVS",
                    description: {},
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
                location: {
                    latitude: "",
                    longitude: "",
                    elevation: "",
                },
                registrationDetails: {
                    registrationStatus: "",
                    registrationID: "",
                    registrationDate: "",
                },
                itemType: "otherProperty",
                quantity: 1,
                unit: {
                    name: {},
                    code: "",
                },
                reProps: {
                    totalBuildingArea: 0,
                    totalObjectArea: 0,
                    usableArea: 0,
                    locationInBuilding: "",
                    floors: "",
                    generalCondition: "",
                    serviceElectricity: false,
                    powerSupplyCapacity: 0,
                    powerSupplyClass: "",
                    serviceWater: false,
                    serviceSewerage: false,
                    serviceGas: false,
                    serviceCentralHeating: false,
                    serviceAutonomousHeating: false,
                    serviceHeatingCounter: false,
                    serviceVentilation: false,
                    serviceAirConditioning: false,
                    servicePhone: false,
                    serviceTV: false,
                    serviceInternet: false,
                    serviceElevator: false,
                    serviceSecurityAlarm: false,
                    serviceFireAlarm: false,
                    servicesDescription: "",
                    servicesAccounting: "",
                    landTax: "",
                    constructionYear: 2000,
                    constructionTechnology: "",
                    livingArea: 0,
                    kitchenArea: 0,
                    landArea: 0,
                },
                vehicleProps: {
                    brand: "",
                    model: "",
                    productionYear: 2000,
                    engineCapacity: 0,
                    fuelType: "",
                    transmission: "",
                    kilometrage: 0,
                    configuration: "",
                    damagedDescription: "",
                    damagePresence: false,
                    color: "",
                    identificationNumber: "",
                    condition: "",
                },
                jpcProps: {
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
                },
            },
        ],
        auctionPeriod: {
            startDate: "",
        },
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

            Object.keys(tmpdata.bankAccounts).map((i) => {
                var name = "bankAccounts." + i;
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
                                    currency: "UAH",
                                },
                            ],
                        },
                    });
                }

                Object.keys(tmpdata.bankAccounts[i].accounts).map((j) => {
                    var name1 = "bankAccounts." + i + ".accounts." + j;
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
                                currency: "UAH",
                            },
                        });
                    }

                    var tmpList = [];
                    Object.keys(tmpdata.bankAccounts[i].accounts[j].accountIdentifications).map((jj) => {
                        if (tmpdata.bankAccounts[i].accounts[j].accountIdentifications[jj].scheme == "UA-EDR") {
                            tmpList[0] = tmpdata.bankAccounts[i].accounts[j].accountIdentifications[jj];
                        } else if (tmpdata.bankAccounts[i].accounts[j].accountIdentifications[jj].scheme == "UA-MFO") {
                            tmpList[1] = tmpdata.bankAccounts[i].accounts[j].accountIdentifications[jj];
                        } else if (tmpdata.bankAccounts[i].accounts[j].accountIdentifications[jj].scheme == "UA-accountNumber") {
                            tmpList[2] = tmpdata.bankAccounts[i].accounts[j].accountIdentifications[jj];
                        } else if (tmpdata.bankAccounts[i].accounts[j].accountIdentifications[jj].scheme == "UA-IBAN") {
                            tmpList[3] = tmpdata.bankAccounts[i].accounts[j].accountIdentifications[jj];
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
                    tmpdata.bankAccounts[i].accounts[j].accountIdentifications = tmpList;
                });
            });

            tmpdata.sellingEntity = props.config.PROUSERINFO;

            var tmpcurrentTenants = [];

            if (tmpdata.relatedOrganizations.currentTenants == undefined || tmpdata.relatedOrganizations.currentTenants[0] == undefined) {
                console.log("QQQQQQQA", initialState.relatedOrganizations.currentTenants[0]);
                tmpcurrentTenants[0] = initialState.relatedOrganizations.currentTenants[0];
                tmpdata.relatedOrganizations.currentTenants = tmpcurrentTenants;
            }

            if (tmpdata.leaseRules.schedule == undefined || Object.keys(tmpdata.leaseRules.schedule).length === 0) {
                tmpdata.leaseRules.schedule = {
                    hoursBy: {
                        value: 0,
                        by: "",
                    },
                    daysBy: {
                        value: 0,
                        by: "",
                    },
                    period: [
                        {
                            startDate: "",
                            endDate: "",
                            weekdays: [
                                {
                                    startTime: "",
                                    endTime: "",
                                    weekday: {
                                        uk_UA: "",
                                    },
                                },
                            ],
                        },
                    ],
                    other: "",
                };
            }

            if (tmpdata.leaseRules.schedule.period == undefined) {
                tmpdata.leaseRules.schedule.period = [
                    {
                        startDate: "",
                        endDate: "",
                        weekdays: [
                            {
                                startTime: "",
                                endTime: "",
                                weekday: {
                                    uk_UA: "",
                                },
                            },
                        ],
                    },
                ];
            }

            Object.keys(tmpdata.leaseRules.schedule.period).map((index) => {
                if (tmpdata.leaseRules.schedule.period[index].weekdays == undefined) {
                    tmpdata.leaseRules.schedule.period[index].weekdays = [
                        {
                            startTime: "",
                            endTime: "",
                            weekday: {
                                uk_UA: "",
                            },
                        },
                    ];
                }
            });

            setFormdata(tmpdata);

            Object.keys(props.dataforedit.items).map((index) => {
                const sorsitem = initialState.items[0];
                const name = "items";
                const updatePath = name.split(".");

                const [key] = updatePath;

                if (index != 0) {
                    setFormdataerrs({
                        [key]: formdataerrs.items.concat(sorsitem),
                    });
                }
            });
        }
    }, [props.dataforedit]);

    React.useEffect(() => {
        if (Object.keys(props.dataforuse).length > 0) {
            console.log("DATA FOR USE IS");
            console.log(props.dataforuse);

            var name = "relatedOrganizations";
            var updatePath = name.split(".");
            setFormdata({
                _path: updatePath,
                _value: props.dataforuse.relatedOrganizations,
            });

            var tmpcurrentTenants = [];

            if (props.dataforuse.relatedOrganizations.currentTenants == undefined
                || props.dataforuse.relatedOrganizations.currentTenants[0] == undefined) {

                tmpcurrentTenants[0] = initialState.relatedOrganizations.currentTenants[0];

                var name = "relatedOrganizations.currentTenants";
                var updatePath = name.split(".");

                setFormdata({
                    _path: updatePath,
                    _value: tmpcurrentTenants,
                });
            }

            if (props.dataforuse.relatedOrganizations.currentTenant == undefined) {
                var name = "relatedOrganizations.currentTenant";
                var updatePath = name.split(".");
                setFormdata({
                    _path: updatePath,
                    _value: {
                        name: {
                            uk_UA: "",
                        },
                        identifier: {
                            scheme: "",
                            legalName: {
                                uk_UA: "",
                            },
                            id: "",
                        },
                        address: {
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
                        contactPoint: {
                            name: {
                                uk_UA: "",
                            },
                            email: "",
                            telephone: "",
                            url: "",
                        },
                        representativeInfo: "",
                    },
                });
            }

            name = "registryId";
            updatePath = name.split(".");
            setFormdata({
                _path: updatePath,
                _value: props.dataforuse._id,
            });

            name = "leaseRules";
            updatePath = name.split(".");
            setFormdata({
                _path: updatePath,
                _value: props.dataforuse.leaseRules,
            });

            /*name = "leaseRules.schedule";
            updatePath = name.split(".");
            setFormdata({
                _path: updatePath,
                _value: {},
            });*/

            Object.keys(props.dataforuse.registryObjectItems).map((index) => {
                var changelist = {};
                changelist["items." + index + ".title"] = props.dataforuse.registryObjectItems[index].basicInfo.title;
                changelist["items." + index + ".description"] = props.dataforuse.registryObjectItems[index].basicInfo.description;
                changelist["items." + index + ".classification"] = props.dataforuse.registryObjectItems[index].basicInfo.classification;
                changelist["items." + index + ".additionalClassification"] =
                    props.dataforuse.registryObjectItems[index].basicInfo.additionalClassification;
                if (props.dataforuse.registryObjectItems[index].placing) {
                    changelist["items." + index + ".address"] = props.dataforuse.registryObjectItems[index].placing.address;
                    changelist["items." + index + ".location"] = props.dataforuse.registryObjectItems[index].placing.location;
                }
                changelist["items." + index + ".itemType"] = props.dataforuse.registryObjectItems[index].itemType;

                var name = "items." + index + ".unit";
                var updatePath = name.split(".");

                setFormdata({
                    _path: updatePath,
                    _value: {
                        name: {},
                        code: "",
                    },
                });

                if (props.dataforuse.registryObjectItems[index].reProps) {
                    changelist["items." + index + ".reProps"] = props.dataforuse.registryObjectItems[index].reProps;
                    var name = "items." + index + ".quantity";
                    var updatePath = name.split(".");

                    setFormdata({
                        _path: updatePath,
                        _value: props.dataforuse.registryObjectItems[index].reProps.totalObjectArea,
                    });

                    var name = "items." + index + ".unit.code";
                    var updatePath = name.split(".");

                    setFormdata({
                        _path: updatePath,
                        _value: "MTK",
                    });
                }
                if (props.dataforuse.registryObjectItems[index].vehicleProps) {
                    changelist["items." + index + ".vehicleProps"] = props.dataforuse.registryObjectItems[index].vehicleProps;
                }
                if (props.dataforuse.registryObjectItems[index].jpcProps) {
                    changelist["items." + index + ".jpcProps"] = props.dataforuse.registryObjectItems[index].jpcProps;
                }

                Object.keys(changelist).map((i) => {
                    var name = i;
                    var updatePath = name.split(".");

                    setFormdata({
                        _path: updatePath,
                        _value: changelist[i],
                    });
                });

                var name = "items." + index + ".registrationDetails";
                var updatePath = name.split(".");

                setFormdata({
                    _path: updatePath,
                    _value: {
                        registrationStatus: "",
                        registrationID: "",
                        registrationDate: null,
                    },
                });
            });

            Object.keys(props.dataforuse.registryObjectItems).map((index) => {
                const sorsitem = initialState.items[0];
                const name = "items";
                const updatePath = name.split(".");

                const [key] = updatePath;

                if (index != 0) {
                    setFormdataerrs({
                        [key]: formdataerrs.items.concat(sorsitem),
                    });
                }
            });

            if (props.dataforuse.leaseRules.schedule == undefined || Object.keys(props.dataforuse.leaseRules.schedule).length === 0) {
                var name = "leaseRules.schedule";
                var updatePath = name.split(".");

                setFormdata({
                    _path: updatePath,
                    _value: {
                        hoursBy: {
                            value: 0,
                            by: "",
                        },
                        daysBy: {
                            value: 0,
                            by: "",
                        },
                        period: [
                            {
                                startDate: "",
                                endDate: "",
                                weekdays: [
                                    {
                                        startTime: "",
                                        endTime: "",
                                        weekday: {
                                            uk_UA: "",
                                        },
                                    },
                                ],
                            },
                        ],
                        other: "",
                    },
                });
            }

            console.log([
                formdata.leaseRules.schedule.period,
                Object.keys(formdata.leaseRules.schedule.period).length,
                Object.keys(formdata.leaseRules.schedule.period[0]).length,
            ]);

            if (
                formdata.leaseRules.schedule.period == undefined ||
                Object.keys(formdata.leaseRules.schedule.period).length == 0 ||
                (Object.keys(formdata.leaseRules.schedule.period).length == 1 &&
                    Object.keys(formdata.leaseRules.schedule.period[0]).length == 0)
            ) {
                var name = "leaseRules.schedule.period";
                var updatePath = name.split(".");

                setFormdata({
                    _path: updatePath,
                    _value: [
                        {
                            startDate: "",
                            endDate: "",
                            weekdays: [
                                {
                                    startTime: "",
                                    endTime: "",
                                    weekday: {
                                        uk_UA: "",
                                    },
                                },
                            ],
                        },
                    ],
                });
            }

            Object.keys(formdata.leaseRules.schedule.period).map((index) => {
                if (
                    formdata.leaseRules.schedule.period[index].weekdays == undefined ||
                    Object.keys(formdata.leaseRules.schedule.period[index].weekdays).length == 0
                ) {
                    var name = "leaseRules.schedule.period." + index + ".weekdays";
                    var updatePath = name.split(".");

                    setFormdata({
                        _path: updatePath,
                        _value: [
                            {
                                startTime: "",
                                endTime: "",
                                weekday: {
                                    uk_UA: "",
                                },
                            },
                        ],
                    });
                }
            });
        }
    }, [props.dataforuse]);

    React.useEffect(() => {
        console.log("FORMDATA IS");
        console.log(formdata);
    }, [formdata]);

    React.useEffect(() => {
        console.log("FORMDATAERRS IS");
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
            updatePath[2] == "percent" ||
            updatePath[3] == "percent" ||
            updatePath[3] == "totalBuildingArea" ||
            updatePath[3] == "totalObjectArea" ||
            updatePath[3] == "usableArea" ||
            updatePath[3] == "constructionYear" ||
            updatePath[3] == "livingArea" ||
            updatePath[3] == "kitchenArea" ||
            updatePath[3] == "landArea" ||
            updatePath[4] == "landArea" ||
            updatePath[3] == "powerSupplyCapacity" ||
            updatePath[3] == "productionYear" ||
            updatePath[3] == "engineCapacity" ||
            updatePath[3] == "kilometrage" ||
            updatePath[3] == "workplacesQuantity" ||
            updatePath[0] == "minNumberOfQualifiedBids" ||
            updatePath[0] == "tenderAttempts" ||
            updatePath[0] == "value" ||
            updatePath[3] == "value" ||
            updatePath[0] == "guarantee" ||
            updatePath[0] == "minimalStep" ||
            updatePath[0] == "registrationFee" ||
            updatePath[2] == "quantity" ||
            updatePath[1] == "amount" ||
            updatePath[2] == "amount" ||
            updatePath[3] == "amount" ||
            updatePath[4] == "amount" ||
            updatePath[5] == "amount" ||
            updatePath[1] == "discountPercent" ||
            updatePath[2] == "unitValue" ||
            updatePath[3] == "totalObjectArea" ||
            updatePath[3] == "totalBuildingArea" ||
            updatePath[3] == "usableArea" ||
            updatePath[3] == "powerSupplyCapacity"
        ) {
            value = Number(value);
        }

        // if we have to update nested nodes in the form object
        // use _path and _value to update them.
        if (updatePath.length > 1) {
            console.log("setform there");
            setFormdata({
                _path: updatePath,
                _value: value,
            });

            setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
        console.log("change data end");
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

        if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0 && !props.dataforedit.repeat) {
            var method = "PATCH";
            var url = "/api/cdb3/procedures/" + props.id;
        }

        var fileexistmsg = "";
        var fileexist = false;
        Object.keys(formdata.documents).map((index) => {
            if (formdata.documents[index].documentType == "illustration") {
                fileexist = true;
            }
        });

        if (!fileexist) {
            fileexistmsg += " Документи з типом 'Фотографічне зображення майна' обовʼязкові до завантаження";
        }

        var fileexist = false;
        Object.keys(formdata.documents).map((index) => {
            if (formdata.documents[index].documentType == "contractProforma") {
                fileexist = true;
            }
        });

        if (!fileexist) {
            fileexistmsg += " Документи з типом 'Проект договору оренди' обовʼязкові до завантаження";
        }

        if (formdata.items[0].itemType == "realEstate") {
            var fileexist = false;
            Object.keys(formdata.documents).map((index) => {
                if (formdata.documents[index].documentType == "x_itemPlan") {
                    fileexist = true;
                }
            });

            if (!fileexist) {
                fileexistmsg += " Документи з типом 'Поверховий план об'єкта або план поверха' обовʼязкові до завантаження";
            }
        }

        if (fileexistmsg != "") {
            alert(fileexistmsg);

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
                                    } else if (one.msg.indexOf("Auction start date have to be not earlier than") != -1) {
                                        setFormStep("main");
                                        const name = "auctionPeriod.startDate";
                                        const updatePath = name.split(".");
                                        const msgdata = JSON.parse(one.msg);
                                        const newmsg = msgdata.message.auctionPeriod.startDate.replace(
                                            "Auction start date have to be not earlier than",
                                            "Дата початку аукціону повинна бути не раніше ніж"
                                        );
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: newmsg,
                                        });
                                    } else if (one.msg.indexOf("System already has auctions in active status with registry object") != -1) {
                                        setFormStep("main");
                                        const name = "registryId";
                                        const updatePath = name.split(".");
                                        const msgdata = JSON.parse(one.msg);
                                        const newmsg = msgdata.message.procedure.replace(
                                            "System already has auctions in active status with registry object",
                                            "Система вже має аукціон з активним статусом з індифікатором обʼєкту"
                                        );
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: newmsg,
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

                            if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0 && !props.dataforedit.repeat) {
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
                    <MuiAlert className={classes.alert} severity="warning" elevation={0} variant="outlined">
                        Увага! Перед створенням аукціону перевірте відповідність області новому формату у Ваших контактних даних
                    </MuiAlert>
                    <MuiAlert className={classes.alert} severity="warning" elevation={0} variant="outlined">
                        Увага! Основна інформація в аукціон переноситься з об’єкту переліку. За потреби спочатку внесіть необхідні зміни до
                        об’єкту у переліку і вже після цього переходити до етапу публікації аукціону.
                    </MuiAlert>
                    {(formstep == "main" && (
                        <MainFormPriority
                            setFormdata={setFormdata}
                            setFormStep={setFormStep}
                            formdata={formdata}
                            handleChange={handleChange}
                            config={props.config}
                            formdataerrs={formdataerrs}
                            setFormdataerrs={setFormdataerrs}
                            isUpdate={Object.keys(props.dataforedit).length > 0 && props.draftid == 0 && !props.dataforedit.repeat}
                        />
                    )) ||
                        (formstep == "item" && (
                            <ItemForm
                                setFormStep={setFormStep}
                                setFormdata={setFormdata}
                                formdata={formdata}
                                handleChange={handleChange}
                                config={props.config}
                                initialState={initialState}
                                formdataerrs={formdataerrs}
                                setFormdataerrs={setFormdataerrs}
                                setDisabledBtn={setDisabledBtn}
                                disabled={
                                    !(
                                        (Object.keys(props.dataforedit).length > 0 && props.draftid == 0 && !props.dataforedit.repeat) ||
                                        props.draftid != 0
                                    )
                                }
                            />
                        )) ||
                        (formstep == "docs" && (
                            <DocForm
                                setDisabledBtn={setDisabledBtn}
                                setFormStep={setFormStep}
                                formdata={formdata}
                                setFormdata={setFormdata}
                                config={props.config}
                                isUpdate={
                                    (Object.keys(props.dataforedit).length > 0 && props.draftid == 0 && !props.dataforedit.repeat) ||
                                    props.draftid != 0
                                }
                            />
                        )) ||
                        (formstep == "rules" && (
                            <RulesForm
                                setDisabledBtn={setDisabledBtn}
                                setFormStep={setFormStep}
                                setFormdata={setFormdata}
                                setFormdataerrs={setFormdataerrs}
                                formdata={formdata}
                                formdataerrs={formdataerrs}
                                config={props.config}
                                handleChange={handleChange}
                                isUpdate={
                                    (Object.keys(props.dataforedit).length > 0 && props.draftid == 0 && !props.dataforedit.repeat) ||
                                    props.draftid != 0
                                }
                            />
                        )) ||
                        (formstep == "orgs" && (
                            <OrgsForm
                                setDisabledBtn={setDisabledBtn}
                                setFormStep={setFormStep}
                                setFormdata={setFormdata}
                                setFormdataerrs={setFormdataerrs}
                                formdata={formdata}
                                formdataerrs={formdataerrs}
                                config={props.config}
                                handleChange={handleChange}
                                isUpdate={
                                    (Object.keys(props.dataforedit).length > 0 && props.draftid == 0 && !props.dataforedit.repeat) ||
                                    props.draftid != 0
                                }
                            />
                        )) ||
                        (formstep == "accounts" && (
                            <AccountsForm
                                setFormdata={setFormdata}
                                setFormdataerrs={setFormdataerrs}
                                setDisabledBtn={setDisabledBtn}
                                setFormStep={setFormStep}
                                formdata={formdata}
                                formdataerrs={formdataerrs}
                                config={props.config}
                                handleChange={handleChange}
                                initialState={initialState}
                                prev="item"
                                next="rules"
                                accountTypeList={{
                                    registrationFee: {
                                        en_US: "Registration fee",
                                        uk_UA: "Реєстраційний внесок",
                                    },
                                    guarantee: {
                                        en_US: "Guarantee",
                                        uk_UA: "Гарантійний внесок",
                                    },
                                    organizer: {
                                        en_US: "Organizer",
                                        uk_UA: "Організатор",
                                    },
                                    advancePayment: {
                                        en_US: "Advance payment",
                                        uk_UA: "Авансовий внесок",
                                    },
                                    securityDeposit: {
                                        en_US: "Security deposit",
                                        uk_UA: "Забезпечувальний депозит",
                                    },
                                    improvementCompensation: {
                                        en_US: "Compensation for permanent improvements",
                                        uk_UA: "Компенсація невід’ємних поліпшень",
                                    },
                                    lease: {
                                        en_US: "Lease payments",
                                        uk_UA: "Орендні платежі",
                                    },
                                    other: {
                                        en_US: "Other payments",
                                        uk_UA: "Інші платежі",
                                    },
                                }}
                            />
                        ))}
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
