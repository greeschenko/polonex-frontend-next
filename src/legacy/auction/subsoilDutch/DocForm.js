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
            uk_UA: "Перелік даних, які надаються заявниками",
            en_US: "Requirements for applicants",
        },
        contractProforma: {
            uk_UA: "Типова форма договору",
            en_US: "Contract proforma",
        },
        contractProformaEN: {
            uk_UA: "Типова форма договору (англ.)",
            en_US: "Contract proforma En",
        },
        x_presentation: {
            uk_UA: "Презентація",
            en_US: "Presentation",
        },
        x_auctionDocumentationPackage: {
            uk_UA: "Пакет аукціонної документації",
            en_US: "Auction documentation package",
        },
        x_submissionBidProcedure: {
            uk_UA: "Порядок подання заявок для участі в аукціоні",
            en_US: "Submission bid procedure",
        },
        x_nonSanctionedRequirements: {
            uk_UA: "Вимоги до заявників (санкції)",
            en_US: "Nonsanctioned requirements",
        },
        x_brokerPaymentConditions: {
            uk_UA: "Порядок та строки сплати винагороди оператору",
            en_US: "Broker payment conditions",
        },
        x_qualificationSigningTerms: {
            uk_UA: "Строки підписання протоколу проведення аукціону та договорів купівлі-продажу",
            en_US: "Protocol/contract signing terms",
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
                        props.setFormStep("item");
                        setTimeout(function () {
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
