import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import OrgsFormOne from "./OrgsFormOne.js";

const useStyles = makeStyles((theme) => ({
    root: {
        paddingTop: "2em",
    },
    bottombtn: {
        paddingTop: "2em",
    },
    addbtn: {
        paddingTop: "2em",
    },
}));

const ua_identifiersList = {
    "UA-EDR": {
        country: "Ukraine",
        legalNameEn: "EDRPOU",
        legalNameUa: "ЄДРПОУ",
        pattern: "^[0-9]{8}$",
        exmpl: "12345678",
    },
    "UA-IPN": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН",
        pattern: "^[0-9]{10}$",
        exmpl: "1234567890",
    },
    "UA-PASSPORT": {
        country: "Ukraine",
        legalNameEn: "Passport",
        legalNameUa: "Паспорт",
        pattern: "^[А-ЯA-Z]{2}[0-9]{6}$",
        exmpl: "АА123456",
    },
    "UA-ID-CARD": {
        country: "Ukraine",
        legalNameEn: "ID Card",
        legalNameUa: "ID-карта",
        pattern: "^[0-9]{9}$",
        exmpl: "АА123456",
    },
    "UA-IPN-FOP": {
        country: "Ukraine",
        legalNameEn: "ITN",
        legalNameUa: "ІПН",
        pattern: "^[0-9]{10}$",
        exmpl: "1234567890",
    },
};

export default function OrgsForm(props) {
    const classes = useStyles();

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        /*var isempty = true;
        var allList = [
            "organizationEntity.name.uk_UA",
            "organizationEntity.identifier.scheme",
            "organizationEntity.identifier.id",
            "organizationEntity.identifier.legalName.uk_UA",
            "organizationEntity.address.streetAddress.uk_UA",
            "organizationEntity.address.locality.uk_UA",
            "organizationEntity.address.region.uk_UA",
            "organizationEntity.address.postalCode",
            "organizationEntity.contactPoint.name.uk_UA",
            "organizationEntity.contactPoint.email",
            "organizationEntity.contactPoint.telephone",
            "organizationEntity.representativeInfo",
            "organizationEntity.address.addressID.id",
        ];

        for (var prop in allList) {
            var e = allList[prop];
            var v = e.split(".").reduce((o, i) => (o ? o[i] : ""), props.formdata);
            if (v != undefined && v != "") {
                console.log([e, v]);
                isempty = false;
            }
        }*/

        //if (!isempty) {
        var requiredList = [
            "organizationEntity.identifier.scheme",
            "organizationEntity.identifier.id",
            "organizationEntity.identifier.legalName.uk_UA",
            "organizationEntity.address.streetAddress.uk_UA",
            "organizationEntity.address.locality.uk_UA",
            "organizationEntity.address.region.uk_UA",
            //"organizationEntity.address.addressID.id",
            "organizationEntity.contactPoint.name.uk_UA",
            "organizationEntity.contactPoint.email",
            "organizationEntity.contactPoint.telephone",
        ];

        //requiredList.push("organizationEntity.currentContractTime.dateFrom");
        //requiredList.push("organizationEntity.currentContractTime.dateTill");

        for (var prop in requiredList) {
            var e = requiredList[prop];
            var v = e.split(".").reduce((o, i) => o[i], props.formdata);

            console.log([e, v]);
            if (!v || v == "") {
                var updatePath = e.split(".");

                if (updatePath.length === 1) {
                    const [key] = updatePath;

                    props.setFormdataerrs({
                        [key]: "Поле обовʼязкове для заповнення",
                    });
                }

                if (updatePath.length >= 2) {
                    props.setFormdataerrs({
                        _path: updatePath,
                        _value: "Поле обовʼязкове для заповнення",
                    });
                }
                haserr = true;
            }
        }
        //}

        if (haserr) {
            return false;
        }

        props.setFormStep(props.next);
        setTimeout(function() {
            window.scrollTo(0, 0);
        }, 500);
    };

    const handleNextDoc = (e) => {
        e.preventDefault();
        var haserr = false;

        var isempty = true;
        var allList = [
            "organizationEntity.name.uk_UA",
            "organizationEntity.identifier.scheme",
            "organizationEntity.identifier.id",
            "organizationEntity.identifier.legalName.uk_UA",
            "organizationEntity.address.streetAddress.uk_UA",
            "organizationEntity.address.locality.uk_UA",
            "organizationEntity.address.region.uk_UA",
            "organizationEntity.address.postalCode",
            "organizationEntity.contactPoint.name.uk_UA",
            "organizationEntity.contactPoint.email",
            "organizationEntity.contactPoint.telephone",
            "organizationEntity.representativeInfo",
            "organizationEntity.address.addressID.id",
        ];

        for (var prop in allList) {
            var e = allList[prop];
            var v = e.split(".").reduce((o, i) => (o ? o[i] : ""), props.formdata);
            if (v != undefined && v != "") {
                console.log([e, v]);
                isempty = false;
            }
        }

        if (!isempty) {
            var requiredList = [
                "organizationEntity.identifier.scheme",
                "organizationEntity.identifier.id",
                "organizationEntity.identifier.legalName.uk_UA",
                //"organizationEntity.address.addressID.id",
                "organizationEntity.address.streetAddress.uk_UA",
                "organizationEntity.address.locality.uk_UA",
                "organizationEntity.address.region.uk_UA",
            ];

            //requiredList.push("organizationEntity.currentContractTime.dateFrom");
            //requiredList.push("organizationEntity.currentContractTime.dateTill");

            for (var prop in requiredList) {
                var e = requiredList[prop];
                var v = e.split(".").reduce((o, i) => (o ? o[i] : ""), props.formdata);
                if (v == "") {
                    var updatePath = e.split(".");

                    if (updatePath.length === 1) {
                        const [key] = updatePath;

                        props.setFormdataerrs({
                            [key]: "Поле обовʼязкове для заповнення",
                        });
                    }

                    if (updatePath.length >= 2) {
                        props.setFormdataerrs({
                            _path: updatePath,
                            _value: "Поле обовʼязкове для заповнення",
                        });
                    }
                    haserr = true;
                }
            }
        }

        if (haserr) {
            return false;
        }

        props.setFormStep(props.next);
        setTimeout(function() {
            window.scrollTo(0, 0);
        }, 500);
    };

    return (
        <div className={classes.root}>
            <Typography variant="h6">Контактні дані організатора аукціону</Typography>
            <div style={{ paddingLeft: "1em" }}>
                <OrgsFormOne
                    formdata={props.formdata}
                    formdataerrs={props.formdataerrs}
                    orgType="organizationEntity"
                    handleChange={props.handleChange}
                    setFormdata={props.setFormdata}
                    setFormdataerrs={props.setFormdataerrs}
                    //isUpdate={props.formdata.sellingMethod.indexOf("priority") != -1 ? true : props.isUpdate}
                    isUpdate={true}
                    showContractTime={props.formdata.sellingMethod.indexOf("priority") != -1}
                />
            </div>
            {props.isCT ? (
                ""
            ) : (
                <div className={classes.bottombtn}>
                    <Grid container spacing={4} justify="flex-start" alignItems="center">
                        <Grid xs={6} item>
                            <Btn
                                onClick={() => {
                                    props.setFormStep(props.prev);
                                }}
                                variant="outlined"
                                color="default"
                            >
                                Назад
                            </Btn>
                        </Grid>
                        <Grid xs={6} item style={{ textAlign: "right" }}>
                            <Btn onClick={handleNextDoc} variant="outlined" color="default">
                                Далі
                            </Btn>
                        </Grid>
                    </Grid>
                </div>
            )}
        </div>
    );
}
