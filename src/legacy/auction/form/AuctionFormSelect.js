import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Btn from "../../components/Btn.js";

const useStyles = makeStyles((theme) => ({
    root: {
        marginBottom: "400px",
    },
    btn: {
        marginBottom: "1em",
    },
}));

export default function AuctionFormSelect(props) {
    const classes = useStyles();

    // 7  16 4

    return (
        <Container className={classes.root} component="main" maxWidth="lg">
            <CssBaseline />
            <br />
            <br />
            <br />
            <Grid container spacing={4}>
                <Grid sm={4} xs={12} item>
                    {props.config?.PROUSERPERMISIONS?.can_arma ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_APE");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            АРМА англійський аукціон
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_arma ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_APD");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            АРМА голландський аукціон
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_sale2 ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_simpleSellWA");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Спрощена процедура без аукціону
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_uzlease ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_uz");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура послуги з використанням вагонів
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_uzlease ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_uz_dutch");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура послуги з використанням вагонів зі зниженням стартової ціни
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_sale2 ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_basicSell");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу майна
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_sale2 ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_basicSellDutch");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу майна зі зниженням стартової ціни
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_sale2 ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_basicSellWA");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу майна, викуп
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_sale2 ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_JSC");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Продаж санкційного майна
                        </Btn>
                    ) : (
                        ""
                    )}
                    {/*props.config?.PROUSERPERMISIONS?.can_sale2 ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_SAE");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Продаж санкційного майна (англійський)
                        </Btn>
                    ) : (
                        ""
                    )*/}
                    {/*props.config?.PROUSERPERMISIONS?.can_sale2 ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_SAD");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Продаж санкційного майна (голландський)
                        </Btn>
                    ) : (
                        ""
                    )*/}
                    {props.config?.PROUSERPERMISIONS?.can_comerce ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_commercialSell");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу комерційного майна
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_comerce ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_commercialSellDutch");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу комерційного майна зі зниженням стартової ціни
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_comerce ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_CSP");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу комерційного майна (переважне право)
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_comerce ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_CLE");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура комерційної оренди
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_comerce ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_CLD");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура комерційної оренди (голландський аукціон)
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_comerce ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_CLP");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура комерційної оренди (переважне право)
                        </Btn>
                    ) : (
                        ""
                    )}
                </Grid>
                <Grid sm={4} xs={12} item>
                    {props.config?.PROUSERPERMISIONS?.can_landlease ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_landArrested");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу арештованої землі
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_landlease ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_landArrestedWA");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу арештованої землі. Викуп
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_landlease ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_landArrestedPriority");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Арештована земля з переважним правом
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_regulationspropertylease ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_RLE");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура оренди або права використання майна за регламентом
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_regulationspropertylease ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_RLD");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура оренди або права використання майна за регламентом (голландський аукціон)
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_regulationspropertylease ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_RLP");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура оренди або права використання майна за регламентом (переважне право)
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_collapse ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_bankRuptcy");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Продаж майна боржників у справах про банкрутство (англійський аукціон)
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_collapse ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_bankRuptcyDutch");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Продаж майна боржників у справах про банкрутство (голландський аукціон)
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_collapse ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_bankRuptcyWA");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Продаж майна боржників у справах про банкрутство (без аукціона)
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_landlease ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_landRental");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура оренди землі
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_landlease ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_landSell");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу землі
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_landlease ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_landSell_priorityEn");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу землі з переважним правом
                        </Btn>
                    ) : (
                        ""
                    )}
                </Grid>
                <Grid sm={4} xs={12} item>
                    {props.config?.PROUSERPERMISIONS?.can_nonperformingLoans ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_NLE");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Продаж непрацюючих кредитів державних банків (англійський аукціон)
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_nonperformingLoans ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_NLD");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Продаж непрацюючих кредитів державних банків (голландський аукціон)
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_alienation ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_alienation");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура відчуження майна
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_geonadra ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_subsoil");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу дозволів на користування надрами
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_geonadra ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_subsoil_dutch");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажу дозволів на користування надрами зі зниженням стартової ціни
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_forest ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_timber");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажі необробленої деревини (timberEnglish)
                        </Btn>
                    ) : (
                        ""
                    )}
                    {props.config?.PROUSERPERMISIONS?.can_forest ? (
                        <Btn
                            className={classes.btn}
                            onClick={() => {
                                props.setPage("form_timber_multiawards");
                            }}
                            variant="outlined"
                            color="default"
                            fullWidth
                        >
                            Процедура продажі необробленої деревини (timber-multiAwards)
                        </Btn>
                    ) : (
                        ""
                    )}
                </Grid>
            </Grid>
        </Container>
    );
}
