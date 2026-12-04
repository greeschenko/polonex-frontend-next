import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Box from "@material-ui/core/Box";
import NumberFormat from "react-number-format";

const useStyles = makeStyles((theme) => ({
    root: {
        padding: "0 0 0 2em",
    },
    price_wrap: {
        display: "flex",
        alignItems: "flex-end",
        minWidth: "200px",
        "& > *": {
            paddingRight: "0.5em",
        },
    },
    price_primary: {
        fontWeight: "bold",
        fontSize: "1.4em",
    },
    price_discount: {
        color: "tomato",
    },
    price_old: {
        textDecoration: "line-through",
    },
    item: {
        marginBottom: "1em",
    },
}));

const currencyList = { UAH: "Грн." };

const ctrltime = "2020-11-03T18:00:35.681Z";

export default function Sums(props) {
    const classes = useStyles();

    return (
        <div className={classes.root}>
            <div className={classes.item}>
                <Box color="text.secondary">Вартість лота</Box>
                <div className={classes.price_wrap}>
                    <Box color="primary.main" className={classes.price_primary}>
                        <NumberFormat
                            value={props.data.value.amount}
                            displayType={"text"}
                            thousandSeparator={" "}
                        //prefix={"$"}
                        />
                    </Box>
                    <div>
                        {currencyList[props.data.value.currency]} {props.data.value.valueAddedTaxIncluded ? "(з ПДВ)" : "(без ПДВ)"}
                    </div>
                </div>
            </div>
            {/*<div className={classes.item}>
                <Box color="text.secondary">Ймовірне зниження ціни</Box>
                <Box color="error.main">-50%</Box>
                <div className={classes.price_wrap}>
                    <div className={classes.price_primary}>738 998.01</div>
                    <div>грн. (без ПДВ)</div>
                </div>
            </div>*/}
            {props.data.sellingMethod.indexOf("dutch") == -1 ? (
                props.data.sellingMethod.indexOf("withoutAuction") == -1 ? (
                    <div className={classes.item}>
                        <Box color="text.secondary">Мінімальний крок</Box>
                        <div className={classes.price_wrap}>
                            <div className={classes.price_primary}>
                                <NumberFormat
                                    value={props.data.minimalStep.amount}
                                    displayType={"text"}
                                    thousandSeparator={" "}
                                //prefix={"$"}
                                />
                            </div>
                            <div>{currencyList[props.data.minimalStep.currency]}</div>
                        </div>
                    </div>
                ) : ""
            ) : (
                <div>
                    <div className={classes.item}>
                        <Box color="text.secondary">Мінімальний крок</Box>
                        <div className={classes.price_wrap}>
                            <div className={classes.price_primary}>
                                <NumberFormat
                                    value={props.data.minimalStep.amount}
                                    displayType={"text"}
                                    thousandSeparator={" "}
                                //prefix={"$"}
                                />
                            </div>
                            <div>{currencyList[props.data.minimalStep.currency]}</div>
                        </div>
                    </div>
                    <div className={classes.item}>
                        <Box color="text.secondary">Кількість кроків</Box>
                        <div className={classes.price_wrap}>
                            <div className={classes.price_primary}>
                                {/*props.data.tenderPeriod.startDate > ctrltime
                                    ? props.data.dutchStep.dutchStepQuantity - 1
                                    : props.data.dutchStep.dutchStepQuantity*/}
                                {props.data.dutchStep.dutchStepQuantity}
                            </div>
                        </div>
                    </div>
                    <div className={classes.item}>
                        <Box color="text.secondary">Відсоток зниження, %</Box>
                        <div className={classes.price_wrap}>
                            <div className={classes.price_primary}>{props.data.dutchStep.dutchStepPercent}</div>
                            <div>%</div>
                        </div>
                    </div>
                </div>
            )}
            {props.data.guarantee ? (
                <div className={classes.item}>
                    <Box color="text.secondary">Гарантійний внесок</Box>
                    <div className={classes.price_wrap}>
                        <div className={classes.price_primary}>
                            <NumberFormat
                                value={props.data.guarantee.amount}
                                displayType={"text"}
                                thousandSeparator={" "}
                            //prefix={"$"}
                            />
                        </div>
                        <div>грн.</div>
                    </div>
                </div>
            ) : (
                <div></div>
            )}
            {props.data.registrationFee && props.data.registrationFee.amount ? (
                <div className={classes.item}>
                    <Box color="text.secondary">Реєстраційний внесок</Box>
                    <div className={classes.price_wrap}>
                        <div className={classes.price_primary}>
                            <NumberFormat
                                value={props.data.registrationFee.amount}
                                displayType={"text"}
                                thousandSeparator={" "}
                            //prefix={"$"}
                            />
                        </div>
                        <div>грн.</div>
                    </div>
                </div>
            ) : (
                ""
            )}
            {props.data.currentTenantGuaranteeFee && props.data.currentTenantGuaranteeFee.amount ? (
                <div className={classes.item}>
                    <Box color="text.secondary">Гарантійний внесок чинного орендаря</Box>
                    <div className={classes.price_wrap}>
                        <div className={classes.price_primary}>
                            <NumberFormat
                                value={props.data.currentTenantGuaranteeFee.amount}
                                displayType={"text"}
                                thousandSeparator={" "}
                            //prefix={"$"}
                            />
                        </div>
                        <div>грн.</div>
                    </div>
                </div>
            ) : (
                ""
            )}
            {props.data.normativeMonetaryValuation && props.data.normativeMonetaryValuation.amount ? (
                <div className={classes.item}>
                    <Box color="text.secondary">Нормативна грошова оцінка</Box>
                    <div className={classes.price_wrap}>
                        <div className={classes.price_primary}>
                            <NumberFormat
                                value={props.data.normativeMonetaryValuation.amount}
                                displayType={"text"}
                                thousandSeparator={" "}
                            //prefix={"$"}
                            />
                        </div>
                        <div>грн.</div>
                    </div>
                </div>
            ) : (
                ""
            )}
            {props.data.expertMonetaryValuation && props.data.expertMonetaryValuation.amount ? (
                <div className={classes.item}>
                    <Box color="text.secondary">Експертна грошова оцінка</Box>

                    <div className={classes.price_wrap}>
                        <div className={classes.price_primary}>
                            <NumberFormat
                                value={props.data.expertMonetaryValuation.amount}
                                displayType={"text"}
                                thousandSeparator={" "}
                            //prefix={"$"}
                            />
                        </div>
                        <div>грн.</div>
                    </div>
                </div>
            ) : (
                ""
            )}
            {props.data.budgetSpent && props.data.budgetSpent.amount ? (
                <div className={classes.item}>
                    <Box color="text.secondary">Сума витрат (видатків), здійснених на підготовку лота</Box>

                    <div className={classes.price_wrap}>
                        <div className={classes.price_primary}>
                            <NumberFormat
                                value={props.data.budgetSpent.amount}
                                displayType={"text"}
                                thousandSeparator={" "}
                            //prefix={"$"}
                            />
                        </div>
                        <div>грн.</div>
                    </div>
                </div>
            ) : (
                ""
            )}
            {props.data.documentationValue && props.data.documentationValue.amount ? (
                <div className={classes.item}>
                    <Box color="text.secondary">Вартість пакета аукціонної документації, що сплачується переможцем</Box>

                    <div className={classes.price_wrap}>
                        <div className={classes.price_primary}>
                            <NumberFormat
                                value={props.data.documentationValue.amount}
                                displayType={"text"}
                                thousandSeparator={" "}
                            //prefix={"$"}
                            />
                        </div>
                        <div>грн.</div>
                    </div>
                </div>
            ) : (
                ""
            )}
            {props.data.geologicDataValue && props.data.geologicDataValue.amount ? (
                <div className={classes.item}>
                    <Box color="text.secondary">Вартість геологічної інформації</Box>

                    <div className={classes.price_wrap}>
                        <div className={classes.price_primary}>
                            <NumberFormat
                                value={props.data.geologicDataValue.amount}
                                displayType={"text"}
                                thousandSeparator={" "}
                            //prefix={"$"}
                            />
                        </div>
                        <div>грн.</div>
                    </div>
                </div>
            ) : (
                ""
            )}
            {props.data.preparationValue && props.data.preparationValue.amount ? (
                <div className={classes.item}>
                    <Box color="text.secondary">Витрати на підготовку лота</Box>

                    <div className={classes.price_wrap}>
                        <div className={classes.price_primary}>
                            <NumberFormat
                                value={props.data.preparationValue.amount}
                                displayType={"text"}
                                thousandSeparator={" "}
                            //prefix={"$"}
                            />
                        </div>
                        <div>грн.</div>
                        <div>
                            {props.data.preparationValue.valueAddedTaxIncluded ? "(з ПДВ)" : "(без ПДВ)"}
                        </div>
                    </div>
                </div>
            ) : (
                ""
            )}
        </div>
    );
}
