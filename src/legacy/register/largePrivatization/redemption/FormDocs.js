import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import Btn from "../../../components/Btn.js";
import Uploader from "../../../components/uploader/Uploader.js";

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
        redemptionRights: {
            uk_UA: "Підтвердження права на викуп",
            en_US: "Confirmation rights to redemption",
        },
        redemptionNotice: {
            uk_UA: "Рішення про приватизацію шляхом викупу",
            en_US: "Redemption Notice",
        },
        clarifications: {
            uk_UA: "Документ з інформацією про виправлення помилок",
            en_US: "Decision on correction",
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
                        required={index == "redemptionNotice"}
                        token={props.config.PROUSERTOCKEN}
                        group={index}
                        url="/api/cdb3/procedures/documents"
                       documentType={index}
                       documentOf="large_redemption"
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
                        props.setFormStep("contracts");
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
