/**
 * ============================================================================
 * SAMIKSHA KUCHERIYA — PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Edit this file to update your portrait, LinkedIn URL, S&AI repository link,
 * pull requests, projects, and future achievements.
 *
 * Leave placeholder fields as empty strings ("") until you have real details
 * to share. The UI automatically renders honest empty states and hides
 * unlinked items (like Git & GitHub) until real contributions or projects exist.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Samiksha Kucheriya",
    role: "Aspiring AI Engineer & Future Founder",
    status: "Currently exploring & building",
    availability: "Open to learning, collaborations & ideas",
    location: "India",
    email: "samikshakucheriya@gmail.com",
    githubUrl: "https://github.com/samikshakucheriya",
    // Paste your LinkedIn profile URL below when ready, e.g. "https://www.linkedin.com/in/your-handle/"
    linkedinUrl: "",
    // Add your photo to assets/portrait.jpg and set portraitSrc: "assets/portrait.jpg"
    portraitSrc: "assets/portrait.jpg",
    portraitAlt: "Portrait of Samiksha Kucheriya",
  },

  skills: [
    {
      category: "Programming",
      code: "01",
      items: [
        {
          name: "Python",
          level: "Beginner / Currently Learning",
          tag: "Core Focus",
          description:
            "Building fluency with syntax, data structures, problem-solving logic, and foundational scripts.",
          linkedFilter: "python",
        },
      ],
    },
    {
      category: "Developer Tools",
      code: "02",
      items: [
        {
          name: "Terminal / Command Line",
          level: "Learning",
          tag: "Daily Practice",
          description:
            "Getting comfortable navigating filesystems, running scripts, and understanding how software runs under the hood.",
          linkedFilter: "terminal",
        },
        {
          name: "Git & GitHub",
          level: "Collaborative Workflow",
          tag: "Linked to Contributions",
          description:
            "Branching, committing changes, opening pull requests, and collaborating on shared repositories.",
          // Only displayed automatically once a real project or S&AI contribution is linked
          requiresLinkedWork: true,
          linkedFilter: "git",
        },
      ],
    },
    {
      category: "Areas of Exploration",
      code: "03",
      items: [
        {
          name: "Artificial Intelligence",
          level: "Exploring",
          tag: "B.Tech Specialization",
          description:
            "Understanding core AI concepts, intelligent systems, and how modern models assist human creativity.",
          linkedFilter: "ai",
        },
        {
          name: "Machine Learning",
          level: "Exploring",
          tag: "Foundations",
          description:
            "Learning the mathematical and logical intuition behind systems that learn from patterns and data.",
          linkedFilter: "ml",
        },
        {
          name: "Problem Solving",
          level: "Active Practice",
          tag: "First Principles",
          description:
            "Breaking ambiguous problems down into structured, testable steps from scratch.",
          linkedFilter: "problem-solving",
        },
        {
          name: "Technology & Startups",
          level: "Deep Interest",
          tag: "Builder Mindset",
          description:
            "Studying how early-stage ideas evolve from sketches and prototypes into real products people use.",
          linkedFilter: "startups",
        },
      ],
    },
    {
      category: "Core Strengths",
      code: "04",
      items: [
        {
          name: "Public Speaking",
          level: "Core Strength",
          tag: "Stage & Pitch",
          description:
            "Communicating technical and startup ideas clearly with confidence in front of groups.",
        },
        {
          name: "Teamwork",
          level: "Core Strength",
          tag: "Collaboration",
          description:
            "Energized by building alongside peers, listening actively, and moving ideas forward together.",
        },
        {
          name: "Communication",
          level: "Core Strength",
          tag: "Clarity",
          description:
            "Bridging ideas, people, and execution through structured, thoughtful communication.",
        },
        {
          name: "Idea Generation",
          level: "Core Strength",
          tag: "Creative Thinking",
          description:
            "Connecting curiosity about technology with everyday problems to spark fresh product concepts.",
        },
      ],
    },
  ],

  saiContributions: {
    // Replace with your exact S&AI Projects repository URL when ready
    repositoryUrl: "",
    repositoryPlaceholder: "[INSERT MY EXACT S&AI PROJECTS REPOSITORY LINK HERE]",
    /**
     * Add each Pull Request as an object in this array.
     * Example filled item:
     * {
     *   id: "pr-1",
     *   isPlaceholder: false,
     *   taskId: "TASK-01",
     *   prTitle: "Fix input validation in ...",
     *   whatIChanged: "Updated ...",
     *   technicalReason: "Prevents ...",
     *   prLink: "https://github.com/.../pull/1",
     *   status: "merged" // "merged" | "open" | "closed"
     * }
     */
    pullRequests: [
      {
        id: "pr-slot-1",
        isPlaceholder: true,
        taskId: "",
        prTitle: "",
        whatIChanged: "",
        technicalReason: "",
        prLink: "",
        status: "",
      },
      {
        id: "pr-slot-2",
        isPlaceholder: true,
        taskId: "",
        prTitle: "",
        whatIChanged: "",
        technicalReason: "",
        prLink: "",
        status: "",
      },
    ],
  },

  /**
   * Add your projects here. Leave `isPlaceholder: true` on empty slots
   * until you have real project details to display.
   */
  projects: [
    {
      id: "project-slot-1",
      isPlaceholder: true,
      emptyHeadline: "Something is brewing.",
      emptySubline: "Project loading...",
      title: "",
      previewImage: "",
      problemStatement: "",
      mySolution: "",
      architecture: "",
      technologies: [],
      myContribution: "",
      githubUrl: "",
      docsUrl: "",
    },
    {
      id: "project-slot-2",
      isPlaceholder: true,
      emptyHeadline: "An idea is currently becoming reality.",
      emptySubline: "Project loading...",
      title: "",
      previewImage: "",
      problemStatement: "",
      mySolution: "",
      architecture: "",
      technologies: [],
      myContribution: "",
      githubUrl: "",
      docsUrl: "",
    },
  ],

  education: [
    {
      period: "First Year — Currently pursuing",
      badge: "CURRENT EDUCATION",
      degree: "B.Tech — Computer Science Engineering (AI & ML)",
      institution: "Newton School of Technology",
      details:
        "Building a strong foundation in Python, computational thinking, AI fundamentals, and collaborative software workflows.",
      current: true,
    },
    {
      period: "Previous Education",
      badge: "HIGHER SECONDARY",
      degree: "Class 12 — 76%",
      institution: "Golden Jubilee School",
      details: "Completed senior secondary schooling before stepping into Computer Science & AI.",
      current: false,
    },
    {
      period: "Previous Education",
      badge: "SECONDARY",
      degree: "Class 10 — 78%",
      institution: "Golden Jubilee School",
      details: "Built early academic curiosity and communication strengths.",
      current: false,
    },
  ],

  /**
   * Replace `placeholderText` with your real milestone details when earned.
   */
  achievements: [
    {
      category: "Hackathons",
      isPlaceholder: true,
      title: "",
      detail: "Editable slot — ready for your first hackathon build, sprint, or demo day.",
    },
    {
      category: "Certifications",
      isPlaceholder: true,
      title: "",
      detail: "Editable slot — add verified technical or AI/ML certifications as you complete them.",
    },
    {
      category: "Competitions",
      isPlaceholder: true,
      title: "",
      detail: "Editable slot — record coding contests, pitch events, or tech challenges.",
    },
    {
      category: "Awards",
      isPlaceholder: true,
      title: "",
      detail: "Editable slot — space reserved for future recognitions and honors.",
    },
    {
      category: "Academic accomplishments",
      isPlaceholder: true,
      title: "",
      detail: "Editable slot — capture standout coursework, projects, or research milestones.",
    },
  ],
};

