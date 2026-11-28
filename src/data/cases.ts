export type Fact = {
  label: string;
  text?: string;
  href?: string;
  external?: boolean;
  markers?: string[];
};

export type Stage = {
  name: string;
  heading?: string;
  body?: string;
  markers?: string[];
  aside?: string;
};

export type CaseLink = { href: string; title: string };

export type CaseStudy = {
  slug: string;
  area: "work" | "beyond";
  seoTitle: string;
  description: string;
  h1: string;
  crumb: string;
  summary: string[];
  preface?: { heading: string; body: string[]; markers?: string[]; aside?: string };
  facts: Fact[];
  trace?: { label: string; caption: string };
  stages: Stage[];
  afterStages?: string;
  hard?: { body: string; markers?: string[] };
  metrics?: { text?: string; markers?: string[] };
  notes?: { text?: string; markers?: string[] }[];
  plate?: "reva" | "jtn";
  plateAlt?: string;
  liveHref?: string;
  liveLabel?: string;
  hire?: CaseLink;
  creativeName: string;
  creativeAbout: string;
  dateCreated?: string;
  workExample?: { name: string; url: string };
};

const people: CaseStudy = {
  slug: "workflow-backend-spring-boot",
  area: "work",
  seoTitle: "Java Spring Boot Workflow Backend Case Study | Rangaswamy H",
  description:
    "How I took the People 2.0 backend at entomo from requirements to go-live and production support, working with product, QA and data engineering.",
  h1: "People 2.0",
  crumb: "People 2.0",
  summary: [
    "The backend for the WorkWise workflows in entomo's People 2.0 product. It was a revamp of legacy code. I took the workflows from requirements analysis through the Java build, data migration and go-live in eight months, then supported them in production. I worked with stakeholders, QA, developers, product, data engineering and Customer Success.",
  ],
  facts: [
    { label: "Employer", text: "entomo, Bengaluru" },
    {
      label: "Role",
      text: "Software Engineer, then Senior Software Engineer",
      markers: ["[CONFIRM: which role during this project]"],
    },
    {
      label: "My part",
      text: "requirements analysis through the Java build, data migration and go-live, then production support, working with a team",
    },
    {
      label: "Worked with",
      text: "stakeholders, QA, developers, product, data engineering and Customer Success",
    },
    {
      label: "Stack",
      text: "Java, Spring Boot, SQL",
      markers: ["[CONFIRM: stack as written in the LinkedIn project entry]"],
    },
    {
      label: "Dates",
      markers: [
        "[NEED: start and end months. Until then the strip is one span: 8 months, requirements to go-live]",
      ],
    },
  ],
  trace: {
    label:
      "8 months, requirements to go-live. Stages: Requirements, Design, Build, Delivery, Maintenance.",
    caption: "8 months, requirements to go-live",
  },
  stages: [
    {
      name: "Requirements",
      heading: "Requirements analysis on a legacy system",
      body: "I analysed the requirements for each workflow on a legacy system that was being revamped.",
    },
    {
      name: "Design",
      heading: "Impact assessment and a development plan",
      body: "I assessed the impact on what already existed, then wrote a development plan.",
    },
    {
      name: "Build",
      heading: "The workflows, and the legacy code in the way",
      body: "I built the workflows in Java and Spring Boot and refactored the legacy code that was in the way, working with a team.",
      aside: "I took each workflow through an impact assessment before I built it, with the team.",
      markers: [
        "[CONFIRM: LinkedIn says \"build every new workflow\". Ranga says it was a team project. Do not write \"every\" or \"all\" unless he says so.]",
      ],
    },
    {
      name: "Delivery",
      heading: "Data migration and go-live",
      body: "I planned the data migration and worked with QA, product, data engineering and Customer Success to take the workflows live, eight months in.",
    },
    {
      name: "Maintenance",
      heading: "Production support",
      body: "I stayed on for production support after go-live.",
    },
  ],
  hard: {
    body: "The hardest part was the whole run of it: revamping the legacy code from requirements analysis to going live, with the migration, and answering every stakeholder's questions along the way. I worked with stakeholders, QA, developers, product, data engineering and Customer Success.",
    markers: [
      "[NEED: one concrete example, such as one hard question from a stakeholder or one migration problem, in Ranga's words. Optional.]",
    ],
  },
  metrics: {
    markers: [
      "[NEED: one or two numbers Ranga can publish, such as workflows delivered, users or support tickets. If entomo does not allow numbers, delete this line.]",
    ],
  },
  notes: [
    {
      markers: [
        "[NEED: one anonymised artefact, e.g. workflow diagram or migration checklist]",
        "[NEED: anonymised pen sketch of a People 2.0 workflow, needs employer OK]",
      ],
    },
    {
      text: "No code, data or internal figures appear on this page.",
      markers: ["[CONFIRM G1: entomo is fine with this description being public.]"],
    },
    {
      markers: ["[CONFIRM: she worked on People 2.0, and permission to quote]"],
    },
  ],
  creativeName: "People 2.0",
  creativeAbout: "The WorkWise workflows in entomo's People 2.0 product",
};

const upgrade: CaseStudy = {
  slug: "spring-boot-3-upgrade-case-study",
  area: "work",
  seoTitle: "Spring Boot 2.x to 3.x Upgrade Case Study | Rangaswamy H",
  description:
    "A proof of concept for moving an entomo backend from Spring Boot 2.x to 3.x: risk and impact assessment, compatibility fixes and input to architecture.",
  h1: "Spring Boot upgrade, as a proof of concept",
  crumb: "Spring Boot upgrade proof of concept",
  summary: [
    "I led a proof of concept for moving a production backend from Spring Boot 2.x to 3.x. Closed per LinkedIn: the project text is the only source, and it is written as 2.x to 3.x on this site. Exact version numbers are not published.",
    "Spring Boot 4.x is now the current release line (spring.io shows 4.2.0, checked 2026-11-28). This proof of concept moved to Spring Boot 3.x.",
    "This was a proof of concept.",
  ],
  facts: [
    { label: "Employer", text: "entomo, Bengaluru" },
    { label: "Role", text: "led the proof of concept" },
    {
      label: "Public walkthrough",
      markers: ["[NEED: link to the public sample upgrade repo once it is published]"],
    },
    {
      label: "Month",
      markers: ["[NEED: month, YYYY-MM]"],
    },
  ],
  stages: [
    {
      name: "Design",
      heading: "Risk and impact assessment",
      body: "I ran a risk and impact assessment of the move.",
    },
    {
      name: "Build",
      heading: "Compatibility fixes",
      body: "I fixed the compatibility issues the upgrade turned up.",
    },
    {
      name: "Hand-off",
      heading: "Input to architecture",
      body: "I fed the findings into the architecture discussions.",
    },
  ],
  afterStages: "This was a proof of concept, so it has no go-live or maintenance stage.",
  hire: { href: "/services/spring-boot-3-upgrade", title: "Spring Boot 2 to 3 upgrade audit" },
  creativeName: "Spring Boot upgrade proof of concept",
  creativeAbout: "Moving a production backend from Spring Boot 2.x to 3.x",
};

const t24: CaseStudy = {
  slug: "temenos-t24-data-discovery",
  area: "work",
  seoTitle: "Temenos T24 Data Discovery in Java | Rangaswamy H",
  description:
    "R&D at Accutive FinTech on finding what is stored in Temenos T24 databases: schema discovery in Java and JDBC across 113,000+ tables.",
  h1: "Data discovery for Temenos T24",
  crumb: "Temenos T24 data discovery",
  summary: [
    "At Accutive I'm the main technical owner of a research project on finding what is stored in Temenos T24 databases, so it can be protected.",
  ],
  facts: [
    { label: "Employer", text: "Accutive FinTech, remote" },
    { label: "Role", text: "primary technical owner, research and development" },
    { label: "Since", text: "July 2026" },
    {
      label: "Stack",
      text: "Java, Apache MetaModel, JDBC, SQL Server, Oracle, Maven, Liquibase",
    },
  ],
  trace: {
    label: "Since July 2026, in progress. Stages: Requirements, Design, Build, Delivery.",
    caption: "Since July 2026, in progress",
  },
  stages: [
    {
      name: "Requirements",
      heading: "What a T24 database holds",
      body: "The starting question was what a T24 database holds.",
      markers: ["[CONFIRM: this reflects the brief.]"],
    },
    {
      name: "Design",
      heading: "Schema discovery and the component design",
      body: "I used Apache MetaModel, JDBC and DatabaseMetaData to discover the schema, and designed the MaskLink architecture and its factory components.",
      markers: [
        "[CONFIRM: employer allows the MaskLink name, and whether to use \"mask\" given the masking vs classification question.]",
      ],
    },
    {
      name: "Build",
      heading: "Table filtering at 113,000+ tables",
      body: "I built pattern-based table filtering across 113,000+ tables, and found 7,585 that are non-empty. I fixed problems with SQL filter translation, CSV encoding and processing bottlenecks.",
    },
    {
      name: "Delivery",
      markers: [
        "[NEED: current status. The project is ongoing, so say what has shipped so far, or write \"in progress\".]",
      ],
    },
  ],
  afterStages: "The project is in progress, so the strip leaves out a maintenance stage.",
  metrics: {
    text: "113,000+ tables in the schema, 7,585 of them non-empty.",
    markers: [
      "[CONFIRM G1: Accutive allows these counts to be published. They come from Ranga's LinkedIn. No client names, schemas or data appear on this page.]",
    ],
  },
  notes: [
    {
      markers: [
        "[CONFIRM masking vs classification: LinkedIn says data masking, a teammate describes the work as PII classification with regex. Use the right words here and in the title.]",
      ],
    },
  ],
  dateCreated: "2026-07",
  creativeName: "Temenos T24 data discovery",
  creativeAbout: "Finding what is stored in Temenos T24 databases",
};

const faster: CaseStudy = {
  slug: "spring-boot-sql-performance-tuning",
  area: "work",
  seoTitle: "Spring Boot SQL Performance Tuning Case Study | Rangaswamy H",
  description:
    "Workflow and SQL query optimisation across a Java and Spring Boot backend at entomo, written up as a case study.",
  h1: "Faster Backends",
  crumb: "Faster Backends",
  summary: ["Workflow and SQL query optimisation across a Java and Spring Boot backend at entomo."],
  facts: [
    { label: "Employer", text: "entomo, Bengaluru" },
    { label: "Stack", text: "Java, Spring Boot, SQL" },
    {
      label: "Result",
      markers: [
        "[NEED: before and after response times for at least one workflow. Launch gate G6: no page until one figure exists]",
      ],
    },
  ],
  stages: [
    {
      name: "Requirements",
      markers: ["[NEED: how the slow workflows were reported and which ones mattered most.]"],
    },
    {
      name: "Design",
      body: "I looked at where each workflow spent its time before changing anything.",
      markers: [
        "[CONFIRM: this reflects how Ranga worked, for example query plans or logs. Name the tool if so.]",
      ],
    },
    {
      name: "Build",
      heading: "Workflow and query optimisation",
      body: "I optimised most of the backend workflows and tuned complex SQL queries, which cut query and response times.",
    },
    {
      name: "Delivery",
      markers: ["[NEED: how the changes were released and checked.]"],
    },
    {
      name: "Maintenance",
      markers: ["[NEED: whether the gains held, and what was watched afterwards.]"],
    },
  ],
  metrics: {
    markers: [
      "[NEED: real numbers or delete the page. The page must not say \"faster\" with nothing to show.]",
    ],
  },
  hire: { href: "/services/sql-performance-tuning", title: "Spring Boot SQL performance tuning" },
  creativeName: "Faster Backends",
  creativeAbout: "Workflow and SQL query optimisation across a Java and Spring Boot backend",
};

const reva: CaseStudy = {
  slug: "reva-packaging-website",
  area: "beyond",
  seoTitle: "Reva Packaging Website Case Study | Rangaswamy H",
  description:
    "A website I designed and built for Reva Packaging, a Bangalore maker of cotton and paper bags: requirements, design, build, Google SEO and upkeep.",
  h1: "Reva Packaging website",
  crumb: "Reva Packaging website",
  summary: [
    "A website for a Bengaluru maker of custom cotton and paper bags. Reva is an established business that wanted a presence online and a way to be found in Google search. I began by looking at who the buyers are and how a site could help them decide, then I designed and built it.",
  ],
  preface: {
    heading: "Research and decisions",
    body: [
      "Reva already knew they wanted to be found online. I started from that, then looked at who they sell to, how similar bag makers present themselves, and what would help a buyer decide.",
      "The decision that followed was to put materials, proof, and a free sample early in the page order, because that is how Reva already sells.",
    ],
    aside: "Materials, proof and a free sample go early, because that is how Reva sells.",
  },
  facts: [
    { label: "Client", text: "Reva Packaging" },
    { label: "What I did", text: "research and decisions, requirements, design, build, Google SEO, maintenance" },
    {
      label: "Live at",
      text: "revapackaging.com",
      href: "https://revapackaging.com/",
      external: true,
    },
    {
      label: "Stack",
      markers: ["[NEED: framework, hosting and CMS used]"],
    },
  ],
  plate: "reva",
  plateAlt:
    "Screenshot of revapackaging.com. Headline: Paper and cotton, made to the same standard. Button: Start a project.",
  liveHref: "https://revapackaging.com/",
  liveLabel: "Open revapackaging.com",
  stages: [
    {
      name: "Requirements",
      heading: "A traditional business going digital",
      body: "Reva is an established business, and the first ask was to take it digital: a presence online, and a way to show up in Google search.",
    },
    {
      name: "Design",
      heading: "The pages and the sample request",
      body: "The pages cover materials, proof, sustainability, how the bags are made, and a request to start a project. A free sample is the easiest thing to ask for. That order is the decision above.",
    },
    {
      name: "Build",
      heading: "What was built",
      markers: [
        "[NEED: what was built, for example page count, enquiry form, performance score. Use measured PageSpeed numbers, see 10.4.]",
      ],
    },
    {
      name: "Delivery",
      heading: "Titles and descriptions for every page",
      body: "I wrote a title and description for each page.",
      markers: [
        "[CONFIRM: I wrote them.]",
        "[NEED: launch date, and whether Search Console is set up.]",
      ],
    },
    {
      name: "Maintenance",
      heading: "After launch",
      markers: [
        "[NEED: what I do after launch, for example updates, backups, content edits, and how often.]",
      ],
    },
  ],
  metrics: {
    markers: [
      "[NEED: real Search Console numbers such as impressions and enquiries, with the date range and Reva's permission. If there are none, delete this line.]",
    ],
  },
  notes: [
    {
      markers: ["[NEED: one line from Reva, with their permission, or delete this block.]"],
    },
    {
      markers: ["[CONFIRM G5: Reva agrees]"],
    },
  ],
  hire: {
    href: "/services/website-development-bangalore",
    title: "business website with SEO",
  },
  creativeName: "Reva Packaging website",
  creativeAbout: "A website for Reva Packaging",
  workExample: { name: "Reva Packaging", url: "https://revapackaging.com/" },
};

const jtnSite: CaseStudy = {
  slug: "java-talent-network-website",
  area: "beyond",
  seoTitle: "Java Talent Network Website Case Study | Rangaswamy H",
  description:
    "The website for Java Talent Network, the Java developer community I founded: requirements, design, build and SEO.",
  h1: "Java Talent Network website",
  crumb: "Java Talent Network website",
  summary: [
    "The website for the community I founded. I started from the three groups it has to serve, developers, mentors and recruiters, then shaped the site around what each group needs to do.",
  ],
  preface: {
    heading: "Research and decisions",
    body: [
      "I started from those three groups, and from what each one needs to do on a first visit. I looked at how other developer communities and hiring sites speak to them, then chose a short path on the home page: signal, validation, discovery.",
      "The aim is a trusted space where Java developers can upskill, collaborate and find real opportunities. That line is already on the community page, and it is the test I use when I add a feature.",
    ],
    markers: ["[CONFIRM: that you use the community aim this way when you decide what to add to the site.]"],
    aside: "I chose signal, validation, discovery after looking at other developer and hiring sites.",
  },
  facts: [
    { label: "Role", text: "founder and developer" },
    {
      label: "What I did",
      text: "research and decisions, design, build, SEO, and running the site with the community",
    },
    {
      label: "Live at",
      text: "javatalentnetwork.com",
      href: "https://javatalentnetwork.com/",
      external: true,
    },
    {
      label: "Stack",
      markers: ["[NEED: framework and hosting]"],
    },
  ],
  plate: "jtn",
  plateAlt:
    "Screenshot of javatalentnetwork.com. Headline: How Java Talent Network Works. Button: Follow.",
  liveHref: "https://javatalentnetwork.com/",
  liveLabel: "Open javatalentnetwork.com",
  stages: [
    {
      name: "Requirements",
      heading: "Three groups to serve",
      body: "The requirements for the first version came from those three groups.",
      markers: ["[CONFIRM: I wrote the requirements for each.]"],
    },
    {
      name: "Design",
      heading: "Signal, validation, discovery",
      body: "The page explains the network in three steps: signal, validation, discovery.",
    },
    {
      name: "Build",
      heading: "What was built",
      markers: ["[NEED: what was built and with what.]"],
    },
    {
      name: "Delivery",
      heading: "Launch",
      markers: [
        "[CONFIRM: the founding cohort applications opened through the site, with the launch date. Delete the line if not.]",
      ],
    },
    {
      name: "Maintenance",
      heading: "Running the community alongside the site",
      body: "I run the community, the content and the recruiter partnerships alongside the site.",
      markers: ["[NEED: what I update on the site and how often.]"],
    },
  ],
  metrics: {
    text: "The community has 1000+ Java professionals.",
    markers: [
      "[CONFIRM: LinkedIn says 1000+ Java professionals. Confirm whether that means members, followers or subscribers, and use the right word.]",
    ],
  },
  creativeName: "Java Talent Network website",
  creativeAbout: "The website for Java Talent Network",
  workExample: { name: "Java Talent Network", url: "https://www.javatalentnetwork.com/" },
};

export const workCases: CaseStudy[] = [people, upgrade, t24, faster];
export const beyondCases: CaseStudy[] = [reva, jtnSite];

export function withNeighbours(list: CaseStudy[]) {
  return list.map((item, index) => ({
    ...item,
    prev: index > 0 ? { href: `/${item.area}/${list[index - 1].slug}`, title: list[index - 1].crumb } : undefined,
    next:
      index < list.length - 1
        ? { href: `/${item.area}/${list[index + 1].slug}`, title: list[index + 1].crumb }
        : undefined,
  }));
}

export const homeStudies = [
  {
    href: "/work/workflow-backend-spring-boot",
    title: "People 2.0",
    text: "I took the WorkWise workflows at entomo from requirements analysis through the Java build, data migration and go-live in eight months, then supported them in production, working with a team.",
    problem: "A legacy revamp of the WorkWise workflows in entomo's People 2.0 product.",
    built: "I took each workflow from requirements analysis through the Java build, data migration and go-live in eight months, then supported them in production, working with a team.",
    stack: "Java, Spring Boot, SQL",
    when: "8 months, requirements to go-live",
  },
  {
    href: "/work/spring-boot-3-upgrade-case-study",
    title: "Spring Boot upgrade proof of concept",
    text: "A proof of concept for moving an entomo backend from Spring Boot 2.x to 3.x, with the risk and impact assessment and the compatibility fixes.",
    problem: "An entomo backend still on Spring Boot 2.x.",
    built: "A proof of concept, with the risk and impact assessment and the compatibility fixes.",
    stack: "Java, Spring Boot",
    when: "",
  },
  {
    href: "/work/temenos-t24-data-discovery",
    title: "Temenos T24 data discovery",
    text: "Research and development at Accutive FinTech on finding what is stored in Temenos T24 databases, across 113,000+ tables in the schema.",
    problem: "Finding what is stored in Temenos T24 databases.",
    built: "Research and development at Accutive FinTech, across 113,000+ tables in the schema.",
    stack: "Java, Apache MetaModel, JDBC, SQL Server, Oracle, Maven, Liquibase",
    when: "Since July 2026",
  },
  {
    href: "/work/spring-boot-sql-performance-tuning",
    title: "Faster Backends",
    text: "Workflow and SQL query optimisation across a Java and Spring Boot backend at entomo.",
    problem: "Slow workflows and SQL on a Java and Spring Boot backend at entomo.",
    built: "Workflow and SQL query optimisation.",
    stack: "Java, Spring Boot, SQL",
    when: "",
  },
];
