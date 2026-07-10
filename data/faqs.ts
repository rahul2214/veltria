export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: "faq1",
    question: "What is the difference between Veltria Data and Veltria Studio?",
    answer: "Veltria Data is our proprietary database of US and Europe private companies, focused purely on firmographic metrics (revenue, headcount, sector, founded year, web traffic) without contact scraping. Veltria Studio is our design and engineering division that builds customized websites, dashboards, web apps, portals, and data products for clients."
  },
  {
    id: "faq2",
    question: "Do you scrape personal emails or phone numbers?",
    answer: "No. Veltria is strictly committed to privacy-conscious company-level data. We do not scrape, sell, or maintain records of personal email addresses, phone numbers, or employee tracking directories."
  },
  {
    id: "faq3",
    question: "How do you verify the accuracy of your private company database?",
    answer: "We use a dual verification model: machine learning algorithms ingest and cross-reference public filings, registry records, and web presence metrics, which are then manually reviewed by our data analysts before final inclusion in our database."
  },
  {
    id: "faq4",
    question: "Can we hire Veltria Studio to build a dashboard using our own internal data?",
    answer: "Yes, that is our specialty. Veltria Studio commonly signs NDAs to connect securely with your databases, APIs, or data warehouses, creating fully interactive custom dashboards in React and Next.js."
  },
  {
    id: "faq5",
    question: "Why do some dashboard previews in your showcase use anonymized data?",
    answer: "To protect client operational confidentiality and intellectual property, we rebuild selected interfaces under renamed brands with representative metrics, preserving the UX workflow and UI logic while adhering to NDAs."
  }
];
