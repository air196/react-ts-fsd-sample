import { lazy, useState, type ComponentType } from 'react';

export function lazyComponentWithStore<
    TStore,
    TProps extends { store: TStore } = { store: TStore }
>(
    loadComponent: () => Promise<ComponentType<TProps>>,
    loadStore: () => Promise<new () => TStore>,
) {
    return lazy(async () => {
        const [Component, StoreClass] = await Promise.all([
            loadComponent(),
            loadStore(),
        ]);

        return {
            default: (props: Omit<TProps, 'store'>) => {
                const [store] = useState(() => new StoreClass());
                return <Component {...(props as TProps)} store={store} />;
            }
        };
    });
}