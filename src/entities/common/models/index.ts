export type Pagination = {
    pageNumber: number
    pageSize: number
}

export type PaginatedResult<T> = {
    data: T[]
    totalCount: number
}

export type OptionalDatesRange = {
    start?: string
    end?: string
}

export type EntitiesIds = {
    ids: number[]
}