import React from "react";

import { makeStyles } from "@material-ui/core/styles";

import Typography from "@material-ui/core/Typography";

import BtnSquare from "../components/BtnSquare.js";
import AddIcon from "@material-ui/icons/Add";

import Box from "@material-ui/core/Box";

import Lightbox from 'react-image-lightbox';
// CSS moved to pages/_app.tsx (Next disallows global CSS in components)

const useStyles = makeStyles(() => ({
    root: {
        backgrounColor: "white",
        padding: "2em 0",
    },
    wrap: {
        display: "flex",
        flexWrap: "wrap",
    },
    item: {
        overflow: "hidden",
        width: "10.5vw",
        height: "10.5vw",
        margin: "0.3vw",
        borderRadius: "1.5em",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        cursor: "pointer",
    },
    item_img: {
        width: "100%",
    },
    btnwrap: {
        padding: "1em 0",
    },
    btntext: {
        display: "inline-block",
        padding: "1em",
    },
    fullImg: {
        width: "100%",
    },
}));

const makeThumb = (s) => {
    if (!s) return ""; // Повертає порожній рядок, якщо s undefined або null
    return s.includes("documents") 
        ? s.replace("documents", "thumbnails") + "&h=300&w=300&fit=fill" 
        : s;
};

export default function Photos(props) {
    const classes = useStyles();
    const [open, setOpen] = React.useState(false);
    const [photoIndex, setPhotoIndex] = React.useState(0);
    const [showAll, setShowAll] = React.useState(false);
    const [data, setData] = React.useState([]);

    React.useEffect(() => {
        var tmpdata = [];
        var lastindex = 0;

        Object.keys(props.data.documents).map((index) => {
            if (props.data.documents[index].documentType == "illustration") {
                var imgindex = props.data.documents[index].index;
                if (tmpdata.length == 0 || imgindex >= lastindex) {
                    tmpdata[index] = props.data.documents[index].url;
                } else {
                    tmpdata[index] = tmpdata[index - 1];
                    tmpdata[index - 1] = props.data.documents[index].url;
                }
                lastindex = imgindex;
            }
        });

        setData(tmpdata);
    }, [props.data.documents]);

    return (
        <div className={classes.root}>
            <Typography component="h1" variant="h5">
                Фотографії
            </Typography>
            {open && <Lightbox
                mainSrc={data[photoIndex]}
                nextSrc={data[Number(photoIndex) + Number(1)]}
                prevSrc={data[photoIndex - 1]}
                onCloseRequest={() => setOpen(false)}
                onMoveNextRequest={() => setPhotoIndex(Number(photoIndex) + Number(1))}
                onMovePrevRequest={() => setPhotoIndex(photoIndex - 1)}
            />}
            <div className={classes.wrap}>
                {Object.keys(data)
                    //.sort()
                    .map((index, i) => {
                        return showAll || (!showAll && i < 6) ? (
                            <div
                                key={index}
                                className={classes.item}
                                style={{
                                    backgroundImage: "url('" + makeThumb(data[index]) + "')",
                                }}
                                onClick={() => {
                                    setOpen(true);
                                    setPhotoIndex(index);
                                }}
                            ></div>
                        ) : (
                            ""
                        );
                    })}
            </div>
            <div className={classes.btnwrap}>
                {data.length > 6 ? (
                    <div>
                        <BtnSquare
                            size="small"
                            type="submit"
                            variant="outlined"
                            color="primary"
                            onClick={() => {
                                setShowAll(true);
                            }}
                        >
                            <AddIcon />
                        </BtnSquare>
                        <Box
                            className={classes.btntext}
                            color="primary.main"
                            onClick={() => {
                                setShowAll(true);
                            }}
                        >
                            {"Переглянути всі фото (+" + (data.length - 6) + ") "}
                        </Box>
                    </div>
                ) : (
                    ""
                )}
            </div>
        </div>
    );
}
