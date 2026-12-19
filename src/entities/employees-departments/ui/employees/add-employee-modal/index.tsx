import { observer } from 'mobx-react-lite';

import { EmployeesStore } from '../../../stores/employees';

import { Modal, Form, Input, InputNumber, DatePicker, Select, Button } from 'antd';

import { showErrorMessage, showSuccessMessage } from '../../../../../shared/alerts';

import dayjs from 'dayjs';
import { apiDateFormat, displayDateFormat } from '../../../../../shared/dayjs';

import './index.scss';


export const AddEmployeeModal = observer(({ store }: { store: EmployeesStore }) => {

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
                    id='add-employee-form-fio-input'
                    type='text'
                    allowClear
                    placeholder='Не указано'
                    value={store.addEmployeeModalData.fio}
                    onChange={e => store.addEmployeeModalData.fio = e.target.value}
                />
            </Form.Item>
            <Form.Item label='Дата рождения'>
                <DatePicker
                    id='add-employee-form-birth-date-picker'
                    mode={'date'}
                    allowClear
                    format={val => val.format(displayDateFormat)}
                    value={store.addEmployeeModalData.birthDate ? dayjs(store.addEmployeeModalData.birthDate, apiDateFormat) : undefined}
                    onChange={date => store.addEmployeeModalData.birthDate = !date ? undefined : date.format(apiDateFormat)}
                    disabledDate={date => date > dayjs()}
                />
            </Form.Item>
            <Form.Item label='Отдел'>
                <Select
                    id='add-employee-form-department-select'
                    options={store.departments?.data.map(d => { return { value: d.id, label: d.name } }) ?? []}
                    allowClear
                    placeholder='Не указан'
                    showSearch={{ optionFilterProp: 'label' }}
                    loading={store.departmentsLoading}
                    value={store.addEmployeeModalData.departmentId}
                    onChange={id => store.addEmployeeModalData.departmentId = id}
                />
            </Form.Item>
            <Form.Item label='Зарплата'>
                <InputNumber
                    id='add-employee-form-salary-input'
                    min={0}
                    step={1}
                    allowClear
                    value={store.addEmployeeModalData.salary}
                    onChange={val => store.addEmployeeModalData.salary = val ?? undefined}
                    formatter={val => val ? EmployeesStore.ConvertToRub(val) : ''}
                    style={{width: '100%'}}
                />
            </Form.Item>
            <Button
                id='add-employee-form-add-button'
                onClick={async () =>
                    await store.addEmployee()
                    .then(() => {
                        if (!store.employeeAddingError)
                            showSuccessMessage('Сотрудник добавлен', '');
                        else
                            showErrorMessage(`При добавления сотрудника произошла ошибка: ${store.employeeAddingError.message ?? ''}`);
                    })
                }
                loading={store.employeeAdding}
                disabled={!store.addEmployeeModalDataValid}
            >Добавить</Button>
        </Form>
    </Modal>
});