import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Box from "@material-ui/core/Box";
import Link from "@material-ui/core/Link";
import Grid from "@material-ui/core/Grid";
import Avatar from "@material-ui/core/Avatar";
import PersonOutlineIcon from "@material-ui/icons/PersonOutline";
import SubdirectoryArrowRightIcon from "@material-ui/icons/SubdirectoryArrowRight";
import FormAddQuestions from "./FormAddQuestions.js";
import AnswerForm from "./AnswerForm.js";

import QuestionEditForm from "./QuestionEditForm.js";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "2em 0",
    },
    listwrap: {
        padding: "2em 0",
    },
    item: {
        borderBottom: "1px solid #ccc",
    },
    item_element: {
        display: "flex",
        "& > *": {
            margin: theme.spacing(1),
        },
    },
    item_content_wrap: {
        flexGrow: 1,
    },
}));

function DateFormater(props) {
    var res = "";
    if (props.date) {
        var start = new Date(props.date);
        res += start.toLocaleDateString("uk-UA") + " " + start.toLocaleTimeString("uk-UA");
    }
    return <div>{res}</div>;
}

export default function Info(props) {
    const classes = useStyles();
    const preventDefault = (event) => event.preventDefault();
    return (
        <div className={classes.root}>
            {props.data.status == "active_tendering" || props.data.status == "active_rectification" ? (
                props.config.PROUSERROLE == "guest" ? (
                    <Box color="text.secondary">
                        Для того, щоб залишити запитання, Вам необхідно
                        <Link
                            href="#"
                            onClick={() => {
                                window.location = "/prozorrosale/user/login";
                                return false;
                            }}
                            style={{ padding: "0.5em" }}
                        >
                            {"авторизуватися"}
                        </Link>
                        чи
                        <Link
                            href="#"
                            onClick={() => {
                                window.location = "/prozorrosale/user/regselect";
                                return false;
                            }}
                            style={{ padding: "0.5em" }}
                        >
                            зареєструватися
                        </Link>
                    </Box>
                ) : props.config.PROUSERROLE == "memb" ? (
                    <FormAddQuestions setOpenLoader={props.setOpenLoader} id={props.id} DoUpdate={props.DoUpdate} config={props.config} />
                ) : (
                    <div></div>
                )
            ) : (
                <div></div>
            )}
            {props.data.questions && props.data.questions.length > 0 ? (
                <div className={classes.listwrap}>
                    {Object.keys(props.data.questions).map((index) => {
                        return (
                            <div key={index} className={classes.item}>
                                <div className={classes.item_element}>
                                    <div className={classes.item_awatar}>
                                        <Avatar>
                                            <PersonOutlineIcon />
                                        </Avatar>
                                    </div>
                                    <div className={classes.item_content_wrap}>
                                        <div className={classes.item_content_info}>
                                            <Grid container>
                                                <Grid item xs={6}>
                                                    {props.data.status != "active_tendering" &&
                                                    props.data.status != "active_rectification" &&
                                                    props.data.questions[index].author
                                                        ? props.data.questions[index].author.name.uk_UA
                                                        : "Користувач"}
                                                </Grid>
                                                <Grid
                                                    item
                                                    xs={6}
                                                    style={{
                                                        textAlign: "right",
                                                    }}
                                                >
                                                    <Box color="text.disabled">
                                                        <DateFormater date={props.data.questions[index].datePublished} />
                                                        {(props.data.status == "active_tendering" ||
                                                            props.data.status == "active_rectification") &&
                                                        (!props.data.questions[index].answer ||
                                                            props.data.questions[index].answer.uk_UA == "") &&
                                                        props.questionslist != null &&
                                                        props.questionslist.includes(props.data.questions[index].id) ? (
                                                            <QuestionEditForm
                                                                setOpenLoader={props.setOpenLoader}
                                                                id={props.id}
                                                                DoUpdate={props.DoUpdate}
                                                                config={props.config}
                                                                qid={props.data.questions[index].id}
                                                                dataforedit={props.data.questions[index]}
                                                            />
                                                        ) : (
                                                            ""
                                                        )}
                                                    </Box>
                                                </Grid>
                                            </Grid>
                                        </div>
                                        <Box color="text.secondary">
                                            <div>{props.data.questions[index].title.uk_UA}</div>
                                            <div>{props.data.questions[index].description.uk_UA}</div>
                                        </Box>
                                    </div>
                                </div>
                                {(props.data.status == "active_tendering" || props.data.status == "active_rectification") &&
                                props.userdata &&
                                Object.keys(props.userdata).length != 0 &&
                                props.config.PROUSERROLE == "org" &&
                                (!props.data.questions[index].answer || props.data.questions[index].answer.uk_UA == "") ? (
                                    <AnswerForm
                                        setOpenLoader={props.setOpenLoader}
                                        id={props.id}
                                        config={props.config}
                                        DoUpdate={props.DoUpdate}
                                        qid={props.data.questions[index].id}
                                        isUpdate={props.data.questions[index].answer && props.data.questions[index].answer.uk_UA != ""}
                                    />
                                ) : (
                                    <div></div>
                                )}
                                {props.data.questions[index].answer && props.data.questions[index].answer.uk_UA != "" ? (
                                    <div className={classes.item_element} style={{ paddingLeft: "4em" }}>
                                        <div className={classes.item_awatar}>
                                            <SubdirectoryArrowRightIcon color="secondary" />
                                        </div>
                                        <div className={classes.item_content_wrap}>
                                            <div className={classes.item_content_info}>
                                                <Grid container>
                                                    <Grid item xs={6}>
                                                        Організатор
                                                    </Grid>
                                                    <Grid
                                                        item
                                                        xs={6}
                                                        style={{
                                                            textAlign: "right",
                                                        }}
                                                    >
                                                        <Box color="text.disabled">
                                                            <DateFormater date={props.data.questions[index].dateAnswered} />
                                                        </Box>
                                                    </Grid>
                                                </Grid>
                                            </div>
                                            <Box color="text.secondary">{props.data.questions[index].answer.uk_UA}</Box>
                                        </div>
                                    </div>
                                ) : (
                                    ""
                                )}
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div>Запитань не знайдено</div>
            )}
        </div>
    );
}
