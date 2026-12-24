import type { EntitiesIds } from '../../../common/models';
import type { DepartmentsFilter, Employee, EmployeesFilter, EmployeeToAdd } from '../../models';
import type { NullableFields } from '../../../../shared/nullable-fields-type';

import { addEmployee, getDepartments, getEmployees, exportEmployees, removeEmployees } from '../../api';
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


    private _exporEmployees = new AxiosRequestResult(exportEmployees, true);

    get exportedEmployeesFileData() {
        return this._exporEmployees.result;
    }

    get exportedEmployeesFileName() {
        if (!this._exporEmployees.result)
            return undefined;
        const defaultFilename = 'default.xlsx';
        if (!this._exporEmployees.headers)
            return defaultFilename;
        const dispHeaderName = 'Content-Disposition';
        const disp = this._exporEmployees.headers[dispHeaderName] ?? this._exporEmployees.headers[dispHeaderName.toLowerCase()] ?? undefined;
        if (!disp)
            return defaultFilename;
        const utf8Match = disp.match(/filename\*=UTF-8''([^;]+)/i);
        const asciiMatch = disp.match(/filename="?([^";]+)"?/i);
        if (utf8Match?.[1]) {
            return decodeURIComponent(utf8Match[1]);
        } else if (asciiMatch?.[1]) {
            return asciiMatch[1];
        }
        return defaultFilename;
    }
    
    get employeesExporting() {
        return this._exporEmployees.loading;
    }
    
    get employeesExportingError() {
        return this._exporEmployees.error;
    }

    async exportEmployees() {
        await this._exporEmployees.execute(this.employeesFilter);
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


    private _addEmployee = new AxiosRequestResult(addEmployee);

    private static get _addEmployeeModalDefaultData(): NullableFields<EmployeeToAdd> {
        return {
            fio: undefined,
            birthDate: undefined,
            departmentId: undefined,
            salary: undefined
        }
    };

    addEmployeeModalData: NullableFields<EmployeeToAdd> = EmployeesStore._addEmployeeModalDefaultData;

    resetAddEmployeeModalData() {
        this.addEmployeeModalData = EmployeesStore._addEmployeeModalDefaultData;
    }

    get addEmployeeModalDataValid() {
        return (this.addEmployeeModalData.fio?.length ?? 0) > 0
            && this.addEmployeeModalData.birthDate !== undefined //TODO: сравнить с текущей датой
            && this.addEmployeeModalData.departmentId !== undefined
            && this.addEmployeeModalData.salary !== undefined;
    }

    private _addEmployeeModalVisible = false;

    get addEmployeeModalVisible() { return this._addEmployeeModalVisible; }

    showAddEmployeeModal() {
        this._addEmployeeModalVisible = true;
    }

    hideAddEmployeeModal() {
        this._addEmployeeModalVisible = false;
    }

    get employeeAdding() {
        return this._addEmployee.loading;
    }

    get employeeAddingError() {
        return this._addEmployee.error;
    }

    async addEmployee() {
        if (!this.addEmployeeModalDataValid)
            throw new Error('Данные сотрудника указаны некорректно');
        await this._addEmployee.execute({
            fio: this.addEmployeeModalData.fio!,
            birthDate: this.addEmployeeModalData.birthDate!,
            departmentId: this.addEmployeeModalData.departmentId!,
            salary: this.addEmployeeModalData.salary!
        })
        .then(async () => {
            if (this._addEmployee.error)
                return;
            this._addEmployeeModalVisible = false;
            this.resetAddEmployeeModalData();
            await this.updateEmployees();
        });
    }


    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        this.updateDepartments();
        this.updateEmployees();
    }
}