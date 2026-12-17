import { Dayjs } from 'dayjs';


export type Currency = {
    code: string
    value: number
    date: string
}

export type CurrenciesFilter = {
    code: string
    dateFrom: string
    dateTo: string
}

export type CurrenciesResult = {
    results: Currency[]
}