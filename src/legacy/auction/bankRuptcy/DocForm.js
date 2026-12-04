import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import Uploader from "../../components/uploader/Uploader.js";

const useStyles = makeStyles(() => ({
    root: {
        padding: "2em",
    },
    bottombtn: {
        paddingTop: "2em",
        textAlign: "left",
    },
}));

export default function DocFormTimber(props) {
    const classes = useStyles();
    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);

    React.useEffect(() => {
        var tmpdata = [];

        Object.keys(docsorslist).map((index) => {
            if (docsorslist[index].length > 0) {
                Object.keys(docsorslist[index]).map((i) => {
                    tmpdata.push(docsorslist[index][i]);
                });
            }
        });

        const name = "documents";

        const updatePath = name.split(".");

        const [key] = updatePath;

        props.setFormdata({
            [key]: tmpdata,
        });
    }, [docsorslistchange]);

    var documentTypeList = {
        "illustration": {
            "uk_UA": "Ілюстрації",
            "en_US": "Illustration"
        },
        "video": {
            "uk_UA": "Відеоматеріали",
            "en_US": "Video"
        },
        "restrictions": {
            "uk_UA": "Обмеження",
            "en_US": "Restrictions"
        },
        "courtDecision": {
            "uk_UA": "Рішення суду",
            "en_US": "Court decision"
        },
        "minutesOfTheCreditorsCommittee": {
            "uk_UA": "Протокол комітету кредиторів",
            "en_US": "Minutes of the creditors' committee"
        },
        "letterOfTheSecuredCreditor": {
            "uk_UA": "Лист забезпеченого кредитора",
            "en_US": "Letter of the secured creditor"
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
            "en_US": "Contract proforma"
        },
        "x_presentation": {
            "uk_UA": "Презентація",
            "en_US": "Presentation"
        },
        "clarifications": {
            "uk_UA": "Погодження змін до опису лоту. Опис причин редагування.",
            "en_US": "Clarifications"
        },
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        }
    };

    var documentTypeListAfter = {
        "clarifications": {
            "uk_UA": "Погодження змін до опису лоту. Опис причин редагування.",
            "en_US": "Clarifications"
        },
        "digitalSignature": {
            "uk_UA": "Цифровий підпис",
            "en_US": "Digital signature"
        }
    };

    if (!props.isEdit) {
        delete documentTypeList["clarifications"];
    }

    return (
        <div className={classes.root}>
            {props.isAfter ? Object.keys(documentTypeListAfter).map((index) => {
                return (
                    <Uploader
                        key={index}
                        title={documentTypeListAfter[index].uk_UA}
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
                     documents={props.formdata.documents}
                     hiddenKeyBtn={true}
                     showdeletebtn={!props.isEdit}
                        hiddenBtn={index == "digitalSignature"}
                    />
                );
            }) : Object.keys(documentTypeList).map((index) => {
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
                     documents={props.formdata.documents}
                     hiddenKeyBtn={true}
                     showdeletebtn={!props.isEdit}
                        hiddenBtn={index == "digitalSignature"}
                    />
                );
            })}
            <div className={classes.bottombtn}>
                <Btn
                    onClick={() => {
                        props.setDisabledBtn(true);
                        if (props.formdata.sellingMethod.indexOf("withoutAuction") != -1) {
                            props.setFormStep("awards");
                        } else {
                            props.setFormStep("accounts");
                        }
                        setTimeout(function() {
                            window.scrollTo(0, 0);
                        }, 300);
                    }}
                    variant="outlined"
                    color="default"
                >
                    Назад
                </Btn>
            </div>
        </div>
    );
}
