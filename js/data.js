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
    linkedinUrl: "https://www.linkedin.com/in/samiksha-kucheriya-001908424/",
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
    repositoryUrl: "https://github.com/S-AI-Projects/progit2",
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
        id: "pr-53",
        isPlaceholder: false,
        taskId: "R31-T041",
        prTitle: "add git reset demo and checks",
        whatIChanged: "Added a demo script and automated checks covering the git reset command — including soft, mixed, and hard reset modes with before/after state verification.",
        technicalReason: "git reset is one of the most misunderstood Git commands. Having a runnable demo with explicit checks helps learners build intuition about how the working tree, index, and HEAD pointer are affected differently by each reset mode.",
        prLink: "https://github.com/S-AI-Projects/progit2/pull/53",
        status: "open",
      },
      {
        id: "pr-54",
        isPlaceholder: false,
        taskId: "R31-T042",
        prTitle: "add git init state demo and checks",
        whatIChanged: "Added a demo that initializes a fresh Git repository and verifies the initial state — checking the default branch, absence of commits, and presence of the .git directory structure.",
        technicalReason: "Understanding what git init actually creates is foundational. Making the initial repo state explicit and testable removes guesswork for learners starting from zero.",
        prLink: "https://github.com/S-AI-Projects/progit2/pull/54",
        status: "open",
      },
      {
        id: "pr-55",
        isPlaceholder: false,
        taskId: "R31-T043",
        prTitle: "add reset --hard mistake and reflog recovery demo",
        whatIChanged: "Added a demo that intentionally simulates a destructive git reset --hard, then walks through recovering the lost commit using git reflog and git reset --hard <SHA>.",
        technicalReason: "Accidental hard resets are a common source of data-loss panic. Demonstrating reflog recovery as a concrete, reproducible exercise teaches learners that Git rarely loses data permanently — it just hides it.",
        prLink: "https://github.com/S-AI-Projects/progit2/pull/55",
        status: "open",
      },
      {
        id: "pr-56",
        isPlaceholder: false,
        taskId: "R31-T044",
        prTitle: "add git submodule add branch/remote behavior demo and checks",
        whatIChanged: "Added a demo showing how git submodule add behaves with explicit branch and remote options, with checks verifying the .gitmodules file content and the submodule tracking state.",
        technicalReason: "Submodule branch tracking is frequently misconfigured. Explicit behavioral checks catch the difference between what .gitmodules records versus what is actually checked out, preventing silent drift.",
        prLink: "https://github.com/S-AI-Projects/progit2/pull/56",
        status: "open",
      },
      {
        id: "pr-57",
        isPlaceholder: false,
        taskId: "R31-T045",
        prTitle: "add rerere and path quoting demo and checks",
        whatIChanged: "Added a demo enabling git rerere and demonstrating how Git records and replays conflict resolutions, alongside checks verifying correct path quoting behavior in filenames with special characters.",
        technicalReason: "rerere is a powerful but rarely-taught feature that saves repeated merge conflict effort. Including path quoting checks alongside it covers a real-world edge case where filenames with spaces or special characters cause unexpected command failures.",
        prLink: "https://github.com/S-AI-Projects/progit2/pull/57",
        status: "open",
      },
      {
        id: "pr-58",
        isPlaceholder: false,
        taskId: "R31-T046",
        prTitle: "compare git commit and git commit -a with checks",
        whatIChanged: "Added a side-by-side comparison demo showing the difference between git commit (staged files only) and git commit -a (auto-stages tracked modified files), with assertion checks verifying which files get committed in each case.",
        technicalReason: "Many beginners confuse -a with adding untracked files. Explicit checks that assert what ends up in the commit make the distinction unambiguous and testable, not just theoretical.",
        prLink: "https://github.com/S-AI-Projects/progit2/pull/58",
        status: "open",
      },
      {
        id: "pr-59",
        isPlaceholder: false,
        taskId: "R31-T047",
        prTitle: "add refspec failure and fetch repair demo with checks",
        whatIChanged: "Added a demo that triggers a refspec misconfiguration failure during git fetch, then demonstrates the repair steps — correcting the refspec and re-fetching — with checks confirming the refs are correctly resolved afterward.",
        technicalReason: "Refspec errors produce cryptic messages that are hard to debug without prior exposure. A reproducible failure-then-fix demo builds the mental model needed to diagnose and repair fetch issues confidently.",
        prLink: "https://github.com/S-AI-Projects/progit2/pull/59",
        status: "open",
      },
      {
        id: "pr-61",
        isPlaceholder: false,
        taskId: "R31-T048",
        prTitle: "add executable remotes test with omission check",
        whatIChanged: "Added a test verifying that executable remote helper scripts are correctly detected and invoked by Git, with an omission check confirming that missing or non-executable helpers are properly rejected.",
        technicalReason: "Remote helper executability is a silent failure mode — Git will simply not use a helper if it lacks the executable bit, with no obvious error. The omission check makes this invisible failure visible and testable.",
        prLink: "https://github.com/S-AI-Projects/progit2/pull/61",
        status: "open",
      },
      {
        id: "pr-62",
        isPlaceholder: false,
        taskId: "R31-T049",
        prTitle: "make client-hg prerequisites explicit with checks",
        whatIChanged: "Updated the client-hg setup to explicitly declare and verify its prerequisites (Mercurial, the hg remote helper) with pre-flight checks that fail fast with clear messages when dependencies are missing.",
        technicalReason: "Previously, missing prerequisites caused confusing mid-exercise failures. Making them explicit at the start provides actionable error messages and prevents wasted debugging time on environment issues unrelated to the learning objective.",
        prLink: "https://github.com/S-AI-Projects/progit2/pull/62",
        status: "open",
      },
      {
        id: "pr-63",
        isPlaceholder: false,
        taskId: "R31-T050",
        prTitle: "add predict-run-explain exercise for whitespace diff and core.whitespace config",
        whatIChanged: "Added a predict-run-explain exercise where learners first predict the output of git diff with whitespace changes, then run it, then compare against expected output — covering core.whitespace configuration and the --ignore-space-change flag.",
        technicalReason: "Whitespace diffs cause noise in code reviews and merge conflicts. The predict-run-explain format builds active reasoning skills rather than passive reading, and core.whitespace configuration is a practical tool learners can immediately apply to their own repositories.",
        prLink: "https://github.com/S-AI-Projects/progit2/pull/63",
        status: "open",
      },
    ],
  },

  /**
   * Add your projects here.
   */
  projects: [
    {
      id: "personal-portfolio",
      isPlaceholder: false,
      title: "Personal Portfolio Website",
      previewImage: "assets/portfolio-preview.svg",
      problemStatement:
        "Needed a personal digital space that feels creative, futuristic, and authentic to my first-year B.Tech AI/ML journey—without looking like a generic resume template or exaggerating my experience.",
      mySolution:
        "Built a responsive personal portfolio featuring a cinematic dark-red/orange visual system, interactive S&AI open-source contribution tracking, structured project blueprints, and honest states for upcoming milestones.",
      architecture:
        "Static modular architecture: semantic layout in index.html, design tokens and responsive styles in css/styles.css, centralized content configuration in js/data.js, and dynamic DOM rendering with IntersectionObserver animations in js/app.js.",
      technologies: ["HTML5", "CSS3", "JavaScript"],
      myContribution:
        "Design direction, personal copy, visual layout customization, portrait integration, and data configuration.",
      githubUrl: "https://github.com/samikshakucheriya/portfolio",
      docsUrl: "https://portfolio-samiksha2978.vercel.app/",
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
      detail: "No entries added yet.",
    },
    {
      category: "Certifications",
      isPlaceholder: true,
      title: "",
      detail: "No entries added yet.",
    },
    {
      category: "Competitions",
      isPlaceholder: true,
      title: "",
      detail: "No entries added yet.",
    },
    {
      category: "Awards",
      isPlaceholder: true,
      title: "",
      detail: "No entries added yet.",
    },
    {
      category: "Academic accomplishments",
      isPlaceholder: true,
      title: "",
      detail: "No entries added yet.",
    },
  ],
};

