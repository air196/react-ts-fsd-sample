import { useEffect, useRef } from 'react';
import { observer } from 'mobx-react-lite';

import dayjs from 'dayjs';
import { apiDateFormat, displayDateFormat } from '../../shared/dayjs';

import { Form, Button, DatePicker, Table, Input, Select, Typography } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

import { EmployeesStore } from '../../entities/employees-departments/stores/employees';

import type { Employee } from '../../entities/employees-departments';

import { AddEmployeeModal } from '../../entities/employees-departments/ui/employees/add-employee-modal';

import { showErrorMessage } from '../../shared/alerts';

import Header from '../../widgets/header';

import './index.scss';


export const EmployeesPage = observer(({ store }: { store: EmployeesStore }) => {

    const { Title } = Typography;

    useEffect(() => {
        store.updateDepartments();
        store.updateEmployees();
    }, []);

    const tempDepartmentsIdsRef = useRef(store.employeesFilter.departments);

    useEffect(() => {
        if (!store.departmentsLoadingError)
            return;
        showErrorMessage(`При загрузке отделов произошла ошибка: ${store.departmentsLoadingError.message ?? ''}`);
    }, [store.departmentsLoadingError]);

    useEffect(() => {
        if (!store.employeesLoadingError)
            return;
        showErrorMessage(`При загрузке сотрудников произошла ошибка: ${store.employeesLoadingError.message ?? ''}`);
    }, [store.employeesLoadingError]);

    useEffect(() => {
        if (!store.employeesRemovingError)
            return;
        showErrorMessage(`При удалении сотрудников произошла ошибка: ${store.employeesRemovingError.message ?? ''}`);
    }, [store.employeesRemovingError]);

    return <>
        <title>Сотрудники</title>
        <Header />
        <div id='employees-page' className='page'>
            <div className='page-content'>

                <Title level={1}>Сотрудники</Title>

                <AddEmployeeModal store={store} />

                <Form id='employees-filter-form'>
                    <Title level={2}>Параметры</Title>
                    <Form.Item label='ФИО'>
                        <Input
                            id='employees-filter-form-fio'
                            type='text'
                            key={store.employeesFilter.searchByFio ?? ''}
                            defaultValue={store.employeesFilter.searchByFio ?? ''}
                            allowClear
                            placeholder='Не указано'
                            onBlur={e => store.employeesFilter.searchByFio = e.target.value ?? ''}
                        />
                    </Form.Item>
                    <Form.Item label='Дата рождения'>
                        <DatePicker.RangePicker
                            id='employees-filter-form-birth-date'
                            key={`date-range-picker-${store.employeesFilter.birthDate?.start ?? 'unset'}-${store.employeesFilter.birthDate?.end ?? 'unset'}`}
                            defaultValue={[
                                store.employeesFilter.birthDate?.start ? dayjs(store.employeesFilter.birthDate.start, apiDateFormat) : undefined,
                                store.employeesFilter.birthDate?.end ? dayjs(store.employeesFilter.birthDate.end, apiDateFormat) : undefined
                            ]}
                            mode={['date', 'date']}
                            allowClear
                            allowEmpty
                            format={val => val.format(displayDateFormat)}
                            onChange={dates => store.employeesFilter.birthDate = !dates ? undefined : {
                                start: dates[0] ? dates[0].format(apiDateFormat) : undefined,
                                end: dates[1] ? dates[1].format(apiDateFormat) : undefined
                            }}
                            disabledDate={date => date > dayjs()}
                        />
                    </Form.Item>
                    <Form.Item label='Дата приема'>
                        <DatePicker.RangePicker
                            id='employees-filter-form-hire-date'
                            key={`date-range-picker-${store.employeesFilter.hireDate?.start ?? 'unset'}-${store.employeesFilter.hireDate?.end ?? 'unset'}`}
                            defaultValue={[
                                store.employeesFilter.hireDate?.start ? dayjs(store.employeesFilter.hireDate.start, apiDateFormat) : undefined,
                                store.employeesFilter.hireDate?.end ? dayjs(store.employeesFilter.hireDate.end, apiDateFormat) : undefined
                            ]}
                            mode={['date', 'date']}
                            allowClear
                            allowEmpty
                            format={val => val.format(displayDateFormat)}
                            onChange={dates => {
                                store.employeesFilter.hireDate = !dates ? undefined : {
                                    start: dates[0] ? dates[0].format(apiDateFormat) : undefined,
                                    end: dates[1] ? dates[1].format(apiDateFormat) : undefined
                                }
                            }}
                            disabledDate={date => date > dayjs()}
                        />
                    </Form.Item>
                    <Form.Item label='Отделы'>
                        <Select
                            id='employees-filter-form-departments'
                            key={store.employeesFilter.departments?.join('/') ?? 'empty'}
                            defaultValue={store.employeesFilter.departments}
                            options={store.departments?.data.map(d => { return { value: d.id, label: d.name } }) ?? []}
                            mode='multiple'
                            allowClear
                            placeholder='Не указаны'
                            showSearch={{ optionFilterProp: 'label' }}
                            loading={store.departmentsLoading}
                            onChange={ids => tempDepartmentsIdsRef.current = ids}
                            onBlur={() => store.employeesFilter.departments = tempDepartmentsIdsRef.current}
                        />
                    </Form.Item>
                    <Form.Item>
                        <div id='employees-filter-form-buttons'>
                            <Button
                                id='employees-filter-form-button-update'
                                type='primary'
                                onClick={async () => await store.updateEmployees()}
                            >Обновить</Button>
                            <Button
                                id='employees-filter-form-button-reset'
                                type='default'
                                onClick={async () => {
                                    store.resetEmployeesFilter();
                                    await store.updateEmployees();
                                }}
                            >Сбросить</Button>
                        </div>
                    </Form.Item>
                </Form>

                <Table
                    id='employees-table'
                    rowKey={EmployeesStore.EmployeeKeyFieldName}
                    dataSource={store.employees?.data ?? []}
                    loading={store.employeesLoading || store.employeesRemoving}
                    pagination={{
                        total: store.employees?.totalCount ?? 0,
                        showTotal: () =>  `Всего: ${store.employees?.totalCount ?? 0}`,
                        pageSizeOptions: [EmployeesStore.DefaultEmployeesPageSize],
                        placement: ['bottomCenter'],
                        onChange: async (pageNumber, pageSize) => {
                            store.employeesFilter.pagination = {
                                pageSize: pageSize,
                                pageNumber: pageNumber
                            };
                            await store.updateEmployees();
                        }
                    }}
                    columns={[
                        {
                            title: 'ФИО',
                            render: (row: Employee) => row.fio
                        },
                        {
                            title: 'Дата рождения',
                            render: (row: Employee) => dayjs(row.birthDate, apiDateFormat).format(displayDateFormat)
                        },
                        {
                            title: 'Дата приема',
                            render: (row: Employee) => dayjs(row.hireDate, apiDateFormat).format(displayDateFormat)
                        },
                        {
                            title: 'Зарплата',
                            render: (row: Employee) => EmployeesStore.ConvertToRub(row.salary)
                        },
                        {
                            title: 'Отдел',
                            render: (row: Employee) => row.department?.name
                        },
                        {
                            title: 'Удалить',
                            render: (row: Employee) => <Button
                                className='employee-remove-button'
                                icon={<DeleteOutlined />}
                                onClick={async () => {
                                    await store.removeEmployees({ids: [row.id]})
                                    .then(async () => await store.updateEmployees());
                                }}
                            />
                        }
                    ]}
                />

                <Button
                    id='add-employee-show-modal-button'
                    onClick={store.showAddEmployeeModal}
                >Добавить</Button>
                
            </div>
        </div>
    </>
});