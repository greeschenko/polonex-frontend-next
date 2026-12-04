import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import CurrentTenantFormOne from "./CurrentTennantFormOne.js";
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
            "currentTenant.name.uk_UA",
            "currentTenant.identifier.scheme",
            "currentTenant.identifier.id",
            "currentTenant.identifier.legalName.uk_UA",
            "currentTenant.address.streetAddress.uk_UA",
            "currentTenant.address.locality.uk_UA",
            "currentTenant.address.region.uk_UA",
            "currentTenant.address.postalCode",
            "currentTenant.contactPoint.name.uk_UA",
            "currentTenant.contactPoint.email",
            "currentTenant.contactPoint.telephone",
            "currentTenant.representativeInfo",
            "currentTenant.address.addressID.id",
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
            "currentTenants.0.identifier.scheme",
            "currentTenants.0.identifier.id",
            "currentTenants.0.identifier.legalName.uk_UA",
            "currentTenants.0.address.streetAddress.uk_UA",
            "currentTenants.0.address.locality.uk_UA",
            "currentTenants.0.address.region.uk_UA",
            "currentTenants.0.address.addressID.id",
        ];

        //requiredList.push("currentTenant.currentContractTime.dateFrom");
        //requiredList.push("currentTenant.currentContractTime.dateTill");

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
        //
        var namelist = [
            "currentTenants.0.priorityTransferInfo.transferredFrom",
            "currentTenants.0.priorityTransferInfo.identifier.scheme",
            "currentTenants.0.priorityTransferInfo.identifier.id",
            "currentTenants.0.priorityTransferInfo.identifier.legalName.uk_UA",
        ];

        var vv = [
            namelist[0].split(".").reduce((o, i) => o[i] || "", props.formdata),
            namelist[1].split(".").reduce((o, i) => o[i] || "", props.formdata),
            namelist[2].split(".").reduce((o, i) => o[i] || "", props.formdata),
            namelist[3].split(".").reduce((o, i) => o[i] || "", props.formdata),
        ];

        var test = false;

        if (!((vv[0]!="" && vv[1] != "" && vv[2] != "" && vv[3] != "") || (vv[0]=="" && vv[1] == "" && vv[2] == "" && vv[3] == ""))) {
           test = true
        }

        if (test) {

            Object.keys(vv).map((index) => {
                if (vv[index] == "") {
                    const updatePath = namelist[index].split(".");

                    props.setFormdataerrs({
                        _path: updatePath,
                        _value: "поле обовʼязкове для заповнення",
                    });
                }
            })

            haserr = true;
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
            <Typography variant="h6">Дані про учасників з переважним правом</Typography>
            <div style={{ paddingLeft: "1em" }}>
                <Typography variant="h6">Перший учасник з переважним правом</Typography>
                <CurrentTenantFormOne
                    index={0}
                    formdata={props.formdata}
                    formdataerrs={props.formdataerrs}
                    orgType="currentTenant"
                    handleChange={props.handleChange}
                    setFormdata={props.setFormdata}
                    setFormdataerrs={props.setFormdataerrs}
                    isUpdate={props.formdata.sellingMethod.indexOf("priority") != -1 ? true : props.isUpdate}
                    showContractTime={props.formdata.sellingMethod.indexOf("priority") != -1}
                />
                <Typography variant="h6">Другий учасник з переважним правом (опціонально)</Typography>
                <CurrentTenantFormOne
                    index={1}
                    formdata={props.formdata}
                    formdataerrs={props.formdataerrs}
                    orgType="currentTenant"
                    handleChange={props.handleChange}
                    setFormdata={props.setFormdata}
                    setFormdataerrs={props.setFormdataerrs}
                    isUpdate={props.formdata.sellingMethod.indexOf("priority") != -1 ? true : props.isUpdate}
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
                            <Btn onClick={handleNext} variant="outlined" color="default">
                                Далі
                            </Btn>
                        </Grid>
                    </Grid>
                </div>
            )}
        </div>
    );
}
