// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE. Edit text, links and images below.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Chetan Singh",
  logo: "KCS", // shown top-left in the header
  role: "Data Engineer",
  location: "Gurugram, India",
  email: "kunwarchetansingh000@gmail.com",
  resumeUrl: "", // set to "/resume.pdf" once you host a phone-free copy in /public (buttons hide while empty)
  // TODO: replace each "#" with your real profile URL
  links: {
    LinkedIn: "#",
    GitHub: "#",
    LeetCode: "#",
  },
  available: "Open to data engineering roles",
  headline: ["Pipelines that move", "a terabyte a day", "and don’t wake anyone up."],
  intro:
    "I’m a data engineer with two years of experience building ingestion, ETL and warehouse systems in Python, Spark and Snowflake. Currently at QL2, I run pipelines pulling from 50+ web sources into analytics-ready tables.",
};

// Big numbers shown under the hero. Keep to 3–4.
export const metrics = [
  { value: "~1 TB", label: "ingested per day from 50+ sources into Snowflake" },
  { value: "40%", label: "faster batch processing after a SparkSQL ETL rebuild" },
  { value: "1,000+", label: "URLs a day handled by an event-driven crawl system" },
];

export const experience = [
  {
    company: "QL2 Software India",
    role: "Application Developer",
    period: "Sep 2025 – Present",
    place: "Gurugram",
    stack: ["Python", "PySpark", "SQL", "Databricks", "Snowflake", "Airflow"],
    points: [
      "Built ingestion pipelines (Playwright, BeautifulSoup) pulling web data from 50+ sources, ~1TB/day into Snowflake via AWS S3.",
      "Designed dimensional models in Snowflake, cutting analytics query time by 30%.",
      "Rebuilt SparkSQL ETL for unstructured data, cutting batch processing time by 40%.",
      "Added automated data-quality checks (nulls, dedup, outliers) across 1TB of daily records, reducing downstream data issues by 15%.",
      "Automated scheduling and failure alerting with Airflow for reliable daily delivery.",
    ],
  },
  {
    company: "T9L Qubes",
    role: "Associate Software Engineer",
    period: "Jul 2024 – Sep 2025",
    place: "New Delhi",
    stack: ["Python", "FastAPI", "AWS Kinesis", "Lambda", "Scrapy"],
    points: [
      "Designed an event-driven architecture on Kinesis, Lambda and FastAPI for real-time crawl triggering, with monitoring, handling 1,000+ daily URLs at high availability.",
      "Built Scrapy/Requests extractors parsing JSON, XML and HTTP responses into large datasets for client marketing strategy.",
    ],
  },
  {
    company: "Stylumia",
    role: "Data Engineer Intern",
    period: "Jan 2024 – Jul 2024",
    place: "Bengaluru",
    stack: ["Python", "JavaScript", "Puppeteer", "Pandas", "AWS"],
    points: [
      "Built modular OOP scrapers in Python and Puppeteer with automated proxy rotation, reaching a 90% success rate.",
      "Cleaned and validated 500K+ records/day with Pandas with zero data loss.",
    ],
  },
];

export const projects = [
  {
    title: "SiteStatus",
    kind: "Uptime monitoring platform",
    summary:
      "A site monitor where health checks run off the request path. Celery workers and Redis queues handle the network I/O, so the dashboard stays fast, and Celery Beat schedules recurring uptime checks.",
    stack: ["Django", "Celery", "Redis", "GCP"],
    href: "#", // TODO: GitHub repo URL
    image: "", // TODO: e.g. "/images/sitestatus.png" (put file in /public/images)
  },
  {
    title: "SpotiStreamETL",
    kind: "Serverless data pipeline",
    summary:
      "A fully automated Spotify ETL: CloudWatch triggers Lambda, data lands in S3, and Glue Data Catalog plus Athena make it queryable. No manual steps and low query cost.",
    stack: ["AWS Lambda", "S3", "Glue", "Athena"],
    href: "#", // TODO: GitHub repo URL
    image: "", // TODO: e.g. "/images/spotistream.png"
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "SQL", "SparkSQL", "PySpark", "PL/SQL"] },
  { group: "Data engineering", items: ["ETL / ELT", "Data modeling", "Data warehousing", "Airflow", "Databricks"] },
  { group: "Cloud", items: ["AWS S3", "Lambda", "Kinesis", "Glue", "Redshift", "EC2", "RDS"] },
  { group: "Storage", items: ["Snowflake", "PostgreSQL", "DuckDB", "Hadoop", "NoSQL"] },
];

export const education = {
  school: "Guru Nanak Dev Engineering College, Ludhiana",
  degree: "B.Tech, Computer Science & Engineering",
  period: "2020 – 2024",
  note: "CGPA 8.32",
};
