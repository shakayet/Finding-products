# SerpApi Product Finder

This project is a simple API service that helps users find products available in their country using SerpApi (Google Shopping). Users can search for products and filter results by a maximum price.

## Features
- Search for products by keyword.
- Filter results by maximum price.
- Results are country-specific (currently set to Italy by default).
- Returns product title, price, source, direct link, and thumbnail (if available).

## How It Works
- The API uses SerpApi to fetch Google Shopping results.
- It extracts product information and filters by the user's maximum price.
- Only products available in the specified country are returned.

## Getting Started

### Prerequisites
- Node.js (v16 or higher recommended)
- A SerpApi API key ([get one here](https://serpapi.com/))

### Installation
1. Clone this repository:
   ```sh
   git clone https://github.com/shakayet/Finding-products.git
   cd Finding-products
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file in the root directory and add your SerpApi key:
   ```env
   SERPAPI_KEY=your_serpapi_key_here
   ```

### Running the Server
```sh
npm start
```
The server will start on port 3000 (or the port set in your environment).

## API Usage

### Endpoint
```
GET /serp-api/products?query=YOUR_QUERY&maxPrice=YOUR_MAX_PRICE
```

#### Query Parameters
- `query` (string): The product name or keyword to search for.
- `maxPrice` (number): The maximum price (in the local currency) to filter products.

#### Example
```
GET /serp-api/products?query=iphone+13&maxPrice=800
```

#### Response
Returns a JSON object with grouped products by source/site, each containing up to 10 products sorted by price.

```
{
  "amazon": [
    {
      "source": "Amazon",
      "title": "iPhone 13 128GB",
      "price": 799,
      "link": "https://www.amazon.it/dp/B09G9FPGTN",
      "thumbnail": "https://..."
    },
    ...
  ],
  ...
}
```

## Notes
- The country is set to Italy by default. You can change this in the code if needed.
- The project is focused only on product search via SerpApi. No other features are included.

## License
MIT
