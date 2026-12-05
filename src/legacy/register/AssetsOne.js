import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Btn from "../components/Btn.js";
//import MyDrawer from "../components/Drawer.js";

import CircularProgress from "@material-ui/core/CircularProgress";
import DefList from "../components/DefList.js";
import Link from "@material-ui/core/Link";
import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";

import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";

import RegisterOrg from "./RegisterOrg.js";

import ViewDocs from "../auction/ViewDocs.js";

import RegisterObjectOneJpcProps from "./RegisterObjectOneJpcProps.js";
import RegisterObjectOneReProps from "./RegisterObjectOneReProps.js";
import RegisterObjectOneVehicleProps from "./RegisterObjectOneVehicleProps.js";

import ContractForm from "./ContractForm.js";

import ContractsView from "./ContractsView.js";
import InfoItems from "../components/InfoItems.js";

import { EntitiesFormater } from "../auction/MainInfo.js";

import BtnWithDialog from "../components/BtnWithDialog.js";
import AssetsDeleteForm from "./AssetsDeleteForm.js";

import InfoDocsHistory from "../auction/InfoDocsHistory.js";

import CancellationForm from "./CancellationForm.js";
import CancellationFormPost from "./CancellationFormPost.js";

import InfoCancel from "./largePrivatization/asset/InfoCancel.js";

const docTypeList = {
    assetNotice: {
        uk_UA: "Рішення про затвердження переліку об’єктів МП",
        en_US: "Decision on approval of the list of objects",
    },
    illustration: {
        uk_UA: "Ілюстрації",
        en_US: "Illustration",
    },
    technicalSpecifications: {
        uk_UA: "Інформація про Об’єкт приватизації",
        en_US: "Technical specifications",
    },
    x_presentation: {
        uk_UA: "Презентація",
        en_US: "Presentation",
    },
    cancellationDetails: {
        uk_UA: "Рішення про виключення об’єкта з реєстру",
        en_US: "Decision to exclude an object from the register",
    },
    digitalSignature: {
        uk_UA: "Цифровий підпис",
        en_US: "Digital signature",
    },
};

const statusList = {
    pending: {
        uk_UA: "Об’єкт опубліковано",
        en_US: "Asset published",
    },
    active_rectification: {
        uk_UA: "Інформаційне Повідомлення опубліковано",
        en_US: "Announcement published",
    },
    active_procedure: {
        uk_UA: "Аукціон опубліковано",
        en_US: "Auction published",
    },
    active_contracting: {
        uk_UA: "Виконання умов приватизації",
        en_US: "Contracting",
    },
    complete: {
        uk_UA: "Приватизація Об'єкта завершена",
        en_US: "Privatization completed",
    },
    active_redemption: {
        uk_UA: "Приватизація шляхом викупу",
        en_US: "Privatization by redemption",
    },
    archive: {
        uk_UA: "Архів",
        en_US: "Archive",
    },
    deleted: {
        uk_UA: "Об’єкт виключено із переліку",
        en_US: "Asset deleted from Registry",
    },
};

const useStyles = makeStyles(() => ({
    //root: { padding: "0 4em" },
    btn: { marginBottom: "1em" },
    price_wrap: {
        display: "flex",
        alignItems: "flex-end",
        minWidth: "200px",
        "& > *": {
            paddingRight: "0.5em",
        },
    },
    price_primary: {
        fontWeight: "bold",
        fontSize: "1.4em",
    },
    price_discount: {
        color: "tomato",
    },
    price_old: {
        textDecoration: "line-through",
    },
    item: {
        marginBottom: "1em",
    },
}));

const registrationStateList = {
    properlyRegistered: {
        en_US: "Properly registered",
        uk_UA: "Зареєстровано належним чином",
    },
    oldRegistration: {
        en_US: "Old registration",
        uk_UA: "Давно зареєстровано",
    },
    notRegistered: {
        en_US: "Not registered",
        uk_UA: "Не зареєстровано",
    },
    registrationIsNotRequired: {
        en_US: "Registration is not required",
        uk_UA: "Реєстрація не потрібна",
    },
};

const ownershipTypeList = {
    state: {
        en_US: "State",
        uk_UA: "Державна",
    },
    private: {
        en_US: "Private",
        uk_UA: "Приватна",
    },
    municipal: {
        en_US: "municipal",
        uk_UA: "Комунальна",
    },
    compatible: {
        en_US: "compatible",
        uk_UA: "Сумісна",
    },
    unknown: {
        en_US: "Unknown",
        uk_UA: "Невідомо",
    },
};

const listTypeList = {
    First: {
        en_US: "First type list",
        uk_UA: "Перелік першого типу",
    },
    Second: {
        en_US: "Second type list",
        uk_UA: "Перелік другого типу",
    },
    Undefined: {
        en_US: "Undefined",
        uk_UA: "Не визначено",
    },
};

const statusInListList = {
    "waiting": {
        "en_US": "Waiting",
        "uk_UA": "Очікує включення в перелік"
    },
    "approved": {
        "en_US": "Approved",
        "uk_UA": "Включено в перелік"
    },
    "inactive": {
        "en_US": "Inactive",
        "uk_UA": "Неактивний"
    },
    "active": {
        "en_US": "Active",
        "uk_UA": "Опубліковано оголошення"
    },
    "qualification": {
        "en_US": "Qualification",
        "uk_UA": "Визначення орендаря"
    },
    "sold": {
        "en_US": "Rented",
        "uk_UA": "Орендовано"
    },
    "deleted": {
        "en_US": "Deleted",
        "uk_UA": "Видалено"
    }
};

const typeList = {
    realEstate: "Нерухоме майно",
    jointPropertyComplex: "ЄМК",
    otherProperty: "Інше окреме індивідуально визначене майно",
    vehicle: "Транспортний засіб",
};

const hoursByList = {
    day: "на день",
    week: "на тиждень",
    month: "на місяць",
};

const daysByList = {
    week: "на тиждень",
    month: "на місяць",
};

function AddressFromater(address) {
    var res = "";
    if (address) {
        if (address.postalCode && address.postalCode != "") {
            res += address.postalCode;
        }
        if (address.countryName && address.countryName.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.countryName.uk_UA;
        }
        if (address.region && address.region.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.region.uk_UA;
        }
        if (address.locality && address.locality.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.locality.uk_UA;
        }
        if (address.streetAddress && address.streetAddress.uk_UA != "") {
            if (res != "") {
                res += ", ";
            }
            res += address.streetAddress.uk_UA;
        }
        if (address.addressID && address.addressID.id != "" && address.addressID.name) {
            res += " (" + address.addressID.id + " - " + address.addressID.name.uk_UA + ")";
        }
    }

    return res;
}

function LocationFromater(location) {
    var res = "";
    if (location) {
        if (location.latitude && location.latitude != "") {
            res += "Широта: " + location.latitude;
        }
        if (location.longitude && location.longitude != "") {
            res += " Довгота: " + location.longitude;
        }
        if (location.elevation && location.elevation != "") {
            res += " Висота: " + location.elevation;
        }
    }

    return res;
}

function SchedulePeriodFormater(props) {
    if (props.data && props.data.length > 0) {
        return (
            <div>
                {Object.keys(props.data).map((index) => {
                    return (
                        <div>
                            <div>
                                {props.data[index].startDate && props.data[index].endDate
                                    ? DateFormater(props.data[index].startDate) + " - " + DateFormater(props.data[index].endDate)
                                    : ""}
                            </div>
                            {props.data[index].weekdays ? (
                                <div>
                                    {Object.keys(props.data[index].weekdays).map((i) => {
                                        return (
                                            <div>
                                                {props.data[index].weekdays[i].startTime +
                                                    " - " +
                                                    props.data[index].weekdays[i].endTime +
                                                    " (" +
                                                    props.data[index].weekdays[i].weekday.uk_UA +
                                                    ")"}
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                ""
                            )}
                        </div>
                    );
                })}
            </div>
        );
    } else {
        return "";
    }
}

function IntendedUseFromater(props) {
    if (props.data != undefined && props.data != null) {
        return (
            <div>
                {Object.keys(props.data).map((index) => {
                    return <div style={{ paddingBottom: "1em" }}>{intendedUseList[props.data[index]].uk_UA}</div>;
                })}
            </div>
        );
    } else {
        return "";
    }
}

const DateFormater = (date) => {
    var res = "";
    if (date) {
        var start = new Date(date);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return res;
};

const parseISO8601Duration = (iso8601Duration) => {
    var res = "";
    var iso8601DurationRegex = /P([\d]+)?(Y)?([\d]+)?(M)?([\d]+)?(D)?/;
    var matches = iso8601Duration.match(iso8601DurationRegex);

    console.log(matches);

    if (matches != null) {
        for (var i in matches) {
            var v = matches[i];
            var vv = matches[i - 1];
            if (i != 0 && i <= 6 && v != undefined) {
                if (v == "Y") {
                    if (vv == 1) {
                        res += " рік ";
                    } else if (vv <= 4) {
                        res += " роки ";
                    } else {
                        res += " років ";
                    }
                } else if (v == "M") {
                    if (vv == 1) {
                        res += " місяць ";
                    } else if (vv <= 4) {
                        res += " місяці ";
                    } else {
                        res += " місяців ";
                    }
                } else if (v == "D") {
                    if (vv == 1) {
                        res += " день ";
                    } else if (vv <= 4) {
                        res += " дня ";
                    } else {
                        res += " днів ";
                    }
                } else {
                    res += v;
                }
            }
        }
    }

    return res;
};

export default function ViewOne(props) {
    const classes = useStyles();
    const [data, setData] = React.useState(props.initialData || {});
    const [datachange, setDataChange] = React.useState(0);
    const [loaded, setLoaded] = React.useState(props.initialData ? 1 : 0);
    const [userdata, setUserData] = React.useState({});
    const [userdataloaded, setUserDataLoaded] = React.useState(true);

    const [tab1value, setTab1Value] = React.useState(0);
    const [tab1page, setTab1Page] = React.useState("objects");

    const handleChangeTab = (event, newValue) => {
        setTab1Value(newValue);
    };

    React.useEffect(() => {
        if (data.cancellations && data.cancellations.length) {
            setTab1Page("cancel");
        }
    }, [data]);

    const handleChangeStatus = (statusStr) => {
        var method = "PATCH";
        var url = "/api/cdb3/registerasset/" + props.id + "/statuschange";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify({
                status: statusStr,
            }),
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + props.config.PROUSERTOCKEN,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function(res) {
                        if (res.errors != null) {
                            console.log(res.error);
                        } else {
                            alert("Статус обʼєкта МП успішно змінено");
                            window.location.reload();
                            //props.DoUpdate();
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

    /*React.useEffect(() => {
        if (Object.keys(userdata).length != 0 && props.config.PROUSERROLE == "org") {
            fetch("/api/cdb3/registerobject/" + props.id + "/descript", {
                method: "GET",
                //body: JSON.stringify(a),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + props.config.PROUSERTOCKEN,
                },
                credentials: "same-origin",
            }).then(
                function (response) {
                    if (response.status === 200) {
                        response.json().then(function (res) {
                            if (res.errors != null) {
                                console.log(res.errors);
                            } else {
                                console.log(res.data);
                                setData(res.data);
                                setLoaded(1);
                            }
                        });
                    } else {
                        alert("ERROR: " + response.status + " - " + response.statusText);
                    }
                },
                function (error) {
                    alert(error.message);
                }
            );
        } else {
            console.log("USERDATA is EMPTY");
        }
    }, [userdata]);*/

    React.useEffect(() => {
        fetch("/api/cdb3/registerasset/one/" + props.id, {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                //Authorization: "Bearer " + props.app.state.userdata.token,
            },
            credentials: "same-origin",
        }).then(
            function(response) {
                if (response.status === 200) {
                    response.json().then(function(res) {
                        setData(res.data);
                        setLoaded(1);
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function(error) {
                alert(error.message);
            }
        );
        if (props.config.PROUSERROLE == "org") {
            setUserDataLoaded(false);
            fetch("/api/cdb3/registerasset/" + props.id + "/private", {
                method: "GET",
                //body: JSON.stringify(a),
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
                                setUserData({});
                            } else {
                                console.log("ORG USER DATA IS:");
                                console.log(res.data);
                                setUserData(res.data);
                            }
                            setUserDataLoaded(true);
                        });
                    } else {
                        alert("ERROR: " + response.status + " - " + response.statusText);
                    }
                },
                function(error) {
                    alert(error.message);
                }
            );
        }
    }, [datachange]);

    const DoUpdate = () => {
        setDataChange(datachange + 1);
    };

    function handleEdit(e) {
        e.preventDefault();
        props.setDataForEdit(userdata);
        props.setPage("assetform");
    }

    function handleCopy(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/registerasset/drafts";

        fetch(url, {
            method: method,
            body: JSON.stringify(userdata),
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
                        } else {
                            console.log(res);
                            alert("Чернетку успішно збережено");
                            props.setPage("drafts");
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
    }

    return (
        <Container component="main" maxWidth="xl">
            <CssBaseline />
            {loaded == 0 ? (
                <CircularProgress color="inherit" size={20} />
            ) : (
                <Grid container direction="row" style={{ paddingTop: "2em" }}>
                    <Grid item sm={9} xs={12}>
                        <Grid container direction="row">
                            <Grid item sm={8} xs={12}>
                                {
                                    <DefList
                                        data={[
                                            {
                                                name: "Найменування об'єкту",
                                                value: data.title.uk_UA,
                                                hint: "",
                                            },
                                            {
                                                name: "Опис",
                                                value: data.description ? data.description.uk_UA : "",
                                                hint: "",
                                            },
                                            {
                                                name: "Презентація об’єкта",
                                                value: data.presentationUrl ? (
                                                    <Link href={data.presentationUrl} target="_blank" rel="noopener noreferrer">
                                                        {data.presentationUrl}
                                                    </Link>
                                                ) : "",
                                                hint: "",
                                            },
                                            {
                                                name: "Англомовна презентація об'єкта",
                                                value: data.presentationUrlEN ? (
                                                    <Link href={data.presentationUrlEN} target="_blank" rel="noopener noreferrer">
                                                        {data.presentationUrlEN}
                                                    </Link>
                                                ) : "",
                                                hint: "",
                                            },
                                            {
                                                name: "Внутрішній ідентифікатор",
                                                value: data._id,
                                                hint: "",
                                            },
                                            {
                                                name: "Унікальний код об’єкту",
                                                value: data.assetId,
                                                hint: "",
                                            },
                                            {
                                                name: "Статус об’єкту в реєстрі",
                                                value: statusList[data.status] ? statusList[data.status].uk_UA : data.status,
                                                hint: "",
                                            },
                                            {
                                                name: "Ідентифікатор майданчика",
                                                value: data.owner,
                                                hint: "",
                                            },
                                            {
                                                name: "Тип власності об’єкту малої приватизації",
                                                value: data.ownershipType ? ownershipTypeList[data.ownershipType].uk_UA : "",
                                                hint: "",
                                            },
                                            {
                                                name: "Список пов'язаних процесів",
                                                value: <EntitiesFormater data={data.relatedEntities} />,
                                                hint: "",
                                            },
                                            {
                                                name: "Дата створення",
                                                value: DateFormater(data.datePublished),
                                                hint: "",
                                            },
                                            {
                                                name: "Дата останнього редагування",
                                                value: DateFormater(data.dateModified),
                                                hint: "",
                                            },
                                        ]}
                                    />
                                }
                            </Grid>
                            <Grid item sm={3} xs={12}>
                                {/*<div className={classes.item}>
                                    <Box color="text.secondary">Первісна балансова вартість</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.initialBookValue.amount}
                                        </Box>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Залишкова балансова вартість</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.residualBookValue.amount}
                                        </Box>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Ринкова вартість</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.marketValue.amount}
                                        </Box>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Фактичне значення орендної ставки</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.secondListAbsoluteValue.amount}
                                        </Box>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Вартість оцінки</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.appraisalCost
                                                ? data.valuesCharacteristics.appraisalCost.amount
                                                : "0"}
                                        </Box>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Сума компенсації</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            {data.valuesCharacteristics.compensationAmount
                                                ? data.valuesCharacteristics.compensationAmount.amount
                                                : "0"}
                                        </Box>
                                    </div>
                                </div>*/}
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid item sm={3} xs={12}>
                        {userdataloaded ? (
                            Object.keys(userdata).length != 0 ? (
                                <div>
                                    {props.config.PROUSERROLE == "org" && data.status == "pending" ? (
                                        <Btn
                                            variant="outlined"
                                            color="primary"
                                            fullWidth
                                            className={classes.btn}
                                            onClick={() => {
                                                props.setObjectId(props.id);
                                                props.setObjectId2(data.assetId);
                                                props.setPage("announcementform");
                                            }}
                                        >
                                            Створити Інформаційне Повідомлення
                                        </Btn>
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" && data.status == "pending" ? (
                                        <Btn
                                            variant="outlined"
                                            color="primary"
                                            fullWidth
                                            className={classes.btn}
                                            onClick={() => {
                                                props.setObjectId(props.id);
                                                props.setObjectId2(data.assetId);
                                                props.setPage("redemptionform");
                                            }}
                                        >
                                            Створити пріоритетний викуп
                                        </Btn>
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" && data.status == "pending" ? (
                                        <Btn
                                            variant="outlined"
                                            color="primary"
                                            fullWidth
                                            className={classes.btn}
                                            onClick={() => {
                                                props.setObjectId(props.id);
                                                props.setObjectId2(data.assetId);
                                                props.setPage("improvementsform");
                                            }}
                                        >
                                            Інформаційне повідомлення приватизації об'єкта оренди з невід'ємними поліпшеннями
                                        </Btn>
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" && data.status == "pending" ? (
                                        <Btn
                                            variant="outlined"
                                            color="primary"
                                            fullWidth
                                            className={classes.btn}
                                            onClick={() => {
                                                props.setObjectId(props.id);
                                                props.setObjectId2(data.assetId);
                                                props.setPage("compensationform");
                                            }}
                                        >
                                            Створити інформаційне повідомлення з умовами щодо компенсації орендарю невід'ємних поліпшень
                                        </Btn>
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" && data.status == "pending" ? (
                                        <CancellationForm
                                            btnName="Виключити об’єкт з переліку"
                                            data={data}
                                            setOpenLoader={props.setOpenLoader}
                                            id={props.id}
                                            DoUpdate={DoUpdate}
                                            config={props.config}
                                            userdata={userdata}
                                        />
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" && data.status == "deleted" ? (
                                        <CancellationFormPost
                                            btnName="Завантажити/змінити цифровий підпис"
                                            data={data}
                                            setOpenLoader={props.setOpenLoader}
                                            id={props.id}
                                            DoUpdate={DoUpdate}
                                            config={props.config}
                                            userdata={userdata}
                                            etype="RAS"
                                        />
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" && data.status == "pending" ? (
                                        <BtnWithDialog
                                            handleConfirm={handleChangeStatus.bind(this, "archive")}
                                            dialogtitle="Архівувати об’єкт з переліку"
                                            btntitle="Архівувати об’єкт з переліку"
                                            variant="outlined"
                                            color="secondary"
                                            fullWidth={true}
                                        />
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" &&
                                        (data.status == "pending" || data.status == "active_rectification") ? (
                                        <Btn variant="outlined" color="primary" fullWidth className={classes.btn} onClick={handleEdit}>
                                            Редагувати обʼєкт
                                        </Btn>
                                    ) : (
                                        ""
                                    )}
                                    <Btn variant="outlined" color="default" fullWidth className={classes.btn} onClick={handleCopy}>
                                        Копіювати обʼєкт
                                    </Btn>
                                </div>
                            ) : (
                                <div>
                                    {/*props.config.PROUSERROLE == "memb" ||
                                    (props.config.PROUSERROLE == "org" && props.config.PROUSERREGISTERPERMISIONS.isRequestor) ? (
                                        <Btn
                                            variant="outlined"
                                            color="primary"
                                            fullWidth
                                            className={classes.btn}
                                            onClick={() => {
                                                props.setObjectId(props.id);
                                                props.setPage("leaserequestform");
                                            }}
                                        >
                                            Додати заявку
                                        </Btn>
                                    ) : (
                                        ""
                                    )*/}
                                </div>
                            )
                        ) : (
                            <CircularProgress color="inherit" size={20} />
                        )}
                    </Grid>
                    <Grid item xs={12}>
                        <div style={{ padding: "2em 0" }}>
                            <Tabs
                                value={tab1value}
                                onChange={handleChangeTab}
                                indicatorColor="primary"
                                textColor="primary"
                                scrollButtons="auto"
                                variant="scrollable"
                            //centered
                            >
                                {data.cancellations && data.cancellations.length > 0 ? (
                                    <Tab
                                        label="Рішення про скасування"
                                        onClick={() => {
                                            setTab1Page("cancel");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                                <Tab
                                    label="Обʼєкти"
                                    onClick={() => {
                                        setTab1Page("objects");
                                    }}
                                />
                                {data.documents && data.documents.length > 0 ? (
                                    <Tab
                                        label="Документи"
                                        onClick={() => {
                                            setTab1Page("documents");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                                <Tab
                                    label="Балансоутримувач"
                                    onClick={() => {
                                        setTab1Page("assetHolder");
                                    }}
                                />
                                <Tab
                                    label="Розпорядник"
                                    onClick={() => {
                                        setTab1Page("assetCustodian");
                                    }}
                                />
                                <Tab
                                    label="Рішення"
                                    onClick={() => {
                                        setTab1Page("decisions");
                                    }}
                                />
                            </Tabs>
                            <div>
                                {(tab1page == "objects" && <InfoItems data={data.assetItems} />) ||
                                    (tab1page == "rules" && (
                                        <div>
                                            <DefList
                                                data={[
                                                    {
                                                        name: "Строк оренди",
                                                        value: data.leaseRules.leaseDuration
                                                            ? parseISO8601Duration(data.leaseRules.leaseDuration)
                                                            : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Графік по годинам",
                                                        value:
                                                            data.leaseRules.schedule && data.leaseRules.schedule.hoursBy
                                                                ? data.leaseRules.schedule.hoursBy.value +
                                                                " годин " +
                                                                hoursByList[data.leaseRules.schedule.hoursBy.by]
                                                                : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Графік по дням",
                                                        value:
                                                            data.leaseRules.schedule && data.leaseRules.schedule.daysBy
                                                                ? data.leaseRules.schedule.daysBy.value +
                                                                " днів " +
                                                                daysByList[data.leaseRules.schedule.daysBy.by]
                                                                : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Період дії графіку",
                                                        value:
                                                            data.leaseRules.schedule && data.leaseRules.schedule.period ? (
                                                                <SchedulePeriodFormater data={data.leaseRules.schedule.period} />
                                                            ) : (
                                                                ""
                                                            ),
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Інший графік використання",
                                                        value: data.leaseRules.schedule ? data.leaseRules.schedule.other : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Спосіб обмеження цільового призначення об'єкта",
                                                        value: leaseRestrictionsList[data.leaseRules.intendedUseRestrictionMethod].uk_UA,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Цільове призначення об'єкта",
                                                        value: <IntendedUseFromater data={data.leaseRules.intendedUse} />,
                                                        value: () => {
                                                            var res = "";
                                                            Object.keys(data.leaseRules.intendedUse).map((index) => {
                                                                res += data.leaseRules.intendedUse[index] + "\n";
                                                            });
                                                            return res;
                                                        },
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Опис обмеженнь цільового призначення об'єкта (за наявності)",
                                                        value: data.leaseRules.intendedUseRestrictionDescription,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Додаткові умови оренди майна",
                                                        value: data.leaseRules.additionalLeaseConditions,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Можливість суборенди",
                                                        value: data.leaseRules.subleaseAllowed ? "Так" : "Ні",
                                                        hint: "",
                                                    },
                                                ]}
                                            />
                                        </div>
                                    )) ||
                                    (tab1page == "statuses" && (
                                        <div>
                                            <DefList
                                                data={[
                                                    {
                                                        name: "Тип переліку, до якого віднесено об'єкт",
                                                        value: listTypeList[data.statusesDecisions.listType]
                                                            ? listTypeList[data.statusesDecisions.listType].uk_UA
                                                            : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Статус об'єкту в переліку",
                                                        value: statusInListList[data.statusesDecisions.statusInList]
                                                            ? statusInListList[data.statusesDecisions.statusInList].uk_UA
                                                            : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Стан пам'ятки культурної спадщини",
                                                        value: data.statusesDecisions.culturalHeritageCondition,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Стан державної реєстрації об'єкту",
                                                        value: registrationStateList[data.statusesDecisions.registrationState]
                                                            ? registrationStateList[data.statusesDecisions.registrationState].uk_UA
                                                            : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Реквізити державної реєстрації об'єкту",
                                                        value: data.statusesDecisions.registrationRequisites,
                                                        hint: "",
                                                    },
                                                ]}
                                            />
                                        </div>
                                    )) ||
                                    (tab1page == "decisions" && (
                                        <div>
                                            {Object.keys(data.decisions).map((index) => {
                                                return (
                                                    <DefList
                                                        data={[
                                                            {
                                                                name: "Найменування рішення",
                                                                value: data.decisions[index].decisionTitle,
                                                                hint: "",
                                                            },
                                                            {
                                                                name: "Номер рішення",
                                                                value: data.decisions[index].decisionTitle,
                                                                hint: "",
                                                            },
                                                            {
                                                                name: "Дата рішення",
                                                                value: DateFormater(data.decisions[index].decisionDate),
                                                                hint: "",
                                                            },
                                                            {
                                                                name: "Тип рішення",
                                                                value: "майно",
                                                                hint: "",
                                                            },
                                                        ]}
                                                    />
                                                );
                                            })}
                                        </div>
                                    )) ||
                                    (tab1page == "contracts" && <ContractsView config={props.config} data={data} />) ||
                                    (tab1page == "documents" && (
                                        <div>
                                            <ViewDocs config={props.config} typeList={docTypeList} documents={data.documents} />
                                            <InfoDocsHistory
                                                token=""
                                                typeList={docTypeList}
                                                setOpenLoader={props.setOpenLoader}
                                                url={"/api/cdb3/registerasset/" + props.id + "/documents/history"}
                                            />
                                        </div>
                                    )) ||
                                    (tab1page == "assetHolder" && <RegisterOrg data={data.assetHolder} />) ||
                                    (tab1page == "assetCustodian" && <RegisterOrg data={data.assetCustodian} />) ||
                                    (tab1page == "governer" && <RegisterOrg data={data.relatedOrganizations.governer} />) ||
                                    (tab1page == "cancel" && <InfoCancel config={props.config} data={data} />) ||
                                    (tab1page == "currentTenant" && <RegisterOrg data={data.relatedOrganizations.currentTenant} />)}
                            </div>
                        </div>
                    </Grid>
                </Grid>
            )}
            {
                // <MyDrawer content={<Actions />} />
            }
        </Container>
    );
}
