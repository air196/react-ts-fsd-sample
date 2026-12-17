export type { Employee, EmployeeToAdd, EmployeesFilter, Department, DepartmentToAdd, DepartmentsFilter } from './models';
export type { PaginatedResult, EntitiesIds as EntitiesToRemove } from '../common/models';
export { getDepartments, addDepartment, removeDepartments, getEmployees, addEmployee, removeEmployees } from './api';