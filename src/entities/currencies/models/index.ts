import { Dayjs } from 'dayjs';


export type Currency = {
    code: string
    value: number
    date: string
}

export type CurrenciesFilter = {
    code: string
    date_from: string
    date_to: string
}

export type CurrenciesResult = {
    results: Currency[]
}