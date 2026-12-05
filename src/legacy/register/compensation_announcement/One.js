import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Btn from "../../components/Btn.js";
//import MyDrawer from "../components/Drawer.js";

import CircularProgress from "@material-ui/core/CircularProgress";
import DefList from "../../components/DefList.js";
import Box from "@material-ui/core/Box";
import Typography from "@material-ui/core/Typography";

import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";

import RegisterOrg from "../RegisterOrg.js";

import ViewDocs from "../../auction/ViewDocs.js";

import RegisterObjectOneJpcProps from "../RegisterObjectOneJpcProps.js";
import RegisterObjectOneReProps from "../RegisterObjectOneReProps.js";
import RegisterObjectOneVehicleProps from "../RegisterObjectOneVehicleProps.js";

import ContractForm from "../ContractForm.js";

import ContractsView from "../ContractsView.js";
import InfoItems from "../../components/InfoItems.js";

import NumberFormat from "react-number-format";

import InfoBanks from "../../auction/InfoBanks.js";

import Link from "@material-ui/core/Link";

import BtnWithDialog from "../../components/BtnWithDialog.js";

const currencyList = { UAH: "Грн." };

import InfoDocsHistory from "../../auction/InfoDocsHistory.js";

import { EntitiesFormater } from "../../auction/MainInfo.js";

import CancellationFormPost from "../CancellationFormPost.js";
import CancellationForm from "../announcement/CancellationForm.js";
import DocEditForm from "../announcement/DocEditForm.js";

import MuiAlert from "@material-ui/lab/Alert";

import InfoCancel from "../largePrivatization/asset/InfoCancel.js";

const durationUnitList = {
    b_day: "робочих днів",
    c_day: "календарних днів",
    hour: "годин",
    minute: "хвилин",
    second: "секунд",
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

const statusList = {
    pending: {
        uk_UA: "Інформаційне Повідомлення опубліковано",
        en_US: "Announcement published",
    },
    active_auction: {
        uk_UA: "Аукціон опубліковано",
        en_US: "Auction",
    },
    active_contracting: {
        uk_UA: "Виконання умов приватизації",
        en_US: "Auction finished. Fulfillment of privatization",
    },
    sold: {
        uk_UA: "Об'єкт продано",
        en_US: "Asset sold",
    },
    dissolved: {
        uk_UA: "Об’єкт не продано",
        en_US: "Asset is not sold",
    },
    deleted: {
        uk_UA: "Інформаційне Повідомлення розформовано",
        en_US: "Announcement deleted",
    },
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

const DatePeriodFormater = (period) => {
    var res = "";
    if (period) {
        if (period.startDate && period.startDate != "") {
            var start = new Date(period.startDate);
            res += "з " + start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
        }
        if (period.endDate && period.endDate != "") {
            var stop = new Date(period.endDate);
            res += " по " + stop.toLocaleDateString("uk-UA") + " " + stop.toLocaleTimeString("uk-UA");
        }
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
    const [tab1page, setTab1Page] = React.useState("specs");

    const handleChangeTab = (event, newValue) => {
        setTab1Value(newValue);
    };

    React.useEffect(() => {
        if (data && data.cancellations && data.cancellations.length) {
            setTab1Page("cancel");
        }
    }, [data]);

    const handleChangeStatus = (statusStr) => {
        var method = "PATCH";
        var url = "/api/cdb3/jobber/compensation_announcements/" + props.id + "/statuschange";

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
                            alert("Статус інформаційного повідомлення успішно змінено");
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
                                if (res.data) {
                                    setData(res.data);
                                    setLoaded(1);
                                }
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
        fetch("/api/cdb3/jobber/compensation_announcements/one/" + props.id, {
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
                        if (res.data) {
                            setData(res.data);
                            setLoaded(1);
                        }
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
            fetch("/api/cdb3/jobber/compensation_announcements/one/" + props.id + "/private", {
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

    const hasClarifications = () => {
        if (data.documents == undefined || data.dateModified == undefined) {
            return false;
        }
        return data.documents.some(
            (d) =>
                d.documentType == "clarifications" &&
                data.dateModified.substring(0, 18) <= d.dateModified.substring(0, 18)
        );
    };

    function handleEdit(e) {
        e.preventDefault();
        props.setDataForEdit(userdata);
        props.setPage("compensationform");
    }

    function handleCopy(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/jobber/compensation_announcements/drafts";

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

    const docTypeList = {
        notice: {
            uk_UA: "Інформаційне повідомлення",
            en_US: "Auction notice",
        },
        evaluationCriteria: {
            uk_UA: "Рішення про затвердження умов продажу",
            en_US: "Evaluation criteria",
        },
        contractProforma: {
            uk_UA: "Проєкт договору",
            en_US: "Contract proforma",
        },
        clarifications: {
            uk_UA: "Рішення про виправлення технічних помилок",
            en_US: "Decision on correction of technical errors",
        },
        constructionExpertise: {
            uk_UA: "Висновок будівельної експертизи",
            en_US: "Construction expertise conclusion",
        },
        redemptionPreContract: {
            uk_UA: "Попередній договір",
            en_US: "Preliminary contract",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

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
                                                name: "Внутрішній ідентифікатор",
                                                value: data._id,
                                                hint: "",
                                            },
                                            {
                                                name: "Назва",
                                                value: data.title ? data.title.uk_UA : "",
                                                hint: "",
                                            },
                                            {
                                                name: "Опис",
                                                value: data.description ? data.description.uk_UA : "",
                                                hint: "",
                                            },
                                            {
                                                name: "Ідентифікатор",
                                                value: data.objectId,
                                                hint: "",
                                            },
                                            {
                                                name: "pipelineMethod",
                                                value: data.pipelineMethod,
                                                hint: "",
                                            },
                                            {
                                                name: "Статус об’єкту в реєстрі",
                                                value: statusList[data.status] ? statusList[data.status].uk_UA : "",
                                                hint: "",
                                            },
                                            {
                                                name: "Список пов'язаних сутностей",
                                                value: <EntitiesFormater data={data.relatedEntities} />,
                                                hint: "",
                                            },
                                            {
                                                name: "Список створених сутностей",
                                                value: <EntitiesFormater data={data.producedEntities} />,
                                                hint: "",
                                            },
                                            {
                                                name: "Ідентифікатор майданчика",
                                                value: data.owner,
                                                hint: "",
                                            },
                                            {
                                                name: "Перелік та реквізити авторизованих електронних майданчиків",
                                                value: data.platformLegalDetails,
                                                hint: "",
                                            },
                                            {
                                                name: "Порядок ознайомлення з майном, час і місце проведення огляду об’єкта",
                                                value: data.initialProps.accessDetails.uk_UA,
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
                                                name: "Дата створення",
                                                value: DateFormater(data.datePublished),
                                                hint: "",
                                            },
                                            {
                                                name: "Дата останнього редагування",
                                                value: DateFormater(data.dateModified),
                                                hint: "",
                                            },
                                            {
                                                name: "Період редагування лота",
                                                value:
                                                    data.periods && data.periods.rectificationPeriod
                                                        ? DatePeriodFormater(data.periods.rectificationPeriod)
                                                        : "",
                                                hint: "",
                                            },
                                            {
                                                name: "Наявність умов продажу",
                                                value:
                                                    data.saleCondition != undefined
                                                        ? { yes: "Так", no: "Ні", notSpecified: "Невідомо" }[data.saleCondition]
                                                        : "",
                                                hint: "",
                                            },
                                            {
                                                name: "На фінальну суму нараховується ПДВ",
                                                value:
                                                    data.initialProps.valueAddedTaxCharged != undefined
                                                        ? data.initialProps.valueAddedTaxCharged === true
                                                            ? "Так"
                                                            : "Ні"
                                                        : "",
                                                hint: "",
                                            },
                                        ]}
                                    />
                                }
                            </Grid>
                            <Grid item sm={3} xs={12}>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Стартова ціна</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            <NumberFormat
                                                value={data.initialProps.value.amount}
                                                displayType={"text"}
                                                thousandSeparator={" "}
                                            //prefix={"$"}
                                            />
                                        </Box>
                                        <div>
                                            {currencyList[data.initialProps.value.currency]}{" "}
                                            {data.initialProps.value.valueAddedTaxIncluded ? "(з ПДВ)" : "(без ПДВ)"}
                                        </div>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Гарантійний внесок</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            <NumberFormat
                                                value={data.initialProps.guarantee.amount}
                                                displayType={"text"}
                                                thousandSeparator={" "}
                                            //prefix={"$"}
                                            />
                                        </Box>
                                        <div>{currencyList[data.initialProps.guarantee.currency]} </div>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Реєстраційний внесок</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            <NumberFormat
                                                value={data.initialProps.registrationFee.amount}
                                                displayType={"text"}
                                                thousandSeparator={" "}
                                            //prefix={"$"}
                                            />
                                        </Box>
                                        <div>{currencyList[data.initialProps.registrationFee.currency]} </div>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Розмір кроку аукціону</Box>
                                    <div className={classes.price_wrap}>
                                        <Box color="primary.main" className={classes.price_primary}>
                                            <NumberFormat
                                                value={data.initialProps.minimalStep.amount}
                                                displayType={"text"}
                                                thousandSeparator={" "}
                                            //prefix={"$"}
                                            />
                                        </Box>
                                        <div>{currencyList[data.initialProps.minimalStep.currency]} </div>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Мінімальна кількість заяв</Box>
                                    <div className={classes.price_wrap}>
                                        <div className={classes.price_primary}>
                                            {/*props.data.tenderPeriod.startDate > ctrltime
                                    ? props.data.dutchStep.dutchStepQuantity - 1
                                    : props.data.dutchStep.dutchStepQuantity*/}
                                            {data.initialProps.minNumberOfQualifiedBids}
                                        </div>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Кількість кроків</Box>
                                    <div className={classes.price_wrap}>
                                        <div className={classes.price_primary}>
                                            {/*props.data.tenderPeriod.startDate > ctrltime
                                    ? props.data.dutchStep.dutchStepQuantity - 1
                                    : props.data.dutchStep.dutchStepQuantity*/}
                                            {data?.initialProps?.dutchStep?.dutchStepQuantity}
                                        </div>
                                    </div>
                                </div>

                                <div className={classes.item}>
                                    <Box color="text.secondary">Кількість кроків 5-го аукціону</Box>
                                    <div className={classes.price_wrap}>
                                        <div className={classes.price_primary}>
                                            {data?.extraSpecs?.[4]?.dutchStep?.dutchStepQuantity ??
                                                data?.initialProps?.dutchStep?.dutchStepQuantity}
                                        </div>
                                    </div>
                                </div>
                                <div className={classes.item}>
                                    <Box color="text.secondary">Кількість кроків 6-го аукціону</Box>
                                    <div className={classes.price_wrap}>
                                        <div className={classes.price_primary}>
                                            {data?.extraSpecs?.[5]?.dutchStep?.dutchStepQuantity ??
                                                data?.initialProps?.dutchStep?.dutchStepQuantity}
                                        </div>
                                    </div>
                                </div>
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid item sm={3} xs={12}>
                        {userdataloaded ? (
                            Object.keys(userdata).length != 0 ? (
                                <div>
                                    {props.config.PROUSERROLE == "org" && data.status == "pending" ? (
                                        <CancellationForm
                                            btnName="Виключити ІП з переліку"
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
                                            etype="JAS"
                                        />
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" && data.status == "pending" ? (
                                        <div>
                                            <DocEditForm
                                                setOpenLoader={props.setOpenLoader}
                                                id={props.id}
                                                DoUpdate={DoUpdate}
                                                config={props.config}
                                                userdata={userdata}
                                                documentOf="compensation_announcement"
                                                url={"/api/cdb3/jobber/compensation_announcements/" + props.id + "/documents"}
                                            />
                                            {hasClarifications() ? (
                                                <Btn variant="outlined" color="primary" fullWidth className={classes.btn} onClick={handleEdit}>
                                                    Редагувати ІП
                                                </Btn>
                                            ) : (
                                                <MuiAlert severity="info" elevation={0} variant="outlined">
                                                    Увага! Для редагування ІП необхідно попередньо завантажити документ з типом "Рішення про виправлення технічних помилок".
                                                </MuiAlert>
                                            )}
                                        </div>
                                    ) : (
                                        ""
                                    )}
                                    {/*<Btn variant="outlined" color="default" fullWidth className={classes.btn} onClick={handleCopy}>
                                        Копіювати ІП
                                    </Btn>*/}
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
                                    label="Уточнення"
                                    onClick={() => {
                                        setTab1Page("specs");
                                    }}
                                />
                                {data.periods && data.periods.length > 0 ? (
                                    <Tab
                                        label="Періоди"
                                        onClick={() => {
                                            setTab1Page("periods");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                                {data.initialProps.bankAccounts && data.initialProps.bankAccounts.length > 0 ? (
                                    <Tab
                                        label="Рахунки"
                                        onClick={() => {
                                            setTab1Page("bankAccounts");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                                <Tab
                                    label="Рішення"
                                    onClick={() => {
                                        setTab1Page("decisions");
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
                            </Tabs>
                            <div>
                                {(tab1page == "periods" && (
                                    <div>
                                        <DefList
                                            data={[
                                                {
                                                    name: "Період редагування лота",
                                                    value:
                                                        data.periods && data.periods.rectificationPeriod
                                                            ? DateFormater(data.periods.rectificationPeriod)
                                                            : "",
                                                    hint: "",
                                                },
                                            ]}
                                        />
                                    </div>
                                )) ||
                                    (tab1page == "specs" && (
                                        <div>
                                            {data.extraSpecs &&
                                            Object.keys(data.extraSpecs).map((index) => {
                                                return (
                                                    data.extraSpecs[index] &&
                                                    data.extraSpecs[index].periods && (
                                                    <div>
                                                        {Object.keys(data.extraSpecs[index].periods).map((j) => {
                                                            return (
                                                                <div key={j}>
                                                                    <DefList
                                                                        data={[
                                                                            /*{
                                                                                name: "Найменування",
                                                                                value: data.extraSpecs[index].periods[j].periodName,
                                                                                hint: "",
                                                                            },*/
                                                                            {
                                                                                name: "Дата та час початку аукціону",
                                                                                value: DateFormater(
                                                                                    data.extraSpecs[index].periods[j].startDate
                                                                                ),
                                                                                hint: "",
                                                                            },
                                                                            {
                                                                                name: "Дата та час завершення",
                                                                                value: DateFormater(
                                                                                    data.extraSpecs[index].periods[j].endDate
                                                                                ),
                                                                                hint: "",
                                                                            },
                                                                            {
                                                                                name: "Тривалість періоду прийому пропозицій для " + (Number(index) + 1) + "-го аукціону",
                                                                                value: () => {
                                                                                    let r = "";
                                                                                    if (
                                                                                        data.extraSpecs[index].periods[j] &&
                                                                                        data.extraSpecs[index].periods[j].duration !=
                                                                                            undefined
                                                                                    ) {
                                                                                        Object.keys(
                                                                                            data.extraSpecs[index].periods[j].duration
                                                                                        ).map((m) => {
                                                                                            const d =
                                                                                                data.extraSpecs[index].periods[j].duration[m];
                                                                                            if (d && d.quantity != undefined) {
                                                                                                r +=
                                                                                                    d.quantity +
                                                                                                    " " +
                                                                                                    (durationUnitList[d.unit] || d.unit) +
                                                                                                    "\r\n";
                                                                                            }
                                                                                        });
                                                                                    }
                                                                                    return r;
                                                                                },
                                                                                hint: "",
                                                                            },
                                                                        ]}
                                                                    />
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                    )
                                                );
                                            })}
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
                                                                value: data.decisions[index].decisionNumber,
                                                                hint: "",
                                                            },
                                                            {
                                                                name: "Дата рішення",
                                                                value: DateFormater(data.decisions[index].decisionDate),
                                                                hint: "",
                                                            },
                                                            {
                                                                name: "Тип рішення",
                                                                value: "Інформаційне повідомлення з умовами щодо компенсації орендарю невід'ємних поліпшень",
                                                                hint: "",
                                                            },
                                                        ]}
                                                    />
                                                );
                                            })}
                                        </div>
                                    )) ||
                                    (tab1page == "bankAccounts" && <InfoBanks config={props.config} data={data} />) ||
                                    (tab1page == "contracts" && <ContractsView config={props.config} data={data} />) ||
                                    (tab1page == "documents" && (
                                        <div>
                                            <ViewDocs typeList={docTypeList} config={props.config} documents={data.documents} />
                                            <InfoDocsHistory
                                                token=""
                                                typeList={docTypeList}
                                                setOpenLoader={props.setOpenLoader}
                                                url={"/api/cdb3/jobber/compensation_announcements/" + props.id + "/documents/history"}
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
