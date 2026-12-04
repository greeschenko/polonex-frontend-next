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
        notice: {
            uk_UA: "Інформаційне повідомлення",
            en_US: "Auction notice",
        },
        evaluationCriteria: {
            uk_UA: "Рішення про затвердження умов продажу",
            en_US: "Evaluation criteria",
        },
        contractProforma: {
            uk_UA: "Проєкт договору",
            en_US: "Contract proforma",
        },
        clarifications: {
            uk_UA: "Рішення про виправлення технічних помилок",
            en_US: "Decision on correction of technical errors",
        },
        constructionExpertise: {
            uk_UA: "Висновок будівельної експертизи",
            en_US: "Construction expertise conclusion",
        },
        redemptionPreContract: {
            uk_UA: "Попередній договір",
            en_US: "Preliminary contract",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    if (!props.isEdit) {
        delete documentTypeList["clarifications"];
    }

    return (
        <div className={classes.root}>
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
                        documentOf="compensation_announcement"
                        maxSize={30000000}
                        docsorslist={docsorslist}
                        setDocSorsList={setDocSorsList}
                        docsorslistchange={docsorslistchange}
                        setDocSorsListChange={setDocSorsListChange}
                        documents={props.formdata.documents}
                        showdeletebtn={!props.isEdit}
                        hiddenBtn={index == "digitalSignature"}
                    />
                );
            })}
            <div className={classes.bottombtn}>
                <Btn
                    onClick={() => {
                        props.setFormStep("accounts");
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
