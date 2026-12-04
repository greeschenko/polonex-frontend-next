import React from "react";
import { withStyles } from "@material-ui/core/styles";
import { orange } from "@material-ui/core/colors";
import produce from "immer";
import { set, has } from "lodash";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../components/Btn.js";
import Dialog from "@material-ui/core/Dialog";
import MuiDialogTitle from "@material-ui/core/DialogTitle";
import MuiDialogContent from "@material-ui/core/DialogContent";
import MuiDialogActions from "@material-ui/core/DialogActions";
import Slide from "@material-ui/core/Slide";
import CloseIcon from "@material-ui/icons/Close";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import Checkbox from "@material-ui/core/Checkbox";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Uploader from "../components/uploader/Uploader.js";

const OrangeCheckbox = withStyles({
    root: {
        color: orange[400],
        "&$checked": {
            color: orange[600],
        },
    },
    checked: {},
})((props) => <Checkbox color="default" {...props} />);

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

function getKeyByValue(object, value) {
    return Object.keys(object).find(key => object[key] === value);
}

const useStyles = makeStyles((theme) => ({
    root: {
        paddingBottom: "1em",
    },
    input: {
        marginBottom: "1em",
    },
}));

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="down" ref={ref} {...props} />;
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

export default function BidDutchForm(props) {
    const classes = useStyles();
    const [dialogopen, setDialogopen] = React.useState(false);
    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);
    const [checked, setChecked] = React.useState(false);
    const [checked2, setChecked2] = React.useState(false);
    const [checked3, setChecked3] = React.useState(false);
    const [checked4, setChecked4] = React.useState(false);

    const documentTypeList = {
        commercialProposal: {
            uk_UA: "Заява на участь",
            en_US: "Bid",
        },
        qualificationDocuments: {
            uk_UA: "Документи що підтверджують відповідність вимогам",
            en_US: "Qualification document",
        },
        eligibilityDocuments: {
            uk_UA: "Документи що підтверджують відповідність",
            en_US: "Eligibility documents",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
        //auctionProtocol: "Протокол торгів",
    };

    const documentTypeListSubsoil = {
        commercialProposal: {
            uk_UA: "Заява на участь",
            en_US: "Bid",
        },
        qualificationDocuments: {
            uk_UA: "Документи що підтверджують кваліфікацію",
            en_US: "Qualification documents",
        },
        x_passport: {
            uk_UA: "Копія паспорту",
            en_US: "Passport",
        },
        x_IPN: {
            uk_UA: "Копія ІПН",
            en_US: "IPN",
        },
        x_nonSanctionedStatement: {
            uk_UA: "Заява про непоширення обмежувальних заходів (санкцій)",
            en_US: "Nonsanctioned statement",
        },
        eligibilityDocuments: {
            uk_UA: "Документи що підтверджують відповідність",
            en_US: "Eligibility documents",
        },
        /*auctionProtocol: {
            uk_UA: "Протокол аукціону",
            en_US: "Auction protocol",
        },*/
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListSmallPrivatization = {
        commercialProposal: {
            uk_UA: "Заява на участь",
            en_US: "Bid",
        },
        x_passport: {
            uk_UA: "Копія паспорта або документа, що посвідчує особу",
            en_US: "Passport or identity document",
        },
        x_tenderersRegisterExtract: {
            uk_UA: "Витяг з ЄДРПОУ або копія документа про реєстрацію у державі її місцезнаходження",
            en_US: "Register extract",
        },
        x_ultimateBeneficiaryInfo: {
            uk_UA:
                "Інформація про кінцевого бенефіціарного власника або інформація про відсутність кінцевого бенефіціарного власника і про причину його відсутності",
            en_US: "Ultimate beneficiary information",
        },
        x_registrationFeeApproval: {
            uk_UA: "Документ, що підтверджує сплату реєстраційного внеску",
            en_US: "Registration fee approval",
        },
        x_guaranteeApproval: {
            uk_UA: "Документ, що підтверджує сплату гарантійного внеску",
            en_US: "Guarantee approval",
        },
        admissionReason: {
            uk_UA: "Підстави для допуску дискваліфікованого учасника",
            en_US: "Reasons for admission for previously disqualified",
        },
        writtenConsent: {
            uk_UA: "Письмова згода потенційного покупця щодо взяття на себе зобов'язань, визначених умовами продажу",
            en_US: "Written consent with commitments",
        },
        financialStatements: {
            uk_UA: "Остання річна або квартальна фінансова звітність",
            en_US: "Financial statements",
        },
        //auctionProtocol: {
        //uk_UA: "Протокол аукціону",
        //en_US: "Auction protocol",
        //},
        noRestrictionsStatement: {
            uk_UA:
                'Заява про те, що потенційний покупець не підпадає під обмеження, передбачені статтею 8 ЗУ "Про приватизацію державного майна"',
            en_US: "Buyer is not under restrictions of article 8 of the Law statement",
        },
        objectAcquaintance: {
            uk_UA: "Заява про ознайомлення з об'єктом",
            en_US: "Statement of acquaintance with the object",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListBankrupcy = {
        x_passport: {
            uk_UA: "Копія паспорта або документу, що посвідчує особу",
            en_US: "Passport or identity document",
        },
        x_IPN: {
            uk_UA: "Копія РНОКПП",
            en_US: "RNTRC",
        },
        x_tenderersRegisterExtract: {
            uk_UA: "Витяг з ЄДРПОУ",
            en_US: "Register extract",
        },
        x_guaranteeApproval: {
            uk_UA: "Документ, що підтверджує сплату гарантійного внеску",
            en_US: "Guarantee approval",
        },
        qualificationDocuments: {
            uk_UA: "Документи що підтверджують відповідність вимогам",
            en_US: "Qualification documents",
        },
        /*"auctionProtocol": {
            "uk_UA": "Протокол аукціону",
            "en_US": "Auction protocol"
        },*/
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeRegulationsPropertyLease = {
        commercialProposal: {
            uk_UA: "Заява на участь",
            en_US: "Bid",
        },
        x_passport: {
            uk_UA: "Копія паспорта або документу, що посвідчує особу",
            en_US: "Passport or identity document",
        },
        x_IPN: {
            uk_UA: "Копія РНОКПП",
            en_US: "RNTRC",
        },
        x_tenderersRegisterExtract: {
            uk_UA: "Витяг з ЄДРПОУ",
            en_US: "Register extract",
        },
        x_nonResidentRegistrations: {
            uk_UA: "Документ про реєстрацію у державі її місцезнаходження (для юридичних осіб - нерезидентів)",
            en_US: "Non Resident Registrations",
        },
        x_registrationFeeApproval: {
            uk_UA: "Документ, що підтверджує сплату реєстраційного внеску *",
            en_US: "Registration fee approval",
        },
        x_guaranteeApproval: {
            uk_UA: "Документ, що підтверджує сплату гарантійного внеску *",
            en_US: "Guarantee approval",
        },
        qualificationDocuments: {
            uk_UA: "Документи що підтверджують відповідність вимогам",
            en_US: "Qualification documents",
        },
        /*auctionProtocol: {
            uk_UA: "Протокол аукціону",
            en_US: "Auction protocol",
        },*/
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListBasicSell = {
        commercialProposal: {
            uk_UA: "Заява на участь",
            en_US: "Bid",
        },
        x_passport: {
            uk_UA: "Копія паспорта",
            en_US: "Passport",
        },
        x_IPN: {
            uk_UA: "Копія ІПН",
            en_US: "IPN",
        },
        x_tenderersRegisterExtract: {
            uk_UA: "Витяг з ЄДРПОУ",
            en_US: "Register extract",
        },
        qualificationDocuments: {
            uk_UA: "Документи що підтверджують кваліфікацію",
            en_US: "Qualification documents",
        },
        eligibilityDocuments: {
            uk_UA: "Документи що підтверджують відповідність",
            en_US: "Eligibility documents",
        },
        /*auctionProtocol: {
            uk_UA: "Протокол аукціону",
            en_US: "Auction protocol",
        },*/
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListCommercialSell = {
        commercialProposal: {
            uk_UA: "Заява на участь",
            en_US: "Bid",
        },
        x_passport: {
            uk_UA: "Копія паспорта або документу, що посвідчує особу",
            en_US: "Passport",
        },
        x_IPN: {
            uk_UA: "Копія ІПН",
            en_US: "IPN",
        },
        x_tenderersRegisterExtract: {
            uk_UA: "Витяг з ЄДРПОУ",
            en_US: "Register extract",
        },
        x_registrationFeeApproval: {
            uk_UA: "Документ, що підтверджує сплату реєстраційного внеску",
            en_US: "Registration fee approval",
        },
        x_guaranteeApproval: {
            uk_UA: "Документ, що підтверджує сплату гарантійного внеску",
            en_US: "Guarantee approval",
        },
        qualificationDocuments: {
            uk_UA: "Документи що підтверджують відповідність вимогам",
            en_US: "Qualification documents",
        },
        //        auctionProtocol: {
        //            uk_UA: "Протокол аукціону",
        //            en_US: "Auction protocol",
        //        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListLPLease = {
        commercialProposal: {
            uk_UA: "Заява на участь",
            en_US: "Bid",
        },
        qualificationDocuments: {
            uk_UA: "Документи що підтверджують кваліфікацію",
            en_US: "Qualification documents",
        },
        x_passport: {
            uk_UA: "Копія паспорта",
            en_US: "Passport",
        },
        x_tenderersRegisterExtract: {
            uk_UA: "Витяг з ЄДРПОУ",
            en_US: "Register extract",
        },
        x_nonResidentRegistrations: {
            uk_UA: "Документ про реєстрацію у державі її місцезнаходження (нерезидент)",
            en_US: "Non resident registration document",
        },
        x_registrationFeeApproval: {
            uk_UA: "Документ, що підтверджує сплату реєстраційного внеску",
            en_US: "Registration fee payment approval",
        },
        x_guaranteeApproval: {
            uk_UA: "Документ, що підтверджує сплату гарантійного внеску",
            en_US: "Guarantee payment approval",
        },
        x_ultimateBeneficiaryInfo: {
            uk_UA: "Інформація про кінцевого бенефіціарного власника",
            en_US: "Ultimate beneficiary information",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListTimber = {
        x_nonSanctionedStatement: {
            uk_UA: "Заява про непоширення обмежувальних заходів (санкції)",
            en_US: "Nonsanctioned statement",
        },
        commercialProposal: {
            uk_UA: "Заява на участь",
            en_US: "Bid",
        },
        qualificationDocuments: {
            uk_UA: "Документи що підтверджують кваліфікацію",
            en_US: "Qualification documents",
        },
        x_tenderersRegisterExtract: {
            uk_UA: "Витяг з ЄДРПОУ",
            en_US: "Register extract",
        },
        eligibilityDocuments: {
            uk_UA: "Документи що підтверджують відповідність",
            en_US: "Eligibility documents",
        },
        x_passport: {
            uk_UA: "Копія паспорта",
            en_US: "Passport",
        },
        x_IPN: {
            uk_UA: "Копія ІПН",
            en_US: "IPN",
        },
        x_nonResidentRegistrations: {
            uk_UA: "Документ про реєстрацію у державі її місцезнаходження (нерезидент)",
            en_US: "Registration document",
        },
        //auctionProtocol: {
        //uk_UA: "Протокол аукціону",
        //en_US: "Auction protocol",
        //},
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListNLD = {
        commercialProposal: {
            uk_UA: "Заява на участь",
            en_US: "Bid",
        },
        x_guaranteeApproval: {
            uk_UA: "Документ, що підтверджує сплату гарантійного внеску",
            en_US: "Guarantee approval",
        },
        qualificationDocuments: {
            uk_UA: "Документи що підтверджують кваліфікацію",
            en_US: "Qualification documents",
        },
        /*auctionProtocol: {
            uk_UA: "Протокол аукціону",
            en_US: "Auction protocol",
        },*/
        eligibilityDocuments: {
            uk_UA: "Документи що підтверджують відповідність",
            en_US: "Eligibility documents",
        },
        x_registrationFeeApproval: {
            uk_UA: "Документ, що підтверджує сплату реєстраційного внеску",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const documentTypeListAPD = {
        "commercialProposal": {
            "uk_UA": "Заява на участь",
            "en_US": "Bid"
        },
        "x_passport": {
            "uk_UA": "Копія паспорта або документа, що посвідчує особу",
            "en_US": "Passport or identity document"
        },
        "x_IPN": {
            "uk_UA": "Копія ІПН",
            "en_US": "IPN"
        },
        "x_ultimateBeneficiaryInfo": {
            "uk_UA": "Інформація про кінцевого бенефіціарного власника",
            "en_US": "Ultimate beneficiary information"
        },
        "x_registrationFeeApproval": {
            "uk_UA": "Документ, що підтверджує сплату реєстраційного внеску",
            "en_US": "Registration fee approval"
        },
        "x_guaranteeApproval": {
            "uk_UA": "Документ, що підтверджує сплату гарантійного внеску",
            "en_US": "Guarantee approval"
        },
        "x_tenderersRegisterExtract": {
            "uk_UA": "Витяг з ЄДРПОУ або копія документа про реєстрацію",
            "en_US": "Register extract"
        },
        "qualificationDocuments": {
            "uk_UA": "Документи, що підтверджують відповідність вимогам",
            "en_US": "Qualification document"
        },
        //"auctionProtocol": {
        //    "uk_UA": "Протокол аукціону",
        //    "en_US": "Auction protocol"
        //},
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        },
        "admissionReason": {
            "uk_UA": "Підстави для допуску дискваліфікованого учасника",
            "en_US": "Reasons for admission for previously disqualified"
        }
    };

    const documentTypeListSAE = {
        "x_passport": {
            "uk_UA": "Копія паспорта або документа, що посвідчує особу",
            "en_US": "Passport or identity document"
        },
        "fonds": {
            "uk_UA": "Інформація про джерела походження коштів для придбання об'єкта великої приватизації",
            "en_US": "Information on the sources of funds for the purchase of a large-scale privatization object"
        },
        "x_tenderersRegisterExtract": {
            "uk_UA": "Витяг з ЄДРПОУ або копія документа про реєстрацію у державі її місцезнаходження",
            "en_US": "Register extract"
        },
        "x_ultimateBeneficiaryInfo": {
            "uk_UA": "Інформація про кінцевого бенефіціарного власника або інформація про відсутність кінцевого бенефіціарного власника і про причину його відсутності",
            "en_US": "Ultimate beneficiary information"
        },
        "financialStatements": {
            "uk_UA": "Остання річна або квартальна фінансова звітність",
            "en_US": "Financial statements"
        },
        "propertyStatus": {
            "uk_UA": "Документ про майновий стан і доходи",
            "en_US": "Document on property status and income issued"
        },
        "writtenConsent": {
            "uk_UA": "Письмова згода потенційного покупця щодо взяття на себе зобов'язань, визначених умовами продажу",
            "en_US": "Written consent with commitments"
        },
        "commercialProposal": {
            "uk_UA": "Заява на участь",
            "en_US": "Commercial proposal"
        },
        "x_guaranteeApproval": {
            "uk_UA": "Документ, що підтверджує сплату гарантійного внеску",
            "en_US": "Guarantee fee approval"
        },
        "x_registrationFeeApproval": {
            "uk_UA": "Документ, що підтверджує сплату реєстраційного внеску",
            "en_US": "Registration fee approval"
        },
        "admissionReason": {
            "uk_UA": "Підстави для допуску дискваліфікованого учасника",
            "en_US": "Reasons for admission for previously disqualified"
        },
        //        "auctionProtocol": {
        //            "uk_UA": "Протокол аукціону",
        //            "en_US": "Auction protocol"
        //        },
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        }
    };

    const initialState = {
        bidders: [props.config.PROUSERCRYPTINFO],
        //status: "draft",
        documents: [],
    };

    const [formdata, setFormdata] = React.useReducer(enhancedReducer, initialState);

    const getDocTypeList = () => {
        if (props.data.sellingMethod.indexOf("timber") != -1) {
            return documentTypeListTimber;
        } else if (props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1) {
            return documentTypeListLPLease;
        } else if (props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1) {
            return documentTypeRegulationsPropertyLease;
        } else if (props.data.sellingMethod.indexOf("commercialPropertyLease") != -1) {
            return documentTypeRegulationsPropertyLease;
        } else if (props.data.sellingMethod.indexOf("basicSell") != -1) {
            return documentTypeListBasicSell;
        } else if (props.data.sellingMethod.indexOf("commercialSell") != -1) {
            return documentTypeListCommercialSell;
        } else if (props.data.sellingMethod.indexOf("subsoil") != -1) {
            return documentTypeListSubsoil;
        } else if (props.data.sellingMethod.indexOf("smallPrivatization") != -1) {
            return documentTypeListSmallPrivatization;
        } else if (props.data.sellingMethod.indexOf("bankRuptcy") != -1) {
            return documentTypeListBankrupcy;
        } else if (props.data.sellingMethod.indexOf("nonperformingLoans") != -1) {
            return documentTypeListNLD;
        } else if (props.data.sellingMethod.indexOf("armaProperty") != -1) {
            return documentTypeListAPD;
        } else if (props.data.sellingMethod.indexOf("sanctionedAssets") != -1) {
            return documentTypeListSAE;
        } else {
            return documentTypeList;
        }
    };

    React.useEffect(() => {
        console.log("FORM DATA IS");
        console.log(formdata);
    }, [formdata]);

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

    function handleDialogClose() {
        setDialogopen(false);
    }

    const isUserDisqualified = () => {
        var res = false;

        if (props.data.disqualifiedBids != undefined) {
            Object.keys(props.data.disqualifiedBids).map((index) => {
                if (props.data.disqualifiedBids[index] == props.config.PROUSERINFO.identifier.id) {
                    res = true;
                }
            });
        }

        return res;
    };

    function handleSave(e) {
        e.preventDefault();

        if (!checked) {
            alert("Вам необхідно підтвердити згоду з умовами організатора");
            return false;
        }

        if (!checked2) {
            alert("Вам необхідно підтвердити актуальність даних");
            return false;
        }

        if (!checked3) {
            alert("Вам необхідно підтвердити згоду на обробку персональних даних");
            return false;
        }

        if (props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1) {
            var fileexist1 = false;
            var fileexist2 = false;

            if (!checked4) {
                alert("Вам необхідно підтвердити згоду на очікування");
                return false;
            }

            Object.keys(formdata.documents).map((index) => {
                if (formdata.documents[index].documentType == "x_guaranteeApproval") {
                    fileexist1 = true;
                }

                if (formdata.documents[index].documentType == "x_registrationFeeApproval") {
                    fileexist2 = true;
                }
            });

            if (!fileexist1 || !fileexist2) {
                alert(
                    "`Документ, що підтверджує сплату гарантійного внеску` та `Документ, що підтверджує сплату реєстраційного внеску` обов'язкові для завантаження"
                );

                return false;
            }
        }

        if (props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1) {
            var fileexist1 = false;
            var fileexist2 = false;

            Object.keys(formdata.documents).map((index) => {
                if (formdata.documents[index].documentType == "x_guaranteeApproval") {
                    fileexist1 = true;
                }

                if (formdata.documents[index].documentType == "x_registrationFeeApproval") {
                    fileexist2 = true;
                }
            });

            if (!fileexist1 || !fileexist2) {
                alert(
                    "`Документ, що підтверджує сплату гарантійного внеску` та `Документ, що підтверджує сплату реєстраційного внеску` обов'язкові для завантаження"
                );

                return false;
            }
        }

        if (props.data.sellingMethod.indexOf("armaProperty") != -1) {
            var reqlist = [
                //"commercialProposal",
            ];

            if (props.config.PROUSERINFO.identifier.scheme == "UA-EDR") {
                reqlist.push("x_ultimateBeneficiaryInfo", "x_tenderersRegisterExtract");
            } else {
                reqlist.push("x_passport", "x_IPN");
            }

            if (isUserDisqualified()) {
                reqlist.push("admissionReason");
            }

            Object.keys(formdata.documents).map((index) => {
                delete reqlist[getKeyByValue(reqlist, formdata.documents[index].documentType)];
            });

            var reqstr = "";
            for (let i in reqlist) {
                if (reqlist[i] != "") {
                    reqstr += documentTypeListAPD[reqlist[i]].uk_UA + " обовʼязковий для завантаження. \n\r";
                }
            }

            if (reqstr != "") {

                alert(reqstr);

                return false;
            }
        }

        if (props.data.sellingMethod.indexOf("smallPrivatization") != -1) {
            var resstring = "";
            var fileexist1 = false;
            var fileexist2 = false;
            var fileexist3 = false;
            var fileexist4 = false;
            var fileexist5 = false;

            Object.keys(formdata.documents).map((index) => {
                if (formdata.documents[index].documentType == "x_guaranteeApproval") {
                    fileexist1 = true;
                }

                if (formdata.documents[index].documentType == "x_registrationFeeApproval") {
                    fileexist2 = true;
                }

                if (formdata.documents[index].documentType == "noRestrictionsStatement") {
                    fileexist3 = true;
                }

                if (formdata.documents[index].documentType == "objectAcquaintance") {
                    fileexist4 = true;
                }

                if (formdata.documents[index].documentType == "admissionReason") {
                    fileexist5 = true;
                }
            });

            if (!fileexist1) {
                resstring += "Документ, що підтверджує сплату гарантійного внеску обов'язковий до завантаження. ";
            }

            if (!fileexist2) {
                resstring += "Документ, що підтверджує сплату реєстраційного внеску обов'язковий до завантаження. ";
            }

            if (!fileexist3) {
                resstring +=
                    'Заява про те, що потенційний покупець не підпадає під обмеження, передбачені статтею 8 ЗУ "Про приватизацію державного майна"';
            }

            if (!fileexist4) {
                resstring += "Заява про ознайомлення з об'єктом обов'язкова до завантаження. ";
            }

            if (!fileexist5 && isUserDisqualified()) {
                resstring += "Підстави для допуску дискваліфікованого учасника обов'язкова до завантаження. ";
            }

            if (!fileexist1 || !fileexist2 || !fileexist3 || !fileexist4 || (!fileexist5 && isUserDisqualified())) {
                alert(resstring);

                return false;
            }
        }

        var method = "POST";
        var url = "/api/cdb3/procedures/" + props.id + "/bid";

        if (props.userdata && Object.keys(props.userdata).length > 0) {
            var method = "PATCH";
            var url = "/api/cdb3/procedures/" + props.id + "/bid/" + props.userdata.id + "/dutch";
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
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                }
                            }
                        } else {
                            console.log(res);
                            setDialogopen(false);
                            clearFormData();
                            props.DoUpdate();
                            if (props.userdata && Object.keys(props.userdata).length > 0) {
                                alert("Вашу пропозицію оновлено успішно.");
                            } else {
                                alert("Вашу пропозицію додано успішно.");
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
            <Btn
                onClick={() => {
                    setDialogopen(true);
                }}
                variant="outlined"
                color={!props.userdata || Object.keys(props.userdata).length === 0 ? "primary" : "default"}
                fullWidth
            >
                {!props.userdata || Object.keys(props.userdata).length === 0 ? "Подати заяву на участь" : "Змінити заяву/документи"}
            </Btn>
            <Dialog fullWidth={true} maxWidth={"sm"} open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    {!props.userdata || Object.keys(props.userdata).length === 0
                        ? "Подати заяву на участь в аукціоні"
                        : "Оновлення заяви на участь"}
                </DialogTitle>
                <DialogContent dividers>
                    <FormControlLabel
                        control={
                            <OrangeCheckbox
                                value="1"
                                name="rememberme"
                                checked={checked}
                                onChange={() => {
                                    setChecked(!checked);
                                }}
                            />
                        }
                        label="Підтверджую згоду з умовами організатора."
                    />
                    <FormControlLabel
                        control={
                            <OrangeCheckbox
                                value="1"
                                name="checked2"
                                checked={checked2}
                                onChange={() => {
                                    setChecked2(!checked2);
                                }}
                            />
                        }
                        label="Підтверджую відповідність та актуальність даних, що містяться в профілі користувача"
                    />
                    <FormControlLabel
                        control={
                            <OrangeCheckbox
                                value="1"
                                name="checked3"
                                checked={checked3}
                                onChange={() => {
                                    setChecked3(!checked3);
                                }}
                            />
                        }
                        label="Підтверджую згоду на обробку персональних даних користувача"
                    />
                    {props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1 ? (
                        <FormControlLabel
                            control={
                                <OrangeCheckbox
                                    value="1"
                                    name="checked4"
                                    checked={checked4}
                                    onChange={() => {
                                        setChecked4(!checked4);
                                    }}
                                />
                            }
                            label="Попередня згода на очікування — запевнення учасника аукціону, надане оператору електронного майданчика, в тому, що в разі внесення ним другої за розміром цінової пропозиції/закритої цінової пропозиції/ставки він погоджується на очікування результатів електронного аукціону"
                        />
                    ) : (
                        ""
                    )}
                    {Object.keys(getDocTypeList()).map((index) => {
                        return (
                            <Uploader
                                key={index}
                                title={getDocTypeList()[index].uk_UA}
                                hint=""
                                required={false}
                                token={props.config.PROUSERTOCKEN}
                                group="test"
                                url={
                                    props.data.sellingMethod.indexOf("dgf") == -1
                                        ? "/api/cdb3/procedures/documents"
                                        : "/api/cdb3/procedures/documentsdgf"
                                }
                                documentType={index}
                                documentOf="bid"
                                maxSize={30000000}
                                docsorslist={docsorslist}
                                setDocSorsList={setDocSorsList}
                                docsorslistchange={docsorslistchange}
                                setDocSorsListChange={setDocSorsListChange}
                                documents={props.userdata ? props.userdata.documents : {}}
                                hidden={index == "digitalSignature" && !props.userdata ? true : false}
                                hiddenBtn={index == "digitalSignature"}
                            />
                        );
                    })}
                </DialogContent>
                <DialogActions>
                    <Btn onClick={handleSave} variant="contained" color="primary">
                        Надіслати
                    </Btn>
                </DialogActions>
            </Dialog>
        </div>
    );
}
