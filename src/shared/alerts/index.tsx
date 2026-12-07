import { notification } from 'antd';
import type { NotificationPlacement } from 'antd/es/notification/interface';

import { CopyOutlined } from '@ant-design/icons';


export function showSuccessMessage(message: string, title: string, duration: number = 3, placement: NotificationPlacement = 'top') {
    return notification.success({
        title: title,
        description: message,
        duration: duration,
        placement: placement,
        closable: true
    });
}

export function showErrorMessage(message: string, title: string = 'Ошибка', duration: number = 6, placement: NotificationPlacement = 'top') {
    return notification.error({
        title: title,
        description: message,
        duration: duration,
        placement: placement,
        closable: true,
        closeIcon: <CopyOutlined onClick={() => navigator.clipboard.writeText(message)} />
    });
}

export function showWarningMessage(message: string, title: string = 'Предупреждение', duration: number = 6, placement: NotificationPlacement = 'top') {
    return notification.warning({
        title: title,
        description: message,
        duration: duration,
        placement: placement,
        closable: true,
        closeIcon: <CopyOutlined onClick={() => navigator.clipboard.writeText(message)} />
    });
}