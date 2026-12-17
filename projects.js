/*
 * Project archive — add a new project by copying the template at the bottom
 * of this file into the list. The page renders everything automatically.
 *
 * type: "pipeline" | "modeling" | "analysis" | "bi"
 *   pipeline  — ingesting / moving data (Python, Airflow, Spark…)
 *   modeling  — cleaning, testing and modeling tables (SQL, dbt, warehouse)
 *   analysis  — answering a question with data (SQL, Python, statistics)
 *   bi        — dashboards and reporting (Tableau, Power BI…)
 */
window.PROJECTS = [
  {
    title: "Cyclistic Bike Share Analysis — Chicago 2024",
    type: "analysis",
    summary:
      "How do casual riders and annual members use Cyclistic bikes differently? A full-year analysis of 2024 trip data to support a strategy for converting casual riders into members.",
    highlights: [
      "Cleaned and aggregated a full year of 2024 trip records with SQL",
      "Compared casual riders and members by ride length, time of day, day of week and station",
      "Published an interactive Tableau dashboard to present the findings",
      "Turned the patterns into recommendations for the membership conversion campaign"
    ],
    stack: ["SQL", "Tableau"],
    image: "images/Cyclistic-Dashboard.png",
    links: {
      code: "https://github.com/minhhuy2112006/Cyclistic_Bike_Share_Analysis",
      dashboard:
        "https://public.tableau.com/app/profile/nguyen.huy8691/viz/CyclisticBike-ShareAnalysis2024Dashboard/CyclisticDashBoard2024?publish=yes"
    }
  }

  /* Template — copy, fill in, and add a comma after the previous project:
  ,{
    title: "Project name",
    type: "modeling",
    summary: "One or two sentences: the question or problem, and what you built.",
    highlights: ["What you did", "What you found or delivered"],
    stack: ["SQL", "dbt", "BigQuery"],
    image: "images/your-screenshot.png",        // optional
    featured: true,                             // optional: pin it to the home page
    links: {
      code: "https://github.com/...",          // optional
      dashboard: "https://...",                 // optional
      writeup: "https://..."                    // optional (blog, Kaggle, LinkedIn post)
    }
  }
  */
];
