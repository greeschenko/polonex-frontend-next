import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { withStyles } from "@material-ui/core/styles";

import Typography from "@material-ui/core/Typography";

import Paper from "@material-ui/core/Paper";

import Btn from "../components/Btn.js";
import DoneIcon from "@material-ui/icons/Done";

import Grid from "@material-ui/core/Grid";

import ViewDocs from "./ViewDocs.js";
import InfoDocsHistory from "./InfoDocsHistory.js";
import DefList from "../components/DefList.js";

import Dialog from "@material-ui/core/Dialog";
import MuiDialogTitle from "@material-ui/core/DialogTitle";
import MuiDialogContent from "@material-ui/core/DialogContent";
import MuiDialogActions from "@material-ui/core/DialogActions";
import IconButton from "@material-ui/core/IconButton";
import CloseIcon from "@material-ui/icons/Close";

import InfoOrgOne from "./InfoOrgOne.js";

import Slide from "@material-ui/core/Slide";

import BtnWithDialog from "../components/BtnWithDialog.js";

import ProcedureStaticData from "../staticdata/procedures.json"

const formatNumber = (value) => {
    if (value === null || value === undefined) return "";

    const str = String(value).replace(",", "."); // заміна коми на крапку
    const [intPart, decimalPart] = str.split(".");
    const cleanInt = intPart.replace(/\D/g, "");
    const formattedInt = cleanInt.replace(/\B(?=(\d{3})+(?!\d))/g, " ");

    return decimalPart !== undefined ? `${formattedInt}.${decimalPart}` : formattedInt;
};

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
        padding: "1em 0",
    },
    item: {
        padding: "1.5em",
        marginBottom: "0.5em",
        cursor: "pointer",
    },
    btnwrap: {
        textAlign: "right",
    },
    btn: {
        marginLeft: "0.5em",
    },
    right: {
        textAlign: "right",
    },
    infowrap: {
        padding: "1em",
    },
}));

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

const BidStatusList = {
    draft: {
        uk_UA: "Чернетка заяви",
        en_US: "Draft of bid",
    },
    active: {
        uk_UA: "Підтверджена заява",
        en_US: "Active bid",
    },
    invalid: {
        uk_UA: "Інвалідована заява",
        en_US: "Deleted bid",
    },
    inactive: {
        uk_UA: "Деактивована заява",
        en_US: "Inactive bid",
    },
    deleted: {
        uk_UA: "Видалена заява",
        en_US: "Deleted bid",
    },
};

const UzCheckList = {
    "failed": {
        "en_US": "Failed",
        "uk_UA": "Не знайдено діючого договору"
    },
    "verified": {
        "en_US": "Bid activated. Verification completed.",
        "uk_UA": "Заяву активовано. Перевірку виконано."
    },
    "not_verified": {
        "en_US": "Bid activated without verification.",
        "uk_UA": "Заяву активовано без перевірки."
    }
};

const AwardStatusList = {
    pending_waiting: {
        uk_UA: "Очікується рішення",
        en_US: "",
    },
    pending: {
        uk_UA: "Очікується протокол",
        en_US: "Signing protocol",
    },
    active: {
        uk_UA: "Переможець. Очікується завершення аукціону",
        en_US: "Protocol signed",
    },
    cancelled: {
        uk_UA: "Учасник не став переможцем",
        en_US: "",
    },
    unsuccessful: {
        uk_UA: "Дискваліфіковано",
        en_US: "Award disqualified",
    },
};

const AwardStatusListBasicSell = {
    pending: {
        uk_UA: "Очікується протокол",
        en_US: "Protocol waiting",
    },
    pending_waiting: {
        uk_UA: "Очікується рішення",
        en_US: "Decision waiting",
    },
    active: {
        uk_UA: "Переможець. Очікується договір",
        en_US: "Winner. Contract waiting",
    },
    unsuccessful: {
        uk_UA: "Дискваліфіковано",
        en_US: "Award disqualified",
    },
    cancelled: {
        uk_UA: "Учасник не став переможцем",
        en_US: "Award cancelled",
    },
};

const AwardStatusListLPL = {
    pending: {
        uk_UA: "Очікується протокол",
        en_US: "Protocol waiting",
    },
    pending_waiting: {
        uk_UA: "Очікується рішення",
        en_US: "Desicion waiting",
    },
    active: {
        uk_UA: "Переможець. Очікується договір",
        en_US: "Winner. Contract waiting",
    },
    unsuccessful: {
        uk_UA: "Дискваліфіковано",
        en_US: "Award disqualified",
    },
    cancelled: {
        uk_UA: "Учасник не став переможцем",
        en_US: "Award cancelled",
    },
};

const AwardStatusListLR = {
    pending: {
        uk_UA: "Очікується протокол",
        en_US: "Protocol waiting",
    },
    pending_waiting: {
        uk_UA: "Очікується рішення",
        en_US: "Desicion waiting",
    },
    active: {
        uk_UA: "Переможець. Очікується договір",
        en_US: "Winner. Contract waiting",
    },
    unsuccessful: {
        uk_UA: "Дискваліфіковано",
        en_US: "Award disqualified",
    },
    cancelled: {
        uk_UA: "Учасник не став переможцем",
        en_US: "Award cancelled",
    },
};

const AwardStatusListDgf = {
    pending_waiting: {
        uk_UA: "Очікується рішення",
        en_US: "Decision waiting",
    },
    active: {
        uk_UA: "Переможець. Очікується договір",
        en_US: "Winner. Contract waiting",
    },
    unsuccessful: {
        uk_UA: "Дискваліфіковано",
        en_US: "Award disqualified",
    },
    cancelled: {
        uk_UA: "Учасник не став переможцем",
        en_US: "Award cancelled",
    },
};

const AwardStatusListSubsoil = {
    pending: {
        uk_UA: "Очікується протокол",
        en_US: "Protocol waiting",
    },
    pending_waiting: {
        uk_UA: "Очікується рішення",
        en_US: "Decision waiting",
    },
    active: {
        uk_UA: "Переможець. Очікується договір",
        en_US: "Winner. Contract waiting",
    },
    unsuccessful: {
        uk_UA: "Дискваліфіковано",
        en_US: "Award disqualified",
    },
    cancelled: {
        uk_UA: "Учасник не став переможцем",
        en_US: "Award cancelled",
    },
};

const AwardStatusListBankRuptcyWA = {
    pending: {
        uk_UA: "Очікується протокол про продаж",
        en_US: "Protocol waiting",
    },
    active: {
        uk_UA: "Очікується акт/договір про продаж майна (не обов'язково)",
        en_US: "Contract waiting",
    },
};

const AwardStatusListBankRuptcy = {
    pending: {
        uk_UA: "Очікується протокол",
        en_US: "Protocol waiting",
    },
    pending_payment: {
        uk_UA: "Очікується оплата",
        en_US: "Payment expecting",
    },
    active: {
        uk_UA: "Переможець. Очікується акт/договір",
        en_US: "Winner. Contract waiting",
    },
    unsuccessful: {
        uk_UA: "Дискваліфіковано",
        en_US: "Award disqualified",
    },
};

const AwardStatusListRL = {
    pending: {
        uk_UA: "Очікується протокол",
        en_US: "Protocol waiting",
    },
    pending_waiting: {
        uk_UA: "Очікується рішення",
        en_US: "Decision waiting",
    },
    active: {
        uk_UA: "Переможець. Очікується договір",
        en_US: "Winner. Contract waiting",
    },
    unsuccessful: {
        uk_UA: "Дискваліфіковано",
        en_US: "Award disqualified",
    },
    cancelled: {
        uk_UA: "Учасник не став переможцем",
        en_US: "Award cancelled",
    },
};

const AwardStatusListSP = {
    pending: {
        uk_UA: "Очікується протокол",
        en_US: "Protocol expecting",
    },
    pending_admission: {
        uk_UA: "Очікується рішення про викуп",
        en_US: "Redemption decision waiting",
    },
    pending_payment: {
        uk_UA: "Очікується оплата",
        en_US: "Payment expecting",
    },
    pending_waiting: {
        uk_UA: "Очікується рішення",
        en_US: "Decision waiting",
    },
    active: {
        uk_UA: "Переможець. Очікується договір",
        en_US: "Winner",
    },
    unsuccessful: {
        uk_UA: "Дискваліфіковано",
        en_US: "Award disqualified",
    },
    cancelled: {
        uk_UA: "Учасник не став переможцем",
        en_US: "Award cancelled",
    },
};

const terminationReasonListDgf = {
    1: {
        en_US: "Refusal or non-signing of the contract",
        uk_UA: "Відмовився від підписання договору",
    },
    2: {
        en_US:
            "The winner of the auction is the debtor and / or guarantor of credit agreements and agreements to ensure the fulfillment of obligations",
        uk_UA:
            "Переможець аукціону є боржником та/або поручителем за кредитними договорами та договорами забезпечення виконання зобов'язань",
    },
    3: {
        en_US: "Deadline violation of the full payment for the lot",
        uk_UA: "Повна оплата коштів за лот не здійснена в строк",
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

const terminationReasonListCSP = {
    "1": {
        "en_US": "Refusal or non-signing of the protocol",
        "uk_UA": "Відмова або непідписання протоколу"
    },
    "2": {
        "en_US": "Refusal or non-signing of the contract",
        "uk_UA": "Відмова або непідписання договору"
    },
    "3": {
        "en_US": "Missing required documents",
        "uk_UA": "Відсутні обов’язкові документи"
    },
    "4": {
        "en_US": "Violation of the prepayment/payment",
        "uk_UA": "Невнесення передоплати або оплати за договором"
    },
    "5": {
        "en_US": "Participation from more than 1 marketplace",
        "uk_UA": "Участь в аукціоні з більше, ніж 1 майданчика"
    }
};

const terminationReasonListLPL = {
    1: {
        en_US: "Non-signing of the protocol",
        uk_UA: "Непідписання протоколу",
    },
    2: {
        en_US: "Non-signing of the contract by the participant",
        uk_UA: "Непідписання договору учасником",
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
    7: {
        en_US: "Non-signing of the contract by the landlord",
        uk_UA: "Непідписання договору орендодавцем",
    },
};

const terminationReasonListLR = {
    "1": {
        "en_US": null,
        "uk_UA": "Відмовився від підписання протоколу"
    },
    "2": {
        "en_US": null,
        "uk_UA": "Відмовився від укладання договору"
    },
    "3": {
        "en_US": null,
        "uk_UA": "Не надав обов’язкові документи або відомості /надав неправдиві відомості"
    },
    "4": {
        "en_US": null,
        "uk_UA": "Не сплатив належну суму за придбаний лот та/або суму витрат на підготовку лота до продажу"
    },
    "5": {
        "en_US": null,
        "uk_UA": "Не відповідає встановленим Кодексом вимогам"
    },
    "6": {
        "en_US": null,
        "uk_UA": "Не отримав необхідне погодження ВРУ або КМУ"
    }
}

const terminationReasonListLA = {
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
        en_US: "Get an expert conclusion on the Environmental Impact Assessment justifying the inadmissibility of the planned activities",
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

const DatePeriodFormater = (period) => {
    var res = "";
    if (period) {
        if (period.startDate && period.startDate != "") {
            var start = new Date(period.startDate);
            res += "з " + start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
        }
        if (period.endDate && period.endDate != "") {
            var stop = new Date(period.endDate);
            res += " по " + stop.toLocaleDateString("uk-UA") + " " + stop.toLocaleTimeString("uk-UA");
        }
    }
    return res;
};

const DateFormater = (date) => {
    var res = "";
    if (date != "") {
        var start = new Date(date);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return res;
};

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

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

function InitialValueAmount(props) {
    return (<div>
        {Object.keys(props.data.bids).map((i) => {
            if (
                props.data.bids[i].id == props.data.awards[props.index].bidId &&
                props.data.bids[i].initialValueAmount &&
                props.data.bids[i].initialValueAmount != 0
            ) {
                return (
                    <div>
                        <span key={i}> {props.data.bids[i].initialValueAmount} Грн.</span>
                    </div>
                );
            } else {
                return false;
            }
        })}
    </div>);
}

function BidInfo(props) {
    const [open, setOpen] = React.useState(false);

    const handleDialogOpen = () => {
        setOpen(true);
    };

    const handleDialogClose = () => {
        setOpen(false);
    };

    return (
        <div>
            <Btn onClick={handleDialogOpen} variant="outlined" color="primary" size="small">
                Заява на участь
            </Btn>
            <Dialog fullWidth={true} maxWidth={"md"} open={open} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Заява на участь
                </DialogTitle>
                <DialogContent dividers>
                    {props.data.sellingMethod.indexOf("simpleSell-withoutAuction") == -1 &&
                        props.data.sellingMethod.indexOf("commercialPropertyLease-dutch") == -1 &&
                        props.data.sellingMethod.indexOf("armaProperty-dutch") == -1 &&
                        props.data.sellingMethod.indexOf("largePrivatization") == -1 ? (
                        <div>
                            <b>{"Розмір цінової пропозиції: "}</b>
                            {Object.keys(props.data.bids).map((i) => {
                                if (props.data.bids[i].id == props.data.awards[props.index].bidId) {
                                    return <span key={i}> {props.data.bids[i].value.amount} Грн.</span>;
                                } else {
                                    return false;
                                }
                            })}
                        </div>
                    ) : (
                        ""
                    )}
                    <div>
                        {Object.keys(props.data.bids).map((i) => {
                            if (
                                props.data.bids[i].id == props.data.awards[props.index].bidId &&
                                props.data.bids[i].initialValueAmount &&
                                props.data.bids[i].initialValueAmount != 0
                            ) {
                                return (
                                    <div>
                                        <b>{"Закрита цінова пропозиція: "}</b>
                                        <span key={i}> {props.data.bids[i].initialValueAmount} Грн.</span>
                                    </div>
                                );
                            } else {
                                return false;
                            }
                        })}
                    </div>
                    <div>
                        <b>{"Реквізити учасника: "}</b>
                        {props.data.awards[props.index].buyers[0].identifier.legalName.uk_UA +
                            ", " +
                            props.data.awards[props.index].buyers[0].identifier.scheme +
                            " " +
                            props.data.awards[props.index].buyers[0].identifier.id}
                    </div>
                    <br />
                    {Object.keys(props.data.bids).map((i) => {
                        if (props.data.bids[i].id == props.data.awards[props.index].bidId) {
                            return (
                                <div key={i}>
                                    {props.data.bids[i].documents && props.data.bids[i].documents.length > 0 ? (
                                        <div>
                                            <Typography variant="subtitle2" gutterBottom>
                                                Документи заявки учасника
                                            </Typography>
                                            <ViewDocs
                                                aid={props.id}
                                                bid={props.data.bids[i].id}
                                                config={props.config}
                                                documents={props.data.bids[i].documents}
                                                typeList={props.docList}
                                            />
                                            {props.config.PROUSERROLE == "memb" &&
                                                props.userdata &&
                                                props.userdata.length > 0 &&
                                                props.userdata.id == props.data.bids[i].id ? (
                                                <InfoDocsHistory
                                                    token={props.config.PROUSERTOCKEN}
                                                    setOpenLoader={props.setOpenLoader}
                                                    typeList={props.docList}
                                                    url={
                                                        "/api/cdb3/procedures/" +
                                                        props.id +
                                                        "/bid/" +
                                                        props.data.bids[i].id +
                                                        "/documents/history/private"
                                                    }
                                                />
                                            ) : (
                                                <InfoDocsHistory
                                                    token=""
                                                    setOpenLoader={props.setOpenLoader}
                                                    typeList={props.docList}
                                                    url={
                                                        "/api/cdb3/procedures/" +
                                                        props.id +
                                                        "/bid/" +
                                                        props.data.bids[i].id +
                                                        "/documents/history"
                                                    }
                                                />
                                            )}
                                        </div>
                                    ) : (
                                        <div></div>
                                    )}
                                </div>
                            );
                        } else {
                            return false;
                        }
                    })}
                </DialogContent>
            </Dialog>
        </div>
    );
}

function BidItem(props) {
    const classes = useStyles();
    const [open, setOpen] = React.useState(false);

    const togleOpen = () => {
        setOpen(!open);
    };

    const handleAccepte = (id) => {
        var method = "PATCH";
        var url = "/api/cdb3/procedures/" + props.id + "/bid/" + id + "/status";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                status: "active",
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
                            console.log(res.error);
                        } else {
                            alert("Пропозиція кваліфікована успішно");
                            props.DoUpdate();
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
    };

    const handleDelete = (id) => {
        var method = "DELETE";
        var url = "/api/cdb3/procedures/" + props.id + "/bid/" + id + "/delete";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            /*body: JSON.stringify({
                status: "active",
            }),*/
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
                            console.log(res.error);
                        } else {
                            alert("Пропозицію видалено успішно");
                            props.DoUpdate();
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
    };

    return (
        <div>
            <Paper onClick={togleOpen} className={classes.item}>
                <Grid container direction="row" justify="center" alignItems="center">
                    <Grid item xs={5}>
                        {props.data[props.index].bidders[0].identifier.legalName.uk_UA}
                    </Grid>
                    <Grid item xs={7}>
                        <Grid container direction="row" justify="center" alignItems="center">
                            <Grid item xs={6} className={classes.right}>
                                {props.data[props.index].value && props.data[props.index].value.amount != 0
                                    ? formatNumber(props.data[props.index].value.amount) + " грн."
                                    : ""}
                            </Grid>
                            <Grid item xs={6} className={classes.right}>
                                {props.data[props.index].status ? BidStatusList[props.data[props.index].status].uk_UA : "Чернетка заяви"}
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Paper>
            <div style={{ display: open ? "block" : "none" }}>
                {props.config.PROUSERROLE == "admin" && props.data[props.index].status != "active" ? (
                    <Grid container justifyContent="flex-end" spacing={2}>
                        <Grid item style={{ flexGrow: 1 }}></Grid>
                        <Grid item>
                            <BtnWithDialog
                                handleConfirm={handleDelete.bind(this, props.data[props.index].id)}
                                dialogtitle="Підтвердіть видалення пропозиції. Дія незворотна!"
                                btntitle="Видалити"
                                variant="outlined"
                                color="secondary"
                                fullWidth={false}
                            />
                        </Grid>
                        <Grid item>
                            <Btn
                                onClick={handleAccepte.bind(this, props.data[props.index].id)}
                                variant="outlined"
                                color="primary"
                                size="medium"
                            >
                                <DoneIcon />
                                Кваліфікувати
                            </Btn>
                        </Grid>
                    </Grid>
                ) : (
                    ""
                )}
                <div className={classes.infowrap}>
                    <DefList
                        data={[
                            {
                                name: "ID",
                                value: props.data[props.index].id,
                                hint: "",
                            },
                            {
                                name: "Пропозиція",
                                value: props.data[props.index].value ? formatNumber(props.data[props.index].value.amount) + "грн." : "",
                                hint: "",
                            },
                            {
                                name: "Статус",
                                value: props.data[props.index].status
                                    ? BidStatusList[props.data[props.index].status].uk_UA
                                    : "Чернетка заяви",
                                hint: "",
                            },
                            {
                                name: "Інформація про учасника",
                                value:
                                    props.data[props.index].bidders[0].identifier.legalName.uk_UA +
                                    ", " +
                                    props.data[props.index].bidders[0].identifier.scheme +
                                    " " +
                                    props.data[props.index].bidders[0].identifier.id,
                                hint: "",
                            },
                            {
                                name: "Дата заяви на участь",
                                value: props.data[props.index].datePublished,
                                hint: "",
                            },
                            {
                                name: "Результат перевірки договору з УЗ",
                                value:
                                    UzCheckList?.[
                                        props?.data?.[props?.index]?.uzAgreementCheck
                                    ]?.uk_UA ?? "",
                                hint: "",
                            },
                        ]}
                    />
                </div>
                <ViewDocs
                    aid={props.id}
                    bid={props.data[props.index].id}
                    config={props.config}
                    documents={props.data[props.index].documents}
                />
                {props.data[props.index].documents && props.data[props.index].documents.length > 0 ? (
                    <InfoDocsHistory
                        token=""
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/bid/" + props.data[props.index].id + "/documents/history"}
                    />
                ) : (
                    <div></div>
                )}
            </div>
        </div>
    );
}

const TypeListRL = {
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
        en_US: "Refusal act",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
    },
};

const TypeList = {
    auctionProtocol: {
        uk_UA: "Протокол аукціону",
        en_US: "Auction protocol",
    },
    rejectionProtocol: {
        uk_UA: "Протокол відхилення",
        en_US: "Rejection protocol",
    },
    act: {
        uk_UA: "Акт про відмову",
        en_US: "Cancellation act",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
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
    1: {
        en_US: 'Does not meet the requirements of Article 8 of the Law \\"On privatization of state and municipal property',
        uk_UA: 'Не відповідає вимогам статті 8 ЗУ "Про приватизацію державного і комунального майна"',
    },
    2: {
        en_US:
            'No documents or information have been submitted, the mandatory submission of which is provided by the Law \\"On Privatization of State and Communal Property',
        uk_UA:
            "Не подав документи або відомості, обов’язкове подання яких передбачено ЗУ “Про приватизацію державного і комунального майна",
    },
    3: {
        en_US: "Submitted false information about himself",
        uk_UA: "Подав неправдиві відомості про себе",
    },
    4: {
        en_US: "Refused to sign the contract or protocol on the results of the electronic auction",
        uk_UA: "Відмовився від підписання договору або  протоколу про результати електронного аукціону",
    },
    5: {
        en_US:
            "Refused to sign the auction protocol or contract in the auction for the sale of the same object, which is confirmed by the relevant act",
        uk_UA:
            "Відмовився від підписання протоколу аукціону або договору купівлі-продажу в аукціоні з продажу того самого об’єкта приватизації, що підтверджується відповідним актом",
    },
    6: {
        en_US:
            "Is the final beneficial owner of the participant who refused to sign the auction protocol or contract in the auction for the sale of the same privatization object, which is confirmed by the relevant act",
        uk_UA:
            "Є кінцевим бенефіціарним власником учасника, що відмовився  від підписання протоколу аукціону або договору в аукціоні з продажу того самого об’єкта приватизації, що підтверджується відповідним актом",
    },
    7: {
        en_US: "No payment of the sale price in the auction for the sale of the same object",
        uk_UA:
            "Не сплатив ціну продажу об’єкта приватизації у встановлений строк щодо того самого об’єкта приватизації, що підтверджується відповідним актом",
    },
    8: {
        en_US: "The participant is a related person to another potential buyer who participated in the auction",
        uk_UA: "Є пов’язаною особою з іншим потенційним покупцем, який брав участь в аукціоні",
    },
};

export default function InfoBids(props) {
    const classes = useStyles();
    const [doclistchange, setStatuschange] = React.useState("");
    const [docList, setDocList] = React.useState({});
    const [docListAward, setDocListAward] = React.useState({});

    React.useEffect(() => {
        const res = props.data.status;

        const typeList = [
            "renewables",
            "subsoil-english",
            "subsoil-dutch",
            "timber-english",
            "timber-multiAwards",
            "railwayCargo-english",
            "railwayCargo-dutch",
            "dgf-english",
            "dgf-dutch",
            "basicSell-english",
            "basicSell-dutch",
            "basicSell-withoutAuction",
            "legitimatePropertyLease-english",
            "legitimatePropertyLease-dutch",
            "legitimatePropertyLease-priorityEnglish",
            "landArrested-english",
            "landArrested-withoutAuction",
            "landArrested-priorityEnglish",
            "landRental-english",
            "landSell-english",
            "landSell-priorityEnglish",
            "arrestedAssets-english",
            "alienation-english",
            "commercialSell-english",
            "commercialSell-dutch",
            "commercialSell-priorityEnglish",
            "bankRuptcy-english",
            "bankRuptcy-dutch",
            "bankRuptcy-withoutAuction",
            "simpleSell-withoutAuction",
            "regulationsPropertyLease-english",
            "regulationsPropertyLease-dutch",
            "commercialPropertyLease-english",
            "commercialPropertyLease-dutch",
            "smallPrivatization-english",
            "smallPrivatization-dutch",
            "largePrivatization-english",
            "armaProperty-english",
            "armaProperty-dutch",
            "sanctionedAssets-english",
            "sanctionedAssets-dutch",
        ];

        typeList.map((index) => {
            if (props.data.sellingMethod.indexOf(index) != -1) {
                fetch("https://procedure-sandbox.prozorro.sale/api/legal_names/" + index, {
                    method: "GET",
                    //body: JSON.stringify(a),
                    headers: {
                        "Content-Type": "application/json",
                        //"Authorization": "Bearer " + props.app.state.userdata.token
                    },
                    credentials: "same-origin",
                }).then(
                    function(response) {
                        if (response.status === 200) {
                            response.json().then(function(res) {
                                setDocList(res.documentType.bid);
                                setDocListAward(res.documentType.award);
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
    }, [doclistchange]);

    const getTerminationReasonList = (tR) => {
        var res = "";
        if (tR && tR != "") {
            if (props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1) {
                res = terminationReasonListLPL[tR] ? terminationReasonListLPL[tR].uk_UA : tR;
            } else if (props.data.sellingMethod.indexOf("armaProperty") != -1) {
                res = terminationReasonListAPE[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("basicSell-english") != -1) {
                res = terminationReasonListBasicSell[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("basicSell-dutch") != -1) {
                res = terminationReasonListBasicSell[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("commercialSell-priorityEnglish") != -1) {
                res = terminationReasonListCSP[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("basicSell-withoutAuction") != -1) {
                res = "";
            } else if (props.data.sellingMethod.indexOf("simpleSell-withoutAuction") != -1) {
                res = tR;
            } else if (props.data.sellingMethod.indexOf("railway") != -1) {
                res = tR;
            } else if (props.data.sellingMethod.indexOf("dgf") != -1) {
                res = terminationReasonListDgf[tR] ? terminationReasonListDgf[tR].uk_UA : tR;
            } else if (props.data.sellingMethod.indexOf("subsoil") != -1) {
                res = terminationReasonListSubsoil[tR] ? terminationReasonListSubsoil[tR].uk_UA : "";
            } else if (props.data.sellingMethod.indexOf("bankRuptcy") != -1) {
                res = terminationReasonListBankRupcy[tR] ? terminationReasonListBankRupcy[tR].uk_UA : "";
            } else if (props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1) {
                res = terminationReasonListRegulationsPropertyLease[tR] ? terminationReasonListRegulationsPropertyLease[tR].uk_UA : "";
            } else if (props.data.sellingMethod.indexOf("commercialPropertyLease") != -1) {
                res = terminationReasonListCommercialPropertyLease[tR] ? terminationReasonListCommercialPropertyLease[tR].uk_UA : "";
            } else if (props.data.sellingMethod.indexOf("smallPrivatization") != -1) {
                res = terminationReasonListSP[tR] ? terminationReasonListSP[tR].uk_UA : "";
            } else if (props.data.sellingMethod.indexOf("nonperformingLoans") != -1) {
                res = terminationReasonListSP[tR] ? terminationReasonListNL[tR].uk_UA : "";
            } else if (props.data.sellingMethod.indexOf("largePrivatization") != -1) {
                res = terminationReasonListLP[tR] ? terminationReasonListLP[tR].uk_UA : "";
            } else if (props.data.sellingMethod.indexOf("landRental") != -1 || props.data.sellingMethod.indexOf("landSell") != -1) {
                res = terminationReasonListLR[tR] ? terminationReasonListLR[tR].uk_UA : tR;
            } else if (props.data.sellingMethod.indexOf("landArrested") != -1) {
                res = terminationReasonListLA[tR] ? terminationReasonListLA[tR].uk_UA : tR;
            } else if (props.data.sellingMethod.indexOf("sanctionedAssets") != -1) {
                res = terminationReasonListSAE[tR] ? terminationReasonListSAE[tR].uk_UA : tR;
            } else {
                res = terminationReasonList[tR].uk_UA;
            }
        }
        return res;
    };

    const getAwardTypeList = () => {
        var res = {};
        if (props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1) {
            res = TypeListRL;
        } else {
            res = TypeList;
        }
        return res;
    };

    const getAwardStatus = (status) => {
        /*var res = "";

        if (tR && tR != "") {
            if (props.data.sellingMethod.indexOf("legitimatePropertyLease") != -1) {
                res = AwardStatusListLPL[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("basicSell") != -1) {
                res = AwardStatusListBasicSell[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("dgf") != -1) {
                res = AwardStatusListDgf[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("subsoil") != -1) {
                res = AwardStatusListSubsoil[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("bankRuptcy-withoutAuction") != -1) {
                res = AwardStatusListBankRuptcyWA[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("bankRuptcy") != -1) {
                res = AwardStatusListBankRuptcy[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1) {
                res = AwardStatusListRL[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("commercialPropertyLease") != -1) {
                res = AwardStatusListRL[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("smallPrivatization") != -1) {
                res = AwardStatusListSP[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("largePrivatization") != -1) {
                res = AwardStatusListSP[tR].uk_UA;
            } else if (props.data.sellingMethod.indexOf("landRental") != -1 || props.data.sellingMethod.indexOf("landSell") != -1) {
                res = AwardStatusListLR[tR].uk_UA;
            } else {
                res = AwardStatusList[tR].uk_UA;
            }
        }
        return res;*/

        var res = "";
        var list = [];
        var statuslist = {};
        var t = props.data.sellingMethod
        t = t.replace("-fast", "");
        t = t.replace("-manual", "");
        t = t.replace("-auction", "");
        t = t.replace("-qualification", "");
        t = t.replace("-initial", "");
        t = t.replace("-prod", "");
        t = t.replace("-ultra", "");
        list = ProcedureStaticData[t];

        statuslist = list.status.award

        res = statuslist[status] ? statuslist[status].uk_UA : status;

        return res;
    };

    return (
        <div className={classes.root}>
            {props.data.awards && props.data.awards.length > 0 ? (
                <div>
                    <br />
                    <br />
                    <Typography className={classes.title} component="h1" variant="h5">
                        Рішення щодо кваліфікації учасників
                    </Typography>
                    {Object.keys(props.data.awards).map((index) => {
                        return (
                            <div key={index}>
                                <div className={classes.btnwrap}></div>
                                <Grid container direction="row">
                                    <Grid item md={8} xs={12}>
                                        <DefList
                                            data={[
                                                {
                                                    name: "ID",
                                                    value: props.data.awards[index].id,
                                                    hint: "",
                                                },
                                                {
                                                    name: "Назва рішення про передачу права",
                                                    value: props.data.awards[index].title
                                                        ? props.data.awards[index].title.uk_UA
                                                        : "",
                                                    hint: "",
                                                },
                                                {
                                                    name: "Опис рішення про передачу права",
                                                    value: props.data.awards[index].description
                                                        ? props.data.awards[index].description.uk_UA
                                                        : "",
                                                    hint: "",
                                                },
                                                {
                                                    name: "Цінова пропозиція",
                                                    value: props.data.awards[index].value
                                                        ? props.data.awards[index].value.amount + " грн."
                                                        : "",
                                                    hint: "",
                                                },
                                                {
                                                    name: "Закрита цінова пропозиція",
                                                    value: props.data.bids != undefined && props.data.sellingMethod.indexOf("dutch") == -1 ? <InitialValueAmount data={props.data} index={index} /> : "",
                                                    hint: "",
                                                },
                                                {
                                                    name: "Оплата за участь",
                                                    value:
                                                        props.data.awards[index].participationPayment != undefined
                                                            ? props.data.awards[index].participationPayment
                                                                ? "Так"
                                                                : "Ні"
                                                            : "",
                                                    hint: "",
                                                },
                                                {
                                                    name: "Статус кваліфікації учасника аукціону",
                                                    value: getAwardStatus(props.data.awards[index].status),
                                                    //value: props.data.awards[index].status,
                                                    hint: "",
                                                },
                                                {
                                                    name: "Причина дискваліфікації/відмови учаснику",
                                                    value: getTerminationReasonList(props.data.awards[index].terminationReason),
                                                    hint: "",
                                                },
                                                {
                                                    name:
                                                        <Typography style={{ marginTop: "2em" }} component="h1" variant="h5">
                                                            Інформація про учасника
                                                        </Typography>,
                                                    value: (
                                                        /*props.data.awards[index].buyers[0].identifier.legalName.uk_UA +
                                                        ", " +
                                                        props.data.awards[index].buyers[0].identifier.scheme +
                                                        " " +
                                                        props.data.awards[index].buyers[0].identifier.id,*/
                                                        <div style={{ paddingLeft: "1em" }}>
                                                            <InfoOrgOne data={props.data.awards[index].buyers[0]} />
                                                        </div>
                                                    ),
                                                    hint: "",
                                                },
                                                {
                                                    name: "Чи внесена часткова оплата?",
                                                    value: props.data.awards[index].isPartiallyPaid ? "Так" : "",
                                                    hint: "",
                                                },
                                                {
                                                    name: "Підтвердження оплати",
                                                    value:
                                                        props.data.awards[index].paymentReceived === undefined
                                                            ? ""
                                                            : props.data.awards[index].paymentReceived
                                                                ? "Так"
                                                                : "Ні",
                                                    hint: "",
                                                },
                                                {
                                                    name: "Період підписання протоколу",
                                                    value: DatePeriodFormater(props.data.awards[index].verificationPeriod),
                                                    hint: "",
                                                },
                                                {
                                                    name: "Період оплати",
                                                    value:
                                                        props.data.awards[index].paymentPeriod != undefined
                                                            ? DatePeriodFormater(props.data.awards[index].paymentPeriod)
                                                            : "",
                                                    hint: "",
                                                },
                                                {
                                                    name: "Період сплати забезпечувального платежу",
                                                    value:
                                                        props.data.awards[index].PREpaymentPeriod != undefined
                                                            ? DatePeriodFormater(props.data.awards[index].PREpaymentPeriod)
                                                            : "",
                                                    hint: "",
                                                },
                                                {
                                                    name: "Період підписання договору",
                                                    value: DatePeriodFormater(props.data.awards[index].signaturePeriod),
                                                    hint: "",
                                                },
                                                {
                                                    name: "Період публікації договору",
                                                    value: DatePeriodFormater(props.data.awards[index].signingPeriod),
                                                    hint: "",
                                                },
                                                {
                                                    name: "Період публікації рішення про викуп",
                                                    value: DatePeriodFormater(props.data.admissionPeriod),
                                                    hint: "",
                                                },
                                                {
                                                    name: "Дата публікації рішення про передачу права",
                                                    value: props.data.sellingMethod.indexOf("priorityEnglish") != -1 ? DateFormater(props.data.datePublished) : "",
                                                    hint: "",
                                                },
                                                {
                                                    name: "Дата редагування",
                                                    value: DateFormater(props.data.dateModified),
                                                    hint: "",
                                                },
                                            ]}
                                        />
                                    </Grid>
                                    <Grid item md={4} xs={12} style={{ textAlign: "right", paddingTop: "2em" }}>
                                        {props.data.bids != undefined ? (
                                            <BidInfo
                                                id={props.id}
                                                data={props.data}
                                                config={props.config}
                                                index={index}
                                                userdata={props.userdata}
                                                docList={docList}
                                                setOpenLoader={props.setOpenLoader}
                                            />
                                        ) : (
                                            ""
                                        )}
                                    </Grid>
                                </Grid>
                                <div>
                                    <Typography variant="subtitle2" gutterBottom>
                                        Документи рішення
                                    </Typography>
                                    <ViewDocs
                                        config={props.config}
                                        typeList={docListAward}
                                        documents={props.data.awards[index].documents}
                                    />
                                    <InfoDocsHistory
                                        token=""
                                        typeList={docListAward}
                                        setOpenLoader={props.setOpenLoader}
                                        url={
                                            "/api/cdb3/procedures/" +
                                            props.id +
                                            "/award/" +
                                            props.data.awards[index].id +
                                            "/documents/history"
                                        }
                                    />
                                </div>
                                {props.data.bids != undefined &&
                                    Object.keys(props.data.bids).map((i) => {
                                        if (props.data.bids[i].id == props.data.awards[index].bidId) {
                                            return (
                                                <div key={i}>
                                                    {props.data.bids[i].documents && props.data.bids[i].documents.length > 0 ? (
                                                        <div>
                                                            <Typography variant="subtitle2" gutterBottom>
                                                                Документи заявки учасника
                                                            </Typography>

                                                            <ViewDocs
                                                                aid={props.id}
                                                                bid={props.data.bids[i].id}
                                                                config={props.config}
                                                                documents={props.data.bids[i].documents}
                                                                typeList={docList}
                                                            />

                                                            {props.config.PROUSERROLE == "memb" &&
                                                                props.userdata &&
                                                                Object.keys(props.userdata).length > 0 &&
                                                                props.userdata.id == props.data.bids[i].id ? (
                                                                <InfoDocsHistory
                                                                    setOpenLoader={props.setOpenLoader}
                                                                    token={props.config.PROUSERTOCKEN}
                                                                    typeList={docList}
                                                                    url={
                                                                        "/api/cdb3/procedures/" +
                                                                        props.id +
                                                                        "/bid/" +
                                                                        props.data.bids[i].id +
                                                                        "/documents/history/private"
                                                                    }
                                                                />
                                                            ) : (
                                                                <InfoDocsHistory
                                                                    token=""
                                                                    setOpenLoader={props.setOpenLoader}
                                                                    typeList={docList}
                                                                    url={
                                                                        "/api/cdb3/procedures/" +
                                                                        props.id +
                                                                        "/bid/" +
                                                                        props.data.bids[i].id +
                                                                        "/documents/history"
                                                                    }
                                                                />
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <div></div>
                                                    )}
                                                </div>
                                            );
                                        } else {
                                            return false;
                                        }
                                    })}
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div></div>
            )}
            {props.userdata && props.userdata.length > 0 ? (
                <div>
                    <Typography className={classes.title} component="h1" variant="h5">
                        Пропозиції майданчика
                    </Typography>
                    {Object.keys(props.userdata).map((index) => {
                        return (
                            <BidItem
                                DoUpdate={props.DoUpdate}
                                docList={docList}
                                id={props.id}
                                config={props.config}
                                data={props.userdata}
                                index={index}
                                key={index}
                                setOpenLoader={props.setOpenLoader}
                            />
                        );
                    })}
                </div>
            ) : (
                <div></div>
            )}
            {props.data.bids && props.data.bids.length > 0 ? (
                <div>
                    <Typography className={classes.title} component="h1" variant="h5">
                        Заяви учасників
                    </Typography>
                    {Object.keys(
                        props.data.bids.sort((a, b) => {
                            if (!a.value) {
                                a.value = {
                                    amount: 0,
                                };
                            }
                            if (!b.value) {
                                b.value = {
                                    amount: 0,
                                };
                            }
                            return a.value.amount > b.value.amount ? -1 : b.value.amount > a.value.amount ? 1 : 0;
                        })
                    ).map((index) => {
                        return (
                            <div>
                                {props.data.bids[index].status == "active" ||
                                    props.data.bids[index].status == "invalid" ||
                                    props.config.PROUSERROLE == "admin" ? (
                                    <BidItem
                                        id={props.id}
                                        docList={docList}
                                        DoUpdate={props.DoUpdate}
                                        config={props.config}
                                        data={props.data.bids}
                                        index={index}
                                        key={index}
                                        setOpenLoader={props.setOpenLoader}
                                    />
                                ) : (
                                    ""
                                )}
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div></div>
            )}
        </div>
    );
}
