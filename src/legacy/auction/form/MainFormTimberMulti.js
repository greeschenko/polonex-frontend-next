import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Btn from "../../components/Btn.js";
import Grid from "@material-ui/core/Grid";
import TextField from "@material-ui/core/TextField";
import InputAdornment from "@material-ui/core/InputAdornment";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

import MenuItem from "@material-ui/core/MenuItem";

import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Box from "@material-ui/core/Box";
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

export default function MainForm(props) {
    const classes = useStyles();

    const [selectedDate, setSelectedDate] = React.useState(null);
    const [init, setInit] = React.useState(0);
    const [showPreviousAuctionId, setShowPreviousAuctionId] = React.useState(false);
    const [showDiscont, setShowDiscont] = React.useState(false);

    const handleDateChange = (date) => {
        setSelectedDate(date);
    };

    React.useEffect(() => {
        console.log(props.formdata.tenderAttempts);
        if (props.formdata.tenderAttempts > 1) {
            setShowPreviousAuctionId(true);
            if (props.formdata.discount.discount) {
                setShowDiscont(true);
            }
        } else {
            const name = "previousAuctionId";
            const updatePath = name.split(".");
            const [key] = updatePath;

            props.setFormdata({
                [key]: "",
            });

            props.setFormdataerrs({
                [key]: "",
            });
            setShowPreviousAuctionId(false);
            setShowDiscont(false);
        }
    }, [props.formdata.tenderAttempts]);

    const handleNext = (e) => {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/procedures/validate";
        var haserr = false;

        console.log([props.formdata.tenderAttempts, props.formdata.previousAuctionId]);
        if (props.formdata.tenderAttempts > 1 && props.formdata.previousAuctionId == "") {
            const name = "previousAuctionId";
            const updatePath = name.split(".");
            const [key] = updatePath;

            props.setFormdataerrs({
                [key]: "Поле обовʼязкове при повторній публікації аукціону",
            });
            haserr = true;
        }

        if (parseFloat((props.formdata.value.amount / 100).toFixed(2)) > props.formdata.minimalStep.amount) {
            const name = "minimalStep.amount";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "величина кроку аукціону має бути не менша 1% від початкової вартості лоту",
            });
            haserr = true;
        }

        if (props.formdata.x_documentRequirements.uk_UA == "") {
            const name = "x_documentRequirements.uk_UA";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "поле обовʼязкове для заповнення",
            });
            haserr = true;
        }

        if (props.formdata.bankAccount[0].bankName.uk_UA == "") {
            const name = "bankAccount.0.bankName.uk_UA";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "поле обовʼязкове для заповнення",
            });
            haserr = true;
        }

        if (props.formdata.bankAccount[0].accountIdentifications[0].id == "") {
            const name = "bankAccount.0.accountIdentifications.0.id";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "поле обовʼязкове для заповнення",
            });
            haserr = true;
        }

        var re = /^[0-9]{8}$/;

        if (!re.test(props.formdata.bankAccount[0].accountIdentifications[0].id)) {
            const name = "bankAccount.0.accountIdentifications.0.id";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "поле має мати значення у форматі 12345678",
            });
            haserr = true;
        }

        if (props.formdata.bankAccount[0].accountIdentifications[1].id == "") {
            const name = "bankAccount.0.accountIdentifications.1.id";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "поле обовʼязкове для заповнення",
            });
            haserr = true;
        }

        var re = /^[0-9]{6}$/;

        if (!re.test(props.formdata.bankAccount[0].accountIdentifications[1].id)) {
            const name = "bankAccount.0.accountIdentifications.1.id";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "поле має мати значення у форматі 123456",
            });
            haserr = true;
        }

        if (props.formdata.bankAccount[0].accountIdentifications[2].id == "") {
            const name = "bankAccount.0.accountIdentifications.2.id";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "поле обовʼязкове для заповнення",
            });
            haserr = true;
        }

        var re = /^[0-9]{5,}$/;

        if (!re.test(props.formdata.bankAccount[0].accountIdentifications[2].id)) {
            const name = "bankAccount.0.accountIdentifications.2.id";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "поле має містити 5 і більше цифр",
            });
            haserr = true;
        }

        if (props.formdata.bankAccount[0].accountIdentifications[3].id == "") {
            const name = "bankAccount.0.accountIdentifications.3.id";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "поле обовʼязкове для заповнення",
            });
            haserr = true;
        }

        var re = /^[a-zA-Z]{2}[0-9]{27}$/;

        if (!re.test(props.formdata.bankAccount[0].accountIdentifications[3].id)) {
            const name = "bankAccount.0.accountIdentifications.3.id";
            const updatePath = name.split(".");

            props.setFormdataerrs({
                _path: updatePath,
                _value: "поле має мати значення у форматі AA111112222233333444441234567",
            });
            haserr = true;
        }

        if (haserr) {
            return false;
        }

        //if (Object.keys(props.userdata).length > 0) {
        //var method = "PATCH";
        //var url = "/api/cdb3/procedures/" + props.id;
        //}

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
                            console.log(res);
                            props.setFormStep("item");
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message); //=> String
            }
        );
    };

    React.useEffect(() => {
        const name = "auctionPeriod.startDate";

        const updatePath = name.split(".");

        if (selectedDate != null && selectedDate != "") {
            var date = selectedDate.toISOString();
            if (props.formdata.sellingMethod == "railwayCargo-english") {
                const datelist = date.split("T");
                date = datelist[0];
            }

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
        if (selectedDate == null && props.formdata.auctionPeriod.startDate != "") {
            console.log("DATE DATE");
            console.log(new Date(props.formdata.auctionPeriod.startDate));
            setSelectedDate(new Date(props.formdata.auctionPeriod.startDate));
        }
    }, [props.formdata]);

    return (
        <div className={classes.root}>
            <div>
                {props.config.PROISTEST ? (
                    <TextField
                        id="sellingMethod"
                        name="sellingMethod"
                        margin="normal"
                        fullWidth
                        select
                        label="Тип процедури"
                        value={props.formdata.sellingMethod}
                        onChange={props.handleChange}
                    >
                        <MenuItem value="timber-multiAwards">timber-multiAwards</MenuItem>
                        <MenuItem value="timber-multiAwards-fast">timber-multiAwards-fast</MenuItem>
                        <MenuItem value="timber-multiAwards-fast-manual">timber-multiAwards-fast-manual</MenuItem>
                        <MenuItem value="timber-multiAwards-fast-auction-manual-qualification">
                            timber-multiAwards-fast-auction-manual-qualification
                        </MenuItem>
                        <MenuItem value="timber-multiAwards-initial-auction">timber-multiAwards-initial-auction</MenuItem>
                        <MenuItem value="timber-multiAwards-initial-auction-manual">timber-multiAwards-initial-auction-manual</MenuItem>
                        <MenuItem value="timber-multiAwards-initial-qualification">timber-multiAwards-initial-qualification</MenuItem>
                    </TextField>
                ) : (
                    ""
                )}
                <TextField
                    margin="normal"
                    fullWidth
                    id="title.uk_UA"
                    name="title.uk_UA"
                    required
                    value={props.formdata.title.uk_UA}
                    onChange={props.handleChange}
                    label="Назва аукціону"
                    error={props.formdataerrs.title.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.title.uk_UA}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="description.uk_UA"
                    name="description.uk_UA"
                    required
                    value={props.formdata.description.uk_UA}
                    onChange={props.handleChange}
                    label="Опис аукціону"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                    error={props.formdataerrs.description.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.description.uk_UA}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="minQuantity"
                    name="minQuantity"
                    value={props.formdata.minQuantity}
                    onChange={props.handleChange}
                    label="Мінімальний розмір партії деревини"
                    required
                //error={props.formdataerrs.minQuantity == "" ? false : true}
                //helperText={props.formdataerrs.bankAccount[0].bankName.uk_UA}
                />
                <Grid container spacing={4}>
                    <Grid xs={6} item>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="lotId"
                            name="lotId"
                            required
                            value={props.formdata.lotId}
                            onChange={props.handleChange}
                            label="Номер лота"
                            error={props.formdataerrs.lotId == "" ? false : true}
                            helperText={props.formdataerrs.lotId}
                        />
                        <Grid direction="row" justify="flex-start" alignItems="flex-end" container spacing={4}>
                            <Grid xs={8} item>
                                <TextField
                                    margin="normal"
                                    fullWidth
                                    id="value.amount"
                                    name="value.amount"
                                    required
                                    value={props.formdata.value.amount}
                                    onChange={props.handleChange}
                                    label="Стартова ціна"
                                    type="number"
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                    }}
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
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                            <Grid xs={4} item>
                                <FormControlLabel
                                    value={props.formdata.value.valueAddedTaxIncluded}
                                    control={
                                        <Checkbox
                                            id="value.valueAddedTaxIncluded"
                                            name="value.valueAddedTaxIncluded"
                                            value={props.formdata.value.valueAddedTaxIncluded}
                                            checked={props.formdata.value.valueAddedTaxIncluded}
                                            onChange={() => {
                                                const name = "value.valueAddedTaxIncluded";
                                                const updatePath = name.split(".");
                                                props.setFormdata({
                                                    _path: updatePath,
                                                    _value: !props.formdata.value.valueAddedTaxIncluded,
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
                                    id="minimalStep.amount"
                                    name="minimalStep.amount"
                                    required
                                    value={props.formdata.minimalStep.amount}
                                    onChange={props.handleChange}
                                    label="Розмір кроку аукціону"
                                    type="number"
                                    error={
                                        props.formdataerrs.minimalStep.amount == "1" || props.formdataerrs.minimalStep.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.minimalStep.amount == "1" || props.formdataerrs.minimalStep.amount == ""
                                            ? ""
                                            : props.formdataerrs.minimalStep.amount
                                    }
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                    }}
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
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                            <Grid xs={4} item>
                                <FormControlLabel
                                    value={props.formdata.minimalStep.valueAddedTaxIncluded}
                                    control={
                                        <Checkbox
                                            id="minimalStep.valueAddedTaxIncluded"
                                            name="minimalStep.valueAddedTaxIncluded"
                                            value={props.formdata.minimalStep.valueAddedTaxIncluded}
                                            checked={props.formdata.minimalStep.valueAddedTaxIncluded}
                                            onChange={() => {
                                                const name = "minimalStep.valueAddedTaxIncluded";
                                                const updatePath = name.split(".");
                                                props.setFormdata({
                                                    _path: updatePath,
                                                    _value: !props.formdata.minimalStep.valueAddedTaxIncluded,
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
                                    id="registrationFee.amount"
                                    name="registrationFee.amount"
                                    value={props.formdata.registrationFee.amount}
                                    onChange={props.handleChange}
                                    label="Реєстраційний внесок"
                                    type="number"
                                    error={
                                        props.formdataerrs.registrationFee.amount == "1" || props.formdataerrs.registrationFee.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.registrationFee.amount == "1" || props.formdataerrs.registrationFee.amount == ""
                                            ? ""
                                            : props.formdataerrs.registrationFee.amount
                                    }
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                    }}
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
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                            <Grid xs={4} item>
                                <FormControlLabel
                                    value={props.formdata.registrationFee.valueAddedTaxIncluded}
                                    control={
                                        <Checkbox
                                            id="registrationFee.valueAddedTaxIncluded"
                                            name="registrationFee.valueAddedTaxIncluded"
                                            value={props.formdata.registrationFee.valueAddedTaxIncluded}
                                            checked={props.formdata.registrationFee.valueAddedTaxIncluded}
                                            onChange={() => {
                                                const name = "registrationFee.valueAddedTaxIncluded";
                                                const updatePath = name.split(".");
                                                props.setFormdata({
                                                    _path: updatePath,
                                                    _value: !props.formdata.registrationFee.valueAddedTaxIncluded,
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
                                    id="guarantee.amount"
                                    name="guarantee.amount"
                                    value={props.formdata.guarantee.amount}
                                    onChange={props.handleChange}
                                    label="Гарантійний внесок"
                                    type="number"
                                    error={
                                        props.formdataerrs.guarantee.amount == "1" || props.formdataerrs.guarantee.amount == ""
                                            ? false
                                            : true
                                    }
                                    helperText={
                                        props.formdataerrs.guarantee.amount == "1" || props.formdataerrs.guarantee.amount == ""
                                            ? ""
                                            : props.formdataerrs.guarantee.amount
                                    }
                                    InputProps={{
                                        endAdornment: <InputAdornment position="end">Грн.</InputAdornment>,
                                    }}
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
                                    onWheel={(e) => e.target.blur()}
                                />
                            </Grid>
                            <Grid xs={4} item>
                                <FormControlLabel
                                    value={props.formdata.guarantee.valueAddedTaxIncluded}
                                    control={
                                        <Checkbox
                                            id="guarantee.valueAddedTaxIncluded"
                                            name="guarantee.valueAddedTaxIncluded"
                                            value={props.formdata.guarantee.valueAddedTaxIncluded}
                                            checked={props.formdata.guarantee.valueAddedTaxIncluded}
                                            onChange={() => {
                                                const name = "guarantee.valueAddedTaxIncluded";
                                                const updatePath = name.split(".");
                                                props.setFormdata({
                                                    _path: updatePath,
                                                    _value: !props.formdata.guarantee.valueAddedTaxIncluded,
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
                    </Grid>
                    <Grid xs={6} item>
                        {
                            //<TextField
                            //margin="normal"
                            //fullWidth
                            //id="auctionPeriod.startDate"
                            //name="auctionPeriod.startDate"
                            //required
                            //value={props.formdata.auctionPeriod.startDate}
                            //onChange={props.handleChange}
                            //label="Дата та час проведення аукціону"
                            ///>
                        }
                        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
                            <DateTimePicker
                                margin="normal"
                                label="Дата проведення аукціону"
                                fullWidth
                                required
                                ampm={false}
                                autoOk={true}
                                //inputVariant="outlined"
                                //value={null}
                                value={selectedDate}
                                onChange={handleDateChange}
                                format="yyyy/MM/dd HH:mm"
                                cancelLabel="Відміна"
                                error={props.formdataerrs.auctionPeriod.startDate == "" ? false : true}
                                helperText={props.formdataerrs.auctionPeriod.startDate}
                            />
                        </MuiPickersUtilsProvider>

                        <TextField
                            id="tenderAttempts"
                            name="tenderAttempts"
                            margin="normal"
                            fullWidth
                            select
                            label="Лот виставляється"
                            value={props.formdata.tenderAttempts}
                            onChange={props.handleChange}
                        >
                            <MenuItem value={1}>Вперше</MenuItem>
                            <MenuItem value={2}>Вдруге</MenuItem>
                            <MenuItem value={3}>Втретє</MenuItem>
                            <MenuItem value={4}>Вчетверте</MenuItem>
                            <MenuItem value={5}>5й раз</MenuItem>
                            <MenuItem value={6}>6й раз</MenuItem>
                            <MenuItem value={7}>7й раз</MenuItem>
                            <MenuItem value={8}>8й раз</MenuItem>
                            <MenuItem value={9}>9й раз</MenuItem>
                            <MenuItem value={10}>10й раз</MenuItem>
                        </TextField>
                        <TextField
                            margin="normal"
                            fullWidth
                            required
                            style={{ display: showPreviousAuctionId ? "block" : "none" }}
                            id="previousAuctionId"
                            name="previousAuctionId"
                            value={props.formdata.previousAuctionId}
                            onChange={props.handleChange}
                            label="Номер попереднього аукціону"
                            error={props.formdataerrs.previousAuctionId == "" ? false : true}
                            helperText={props.formdataerrs.previousAuctionId}
                        />
                        <FormControlLabel
                            value={props.formdata.discount.discount}
                            style={{ display: showPreviousAuctionId ? "block" : "none" }}
                            control={
                                <Checkbox
                                    id="discount.discount"
                                    name="discount.discount"
                                    value={props.formdata.discount.discount}
                                    checked={props.formdata.discount.discount}
                                    onChange={() => {
                                        const name = "discount.discount";
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata.discount.discount,
                                        });
                                        setShowDiscont(!showDiscont);
                                    }}
                                    color="primary"
                                />
                            }
                            label="додати знижку"
                            labelPlacement="end"
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            type="number"
                            style={{ display: showDiscont ? "block" : "none" }}
                            id="discount.previousAuctionValue.amount"
                            name="discount.previousAuctionValue.amount"
                            value={props.formdata.discount.previousAuctionValue.amount}
                            onChange={props.handleChange}
                            label="Стартова вартість попереднього аукціону"
                            error={props.formdataerrs.discount.previousAuctionValue.amount == "" ? false : true}
                            helperText={
                                props.formdataerrs.discount.previousAuctionValue.amount == 0
                                    ? ""
                                    : props.formdataerrs.discount.previousAuctionValue.amount
                            }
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
                            onWheel={(e) => e.target.blur()}
                        />
                        <FormControlLabel
                            value={props.formdata.discount.previousAuctionValue.valueAddedTaxIncluded}
                            style={{ display: showDiscont ? "block" : "none" }}
                            control={
                                <Checkbox
                                    id="discount.previousAuctionValue.valueAddedTaxIncluded"
                                    name="discount.previousAuctionValue.valueAddedTaxIncluded"
                                    value={props.formdata.discount.previousAuctionValue.valueAddedTaxIncluded}
                                    checked={props.formdata.discount.previousAuctionValue.valueAddedTaxIncluded}
                                    onChange={() => {
                                        const name = "discount.previousAuctionValue.valueAddedTaxIncluded";
                                        const updatePath = name.split(".");
                                        props.setFormdata({
                                            _path: updatePath,
                                            _value: !props.formdata.discount.previousAuctionValue.valueAddedTaxIncluded,
                                        });
                                    }}
                                    color="primary"
                                />
                            }
                            label="з ПДВ"
                            labelPlacement="end"
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            type="number"
                            style={{ display: showDiscont ? "block" : "none" }}
                            id="discount.discountPercent"
                            name="discount.discountPercent"
                            value={props.formdata.discount.discountPercent}
                            onChange={props.handleChange}
                            label="Розмір знижки від попереднього аукціону, %"
                            error={props.formdataerrs.discount.discountPercent == "" ? false : true}
                            helperText={props.formdataerrs.discount.discountPercent == 0 ? "" : props.formdataerrs.discount.discountPercent}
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
                            onWheel={(e) => e.target.blur()}
                        />
                    </Grid>
                </Grid>
                <TextField
                    margin="normal"
                    fullWidth
                    id="accessDetails.uk_UA"
                    name="accessDetails.uk_UA"
                    value={props.formdata.accessDetails.uk_UA}
                    onChange={props.handleChange}
                    label="Порядок та можливий час ознайомлення з лотом"
                    variant="outlined"
                    rows={2}
                    multiline
                    rowsMax={6}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="x_documentRequirements.uk_UA"
                    name="x_documentRequirements.uk_UA"
                    required
                    value={props.formdata.x_documentRequirements.uk_UA}
                    onChange={props.handleChange}
                    label="Перелік та вимоги до оформлення документів"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                    error={props.formdataerrs.x_documentRequirements.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.x_documentRequirements.uk_UA}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="x_additionalInformation.uk_UA"
                    name="x_additionalInformation.uk_UA"
                    value={props.formdata.x_additionalInformation.uk_UA}
                    onChange={props.handleChange}
                    label="Додаткові відомості"
                    variant="outlined"
                    multiline
                    rows={2}
                    rowsMax={6}
                    error={props.formdataerrs.x_additionalInformation.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.x_additionalInformation.uk_UA}
                />
                <Typography variant="subtitle1" gutterBottom style={{ paddingTop: "1em" }}>
                    Банківський рахунок
                </Typography>
                <TextField
                    margin="normal"
                    fullWidth
                    id="bankAccount.0.bankName.uk_UA"
                    name="bankAccount.0.bankName.uk_UA"
                    value={props.formdata.bankAccount[0].bankName.uk_UA}
                    onChange={props.handleChange}
                    label="Назва банку"
                    required
                    error={props.formdataerrs.bankAccount[0].bankName.uk_UA == "" ? false : true}
                    helperText={props.formdataerrs.bankAccount[0].bankName.uk_UA}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="bankAccount.0.accountIdentifications.0.id"
                    name="bankAccount.0.accountIdentifications.0.id"
                    value={props.formdata.bankAccount[0].accountIdentifications[0].id}
                    onChange={props.handleChange}
                    label="ЄДРПОУ"
                    required
                    error={props.formdataerrs.bankAccount[0].accountIdentifications[0].id == "" ? false : true}
                    helperText={props.formdataerrs.bankAccount[0].accountIdentifications[0].id}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="bankAccount.0.accountIdentifications.1.id"
                    name="bankAccount.0.accountIdentifications.1.id"
                    value={props.formdata.bankAccount[0].accountIdentifications[1].id}
                    onChange={props.handleChange}
                    label="МФО банку"
                    required
                    error={props.formdataerrs.bankAccount[0].accountIdentifications[1].id == "" ? false : true}
                    helperText={props.formdataerrs.bankAccount[0].accountIdentifications[1].id}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="bankAccount.0.accountIdentifications.2.id"
                    name="bankAccount.0.accountIdentifications.2.id"
                    value={props.formdata.bankAccount[0].accountIdentifications[2].id}
                    onChange={props.handleChange}
                    label="Банківський рахунок"
                    required
                    error={props.formdataerrs.bankAccount[0].accountIdentifications[2].id == "" ? false : true}
                    helperText={props.formdataerrs.bankAccount[0].accountIdentifications[2].id}
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id="bankAccount.0.accountIdentifications.3.id"
                    name="bankAccount.0.accountIdentifications.3.id"
                    value={props.formdata.bankAccount[0].accountIdentifications[3].id}
                    onChange={props.handleChange}
                    label="Міжнародний номер банківського рахунку IBAN"
                    required
                    error={props.formdataerrs.bankAccount[0].accountIdentifications[3].id == "" ? false : true}
                    helperText={props.formdataerrs.bankAccount[0].accountIdentifications[3].id}
                />
            </div>
            <div className={classes.bottombtn}>
                <Btn onClick={handleNext} variant="outlined" color="default">
                    Далі
                </Btn>
            </div>
        </div>
    );
}
