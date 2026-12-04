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

import MainForm from "./MainFormPriority.js";
import ItemForm from "./ItemForm.js";
import DocForm from "./DocForm.js";
import PreView from "../form/PreView.js";
import AccountsForm from "../../components/AccountsForm.js";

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

import ArrestsForm from "./ArrestsForm.js";

import CurrentTenant from "./CurrentTenant.js";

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
        sellingMethod: "landArrested-priorityEnglish",
        sellingEntity: props.config.PROUSERINFO,
        statementID: "",
        lotId: "",
        title: {
            uk_UA: "",
        },
        description: {
            uk_UA: "",
        },
        saleType: "landSale", //Посилання на словник https://procedure-sandbox.prozorro.sale/api/dictionaries/saleOrLeaseType
        restrictions: {
            uk_UA: "",
        },
        conditions: {
            uk_UA: "",
        },
        accessDetails: {
            uk_UA: "",
        },
        bankAccounts: [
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
                    },
                ],
                //holderType: "",
                //percent: 0,
            },
        ],
        currentTenants: [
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
                currentContractTime: {
                    dateFrom: "",
                    dateTill: "",
                },
                currentTenantValue: {
                    currency: "UAH",
                    amount: 0,
                },
                representativeInfo: "",
                priority: 0,
                priorityTransferInfo: {
                    transferredFrom: "",
                    name: {
                        uk_UA: "",
                    },
                    identifier: {
                        scheme: "",
                        legalName: {
                            uk_UA: "",
                            en_US: "",
                        },
                        id: "",
                    },
                },
            },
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
                currentContractTime: {
                    dateFrom: "",
                    dateTill: "",
                },
                currentTenantValue: {
                    currency: "UAH",
                    amount: 0,
                },
                representativeInfo: "",
                priority: 1,
                priorityTransferInfo: {
                    transferredFrom: "",
                    name: {
                        uk_UA: "",
                    },
                    identifier: {
                        scheme: "",
                        legalName: {
                            uk_UA: "",
                            en_US: "",
                        },
                        id: "",
                    },
                },
            }
        ],
        numberOfCurrentTenants: 1,
        arrests: [
            {
                statementID: "",
                restrictionDate: "",
                restrictionOrganization: "",
                isRemovable: false,
            },
        ],
        x_additionalInformation: {
            uk_UA: "",
        },
        x_documentRequirements: {
            uk_UA: "",
        },
        value: {
            currency: "UAH",
            amount: 0,
            valueAddedTaxIncluded: false,
        },
        normativeMonetaryValuation: {
            currency: "UAH",
            amount: 0,
        },
        expertMonetaryValuation: {
            currency: "UAH",
            amount: 0,
        },
        guarantee: {
            currency: "UAH",
            amount: 0,
        },
        budgetSpent: {
            currency: "UAH",
            amount: 0,
            valueAddedTaxIncluded: false,
        },
        registrationFee: {
            currency: "UAH",
            amount: 864.7,
        },
        minimalStep: {
            currency: "UAH",
            amount: 0,
        },
        tenderAttempts: 1,
        items: [
            {
                description: {
                    uk_UA: "",
                },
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
                additionalClassifications: [
                    {
                        scheme: "kvtspz",
                        id: "",
                    },
                    {
                        scheme: "CVZU",
                        id: "",
                    },
                ],
                location: {
                    latitude: "",
                    longitude: "",
                    elevation: "",
                },
                itemProps: {
                    landArea: 0,
                    cadastralNumber: "",
                    ownershipType: "",
                    encumbrances: "",
                    jointOwnership: "",
                    utilitiesAvailability: "",
                },
            },
        ],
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
        //valueAddedTaxCharged: false,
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

                if (tmpdata.items[index].additionalClassifications == undefined) {
                    tmpdata.items[index].additionalClassifications = [
                        {
                            scheme: "kvtspz",
                            id: "",
                        },
                        {
                            scheme: "CVZU",
                            id: "",
                        },
                    ];
                } else if (tmpdata.items[index].additionalClassifications[1] == undefined) {
                    tmpdata.items[index].additionalClassifications[1] = {
                        scheme: "CVZU",
                        id: "",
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

            //tmpdata.currentTenants[0].priority = 0;
            //tmpdata.currentTenants[1].priority = 1;
            //tmpdata.currentTenants[1].address.addressID.scheme = "koatuu";
            //tmpdata.currentTenants[1].currentTenantValue.currency = "UAH";

            setFormdata(tmpdata);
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
            updatePath[1] == "amount" ||
            updatePath[3] == "amount" ||
            updatePath[4] == "amount" ||
            updatePath[5] == "amount" ||
            updatePath[3] == "landArea" ||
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

    async function getOrgPrevAuctions() {
        try {
            const idid = formdata.sellingEntity.identifier.id;
            const cadnum = formdata.items[0].itemProps.cadastralNumber;

            const response = await fetch(
                "/api/cdb3/landorg/check/" + idid + "/" + cadnum,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                    },
                    credentials: "same-origin",
                }
            );

            if (response.status !== 200) {
                alert("ERROR: " + response.status + " - " + response.statusText);
                return "";
            }

            const res = await response.json();

            if (res.errors != null) {
                console.log(res.errors);
                return "";
            }

            return res.data || "";
        } catch (error) {
            props.setOpenLoader(false);
            alert(error.message);
            return "";
        }
    }

    async function handleSave(e) {
        e.preventDefault();

        var idid = formdata.sellingEntity.identifier.id;
        var cadnum = formdata.items[0].itemProps.cadastralNumber;
        props.setOpenLoader(true);

        if (formdata.tenderAttempts == 1) {
            const checkorgprev = await getOrgPrevAuctions();

            if (checkorgprev !== "") {
                const tmsg =
                    "Увага! Земельна ділянка за кадастровим номером " +
                    cadnum +
                    " вже була опублікована в системі організатором " +
                    checkorgprev +
                    ". За умови дотримання строків, передбачених законодавством, ви можете опублікувати повторний аукціон.\n\n" +
                    "Ви впевнені, що хочете продовжити публікацію?";

                if (!window.confirm(tmsg)) {
                    props.setOpenLoader(false);
                    return false;
                }
            }
        }

        fetch("/api/cdb3/landArrested/check/" + idid + "/" + cadnum, {
            method: "GET",
            //body: JSON.stringify(formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            console.log(res.errors);
                        } else {
                            console.log(res);
                            var tmsg = `Для вказаної Вами земельної ділянки вже було опубліковано аукціон іншим організатором, Ви впевнені, що хочете продовжити публікацію?`
                            if (res.data.status == "exist" && !window.confirm(tmsg)) {
                                return false;
                            }

                            var method = "POST";
                            var url = "/api/cdb3/procedures";

                            if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0 && props.dataforedit.repeat != 1) {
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
                            var fileexist = false;
                            Object.keys(formdata.documents).map((index) => {
                                if (formdata.documents[index].documentType == "illustration") {
                                    fileexist = true;
                                }
                            });

                            if (!fileexist) {
                                fileexistmsg += " Документи з типом 'Фотографічні зображення земельної ділянки та ілюстрації' обовʼязкові до завантаження";
                            }

                            //                            var fileexist = false;
                            //                            Object.keys(formdata.documents).map((index) => {
                            //                                if (formdata.documents[index].documentType == "contractProforma") {
                            //                                    fileexist = true;
                            //                                }
                            //                            });
                            //
                            //                            if (!fileexist) {
                            //                                fileexistmsg += " Документи з типом 'Проект договору оренди' обовʼязкові до завантаження";
                            //                            }

                            var fileexist = false;
                            Object.keys(formdata.documents).map((index) => {
                                if (formdata.documents[index].documentType == "technicalSpecifications") {
                                    fileexist = true;
                                }
                            });

                            if (!fileexist) {
                                fileexistmsg += " Документи з типом 'Копії документів та матеріалів на лот' обовʼязкові до завантаження";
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
                                                        } else if (
                                                            one.msg ==
                                                            '{"message":{"bankAccounts":"BankAccountsByType accounts must have different accountType."}}'
                                                        ) {
                                                            setFormStep("accounts");
                                                            alert("Типи банківських рахунків мають мати різні значення.");
                                                            /*const name = "previousAuctionId";
                                                            const updatePath = name.split(".");
                                                            setFormdataerrs({
                                                                _path: updatePath,
                                                                _value: "Попередній аукціон має бути в статусі 'Аукціон не відбувся'",
                                                            });*/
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
                                                        } else if (one.msg.indexOf("Wrong minimalStep value") != -1) {
                                                            //Wrong minimalStep value - 22.0 Should be from -0.78 to 1.22
                                                            var tmpstr = "";
                                                            tmpstr = one.msg.replace("Wrong minimalStep value", "Значення вказано невірно");
                                                            tmpstr = tmpstr.replace("Should be from", "Вкажіть значення від");
                                                            tmpstr = tmpstr.replace("to", "до");
                                                            tmpstr = tmpstr.replace('{"message":{"minimalStep":"', "");
                                                            tmpstr = tmpstr.replace('"}}', "");
                                                            setFormStep("main");
                                                            const name = "minimalStep.amount";
                                                            const updatePath = name.split(".");
                                                            setFormdataerrs({
                                                                _path: updatePath,
                                                                _value: tmpstr,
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

                                                if (Object.keys(props.dataforedit).length > 0 && props.draftid == 0 && props.dataforedit.repeat != 1) {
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
                        {Object.keys(props.dataforedit).length > 0 && props.draftid == 0 ? "Редагування процедури" : "Створення процедури"}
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
                            isUpdate={Object.keys(props.dataforedit).length > 0
                                && props.draftid == 0
                                && props.dataforedit.repeat != 1}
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
                                currencyList={["UAH", "USD", "EUR"]}
                                prev="item"
                                next="currentTenant"
                                accountTypeList={{
                                    payment: {
                                        en_US: "Lot payments",
                                        uk_UA: "Плата за лот",
                                    },
                                    preparationPayment: {
                                        en_US: "Lot preparation payments",
                                        uk_UA: "Плата за підготовку лота",
                                    },
                                    guarantee: {
                                        en_US: "Guarantee",
                                        uk_UA: "Гарантійний внесок",
                                    },
                                    securityDeposit: {
                                        en_US: "Security deposit",
                                        uk_UA: "Забезпечувальний депозит",
                                    },
                                }}
                            />
                        )) ||
                        (formstep == "currentTenant" && (
                            <CurrentTenant
                                setFormStep={setFormStep}
                                setFormdata={setFormdata}
                                formdata={formdata}
                                handleChange={handleChange}
                                config={props.config}
                                initialState={initialState}
                                formdataerrs={formdataerrs}
                                setFormdataerrs={setFormdataerrs}
                                setDisabledBtn={setDisabledBtn}
                                prev="accounts"
                                next="arrests"
                            />
                        )) ||
                        (formstep == "arrests" && (
                            <ArrestsForm
                                setFormStep={setFormStep}
                                setFormdata={setFormdata}
                                formdata={formdata}
                                handleChange={handleChange}
                                config={props.config}
                                initialState={initialState}
                                formdataerrs={formdataerrs}
                                setFormdataerrs={setFormdataerrs}
                                setDisabledBtn={setDisabledBtn}
                                prev="currentTenant"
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
                                prev="arrests"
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
