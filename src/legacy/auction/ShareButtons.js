import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import IconButton from '@material-ui/core/IconButton';
import Tooltip from '@material-ui/core/Tooltip';
import FacebookIcon from '@material-ui/icons/Facebook';
import TwitterIcon from '@material-ui/icons/Twitter';
import LinkedInIcon from '@material-ui/icons/LinkedIn';

const useStyles = makeStyles((theme) => ({
    root: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: theme.spacing(2),
        marginTop: theme.spacing(2),
    },
    iconButton: {
        color: '#666fef',
        transition: 'color 0.2s ease',
        '&:hover': {
            color: theme.palette.primary.main,
        },
    },
}));

const ShareButtons = ({ url }) => {
    const classes = useStyles();
    const resolvedUrl = url || (typeof window !== "undefined" ? window.location.href : "");

    const handleShare = (platform) => {
        //const encodedUrl = encodeURIComponent(url);
        const encodedUrl = resolvedUrl;

        //const encodedUrl = "https://polonex.com.ua/site/cdb3/68e7ec88810efc9ba607c2cb"

        let shareUrl = '';

        switch (platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}`;
                break;
            case 'linkedin':
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
                break;
            default:
                return;
        }

        window.open(shareUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className={classes.root}>
            <Tooltip title="Поділитися у Facebook">
                <IconButton
                    className={classes.iconButton}
                    onClick={() => handleShare('facebook')}
                >
                    <FacebookIcon />
                </IconButton>
            </Tooltip>

            <Tooltip title="Поділитися у X (Twitter)">
                <IconButton
                    className={classes.iconButton}
                    onClick={() => handleShare('twitter')}
                >
                    <TwitterIcon />
                </IconButton>
            </Tooltip>

            <Tooltip title="Поділитися у LinkedIn">
                <IconButton
                    className={classes.iconButton}
                    onClick={() => handleShare('linkedin')}
                >
                    <LinkedInIcon />
                </IconButton>
            </Tooltip>
        </div>
    );
};

export default ShareButtons;

