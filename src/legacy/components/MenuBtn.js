import React from 'react';
import {
    makeStyles
} from '@material-ui/core/styles';

const useStyles = makeStyles(theme => ({
    root: {
        margin: 0,
        padding: '1.5em',
        color: 'black',
        display: 'inline-block',
        textDecoration: 'none',
        '&::before': {
            content: '" "',
            display: 'none',
            position: 'relative',
            top: '3.4em',
            left: '25%',
            width: '50%',
            height: '0.5em',
            backgroundColor: '#0069d9',
            borderRadius: '0.25em',
        },
        '&:hover': {
            marginTop: '-0.5em',
            '&::before': {
                display: 'block',
            },
        },
    },
}));

export default function MenuBtn(props) {
    const classes = useStyles();

    return (
        <a href="#" onClick={props.onClick} className={classes.root}>
            {props.label}
        </a>
    );
}
