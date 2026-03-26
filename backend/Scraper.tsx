import axios from 'axios';
import * as cheerio from 'cheerio';

export async function ScrapeSearch(term: string) { 
    console.log("SCRAPESEARCH!!!", term)

    const url =  `https://libgen.gs/index.php?req=${encodeURIComponent(term)}`;
    const { data: html } = await axios.get(url);
    const $ = cheerio.load(html);
    const tbody = $('tbody');
     const results: string[][] = [];

    tbody.find('tr').each((index: number, element: CheerioElement) => {
        const cells = $(element).find('td');
        const rowData = cells.map((i, cell) => $(cell).text().trim()).get();
        results.push(rowData);
    });
    console.log(results)
        
    return results;    
}