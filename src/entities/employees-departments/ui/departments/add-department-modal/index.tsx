import { observer } from 'mobx-react-lite';

import { DepartmentsStore } from '../../../stores/departments';

import { Modal, Form, Input, Button } from 'antd';

import { showErrorMessage, showSuccessMessage } from '../../../../../shared/alerts';

import './index.scss';


export const AddDepartmentModal = observer(({ store }: { store: DepartmentsStore }) => {

    return <Modal
        title='Добавить отдел'
        closable
        footer={null}
        open={store.addDepartmentModalVisible}
        onCancel={store.hideAddDepartmentModal}
    >
        <Form id='add-department-form'>
            <Form.Item label='Наименование'>
                <Input
                    id='add-department-form-name-input'
                    type='text'
                    allowClear
                    placeholder='Не указано'
                    value={store.addDepartmentModalData.name}
                    onChange={e => store.addDepartmentModalData.name = e.target.value}
                />
            </Form.Item>
            <Button
                id='add-department-form-add-button'
                onClick={async () =>
                    await store.addDepartment()
                    .then(() => {
                        if (!store.departmentAddingError)
                            showSuccessMessage('Отдел добавлен', '');
                        else
                            showErrorMessage(`При добавления отдела произошла ошибка: ${store.departmentAddingError.message ?? ''}`);
                    })
                }
                loading={store.departmentAdding}
                disabled={!store.addDepartmentModalDataValid}
            >Добавить</Button>
        </Form>
    </Modal>
});