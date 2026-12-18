import { useEffect, useRef } from 'react';
import { observer } from 'mobx-react-lite';
import { EmployeesStore } from '../../../stores/employees';
import { showErrorMessage, showSuccessMessage } from '../../../../../shared/alerts';
import { Modal, Form, Input, InputNumber, DatePicker, Select, Button } from 'antd';
import { apiDateFormat, displayDateFormat } from '../../../../../shared/dayjs';
import dayjs from 'dayjs';

import './index.scss';


export const AddEmployeeModal = observer(({ store }: { store: EmployeesStore }) => {

    const salaryRef = useRef(store.addEmployeeModalData.salary);

    useEffect(() => {
        if (!store.employeeAddingError)
            return;
        showErrorMessage(`При добавления сотрудника произошла ошибка: ${store.employeeAddingError.message ?? ''}`);
    }, [store.employeeAddingError]);

    return <Modal
        title='Добавить сотрудника'
        closable
        footer={null}
        open={store.addEmployeeModalVisible}
        onCancel={store.hideAddEmployeeModal}
    >
        <Form id='add-employee-form'>
            <Form.Item label='ФИО'>
                <Input
                    id='add-employee-form-fio'
                    type='text'
                    key={store.addEmployeeModalData.fio ?? ''}
                    defaultValue={store.addEmployeeModalData.fio ?? ''}
                    allowClear
                    placeholder='Не указано'
                    onBlur={e => store.addEmployeeModalData.fio = e.target.value ?? ''}
                />
            </Form.Item>
            <Form.Item label='Дата рождения'>
                <DatePicker
                    id='add-employee-form-birth-date'
                    key={`date-range-picker-${store.addEmployeeModalData.birthDate ?? 'unset'}`}
                    defaultValue={store.addEmployeeModalData.birthDate ? dayjs(store.addEmployeeModalData.birthDate, apiDateFormat) : undefined}
                    mode={'date'}
                    allowClear
                    format={val => val.format(displayDateFormat)}
                    onChange={date => store.addEmployeeModalData.birthDate = !date ? undefined : date.format(apiDateFormat)}
                    disabledDate={date => date > dayjs()}
                />
            </Form.Item>
            <Form.Item label='Отдел'>
                <Select
                    id='add-employee-form-department'
                    key={store.addEmployeeModalData.departmentId ?? 'empty'}
                    defaultValue={store.addEmployeeModalData.departmentId}
                    options={store.departments?.data.map(d => { return { value: d.id, label: d.name } }) ?? []}
                    allowClear
                    placeholder='Не указан'
                    showSearch={{ optionFilterProp: 'label' }}
                    loading={store.departmentsLoading}
                    onChange={id => store.addEmployeeModalData.departmentId = id}
                />
            </Form.Item>
            <Form.Item label='Зарплата'>
                <InputNumber
                    id='add-employee-form-salary'
                    key={store.addEmployeeModalData.salary ?? 'empty'}
                    defaultValue={store.addEmployeeModalData.salary ?? undefined}
                    min={0}
                    step={1}
                    allowClear
                    onChange={val => salaryRef.current = val ?? undefined}
                    onBlur={() => store.addEmployeeModalData.salary = salaryRef.current}
                    formatter={val => val ? EmployeesStore.ConvertToRub(val) : ''}
                    style={{width: '100%'}}
                />
            </Form.Item>
            <Button
                id='add-employee-form-button-add'
                onClick={async () => await store.addEmployee()
                    .then(() => showSuccessMessage('Сотрудник добавлен', ''))
                }
                loading={store.employeeAdding}
                disabled={!store.addEmployeeModalDataValid}
            >Добавить</Button>
        </Form>
    </Modal>
});