// scraper/scrapeLibgen.ts
import axios from 'axios';
import * as cheerio from 'cheerio';


// Define the type for the book object
interface Book {
    title: string;
    author: string;
    link: string;
    language: string;
    size: string;
    format: string;
}

export const scrapeLibgen = async (searchQuery: string): Promise<Book[]> => {
  try {
    // Encode the search query
    const query = encodeURIComponent(searchQuery);
    console.log("QUERRRYRY", query);
    const url = `https://libgen.is/search.php?req=${query}`;

    // Fetch the HTML of the search results page
    const { data: html } = await axios.get(url);

    // Load the HTML using cheerio
    const $ = cheerio.load(html);

    // Extract book details
    const books: Book[] = [];
    $('table.c tr:has(td)').each((_, element) => {
      const title = $(element).find('td:nth-child(3) a').first().text().trim();
      const author = $(element).find('td:nth-child(2)').text().trim();
      const link = $(element).find('td:nth-child(3) a').first().attr('href') || '';
      const language = $(element).find('td:nth-child(7)').text().trim();
      const size = $(element).find('td:nth-child(8)').text().trim();
      const format = $(element).find('td:nth-child(9)').text().trim();

      if (title && author && link && (language.includes("Spanish") || language.includes("English")) && size && format.includes("epub")) {
        books.push({ title, author, link, language, size, format });
      }
    });

    return books;
  } catch (error) {
    console.error('Error scraping Library Genesis:', error);
    return [];
  }
};

