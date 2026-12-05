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

import ContractsView from "../ContractsView.js";
import InfoItems from "../../components/InfoItems.js";

import NumberFormat from "react-number-format";

import InfoBanks from "../../auction/InfoBanks.js";

import Link from "@material-ui/core/Link";

import BtnWithDialog from "../../components/BtnWithDialog.js";

import InfoDocsHistory from "../../auction/InfoDocsHistory.js";

import { EntitiesFormater } from "../../auction/MainInfo.js";

import OrderForm from "./OrderForm.js";
import CompletionForm from "./CompletionForm.js";

import CancellationForm from "./CancellationForm.js";
import UpdateForm from "./UpdateForm.js";
import ContractForm from "./ContractForm.js";

import InfoCancel from "./InfoCancel.js";

import CancellationFormPost from "../CancellationFormPost.js";

const currencyList = { UAH: "Грн." };

const durationUnitList = {
    b_day: "робочих днів",
    c_day: "календарних днів",
    hour: "годин",
    minute: "хвилин",
    second: "секунд",
};

const ContractStatusList = {
    active: {
        uk_UA: "Актуальний",
        en_US: "Actual",
    },
    cancelled: {
        uk_UA: "Архівний",
        en_US: "Archive",
    },
    pending: {
        uk_UA: "Опублікований",
        en_US: "Published",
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

const statusList = {
    pending: {
        uk_UA: "Очікує приватизації",
        en_US: "Pending privatization",
    },
    active: {
        uk_UA: "Приватизація Об’єкта завершена",
        en_US: "Privatization completed",
    },
    sold: {
        uk_UA: "Умови приватизації виконано",
        en_US: "Privatization fulfilled",
    },
    deleted: {
        uk_UA: "Продаж скасовано",
        en_US: "Privatization cancelled",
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
    const [init, setInit] = React.useState(0);

    const [tab1value, setTab1Value] = React.useState(0);
    const [tab1page, setTab1Page] = React.useState("contracts");

    React.useEffect(() => {
        if (data.cancellations && data.cancellations.length) {
            setTab1Page("cancel");
        }
    }, [data]);

    const handleChangeTab = (event, newValue) => {
        setTab1Value(newValue);
    };

    const hasOrderDocs = () => {
        if (data.order != undefined) {
            for (var ii in data.order.documents) {
                if (data.order.documents[ii].documentType == "order") {
                    return true;
                }
            }
        }
        return false;
    };

    const hasCompletionDocs = () => {
        if (data.completion != undefined) {
            for (var ii in data.completion.documents) {
                if (data.completion.documents[ii].documentType == "decontrolReason") {
                    return true;
                }
            }
        }
        return false;
    };

    const handleChangeContractStatus = (cid, statusStr) => {
        var method = "PATCH";
        var url = "/api/cdb3/registerexecution/" + props.id + "/contract/" + cid + "/statuschange";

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
            function (response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function (res) {
                        if (res.errors != undefined && res.errors != null) {
                            alert(JSON.stringify(res.errors));
                        } else {
                            alert("Статус контракту успішно змінено");
                            window.location.reload();
                            //DoUpdate();
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message); //=> String
            }
        );
    };

    const handleChangeStatus = (statusStr) => {
        var method = "PATCH";
        var url = "/api/cdb3/registerexecution/" + props.id + "/statuschange";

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
            function (response) {
                props.setOpenLoader(false);
                if (response.status === 200) {
                    response.json().then(function (res) {
                        if (res.errors != null) {
                            console.log(res.error);
                        } else {
                            alert("Статус контрактингу успішно змінено");
                            window.location.reload();
                            //DoUpdate();
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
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
        fetch("/api/cdb3/registerexecution/one/" + props.id, {
            method: "GET",
            //body: JSON.stringify(a),
            headers: {
                "Content-Type": "application/json",
                //Authorization: "Bearer " + props.app.state.userdata.token,
            },
            credentials: "same-origin",
        }).then(
            function (response) {
                if (response.status === 200) {
                    response.json().then(function (res) {
                        setData(res.data);
                        setLoaded(1);
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
                alert(error.message);
            }
        );
        if (props.config.PROUSERROLE == "org") {
            setUserDataLoaded(false);
            fetch("/api/cdb3/registerexecution/one/" + props.id + "/private", {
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
                function (error) {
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
        props.setPage("announcementform");
    }

    function handleCopy(e) {
        e.preventDefault();
        var method = "POST";
        var url = "/api/cdb3/registerexecution/drafts";

        fetch(url, {
            method: method,
            body: JSON.stringify(userdata),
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
                            console.log(res);
                            alert("Чернетку успішно збережено");
                            props.setPage("drafts");
                        }
                    });
                } else {
                    alert("ERROR: " + response.status + " - " + response.statusText);
                }
            },
            function (error) {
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
        redemptionPreContract: {
            uk_UA: "Попередній договір",
            en_US: "Preliminary contract",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const docTypeListOrder = {
        order: {
            uk_UA: "Наказ про приватизацію",
            en_US: "Privatization order",
        },
        addition: {
            uk_UA: "Додаток",
            en_US: "Addition",
        },
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    const docTypeListCompletion = {
        decontrolReason: {
            uk_UA: "Підстави для зняття з контролю",
            en_US: "Grounds for decontrol",
        },
        addition: {
            uk_UA: "Додаток",
            en_US: "Addition",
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
                                                name: "Ідентифікатор",
                                                value: data.executionId,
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
                                                name: "Ідентифікатор майданчика",
                                                value: data.owner,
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
                                                name: "Наявність умов продажу",
                                                value:
                                                    data.saleCondition != undefined
                                                        ? { yes: "Так", no: "Ні", notSpecified: "Невідомо" }[data.saleCondition]
                                                        : "",
                                                hint: "",
                                            },
                                        ]}
                                    />
                                }
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid item sm={3} xs={12}>
                        {userdataloaded ? (
                            Object.keys(userdata).length != 0 ? (
                                <div>
                                    {props.config.PROUSERROLE == "org" && (data.status == "pending" || data.status == "active") ? (
                                        <UpdateForm
                                            data={data}
                                            setOpenLoader={props.setOpenLoader}
                                            id={props.id}
                                            DoUpdate={DoUpdate}
                                            config={props.config}
                                        />
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" && data.status == "active" ? (
                                        <div>
                                            {data.contracts.length > 1 && data.contracts[data.contracts.length - 1].status == "pending" ? (
                                                <div>
                                                    <ContractForm
                                                        title="Редагувати новий договір"
                                                        setOpenLoader={props.setOpenLoader}
                                                        id={props.id}
                                                        DoUpdate={DoUpdate}
                                                        config={props.config}
                                                        data={data}
                                                        userdata={userdata}
                                                        cindex={data.contracts.length - 1}
                                                    />
                                                    <BtnWithDialog
                                                        handleConfirm={handleChangeContractStatus.bind(
                                                            this,
                                                            data.contracts[data.contracts.length - 1].id,
                                                            "active"
                                                        )}
                                                        dialogtitle="Опублікувати наказ"
                                                        btntitle="Опублікувати наказ"
                                                        variant="outlined"
                                                        color="primary"
                                                        fullWidth={true}
                                                    />
                                                </div>
                                            ) : (
                                                <ContractForm
                                                    title="Створити новий договір"
                                                    setOpenLoader={props.setOpenLoader}
                                                    id={props.id}
                                                    DoUpdate={DoUpdate}
                                                    config={props.config}
                                                    data={data}
                                                    userdata={userdata}
                                                />
                                            )}
                                        </div>
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" && data.status == "pending" ? (
                                        <div>
                                            <OrderForm
                                                data={data}
                                                setOpenLoader={props.setOpenLoader}
                                                id={props.id}
                                                DoUpdate={DoUpdate}
                                                config={props.config}
                                                userdata={userdata}
                                            />
                                            {hasOrderDocs() ? (
                                                <BtnWithDialog
                                                    handleConfirm={handleChangeStatus.bind(this, "active")}
                                                    dialogtitle="Опублікувати наказ"
                                                    btntitle="Опублікувати наказ"
                                                    variant="outlined"
                                                    color="primary"
                                                    fullWidth={true}
                                                />
                                            ) : (
                                                ""
                                            )}
                                            <CancellationForm
                                                btnName="Наказ не підписано"
                                                data={data}
                                                setOpenLoader={props.setOpenLoader}
                                                id={props.id}
                                                DoUpdate={DoUpdate}
                                                config={props.config}
                                                userdata={userdata}
                                            />
                                        </div>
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
                                            etype="RES"
                                        />
                                    ) : (
                                        ""
                                    )}
                                    {props.config.PROUSERROLE == "org" && data.status == "active" ? (
                                        <div>
                                            <CompletionForm
                                                data={data}
                                                setOpenLoader={props.setOpenLoader}
                                                id={props.id}
                                                DoUpdate={DoUpdate}
                                                config={props.config}
                                                userdata={userdata}
                                            />
                                            {hasCompletionDocs() || (data.completion != undefined && data.saleCondition == "no") ? (
                                                <BtnWithDialog
                                                    handleConfirm={handleChangeStatus.bind(this, "sold")}
                                                    dialogtitle="Умови приватизації виконано"
                                                    btntitle="Умови приватизації виконано"
                                                    variant="outlined"
                                                    color="primary"
                                                    fullWidth={true}
                                                />
                                            ) : (
                                                ""
                                            )}
                                            <CancellationForm
                                                btnName="Договір розірвано"
                                                data={data}
                                                setOpenLoader={props.setOpenLoader}
                                                id={props.id}
                                                DoUpdate={DoUpdate}
                                                config={props.config}
                                                userdata={userdata}
                                            />
                                        </div>
                                    ) : (
                                        ""
                                    )}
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
                                {data.contracts && data.contracts.length > 0 ? (
                                    <Tab
                                        label="Договори"
                                        onClick={() => {
                                            setTab1Page("contracts");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                                {data.order != undefined ? (
                                    <Tab
                                        label="Наказ"
                                        onClick={() => {
                                            setTab1Page("order");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                                {data.completion != undefined ? (
                                    <Tab
                                        label="Завершення/виконання умов"
                                        onClick={() => {
                                            setTab1Page("completion");
                                        }}
                                    />
                                ) : (
                                    ""
                                )}
                            </Tabs>
                            <div>
                                {(tab1page == "order" && (
                                    <div>
                                        <DefList
                                            data={[
                                                {
                                                    name: "Номер наказу",
                                                    value: data.order.number,
                                                    hint: "",
                                                },
                                                {
                                                    name: "Дата наказу",
                                                    value: data.order.dateSigned ? DateFormater(data.order.dateSigned) : "",
                                                    hint: "",
                                                },
                                                {
                                                    name: "Коментар",
                                                    value: data.order.comment,
                                                    hint: "",
                                                },
                                            ]}
                                        />
                                        <ViewDocs config={props.config} typeList={docTypeListOrder} documents={data.order.documents} />
                                        <InfoDocsHistory
                                            token=""
                                            typeList={docTypeListOrder}
                                            setOpenLoader={props.setOpenLoader}
                                            url={"/api/cdb3/registerexecution/" + props.id + "/order/documents/history"}
                                        />
                                    </div>
                                )) ||
                                    (tab1page == "completion" && (
                                        <div>
                                            <DefList
                                                data={[
                                                    {
                                                        name: "Номер наказу",
                                                        value: data.completion.number,
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Дата наказу",
                                                        value: data.completion.dateSigned ? DateFormater(data.completion.dateSigned) : "",
                                                        hint: "",
                                                    },
                                                    {
                                                        name: "Коментар",
                                                        value: data.completion.comment,
                                                        hint: "",
                                                    },
                                                ]}
                                            />
                                            <ViewDocs
                                                config={props.config}
                                                typeList={docTypeListCompletion}
                                                documents={data.completion.documents}
                                            />
                                            <InfoDocsHistory
                                                token=""
                                                typeList={docTypeListCompletion}
                                                setOpenLoader={props.setOpenLoader}
                                                url={"/api/cdb3/registerexecution/" + props.id + "/completion/documents/history"}
                                            />
                                        </div>
                                    )) ||
                                    (tab1page == "contracts" && (
                                        <ContractsView
                                            StatusList={ContractStatusList}
                                            config={props.config}
                                            data={data}
                                            historyurl={"/api/cdb3/registerexecution/" + props.id + "/contracts/%s/documents/history"}
                                        />
                                    )) ||
                                    (tab1page == "cancel" && <InfoCancel config={props.config} data={data} />) ||
                                    (tab1page == "documents" && (
                                        <div>
                                            <ViewDocs typeList={docTypeList} config={props.config} documents={data.documents} />
                                            <InfoDocsHistory
                                                token=""
                                                typeList={docTypeList}
                                                setOpenLoader={props.setOpenLoader}
                                                url={"/api/cdb3/registerexecution/" + props.id + "/documents/history"}
                                            />
                                        </div>
                                    ))}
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
