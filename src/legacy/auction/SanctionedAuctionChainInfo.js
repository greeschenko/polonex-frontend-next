import React from "react"
import { Typography, Box, CircularProgress, Link } from "@material-ui/core"
import DefList from "../components/DefList.js";

const AuctionTimelineInfo = ({ data }) => {
    const [loading, setLoading] = React.useState(false)
    const [error, setError] = React.useState(null)
    const [timeline, setTimeline] = React.useState(null)
    const [procedures, setProcedures] = React.useState([])

    React.useEffect(() => {
        const entity = data?.relatedEntities?.[0]

        if (!entity || entity.type !== "sanctionedAuction_chain") {
            return
        }

        const id = (entity.url || "").split("/").pop()
        if (!id) return

        const fetchData = async () => {
            try {
                setLoading(true)
                setError(null)

                const res = await fetch(
                    `/api/cdb3/jobber/chains/timelines/${id}`
                )
                const json = await res.json()

                if (json.errors) {
                    setError(JSON.stringify(json.errors))
                } else {
                    setTimeline(json.data.extraSpecs)
                    setProcedures(json.data.producedEntities || [])
                }
            } catch (e) {
                setError(e.message || "Unknown error")
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [data])

    if (loading) return <CircularProgress size={24} />

    if (error) {
        return <Typography style={{ color: "red" }}>{error}</Typography>
    }

    if (!timeline) return null

    // 🔽 дані
    const firstAuctionDate = timeline?.[0]?.periods?.[0]?.startDate
    const secondDuration = timeline?.[1]?.periods?.[0]?.duration?.[0]
    const thirdDuration = timeline?.[2]?.periods?.[0]?.duration?.[0]
    const fourthDuration = timeline?.[3]?.periods?.[0]?.duration?.[0]
    const thirdDutchSteps = timeline?.[2]?.dutchStep?.dutchStepQuantity
    const fourthDutchSteps = timeline?.[3]?.dutchStep?.dutchStepQuantity

    const formatDate = (dateStr) =>
        dateStr ? new Date(dateStr).toLocaleString("uk-UA") : "-"

    const UNIT_LABELS = {
        b_day: ["банківський день", "банківські дні", "банківських днів"],
        c_day: ["календарний день", "календарні дні", "календарних днів"],
        hour: ["година", "години", "годин"],
        minute: ["хвилина", "хвилини", "хвилин"],
        second: ["секунда", "секунди", "секунд"],
    }

    const getPlural = (n, forms) => {
        if (!forms) return ""
        const n10 = n % 10
        const n100 = n % 100

        if (n10 === 1 && n100 !== 11) return forms[0]
        if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1]
        return forms[2]
    }

    const formatDuration = (d) => {
        if (!d) return "-"
        const forms = UNIT_LABELS[d.unit]
        return `${d.quantity} ${getPlural(d.quantity, forms)}`
    }

    // 🔗 генерація лінка
    const renderProcedureLink = (proc) => {
        if (!proc) return ""

        return (
            <Link
                href={`/site/cdb3/${proc._id}`}
                target="_blank"
                rel="noopener noreferrer"
            >
                {proc.objectId}
            </Link>
        )
    }

    return (
        <Box ml={2}>
            <DefList
                data={[
                    {
                        name: "Перша процедура",
                        value: renderProcedureLink(procedures[0]) || "",
                    },
                    {
                        name: "Дата проведення першого аукціону",
                        value: formatDate(firstAuctionDate),
                    },
                    {
                        name: "Друга процедура",
                        value: renderProcedureLink(procedures[1]) || "",
                    },
                    {
                        name: "Прийом заявок другої процедури",
                        value: formatDuration(secondDuration),
                    },
                    {
                        name: "Третя процедура",
                        value: renderProcedureLink(procedures[2]) || "",
                    },
                    {
                        name: "Прийом заявок третьої процедури",
                        value: formatDuration(thirdDuration),
                    },
                    {
                        name: "Кількість кроків (третій аукціон)",
                        value: thirdDutchSteps ?? "-",
                    },
                    {
                        name: "Четверта процедура",
                        value: renderProcedureLink(procedures[3]) || "",
                    },
                    {
                        name: "Прийом заявок четвертої процедури",
                        value: formatDuration(fourthDuration),
                    },
                    {
                        name: "Кількість кроків (четвертий аукціон)",
                        value: fourthDutchSteps ?? "-",
                    },
                ]}
            />
        </Box>
    )
}

export default AuctionTimelineInfo
