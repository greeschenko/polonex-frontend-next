import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../components/Btn.js";
import Uploader from "../components/uploader/Uploader.js";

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
        assetNotice: {
            uk_UA: "Рішення про затвердження переліку об’єктів МП",
            en_US: "Decision on approval of the list of objects",
        },
        illustration: {
            uk_UA: "Ілюстрації",
            en_US: "Illustration",
        },
        technicalSpecifications: {
            uk_UA: "Інформація про Об’єкт приватизації",
            en_US: "Technical specifications",
        },
        x_presentation: {
            uk_UA: "Презентація",
            en_US: "Presentation",
        },
        //cancellationDetails: {
        //uk_UA: "Рішення про виключення об’єкта з реєстру",
        //en_US: "Decision to exclude an object from the register",
        //},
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
                        documentOf="asset"
                        maxSize={30000000}
                        docsorslist={docsorslist}
                        setDocSorsList={setDocSorsList}
                        docsorslistchange={docsorslistchange}
                        setDocSorsListChange={setDocSorsListChange}
                        documents={props.formdata.documents}
                        //hiddenKeyBtn={true}
                        showdeletebtn={!props.isEdit}
                        hiddenBtn={index == "digitalSignature"}
                    />
                );
            })}
            <div className={classes.bottombtn}>
                <Btn
                    onClick={() => {
                        props.setFormStep("assetCustodian");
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
