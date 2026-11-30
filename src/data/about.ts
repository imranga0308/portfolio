export type Part = { text: string; href?: string };
export type Entry = {
  tag: "Added" | "Changed" | "Fixed";
  parts: Part[];
  markers?: string[];
};
export type Version = {
  id: string;
  number: string;
  role: string;
  items: Entry[];
  markers?: string[];
};

export const versions: Version[] = [
  {
    id: "4.0",
    number: "Version 4.0",
    role: "Software Engineer at Accutive FinTech, June 2025 to now",
    items: [
      {
        tag: "Added",
        parts: [
          {
            text: "Software Engineer at Accutive FinTech, working remotely for a California-based company.",
          },
        ],
        markers: ["[CONFIRM: wording]"],
      },
      {
        tag: "Added",
        parts: [
          { text: "From July 2026, the main technical owner of the" },
          {
            text: "Temenos T24 data discovery research.",
            href: "/work/temenos-t24-data-discovery",
          },
        ],
        markers: ["[CONFIRM masking vs classification]"],
      },
      {
        tag: "Added",
        parts: [{ text: "A Google Cloud Run and serverless certification, July 2025." }],
      },
      {
        tag: "Added",
        parts: [{ text: "The Google Build with AI Bootcamp in Bangalore, 2026." }],
      },
    ],
  },
  {
    id: "3.0",
    number: "Version 3.0",
    role: "Senior Software Engineer at entomo, May 2024 to May 2025",
    items: [
      { tag: "Changed", parts: [{ text: "Promoted to Senior Software Engineer." }] },
      {
        tag: "Added",
        parts: [
          {
            text: "Release readiness checks, mentoring for other developers, and refactoring of legacy code.",
          },
        ],
      },
    ],
  },
  {
    id: "2.0",
    number: "Version 2.0",
    role: "Product Engineer, then Software Engineer, at entomo, April 2022 to April 2024",
    items: [
      {
        tag: "Added",
        parts: [
          { text: "Product Engineer from April to September 2022, then Software Engineer from October 2022." },
        ],
      },
      {
        tag: "Added",
        parts: [{ text: "Work on the Change Management module and other core modules." }],
        markers: ["[CONFIRM: module name]"],
      },
      {
        tag: "Added",
        parts: [
          {
            text: "The People 2.0 backend for the WorkWise workflows, a legacy revamp. I took the workflows from requirements analysis through the Java build, data migration and go-live in eight months, then supported them in production, with a wider team.",
            href: "/work/workflow-backend-spring-boot",
          },
        ],
      },
      {
        tag: "Changed",
        parts: [{ text: "This is where my professional Java work starts." }],
        markers: ["[CONFIRM: April 2022]"],
      },
    ],
  },
];

export const across: Version = {
  id: "across",
  number: "Across versions 2.0 and 3.0",
  role: "at entomo",
  items: [
    {
      tag: "Added",
      parts: [
        {
          text: "I led a Spring Boot upgrade proof of concept from 2.x to 3.x, with a risk and impact assessment and the compatibility fixes.",
          href: "/work/spring-boot-3-upgrade-case-study",
        },
      ],
    },
    {
      tag: "Fixed",
      parts: [{ text: "Feature stability, with fewer critical bugs." }],
      markers: [
        "[CONFIRM: which years, and a number if one exists. Leave it without a number if not.]",
      ],
    },
    {
      tag: "Fixed",
      parts: [
        {
          text: "Slow workflows and SQL queries, through workflow and database query optimisation.",
          href: "/work/spring-boot-sql-performance-tuning",
        },
      ],
    },
  ],
};

export const early: Version[] = [
  {
    id: "1.5",
    number: "Version 1.5",
    role: "Teaching myself Java",
    markers: ["[NEED: when]"],
    items: [
      {
        tag: "Added",
        parts: [{ text: "I taught myself Java. I started out of curiosity." }],
        markers: [
          "[NEED: when this was, and the first thing Ranga built with it, in one sentence. Ranga's answer so far: \"curious mind\". If he prefers not to give a date, the heading becomes \"Version 1.5, Teaching myself Java\".]",
        ],
      },
    ],
  },
  {
    id: "1.0",
    number: "Version 1.0",
    role: "Engineer at Safe Power Consultants, December 2020 to March 2022",
    items: [
      {
        tag: "Added",
        parts: [
          {
            text: "Engineer at Safe Power Consultants, Bengaluru. My first job after college, before I moved into Java.",
          },
        ],
        markers: ["[CONFIRM: say \"power systems\"]"],
      },
    ],
    markers: [
      "[NEED: one concrete thing Ranga did there, such as a type of project. Delete this line if there is nothing to say.]",
    ],
  },
  {
    id: "0.9",
    number: "Version 0.9",
    role: "Research Intern at Power Research and Development Consultants, February to May 2020",
    items: [
      {
        tag: "Added",
        parts: [{ text: "Research Intern at Power Research and Development Consultants." }],
      },
      {
        tag: "Added",
        parts: [{ text: "A Coursera course on electric power systems, 2020." }],
      },
    ],
  },
  {
    id: "0.1",
    number: "Version 0.1",
    role: "BTech student at Presidency University Bangalore, 2016 to 2020",
    items: [
      {
        tag: "Added",
        parts: [{ text: "BTech in Electrical and Electronics Engineering." }],
      },
    ],
  },
];

export const branches: Version[] = [
  {
    id: "branch-1.0",
    number: "Branch 1.0",
    role: "Founder of Java Talent Network, December 2025 to now",
    items: [
      {
        tag: "Added",
        parts: [
          {
            text: "Java Talent Network, a peer community for Java developers that I founded. I set the mission and roadmap, run mentorship and content, and talk to recruiters about partnerships.",
            href: "/beyond/java-talent-network-community",
          },
        ],
      },
    ],
  },
  {
    id: "branch-1.1",
    number: "Branch 1.1",
    role: "Websites",
    items: [
      {
        tag: "Added",
        parts: [
          {
            text: "The Java Talent Network website, which I designed and built.",
            href: "/beyond/java-talent-network-website",
          },
        ],
      },
      {
        tag: "Added",
        parts: [
          {
            text: "A website for Reva Packaging.",
            href: "/beyond/reva-packaging-website",
          },
        ],
        markers: ["[CONFIRM: date and Reva's yes]"],
      },
    ],
  },
];

export const comparePayload = {
  order: ["0.1", "0.9", "1.0", "1.5", "2.0", "3.0", "4.0"],
  versions: [...early].reverse().concat(versions).map((version) => ({
    id: version.id,
    heading: `${version.number}, ${version.role}`,
    items: version.items,
  })),
  across: {
    id: "across",
    heading: "Across versions 2.0 and 3.0 at entomo",
    items: across.items,
  },
};
