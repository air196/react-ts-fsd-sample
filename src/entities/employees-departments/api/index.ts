import type { DepartmentToAdd, Department, DepartmentsFilter, EmployeeToAdd, Employee, EmployeesFilter, EmployeesExportFilter } from '../models';
import type { PaginatedResult, EntitiesIds } from '../../common/models';

import axiosInstance from '../../../shared/axios';


const urlPrefix = '/employees';

export async function addDepartment(department: DepartmentToAdd) {
    return await axiosInstance.post<Department>(`${urlPrefix}/add_department`, department);
}

export async function getDepartments(filter: DepartmentsFilter) {
    return await axiosInstance.post<PaginatedResult<Department>>(`${urlPrefix}/get_departments`, filter);
}

export async function removeDepartments(departmentsToRemove: EntitiesIds) {
    return await axiosInstance.post(`${urlPrefix}/remove_departments`, departmentsToRemove);
}

export async function addEmployee(employee: EmployeeToAdd) {
    return await axiosInstance.post<Employee>(`${urlPrefix}/add_employee`, employee);
}

export async function getEmployees(filter: EmployeesFilter) {
    return await axiosInstance.post<PaginatedResult<Employee>>(`${urlPrefix}/get_employees`, filter);
}

export async function exportEmployees(filter: EmployeesExportFilter) {
    return await axiosInstance.post<Blob>(`${urlPrefix}/export_employees`, filter, { responseType: 'blob' });
}

export async function removeEmployees(employeesToRemove: EntitiesIds) {
    return await axiosInstance.post(`${urlPrefix}/remove_employees`, employeesToRemove);
}