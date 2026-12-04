import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";

import ViewDocs from "./ViewDocs.js";

import InfoDocsHistory from "./InfoDocsHistory.js";

const useStyles = makeStyles((theme) => ({
    root: {
        backgrounColor: "white",
        padding: "1em 0",
    },
    orders: {
        margin: "0.5em 0",
        textAlign: "justify",
    },
    doc: {
        display: "flex",
        borderBottom: "1px solid #ccc",
        "& > *": {
            margin: theme.spacing(1),
        },
    },
    doctitle: {
        flexGrow: 1,
    },
    title: {
        padding: "1em 0",
    },
    uploadAllWrap: {
        textAlign: "right",
        paddingTop: "2.5em !important",
    },
}));

const landArrestedList = {
    "illustration": {
        "uk_UA": "Фотографічні зображення земельної ділянки та ілюстрації",
        "en_US": "Illustration"
    },
    "notice": {
        "uk_UA": "Паспорт торгів",
        "en_US": "Auction notice"
    },
    "technicalSpecifications": {
        "uk_UA": "Копії документів та матеріалів на лот",
        "en_US": "Technical specifications"
    },
    "evaluationCriteria": {
        "uk_UA": "Кваліфікаційні вимоги",
        "en_US": "Evaluation criteria"
    },
    "contractProforma": {
        "uk_UA": "Проєкт акту/договору",
        "en_US": "Act/contract proforma"
    },
    "clarifications": {
        "uk_UA": "Погодження змін до опису лоту. Опис причин редагування",
        "en_US": "Clarifications"
    },
    "digitalSignature": {
        "uk_UA": "Цифровий підпис",
        "en_US": "Digital signature"
    }
};

const landTypeList = {
    illustration: {
        uk_UA: "Фотографічні зображення земельної ділянки та ілюстрації",
        en_US: "Illustration",
    },
    notice: {
        uk_UA: "Паспорт торгів",
        en_US: "Auction notice",
    },
    technicalSpecifications: {
        uk_UA: "Копії документів та матеріалів на лот",
        en_US: "Technical specifications",
    },
    evaluationCriteria: {
        uk_UA: "Кваліфікаційні вимоги",
        en_US: "Evaluation criteria",
    },
    contractProforma: {
        uk_UA: "Проєкт договору",
        en_US: "Contract proforma",
    },
    clarifications: {
        uk_UA: "Погодження змін до опису лоту. Опис причин редагування.",
        en_US: "Clarifications",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
    },
};

const basicSellList = {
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
        uk_UA: "Кваліфікаційні вимоги",
        en_US: "Evaluation criteria",
    },
    contractProforma: {
        uk_UA: "Типова форма договору",
        en_US: "Contract proforma",
    },
    x_presentation: {
        uk_UA: "Презентація",
        en_US: "Presentation",
    },
    clarifications: {
        uk_UA: "Погодження змін до опису лоту. Опис причин редагування.",
        en_US: "Clarifications",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
    },
};

const SAEList = {
    "illustration": {
        "uk_UA": "Ілюстрації",
        "en_US": "Illustration"
    },
    "technicalSpecifications": {
        "uk_UA": "Копії документів та матеріалів на лот",
        "en_US": "Technical specifications"
    },
    "evaluationCriteria": {
        "uk_UA": "Кваліфікаційні вимоги",
        "en_US": "Evaluation criteria"
    },
    "contractProforma": {
        "uk_UA": "Типова форма договору",
        "en_US": "Contract proforma"
    },
    "x_presentation": {
        "uk_UA": "Презентація",
        "en_US": "Presentation"
    },
    "clarifications": {
        "uk_UA": "Погодження змін до опису лоту. Опис причин редагування",
        "en_US": "Clarifications"
    },
    "digitalSignature": {
        "uk_UA": "Цифровий підпис",
        "en_US": "Digital signature"
    }
};

const APEList = {
    "illustration": {
        "uk_UA": "Ілюстрації",
        "en_US": "Illustration"
    },
    "notice": {
        "uk_UA": "Паспорт торгів",
        "en_US": "Auction notice"
    },
    "technicalSpecifications": {
        "uk_UA": "Технічні специфікації",
        "en_US": "Technical specifications"
    },
    "evaluationCriteria": {
        "uk_UA": "Кваліфікаційні вимоги",
        "en_US": "Evaluation criteria"
    },
    "contractProforma": {
        "uk_UA": "Проєкт договору",
        "en_US": "Act/contract proforma"
    },
    "clarifications": {
        "uk_UA": "Погодження змін до опису лоту. Опис причин редагування",
        "en_US": "Clarifications"
    },
    "digitalSignature": {
        "uk_UA": "Цифровий підпис",
        "en_US": "Digital signature"
    }
};

const regulationsPropertyLeaseList = {
    illustration: {
        uk_UA: "Фотографічне зображення майна",
        en_US: "Illustration",
    },
    notice: {
        uk_UA: "Паспорт торгів",
        en_US: "Auction notice",
    },
    technicalSpecifications: {
        uk_UA: "Копії документів та матеріалів на лот",
        en_US: "Technical specifications",
    },
    evaluationCriteria: {
        uk_UA: "Кваліфікаційні вимоги",
        en_US: "Evaluation criteria",
    },
    contractProforma: {
        uk_UA: "Проєкт договору оренди",
        en_US: "Contract proforma",
    },
    x_presentation: {
        uk_UA: "Презентація",
        en_US: "Presentation",
    },
    clarifications: {
        uk_UA: "Погодження змін до опису лоту. Опис причин редагування.",
        en_US: "Clarifications",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
    },
};

const commercialPropertyLeaseList = {
    illustration: {
        uk_UA: "Ілюстрації",
        en_US: "Illustration",
    },
    notice: {
        uk_UA: "Паспорт торгів",
        en_US: "Auction notice",
    },
    technicalSpecifications: {
        uk_UA: "Копії документів та матеріалів на лот",
        en_US: "Technical specifications",
    },
    evaluationCriteria: {
        uk_UA: "Кваліфікаційні вимоги",
        en_US: "Evaluation criteria",
    },
    contractProforma: {
        uk_UA: "Проєкт договору оренди",
        en_US: "Contract proforma",
    },
    x_presentation: {
        uk_UA: "Презентація",
        en_US: "Presentation",
    },
    property_doc: {
        uk_UA: "Документи на майно",
        en_US: "Property documents",
    },
    clarifications: {
        uk_UA: "Погодження змін до опису лоту. Опис причин редагування.",
        en_US: "Clarifications",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
    },
};

const bankRuptcyList = {
    illustration: {
        uk_UA: "Ілюстрації",
        en_US: "Illustration",
    },
    video: {
        uk_UA: "Відеоматеріали",
        en_US: "Video",
    },
    restrictions: {
        uk_UA: "Обмеження",
        en_US: "Restrictions",
    },
    courtDecision: {
        uk_UA: "Рішення суду",
        en_US: "Court decision",
    },
    minutesOfTheCreditorsCommittee: {
        uk_UA: "Протокол комітету кредиторів",
        en_US: "Minutes of the creditors' committee",
    },
    letterOfTheSecuredCreditor: {
        uk_UA: "Лист забезпеченого кредитора",
        en_US: "Letter of the secured creditor",
    },
    notice: {
        uk_UA: "Паспорт торгів",
        en_US: "Auction notice",
    },
    technicalSpecifications: {
        uk_UA: "Копії документів та матеріалів на лот",
        en_US: "Technical specifications",
    },
    evaluationCriteria: {
        uk_UA: "Кваліфікаційні вимоги",
        en_US: "Evaluation criteria",
    },
    contractProforma: {
        uk_UA: "Проєкт акту/договору",
        en_US: "Contract proforma",
    },
    x_presentation: {
        uk_UA: "Презентація",
        en_US: "Presentation",
    },
    clarifications: {
        uk_UA: "Погодження змін до опису лоту. Опис причин редагування.",
        en_US: "Clarifications",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
    },
};

const documentTypeListSP = {
    illustration: {
        uk_UA: "Ілюстрації",
        en_US: "Illustration",
    },
    notice: {
        uk_UA: "Інформаційне повідомлення",
        en_US: "Auction notice",
    },
    technicalSpecifications: {
        uk_UA: "Інформація про об'єкт малої приватизації",
        en_US: "Technical specifications",
    },
    evaluationCriteria: {
        uk_UA: "Рішення про затвердження умов продажу",
        en_US: "Evaluation criteria",
    },
    contractProforma: {
        uk_UA: "Проєкт договору",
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
    clarifications: {
        uk_UA: "Рішення про виправлення технічних помилок",
        en_US: "Decision on correction of technical errors",
    },
    redemptionPreContract: {
        uk_UA: "Попередній договір",
        en_US: "Preliminary contract",
    },
    assetNotice: {
        uk_UA: "Рішення про затвердження переліку об’єктів МП",
        en_US: "Decision on approval of the list of objects",
    },
    cancellationDetails: {
        uk_UA: "Рішення про виключення об’єкта з реєстру",
        en_US: "Decision to exclude an object from the register",
    },
};

const documentTypeListLP = {
    illustration: {
        uk_UA: "Ілюстрації",
        en_US: "Illustration",
    },
    notice: {
        uk_UA: "Інформаційне повідомлення",
        en_US: "Auction notice",
    },
    technicalSpecifications: {
        "uk_UA": "Інформація про об'єкт великої приватизації",
        en_US: "Technical specifications",
    },
    evaluationCriteria: {
        uk_UA: "Рішення про затвердження умов продажу",
        en_US: "Evaluation criteria",
    },
    contractProforma: {
        uk_UA: "Проєкт договору",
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
    clarifications: {
        uk_UA: "Рішення про виправлення технічних помилок",
        en_US: "Decision on correction of technical errors",
    },
    redemptionPreContract: {
        uk_UA: "Попередній договір",
        en_US: "Preliminary contract",
    },
    assetNotice: {
        uk_UA: "Рішення про затвердження переліку об’єктів ВП",
        en_US: "Decision on approval of the list of objects",
    },
    cancellationDetails: {
        uk_UA: "Рішення про виключення об’єкта з реєстру",
        en_US: "Decision to exclude an object from the register",
    },
};

export default function InfoDocs(props) {
    const classes = useStyles();
    return (
        <div className={classes.root}>
            {/*props.data.accessDetails ? (
                <div>
                    <Typography className={classes.title} component="h1" variant="h5">
                        Порядок ознайомлення з майном:
                    </Typography>
                    <Box className={classes.orders} color="text.secondary">
                        {props.data.accessDetails.uk_UA}
                    </Box>
                </div>
            ) : (
                <div></div>
            )*/}

            <Typography className={classes.title} component="h1" variant="h5">
                Документи процедури:
            </Typography>
            {props.data.sellingMethod.indexOf("landRental") != -1 || props.data.sellingMethod.indexOf("landSell") != -1 ? (
                <div>
                    <ViewDocs config={props.config} typeList={landTypeList} documents={props.data.documents} />
                    <InfoDocsHistory
                        token=""
                        typeList={landTypeList}
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/documents/history"}
                    />
                </div>
            ) : props.data.sellingMethod.indexOf("landArrested") != -1 ? (
                <div>
                    <ViewDocs config={props.config} typeList={landArrestedList} documents={props.data.documents} />
                    <InfoDocsHistory
                        token=""
                        typeList={landArrestedList}
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/documents/history"}
                    />
                </div>
            ) : props.data.sellingMethod.indexOf("regulationsPropertyLease") != -1 ? (
                <div>
                    <ViewDocs config={props.config} typeList={regulationsPropertyLeaseList} documents={props.data.documents} />
                    <InfoDocsHistory
                        token=""
                        typeList={regulationsPropertyLeaseList}
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/documents/history"}
                    />
                </div>
            ) : props.data.sellingMethod.indexOf("commercialPropertyLease") != -1 ? (
                <div>
                    <ViewDocs config={props.config} typeList={commercialPropertyLeaseList} documents={props.data.documents} />
                    <InfoDocsHistory
                        token=""
                        typeList={commercialPropertyLeaseList}
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/documents/history"}
                    />
                </div>
            ) : props.data.sellingMethod.indexOf("smallPrivatization") != -1 ? (
                <div>
                    <ViewDocs config={props.config} typeList={documentTypeListSP} documents={props.data.documents} />
                    <InfoDocsHistory
                        token=""
                        typeList={documentTypeListSP}
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/documents/history"}
                    />
                </div>
            ) : props.data.sellingMethod.indexOf("largePrivatization") != -1 ? (
                <div>
                    <ViewDocs config={props.config} typeList={documentTypeListLP} documents={props.data.documents} />
                    <InfoDocsHistory
                        token=""
                        typeList={documentTypeListLP}
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/documents/history"}
                    />
                </div>
            ) : props.data.sellingMethod.indexOf("basicSell") != -1 ? (
                <div>
                    <ViewDocs config={props.config} typeList={basicSellList} documents={props.data.documents} />
                    <InfoDocsHistory
                        token=""
                        typeList={basicSellList}
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/documents/history"}
                    />
                </div>
            ) : props.data.sellingMethod.indexOf("sanctionedAssets") != -1 ? (
                <div>
                    <ViewDocs config={props.config} typeList={SAEList} documents={props.data.documents} />
                    <InfoDocsHistory
                        token=""
                        typeList={SAEList}
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/documents/history"}
                    />
                </div>
            ) : props.data.sellingMethod.indexOf("armaProperty") != -1 ? (
                <div>
                    <ViewDocs config={props.config} typeList={APEList} documents={props.data.documents} />
                    <InfoDocsHistory
                        token=""
                        typeList={APEList}
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/documents/history"}
                    />
                </div>
            ) : props.data.sellingMethod.indexOf("bankRuptcy") != -1 ? (
                <div>
                    <ViewDocs config={props.config} typeList={bankRuptcyList} documents={props.data.documents} />
                    <InfoDocsHistory
                        token=""
                        typeList={bankRuptcyList}
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/documents/history"}
                    />
                </div>
            ) : (
                <div>
                    <ViewDocs config={props.config} documents={props.data.documents} />
                    <InfoDocsHistory
                        token=""
                        setOpenLoader={props.setOpenLoader}
                        url={"/api/cdb3/procedures/" + props.id + "/documents/history"}
                    />
                </div>
            )}
        </div>
    );
}
