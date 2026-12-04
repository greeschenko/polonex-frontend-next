import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import LinearProgress from "@material-ui/core/LinearProgress";
import Paper from "@material-ui/core/Paper";
import Grid from "@material-ui/core/Grid";
import IconButton from "@material-ui/core/IconButton";
import EditIcon from "@material-ui/icons/Edit";
import CloseIcon from "@material-ui/icons/Close";
import CachedIcon from "@material-ui/icons/Cached";
import AlertDialogSlide from "../AlertDialogSlide.js";
import UpdateForm from "./UpdateForm.js";
import InfoOutlinedIcon from "@material-ui/icons/InfoOutlined";
import Tooltip from "@material-ui/core/Tooltip";
import Btn from "../Btn.js";
import VpnKeyIcon from "@material-ui/icons/VpnKey";
import AddIcon from "@material-ui/icons/Add";

import ArrowUpwardIcon from "@material-ui/icons/ArrowUpward";
import ArrowDownwardIcon from "@material-ui/icons/ArrowDownward";

import GetAppIcon from '@material-ui/icons/GetApp';

const useStyles = makeStyles({
    root: {
        padding: "0.5em 0",
    },
    line: {
        display: "block",
    },
    lineHidden: {
        display: "none",
    },
    items: {
        display: "flex",
        marginTop: "0.5em",
        marginBottom: "0.5em",
    },
    buttonsWrap: {
        textAlign: "right",
    },
    title: {
        fontWeight: "bold",
        display: "inline-block",
    },
    hint: {
        fontSize: "0.9em",
    },
    required: {
        color: "tomato",
        display: "inline-block",
        marginLeft: "0.25em",
    },
    name: {
        flex: 1,
        padding: "1em",
    },
    hidden: {
        display: "none",
    },
    tooltip: {},
});

export default function ContentElements(props) {
    const classes = useStyles();
    const [loadershow, setLoaderShow] = React.useState(false);
    const [loaded, setLoaded] = React.useState(0);
    const [listdata, setListData] = React.useState([]);
    const [datachange, setDataChange] = React.useState(0);
    const [deleteopen, setDeleteOpen] = React.useState(false);
    const [deleteitem, setDeleteItem] = React.useState(0);

    const [initchange, setInitChange] = React.useState(0);

    const [openUpdateDialog, setOpenUpdateDialog] = React.useState(false);
    const [updatedItemId, setUpdatedItemId] = React.useState("");
    const [updatedItemTitle, setUpdatedItemTitle] = React.useState("");
    const [updatedItemDescription, setUpdatedItemDescription] = React.useState("");

    React.useEffect(() => {
        var tmpdata = [];
        if (props.documents != undefined && props.documents.length > 0) {
            Object.keys(props.documents).map((index) => {
                if (props.documents[index].documentType == props.documentType) {
                    tmpdata = tmpdata.concat(props.documents[index]);
                }
                console.log([props.documents[index].documentType, props.documentType]);
            });
            console.log("TMPDATA IS");
            console.log(tmpdata);
            console.log("USERDATA.DOCS IS");
            console.log(props.documents);
            setListData(tmpdata);
            setDataChange(datachange + 1);
        }
    }, [initchange]);

    function parseJwt(token) {
        var base64Url = token.split(".")[1];
        var base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
        var jsonPayload = decodeURIComponent(
            window
                .atob(base64)
                .split("")
                .map(function(c) {
                    return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
                })
                .join("")
        );

        return JSON.parse(jsonPayload);
    }

    React.useEffect(() => {
        console.log("LIST DATA IS ");
        console.log(listdata);
        Object.keys(listdata).map((index) => {
            if (listdata[index] != undefined && listdata[index].id == undefined && listdata[index].token != undefined && listdata[index].token != "") {
                var tokendata = parseJwt(listdata[index].token);
                //console.log("JWT INFO IS ", tokendata);
                if (tokendata.id != undefined && listdata[index].id == undefined) {
                    listdata[index].id = tokendata.id;
                }
            }
        });
    }, [listdata]);

    React.useEffect(() => {
        for (var i = 0, len = listdata.length; i < len; i++) {
            if (listdata[i] && listdata[i].token) {
                const itemclone = { ...listdata[i] };
                itemclone["index"] = i;
                listdata[i] = itemclone;
            }
        }

        var tmpdocsorslist = props.docsorslist;
        tmpdocsorslist[props.documentType] = listdata;
        props.setDocSorsList(tmpdocsorslist);
        props.setDocSorsListChange(props.docsorslistchange + 1);
    }, [datachange]);

    function isImg(ext) {
        var elist = [".jpeg", ".png"];
        if (elist.indexOf(ext) == 1) {
            return true;
        }
        return false;
    }

    function handleClickEdit(token, title, description) {
        setOpenUpdateDialog(true);
        setUpdatedItemId(token);
        setUpdatedItemTitle(title);
        setUpdatedItemDescription(description);
    }

    function handleClickUp(index) {
        var tmplist = listdata;
        index = Number(index);
        if (tmplist[index - 1] && tmplist[index]) {
            var tmpelement = tmplist[index - 1];
            tmplist[index - 1] = tmplist[index];
            tmplist[index] = tmpelement;

            for (var i = 0, len = tmplist.length; i < len; i++) {
                if (listdata[i] && listdata[i].token) {
                    const itemclone = { ...tmplist[i] };
                    itemclone["index"] = i;
                    tmplist[i] = itemclone;
                }
            }

            var tmpdocsorslist = props.docsorslist;
            tmpdocsorslist[props.documentType] = tmplist;
            props.setDocSorsList(tmpdocsorslist);
            props.setDocSorsListChange(props.docsorslistchange + 1);
        }
    }

    function handleClickDown(index) {
        var tmplist = listdata;
        index = Number(index);
        //console.log([index + 1, tmplist[index + 1], index, tmplist[index]]);
        if (tmplist[index + 1] && tmplist[index]) {
            var tmpelement = tmplist[index + 1];
            tmplist[index + 1] = tmplist[index];
            tmplist[index] = tmpelement;

            for (var i = 0, len = tmplist.length; i < len; i++) {
                if (listdata[i] && listdata[i].token) {
                    const itemclone = { ...tmplist[i] };
                    itemclone["index"] = i;
                    tmplist[i] = itemclone;
                }
            }

            var tmpdocsorslist = props.docsorslist;
            tmpdocsorslist[props.documentType] = tmplist;
            props.setDocSorsList(tmpdocsorslist);
            props.setDocSorsListChange(props.docsorslistchange + 1);
        }
    }

    function handleCloseUpdateDialog() {
        setOpenUpdateDialog(false);
        setUpdatedItemId("");
        setDataChange(datachange + 1);
    }

    function handleDownload(src) {
        window.open(src, "_blank");
    }

    function handleDeleteAsk(token) {
        setDeleteOpen(true);
        setDeleteItem(token);
    }

    function handleDeleteAbort() {
        setDeleteOpen(false);
        setDeleteItem(0);
    }

    function handleDelete() {
        var findindex = null;
        var docid = "";

        Object.keys(listdata).map((index) => {
            if (listdata[index].token == deleteitem) {
                findindex = index;
                if (listdata[index].id) {
                    docid = listdata[index].id;
                }
            }
        });

        console.log("DOC ID");
        console.log(docid);

        var tmpdata = listdata;
        delete tmpdata[findindex];

        if (props.docsorslist["digitalSignature"]) {
            Object.keys(props.docsorslist["digitalSignature"]).map((index) => {
                console.log("DELETE CANDIDATE: ");
                console.log(props.docsorslist["digitalSignature"][index]);
                if (props.docsorslist["digitalSignature"][index].relatedDocument == docid) {
                    var tmpdata1 = props.docsorslist;
                    delete tmpdata1["digitalSignature"][index];
                    console.log("LIST AFTER DELETE");
                    console.log(tmpdata1);
                    props.setDocSorsList(tmpdata1);
                }
            });
        }

        setListData(tmpdata);

        setDataChange(datachange + 1);

        setDeleteItem(0);
        setDeleteOpen(false);
    }

    var onChangeHandler = (event) => {
        const data = new FormData();
        console.log(event.target.files[0]);
        var docName = event.target.files[0].name;
        data.append("file", event.target.files[0]);
        data.append("documentType", props.documentType);

        if (event.target.files[0].size > props.maxSize) {
            alert("Недопустимий розмір файлу!!");
            return false;
        }

        if (props.extensions && props.extensions.indexOf(event.target.files[0].type) < 0) {
            alert("Недопустимий тип файлу!!");
            return false;
        }

        var xhr = new XMLHttpRequest();
        xhr.upload.onprogress = function(event) {
            setLoaderShow(true);
            var pers = (100 * event.loaded) / event.total;
            setLoaded(pers);
        };
        xhr.onload = xhr.onerror = function(data) {
            setTimeout(function() {
                setLoaderShow(false);
                setLoaded(0);
            }, 300);
            if (this.status == 200) {
                var data = JSON.parse(xhr.responseText);
                if (data.errors != null) {
                    alert(JSON.stringify(data.errors));
                } else {
                    var tmpdataitem = {
                        title: {
                            uk_UA: docName,
                        },
                        description: {
                            uk_UA: docName,
                        },
                        documentType: props.documentType,
                        documentOf: props.documentOf,
                        token: data.data.token,
                    };

                    setListData(listdata.concat(tmpdataitem));
                    setDataChange(datachange + 1);
                }
            } else if (this.status == 401) {
                alert("status 401 authentication error");
                sessionStorage.clear();
                location.reload();
            } else {
                alert("error " + this.status);
            }
        };
        xhr.open("POST", props.url, true);
        if (props.token && props.token != "") {
            xhr.setRequestHeader("Authorization", "Bearer " + props.token);
        }
        xhr.send(data);
    };

    var onReUploadHandler = (token, docid, event) => {
        const data = new FormData();
        var docName = event.target.files[0].name;
        data.append("file", event.target.files[0]);
        data.append("documentType", props.documentType);

        if (event.target.files[0].size > props.maxSize) {
            alert("Недопустимий розмір файлу!!");
            return false;
        }

        if (props.extensions && props.extensions.indexOf(event.target.files[0].type) < 0) {
            alert("Недопустимий тип файлу!!");
            return false;
        }

        var xhr = new XMLHttpRequest();
        xhr.upload.onprogress = function(event) {
            setLoaderShow(true);
            var pers = (100 * event.loaded) / event.total;
            setLoaded(pers);
        };
        xhr.onload = xhr.onerror = function(data) {
            setTimeout(function() {
                setLoaderShow(false);
                setLoaded(0);
            }, 300);
            if (this.status == 200) {
                var data = JSON.parse(xhr.responseText);
                if (data.errors != null) {
                    alert(JSON.stringify(data.errors));
                } else {
                    var findindex = null;

                    Object.keys(listdata).map((index) => {
                        if (listdata[index].token == token) {
                            findindex = index;
                        }
                    });

                    /*var tmpdataitem = {
                        title: {
                            uk_UA: docName,
                        },
                        description: {
                            uk_UA: "",
                        },
                        documentOf: props.documentOf,
                        token: data.data.token,
                    };*/

                    if (docid != undefined) {
                        if (props.docsorslist["digitalSignature"]) {
                            Object.keys(props.docsorslist["digitalSignature"]).map((index) => {
                                console.log("DELETE CANDIDATE: ");
                                console.log(props.docsorslist["digitalSignature"][index]);
                                if (props.docsorslist["digitalSignature"][index].relatedDocument == docid) {
                                    var tmpdata1 = props.docsorslist;
                                    delete tmpdata1["digitalSignature"][index];
                                    console.log("LIST AFTER DELETE");
                                    console.log(tmpdata1);
                                    props.setDocSorsList(tmpdata1);
                                }
                            });
                        }
                    }


                    //var tmpdata = { ...listdata };
                    var tmpdata = JSON.parse(JSON.stringify(listdata));
                    tmpdata[findindex].token = data.data.token;
                    tmpdata[findindex].title.uk_UA = docName;
                    tmpdata[findindex].description.uk_UA = docName;

                    setListData(tmpdata);
                    setDataChange(datachange + 1);
                }
            } else if (this.status == 401) {
                alert("status 401 authentication error");
                sessionStorage.clear();
                location.reload();
            } else {
                alert("error " + this.status);
            }
        };
        xhr.open("POST", props.url, true);
        if (props.token && props.token != "") {
            xhr.setRequestHeader("Authorization", "Bearer " + props.token);
        }
        xhr.send(data);
    };

    var onAddAdditionHandler = (id, type, event) => {
        const data = new FormData();
        var docName = event.target.files[0].name;
        data.append("file", event.target.files[0]);
        data.append("documentType", "addition");
        data.append("parentDocumentType", type);

        if (event.target.files[0].size > props.maxSize) {
            alert("Недопустимий розмір файлу!!");
            return false;
        }

        if (props.extensions && props.extensions.indexOf(event.target.files[0].type) < 0) {
            alert("Недопустимий тип файлу!!");
            return false;
        }

        console.log(data);

        var xhr = new XMLHttpRequest();
        xhr.upload.onprogress = function(event) {
            setLoaderShow(true);
            var pers = (100 * event.loaded) / event.total;
            setLoaded(pers);
        };
        xhr.onload = xhr.onerror = function(data) {
            setTimeout(function() {
                setLoaderShow(false);
                setLoaded(0);
            }, 300);
            if (this.status == 200) {
                var data = JSON.parse(xhr.responseText);
                if (data.errors != null) {
                    alert(JSON.stringify(data.errors));
                } else {
                    var tmpdataitem = {
                        title: {
                            uk_UA: docName,
                        },
                        description: {
                            uk_UA: docName,
                        },
                        documentType: "addition",
                        documentOf: props.documentOf,
                        token: data.data.token,
                        relatedDocument: id,
                    };

                    //console.log("DOCSORSLIST");
                    //console.log(props.docsorslist);
                    //
                    var tmpdocsorslist = props.docsorslist;
                    tmpdocsorslist["addition"].push(tmpdataitem);

                    console.log("tmpDOCSORSLIST");
                    console.log(tmpdocsorslist);

                    props.setDocSorsList(tmpdocsorslist);
                    props.setDocSorsListChange(props.docsorslistchange + 1);
                }
            } else if (this.status == 401) {
                alert("status 401 authentication error");
                sessionStorage.clear();
                location.reload();
            } else {
                alert("error " + this.status);
            }
        };
        xhr.open("POST", props.url, true);
        if (props.token && props.token != "") {
            xhr.setRequestHeader("Authorization", "Bearer " + props.token);
        }
        xhr.send(data);
    };

    var onAddKeyHandler = (id, type, event) => {
        const data = new FormData();
        var docName = event.target.files[0].name;
        data.append("file", event.target.files[0]);
        data.append("documentType", "digitalSignature");
        data.append("parentDocumentType", type);

        if (event.target.files[0].size > props.maxSize) {
            alert("Недопустимий розмір файлу!!");
            return false;
        }

        if (props.extensions && props.extensions.indexOf(event.target.files[0].type) < 0) {
            alert("Недопустимий тип файлу!!");
            return false;
        }

        console.log(data);

        var xhr = new XMLHttpRequest();
        xhr.upload.onprogress = function(event) {
            setLoaderShow(true);
            var pers = (100 * event.loaded) / event.total;
            setLoaded(pers);
        };
        xhr.onload = xhr.onerror = function(data) {
            setTimeout(function() {
                setLoaderShow(false);
                setLoaded(0);
            }, 300);
            if (this.status == 200) {
                var data = JSON.parse(xhr.responseText);
                if (data.errors != null) {
                    alert(JSON.stringify(data.errors));
                } else {
                    var tmpdataitem = {
                        title: {
                            uk_UA: docName,
                        },
                        description: {
                            uk_UA: docName,
                        },
                        documentType: "digitalSignature",
                        documentOf: props.documentOf,
                        token: data.data.token,
                        relatedDocument: id,
                    };

                    //console.log("DOCSORSLIST");
                    //console.log(props.docsorslist);
                    //
                    var tmpdocsorslist = props.docsorslist;
                    tmpdocsorslist["digitalSignature"].push(tmpdataitem);

                    console.log("tmpDOCSORSLIST");
                    console.log(tmpdocsorslist);

                    props.setDocSorsList(tmpdocsorslist);
                    props.setDocSorsListChange(props.docsorslistchange + 1);
                }
            } else if (this.status == 401) {
                alert("status 401 authentication error");
                sessionStorage.clear();
                location.reload();
            } else {
                alert("error " + this.status);
            }
        };
        xhr.open("POST", props.url, true);
        if (props.token && props.token != "") {
            xhr.setRequestHeader("Authorization", "Bearer " + props.token);
        }
        xhr.send(data);
    };

    const handleEditSave = (event) => {
        var findindex = null;

        Object.keys(listdata).map((index) => {
            if (listdata[index].token == updatedItemId) {
                findindex = index;
            }
        });

        var tmpdata = listdata;
        tmpdata[findindex].title.uk_UA = updatedItemTitle;
        tmpdata[findindex].description.uk_UA = updatedItemDescription;

        setListData(tmpdata);
        setOpenUpdateDialog(false);
        setUpdatedItemId("");
        setDataChange(datachange + 1);
    };

    const isVisibleByRelated = (el) => {
        if (
            props.relatedVisible == undefined ||
            el.relatedDocument == undefined ||
            (props.relatedVisible != undefined &&
                el.relatedDocument != undefined &&
                props.relatedVisible.indexOf(el.relatedDocument) != -1)
        ) {
            return true;
        }
        return false;
    };

    return (
        <div className={classes.root} style={{ display: props.hidden ? "none" : "block" }}>
            <AlertDialogSlide
                open={deleteopen}
                handleAbort={handleDeleteAbort}
                handleConfirm={handleDelete}
                msg="Підтвердіть будь ласка видалення документу"
            />
            <UpdateForm
                token={props.token}
                id={updatedItemId}
                title={updatedItemTitle}
                description={updatedItemDescription}
                open={openUpdateDialog}
                handleEditSave={handleEditSave}
                handleClose={handleCloseUpdateDialog}
                setUpdatedItemTitle={setUpdatedItemTitle}
                setUpdatedItemDescription={setUpdatedItemDescription}
            />
            <Grid container spacing={3}>
                <Grid item xs={9}>
                    <div className={classes.title}>{props.title}</div>
                    {props.required ? <div className={classes.required}>*</div> : ""}
                    <div className={classes.hint}>Максимальний розмір {props.maxSize / 1000000} Mb</div>
                </Grid>
                <Grid item className={classes.buttonsWrap} xs={3} style={{ display: props.hiddenBtn ? "none" : "block" }}>
                    <Btn component="label" variant="outlined" color="default" size="small">
                        Оберіть файл
                        <input type="file" style={{ display: "none" }} onChange={onChangeHandler} />
                    </Btn>
                </Grid>
            </Grid>
            <div>
                {Object.keys(listdata).map((index) => {
                    return (
                        listdata[index] != undefined && isVisibleByRelated(listdata[index]) && <Paper key={index} className={classes.items}>
                            <div className={classes.name}>
                                {listdata[index].title.uk_UA || ""}
                                {props.documentType != "digitalSignature" ? (
                                    listdata[index].id ? (
                                        <span style={{ color: "#" + listdata[index].id.substring(0, 6) }}>
                                            {" (" + listdata[index].id.substring(0, 6) + ")"}
                                        </span>
                                    ) : (
                                        ""
                                    )
                                ) : (
                                    <span style={{ color: "#" + listdata[index].relatedDocument.substring(0, 6) }}>
                                        {" ( -> " + listdata[index].relatedDocument.substring(0, 6) + ")"}
                                    </span>
                                )}
                            </div>
                            {listdata[index].description ? (
                                <Tooltip
                                    className={listdata[index].description.uk_UA != "" ? classes.tooltip : classes.hidden}
                                    title={listdata[index].description.uk_UA}
                                    aria-label={listdata[index].description.uk_UA}
                                    placement="left-start"
                                >
                                    <IconButton
                                        className={classes.iconButton}
                                        aria-label="Info"
                                    //onClick={handleDownload.bind(this,data[index].file.src)}
                                    >
                                        <InfoOutlinedIcon />
                                    </IconButton>
                                </Tooltip>
                            ) : (
                                ""
                            )}
                            {/*<IconButton
                                className={classes.iconButton}
                                aria-label="Edit"
                                onClick={handleDownload.bind(
                                    this,
                                    data[index].file.src
                                )}
                            >
                                <GetAppIcon />
                            </IconButton>*/}
                            {listdata[index].token != "" ? (
                                <div>
                                    {props.downloadurl != undefined ? (
                                        <IconButton
                                            className={classes.iconButton}
                                            aria-label="DOWNLOAD"
                                            onClick={() => {
                                                window.open(props.downloadurl + listdata[index].id)
                                            }}
                                        >
                                            <GetAppIcon />
                                        </IconButton>
                                    ) : (
                                        ""
                                    )}
                                    {props.documentType == "illustration" ? (
                                        <IconButton
                                            className={classes.iconButton}
                                            aria-label="UP"
                                            onClick={handleClickUp.bind(this, index)}
                                        >
                                            <ArrowUpwardIcon />
                                        </IconButton>
                                    ) : (
                                        ""
                                    )}
                                    {props.documentType == "illustration" ? (
                                        <IconButton
                                            className={classes.iconButton}
                                            aria-label="DOWN"
                                            onClick={handleClickDown.bind(this, index)}
                                        >
                                            <ArrowDownwardIcon />
                                        </IconButton>
                                    ) : (
                                        ""
                                    )}
                                    {/*props.documentType != "digitalSignature" &&
                                    props.documentType != "addition" &&
                                    listdata[index].id &&
                                    listdata[index].id != "" &&
                                    props.showAddBtn ? (
                                        <IconButton
                                            component="label"
                                            className={classes.iconButton}
                                            aria-label="Edit"
                                            //onClick={handleClickReUpload.bind(
                                            //this,
                                            //listdata[index].token
                                            //)}
                                        >
                                            <AddIcon />
                                            <input
                                                type="file"
                                                style={{ display: "none" }}
                                                onChange={onAddAdditionHandler.bind(this, listdata[index].id, listdata[index].documentType)}
                                            />
                                        </IconButton>
                                    ) : (
                                        ""
                                    )*/}
                                    {props.documentType != "digitalSignature" &&
                                        //props.documentType != "addition" &&
                                        listdata[index].id &&
                                        listdata[index].id != "" &&
                                        !props.hiddenKeyBtn ? (
                                        <IconButton
                                            component="label"
                                            className={classes.iconButton}
                                            aria-label="Edit"
                                        //onClick={handleClickReUpload.bind(
                                        //this,
                                        //listdata[index].token
                                        //)}
                                        >
                                            <VpnKeyIcon />
                                            <input
                                                type="file"
                                                style={{ display: "none" }}
                                                onChange={onAddKeyHandler.bind(this, listdata[index].id, listdata[index].documentType)}
                                            />
                                        </IconButton>
                                    ) : (
                                        ""
                                    )}
                                    <IconButton
                                        component="label"
                                        className={classes.iconButton}
                                        aria-label="Edit"
                                    //onClick={handleClickReUpload.bind(
                                    //this,
                                    //listdata[index].token
                                    //)}
                                    >
                                        <CachedIcon />
                                        <input
                                            type="file"
                                            style={{ display: "none" }}
                                            onChange={onReUploadHandler.bind(this, listdata[index].token, listdata[index].id)}
                                        />
                                    </IconButton>
                                    <IconButton
                                        className={classes.iconButton}
                                        aria-label="Edit"
                                        onClick={handleClickEdit.bind(
                                            this,
                                            listdata[index].token,
                                            listdata[index].title.uk_UA,
                                            listdata[index].description.uk_UA
                                        )}
                                    >
                                        <EditIcon />
                                    </IconButton>
                                    {props.showdeletebtn === true || !listdata[index].id ? (
                                        <IconButton
                                            className={classes.iconButton}
                                            aria-label="Delete"
                                            onClick={handleDeleteAsk.bind(this, listdata[index].token)}
                                        >
                                            <CloseIcon />
                                        </IconButton>
                                    ) : (
                                        ""
                                    )}
                                </div>
                            ) : (
                                ""
                            )}
                        </Paper>
                    );
                })}
            </div>
            <LinearProgress variant="determinate" value={loaded} className={!loadershow ? classes.lineHidden : classes.line} />
        </div>
    );
}
