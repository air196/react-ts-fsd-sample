import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';

import { Form, Button, Table, Input, Typography } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

import { DepartmentsStore } from '../../entities/employees-departments/stores/departments';

import type { Department } from '../../entities/employees-departments';

import { AddDepartmentModal } from '../../entities/employees-departments/ui/departments/add-department-modal';

import { showErrorMessage, showSuccessMessage } from '../../shared/alerts';

import Header from '../../widgets/header';

import './index.scss';


export const DepartmentsPage = observer(({ store }: { store: DepartmentsStore }) => {

    const { Title } = Typography;

    useEffect(() => {
        if (store.departmentsLoadingError)
            showErrorMessage(`При загрузке отделов произошла ошибка: ${store.departmentsLoadingError.message ?? ''}`);
    }, [store.departmentsLoadingError]);

    return <>
        <title>Отделы</title>
        <Header />
        <div id='departments-page' className='page'>
            <div className='page-content'>

                <Title level={1}>Отделы</Title>

                <AddDepartmentModal store={store} />

                <Form id='departments-filter-form'>
                    <Title level={2}>Параметры</Title>
                    <Form.Item label='Наименование'>
                        <Input
                            id='departments-filter-form-name-input'
                            type='text'
                            key={store.departmentsFilter.searchByName ?? ''}
                            defaultValue={store.departmentsFilter.searchByName ?? ''}
                            allowClear
                            placeholder='Не указано'
                            onBlur={e => store.departmentsFilter.searchByName = e.target.value ?? ''}
                        />
                    </Form.Item>
                    <Form.Item>
                        <div className='filter-form-buttons-container'>
                            <Button
                                id='departments-filter-form-update-button'
                                type='primary'
                                onClick={async () => await store.updateDepartments()}
                            >Обновить</Button>
                            <Button
                                id='departments-filter-form-reset-button'
                                type='default'
                                onClick={async () => {
                                    store.resetDepartmentsFilter();
                                    await store.updateDepartments();
                                }}
                            >Сбросить</Button>
                        </div>
                    </Form.Item>
                </Form>

                <Table
                    id='departments-table'
                    rowKey={DepartmentsStore.DepartmentKeyFieldName}
                    dataSource={store.departments?.data ?? []}
                    loading={store.departmentsLoading || store.departmentsRemoving}
                    pagination={{
                        total: store.departments?.totalCount ?? 0,
                        showTotal: () =>  `Всего: ${store.departments?.totalCount ?? 0}`,
                        pageSizeOptions: [DepartmentsStore.DefaultDepartmentsPageSize],
                        placement: ['bottomCenter'],
                        onChange: async (pageNumber, pageSize) => {
                            store.departmentsFilter.pagination = {
                                pageSize: pageSize,
                                pageNumber: pageNumber
                            };
                            await store.updateDepartments();
                        }
                    }}
                    columns={[
                        {
                            title: 'Наименование',
                            render: (row: Department) => row.name
                        },
                        {
                            title: 'Удалить',
                            render: (row: Department) => <Button
                                className='table-row-remove-button'
                                icon={<DeleteOutlined />}
                                onClick={async () =>
                                    await store.removeDepartments({ids: [row.id]})
                                    .then(async () => {
                                        if (!store.departmentsRemovingError)
                                        {
                                            showSuccessMessage(`Отдел "${row.name}" удалён`, '');
                                            await store.updateDepartments();
                                        }
                                        else
                                            showErrorMessage(`При удалении отдела произошла ошибка: ${store.departmentsRemovingError.message ?? ''}`);
                                    })
                                }
                            />
                        }
                    ]}
                />

                <Button
                    id='add-department-show-modal-button'
                    onClick={store.showAddDepartmentModal}
                >Добавить</Button>
                
            </div>
        </div>
    </>
});


export default DepartmentsPage;