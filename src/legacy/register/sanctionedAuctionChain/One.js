import React, { useEffect, useState } from "react";
import CircularProgress from "@material-ui/core/CircularProgress";

export default function ViewOne(props) {
    const { id } = props;
    const [data, setData] = useState(props.initialData || null);
    const [loading, setLoading] = useState(props.initialData ? false : true);

    useEffect(() => {
        if (props.initialData) { return; }
        fetch(`/api/cdb3/jobber/chains/one/${id}`)
            .then((res) => {
                if (!res.ok) throw new Error("Request failed");
                return res.json();
            })
            .then((res) => {
                setData(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    // 🔁 polling
    useEffect(() => {
        if (!id) return;

        const interval = setInterval(() => {
            fetch(`/api/cdb3/jobber/chains/check/${id}`)
                .then((res) => {
                    if (!res.ok) throw new Error("Check request failed");
                    return res.json();
                })
                .then((res) => {
                    const list = res?.data;

                    // ✅ якщо є дані — редірект
                    if (Array.isArray(list) && list.length > 0 && list[0]._id) {
                        window.location.href = `/site/cdb3/${list[0]._id}`;
                    }
                })
                .catch((err) => {
                    console.error("Check error:", err);
                });
        }, 20000);

        return () => clearInterval(interval);
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!data) {
        return <div>No data</div>;
    }

    return (
        <div
            style={{
                minHeight: "60vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: "4rem",
                textAlign: "center",
            }}
        >
            <h3 style={{ marginBottom: "2rem" }}>
                Очікування публікації процедури
            </h3>
            <CircularProgress color="inherit" />
        </div>
    );
}
