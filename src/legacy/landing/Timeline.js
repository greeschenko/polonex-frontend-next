import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Timeline from "@material-ui/lab/Timeline";
import TimelineItem from "@material-ui/lab/TimelineItem";
import TimelineSeparator from "@material-ui/lab/TimelineSeparator";
import TimelineConnector from "@material-ui/lab/TimelineConnector";
import TimelineContent from "@material-ui/lab/TimelineContent";
import TimelineOppositeContent from "@material-ui/lab/TimelineOppositeContent";
import TimelineDot from "@material-ui/lab/TimelineDot";
import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";

import DesktopMacIcon from "@material-ui/icons/DesktopMac";
import ArrowDownwardIcon from "@material-ui/icons/ArrowDownward";
import DescriptionIcon from "@material-ui/icons/Description";

const useStyles = makeStyles((theme) => ({
    root: {
        marginBottom: "4em",
    },
    paper: {
        padding: "6px 16px",
    },
    secondaryTail: {
        backgroundColor: theme.palette.secondary.main,
    },
    primaryTail: {
        backgroundColor: theme.palette.primary.main,
    },
    title: {
        color: "#005e96",
        //fontWeight: "100",
        textShadow: "1px 1px 1px #ffffff85",
    },
    content: {
        color: "#005e96",
        //fontWeight: "100",
        textShadow: "1px 1px 1px #ffffff85",
    },
}));

export default function CustomizedTimeline() {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <Typography
                variant="h5"
                style={{
                    textAlign: "center",
                    marginBottom: "1em",
                    color: "#005e96",
                    fontWeight: "100",
                    textShadow: "1px 1px 1px #ffffff85",
                    fontSize: "3em",
                }}
            >
                Ваша перемога за 5 простих кроків
            </Typography>
            <Timeline align="alternate">
                <TimelineItem>
                    <TimelineOppositeContent>
                        <Typography variant="body2" color="textSecondary"></Typography>
                    </TimelineOppositeContent>
                    <TimelineSeparator>
                        <TimelineDot color="primary">
                            <DesktopMacIcon />
                        </TimelineDot>
                        <TimelineConnector className={classes.primaryTail} />
                    </TimelineSeparator>
                    <TimelineContent>
                        <Typography className={classes.title} variant="h6" component="h1">
                            Реєстрація користувача
                        </Typography>
                        <Typography className={classes.content}>
                            <ul>
                                <li>швидко та безкоштовно</li>
                                <li>укладається договір оферти між майданчиком та учасником</li>
                                <li>
                                    створюється електронний кабінет учасника шляхом заповнення електронної форми і підтвердження електронної
                                    адреси
                                </li>
                            </ul>
                        </Typography>
                    </TimelineContent>
                </TimelineItem>
                <TimelineItem>
                    <TimelineOppositeContent>
                        <Typography variant="body2" color="textSecondary"></Typography>
                    </TimelineOppositeContent>
                    <TimelineSeparator>
                        <TimelineDot color="primary">
                            <ArrowDownwardIcon />
                        </TimelineDot>
                        <TimelineConnector className={classes.primaryTail} />
                    </TimelineSeparator>
                    <TimelineContent>
                        <Typography className={classes.title} variant="h6" component="h1">
                            Подання заяви
                        </Typography>
                        <Typography className={classes.content}>
                            <ul>
                                <li>вибір лотів за критеріями учасників (зручні фільтри)</li>
                                <li>
                                    єдиний інтерфейс для активних учасників (можливість подавати заяви і приймати участь одночасно у великій
                                    кількості аукціонів)
                                </li>
                                <li>
                                    для участі необхідно сплатити на майданчик суми гарантійних і реєстраційних внесків, які блокуються з
                                    поданням заяви
                                </li>
                            </ul>
                            <ul>
                                <li>
                                    швидке подання заяви на участь (електронна форма з ціновою пропозицією) через особистий кабінет учасника
                                    та додавання документів
                                </li>
                                <li>Ð¼ожливість редагування та відкликання заяви протягом періоду подання заяв</li>
                            </ul>
                        </Typography>
                    </TimelineContent>
                </TimelineItem>
                <TimelineItem>
                    <TimelineSeparator>
                        <TimelineDot color="primary">
                            <ArrowDownwardIcon />
                        </TimelineDot>
                        <TimelineConnector className={classes.primaryTail} />
                    </TimelineSeparator>
                    <TimelineContent>
                        <Typography className={classes.title} variant="h6" component="h1">
                            Аукціон
                        </Typography>
                        <Typography className={classes.content}>
                            <ul>
                                <li>аукціон відбувається в визначену системою дату і час</li>
                                <li>учасник отримує унікальне посилання на участь в аукціоні</li>
                                <li>
                                    класичний 3-х раундовий англійський аукціон на підвищення ціни – в кожному раунді учасник має три
                                    хвилини на власний хід
                                </li>
                                <li>до завершення аукціону доступні тільки порядкові номери учасників і їх кількість</li>
                                <li>після завершення торгів відкриваються дані учасників</li>
                            </ul>
                        </Typography>
                    </TimelineContent>
                </TimelineItem>
                <TimelineItem>
                    <TimelineSeparator>
                        <TimelineDot color="primary">
                            <ArrowDownwardIcon />
                        </TimelineDot>
                        <TimelineConnector className={classes.primaryTail} />
                    </TimelineSeparator>
                    <TimelineContent>
                        <Typography className={classes.title} variant="h6" component="h1">
                            Кваліфікація
                        </Typography>
                        <Typography className={classes.content}>
                            <ul>
                                <li>переможця визначає система за найвищою ціновою пропозицією</li>
                                <li>можливість кваліфікації навіть одного учасника</li>
                                <li>підписання протоколу КЕП</li>
                                <li>організатор публікує протокол в системі</li>
                            </ul>
                        </Typography>
                    </TimelineContent>
                </TimelineItem>
                <TimelineItem>
                    <TimelineSeparator>
                        <TimelineDot color="primary">
                            <DescriptionIcon />
                        </TimelineDot>
                    </TimelineSeparator>
                    <TimelineContent>
                        <Typography className={classes.title} variant="h6" component="h1">
                            Договір
                        </Typography>
                        <Typography className={classes.content}>
                            <ul>
                                <li>договір укладається поза межами майданчика</li>
                                <li>підписання договору КЕП</li>
                                <li>організатор публікує договір в системі і завершує продаж</li>
                                <li>з переможця утримується комісія згідно тарифів</li>
                            </ul>
                        </Typography>
                    </TimelineContent>
                </TimelineItem>
            </Timeline>
        </div>
    );
}
