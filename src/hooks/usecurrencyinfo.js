import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {

    const [data, setData] = useState({});

    useEffect(() => {

        if (!currency) return;

        fetch(`https://open.er-api.com/v6/latest/${currency}`)
            .then((res) => res.json())
            .then((res) => {
                if (res.result === "success") {
                    setData(res.rates);   
                }
            })
            .catch((error) => {
                console.error("Currency API error:", error);
                setData({});
            });

    }, [currency]);

    return data;
}

export default useCurrencyInfo;
