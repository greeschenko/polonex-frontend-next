import React from "react";
import produce from "immer";
import { set, has } from "lodash";
import { makeStyles } from "@material-ui/core/styles";
import { withStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import AuctionFormActions from "./AuctionFormActions.js";
import Typography from "@material-ui/core/Typography";

import MainForm from "./MainFormDutch.js";
import ItemForm from "./ItemForm.js";
import DocForm from "./DocForm.js";
import OrganizationEntity from "./OrganizationEntity.js";
import PreView from "../form/PreView.js";
import AccountsForm from "../../components/AccountsForm.js";
import ContactPointForm from "./ContactPointForm.js";

import Chip from "@material-ui/core/Chip";
import InfoIcon from "@material-ui/icons/Info";

import Dialog from "@material-ui/core/Dialog";
import MuiDialogTitle from "@material-ui/core/DialogTitle";
import MuiDialogContent from "@material-ui/core/DialogContent";
import MuiDialogActions from "@material-ui/core/DialogActions";
import Slide from "@material-ui/core/Slide";
import CloseIcon from "@material-ui/icons/Close";
import IconButton from "@material-ui/core/IconButton";

import TextField from "@material-ui/core/TextField";

import Btn from "../../components/Btn.js";

import SellingEntityForm from "./SellingEntityForm.js";

const styles = (theme) => ({
    root: {
        margin: 0,
        //padding: theme.spacing(2),
    },
    closeButton: {
        position: "absolute",
        right: theme.spacing(1),
        top: theme.spacing(1),
        color: theme.palette.grey[500],
    },
});

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const DialogTitle = withStyles(styles)((props) => {
    const { children, classes, onClose, ...other } = props;
    return (
        <MuiDialogTitle disableTypography className={classes.root} {...other}>
            <Typography variant="h6">{children}</Typography>
            {onClose ? (
                <IconButton aria-label="close" className={classes.closeButton} onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            ) : null}
        </MuiDialogTitle>
    );
});

const DialogContent = withStyles((theme) => ({
    root: {
        padding: theme.spacing(2),
    },
}))(MuiDialogContent);

const DialogActions = withStyles((theme) => ({
    root: {
        margin: 0,
        padding: theme.spacing(1),
    },
}))(MuiDialogActions);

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

    const [dialogopen, setDialogopen] = React.useState(false);
    const [cadnumber, setCadnumber] = React.useState("");

    const [formstep, setFormStep] = React.useState("main");
    const [disabledBtn, setDisabledBtn] = React.useState(true);

    function handleDialogClose(e) {
        setDialogopen(false);
    }

    /*{"bankAccount": "This field is required",
        "address": "This field is required",
        "additionalClassifications": {"0": {"id": {"id": "id should be one of [QB49-3] for the 'CPVS' scheme value"}}},
        "unitValue": "This field is required",
    */

    const initialState = {
        sellingMethod: "armaProperty-dutch",
        sellingEntity: props.config.PROUSERINFO,
        organizationEntity: {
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
                },
                email: "",
                telephone: "",
                faxNumber: "",
                url: "",
            },
            representativeInfo: "",
        },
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
        contactPoint: {
            name: {
                uk_UA: "",
            },
            email: "",
            telephone: "",
            faxNumber: "",
            url: "",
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
        ],
        x_documentRequirements: {
            uk_UA: "",
        },
        x_additionalInformation: {
            uk_UA: "",
        },
        value: {
            currency: "UAH",
            amount: 0,
            valueAddedTaxIncluded: true,
        },
        preparationValue: {
            currency: "UAH",
            amount: 0,
            valueAddedTaxIncluded: true,
        },
        //discount: {
        //    previousAuctionValue: {
        //        currency: "UAH",
        //        amount: 0,
        //        valueAddedTaxIncluded: true,
        //    },
        //    discountPercent: 0,
        //    discount: false,
        //},
        guarantee: {
            currency: "UAH",
            amount: 0,
        },
        registrationFee: {
            currency: "UAH",
            amount: 0,
        },
        dutchStep: {
            dutchStepQuantity: 99,
            dutchStepPercent: 1,
        },
        minimalStep: {
            currency: "UAH",
            amount: 0,
        },
        //minNumberOfQualifiedBids: 1,
        tenderAttempts: 1,
        items: [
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
                        scheme: "CPVS",
                        id: "",
                    },
                    //{
                    //scheme: "kvtspz",
                    //id: "",
                    //},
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
                /*additionalClassifications: [
                    {
                        scheme: "CPVS",
                        id: "",
                    },
                ],*/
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
        //previousAuctionId: "",
        auctionPeriod: {
            startDate: "",
        },
        isPerishable: false,
        valueAddedTaxCharged: false,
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
                if (tmpdata.items[index].additionalClassifications == undefined) {
                    tmpdata.items[index].additionalClassifications = [
                        {
                            scheme: "CPVS",
                            id: "",
                        }
                    ];
                };
            });

            setFormdataerrs({
                "sellingEntity": props.dataforedit.sellingEntity,
            });

            //tmpdata.sellingEntity = props.config.PROUSERINFO;

            setFormdata(tmpdata);

            var tmpitemserr = [];
            const name = "items";
            const updatePath = name.split(".");
            const [key] = updatePath;

            Object.keys(props.dataforedit.items).map((index) => {
                const name = "items." + index + ".itemProps";
                const updatePath = name.split(".");
                const sorsitem = initialState.items[0];
                const sorsitemitemProps = initialState.items[0].itemProps;

                tmpitemserr = tmpitemserr.concat(sorsitem);

                if (!props.dataforedit.items[index].itemProps) {
                    setFormdata({
                        _path: updatePath,
                        _value: sorsitemitemProps,
                    });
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

            setFormdataerrs({
                [key]: tmpitemserr,
            });
        } else {
            //setDialogopen(true);
        }
    }, [props.dataforedit]);

    React.useEffect(() => {
        console.log("FORMDATA IS");
        console.log(formdata);
        console.log("FORMDATAERRS IS");
        console.log(formdataerrs);
    }, [formdata]);

    React.useEffect(() => {
        console.log("FORMDATAERRS", formdataerrs);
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
            updatePath[1] == "dutchStepQuantity" ||
            updatePath[0] == "value" ||
            updatePath[0] == "guarantee" ||
            updatePath[0] == "minimalStep" ||
            updatePath[0] == "registrationFee" ||
            updatePath[2] == "quantity" ||
            updatePath[2] == "amount" ||
            updatePath[1] == "amount" ||
            updatePath[3] == "amount" ||
            updatePath[4] == "amount" ||
            updatePath[5] == "amount" ||
            updatePath[1] == "discountPercent" ||
            updatePath[2] == "unitValue" ||
            updatePath[3] == "landArea" ||
            updatePath[4] == "landArea" ||
            updatePath[3] == "totalBuildingArea" ||
            updatePath[3] == "totalObjectArea" ||
            updatePath[3] == "usableArea" ||
            updatePath[3] == "powerSupplyCapacity" ||
            updatePath[3] == "constructionYear" ||
            updatePath[3] == "livingArea" ||
            updatePath[3] == "kitchenArea" ||
            updatePath[3] == "workplacesQuantity" ||
            updatePath[3] == "productionYear" ||
            updatePath[3] == "engineCapacity" ||
            updatePath[3] == "kilometrage"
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
        var url = "/api/cdb3/procedures";

        if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0) {
            var method = "PATCH";
            var url = "/api/cdb3/procedures/" + props.id;

            /*var fileexistmsg = "";
            var fileexist = false;
            Object.keys(formdata.documents).map((index) => {
                if (
                    (formdata.documents[index].documentType == "clarifications" && !formdata.documents[index].id) ||
                    (formdata.documents[index].documentType == "clarifications" &&
                        formdata.documents[index].dateModified &&
                        formdata.dateModified < formdata.documents[index].dateModified)
                ) {
                    fileexist = true;
                }
            });
    
            if (!fileexist) {
                fileexistmsg +=
                    " Документ з типом 'Погодження змін до опису лоту. Опис причин редагування.' обовʼязковий до завантаження при кожному внесенні змін";
            }
    
            if (fileexistmsg != "") {
                alert(fileexistmsg);
    
                return false;
            }*/
        }

        var fileexistmsg = "";
        ///var fileexist = false;

        ///        Object.keys(formdata.documents).map((index) => {
        ///            if (formdata.documents[index].documentType == "illustration") {
        ///                fileexist = true;
        ///            }
        ///        });
        ///
        ///        if (!fileexist) {
        ///            fileexistmsg += " Документи з типом 'Фотографічні зображення земельної ділянки та ілюстрації' обовʼязкові до завантаження";
        ///        }

        //var fileexist = false;

        ///        Object.keys(formdata.documents).map((index) => {
        ///            if (formdata.documents[index].documentType == "technicalSpecifications") {
        ///                fileexist = true;
        ///            }
        ///        });

        ///if (!fileexist) {
        ///    fileexistmsg += " Документи з типом 'Технічні специфікації' обовʼязкові до завантаження";
        ///}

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
                                    } else if (one.msg.indexOf("At least one of item classificators must be in ('03', '15')") != -1) {
                                        alert("Для аукціонів з продажу майна що швидко псується допустимі тільки класифікатори з розділів 03 та 15");
                                        setFormStep("item");
                                    } else if (one.msg.indexOf("must be greater than or equal to ") != -1) {
                                        setFormStep("main");
                                        const name = "auctionPeriod.startDate";
                                        const updatePath = name.split(".");
                                        const msgdata = JSON.parse(one.msg);
                                        const datestr = msgdata.message["auctionPeriod.startDate"].replace(
                                            "must be greater than or equal to ",
                                            ""
                                        );
                                        var date = new Date(datestr);
                                        var dateres = date.toLocaleDateString("uk-UA") + " " + date.toLocaleTimeString("uk-UA");
                                        console.log("TEST DATE", datestr, dateres);
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: "Дата початку аукціону повинна бути більшою " + dateres,
                                        });
                                    } else if (one.msg.indexOf("must have 'unsuccessful' status") != -1) {
                                        setFormStep("main");
                                        const name = "previousAuctionId";
                                        const updatePath = name.split(".");
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: "Попередній аукціон має бути в статусі 'Аукціон не відбувся'",
                                        });
                                    } else if (one.msg.indexOf("must have 1 active bid") != -1) {
                                        setFormStep("main");
                                        const name = "previousAuctionId";
                                        const updatePath = name.split(".");
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: "Попередній аукціон має налічувати мінімум одну активну пропозицію",
                                        });
                                    } else if (one.msg.indexOf("document with documentType=illustration is required") != -1) {
                                        alert("Документ з типом 'Ілюстрація' обовʼязковий до завантаження");
                                    } else if (one.msg.indexOf('"additionalClassifications":"Cannot update for props type') != -1) {
                                        alert("Недопустиме значення додаткового класифікатора CVZU для обраного типу обʼєкта продажу");
                                        setFormStep("item");
                                    } else if (one.msg.indexOf("Rectification period is over") != -1) {
                                        alert("Період редагування закінчився");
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
                        <MainForm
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
                                next="contactPoint"
                                currencyList={["UAH", "USD", "EUR"]}
                                accountTypeList={{
                                    registrationFee: {
                                        en_US: "Registration fee",
                                        uk_UA: "Реєстраційний внесок",
                                    },
                                    guarantee: {
                                        en_US: "Guarantee",
                                        uk_UA: "Гарантійний внесок",
                                    },
                                    other: {
                                        en_US: "Other payments",
                                        uk_UA: "Інші платежі",
                                    },
                                    payment: {
                                        "en_US": "Lot payments",
                                        "uk_UA": "Плата за лот"
                                    },
                                }}
                            />
                        )) ||
                        (formstep == "contactPoint" && (
                            <ContactPointForm
                                setFormdata={setFormdata}
                                setFormStep={setFormStep}
                                formdata={formdata}
                                handleChange={handleChange}
                                config={props.config}
                                formdataerrs={formdataerrs}
                                setFormdataerrs={setFormdataerrs}
                                prev="accounts"
                                next="owner"
                            />
                        )) ||
                        (formstep == "owner" && (
                            <SellingEntityForm
                                setFormStep={setFormStep}
                                setFormdata={setFormdata}
                                formdata={formdata}
                                handleChange={handleChange}
                                config={props.config}
                                initialState={initialState}
                                formdataerrs={formdataerrs}
                                setFormdataerrs={setFormdataerrs}
                                setDisabledBtn={setDisabledBtn}
                                prev="contactPoint"
                                next="organizationEntity"
                            />
                        )) ||
                        (formstep == "organizationEntity" && (
                            <OrganizationEntity
                                setFormStep={setFormStep}
                                setFormdata={setFormdata}
                                formdata={formdata}
                                handleChange={handleChange}
                                config={props.config}
                                initialState={initialState}
                                formdataerrs={formdataerrs}
                                setFormdataerrs={setFormdataerrs}
                                setDisabledBtn={setDisabledBtn}
                                prev="owner"
                                next="docs"
                            />
                        )) ||
                        (formstep == "docs" && (
                            <DocForm
                                setDisabledBtn={setDisabledBtn}
                                setFormStep={setFormStep}
                                formdata={formdata}
                                setFormdata={setFormdata}
                                config={props.config}
                                isEdit={Object.keys(props.dataforedit).length > 0 && props.draftid == 0}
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
                <Dialog fullWidth={true} maxWidth={"sm"} open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                    <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                        {"Вкажіть будь ласка кадастровий номер ділянки"}
                    </DialogTitle>
                    <DialogContent dividers>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="cadnumber"
                            name="cadnumber"
                            required
                            //value={cadnumber}
                            label="Кадастровий номер"
                        //error={props.formdataerrs.cadnumber == "" ? false : true}
                        //helperText={props.formdataerrs.cadnumber}
                        />
                    </DialogContent>
                    <DialogActions style={{ padding: "1em" }}>
                        <Btn
                            onClick={() => {
                                setDialogopen(false);
                            }}
                            variant="contained"
                            color="primary"
                        >
                            Далі
                        </Btn>
                    </DialogActions>
                </Dialog>
            </Grid>
        </Container>
    );
}
