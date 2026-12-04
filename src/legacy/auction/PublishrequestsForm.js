import React from "react";
import { withStyles } from "@material-ui/core/styles";
import produce from "immer";
import { set, has } from "lodash";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Btn from "../components/Btn.js";
import Dialog from "@material-ui/core/Dialog";
import MuiDialogTitle from "@material-ui/core/DialogTitle";
import MuiDialogContent from "@material-ui/core/DialogContent";
import MuiDialogActions from "@material-ui/core/DialogActions";
import Slide from "@material-ui/core/Slide";
import CloseIcon from "@material-ui/icons/Close";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import Uploader from "../components/uploader/Uploader.js";
import ItemFormDatePicker from "./form/ItemFormDatePicker.js";
import MenuItem from "@material-ui/core/MenuItem";

const styles = (theme) => ({
    root: {
        margin: 0,
        padding: theme.spacing(2),
    },
    closeButton: {
        position: "absolute",
        right: theme.spacing(1),
        top: theme.spacing(1),
        color: theme.palette.grey[500],
    },
});

const useStyles = makeStyles((theme) => ({
    root: {
        paddingBottom: "1em",
    },
    input: {
        marginBottom: "1em",
    },
}));

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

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

export default function PublishrequestsForm(props) {
    const classes = useStyles();
    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);

    var documentTypeList = {
        illustration: {
            uk_UA: "Ілюстрації",
            en_US: "Illustration",
        },
        notice: {
            uk_UA: "Паспорт торгів",
            en_US: "Auction notice",
        },
        technicalSpecifications: {
            uk_UA: "Технічні специфікації",
            en_US: "Technical specifications",
        },
        evaluationCriteria: {
            uk_UA: "Підтвердження оплати",
            en_US: "Evaluation criteria",
        },
        contractProforma: {
            uk_UA: "Акт про реалізацію",
            en_US: "Contract proforma",
        },
        x_presentation: {
            uk_UA: "Презентація",
            en_US: "Presentation",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const handleToEnglishProcedure = () => {
        var initialState = {
            sellingMethod: "basicSell-english",
            sellingEntity: props.config.PROUSERINFO,
            lotId: "",
            title: {
                uk_UA: props.uptitle,
            },
            description: {
                uk_UA: "",
            },
            accessDetails: {
                uk_UA: "",
            },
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
                valueAddedTaxIncluded: false,
            },
            discount: {
                previousAuctionValue: {
                    currency: "UAH",
                    amount: 0,
                    valueAddedTaxIncluded: true,
                },
                discountPercent: 0,
                discount: false,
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
            minNumberOfQualifiedBids: 2,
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
            documents: props.updocs,
        };
        props.setDataForEdit(initialState);
        props.setPage("form_basicSell");
    }

    const handleToDutchProcedure = () => {

        var initialState = {
            sellingMethod: "basicSell-dutch",
            sellingEntity: props.config.PROUSERINFO,
            lotId: "",
            title: {
                uk_UA: props.uptitle,
            },
            description: {
                uk_UA: "",
            },
            accessDetails: {
                uk_UA: "",
            },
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
                valueAddedTaxIncluded: false,
            },
            discount: {
                previousAuctionValue: {
                    currency: "UAH",
                    amount: 0,
                    valueAddedTaxIncluded: true,
                },
                discountPercent: 0,
                discount: false,
            },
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
            documents: props.updocs,
        };
        props.setDataForEdit(initialState);
        props.setPage("form_basicSellDutch");
    }

    const documentTypeListLP = {
        cancellationDetails: "Рішення органу приватизації про відміну електронного аукціон",
        digitalSignature: "Цифровий підпис",
    };

    const initialState = {
        title: "",
        datePublished: "",
        documents: [],
    };

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);

    React.useEffect(() => {
        console.log("CANCELLATION FORM DATA IS");
        console.log(formdata, props.uptitle, props.updocs);
    }, [formdata]);


    React.useEffect(() => {
        setFormdata({
            title: props.uptitle,
            documents: props.updocs,
        });
    }, [props.upid]);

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

    const [formdataerrs, setFormdataerrs] = React.useReducer(enhancedReducer, initialState);

    const handleChange = React.useCallback(({ target: { value, name, type } }) => {
        const updatePath = name.split(".");

        console.log(updatePath);

        // if the input is a checkbox then use callback function to update
        // the toggle state based on previous state
        if (type === "checkbox") {
            setFormdata((prevState) => ({
                [name]: !prevState[name],
            }));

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

        // if we have to update nested nodes in the form object
        // use _path and _value to update them.
        if (updatePath.length === 2) {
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

    function handleDialogClose(e) {
        props.setOpen(false);
        props.setUpid(0);
        props.setUptitle("");
        props.setUpdocs([]);
    }

    function handleSave(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/procedures/publishrequests";

        if (props.upid != 0) {
            method = "PATCH";
            url = "/api/cdb3/procedures/publishrequests/" + props.upid;
        }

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
                        if (res.errors != null) {
                            clearErrorData();
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else {
                                    const updatePath = one.item.split(".");

                                    if (updatePath.length === 1) {
                                        const [key] = updatePath;

                                        setFormdataerrs({
                                            [key]: one.msg,
                                        });
                                    }

                                    if (updatePath.length === 2) {
                                        setFormdataerrs({
                                            _path: updatePath,
                                            _value: one.msg,
                                        });
                                    }
                                }
                            }
                        } else {
                            console.log(res);
                            alert("Заявку додано успішно.");
                            props.setOpen(false);
                            window.location.reload();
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

    function clearFormData() {
        var list = objectKeysToString(initialState, []);
        list.forEach(function name(name, index) {
            const updatePath = name.split(".");

            if (updatePath.length === 1) {
                const [key] = updatePath;

                setFormdata({
                    [key]: "",
                });
            }

            if (updatePath.length === 2) {
                setFormdata({
                    _path: updatePath,
                    _value: "",
                });
            }
        });
    }

    function clearErrorData() {
        var list = objectKeysToString(initialState, []);
        list.forEach(function name(name, index) {
            const updatePath = name.split(".");

            if (updatePath.length === 1) {
                const [key] = updatePath;

                setFormdataerrs({
                    [key]: "",
                });
            }

            if (updatePath.length === 2) {
                setFormdataerrs({
                    _path: updatePath,
                    _value: "",
                });
            }
        });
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
        <div className={classes.root}>
            <Dialog maxWidth="sm" fullWidth open={props.open} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Створення заявки на публікацію
                </DialogTitle>
                <DialogContent dividers>
                    <TextField
                        //id="outlined-multiline-flexible"
                        label="Назва заявки"
                        className={classes.input}
                        fullWidth
                        required
                        size="small"
                        name="title"
                        value={formdata.title}
                        onChange={handleChange}
                        error={formdataerrs.title == "" ? false : true}
                        helperText={formdataerrs.title}
                        variant="outlined"
                    />
                    <br />
                    {Object.keys(documentTypeList).map((index) => {
                        return (
                            <Uploader
                                key={index}
                                title={documentTypeList[index].uk_UA}
                                hint=""
                                required={false}
                                token={props.config.PROUSERTOCKEN}
                                group={index}
                                url="/api/cdb3/procedures/documents"
                                documentType={index}
                                documentOf="auction"
                                maxSize={30000000}
                                docsorslist={docsorslist}
                                setDocSorsList={setDocSorsList}
                                docsorslistchange={docsorslistchange}
                                setDocSorsListChange={setDocSorsListChange}
                                documents={formdata.documents}
                                hiddenKeyBtn={true}
                                //showdeletebtn={!props.isEdit}
                                hiddenBtn={index == "digitalSignature"}
                                downloadurl={props.config.PRODOCURL + "/api/documents/public/"}
                            />
                        );
                    })}
                </DialogContent>
                <DialogActions>
                    {props.upid != 0 && <Btn onClick={handleToEnglishProcedure} variant="outlined" color="primary">
                        Створити чернетку англ.
                    </Btn>}
                    {props.upid != 0 && <Btn onClick={handleToDutchProcedure} variant="outlined" color="primary">
                        Створити чернетку гол.
                    </Btn>}
                    <Btn onClick={handleSave} variant="contained" color="primary">
                        Надіслати
                    </Btn>
                </DialogActions>
            </Dialog>
        </div>
    );
}
