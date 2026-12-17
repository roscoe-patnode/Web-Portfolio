import { Microsoft, AWS, Sabey } from "./assets/Icons";
import { EthernetPort, GraduationCap } from "lucide-react";

export const GITHUB = "https://github.com/roscoe-patnode";
export const LINKEDIN = "https://www.linkedin.com/in/roscoe-patnode/";
export const RESUME = "https://files.roscoe.dev/resume.pdf";
export const CONTACT_EMAIL = "contact@roscoe.dev";
export const HELP_EMAIL = "help@roscoe.dev";
export const PERSONAL_EMAIL = "rpatnode02@gmail.com";

export const NAVBAR_H = 72;
export const BUTTON_SIZE = 36;

export const SKILLS = [
  { title: "Languages", skills: ["C++", "Python", "Java", "TypeScript", "JavaScript", "C#", "R"] },
  { title: "Frontend", skills: ["React", "Svelte", "Tailwind CSS", "Bootstrap CSS", "Plotly", "HTML/CSS"] },
  { title: "Backend/Integration", skills: ["Data Pipelines", "Authentication", "REST APIs", "GraphQL", "Node.js", "Flask", "pandas"] },
  { title: "Databases", skills: ["SQL", "PostgreSQL", "Supabase", "DynamoDB", "Relational Database Design"] },
  { title: "Infrastructure", skills: ["AWS Amplify", "Cloudflare", "Docker", "Linux", "TrueNAS SCALE"] },
  { title: "Tools & Practices", skills: ["Git", "VS Code", "Visual Studio", "Unit Testing"] },
  { title: "Networking", skills: ["OSI Layers", "DNS", "DHCP", "Subnetting", "VLANs", "Routing/Switching", "Structured Cabling", "Cisco"] }
];

export const PROJECTS = [
  {
    title: "Event Connect",
    symbol:
    String.raw`
    ||     ||     ||    
.---++-----++-----++---.
|        Events        |
|----------------------|
| Su Mo Tu We Th Fr Sa |
|  1 [2  3] 4  5  6  7 |
|  8  9 10 11 12 13 14 |
| 15 16 17[18 19 20]21 |
| 22 23 24 25 26 27 28 |
'----------------------'
`,
    stack: ["Svelte", "TypeScript", "PostgreSQL", "Supabase"],
    description: 
      "[purple]{*} A web app that keeps Venue Administrators, Venue Staff, and Event Managers in sync while hosting events.\n\n" +
      "[purple]{*} Administrators add venue details, including rooms and room layouts, then invite staff and event managers.\n\n" +
      "[purple]{*} Event Managers create events and open tickets for staff to fulfill, and staff update ticket status as they work.\n\n" +
      "[purple]{*} Built with four other students. I designed the database for user accounts, venues, events, and tickets, and built the Venue Admin page."
  },
  {
    title: "CEP (R Package)",
    symbol: String.raw`
    ||  ||  ||
  .-++--++--++-.
  |  P(E | C)  |
--|  C ====> E |--
--|   [CUDA]   |--
  '-++--++--++-'
    ||  ||  ||
`,
    stack: ["R", "C++", "CUDA"],
    description:
      "[purple]{*} An R package that speeds up calculating Cause and Effect Probability (CEP) on any dataframe using Maximum Likelihood Estimation.\n\n" +
      "[purple]{*} Earlier student teams started the project, and a team of about 11 of us finished it.\n\n" +
      "[purple]{*} I cleaned up inherited code by renaming variables and functions, removing unused functions, and refactoring messy code.\n\n" +
      "[purple]{*} I also helped add C++ multithreading and benchmarked the results.\n\n" +
      "[purple]{*} The C++ optimizations cut calculation time by over 70%."
  },
  {
    title: "Portfolio Website",
    symbol: String.raw`
.--------------------.
| o o o  ~/portfolio |
|--------------------|
|                    |
| > _                |
|   <div/>       </> |
'--------------------'
`,
    stack: ["React", "Tailwind CSS", "Node.js", "AWS", "Cloudflare"],
    description:
    "[purple]{*} The site you're using right now!\n\n" +
    "[purple]{*} Pushing to a GitHub branch triggers an automatic deployment, and messages sent through the contact form used to be stored in a database and is now sent as an email.\n\n" +
    "[purple]{*} I use GitHub to track versions and milestones."
  },
  {
    title: "Oasis Ledger",
    symbol: String.raw`
.-----------------------------.
|( $ )                   ( $ )|
|          ___   ___          |
|         / __\|/__ \         |
|          /  \|/  \          |
|             \|/             |
|              |              |
|( $ )       __|__       ( $ )|
'-----------------------------'
`,
    stack:  ["Python", "Flask", "PostgreSQL", "Jinja", "pandas", "plotly", "Bootstrap CSS"],
    description:
    "[purple]{*} A personal finance tracker I built to manage my money without handing my financial data to a third party.\n\n" +
    "[purple]{*} Instead of a spreadsheet, pandas parses financial statements into a database that summarizes account status and generates interactive charts.\n\n" +
    "[purple]{*} For privacy, the database runs on a TrueNAS machine I bought at a CWU surplus sale."
  }
];

export const NODES = [
  {
    title: "Formal Education",
    svg: <GraduationCap className="size-full stroke-subheader" strokeWidth={2.5}/>,
    body:
    "In my Computer Network and Data Communications course at Central Washington University, I studied the OSI layers, TCP/IP, routing, subnetting, and CRC error detection."
  },
  {
    title: "Microsoft Contract",
    svg: <Microsoft className="size-full fill-subheader"/>,
    body:
    "I spent two months running structured cabling to IDFs in preparation for GB300 deployments, where clean, well-labeled terminations keep high-density infrastructure reliable."
  },
  {
    title: "Sabey Data Centers",
    svg: <Sabey className="size-full fill-subheader"/>,
    body:
    "I supported colocation customers by installing and troubleshooting their equipment, and handled emergency response by starting bridge calls and notifications during infrastructure failures."
  },
  {
    title: "AWS Contract",
    svg: <AWS className="size-full fill-subheader"/>,
    body:
    "I installed and configured testbeds for network devices, then troubleshot unhealthy ones using fiber tools for the physical link and the CLI for device state."
  },
  {
    title: "Code to Cables",
    svg: <EthernetPort className="size-full stroke-subheader" strokeWidth={2.5}/>,
    body:
    "From the cable tray to the command line, I’ve seen how networks are built and how software depends on them."
  }
]