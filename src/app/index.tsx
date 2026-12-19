import { ConfigProvider } from 'antd';
import locale from 'antd/locale/ru_RU';

import { Routing } from './routing'

import './styles/index.scss';


export const App = () => {
    return <ConfigProvider
        locale={locale}
        theme={{
            token: {
                colorPrimary: '#888'
            }
        }}
    >
        <Routing />
    </ConfigProvider>
}