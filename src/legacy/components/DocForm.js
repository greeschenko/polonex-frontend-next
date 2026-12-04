import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Uploader from "./uploader/Uploader.js";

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
        illustration: { uk_UA: "Ілюстрації", en_US: "Illustration" },
        notice: { uk_UA: "Паспорт торгів", en_US: "Auction notice" },
        technicalSpecifications: {
            uk_UA: "Технічні специфікації",
            en_US: "Technical specifications",
        },
        evaluationCriteria: {
            uk_UA: "Кваліфікаційні вимоги",
            en_US: "Evaluation criteria",
        },
        x_presentation: { uk_UA: "Презентація", en_US: "Presentation" },
        //cancellationDetails: {
        //uk_UA: "Причини скасування",
        //en_US: "Cancellation details",
        //},
        //digitalSignature: {
        //uk_UA: "Цифровий підпис",
        //en_US: "Digital signature",
        //},
    };

    return (
        <div className={classes.root}>
            {Object.keys(props.customTypeList == undefined ? documentTypeList : props.customTypeList).map((index) => {
                return (
                    <Uploader
                        key={index}
                        title={props.customTypeList == undefined ? documentTypeList[index].uk_UA : props.customTypeList[index].uk_UA}
                        hint=""
                        required={false}
                        token={props.config.PROUSERTOCKEN}
                        group={index}
                        url="/api/cdb3/procedures/documents"
                        documentType={index}
                        documentOf={props.documentOf}
                        maxSize={30000000}
                        docsorslist={docsorslist}
                        setDocSorsList={setDocSorsList}
                        docsorslistchange={docsorslistchange}
                        setDocSorsListChange={setDocSorsListChange}
                        documents={props.formdata.documents}
                        hiddenKeyBtn={true}
                    />
                );
            })}
        </div>
    );
}
