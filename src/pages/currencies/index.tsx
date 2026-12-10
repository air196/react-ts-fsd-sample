import { useEffect, useState } from 'react';

import dayjs from 'dayjs';
import { apiDateFormat, displayDateFormat } from '../../shared/dayjs';

import { Form, Select, Button, DatePicker } from 'antd';

import { type CurrenciesFilter, getCurrencyValues } from '../../entities/currencies';

import { useGetRequestResult } from '../../shared/axios-result';

import { showErrorMessage } from '../../shared/alerts';

import Header from '../../widgets/header';

import './index.scss';


export default function CurrenciesPage() {

    const defaultFilter: CurrenciesFilter = {
        code: 'USD',
        date_from: dayjs().add(-7, 'day').format(apiDateFormat),
        date_to: dayjs().format(apiDateFormat)
    };

    const [curCode, setCurCode] = useState(defaultFilter.code);
    const [beginDate, setBeginDate] = useState(defaultFilter.date_from);
    const [endDate, setEndDate] = useState(defaultFilter.date_to);

    const [filter, setFilter] = useState<CurrenciesFilter | undefined>(undefined);

    function getCurrentFilter() {
        return {
            code: curCode,
            date_from: beginDate,
            date_to: endDate
        } as CurrenciesFilter;
    };

    function updateFilter() {
        setFilter(getCurrentFilter());
    };

    const [data, loading, error, fetchData] = useGetRequestResult(getCurrencyValues);

    useEffect(() => {
        if (!filter)
            return;
        fetchData(filter);
    }, [filter]);

    useEffect(() => {
        if (!error)
            return;
        showErrorMessage(`При загрузке произошла ошибка: ${error?.message ?? ''}`);
    }, [error]);

    return <>
        <title>Курсы валют</title>
        <Header />
        <div id='currencies-page' className='page'>
            <div className='page-content'>

                <h1>Курсы валют</h1>

                <Form id='currencies-filter-form'>
                    <h2>Параметры</h2>
                    <Form.Item label='Валюта'>
                        <Select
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
                            loading={loading}
                            onClick={updateFilter}
                        >Обновить</Button>
                </Form>

                {data?.results && <>
                    <div id='currencies-table'>
                    {
                        data?.results.map(cur => <div className='currencies-table-column'>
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