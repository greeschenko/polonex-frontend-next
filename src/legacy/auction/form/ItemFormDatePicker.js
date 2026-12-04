import React from "react";
import { makeStyles } from "@material-ui/core/styles";

import DateFnsUtils from "@date-io/date-fns"; // choose your lib
import { DateTimePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import ukLocale from "date-fns/locale/uk";

const useStyles = makeStyles((theme) => ({
    root: {
        paddingTop: "2em",
    },
}));

export default function ItemFormDatePicker(props) {
    const classes = useStyles();

    const [settedValue, setSettedValue] = React.useState(null);

    React.useEffect(() => {
        const name = props.name;

        const updatePath = name.split(".");

        if (settedValue != null) {
            props.setFormdata({
                _path: updatePath,
                _value: settedValue.toISOString(),
            });

            props.setFormdataerrs({
                _path: updatePath,
                _value: "",
            });
        }
    }, [settedValue]);

    React.useEffect(() => {
        if (settedValue == null && props.value && props.value != "") {
            setSettedValue(new Date(props.value));
        }
    }, [props.value]);

    return (
        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={ukLocale}>
            <DateTimePicker
                margin="normal"
                label={props.label}
                fullWidth
                ampm={false}
                autoOk={true}
                id={props.id}
                name={props.name}
                required={props.required}
                //value={props.formdata.items[index].loadLifeTime.dateTill}
                //onChange={props.handleChange}
                value={settedValue}
                onChange={setSettedValue}
                format="yyyy/MM/dd HH:mm"
                cancelLabel="Відміна"
                error={props.error}
                helperText={props.helperText}
            />
        </MuiPickersUtilsProvider>
    );
}
