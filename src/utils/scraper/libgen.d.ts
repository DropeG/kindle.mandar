interface Book {
    title: string;
    author: string;
    link: string;
    language: string;
    size: string;
    format: string;
}
export declare const scrapeLibgen: (searchQuery: string) => Promise<Book[]>;
export {};
