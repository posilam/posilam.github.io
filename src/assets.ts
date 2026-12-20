export const asset = (file: string) => new URL(`${import.meta.env.BASE_URL}assets/${file}`, document.baseURI).href;
