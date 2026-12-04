import React from "react";
import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";

export default function FormDialog(props) {
    var handleChangeTitle = (event) => {
        props.setUpdatedItemTitle(event.target.value);
    };

    var handleChangeDescription = (event) => {
        props.setUpdatedItemDescription(event.target.value);
    };

    return (
        <div>
            <Dialog
                open={props.open}
                onClose={props.handleClose}
                aria-labelledby="form-dialog-title"
            >
                <DialogTitle id="form-dialog-title">
                    Редагування інформації про документ
                </DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        value={props.title}
                        onChange={handleChangeTitle}
                        margin="dense"
                        id="title"
                        name="title"
                        label="Назва документу"
                        type="text"
                        fullWidth
                    />
                    <TextField
                        margin="dense"
                        value={props.description}
                        onChange={handleChangeDescription}
                        id="description"
                        name="description"
                        label="Опис документу"
                        type="text"
                        fullWidth
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={props.handleClose} color="primary">
                        Відміна
                    </Button>
                    <Button onClick={props.handleEditSave} color="primary">
                        Зберегти
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
}
