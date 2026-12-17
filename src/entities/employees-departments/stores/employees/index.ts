import type { EntitiesIds } from '../../../common/models';
import type { DepartmentsFilter, Employee, EmployeesFilter } from '../../models';
import { getDepartments, getEmployees, removeEmployees } from '../../api';
import { AxiosRequestResult } from '../../../../shared/axios-result';
import { makeAutoObservable } from 'mobx';


type EmployeeFields = keyof Employee;

export class EmployeesStore {
    static get EmployeeKeyFieldName(): EmployeeFields {
        return 'id';
    }

    private static get RubCurrencyFormatter(): Intl.NumberFormat {
        return new Intl.NumberFormat('ru', {style: 'currency', currency: 'RUB', maximumFractionDigits: 0});
    }

    static ConvertToRub(value: number) {
        return EmployeesStore.RubCurrencyFormatter.format(value);
    }


    private static get _departmentsFilter(): DepartmentsFilter {
        return {
            searchByName: undefined,
            pagination: undefined
        };
    }

    static get DefaultEmployeesPageSize() { return 10; }

    private static get _defaultEmployeesFilter(): EmployeesFilter {
        return {
            pagination: {
                pageNumber: 1,
                pageSize: EmployeesStore.DefaultEmployeesPageSize
            },
            searchByFio: undefined,
            birthDate: undefined,
            hireDate: undefined,
            departments: undefined
        }
    };

    employeesFilter: EmployeesFilter = EmployeesStore._defaultEmployeesFilter;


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

    async updateDepartments() {
        await this._departments.execute(EmployeesStore._departmentsFilter);
    }


    private _employees = new AxiosRequestResult(getEmployees, true);

    get employees() {
        return this._employees.result;
    }
    
    get employeesLoading() {
        return this._employees.loading;
    }
    
    get employeesLoadingError() {
        return this._employees.error;
    }

    resetEmployeesFilter() {
        this.employeesFilter = EmployeesStore._defaultEmployeesFilter;
    }

    async updateEmployees() {
        await this._employees.execute(this.employeesFilter);
    }


    private _removeEmployees = new AxiosRequestResult(removeEmployees, true);

    get employeesRemoving() {
        return this._removeEmployees.loading;
    }

    get employeesRemovingError() {
        return this._removeEmployees.error;
    }

    async removeEmployees(ids: EntitiesIds) {
        await this._removeEmployees.execute(ids);
    }

    constructor() {
        makeAutoObservable(this);
        //TODO: при необходимости сразу загрузить отделы и сотрудников
    }
}