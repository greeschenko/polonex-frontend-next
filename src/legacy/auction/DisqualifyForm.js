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

export default function DisqualifyForm(props) {
    const classes = useStyles();
    const [dialogopen, setDialogopen] = React.useState(false);
    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);
    const [formdata, setFormdata] = React.useState([]);

    const [terminationReason, setTerminationReason] = React.useState("");
    const [terminationReasonError, setTerminationReasonError] = React.useState("");

    const documentTypeList = {
        auctionProtocol: {
            uk_UA: "Протокол аукціону",
            en_US: "Auction protocol",
        },
        rejectionProtocol: {
            uk_UA: "Документ, що підтверджує дискваліфікацію",
            en_US: "Rejection protocol",
        },
        act: {
            uk_UA: "Документ, що підтверджує відмову",
            en_US: "Cancellation act",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const terminationReasonList = {
        1: {
            en_US: "Refusal or non-signing of the protocol",
            uk_UA: "Відмовився від підписання протоколу",
        },
        2: {
            en_US: "Refusal or non-signing of the contract",
            uk_UA: "Невідповідність встановленим вимогам",
        },
        3: {
            en_US: "Refusal or non-signing of the contract",
            uk_UA: "Відмовився від підписання договору купівлі-продажу лота",
        },
        4: {
            en_US: "Violation signing the contract deadline",
            uk_UA: "Не підписав договір купівлі-продажу лота в установлений строк",
        },
        5: {
            en_US: "Violation of the prepayment deadline",
            uk_UA: "Вчасно не здійснив передоплату за договором купівлі-продажу лота",
        },
    };

    const terminationReasonListLPL = {
        1: {
            en_US: "Non-signing of the protocol",
            uk_UA: "Непідписання протоколу",
        },
        2: {
            en_US: "Non-signing of the contract",
            uk_UA: "Непідписання договору",
        },
        3: {
            en_US: "Non-compliance with the requirements of Article 4 of the Law",
            uk_UA: "Невідповідність вимогам статті 4 ЗУ",
        },
        4: {
            en_US: "Missing required documents or information",
            uk_UA: "Неподання обов'язкових документів або відомостей",
        },
        5: {
            en_US: "Submission of false information",
            uk_UA: "Подання неправдивих відомостей",
        },
        6: {
            en_US: "Judgments and other grounds",
            uk_UA: "Судові рішення та інші підстави",
        },
    };


    const terminationReasonListLA =
    {
        "1": {
            "en_US": "Refused to sign the protocol",
            "uk_UA": "Відмовився від підписання протоколу"
        },
        "2": {
            "en_US": "Refused to sign the act/contract",
            "uk_UA": "Відмовився від укладання акту/договору"
        },
        "3": {
            "en_US": "Failed to pay the proper amount for the purchased lot and/or the amount of the security payment",
            "uk_UA": "Не сплатив належну суму за придбаний лот та/або суму забезпечувального платежу"
        },
        "4": {
            "en_US": "Organizer did not sign the protocol",
            "uk_UA": "Організатор не підписав протокол"
        },
        "5": {
            "en_US": "Organizer did not sign the act/contract",
            "uk_UA": "Організатор не підписав акт/договір"
        }
    }

    const terminationReasonListLR = {
        1: {
            en_US: null,
            uk_UA: "Відмовився від підписання протоколу",
        },
        2: {
            en_US: null,
            uk_UA: "Відмовився від укладання договору",
        },
        3: {
            en_US: null,
            uk_UA: "Не надав обов’язкові документи або відомості /надав неправдиві відомості",
        },
        4: {
            en_US: null,
            uk_UA: "Не сплатив належну суму за придбаний лот та/або суму витрат на підготовку лота до продажу",
        },
        5: {
            en_US: null,
            uk_UA: "Не відповідає встановленим Кодексом вимогам",
        },
        6: {
            en_US: null,
            uk_UA: "Не отримав необхідне погодження ВРУ або КМУ",
        },
    };

    const terminationReasonListBasicSell = {
        1: {
            en_US: "Refusal or non-signing of the protocol",
            uk_UA: "Відмова або непідписання протоколу",
        },
        2: {
            en_US: "Refusal or non-signing of the contract",
            uk_UA: "Відмова або непідписання договору",
        },
        3: {
            en_US: "Missing required documents",
            uk_UA: "Відсутні обов’язкові документи",
        },
        4: {
            en_US: "Violation of the prepayment/payment",
            uk_UA: "Невнесення передоплати або оплати за договором",
        },
        5: {
            en_US: "Participation from more than 1 marketplace",
            uk_UA: "Участь в аукціоні з більше, ніж 1 майданчика",
        },
    };

    const terminationReasonListSAE = {
        "1": {
            "en_US": `Non-compliance with the requirements set forth in Article 8 of the Law of Ukraine "On Privatization of State and Communal Property, " excluding clauses 1-3`,
            "uk_UA": "Не відповідає вимогам статті 8 Закону України “Про приватизацію державного і комунального майна”, крім пунктів 1-3"
        },
        "2": {
            "en_US": "Failure to submit documents or information, the mandatory submission of which is prescribed by this Procedure",
            "uk_UA": "Не подав документи або відомості, обов’язкове подання яких передбачено цим Порядком"
        },
        "3": {
            "en_US": "Submission of false or misleading information about oneself",
            "uk_UA": "Подав неправдиві відомості про себе"
        },
        "4": {
            "en_US": "Refusal to sign the electronic auction results protocol or the sale and purchase agreement regarding the asset, as evidenced by the relevant act",
            "uk_UA": "Відмовився від підписання протоколу про результати електронного аукціону або договору купівлі-продажу щодо того самого активу, що підтверджується відповідним актом"
        },
        "5": {
            "en_US": "Failure to pay the asset sale price within the deadline established by this Procedure, as evidenced by the relevant act",
            "uk_UA": "Не сплатив ціну реалізації активу у строк, встановлений цим Порядком, щодо того самого активу, що підтверджується відповідним актом"
        },
        "6": {
            "en_US": "Other",
            "uk_UA": "Інше"
        },
    };

    const terminationReasonListAPE = {
        "1": {
            "en_US": "Is an employee of the tender organizer",
            "uk_UA": "Є працівником організатора торгів"
        },
        "2": {
            "en_US": "Failed to submit documents or information required by this Procedure",
            "uk_UA": "Не подав документи або відомості, обов’язкове подання яких передбачено цим Порядком"
        },
        "3": {
            "en_US": "Submitted false information about yourself",
            "uk_UA": "Подав неправдиві відомості про себе"
        },
        "4": {
            "en_US": "He has already won previous auctions for this lot, where he did not sign a protocol or contract, did not pay for the lot on time or in full",
            "uk_UA": "Вже перемагав у попередніх аукціонах по цьому лоту, де не підписав протокол чи договір, не сплатив за лот вчасно або не в повному обсязі"
        },
        "5": {
            "en_US": "Cannot be a buyer in accordance with clause 12 of this Procedure",
            "uk_UA": "Не може бути покупцем згідно з пунктом 12 цього Порядку"
        },
        "6": {
            "en_US": "Refused to sign the protocol",
            "uk_UA": "Відмовився від підписання протоколу"
        },
        "7": {
            "en_US": "Refused to sign the contract",
            "uk_UA": "Відмовився від підписання договору"
        },
        "8": {
            "en_US": "Failed to pay the sale price of the lot within the required time frame",
            "uk_UA": "Не сплатив ціну продажу лота у необхідні строки"
        }
    };

    const terminationReasonListSubsoil = {
        1: {
            en_US: "Refusal or non-signing of the protocol",
            uk_UA: "Непідписання протоколу",
        },
        2: {
            en_US: "Refusal or non-signing of the contract",
            uk_UA: "Непідписання договору",
        },
        3: {
            en_US: "Sanctioned participant",
            uk_UA: "Поширюються обмежувальні заходи (санкції)",
        },
        4: {
            en_US: "Failure to register a representative office",
            uk_UA: "Непроведення реєстрації представництва",
        },
        5: {
            en_US: "Violation of the payment deadline",
            uk_UA: "Невнесення сплати в установлений строк",
        },
        6: {
            en_US: "Failure to get an expert conclusion on the Environment Impact Assessment",
            uk_UA: "Неотримання висновку з оцінки впливу на довкілля",
        },
        7: {
            en_US:
                "Get an expert conclusion on the Environmental Impact Assessment justifying the inadmissibility of the planned activities",
            uk_UA: "Отримання висновку з оцінки впливу на довкілля з обґрунтуванням недопустимості провадження планованої діяльності",
        },
    };

    const terminationReasonListBankRupcy = {
        1: {
            en_US: "Refusal or non-signing of the protocol",
            uk_UA: "Відмова або непідписання протоколу",
        },
        2: {
            en_US: "Refusal or non-signing of the contract",
            uk_UA: "Відмова або непідписання акту",
        },
        3: {
            en_US: "Violation of the prepayment/payment",
            uk_UA: "Невнесення оплати за лот",
        },
    };

    const terminationReasonListRegulationsPropertyLease = {
        1: {
            en_US: "Refusal or non-signing of the protocol",
            uk_UA: "Відмова або непідписання протоколу",
        },
        2: {
            en_US: "Refusal or non-signing of the contract",
            uk_UA: "Відмова або непідписання договору",
        },
        3: {
            en_US: "Missing required documents",
            uk_UA: "Відсутні обов’язкові документи",
        },
        4: {
            en_US: "Violation of the prepayment/payment",
            uk_UA: "Невнесення передоплати або оплати за договором",
        },
        5: {
            en_US: "Participation from more than 1 marketplace",
            uk_UA: "Участь в аукціоні з більше, ніж 1 майданчика",
        },
    };

    const terminationReasonListCommercialPropertyLease = {
        1: {
            en_US: "Refusal or non-signing of the protocol",
            uk_UA: "Відмова або непідписання протоколу",
        },
        2: {
            en_US: "Refusal or non-signing of the contract",
            uk_UA: "Відмова або непідписання договору",
        },
        3: {
            en_US: "Missing required documents",
            uk_UA: "Відсутні обов’язкові документи",
        },
        4: {
            en_US: "Violation of the prepayment/payment",
            uk_UA: "Невнесення передоплати або оплати за договором",
        },
        5: {
            en_US: "Participation from more than 1 marketplace",
            uk_UA: "Участь в аукціоні з більше, ніж 1 майданчика",
        },
    };

    const terminationReasonListSP = {
        1: {
            en_US: 'Does not meet the requirements of Article 8 of the Law "On privatization of state and municipal property"',
            uk_UA: 'Не відповідає вимогам статті 8 ЗУ "Про приватизацію державного і комунального майна"',
        },
        2: {
            en_US:
                'No documents or information have been submitted, the mandatory submission of which is provided by the Law "On Privatization of State and Communal Property"',
            uk_UA:
                'Не подав документи або відомості, обов’язкове подання яких передбачено ЗУ “Про приватизацію державного і комунального майна"',
        },
        3: {
            en_US: "False information about yourself",
            uk_UA: "Подав неправдиві відомості про себе",
        },
        4: {
            en_US: "Refusal to sign the protocol on the results of the electronic auction",
            uk_UA: "Відмовився від підписання протоколу про результати електронного аукціону",
        },
        5: {
            en_US: "Refusal to enter into an agreement",
            uk_UA: "Відмовився від укладення договору",
        },
        6: {
            en_US: "Refusal to sign the protocol or the contract of sale in the auction for the sale of the same object",
            uk_UA:
                "Відмовився від підписання протоколу аукціону або договору купівлі-продажу в аукціоні з продажу того самого об’єкта приватизації, що підтверджується відповідним актом",
        },
        7: {
            en_US: "No payment of the sale price",
            uk_UA: "Не сплатив ціну продажу об'єкта приватизації у встановлений строк",
        },
        8: {
            en_US: "No payment of the sale price in the auction for the sale of the same object",
            uk_UA:
                "Не сплатив ціну продажу об’єкта приватизації у встановлений строк щодо того самого об’єкта приватизації, що підтверджується відповідним актом",
        },
    };

    const terminationReasonListNL = {
        1: {
            en_US: "Refused to sign the contract/protocol",
            uk_UA: "Відмовився від підписання договору/протоколу",
        },
        2: {
            en_US:
                "The winner of the auction is a debtor and/or guarantor under credit agreements and agreements to ensure the fulfillment of obligations",
            uk_UA:
                "Переможець аукціону є боржником та/або поручителем за кредитними договорами та договорами забезпечення виконання зобов'язань",
        },
        3: {
            en_US: "Knowingly gave false information",
            uk_UA: "Свідомо надав неправдиву інформацію",
        },
        4: {
            en_US: "Full payment for the lot was not made on time/the winner refused to pay",
            uk_UA: "Повна оплата коштів за лот не здійснена в строк/відмовився від оплати",
        },
        5: {
            en_US: "The winner of the auction participated in auctions from several marketplace",
            uk_UA: "Переможець аукціону брав участь в аукціонах з кількох майданчиків",
        },
        6: {
            en_US: "Other",
            uk_UA: "Інше",
        },
    };

    const terminationReasonListLP = {
        "1": {
            "en_US": "Does not meet the requirements of Article 8 of the Law \\\"On privatization of state and municipal property",
            "uk_UA": "Не відповідає вимогам статті 8 ЗУ \"Про приватизацію державного і комунального майна\""
        },
        "2": {
            "en_US": "No documents or information have been submitted, the mandatory submission of which is provided by the Law \\\"On Privatization of State and Communal Property",
            "uk_UA": "Не подав документи або відомості, обов’язкове подання яких передбачено ЗУ “Про приватизацію державного і комунального майна"
        },
        "3": {
            "en_US": "Submitted false information about himself",
            "uk_UA": "Подав неправдиві відомості про себе"
        },
        "4": {
            "en_US": "Refused to sign the contract or protocol on the results of the electronic auction",
            "uk_UA": "Відмовився від підписання договору або  протоколу про результати електронного аукціону"
        },
        "5": {
            "en_US": "Refused to sign the auction protocol or contract in the auction for the sale of the same object, which is confirmed by the relevant act",
            "uk_UA": "Відмовився від підписання протоколу аукціону або договору купівлі-продажу в аукціоні з продажу того самого об’єкта приватизації, що підтверджується відповідним актом"
        },
        "6": {
            "en_US": "Is the final beneficial owner of the participant who refused to sign the auction protocol or contract in the auction for the sale of the same privatization object, which is confirmed by the relevant act",
            "uk_UA": "Є кінцевим бенефіціарним власником учасника, що відмовився  від підписання протоколу аукціону або договору в аукціоні з продажу того самого об’єкта приватизації, що підтверджується відповідним актом"
        },
        "7": {
            "en_US": "No payment of the sale price in the auction for the sale of the same object",
            "uk_UA": "Не сплатив ціну продажу об’єкта приватизації у встановлений строк щодо того самого об’єкта приватизації, що підтверджується відповідним актом"
        },
        "8": {
            "en_US": "The participant is a related person to another potential buyer who participated in the auction",
            "uk_UA": "Є пов’язаною особою з іншим потенційним покупцем, який брав участь в аукціоні"
        }
    };

    React.useEffect(() => {
        console.log("CANCELLATION FORM DATA IS");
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
        setFormdata(tmpdata);
    }, [docsorslistchange]);

    const handleChange = (e) => {
        setTerminationReasonError("");
        setTerminationReason(e.target.value);
    };

    function handleDialogClose(e) {
        setDialogopen(false);
    }

    function handleSave(e) {
        e.preventDefault();
        var method = "PUT";
        var url = "/api/cdb3/procedures/" + props.id + "/award/" + props.aid + "/documents";
        var method1 = "PATCH";
        var url1 = "/api/cdb3/procedures/" + props.id + "/award/" + props.aid + "/disqualify";
        var method2 = "PATCH";
        var url2 = "/api/cdb3/procedures/" + props.id + "/award/" + props.aid + "/status";

        if (terminationReason == "") {
            setTerminationReasonError("Поле обовʼязкове для заповнення'");
            return false;
        }

        props.setOpenLoader(true);

        fetch(url1, {
            method: method1,
            body: JSON.stringify({
                terminationReason: terminationReason,
            }),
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
                            props.setOpenLoader(false);
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    console.log(one);
                                }
                            }
                        } else {
                            fetch(url2, {
                                method: method2,
                                body: JSON.stringify({
                                    status: "unsuccessful",
                                }),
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
                                                    } else {
                                                        console.log(one);
                                                    }
                                                }
                                            } else {
                                                console.log(res);
                                                setDialogopen(false);
                                                props.DoUpdate();
                                                alert("Переможця дискваліфіковано");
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

    return (
        <div className={classes.root}>
            <Btn
                onClick={() => {
                    setDialogopen(true);
                }}
                variant="outlined"
                color="secondary"
                fullWidth
            >
                Дискваліфікувати переможця
            </Btn>
            <Dialog maxWidth="sm" fullWidth open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Внесення інформації щодо дискваліфікації переможця
                </DialogTitle>
                <DialogContent dividers>
                    {/*<TextField
                        //id="outlined-multiline-flexible"
                        label="Причина дискваліфікації/відмови учаснику"
                        className={classes.input}
                        multiline
                        rows={3}
                        fullWidth
                        required
                        size="small"
                        name="terminationReason"
                        value={terminationReason}
                        onChange={handleChange}
                        error={terminationReasonError == "" ? false : true}
                        helperText={terminationReasonError}
                        variant="outlined"
                    />*/}
                    {props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListLPL).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListLPL[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("basicSell") != -1 || props.data.sellingMethod.indexOf("commercialSell") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListBasicSell).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListBasicSell[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("sanctionedAssets") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListSAE).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListSAE[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("armaProperty") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListAPE).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListAPE[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("subsoil") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListSubsoil).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListSubsoil[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("simpleSell-withoutAuction") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            multiline
                            rows={3}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            variant="outlined"
                        />
                    ) : props.data.sellingMethod.indexOf("railway") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            multiline
                            rows={3}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            variant="outlined"
                        />
                    ) : props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListRegulationsPropertyLease).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListRegulationsPropertyLease[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("smallPrivatization") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListSP).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListSP[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("nonperformingLoans") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListNL).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListNL[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("largePrivatization") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListLP).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListLP[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("commercialPropertyLease") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListCommercialPropertyLease).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListCommercialPropertyLease[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("bankRuptcy") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListBankRupcy).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListBankRupcy[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("landRental") != -1 ||
                        props.data.sellingMethod.indexOf("landSell") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListLR).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListLR[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : props.data.sellingMethod.indexOf("landArrested") != -1 ? (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonListLA).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonListLA[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    ) : (
                        <TextField
                            //id="outlined-multiline-flexible"
                            label="Причина дискваліфікації/відмови учаснику"
                            className={classes.input}
                            fullWidth
                            required
                            size="small"
                            name="terminationReason"
                            value={terminationReason}
                            onChange={handleChange}
                            error={terminationReasonError == "" ? false : true}
                            helperText={terminationReasonError}
                            //variant="outlined"
                            select
                        >
                            {Object.keys(terminationReasonList).map((index) => {
                                return (
                                    <MenuItem key={index} value={index}>
                                        {terminationReasonList[index].uk_UA}
                                    </MenuItem>
                                );
                            })}
                        </TextField>
                    )}
                    <br />
                    {/*Object.keys(documentTypeList).map((index) => {
                        return (
                            <Uploader
                                key={index}
                                title={documentTypeList[index].uk_UA}
                                hidden={index == "auctionProtocol" || index == "digitalSignature"}
                                hint=""
                                required={false}
                                token={props.config.PROUSERTOCKEN}
                                group={index}
                                url="/api/cdb3/procedures/documents"
                                documentType={index}
                                documentOf="award"
                                maxSize={30000000}
                                docsorslist={docsorslist}
                                setDocSorsList={setDocSorsList}
                                docsorslistchange={docsorslistchange}
                                setDocSorsListChange={setDocSorsListChange}
                                documents={props.documents}
                            />
                        );
                    })*/}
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
