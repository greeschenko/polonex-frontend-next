import React from "react";
import Grid from "@material-ui/core/Grid";
import MuiAlert from "@material-ui/lab/Alert";

export default class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, err: null, stack: null };
    }

    static getDerivedStateFromError(error) {
        // Обновить состояние с тем, чтобы следующий рендер показал запасной UI.;
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        // Можно также сохранить информацию об ошибке в соответствующую службу журнала ошибок
        //logErrorToMyService(error, errorInfo);
        //console.log("ERRSINFO");
        //console.log([error, errorInfo]);
        this.setState({ err: error.message, stack: error.stack });
    }

    render() {
        if (this.state.hasError) {
            // Можно отрендерить запасной UI произвольного вида
            return (
                <div>
                    <br />
                    <br />
                    <br />
                    <Grid container direction="row" spacing={2}>
                        <Grid sm={2} xs={12}></Grid>
                        <Grid sm={8} xs={12}>
                            <MuiAlert severity="error" elevation={0} variant="outlined">
                                <h1>ERROR</h1>
                                <div>
                                    <b>{this.state.err}</b>
                                </div>
                                <pre>{this.state.stack}</pre>
                            </MuiAlert>
                        </Grid>
                    </Grid>
                </div>
            );
        }

        return this.props.children;
    }
}
