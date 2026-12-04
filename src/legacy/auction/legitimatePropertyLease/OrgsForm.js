import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";

import BtnSquare from "../../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";
import CloseIcon from "@material-ui/icons/Close";
import MenuItem from "@material-ui/core/MenuItem";
import InputAdornment from "@material-ui/core/InputAdornment";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";

import MapSelect from "../../components/MapSelect.js";

import ROFItemsJpcProps from "../../register/ROFItemsJpcProps.js";
import ROFItemsReProps from "../../register/ROFItemsReProps.js";
import ROFItemsVehicleProps from "../../register/ROFItemsVehicleProps.js";

import TreeSelect from "../../components/TreeSelect.js";

import RegisterOrg from "../../register/RegisterOrg.js";
import OrgsFormOne from "./OrgsFormOne.js";
import ROFCurrentTenant from "../../register/ROFCurrentTenant.js";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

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

    const [iserror, setIsError] = React.useState(props.formdata.items.length);

    const handleNext = (e) => {
        e.preventDefault();
        var haserr = false;

        if (props.formdata.sellingMethod.indexOf("priority") != -1) {
            var requiredList = [
                "relatedOrganizations.currentTenants.0.identifier.scheme",
                "relatedOrganizations.currentTenants.0.identifier.id",
                "relatedOrganizations.currentTenants.0.identifier.legalName.uk_UA",
                //"relatedOrganizations.currentTenants.0.address.addressID.id",
                "relatedOrganizations.currentTenants.0.address.streetAddress.uk_UA",
                "relatedOrganizations.currentTenants.0.address.locality.uk_UA",
                "relatedOrganizations.currentTenants.0.address.region.uk_UA",
                "relatedOrganizations.currentTenants.0.address.countryName.uk_UA",
            ];

            requiredList.push("relatedOrganizations.currentTenants.0.currentContractTime.dateFrom");
            requiredList.push("relatedOrganizations.currentTenants.0.currentContractTime.dateTill");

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
        /*else{
            var requiredList = [
                "relatedOrganizations.currentTenants.0.address.streetAddress.uk_UA",
                "relatedOrganizations.currentTenants.0.address.locality.uk_UA",
                "relatedOrganizations.currentTenants.0.address.region.uk_UA",
                "relatedOrganizations.currentTenants.0.address.countryName.uk_UA",
            ];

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
        }*/

        if (haserr) {
            return false;
        }

        props.setFormStep("docs");
        setTimeout(function() {
            window.scrollTo(0, 0);
        }, 500);
    };

    return (
        <div className={classes.root}>
            <Typography component="h1" variant="h5" style={{ paddingBottom: "1em" }}>
                Організації, задіяні в керуванні об'єктом
            </Typography>
            <div>
                <Typography variant="h6">Балансоутримувач</Typography>
                <div style={{ paddingLeft: "1em" }}>
                    <OrgsFormOne
                        formdata={props.formdata}
                        formdataerrs={props.formdataerrs}
                        orgType="propertyOwner"
                        handleChange={props.handleChange}
                        setFormdata={props.setFormdata}
                        setFormdataerrs={props.setFormdataerrs}
                        isUpdate={props.isUpdate}
                    />
                </div>
                <Typography variant="h6">Орендодавець</Typography>
                <div style={{ paddingLeft: "1em" }}>
                    <OrgsFormOne
                        formdata={props.formdata}
                        formdataerrs={props.formdataerrs}
                        orgType="sellingEntity"
                        handleChange={props.handleChange}
                        setFormdata={props.setFormdata}
                        setFormdataerrs={props.setFormdataerrs}
                        isUpdate={props.isUpdate}
                    />
                </div>
                <Typography variant="h6">Чинний орендар</Typography>
                <div style={{ paddingLeft: "1em" }}>
                    {/*<OrgsFormOne
                        formdata={props.formdata}
                        formdataerrs={props.formdataerrs}
                        orgType="currentTenant"
                        handleChange={props.handleChange}
                        setFormdata={props.setFormdata}
                        setFormdataerrs={props.setFormdataerrs}
                        isUpdate={props.formdata.sellingMethod.indexOf("priority") != -1 ? true : props.isUpdate}
                        showContractTime={props.formdata.sellingMethod.indexOf("priority") != -1}
                    />*/}

                    <ROFCurrentTenant
                        formdata={props.formdata}
                        formdataerrs={props.formdataerrs}
                        handleChange={props.handleChange}
                        setFormdata={props.setFormdata}
                        setFormdataerrs={props.setFormdataerrs}
                    //relatedOrganizationsList={relatedOrganizationsList}
                    //copyFromPropertyOwner={copyFromPropertyOwner}
                    //copyFromSellingEntity={copyFromSellingEntity}
                    //initialState={initialState}
                    />
                    {props.formdata.sellingMethod.indexOf("priority") != -1 && <div>
                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                            <DateTimePicker
                                margin="normal"
                                label="Дата укладення договору оренди"
                                fullWidth
                                ampm={false}
                                autoOk={true}
                                //inputVariant="outlined"
                                //value={null}
                                value={
                                    props.formdata.relatedOrganizations.currentTenants[0].currentContractTime &&
                                        props.formdata.relatedOrganizations.currentTenants[0].currentContractTime.dateFrom &&
                                        props.formdata.relatedOrganizations.currentTenants[0].currentContractTime.dateFrom != ""
                                        ? props.formdata.relatedOrganizations.currentTenants[0].currentContractTime.dateFrom
                                        : null
                                }
                                onChange={(date) => {
                                    const name = "relatedOrganizations.currentTenants.0.currentContractTime.dateFrom";

                                    const updatePath = name.split(".");

                                    props.setFormdata({
                                        _path: updatePath,
                                        _value: date.toISOString(),
                                    });

                                    props.setFormdataerrs({
                                        _path: updatePath,
                                        _value: "",
                                    });
                                }}
                                format="yyyy/MM/dd HH:mm"
                                cancelLabel="Відміна"
                                error={
                                    props.formdataerrs.relatedOrganizations.currentTenants[0]?.currentContractTime?.dateFrom == ""
                                        ? false
                                        : true
                                }
                                helperText={props.formdataerrs.relatedOrganizations.currentTenants[0]?.currentContractTime?.dateFrom}
                            />
                        </MuiPickersUtilsProvider>
                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                            <DateTimePicker
                                margin="normal"
                                label="Дата закінчення договору оренди"
                                fullWidth
                                ampm={false}
                                autoOk={true}
                                //inputVariant="outlined"
                                //value={null}
                                value={
                                    props.formdata.relatedOrganizations.currentTenants[0].currentContractTime &&
                                        props.formdata.relatedOrganizations.currentTenants[0].currentContractTime.dateTill &&
                                        props.formdata.relatedOrganizations.currentTenants[0].currentContractTime.dateTill != ""
                                        ? props.formdata.relatedOrganizations.currentTenants[0].currentContractTime.dateTill
                                        : null
                                }
                                onChange={(date) => {
                                    const name = "relatedOrganizations.currentTenants.0.currentContractTime.dateTill";

                                    const updatePath = name.split(".");

                                    props.setFormdata({
                                        _path: updatePath,
                                        _value: date.toISOString(),
                                    });

                                    props.setFormdataerrs({
                                        _path: updatePath,
                                        _value: "",
                                    });
                                }}
                                format="yyyy/MM/dd HH:mm"
                                cancelLabel="Відміна"
                                error={
                                    props.formdataerrs.relatedOrganizations.currentTenants[0]?.currentContractTime?.dateTill == ""
                                        ? false
                                        : true
                                }
                                helperText={props.formdataerrs.relatedOrganizations.currentTenants[0]?.currentContractTime?.dateTill}
                            />
                        </MuiPickersUtilsProvider>
                    </div>}
                </div>
            </div>
            <div className={classes.bottombtn}>
                <Grid container spacing={4} justify="flex-start" alignItems="center">
                    <Grid xs={6} item>
                        <Btn
                            onClick={() => {
                                props.setFormStep("rules");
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
