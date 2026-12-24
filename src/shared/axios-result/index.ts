import { useState, useSyncExternalStore } from 'react';
import { makeAutoObservable, runInAction, type AnnotationsMap, type CreateObservableOptions } from 'mobx';

import { AxiosHeaders, type AxiosResponse, type AxiosError } from 'axios';

export type ResponseHeadersDict = Record<string, string>;


export class AxiosRequestResult<TData, TParams extends unknown[] = [], TError = AxiosError> {
    result: TData | undefined = undefined;
    headers: ResponseHeadersDict | undefined = undefined;
    loading: boolean = false;
    error: TError | undefined = undefined;

    private apiFunc: (...args: TParams) => Promise<AxiosResponse<TData>>;
    private isObservable: boolean;
    private listeners = new Set<() => void>();
    private version = 0;

    constructor(
        apiFunc: (...args: TParams) => Promise<AxiosResponse<TData>>,
        isObservable: boolean = false
    ) {
        this.apiFunc = apiFunc;
        this.isObservable = isObservable;

        if (this.isObservable) {
            makeAutoObservable(
                this,
                {
                    listeners: false,
                    version: false,
                    subscribe: false,
                    getSnapshot: false,
                } as AnnotationsMap<this, never>,
                {
                    autoBind: true,
                } as CreateObservableOptions
            );
        }
    }

    private getHeadersDict(rawHeaders: AxiosResponse['headers']): ResponseHeadersDict {
        if (rawHeaders instanceof AxiosHeaders) {
            return rawHeaders.toJSON(true) as ResponseHeadersDict;
        }
        return Object.fromEntries(
            Object.entries(rawHeaders).map(([key, val]) => [key.toLowerCase(), String(val)])
        );
    }

    private updateState(updater: () => void) {
        if (this.isObservable) {
            runInAction(updater);
        } else {
            updater();
        }

        this.version += 1;
        this.listeners.forEach((listener) => listener());
    }

    subscribe = (listener: () => void): (() => void) => {
        this.listeners.add(listener);
        return () => {
            this.listeners.delete(listener);
        };
    };

    getSnapshot = (): number => {
        return this.version;
    };

    execute = async (...args: TParams): Promise<TData | undefined> => {
        this.updateState(() => {
            this.loading = true;
            this.error = undefined;
        });

        try {
            const response = await this.apiFunc(...args);
            const normalizedHeaders = this.getHeadersDict(response.headers);

            this.updateState(() => {
                this.result = response.data;
                this.headers = normalizedHeaders;
            });

            return response.data;
        } catch (err) {
            this.updateState(() => {
                this.error = err as TError;
                this.result = undefined;
                this.headers = undefined;
            });
            return undefined;
        } finally {
            this.updateState(() => {
                this.loading = false;
            });
        }
    };

    reset = (): void => {
        this.updateState(() => {
            this.result = undefined;
            this.headers = undefined;
            this.loading = false;
            this.error = undefined;
        });
    };
}


export function useGetAxiosRequestResult<TData, TParams extends unknown[] = [], TError = AxiosError>(
    apiFunc: (...args: TParams) => Promise<AxiosResponse<TData>>
): AxiosRequestResult<TData, TParams, TError> {
    const [runner] = useState(() => new AxiosRequestResult<TData, TParams, TError>(apiFunc, false));

    useSyncExternalStore(runner.subscribe, runner.getSnapshot);

    return runner;
}