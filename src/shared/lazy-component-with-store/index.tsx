import { lazy, useState, type ComponentType } from 'react';

interface LazyStoreOptions {
    recreateOnMount?: boolean;
}

export function lazyComponentWithStore<
    TStore,
    TProps extends { store: TStore } = { store: TStore }
>(
    loadComponent: () => Promise<ComponentType<TProps>>,
    loadStore: () => Promise<new () => TStore>,
    options: LazyStoreOptions = {}
) {
    const { recreateOnMount = false } = options;

    return lazy(async () => {
        const [Component, StoreClass] = await Promise.all([
            loadComponent(),
            loadStore(),
        ]);

        if (recreateOnMount) {
            return {
                default: (props: Omit<TProps, 'store'>) => {
                    const [store] = useState(() => new StoreClass());
                    return <Component {...(props as TProps)} store={store} />;
                },
            };
        }

        const store = new StoreClass();

        return {
            default: (props: Omit<TProps, 'store'>) => (
                <Component {...(props as TProps)} store={store} />
            ),
        };
    });
}