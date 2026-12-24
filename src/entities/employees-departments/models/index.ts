import type { Pagination, OptionalDatesRange } from '../../common/models';


export type Department = {
    id: number
    name: string

    employees?: Employee[]
}

export type DepartmentToAdd = {
    name: string
}

export type DepartmentsFilter = {
    searchByName?: string
    pagination?: Pagination
}

export type Employee = {
    id: number
    fio: string
    birthDate: string
    hireDate: string
    departmentId: number
    salary: number

    department?: Department
}

export type EmployeeToAdd = {
    fio: string
    birthDate: string
    departmentId: number
    salary: number
}

export type EmployeesExportFilter = {
    searchByFio?: string
    birthDate?: OptionalDatesRange
    hireDate?: OptionalDatesRange
    departments?: number[]
}

export type EmployeesFilter = EmployeesExportFilter & {
    pagination: Pagination
}