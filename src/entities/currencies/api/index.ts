import type { CurrenciesFilter, CurrenciesResult } from '../models';

import axiosInstance from '../../../shared/axios';


const urlPrefix = '/currencies';

export async function getCurrencyValues(filter: CurrenciesFilter) {
    return await axiosInstance.post<CurrenciesResult>(`${urlPrefix}/get_currency_values`, filter);
}