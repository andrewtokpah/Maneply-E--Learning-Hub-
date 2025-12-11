
import { Course, CourseContent, LeaderboardEntry, Transaction } from './types';

export const CATEGORIES = [
  "All",
  "Marketing",
  "Design",
  "Development",
  "Data",
  "Cloud & Security",
  "Business",
  "AI & Innovation"
];

export const COURSES: Course[] = [
  // --- Development ---
  {
    id: "dev-react-1",
    title: "Professional React.js Certification",
    category: "Development",
    price: 15,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Master the industry-standard frontend library. From Hooks to Next.js.",
    instructor: "Frontend Masters",
    lessons: 45,
    duration: "40 Hours",
    level: "Intermediate",
    rating: 4.9,
    reviewCount: 850,
    benefits: [
      "Build Scalable SPAs with React 18",
      "Master State Management (Redux/Context)",
      "Integrate REST & GraphQL APIs",
      "Server-Side Rendering with Next.js"
    ],
    opportunities: [
      "Senior Frontend Developer",
      "React Native Engineer",
      "Full Stack Developer",
      "UI/UX Tech Lead"
    ]
  },
  {
    id: "dev-4",
    title: "CS50: Introduction to Python",
    category: "Development",
    price: 10,
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "A Harvard-standard introduction to computer science using Python.",
    instructor: "Dr. A. Cooper",
    lessons: 20,
    duration: "10 Hours",
    level: "Beginner",
    rating: 4.9,
    reviewCount: 500,
    benefits: [
      "Algorithmic Thinking",
      "Data Structures & Algorithms",
      "Web Automation",
      "Data Science Foundations"
    ],
    opportunities: [
      "Python Developer",
      "Backend Engineer",
      "Data Analyst",
      "Automation Engineer"
    ]
  },
  // --- Data ---
  {
    id: "data-sql-1",
    title: "Complete SQL Database Mastery",
    category: "Data",
    price: 12,
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Learn to design, query, and manage relational databases with MySQL and PostgreSQL.",
    instructor: "Data Camp Pro",
    lessons: 25,
    duration: "15 Hours",
    level: "Beginner",
    rating: 4.8,
    reviewCount: 320,
    benefits: ["Complex Queries & Joins", "Database Normalization", "Stored Procedures", "Performance Tuning"],
    opportunities: ["Database Administrator", "Backend Developer", "Data Analyst"]
  },
  // --- Marketing ---
  {
    id: "mkt-1",
    title: "Google Digital Marketing Professional",
    category: "Marketing",
    price: 12,
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "The complete industry-standard curriculum for modern digital marketers.",
    instructor: "Google Certified Experts",
    lessons: 45,
    duration: "20 Hours",
    level: "Beginner",
    rating: 4.7,
    reviewCount: 420,
    benefits: [
      "SEO & SEM Mastery",
      "Social Media Analytics",
      "Email Marketing Automation",
      "Performance Marketing Strategy"
    ],
    opportunities: [
      "Digital Marketing Manager",
      "SEO Specialist",
      "Growth Hacker",
      "Brand Manager"
    ]
  },
  // --- Cloud ---
  {
    id: "cld-ess-1",
    title: "Cloud Computing Essentials",
    category: "Cloud & Security",
    price: 20,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Understand the basics of AWS, Azure, and Google Cloud Platform.",
    instructor: "Cloud Ninja",
    lessons: 15,
    duration: "10 Hours",
    level: "Beginner",
    rating: 4.6,
    reviewCount: 95,
    benefits: ["IaaS/PaaS/SaaS Concepts", "Cloud Security Fundamentals", "Virtualization & Containers", "Cost Management"],
    opportunities: ["Cloud Support Associate", "SysAdmin", "DevOps Junior", "Solutions Architect Associate"]
  },
  // --- Business ---
  {
    id: "prod-gdrive-1",
    title: "Google Drive & Storage Management",
    category: "Business",
    price: 5,
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Master file organization, sharing permissions, and cloud storage optimization.",
    instructor: "Productivity Pro",
    lessons: 8,
    duration: "4 Hours",
    level: "Beginner",
    rating: 4.5,
    reviewCount: 80,
    benefits: ["Advanced File Organization", "Collaboration & Permissions", "Security Best Practices", "Workflow Efficiency"],
    opportunities: ["Virtual Assistant", "Project Coordinator", "Office Administrator"]
  },
  // --- AI ---
  {
    id: "ai-prompt-1",
    title: "Prompt Engineering for Developers",
    category: "AI & Innovation",
    price: 25,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Learn how to effectively communicate with LLMs like GPT-4 and Gemini to build applications.",
    instructor: "AI Research Lab",
    lessons: 12,
    duration: "8 Hours",
    level: "Advanced",
    rating: 5.0,
    reviewCount: 150,
    benefits: ["Zero-shot & Few-shot Prompting", "Chain of Thought Reasoning", "LLM Integration API", "Fine-tuning Basics"],
    opportunities: ["AI Engineer", "Prompt Engineer", "Tech Product Manager"]
  }
];

// --- Mock Data ---

export const LEADERBOARD_DATA: LeaderboardEntry[] = [
  { rank: 1, name: "Sarah Jenkins", xp: 12500, title: "Code Ninja", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" },
  { rank: 2, name: "Michael T.", xp: 11200, title: "Design Guru", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" },
  { rank: 3, name: "Emmanuel B.", xp: 9800, title: "Aspiring Dev", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" },
  { rank: 4, name: "Jessica L.", xp: 8500, title: "Marketing Pro", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop" },
  { rank: 5, name: "David K.", xp: 7200, title: "Data Wizard", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop" },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "tx-1", type: "deposit", amount: 50, date: "2024-03-01", description: "Top up via MTN MoMo", status: "completed" },
  { id: "tx-2", type: "purchase", amount: -15, date: "2024-03-02", description: "Course: React Certification", status: "completed" },
  { id: "tx-3", type: "certificate", amount: -5, date: "2024-03-10", description: "Cert Generation Fee", status: "completed" },
];

// --- Course Content Database (Global Standard) ---

export const GENERIC_COURSE_CONTENT: CourseContent = {
  courseId: "generic",
  modules: [
    {
      id: "gen-m1",
      title: "Module 1: Introduction",
      lessons: [
        { id: "l1", title: "Course Welcome", type: "video", content: "https://www.youtube.com/embed/ScMzIvxBSi4", duration: "5 min", xp: 20 },
        { id: "l2", title: "Reading Materials", type: "reading", content: "Welcome to the course! Please review the attached syllabus below.\n\nThis course is self-paced. You can complete modules in any order, but we recommend following the sequence.", duration: "5 min", xp: 10 }
      ]
    }
  ]
};

export const COURSE_CONTENTS: Record<string, CourseContent> = {
  // --- React Standard Curriculum ---
  "dev-react-1": {
    courseId: "dev-react-1",
    modules: [
      {
        id: "react-m1",
        title: "Module 1: Modern Javascript & ES6+",
        lessons: [
          {
            id: "react-l1",
            title: "ES6 Features: Arrow Functions",
            type: "video",
            content: "https://www.youtube.com/embed/NCwa_xi0Uuc",
            duration: "15 min",
            description: "Understanding the modern JS syntax essential for React.",
            xp: 50
          },
          {
            id: "react-l2",
            title: "Reading: Async/Await & Promises",
            type: "reading",
            content: "Modern web apps rely heavily on asynchronous data fetching. Learn how to handle Promises cleanly.\n\n1. The Promise Object: Represents the eventual completion (or failure) of an asynchronous operation and its resulting value.\n\n2. async/await: A cleaner syntax to work with Promises, making asynchronous code look and behave a little more like synchronous code.\n\nExample:\nconst fetchData = async () => {\n  const response = await fetch('/api');\n  const data = await response.json();\n  return data;\n}",
            duration: "10 min",
            xp: 30
          }
        ]
      },
      {
        id: "react-m2",
        title: "Module 2: React Fundamentals",
        lessons: [
          {
            id: "react-l3",
            title: "JSX & Virtual DOM",
            type: "video",
            content: "https://www.youtube.com/embed/7MVivdnCk44",
            duration: "12 min",
            description: "How React updates the UI efficiently using the reconciliation process.",
            xp: 50
          },
          {
             id: "react-q1",
             title: "Fundamentals Assessment",
             type: "quiz",
             duration: "10 min",
             xp: 100,
             questions: [
                { id: 1, question: "What prevents XSS attacks in React?", options: ["JSX Escaping", "Virtual DOM", "Redux"], correctAnswer: 0 },
                { id: 2, question: "Keys in lists must be...", options: ["Random", "Unique", "Sequential"], correctAnswer: 1 }
             ]
          }
        ]
      },
      {
        id: "react-m3",
        title: "Module 3: Hooks & State Management",
        lessons: [
           { id: "react-l4", title: "useState & useEffect Deep Dive", type: "video", content: "https://www.youtube.com/embed/4sWMSwLM384", duration: "20 min", xp: 60 }
        ]
      }
    ]
  },

  // --- Python Standard Curriculum ---
  "dev-4": {
    courseId: "dev-4",
    modules: [
      {
        id: "py-m1",
        title: "Week 0: Functions & Variables",
        lessons: [
          { id: "py-l1", title: "Lecture: Variables", type: "video", content: "https://www.youtube.com/embed/JP7ITIBGzNE", duration: "50 min", description: "CS50 Introduction to Python.", xp: 100 },
          { 
            id: "py-l2", 
            title: "Reading: PEP 8 Style Guide", 
            type: "reading", 
            content: "PEP 8 is the style guide for Python code. Following these conventions makes your code more readable.\n\n- Use 4 spaces per indentation level.\n- Wrap lines so that they don't exceed 79 characters.\n- Use snake_case for function and variable names.\n- Use CamelCase for class names.\n\nConsistency with this style guide is important. Projects that don't follow it are harder to maintain.", 
            duration: "15 min", 
            xp: 50 
          }
        ]
      },
      {
        id: "py-m2",
        title: "Week 1: Conditionals",
        lessons: [
          { id: "py-l3", title: "Lecture: Conditionals", type: "video", content: "https://www.youtube.com/embed/m9n2f9lhtrw", duration: "45 min", xp: 100 },
          { id: "py-q1", title: "Week 1 Quiz", type: "quiz", duration: "15 min", xp: 80, questions: [
             { id: 1, question: "What is the boolean operator for 'and'?", options: ["&", "and", "&&"], correctAnswer: 1 },
             { id: 2, question: "Which keyword starts a conditional block?", options: ["switch", "when", "if"], correctAnswer: 2 }
          ]}
        ]
      }
    ]
  },

  // --- Marketing Curriculum ---
  "mkt-1": {
    courseId: "mkt-1",
    modules: [
      {
        id: "mkt-m1",
        title: "Module 1: Digital Marketing Fundamentals",
        lessons: [
          { id: "mkt-l1", title: "What is Digital Marketing?", type: "video", content: "https://www.youtube.com/embed/bixR-KIJKYM", duration: "10 min", description: "Overview of the digital landscape.", xp: 30 },
          { 
            id: "mkt-l2", 
            title: "Reading: The AIDA Model", 
            type: "reading", 
            content: "The AIDA model identifies the cognitive stages an individual goes through during the buying process.\n\n1. Awareness: Creating brand awareness or affiliation with your product or service.\n2. Interest: Generating interest in the benefits of your product or service, and sufficient interest to encourage the buyer to start to research further.\n3. Desire: For your product or service through an 'emotional connection', showing your brand personality.\n4. Action: Move the buyer to interacting with your company and taking the next step ie. downloading a brochure, joining the newsletter, or engaging in live chat.", 
            duration: "15 min", 
            xp: 20 
          }
        ]
      },
      {
        id: "mkt-m2",
        title: "Module 2: SEO & Content",
        lessons: [
          { id: "mkt-l3", title: "SEO for Beginners", type: "video", content: "https://www.youtube.com/embed/DvwS7cV9GmQ", duration: "25 min", description: "Keyword research and on-page optimization.", xp: 50 },
          { id: "mkt-q1", title: "Marketing Strategy Quiz", type: "quiz", duration: "10 min", xp: 50, questions: [
            { id: 1, question: "What does SEO stand for?", options: ["Search Engine Optimization", "Social Engagement Online", "Site Efficiency Output"], correctAnswer: 0 },
            { id: 2, question: "Which is a 'Paid' channel?", options: ["Organic Search", "Email Newsletter", "Google Ads"], correctAnswer: 2 }
          ]}
        ]
      }
    ]
  },

  // --- Cloud Essentials Curriculum ---
  "cld-ess-1": {
    courseId: "cld-ess-1",
    modules: [
      {
        id: "cld-m1",
        title: "Module 1: Introduction to the Cloud",
        lessons: [
          { id: "cld-l1", title: "Cloud Computing in 6 Minutes", type: "video", content: "https://www.youtube.com/embed/M988_fsOSWo", duration: "6 min", description: "Basic definitions of cloud computing.", xp: 20 },
          { 
            id: "cld-l2", 
            title: "Reading: IaaS vs PaaS vs SaaS", 
            type: "reading", 
            content: "Understanding Cloud Service Models:\n\nIaaS (Infrastructure as a Service): You manage the OS, Middleware, Runtime, Data, and Applications. The provider manages Virtualization, Servers, Storage, and Networking. (e.g., AWS EC2)\n\nPaaS (Platform as a Service): You manage the Data and Applications. The provider manages the rest. (e.g., Google App Engine)\n\nSaaS (Software as a Service): You just use the software. The provider manages everything. (e.g., Google Drive, Gmail)", 
            duration: "10 min", 
            xp: 30 
          }
        ]
      },
      {
        id: "cld-m2",
        title: "Module 2: AWS Core Services",
        lessons: [
          { id: "cld-l3", title: "EC2 and S3 Explained", type: "video", content: "https://www.youtube.com/embed/3XFODhq6vJI", duration: "15 min", description: "Compute and Storage on AWS.", xp: 40 },
          { id: "cld-q1", title: "Cloud Concepts Quiz", type: "quiz", duration: "10 min", xp: 50, questions: [
            { id: 1, question: "Gmail is an example of?", options: ["IaaS", "PaaS", "SaaS"], correctAnswer: 2 },
            { id: 2, question: "Which AWS service is for storage?", options: ["EC2", "S3", "Lambda"], correctAnswer: 1 }
          ]}
        ]
      }
    ]
  },

  // --- SQL Curriculum ---
  "data-sql-1": {
    courseId: "data-sql-1",
    modules: [
      {
        id: "sql-m1",
        title: "Module 1: SQL Basics",
        lessons: [
           { id: "sql-l1", title: "SQL Tutorial for Beginners", type: "video", content: "https://www.youtube.com/embed/7S_tz1z_5bA", duration: "60 min", description: "Full course on selecting data.", xp: 100 },
           {
             id: "sql-l1b",
             title: "Reading: Types of Databases",
             type: "reading",
             content: "There are two main types of databases:\n\n1. Relational Databases (SQL): Data is stored in tables with rows and columns. Relationships are defined by keys. Examples: MySQL, PostgreSQL, Oracle.\n\n2. Non-Relational Databases (NoSQL): Data is stored in flexible formats like documents, key-value pairs, or graphs. Examples: MongoDB, Redis, Cassandra.\n\nSQL is best for structured data with clear relationships, while NoSQL is better for unstructured data or rapid scaling.",
             duration: "10 min",
             xp: 20
           }
        ]
      },
      {
        id: "sql-m2",
        title: "Module 2: Filtering Data",
        lessons: [
           { id: "sql-l2", title: "Reading: The WHERE Clause", type: "reading", content: "The WHERE clause is used to filter records.\n\nIt is used to extract only those records that fulfill a specified condition.\n\nSyntax:\nSELECT column1, column2\nFROM table_name\nWHERE condition;\n\nExample:\nSELECT * FROM Customers\nWHERE Country='Mexico';", duration: "10 min", xp: 30 },
           { id: "sql-q1", title: "Query Quiz", type: "quiz", duration: "10 min", xp: 50, questions: [
             { id: 1, question: "Which keyword retrieves data?", options: ["GET", "SELECT", "FETCH"], correctAnswer: 1 },
             { id: 2, question: "Which symbol selects ALL columns?", options: ["%", "*", "ALL"], correctAnswer: 1 }
           ]}
        ]
      }
    ]
  },

  // --- Google Drive Curriculum ---
  "prod-gdrive-1": {
    courseId: "prod-gdrive-1",
    modules: [
      {
        id: "gd-m1",
        title: "Module 1: Getting Started",
        lessons: [
          { id: "gd-l1", title: "Google Drive Tutorial", type: "video", content: "https://www.youtube.com/embed/l7V14_j_L_g", duration: "15 min", xp: 20 },
          { id: "gd-l2", title: "Reading: Understanding Permissions", type: "reading", content: "When sharing files in Google Drive, you can choose from three levels of access:\n\n1. Viewer: People can look at the file, but they can't change it or share it with others.\n2. Commenter: People can make comments and suggestions, but they can't change or share the file.\n3. Editor: People can make changes, accept or reject suggestions, and share the file with others.\n\nAlways use the principle of least privilege: give people only the access they need to do their job.", duration: "10 min", xp: 20 }
        ]
      },
      {
        id: "gd-m2",
        title: "Module 2: Organization",
        lessons: [
          { 
             id: "gd-l3", 
             title: "Reading: Folder Structures", 
             type: "reading", 
             content: "A good folder structure is key to productivity.\n\nTip 1: Create broad categories (e.g., 'Work', 'Personal', 'Finance').\nTip 2: Use sub-folders for specific projects or years (e.g., 'Work > Project A', 'Finance > 2024').\nTip 3: Use color coding. Right-click a folder and select 'Change color' to make important folders stand out visually.", 
             duration: "5 min", 
             xp: 15 
          },
          { id: "gd-q1", title: "Productivity Quiz", type: "quiz", duration: "5 min", xp: 30, questions: [
            { id: 1, question: "How do you star a file?", options: ["Right click > Add to Starred", "Double click", "Drag to trash"], correctAnswer: 0 }
          ]}
        ]
      }
    ]
  },

  // --- AI Prompt Engineering Curriculum ---
  "ai-prompt-1": {
    courseId: "ai-prompt-1",
    modules: [
      {
        id: "ai-m1",
        title: "Module 1: LLM Fundamentals",
        lessons: [
           { id: "ai-l1", title: "How LLMs Work", type: "video", content: "https://www.youtube.com/embed/zjkBMFhNj_g", duration: "20 min", xp: 40 },
           { 
             id: "ai-l2", 
             title: "Reading: Zero-shot vs Few-shot", 
             type: "reading", 
             content: "Prompting strategies are essential for getting good results from AI.\n\nZero-shot Prompting:\nAsking the model to do something without giving it any examples.\nExample: 'Classify the sentiment of this tweet: I love this movie.'\n\nFew-shot Prompting:\nProviding a few examples in the prompt to guide the model's style and format.\nExample:\n'Classify the sentiment:\n1. I hate rain. -> Negative\n2. Sun is great. -> Positive\n3. This movie is okay. ->'", 
             duration: "15 min", 
             xp: 30 
           }
        ]
      },
      {
        id: "ai-m2",
        title: "Module 2: Advanced Prompting",
        lessons: [
           { 
             id: "ai-l3", 
             title: "Reading: Chain of Thought", 
             type: "reading", 
             content: "Chain of Thought (CoT) prompting encourages the LLM to explain its reasoning step-by-step before giving the final answer.\n\nThis drastically improves performance on complex math or logic problems.\n\nStandard Prompt: 'Roger has 5 balls. He buys 2 cans of tennis balls. Each can has 3 balls. How many balls does he have now?'\n\nCoT Prompt: 'Roger has 5 balls. He buys 2 cans of tennis balls. Each can has 3 balls. How many balls does he have now? Let's think step by step.'", 
             duration: "15 min", 
             xp: 40 
           },
           { id: "ai-q1", title: "Prompting Quiz", type: "quiz", duration: "10 min", xp: 50, questions: [
             { id: 1, question: "What is 'Chain of Thought'?", options: ["A blockchain term", "Asking the AI to explain its reasoning step-by-step", "Connecting multiple AIs"], correctAnswer: 1 }
           ]}
        ]
      }
    ]
  },

  // --- Fallback for others ---
  "generic": GENERIC_COURSE_CONTENT
};
