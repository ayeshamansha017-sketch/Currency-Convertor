import { useState, useEffect } from 'react'

function useCurrencyInfo(currency) {
    const [currencyInfo, setCurrencyInfo] = useState({})

    useEffect(() => {
        fetch(
            `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`
        )
            .then((res) => res.json())
            .then((res) => setCurrencyInfo(res[currency]))
    }, [currency])

    return currencyInfo
}

export default useCurrencyInfo