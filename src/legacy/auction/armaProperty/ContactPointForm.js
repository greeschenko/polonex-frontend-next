import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import TextField from "@material-ui/core/TextField";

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
            "contactPoint.name.uk_UA",
            "contactPoint.email",
            "contactPoint.telephone",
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
            <Typography variant="h6">Особа відповідальна за забезпечення огляду</Typography>
            <div style={{ paddingLeft: "1em" }}>
                <TextField
                    margin="normal"
                    fullWidth
                    id={"contactPoint.name.uk_UA"}
                    name={"contactPoint.name.uk_UA"}
                    required={true}
                    value={props.formdata.contactPoint.name.uk_UA}
                    onChange={props.handleChange}
                    label="ПІБ"
                    error={props.formdataerrs.contactPoint.name.uk_UA == "" ||
                        props.formdataerrs.contactPoint.name.uk_UA == props.formdata.contactPoint.name.uk_UA
                        ? false : true}
                    helperText={props.formdataerrs.contactPoint.name.uk_UA &&
                        props.formdataerrs.contactPoint.name.uk_UA != props.formdata.contactPoint.name.uk_UA}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"contactPoint.email"}
                    name={"contactPoint.email"}
                    required={true}
                    value={props.formdata.contactPoint.email}
                    onChange={props.handleChange}
                    label="Адреса електронної пошти"
                    error={props.formdataerrs.contactPoint.email == "" ||
                        props.formdataerrs.contactPoint.email == props.formdata.contactPoint.email
                        ? false : true}
                    helperText={props.formdataerrs.contactPoint.email &&
                        props.formdataerrs.contactPoint.email != props.formdata.contactPoint.email}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"contactPoint.telephone"}
                    name={"contactPoint.telephone"}
                    required={true}
                    value={props.formdata.contactPoint.telephone}
                    onChange={props.handleChange}
                    label="Номер телефону"
                    error={props.formdataerrs.contactPoint.telephone == "" ||
                        props.formdataerrs.contactPoint.telephone == props.formdata.contactPoint.telephone
                        ? false : true}
                    helperText={props.formdataerrs.contactPoint.telephone &&
                        props.formdataerrs.contactPoint.telephone != props.formdata.contactPoint.telephone}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"contactPoint.faxNumber"}
                    name={"contactPoint.faxNumber"}
                    //required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                    value={props.formdata.contactPoint.faxNumber}
                    onChange={props.handleChange}
                    label="Номер факсу"
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"contactPoint.url"}
                    name={"contactPoint.url"}
                    //required={props.objectName != "governer" && props.objectName != "debtorInformation"}
                    value={props.formdata.contactPoint.url}
                    onChange={props.handleChange}
                    label="Веб адреса"
                />
            </div>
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
        </div>
    );
}
