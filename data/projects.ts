import type { Project } from "@/types/projects";

// Placeholder projects. The first 4 appear on the homepage.
export const projects: Project[] = [
  {
    slug: "inventix",
    title: "Inventix",
    summary: "A web-based inventory management for any small business can track stock, record transactions, and read reports without spreadsheets.",
    type: "Web App",
    year: "2026",
    role: "Database designer",
    status: "Live",
    links: [
      { label: "GitHub", href: "https://github.com/dillancornelius/inventix-be" },
    ],
    overview:
      "Inventix is a stock management web app built by a team of five students for FOMO Focaccia Modern, helping small businesses track stock and transactions without spreadsheets. I was responsible for the database: I co-designed its relationship diagram, worked out its structure, and turned it into a working system with sample data from a real cafe's operations.",
    decisions: [
      "The database was designed around how a cafe actually operates, so understanding the business came before any diagramming. Questions such as whether the focaccia is baked in-house or purchased changed what counts as stock. As a result, the sample data holds only what the kitchen buys, such as flour, lemons, and chicken katsu, rather than finished dishes. Units follow how each item is purchased, and expiry dates reflect realistic shelf life.",
      "Information was divided into separate groups for items, categories, suppliers, and orders, so that each fact is stored only once and a change in one place does not break another. Every stock movement also leaves a trail. Each item that comes in or goes out is recorded with the amount before and after, and the system logs who created, edited, or deleted any data. When a number looks wrong, the team can trace when it changed and who changed it, which matters when several people with different roles share the same application.",
      "Ordering from suppliers mirrors the real process, which has two distinct steps: internal approval, followed by the supplier's confirmation. The two are kept apart so they are never confused, and the database itself enforces basic rules, such as one account per supplier, so that data integrity does not depend on user carefulness.",
    ],
    stack: [
      { group: "Database", items: ["SQL, PostgreSQL"] },
    ],
    learnings: "The project showed that a design that looks sound on paper does not always hold up in practice. Translating the diagram into a real database exposed many small mismatches that were invisible in the drawing. It also showed that understanding the business matters more than technical skill, since a single question about how the cafe works can reshape the entire database. The tools used had changed significantly in their latest version, so consulting current documentation proved far more efficient than following older tutorials.",
  },
  {
    slug: "tentang-kopi",
    title: "Tentang Kopi",
    summary: "A full-stack web ordering system for a coffee shop, taking customers from browsing the menu to tracking their order, with an admin panel to run it.",
    type: "Web App",
    year: "2025",
    role: "Full-Stack Development",
    status: "Completed",
    links: [{ label: "GitHub", href: "https://github.com/dillancornelius/tentangkopi" }],
    overview:
      "Tentang Kopi is a full-stack web app built by a team of three for a coffee shop, letting customers browse the menu, order through a cart, and follow their order status, while admins manage menus, users, and orders from a separate panel. I designed the overall system and integrated the separate parts into one working application, while one teammate built the homepage and another built the transaction flow. I built the remaining modules myself, coordinated the team, and supported both teammates through implementation.",
    decisions: [
      "The system was designed around one question: what must never change after the fact? The cart stores only menu IDs and quantities, and prices are read from the database each time, so a price change never leaves stale totals. Once an order is placed, every line copies the item name and price at that moment. Order history stays correct even if the menu is later edited or deleted, and deleting a menu leaves past orders intact. Money is handled in whole rupiah, and timestamps are stored in UTC and displayed in Jakarta time, so the data stays consistent wherever the app runs.",
      "The code is organized so that parts built by different people plug into the same structure. Cart rules live in one service, order creation is a single transactional action, and order statuses are defined once and reused for validation, display, and admin filters. Authorization is handled by policies and input validation by form requests, so the rules are not repeated in every controller.",
      "The front end uses no JavaScript framework: Blade components, plain CSS, and plain JavaScript, built with Vite. The cart works as a drawer that updates without reloading the page, and the visual direction comes from the brand itself: the black-and-white logo, the yellow accent from its promo poster, and system fonts to avoid extra downloads.",
    ],
    stack: [
      { group: "Frontend", items: ["Blade, CSS, JavaScript"] },
      { group: "Backend", items: ["PHP, Laravel"] },
      { group: "Database", items: ["PostgreSQL"] },
    ],
    learnings: "Working on a shared codebase showed that coordination is mostly about agreeing on structure early. When the cart rules, order creation, and order statuses each have one home, teammates can build different parts in parallel and the pieces fit together without rewrites. Without that agreement, the same logic ends up duplicated in several places, and that is where inconsistencies tend to appear.",
  },
  {
    slug: "mlb-pitcher-analysis",
    title: "MLB Pitcher Analysis",
    summary: "An end-to-end analysis pitches from the 2026 MLB season, that measures how strongly spin rate relates to whiff rate and how much a starter's fastball slows as a game goes on.",
    type: "Data Analysis",
    year: "2026",
    role: "Data analyst",
    status: "Completed",
    links: [{ label: "GitHub", href: "https://github.com/dillancornelius/mlb-pitcher-analysis" }],
    overview:
      "MLB Pitcher Analysis is a data project that pulls a full season of Statcast data into PostgreSQL, cleans it with SQL, and analyzes it in a Jupyter notebook to answer two questions about 868 pitchers. Spin rate has a positive but small relationship with whiff rate that differs by pitch type, velocity and location relate to whiff more strongly, and a starter's four-seam fastball loses about 0.5 mph between pitches 1-15 and 76-90. I built every stage myself, from ingestion to the final write-up, and tested each finding with robustness checks before reporting it.",
    decisions: [
      "Raw Statcast data is kept separate from the cleaned tables, with every cleaning rule written in SQL, so ingestion can be rerun and the logic stays traceable.",
      "The analysis runs per pitch type with a 200-pitch minimum per pitcher, because spin levels differ widely between types. The fatigue question is limited to starters, with each pitch compared against the pitcher's own average velocity so fast and slow throwers can be judged fairly.",
      "Since observational data cannot prove cause, the questions ask how strongly variables relate, and the slowdown is described only as consistent with fatigue. Each finding was tested before being reported, within the same pitcher or game, by month, and on a fixed cohort of games lasting at least 91 pitches.",
      "When the fixed cohort contradicted the survivorship explanation for the rise after pitch 91, the explanation was dropped and the rise was reported as unexplained. March, which shows a larger drop, carries a note that its sample is small, and the pitch-level model that would control velocity, location, and movement together is listed as a limitation.",
    ],
    stack: [      
      { group: "Data Pipeline", items: ["Python"] },
      { group: "Database", items: ["PostgreSQL, SQL"] },
      { group: "Analysis", items: ["Jupyter Notebook"] },
    ],
    learnings: "A single summary number or average can hide what is really happening, so a relationship that looks weak across a whole group may be clearer within each individual, and a result that is statistically clear may still be too small to matter in practice. Outside factors can also outweigh the variable under study, which makes it worth testing plausible explanations before trusting them and checking every figure against the underlying data instead of reading it off a chart.",
  },
  {
    slug: "harga-pangan-palembang",
    title: "Harga Pangan Palembang",
    summary: "An end-to-end analysis of prices for 10 staple foods in Palembang from 2018 to 2024, that shows how each commodity's price moved by year and by month and which fluctuate the most.",
    type: "Data Analysis",
    year: "2025",
    role: "Data analyst",
    status: "Completed",
    links: [
      { label: "GitHub", href: "https://github.com/dillancornelius/harga-pangan-palembang" },
      { label: "View PDF", href: "/projects/Harga_Pangan_Palembang.pdf" },
    ],
    overview:
      "Palembang Food Price Analysis is a data project that takes daily traditional-market prices from Bank Indonesia's PIHPS, cleans them in a Jupyter notebook, and charts the yearly and monthly maximum, minimum, and average price of 10 staple commodities. The notebook runs from the prepared raw file to every chart in one pass and keeps its outputs, and the full discussion of the results is in the accompanying paper.",
    decisions: [
      "Raw and cleaned data are kept as separate files, and every cleaning step is written as notebook code instead of being done by hand in a spreadsheet, so the whole workflow can be rerun from the raw file and each change stays traceable.",
      "The scope is one city and traditional markets only, with 10 staple commodities kept from 31 price columns. The 21 quality and variant columns were dropped so each commodity has a single price series.",
      "Missing days were filled with the last available price, because 32.3% of days had no price and 88% of those were weekends, which points to closed markets rather than lost data. Only the first row, which has no earlier price, is filled from the next day.",
      "Every commodity gets the same six charts, showing maximum, minimum, and average by year and by month, so commodities can be compared on equal terms and a price spike stays visible next to the average instead of being smoothed away.",
    ],    
      stack: [
      { group: "Data Pipeline", items: ["Python"] },
      { group: "Analysis", items: ["Jupyter Notebook"] },
    ],
    learnings: "Data can look complete and still be wrong in a systematic way, as when a spreadsheet's number format shifted every price by a factor of 1,000, so checking values against what is realistic comes before any chart. Missing values also deserve a reason before they get a fix, since the same forward fill that is sound for closed weekend markets would mislead if the gaps were random. An average alone hides what matters in volatile prices, which is why the maximum and minimum sit beside it, and reading values off a chart is imprecise, because the fact that three commodities peaked on the same day only became clear once the dates were pulled from the data itself.",
  },
];
