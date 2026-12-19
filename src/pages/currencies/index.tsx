import { useEffect, useState } from 'react';

import dayjs from 'dayjs';
import { apiDateFormat, displayDateFormat } from '../../shared/dayjs';

import { Form, Select, Button, DatePicker, Typography } from 'antd';

import { type CurrenciesFilter } from '../../entities/currencies';

import { getCurrencyValues } from '../../entities/currencies';
import { useGetAxiosRequestResult } from '../../shared/axios-result';

import { showErrorMessage } from '../../shared/alerts';

import Header from '../../widgets/header';

import './index.scss';


export const CurrenciesPage = () => {

    const { Title } = Typography;

    const defaultFilter: CurrenciesFilter = {
        code: 'USD',
        dateFrom: dayjs().add(-7, 'day').format(apiDateFormat),
        dateTo: dayjs().format(apiDateFormat)
    };

    const [curCode, setCurCode] = useState(defaultFilter.code);
    const [beginDate, setBeginDate] = useState(defaultFilter.dateFrom);
    const [endDate, setEndDate] = useState(defaultFilter.dateTo);

    const [filter, setFilter] = useState<CurrenciesFilter | undefined>(undefined);

    function getCurrentFilter() {
        return {
            code: curCode,
            dateFrom: beginDate,
            dateTo: endDate
        } as CurrenciesFilter;
    };

    function updateFilter() {
        setFilter(getCurrentFilter());
    };

    const currencies = useGetAxiosRequestResult(getCurrencyValues);

    useEffect(() => {
        if (!filter)
            return;
        currencies.execute(filter);
    }, [filter]);

    useEffect(() => {
        if (!currencies.error)
            return;
        showErrorMessage(`При загрузке произошла ошибка: ${currencies.error?.message ?? ''}`);
    }, [currencies.error]);

    return <>
        <title>Курсы валют</title>
        <Header />
        <div id='currencies-page' className='page'>
            <div className='page-content'>

                <Title level={1}>Курсы валют</Title>

                <Form id='currencies-filter-form'>
                    <Title level={2}>Параметры</Title>
                    <Form.Item label='Валюта'>
                        <Select
                            id='currencies-filter-form-code-select'
                            key={`cur-selected-${curCode}`}
                            options={[
                                { label: 'Доллар, $', value: 'USD' },
                                { label: 'Евро, €', value: 'EUR' },
                                { label: 'Юань, ¥', value: 'CNY' },
                            ]}
                            defaultValue={curCode}
                            onChange={val => setCurCode(val)}
                        />
                    </Form.Item>
                    <Form.Item label='Даты'>
                        <DatePicker.RangePicker
                            id='currencies-filter-form-dates-picker'
                            key={`date-range-picker-${beginDate}-${endDate}`}
                            defaultValue={[dayjs(beginDate, apiDateFormat), dayjs(endDate, apiDateFormat)]}
                            mode={['date', 'date']}
                            allowClear={false}
                            allowEmpty={false}
                            format={(val) => {return val.format(displayDateFormat)}}
                            onChange={(dates) => {
                                if(!dates?.[0] || !dates[1])
                                    return;
                                setBeginDate(dates[0].format(apiDateFormat));
                                setEndDate(dates[1].format(apiDateFormat));
                            }}
                            disabledDate={(date) =>  date > dayjs()}
                        />
                    </Form.Item>
                        <Button
                            id='currencies-filter-form-update-button'
                            loading={currencies.loading}
                            onClick={updateFilter}
                        >Обновить</Button>
                </Form>

                {currencies.result?.results && <>
                    <div id='currencies-table'>
                    {
                        currencies.result.results.map(cur => <div className='currencies-table-column'>
                            <div className='currencies-table-cell'>{dayjs(cur.date, apiDateFormat).format(displayDateFormat)}</div>
                            <div className='currencies-table-cell'>{cur.value}</div>
                        </div>
                        )
                    }
                    </div>
                </>}
                
            </div>
        </div>
    </>
}


export default CurrenciesPage;