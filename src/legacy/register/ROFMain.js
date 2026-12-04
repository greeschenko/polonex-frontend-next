import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../components/Btn.js";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import InputAdornment from "@material-ui/core/InputAdornment";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import MenuItem from "@material-ui/core/MenuItem";

import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Typography from "@material-ui/core/Typography";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "2em",
    },
    bottombtn: {
        paddingTop: "2em",
        textAlign: "right",
    },
    formControl: {
        margin: theme.spacing(1),
    },
}));

const ownershipTypeList = {
    state: {
        en_US: "State",
        uk_UA: "Державна",
    },
    //private: {
    //en_US: "Private",
    //uk_UA: "Приватна",
    //},
    municipal: {
        en_US: "municipal",
        uk_UA: "Комунальна",
    },
    compatible: {
        en_US: "compatible",
        uk_UA: "Сумісна",
    },
    //unknown: {
    //en_US: "Unknown",
    //uk_UA: "Невідомо",
    //},
};

const typeList = {
    otherProperty: "Інше окреме індивідуально визначене майно",
    vehicle: "Транспортний засіб",
    jointPropertyComplex: "ЄМК",
    realEstate: "Нерухоме майно",
};

export default function ROFMain(props) {
    const classes = useStyles();

    const [typeerror, setTypeError] = React.useState("");

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [init, setInit] = React.useState(0);
    const [showPreviousAuctionId, setShowPreviousAuctionId] = React.useState(false);
    const [showDiscont, setShowDiscont] = React.useState(false);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    React.useEffect(() => {
        const name = "valuesCharacteristics.marketValueValuationDate";

        const updatePath = name.split(".");

        if (selectedDate != null && selectedDate != "") {
            var date = selectedDate.toISOString();
            /*if (props.formdata.sellingMethod == "railwayCargo-english") {
                const datelist = date.split("T");
                date = datelist[0];
            }*/

            props.setFormdata({
                _path: updatePath,
                _value: date,
            });

            props.setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }

        console.log(selectedDate);
    }, [selectedDate]);

    React.useEffect(() => {
        if (
            selectedDate == null &&
            props.formdata.valuesCharacteristics.marketValueValuationDate != null &&
            props.formdata.valuesCharacteristics.marketValueValuationDate != ""
        ) {
            setSelectedDate(new Date(props.formdata.valuesCharacteristics.marketValueValuationDate));
        }
    }, [props.formdata]);

    const handleNext = (e) => {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/rovalidate/main";

        fetch(url, {
            method: method,
            body: JSON.stringify(props.formdata),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            console.log(res.errors);
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert("Помилка JSON: " + one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    const updatePath = one.item.split(".");

                                    if (updatePath.length === 1) {
                                        const [key] = updatePath;

                                        props.setFormdataerrs({
                                            [key]: one.msg,
                                        });
                                    }

                                    if (updatePath.length === 2) {
                                        props.setFormdataerrs({
                                            _path: updatePath,
                                            _value: one.msg,
                                        });
                                    }
                                }
                            }
                        } else {
                            if (props.objtype != null) {
                                setTypeError("");
                                if (props.formdata.relatedOrganizations.ownershipType == "") {
                                    const str = "relatedOrganizations.ownershipType";
                                    const updatePath = str.split(".");
                                    props.setFormdataerrs({
                                        _path: updatePath,
                                        _value: "Поле обовʼязкове для заповнення",
                                    });
                                } else {
                                    props.setFormStep("items");
                                    setTimeout(function() {
                                        window.scrollTo(0, 0);
                                    }, 500);
                                }
                            } else {
                                setTypeError("Поле обовʼязкове для заповнення");
                            }
                        }
                    });
                } else {
                    //TODO dont work!!!
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message); //=> String
            }
        );
    };

    return (
        <div className={classes.root}>
            <div>
                <TextField
                    margin="normal"
                    fullWidth
                    id="objtype"
                    name="objtype"
                    //autoFocus
                    required
                    select
                    //value={props.objtype}
                    value={props.formdata.registryObjectItems[0].itemType}
                    onChange={(e) => {
                        setTypeError("");
                        props.setObjType(e.target.value);
                        Object.keys(props.formdata.registryObjectItems).map((index) => {
                            const name = "registryObjectItems." + index + ".itemType";
                            const updatePath = name.split(".");
                            var cval = "";
                            props.setFormdata({
                                _path: updatePath,
                                _value: e.target.value,
                            });

                            if (e.target.value == "otherProperty") {
                                cval = "";
                            } else if (e.target.value == "vehicle") {
                                cval = "34000000-7";
                            } else if (e.target.value == "jointPropertyComplex") {
                                cval = "05000000-5";
                            } else if (e.target.value == "realEstate") {
                                cval = "04000000-8";
                            }

                            const name1 = "registryObjectItems." + index + ".basicInfo.classification.id";
                            const updatePath1 = name1.split(".");
                            props.setFormdata({
                                _path: updatePath1,
                                _value: cval,
                            });
                        });
                    }}
                    label="Тип обʼєкта"
                    error={typeerror == "" ? false : true}
                    helperText={typeerror}
                //hintStyle={{ backgroundColor: "#ffffff", zIndex: 1, pointerEvents: "none", width: "85%" }}
                >
                    {Object.keys(typeList).map((index) => {
                        return (
                            <MenuItem key={index} value={index}>
                                {typeList[index]}
                            </MenuItem>
                        );
                    })}
                </TextField>
                <TextField
                    margin="normal"
                    fullWidth
                    id="relatedOrganizations.ownershipType"
                    name="relatedOrganizations.ownershipType"
                    required
                    select
                    value={props.formdata.relatedOrganizations.ownershipType}
                    onChange={props.handleChange}
                    label="Тип власності"
                    error={props.formdataerrs.relatedOrganizations.ownershipType == "" ? false : true}
                    helperText={props.formdataerrs.relatedOrganizations.ownershipType}
                >
                    {Object.keys(ownershipTypeList).map((index) => {
                        return (
                            <MenuItem key={index} value={index}>
                                {ownershipTypeList[index].uk_UA}
                            </MenuItem>
                        );
                    })}
                </TextField>
                <TextField
                    margin="normal"
                    fullWidth
                    id="title.uk_UA"
                    name="title.uk_UA"
                    value={props.formdata.title.uk_UA}
                    onChange={props.handleChange}
                    label="Назва об`єкту реєстра"
                    error={props.formdataerrs.title.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.title.uk_UA}
                    required
                />
                <Typography component="p">Вартісні характеристики</Typography>
                <div style={{ paddingLeft: "1em" }}>
                    <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                        <Grid xs={8} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                id="valuesCharacteristics.initialBookValue.amount"
                                name="valuesCharacteristics.initialBookValue.amount"
                                value={props.formdata.valuesCharacteristics.initialBookValue.amount}
                                onChange={props.handleChange}
                                label="Первісна балансова вартість"
                                type="number"
                                onKeyUp={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                onClick={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                InputProps={{
                                    endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                }}
                                onWheel={(e) => e.target.blur()}
                            />
                        </Grid>
                        <Grid xs={4} item>
                            <FormControlLabel
                                value={props.formdata.valuesCharacteristics.initialBookValue.valueAddedTaxIncluded}
                                control={
                                    <Checkbox
                                        id="valuesCharacteristics.initialBookValue.valueAddedTaxIncluded"
                                        name="valuesCharacteristics.initialBookValue.valueAddedTaxIncluded"
                                        value={props.formdata.valuesCharacteristics.initialBookValue.valueAddedTaxIncluded}
                                        checked={props.formdata.valuesCharacteristics.initialBookValue.valueAddedTaxIncluded}
                                        onChange={() => {
                                            const name = "valuesCharacteristics.initialBookValue.valueAddedTaxIncluded";
                                            const updatePath = name.split(".");
                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: !props.formdata.valuesCharacteristics.initialBookValue.valueAddedTaxIncluded,
                                            });
                                        }}
                                        color="primary"
                                    />
                                }
                                label="з ПДВ"
                                labelPlacement="end"
                            />
                        </Grid>
                    </Grid>
                    <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                        <Grid xs={8} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                id="valuesCharacteristics.residualBookValue.amount"
                                name="valuesCharacteristics.residualBookValue.amount"
                                value={props.formdata.valuesCharacteristics.residualBookValue.amount}
                                onChange={props.handleChange}
                                label="Залишкова балансова вартість"
                                type="number"
                                onKeyUp={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                onClick={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                InputProps={{
                                    endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                }}
                                onWheel={(e) => e.target.blur()}
                            />
                        </Grid>
                        <Grid xs={4} item>
                            <FormControlLabel
                                value={props.formdata.valuesCharacteristics.residualBookValue.valueAddedTaxIncluded}
                                control={
                                    <Checkbox
                                        id="valuesCharacteristics.residualBookValue.valueAddedTaxIncluded"
                                        name="valuesCharacteristics.residualBookValue.valueAddedTaxIncluded"
                                        value={props.formdata.valuesCharacteristics.residualBookValue.valueAddedTaxIncluded}
                                        checked={props.formdata.valuesCharacteristics.residualBookValue.valueAddedTaxIncluded}
                                        onChange={() => {
                                            const name = "valuesCharacteristics.residualBookValue.valueAddedTaxIncluded";
                                            const updatePath = name.split(".");
                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: !props.formdata.valuesCharacteristics.residualBookValue.valueAddedTaxIncluded,
                                            });
                                        }}
                                        color="primary"
                                    />
                                }
                                label="з ПДВ"
                                labelPlacement="end"
                            />
                        </Grid>
                    </Grid>
                    <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                        <Grid xs={8} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                id="valuesCharacteristics.appraisalCost.amount"
                                name="valuesCharacteristics.appraisalCost.amount"
                                value={props.formdata.valuesCharacteristics.appraisalCost.amount}
                                onChange={props.handleChange}
                                label="Вартість оцінки"
                                type="number"
                                onKeyUp={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                onClick={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                InputProps={{
                                    endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                }}
                                onWheel={(e) => e.target.blur()}
                            />
                        </Grid>
                        <Grid xs={4} item>
                            <FormControlLabel
                                value={props.formdata.valuesCharacteristics.appraisalCost.valueAddedTaxIncluded}
                                control={
                                    <Checkbox
                                        id="valuesCharacteristics.appraisalCost.valueAddedTaxIncluded"
                                        name="valuesCharacteristics.appraisalCost.valueAddedTaxIncluded"
                                        value={props.formdata.valuesCharacteristics.appraisalCost.valueAddedTaxIncluded}
                                        checked={props.formdata.valuesCharacteristics.appraisalCost.valueAddedTaxIncluded}
                                        onChange={() => {
                                            const name = "valuesCharacteristics.appraisalCost.valueAddedTaxIncluded";
                                            const updatePath = name.split(".");
                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: !props.formdata.valuesCharacteristics.appraisalCost.valueAddedTaxIncluded,
                                            });
                                        }}
                                        color="primary"
                                    />
                                }
                                label="з ПДВ"
                                labelPlacement="end"
                            />
                        </Grid>
                    </Grid>
                    <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                        <Grid xs={8} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                id="valuesCharacteristics.compensationAmount.amount"
                                name="valuesCharacteristics.compensationAmount.amount"
                                value={props.formdata.valuesCharacteristics.compensationAmount.amount}
                                onChange={props.handleChange}
                                label="Сума компенсації"
                                type="number"
                                onKeyUp={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                onClick={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                InputProps={{
                                    endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                }}
                                onWheel={(e) => e.target.blur()}
                            />
                        </Grid>
                        <Grid xs={4} item>
                            <FormControlLabel
                                value={props.formdata.valuesCharacteristics.compensationAmount.valueAddedTaxIncluded}
                                control={
                                    <Checkbox
                                        id="valuesCharacteristics.compensationAmount.valueAddedTaxIncluded"
                                        name="valuesCharacteristics.compensationAmount.valueAddedTaxIncluded"
                                        value={props.formdata.valuesCharacteristics.compensationAmount.valueAddedTaxIncluded}
                                        checked={props.formdata.valuesCharacteristics.compensationAmount.valueAddedTaxIncluded}
                                        onChange={() => {
                                            const name = "valuesCharacteristics.compensationAmount.valueAddedTaxIncluded";
                                            const updatePath = name.split(".");
                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: !props.formdata.valuesCharacteristics.compensationAmount.valueAddedTaxIncluded,
                                            });
                                        }}
                                        color="primary"
                                    />
                                }
                                label="з ПДВ"
                                labelPlacement="end"
                            />
                        </Grid>
                    </Grid>
                    <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                        <Grid xs={8} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                id="valuesCharacteristics.marketValue.amount"
                                name="valuesCharacteristics.marketValue.amount"
                                value={props.formdata.valuesCharacteristics.marketValue.amount}
                                onChange={props.handleChange}
                                label="Ринкова вартість"
                                type="number"
                                onKeyUp={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                onClick={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                InputProps={{
                                    endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                }}
                                onWheel={(e) => e.target.blur()}
                            />
                        </Grid>
                        <Grid xs={4} item>
                            <FormControlLabel
                                value={props.formdata.valuesCharacteristics.marketValue.valueAddedTaxIncluded}
                                control={
                                    <Checkbox
                                        id="valuesCharacteristics.marketValue.valueAddedTaxIncluded"
                                        name="valuesCharacteristics.marketValue.valueAddedTaxIncluded"
                                        value={props.formdata.valuesCharacteristics.marketValue.valueAddedTaxIncluded}
                                        checked={props.formdata.valuesCharacteristics.marketValue.valueAddedTaxIncluded}
                                        onChange={() => {
                                            const name = "valuesCharacteristics.marketValue.valueAddedTaxIncluded";
                                            const updatePath = name.split(".");
                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: !props.formdata.valuesCharacteristics.marketValue.valueAddedTaxIncluded,
                                            });
                                        }}
                                        color="primary"
                                    />
                                }
                                label="з ПДВ"
                                labelPlacement="end"
                            />
                        </Grid>
                    </Grid>
                    <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                        <DateTimePicker
                            margin="normal"
                            label="Дата визначення ринкової вартості аукціону"
                            fullWidth
                            ampm={false}
                            autoOk={true}
                            //inputVariant="outlined"
                            //value={null}
                            value={selectedDate}
                            onChange={handleDateChange}
                            format="yyyy/MM/dd HH:mm"
                            cancelLabel="Відміна"
                            error={props.formdataerrs.valuesCharacteristics.marketValueValuationDate == "" ? false : true}
                            helperText={props.formdataerrs.valuesCharacteristics.marketValueValuationDate}
                        />
                    </MuiPickersUtilsProvider>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="valuesCharacteristics.marketValueValuationDetails"
                        name="valuesCharacteristics.marketValueValuationDetails"
                        value={props.formdata.valuesCharacteristics.marketValueValuationDetails}
                        onChange={props.handleChange}
                        label="Інформація про оцінювача, вартість оцінки, необхідність компенсації оцінки орендарем та суму компенсації"
                        error={props.formdataerrs.valuesCharacteristics.marketValueValuationDetails == "" ? false : true}
                        helperText={props.formdataerrs.valuesCharacteristics.marketValueValuationDetails}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="valuesCharacteristics.secondListMethodology"
                        name="valuesCharacteristics.secondListMethodology"
                        value={props.formdata.valuesCharacteristics.secondListMethodology}
                        onChange={props.handleChange}
                        label="Посилання на пункт Методики розрахунку орендної плати"
                        error={props.formdataerrs.valuesCharacteristics.secondListMethodology == "" ? false : true}
                        helperText={props.formdataerrs.valuesCharacteristics.secondListMethodology}
                    />
                    <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                        <Grid xs={8} item>
                            <TextField
                                margin="normal"
                                fullWidth
                                id="valuesCharacteristics.secondListAbsoluteValue.amount"
                                name="valuesCharacteristics.secondListAbsoluteValue.amount"
                                value={props.formdata.valuesCharacteristics.secondListAbsoluteValue.amount}
                                onChange={props.handleChange}
                                label="Фактичне значення орендної ставки"
                                type="number"
                                onKeyUp={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                onClick={(e) => {
                                    if (e.target.value == 0) {
                                        e.target.select();
                                    }
                                }}
                                InputProps={{
                                    endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                }}
                                onWheel={(e) => e.target.blur()}
                            />
                        </Grid>
                        <Grid xs={4} item>
                            <FormControlLabel
                                value={props.formdata.valuesCharacteristics.secondListAbsoluteValue.valueAddedTaxIncluded}
                                control={
                                    <Checkbox
                                        id="valuesCharacteristics.secondListAbsoluteValue.valueAddedTaxIncluded"
                                        name="valuesCharacteristics.secondListAbsoluteValue.valueAddedTaxIncluded"
                                        value={props.formdata.valuesCharacteristics.secondListAbsoluteValue.valueAddedTaxIncluded}
                                        checked={props.formdata.valuesCharacteristics.secondListAbsoluteValue.valueAddedTaxIncluded}
                                        onChange={() => {
                                            const name = "valuesCharacteristics.secondListAbsoluteValue.valueAddedTaxIncluded";
                                            const updatePath = name.split(".");
                                            props.setFormdata({
                                                _path: updatePath,
                                                _value: !props.formdata.valuesCharacteristics.secondListAbsoluteValue.valueAddedTaxIncluded,
                                            });
                                        }}
                                        color="primary"
                                    />
                                }
                                label="з ПДВ"
                                labelPlacement="end"
                            />
                        </Grid>
                    </Grid>
                    <TextField
                        margin="normal"
                        fullWidth
                        id="valuesCharacteristics.secondListPercentValue"
                        name="valuesCharacteristics.secondListPercentValue"
                        value={props.formdata.valuesCharacteristics.secondListPercentValue}
                        onChange={props.handleChange}
                        label="Значення орендної ставки у відсотках"
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        id="valuesCharacteristics.secondListDecisionDescription"
                        name="valuesCharacteristics.secondListDecisionDescription"
                        value={props.formdata.valuesCharacteristics.secondListDecisionDescription}
                        onChange={props.handleChange}
                        label="Інші відомості щодо визначення орендної ставки"
                        error={props.formdataerrs.valuesCharacteristics.secondListDecisionDescription == "" ? false : true}
                        helperText={props.formdataerrs.valuesCharacteristics.secondListDecisionDescription}
                    />
                </div>
            </div>
            <br />
            <br />
            <Grid container direction="row" spacing={2}>
                <Grid item xs={6}></Grid>
                <Grid item xs={6} className={classes.bottombtn}>
                    <Btn
                        //onClick={handleNext}
                        variant="outlined"
                        color="default"
                        size="small"
                        onClick={handleNext}
                    //onClick={() => {
                    //if (props.objtype != null) {
                    //setTypeError("");
                    //props.setFormStep("items");
                    //} else {
                    //setTypeError("Поле обовʼязкове для заповнення");
                    //}
                    //}}
                    >
                        Далі
                    </Btn>
                </Grid>
            </Grid>
        </div>
    );
}
