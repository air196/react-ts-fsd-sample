import { useState, useCallback } from 'react';
import type { AxiosResponse, AxiosError } from 'axios';


export type AxiosRequestResult<TData, TParams extends unknown[], TError> = [
    result: TData | undefined,
    loading: boolean,
    error: TError | undefined,
    execute: (...args: TParams) => Promise<TData | undefined>
];

export function useGetRequestResult<TData, TParams extends unknown[] = [], TError = AxiosError>(
    apiFunc: (...args: TParams) => Promise<AxiosResponse<TData>>
): AxiosRequestResult<TData, TParams, TError> {
    const [result, setResult] = useState<TData | undefined>(undefined);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<TError | undefined>(undefined);

    const execute = useCallback(
        async (...args: TParams): Promise<TData | undefined> => {
            setLoading(true);
            setError(undefined);

            try {
                const response = await apiFunc(...args);
                setResult(response.data);
                return response.data;
            } catch (err) {
                setError(err as TError);
                setResult(undefined);
                return undefined;
            } finally {
                setLoading(false);
            }
        },
        [apiFunc]
    );

    return [result, loading, error, execute];
}