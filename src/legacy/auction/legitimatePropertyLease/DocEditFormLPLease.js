import React from "react";
import { withStyles } from "@material-ui/core/styles";
import produce from "immer";
import { set, has } from "lodash";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Btn from "../../components/Btn.js";
import Dialog from "@material-ui/core/Dialog";
import MuiDialogTitle from "@material-ui/core/DialogTitle";
import MuiDialogContent from "@material-ui/core/DialogContent";
import MuiDialogActions from "@material-ui/core/DialogActions";
import Slide from "@material-ui/core/Slide";
import CloseIcon from "@material-ui/icons/Close";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import Uploader from "../../components/uploader/Uploader.js";
import ItemFormDatePicker from "../form/ItemFormDatePicker.js";

const styles = (theme) => ({
    root: {
        margin: 0,
        padding: theme.spacing(2),
    },
    closeButton: {
        position: "absolute",
        right: theme.spacing(1),
        top: theme.spacing(1),
        color: theme.palette.grey[500],
    },
});

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "1em 0",
    },
    input: {
        marginBottom: "1em",
    },
}));

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

function enhancedReducer(state, updateArg) {
    // check if the type of update argument is a callback function
    if (updateArg.constructor === Function) {
        return {
            ...state,
            ...updateArg(state),
        };
    }

    // if the type of update argument is an object
    if (updateArg.constructor === Object) {
        // does the update object have _path and _value as it's keys
        // if yes then use them to update deep object values
        if (has(updateArg, "_path") && has(updateArg, "_value")) {
            const { _path, _value } = updateArg;

            return produce(state, (draft) => {
                set(draft, _path, _value);
            });
        } else {
            return {
                ...state,
                ...updateArg,
            };
        }
    }
}

const DialogTitle = withStyles(styles)((props) => {
    const { children, classes, onClose, ...other } = props;
    return (
        <MuiDialogTitle disableTypography className={classes.root} {...other}>
            <Typography variant="h6">{children}</Typography>
            {onClose ? (
                <IconButton aria-label="close" className={classes.closeButton} onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            ) : null}
        </MuiDialogTitle>
    );
});

const DialogContent = withStyles((theme) => ({
    root: {
        padding: theme.spacing(2),
    },
}))(MuiDialogContent);

const DialogActions = withStyles((theme) => ({
    root: {
        margin: 0,
        padding: theme.spacing(1),
    },
}))(MuiDialogActions);

export default function CancellationForm(props) {
    const classes = useStyles();
    const [dialogopen, setDialogopen] = React.useState(false);
    const [docsorslist, setDocSorsList] = React.useState({});
    const [docsorslistchange, setDocSorsListChange] = React.useState(0);
    const [formdata, setFormdata] = React.useState([]);

    const documentTypeList = {
        illustration: {
            uk_UA: "Фотографічне зображення майна",
            en_US: "Illustration",
        },
        notice: {
            uk_UA: "Паспорт торгів",
            en_US: "Auction notice",
        },
        technicalSpecifications: {
            uk_UA: "Технічні специфікації",
            en_US: "Технічні специфікації",
        },
        evaluationCriteria: {
            uk_UA: "Кваліфікаційні вимоги",
            en_US: "Evaluation criteria",
        },
        contractProforma: {
            uk_UA: "Типова форма договору",
            en_US: "Contract proforma",
        },
        x_presentation: {
            uk_UA: "Презентація",
            en_US: "Presentation",
        },
        x_itemPlan: {
            uk_UA: "Поверховий план об'єкта або план поверха",
            en_US: "Item plan",
        },
        x_approvedDocument: {
            uk_UA: "Копія рішень, дозволів та згоди",
            en_US: "Copy of decisions, permits and consents",
        },
        x_agreementCopy: {
            uk_UA: "Копії договорів",
            en_US: "Copies of agreements",
        },
        x_leaseObjectInformation: {
            uk_UA: "Характеристики та документи об’єкта оренди",
            en_US: "Characteristics and documents of the leased object",
        },
        x_assessmentDocument: {
            uk_UA: "Документи щодо оцінки об'єкта",
            en_US: "Object assessment documents",
        },
        x_currentTenantDocument: {
            uk_UA: "Документи щодо прав чинного орендаря",
            en_US: "Documents on the rights of the current tenant",
        },
        /*clarifications: {
            uk_UA: "Погодження змін до опису лоту. Опис причин редагування.",
            en_US: "Clarifications",
        },*/
        digitalSignature: {
            uk_UA: "Цифровий підпис",
            en_US: "Digital signature",
        },
    };

    React.useEffect(() => {
        console.log("DOC EDIT FORM DATA IS");
        console.log(formdata);
    }, [formdata]);

    React.useEffect(() => {
        var tmpdata = [];

        Object.keys(docsorslist).map((index) => {
            console.log(docsorslist[index]);
            if (docsorslist[index].length > 0) {
                Object.keys(docsorslist[index]).map((i) => {
                    console.log(docsorslist[index][i]);
                    tmpdata.push(docsorslist[index][i]);
                });
            }
        });
        setFormdata(tmpdata);
    }, [docsorslistchange]);

    function handleDialogClose(e) {
        setDialogopen(false);
    }

    function handleSave(e) {
        e.preventDefault();
        var method = "PUT";
        var url = "/api/cdb3/procedures/" + props.id + "/documents";

        props.setOpenLoader(true);

        fetch(url, {
            method: method,
            body: JSON.stringify(formdata),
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
                            for (var one of res.errors) {
                                if (one.item == "json") {
                                    alert(one.msg);
                                } else if (one.item == "api") {
                                    alert("Помилка при відправці даних до ЦБД: " + one.msg);
                                } else {
                                    console.log(one);
                                }
                            }
                        } else {
                            console.log(res);
                            alert("Документи оновлено успішно.");
                            setDialogopen(false);
                            props.DoUpdate();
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

    return (
        <div className={classes.root}>
            <Btn
                onClick={() => {
                    setDialogopen(true);
                }}
                variant="outlined"
                color="primary"
                fullWidth
            >
                Редагувати документи
            </Btn>
            <Dialog maxWidth="md" fullWidth open={dialogopen} onClose={handleDialogClose} TransitionComponent={Transition}>
                <DialogTitle id="customized-dialog-title" onClose={handleDialogClose}>
                    Внесення змін до переліку документів аукціону
                </DialogTitle>
                <DialogContent dividers>
                    <br />
                    {Object.keys(documentTypeList).map((index) => {
                        return (
                            <Uploader
                                key={index}
                                title={documentTypeList[index].uk_UA}
                                hint=""
                                required={false}
                                token={props.config.PROUSERTOCKEN}
                                group={index}
                                url="/api/cdb3/procedures/documents"
                               documentType={index}
                               documentOf="auction"
                               maxSize={30000000}
                               docsorslist={docsorslist}
                               setDocSorsList={setDocSorsList}
                               docsorslistchange={docsorslistchange}
                               setDocSorsListChange={setDocSorsListChange}
                               documents={props.userdata.documents}
                               hiddenBtn={index == "digitalSignature"}
                               hiddenDeleteBtn={true}
                            />
                        );
                    })}
                </DialogContent>
                <DialogActions>
                    <Btn onClick={handleSave} variant="contained" color="primary">
                        Надіслати
                    </Btn>
                </DialogActions>
            </Dialog>
        </div>
    );
}
