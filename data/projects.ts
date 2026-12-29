import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "magic-arrow",
    title: "Magic Arrow",
    category: "Desktop AI",
    tagline: "An experimental voice-first assistant for Windows.",
    description:
      "A Windows desktop assistant exploring voice interaction, local speech recognition, and on-device language models through a compact on-screen interface.",
    problem:
      "Interacting with a desktop often means switching between applications and relying on separate keyboard, mouse, and voice workflows. Magic Arrow explores a more direct voice-led way to request and perform everyday computer tasks.",
    solution:
      "A local desktop assistant concept built around a translucent orb and conversation pill, with speech recognition and a locally hosted language model. The project is still in active development, so planned desktop actions are not presented as finished capabilities.",
    contribution: [
      "Designed and developed the orb and conversation-pill interface.",
      "Integrated Whisper small for local speech recognition.",
      "Connected Ollama with Qwen3 1.7B for local request-planning experiments.",
      "Explored Sherpa ONNX for wake-word activation and hands-free interaction.",
    ],
    technologies: [
      "Python",
      "Whisper small",
      "Ollama",
      "Qwen3 1.7B",
      "Sherpa ONNX",
      "Windows",
    ],
    status: "In Progress",
    date: "2026-12-28",
    featured: true,
    links: [
      {
        label: "Source code",
        href: "https://github.com/birenwithbrain/magic-arrow",
      },
    ],
    caseStudy: {
      architecture: [
        "Wake-word detection: Sherpa ONNX is being explored for hands-free activation.",
        "Speech recognition: Whisper small converts spoken requests into text.",
        "Request planning: Ollama runs the local Qwen3 1.7B model for intent and action-planning experiments.",
        "Desktop interaction: mouse and keyboard automation is the intended execution layer and remains under development.",
        "Interface: the orb and conversation pill communicate listening, processing, and response states.",
      ],
      implementation: [
        "Built a translucent orb interface with animated visual feedback.",
        "Developed a conversation pill to expose the assistant's interaction state.",
        "Integrated local speech recognition and an on-device language model.",
        "Explored wake-word activation to avoid continuously processing command audio.",
      ],
      challenges: [
        "Speech recognition can misinterpret application names and short commands.",
        "Local language-model output can be malformed and needs strict validation.",
        "Audio failures and unclear state transitions can leave the interface waiting for input.",
        "Desktop actions need predictable validation and recovery before execution.",
      ],
      lessonsLearned: [
        "Model output should be treated as untrusted input and validated before it can trigger desktop actions.",
        "Voice interfaces need explicit failure states and recovery paths, not only listening and success states.",
      ],
    },
  },
  {
    slug: "dynamic-island-for-windows",
    title: "Dynamic Island for Windows",
    category: "Windows Utility",
    tagline: "A desktop customization experiment built from an open-source fork.",
    description:
      "A Windows desktop customization experiment exploring an island-style interface for media, system information, notifications, and quick lookup.",
    problem:
      "Useful desktop signals and controls can be scattered across separate Windows applications and system surfaces. This experiment explores bringing several of them into one compact interface.",
    solution:
      "Forked and built an existing open-source Windows project locally, preserving its feature areas while experimenting with an AI-powered quick-lookup workflow.",
    contribution: [
      "Forked the upstream project and worked from its local source.",
      "Built a standalone Windows executable.",
      "Worked to preserve the existing feature areas while exploring integration changes.",
      "Experimented with Gemini API integration for quick lookup.",
    ],
    technologies: ["Windows", "Python", "Desktop UI", "Gemini API"],
    status: "Experiment",
    date: "2026-12-28",
    featured: true,
    links: [
      {
        label: "GitHub fork",
        href: "https://github.com/birenwithbrain/Dynamic-Island-for-Windows",
      },
    ],
    caseStudy: {
      architecture: [
        "The application is based on an existing open-source Windows project fork.",
        "The desktop interface brings together feature areas such as media controls, clock, weather, lyrics, visualizer, hardware information, notifications, and Bluetooth.",
        "Gemini API quick lookup was explored as an additional integration rather than a completed core capability.",
      ],
      implementation: [
        "Forked the project and set up the source locally.",
        "Built a standalone executable for Windows.",
        "Explored the quick-lookup integration while keeping the original feature set in scope.",
      ],
      challenges: [
        "The API experiment encountered rate-limit and authorization failures.",
        "Hosted model integrations need clear handling for quotas, credentials, and network failures.",
      ],
      outcomes: [
        "Produced a standalone Windows executable from the fork.",
        "The Gemini quick-lookup integration remains experimental and is not represented as a fully working feature.",
      ],
      lessonsLearned: [
        "Optional cloud integrations should fail gracefully without making the underlying desktop application unusable.",
        "API quotas, authorization, and network reliability need to be considered from the start.",
      ],
    },
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio Website",
    category: "Web Development",
    tagline: "A home for my engineering work, projects, and technical growth.",
    description:
      "A personal engineering portfolio built to present practical projects and make technical work easy for recruiters and engineering teams to understand.",
    problem:
      "Projects, experiments, and learning evidence can be spread across repositories and platforms. A focused portfolio provides one place to understand the work, the technologies behind it, and the decisions made along the way.",
    solution:
      "A Next.js portfolio with dedicated pages for the person, projects, credentials, resume, and contact information. Project information is maintained as typed TypeScript data rather than a separate content-processing system.",
    contribution: [
      "Designed and built the portfolio application and its core route structure.",
      "Established reusable layout, navigation, and page components.",
      "Created a structured project case-study model focused on problem, solution, contribution, and technical details.",
      "Set up the GitHub-based development workflow and Cloudflare Pages as the deployment target.",
    ],
    technologies: [
      "Next.js App Router",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Lucide React",
      "GitHub",
      "Cloudflare Pages",
    ],
    status: "In Progress",
    date: "2026-12-28",
    featured: true,
    links: [
      {
        label: "Live website",
        href: "https://birendrasasmal.in",
      },
      {
        label: "Source code",
        href: "https://github.com/birenwithbrain/birendrasasmal.in",
      },
    ],
    caseStudy: {
      architecture: [
        "Next.js App Router provides the page and route structure.",
        "React and TypeScript power the interface and typed project data.",
        "Tailwind CSS, shadcn/ui, and Lucide React provide the UI foundation.",
        "GitHub is used for source control and review; Cloudflare Pages is the selected deployment platform.",
      ],
      implementation: [
        "Created the core routes for Home, About, Projects, Certifications, Resume, and Contact.",
        "Built reusable site layout, navigation, footer, and project presentation components.",
        "Structured project case studies as typed data, separate from their visual presentation.",
        "Deferred DevOps Labs and the external-publication Blog section until the final content phase.",
      ],
      challenges: [
        "Keeping the initial scope focused while preserving room for a later visual transformation.",
        "Presenting technical work clearly without overstating unfinished projects or achievements.",
      ],
      lessonsLearned: [
        "Separating structured content from presentation makes the project easier to maintain and redesign.",
        "Completing core routes and user journeys before visual polish reduces rework.",
      ],
    },
  },

  {
    slug: "aws-path-based-routing-alb",
    title: "AWS Path-Based Routing with Application Load Balancer",
    category: "Cloud Networking",
    tagline: "Route application requests to the right backend using path-based listener rules.",
    description:
      "A hands-on AWS project demonstrating path-based routing with an Application Load Balancer, presented through a multi-cloud DevOps portal interface.",
    problem:
      "When an application exposes multiple services, sending every request to the same backend makes routing less flexible. Requests need to reach the appropriate service based on the requested URL path.",
    solution:
      "Configured an AWS Application Load Balancer to use path-based routing so incoming requests can be directed to the corresponding target group according to their URL path.",
    contribution: [
      "Built the multi-cloud DevOps portal interface used to present the project.",
      "Configured path-based request routing with an AWS Application Load Balancer.",
      "Organized application paths and their corresponding routing destinations.",
    ],
    technologies: [
      "Amazon Web Services",
      "Application Load Balancer",
      "Listener Rules",
      "Target Groups",
      "Path-Based Routing",
    ],
    status: "Completed",
    date: "2026-06",
    displayDate: "June 2026",
    featured: true,
    links: [],
    caseStudy: {
      architecture: [
        "Client requests enter through an AWS Application Load Balancer.",
        "Listener rules evaluate the request path and select the matching target group.",
        "The selected target group forwards the request to its registered application targets.",
        "A multi-cloud portal interface presents the project and its cloud-platform context.",
      ],
      implementation: [
        "Set up an Application Load Balancer for application traffic.",
        "Defined path-based listener rules for routing requests.",
        "Associated routing rules with the appropriate target groups.",
        "Presented the project through a multi-cloud DevOps portal interface.",
      ],
      challenges: [
        "Designing path rules so requests are matched to the intended application destination.",
        "Keeping routing configuration understandable as application paths and target groups are added.",
      ],
      outcomes: [
        "Completed a working path-based routing project using an AWS Application Load Balancer.",
        "Demonstrated how one load balancer can route requests to different application targets based on URL paths.",
      ],
      lessonsLearned: [
        "Path-based routing can support multiple application services behind a shared entry point.",
        "Listener rules and target groups should be planned together so routing behaviour remains predictable.",
      ],
    },
  },
  {
    slug: "aws-automated-log-archival",
    title: "Automated, Cost-Optimized AWS Logging Pipeline",
    category: "Cloud Operations",
    tagline: "An end-to-end AWS logging and archival pipeline.",
    description:
      "Built an AWS logging workflow to collect and archive Linux/EC2 log data using AWS services, with archived data available for querying through Athena.",
    problem:
      "Keeping operational logs available for investigation while managing long-term storage requires a repeatable collection and archival workflow.",
    solution:
      "Created an automated AWS logging and archival pipeline using EC2/Linux log sources, AWS logging and compute services, S3 storage, and Athena for querying archived data.",
    contribution: [
      "Built the end-to-end logging and archival workflow.",
      "Worked with Linux and EC2 log sources and AWS services in the pipeline.",
      "Used Amazon S3 as the log archive destination.",
      "Prepared archived log data for querying with Amazon Athena.",
    ],
    technologies: [
      "Amazon EC2",
      "Linux",
      "Amazon CloudWatch",
      "AWS Lambda",
      "Amazon S3",
      "Amazon Athena",
    ],
    status: "Completed",
    date: "2026",
    featured: true,
    links: [],
    caseStudy: {
      architecture: [
        "Linux/EC2 workloads provide the operational log data.",
        "AWS logging services collect and make the log data available to the workflow.",
        "AWS Lambda supports automated processing and archival steps.",
        "Amazon S3 stores the archived log data.",
        "Amazon Athena provides a way to query the archived data.",
      ],
      implementation: [
        "Set up the AWS logging and archival workflow around Linux/EC2 log data.",
        "Used AWS Lambda to automate log-processing and export steps.",
        "Stored archived logs in Amazon S3.",
        "Prepared the archived data for querying through Amazon Athena.",
      ],
      challenges: [
        "Coordinating log collection, processing, storage, and querying across multiple AWS services.",
        "Balancing log availability and retention needs with storage-cost considerations.",
      ],
      outcomes: [
        "Completed an end-to-end AWS log collection and archival pipeline.",
        "Made archived log data available for analysis through Amazon Athena.",
      ],
      lessonsLearned: [
        "Separating log collection, processing, archival, and querying responsibilities makes the pipeline easier to reason about.",
        "Storage lifecycle and retention decisions are important parts of cost-aware logging design.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(limit = 3): Project[] {
  return projects.filter((project) => project.featured).slice(0, limit);
}
