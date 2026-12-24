export const downloadBlob = (blob: Blob, filename: string): void => {
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    // Небольшая задержка перед очисткой помогает в некоторых браузерах (например, Safari/Firefox) не оборвать загрузку крупных файлов до её старта
    setTimeout(() => {
        window.URL.revokeObjectURL(url);
    }, 100);
};