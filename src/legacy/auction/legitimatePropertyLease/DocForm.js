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

export default function DocForm(props) {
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

    const documentTypeList = {
        illustration: {
            uk_UA: "Фотографічне зображення майна",
            en_US: "Illustration",
        },
        notice: {
            uk_UA: "Паспорт торгів",
            en_US: "Auction notice",
        },
        technicalSpecifications: {
            uk_UA: "Технічні специфікації",
            en_US: "Технічні специфікації",
        },
        evaluationCriteria: {
            uk_UA: "Кваліфікаційні вимоги",
            en_US: "Evaluation criteria",
        },
        contractProforma: {
            uk_UA: "Проект договору оренди",
            en_US: "Contract proforma",
        },
        x_presentation: {
            uk_UA: "Презентація",
            en_US: "Presentation",
        },
        x_itemPlan: {
            uk_UA: "Поверховий план об'єкта або план поверха",
            en_US: "Item plan",
        },
        x_approvedDocument: {
            uk_UA: "Копія рішень, дозволів та згоди",
            en_US: "Copy of decisions, permits and consents",
        },
        x_agreementCopy: {
            uk_UA: "Копії договорів",
            en_US: "Copies of agreements",
        },
        x_leaseObjectInformation: {
            uk_UA: "Характеристики та документи об’єкта оренди",
            en_US: "Characteristics and documents of the leased object",
        },
        x_assessmentDocument: {
            uk_UA: "Документи щодо оцінки об'єкта",
            en_US: "Object assessment documents",
        },
        x_currentTenantDocument: {
            uk_UA: "Документи щодо прав чинного орендаря",
            en_US: "Documents on the rights of the current tenant",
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
                       hiddenBtn={index == "digitalSignature"}
                       //hiddenKeyBtn={true}
                    />
                );
            })}
            <div className={classes.bottombtn}>
                <Btn
                    onClick={() => {
                        props.setDisabledBtn(true);
                        props.setFormStep("orgs");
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
