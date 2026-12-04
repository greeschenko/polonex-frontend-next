import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import MenuItem from "@material-ui/core/MenuItem";

const useStyles = makeStyles((theme) => ({
    root: {},
}));

export default function ROFMain(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <div style={{ paddingLeft: "1em" }}>
                <TextField
                    margin="normal"
                    fullWidth
                    id={"registryObjectItems." + props.index + ".basicInfo.classification.scheme"}
                    name={"registryObjectItems." + props.index + ".basicInfo.classification.scheme"}
                    disabled
                    value={props.formdata.registryObjectItems[props.index].basicInfo.classification.scheme}
                    onChange={props.handleChange}
                    label="Схема класифікатора"
                />
                <TextField
                    margin="normal"
                    fullWidth
                    id={"registryObjectItems." + props.index + ".basicInfo.classification.id"}
                    name={"registryObjectItems." + props.index + ".basicInfo.classification.id"}
                    select
                    value={props.formdata.registryObjectItems[props.index].basicInfo.classification.id}
                    onChange={props.handleChange}
                    label="Основний Класифікатор"
                    error={props.formdataerrs.registryObjectItems[props.index].basicInfo.classification.id == "" ? false : true}
                    helperText={props.formdataerrs.registryObjectItems[props.index].basicInfo.classification.id}
                >
                    <MenuItem value="16000000-5">{"16000000-5 : Сільськогосподарська техніка"}</MenuItem>
                    <MenuItem value="30000000-9">
                        {
                            "30000000-9 : Офісна та комп’ютерна техніка, устаткування та приладдя, крім меблів та пакетів програмного забезпечення"
                        }
                    </MenuItem>
                    <MenuItem value="32000000-3">
                        {"32000000-3 : Радіо-, телевізійна, комунікаційна, телекомунікаційна та супутня апаратура й обладнання"}
                    </MenuItem>
                    <MenuItem value="34000000-7">
                        {"34000000-7 : Транспортне обладнання та допоміжне приладдя до нього та вкладені коди"}
                    </MenuItem>
                    <MenuItem value="39000000-2">
                        {
                            "39000000-2 : Меблі (у тому числі офісні меблі), меблево-декоративні вироби, побутова техніка (крім освітлювального обладнання) та засоби для чищення та усі вкладені"
                        }
                    </MenuItem>
                    <MenuItem value="42000000-6">{"42000000-6 : Промислова техніка"}</MenuItem>
                    <MenuItem value="18000000-9">{"18000000-9 : Одяг, взуття, сумки та аксесуари"}</MenuItem>
                    <MenuItem value="19000000-6">{"19000000-6 : Шкіряні та текстильні, пластмасові та гумові матеріали"}</MenuItem>
                    <MenuItem value="22000000-0">{"22000000-0 : Друкована та супутня продукція"}</MenuItem>
                    <MenuItem value="31000000-6">
                        {"31000000-6 : Електротехнічне устаткування, апаратура, обладнання та матеріали; освітлювальне устаткування"}
                    </MenuItem>
                    <MenuItem value="33000000-0">
                        {"33000000-0 : Медичне обладнання, фармацевтична продукція та засоби особистої гігієни"}
                    </MenuItem>
                    <MenuItem value="35000000-4">{"35000000-4 : Охоронне, протипожежне, поліцейське та оборонне обладнання"}</MenuItem>
                    <MenuItem value="37000000-8">
                        {"37000000-8 : Музичні інструменти, спортивні товари, ігри, іграшки, ремісничі, художні матеріали та приладдя"}
                    </MenuItem>
                    <MenuItem value="38000000-5">{"38000000-5 : Лабораторне, оптичне та високоточне обладнання (крім лінз)"}</MenuItem>
                    <MenuItem value="43000000-3">{"43000000-3 : Гірничодобувне та будівельне обладнання"}</MenuItem>
                    <MenuItem value="44000000-0">
                        {"44000000-0 : Конструкції та конструкційні матеріали; допоміжна будівельна продукція (крім електроапаратури)"}
                    </MenuItem>
                    <MenuItem value="48000000-8">{"48000000-8 : Пакети програмного забезпечення та інформаційні системи"}</MenuItem>
                </TextField>
                {/*<TextField
                margin="normal"
                fullWidth
                disabled
                id="registryObjectItems.0.basicInfo.additionalClassifications.0.scheme"
                name="registryObjectItems.0.basicInfo.additionalClassifications.0.scheme"
                value={props.formdata.registryObjectItems[index].basicInfo.additionalClassifications[0].scheme}
                onChange={props.handleChange}
                label="Схема додаткового класифікатора"
            />
            <TextField
                margin="normal"
                fullWidth
                disabled
                id="registryObjectItems.0.basicInfo.additionalClassifications.0.id"
                name="registryObjectItems.0.basicInfo.additionalClassifications.0.id"
                value={props.formdata.registryObjectItems[index].basicInfo.additionalClassifications[0].id}
                onChange={props.handleChange}
                label="Додатковий Класифікатор"
            />*/}
            </div>
        </div>
    );
}
