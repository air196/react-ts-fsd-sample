import type { EntitiesIds } from '../../../common/models';
import type { DepartmentsFilter, Department, DepartmentToAdd } from '../../models';
import type { NullableFields } from '../../../../shared/nullable-fields-type';

import { getDepartments, addDepartment, removeDepartments } from '../../api';
import { AxiosRequestResult } from '../../../../shared/axios-result';

import { makeAutoObservable } from 'mobx';


type DepartmentFields = keyof Department;

export class DepartmentsStore {
    static get DepartmentKeyFieldName(): DepartmentFields {
        return 'id';
    }


    static get DefaultDepartmentsPageSize() { return 10; }

    private static get _defaultDepartmentsFilter(): DepartmentsFilter {
        return {
            searchByName: undefined,
            pagination: {
                pageNumber: 1,
                pageSize: DepartmentsStore.DefaultDepartmentsPageSize
            }
        }
    };

    departmentsFilter: DepartmentsFilter = DepartmentsStore._defaultDepartmentsFilter;


    private _departments = new AxiosRequestResult(getDepartments, true);

    get departments() {
        return this._departments.result;
    }
    
    get departmentsLoading() {
        return this._departments.loading;
    }
    
    get departmentsLoadingError() {
        return this._departments.error;
    }

    resetDepartmentsFilter() {
        this.departmentsFilter = DepartmentsStore._defaultDepartmentsFilter;
    }

    async updateDepartments() {
        await this._departments.execute(this.departmentsFilter);
    }


    private _removeDepartments = new AxiosRequestResult(removeDepartments, true);

    get departmentsRemoving() {
        return this._removeDepartments.loading;
    }

    get departmentsRemovingError() {
        return this._removeDepartments.error;
    }

    async removeDepartments(ids: EntitiesIds) {
        await this._removeDepartments.execute(ids);
    }


    private _addDepartment = new AxiosRequestResult(addDepartment);

    private static get _addDepartmentModalDefaultData(): NullableFields<DepartmentToAdd> {
        return {
            name: undefined
        }
    };

    addDepartmentModalData: NullableFields<DepartmentToAdd> = DepartmentsStore._addDepartmentModalDefaultData;

    resetAddDepartmentModalData() {
        this.addDepartmentModalData = DepartmentsStore._addDepartmentModalDefaultData;
    }

    get addDepartmentModalDataValid() {
        return (this.addDepartmentModalData.name?.length ?? 0) > 0;
    }

    private _addDepartmentModalVisible = false;

    get addDepartmentModalVisible() { return this._addDepartmentModalVisible; }

    showAddDepartmentModal() {
        this._addDepartmentModalVisible = true;
    }

    hideAddDepartmentModal() {
        this._addDepartmentModalVisible = false;
    }

    get departmentAdding() {
        return this._addDepartment.loading;
    }

    get departmentAddingError() {
        return this._addDepartment.error;
    }

    async addDepartment() {
        if (!this.addDepartmentModalDataValid)
            throw new Error('Данные сотрудника указаны некорректно');
        await this._addDepartment.execute({
            name: this.addDepartmentModalData.name!
        })
        .then(async () => {
            if (this._addDepartment.error)
                return;
            this._addDepartmentModalVisible = false;
            this.resetAddDepartmentModalData();
            await this.updateDepartments();
        });
    }


    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        this.updateDepartments();
    }
}