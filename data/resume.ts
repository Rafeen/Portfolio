import { ResumeData } from "@/types";

/**
 * Resume data for portfolio and RAG context
 * Consolidated from multiple resume versions
 */
export const resumeData: ResumeData = {
  name: "Md Ishtiaque Sayeed Khan",
  title: "Software Engineer | AI/LLM & Backend Specialist",
  bio: "Software engineer with 7+ years of experience building robust backend systems and AI-powered solutions. Specialized in LLM integration, microservices architecture, and team leadership. Passionate about leveraging AI to solve complex problems and building tools that enhance developer productivity.",
  email: "rafeengunner@gmail.com",
  location: "Tokyo, Japan",
  
  experience: [
    {
      id: "1",
      company: "Cognizant (Apple Vendor)",
      position: "Software Engineer",
      startDate: "2022-09",
      endDate: null,
      description: "Leading development of AI-powered tools and backend systems for Apple's testing infrastructure",
      achievements: [
        "Architected and deployed LLM-driven log analysis platform reducing manual triage time by 70%",
        "Developed GoLang microservice for dynamic test script generation serving 100+ test pipelines",
        "Built Python LLM agents using Claude AI and RAG for automated error pattern recognition",
        "Led team of QE engineers, managing requirements analysis and stakeholder communication",
        "Created Splunk dashboards and Python tools for performance trend analysis and reliability assessment",
        "Developed Swift testing frameworks for IOT and media platforms with device provisioning automation"
      ],
      technologies: ["Python", "GoLang", "Swift", "Claude AI", "LangChain", "LangGraph", "RAG", "PostgreSQL", "Docker", "Splunk", "Prometheus", "Grafana"]
    },
    {
      id: "2",
      company: "Intelligent Business Systems",
      position: "Software Engineer",
      startDate: "2021-01",
      endDate: "2022-09",
      description: "Full-stack development of mobile and web applications",
      achievements: [
        "Developed and maintained Flutter applications for iOS and Android platforms",
        "Built PHP web applications and REST APIs for mobile app backends",
        "Implemented efficient database designs and backend architectures",
        "Collaborated with cross-functional teams to deliver client projects on time"
      ],
      technologies: ["Flutter", "PHP", "MySQL", "REST API", "iOS", "Android"]
    },
    {
      id: "3",
      company: "CodeSmith Tech",
      position: "Junior Software Engineer",
      startDate: "2018-09",
      endDate: "2020-11",
      description: "Backend development and database architecture",
      achievements: [
        "Developed and maintained Django web applications with complex business logic",
        "Designed optimized database schemas for high-traffic applications",
        "Implemented RESTful APIs and backend services",
        "Optimized database queries improving application performance by 40%"
      ],
      technologies: ["Python", "Django", "PostgreSQL", "MySQL", "REST API"]
    }
  ],
  
  skills: [
    // Languages
    { name: "Python", category: "languages", proficiency: 95 },
    { name: "GoLang", category: "languages", proficiency: 85 },
    { name: "Swift", category: "languages", proficiency: 80 },
    { name: "PHP", category: "languages", proficiency: 85 },
    { name: "JavaScript", category: "languages", proficiency: 80 },
    { name: "SQL", category: "languages", proficiency: 90 },
    
    // Frameworks & Tools
    { name: "Django", category: "frameworks", proficiency: 90 },
    { name: "Flutter", category: "frameworks", proficiency: 85 },
    { name: "FastAPI", category: "frameworks", proficiency: 85 },
    { name: "Flask", category: "frameworks", proficiency: 85 },
    
    // AI & LLM
    { name: "Claude AI", category: "frameworks", proficiency: 95 },
    { name: "LangChain", category: "frameworks", proficiency: 90 },
    { name: "LangGraph", category: "frameworks", proficiency: 90 },
    { name: "RAG (Retrieval-Augmented Generation)", category: "frameworks", proficiency: 92 },
    { name: "ChromaDB", category: "frameworks", proficiency: 85 },
    { name: "OpenAI API", category: "frameworks", proficiency: 90 },
    { name: "Ollama", category: "frameworks", proficiency: 80 },
    
    // Databases & Tools
    { name: "PostgreSQL", category: "tools", proficiency: 90 },
    { name: "MySQL", category: "tools", proficiency: 90 },
    { name: "Docker", category: "tools", proficiency: 85 },
    { name: "Git", category: "tools", proficiency: 95 },
    { name: "Splunk", category: "tools", proficiency: 85 },
    { name: "Grafana", category: "tools", proficiency: 80 },
    { name: "Prometheus", category: "tools", proficiency: 80 },
    { name: "AWS", category: "tools", proficiency: 75 },
    { name: "JIRA", category: "tools", proficiency: 85 },
    
    // Machine Learning
    { name: "Scikit-learn", category: "frameworks", proficiency: 85 },
    { name: "HDBSCAN", category: "frameworks", proficiency: 75 },
    { name: "Random Forest", category: "frameworks", proficiency: 80 },
    
    // Soft Skills
    { name: "Team Leadership", category: "soft-skills" },
    { name: "Requirements Analysis", category: "soft-skills" },
    { name: "Technical Documentation", category: "soft-skills" },
    { name: "Cross-functional Collaboration", category: "soft-skills" },
  ],
  
  projects: [
    {
      id: "1",
      title: "LLM-Driven Log Analysis & Error Triage Platform",
      description: "AI-powered platform for automated test failure analysis and error pattern recognition",
      longDescription: "Developed comprehensive LLM agents for automated error-pattern analysis using Claude AI and Graph-RAG. Built Python tools for trend detection, reliability evaluation, and rule-based debugging systems. Collaborated with cross-functional teams to scale triage workflows, reducing manual analysis time by 70%. Implemented HDBSCAN clustering for similar error grouping and automated report generation for stakeholders.",
      image: "/projects/llm-triage.png",
      tags: ["Python", "Claude AI", "RAG", "Graph-RAG", "Scikit-learn", "HDBSCAN", "Splunk"],
      featured: true
    },
    {
      id: "2",
      title: "Voice Assistant LLM Error Root Cause Finder",
      description: "Agentic workflow system for identifying root causes in voice assistant failures",
      longDescription: "Developed both deterministic and agentic workflows using LangGraph to analyze voice assistant automation test logs. System identifies root cause domains and groups similar failures to determine high-impact issues. Utilizes RAG for context retrieval and Claude AI for intelligent pattern matching.",
      image: "/projects/voice-assistant.png",
      tags: ["Python", "Claude AI", "LangGraph", "RAG", "Scikit-learn"],
      featured: true
    },
    {
      id: "3",
      title: "GoLang Microservice for Dynamic Test Scripts",
      description: "High-performance microservice for automated test script generation and device provisioning",
      longDescription: "Created a production microservice that transforms generic test scripts into device-class-specific scripts, assigns compatible devices from available pools, validates device-accessory pairing based on model and OS compatibility, and generates detailed error codes with automated diagnostics. Handles 100+ concurrent test pipelines with sub-second response times.",
      image: "/projects/golang-service.png",
      tags: ["GoLang", "PostgreSQL", "Docker", "Prometheus", "Grafana", "Microservices"],
      featured: true
    },
    {
      id: "4",
      title: "AI-Driven E-Learning Platform (Consultant)",
      description: "LLM-powered chatbot with adaptive study plan generation",
      longDescription: "Led development team to design and integrate an AI-driven chatbot handling student queries and leveraging LLM to generate adaptive study plans based on learning patterns and quiz performance. Implemented RAG and Graph-RAG for context-aware responses, and Random Forest models for performance prediction. Managed full development lifecycle from requirements to deployment.",
      image: "/projects/elearning.png",
      tags: ["Python", "OpenAI API", "RAG", "Graph-RAG", "LangChain", "LangGraph", "Random Forest"],
      liveUrl: "",
      featured: true
    },
    {
      id: "5",
      title: "Swift Testing Frameworks for IOT & Media Platforms",
      description: "Comprehensive test automation frameworks with device provisioning",
      longDescription: "Developed testing frameworks handling device provisioning and automated test execution for multiple paired devices (physical-physical, physical-virtual, virtual-virtual). Built device pairing scripts, maintained test suites and pipelines, collaborated with product engineers for bug resolution, and created extensive documentation for knowledge transfer.",
      image: "/projects/swift-testing.png",
      tags: ["Swift", "Python", "Automation", "IOT", "Testing"],
      featured: true
    },
    {
      id: "6",
      title: "Voice Assistant LLM Response Evaluator",
      description: "Automated quality assessment system for LLM-generated responses",
      longDescription: "Developed LLM evaluators to assess the quality of voice assistant responses. Implemented multi-dimensional evaluation metrics including accuracy, relevance, and coherence using Claude AI and RAG for context-aware assessment.",
      image: "/projects/llm-evaluator.png",
      tags: ["Python", "Claude AI", "RAG", "Scikit-learn"],
      featured: false
    },
    {
      id: "7",
      title: "Organic User Data Analysis for Voice Assistant",
      description: "Data analysis pipeline for test coverage gap identification",
      longDescription: "Analyzed voice-assistant usage data to identify missing test coverage gaps and auto-generate realistic natural-language test cases. Utilized Splunk for data visualization, reporting, and pattern detection across millions of user interactions.",
      image: "/projects/data-analysis.png",
      tags: ["Python", "Splunk", "Data Analysis"],
      featured: false
    },
    {
      id: "8",
      title: "Internal macOS Virtual Device Framework",
      description: "Framework enabling simultaneous execution across multiple virtual macOS devices",
      longDescription: "Developed framework allowing test labs to replace physical device fleets with efficient virtual devices, reducing hardware, space, and electricity costs by 60%. Enables simultaneous test execution across multiple virtual macOS instances.",
      image: "/projects/macos-framework.png",
      tags: ["Swift", "Python", "macOS", "Virtualization"],
      featured: false
    },
    {
      id: "9",
      title: "Golf Course GPS App (Freelance)",
      description: "Cross-platform GPS tracking app with gamification",
      longDescription: "Led development team to create GPS app tracking movement and play time in golf courses. Users earn points and in-game coins for Golfin Game app. Managed full development lifecycle, backend architecture design, and team coordination. Successfully launched on both App Store and Play Store.",
      image: "/projects/golf-app.png",
      tags: ["Flutter", "AWS Cognito", "iOS", "Android", "GPS"],
      liveUrl: "",
      githubUrl: "",
      featured: false
    },
    {
      id: "10",
      title: "Video Call App with AI Photo Merging",
      description: "Video call platform with AI-powered background replacement",
      longDescription: "Developed video call application where users can take pictures during call sessions. Post-processing AI changes backgrounds to make it appear users are together. Enabled Japanese idol fans to take remote photos with celebrities. Full-stack implementation with Flutter frontend and PHP backend.",
      image: "/projects/video-call.png",
      tags: ["Flutter", "PHP", "CodeIgniter", "MySQL", "AWS Cognito", "Computer Vision"],
      featured: false
    },
    {
      id: "11",
      title: "Team Leadership & Tool Development at Apple",
      description: "Leading QE team and internal tools development",
      longDescription: "Manage team of QE engineers, communicate with internal clients for requirements gathering, plan automation test strategies for large test domain coverage. Lead engineers developing LLM-powered agentic solutions for test triaging. Developed reporting tools and Splunk dashboards for stakeholders. Created comprehensive technical and non-technical documentation.",
      image: "/projects/team-leadership.png",
      tags: ["Python", "Claude AI", "Roo Code", "Splunk", "Confluence", "Streamlit", "Team Management"],
      featured: false
    }
  ],
  
  education: [
    {
      institution: "Shahjalal University of Science & Technology",
      degree: "Bachelor of Science (Engineering)",
      field: "Computer Science & Engineering",
      startDate: "2015-01",
      endDate: "2019-04"
    }
  ],
  
  certifications: []
};

/**
 * Generate context string for AI RAG
 * Comprehensive resume context for chatbot responses
 */
export function generateResumeContext(): string {
  const { name, title, bio, experience, skills, projects, education } = resumeData;
  
  let context = `I am ${name}, a ${title}. ${bio}\n\n`;
  
  context += `LOCATION: Tokyo, Japan\n`;
  context += `EXPERIENCE: 7+ years in software engineering\n\n`;
  
  // Experience
  context += "WORK EXPERIENCE:\n\n";
  experience.forEach(exp => {
    const endDate = exp.endDate ? exp.endDate : "Present";
    context += `${exp.position} at ${exp.company} (${exp.startDate} - ${endDate})\n`;
    context += `${exp.description}\n`;
    context += "Key Achievements:\n";
    exp.achievements.forEach(achievement => {
      context += `- ${achievement}\n`;
    });
    context += `Technologies: ${exp.technologies.join(", ")}\n\n`;
  });
  
  // Skills organized by category
  context += "TECHNICAL SKILLS:\n\n";
  
  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill.name);
    return acc;
  }, {} as Record<string, string[]>);
  
  context += `Programming Languages: ${skillsByCategory.languages?.join(", ") || ""}\n`;
  context += `Frameworks & Libraries: ${skillsByCategory.frameworks?.join(", ") || ""}\n`;
  context += `Tools & Platforms: ${skillsByCategory.tools?.join(", ") || ""}\n`;
  context += `Professional Skills: ${skillsByCategory["soft-skills"]?.join(", ") || ""}\n\n`;
  
  context += "AREAS OF EXPERTISE:\n";
  context += "- AI/LLM Integration: Claude AI, LangChain, LangGraph, RAG, Graph-RAG, OpenAI API\n";
  context += "- Backend Development: Python, GoLang, PHP, Microservices Architecture\n";
  context += "- Mobile Development: Flutter, Swift for iOS/Android\n";
  context += "- Testing & Automation: Test frameworks, CI/CD, Quality Engineering\n";
  context += "- Team Leadership: Managing QE teams, requirements analysis, stakeholder communication\n";
  context += "- Data Analysis: Splunk, Scikit-learn, HDBSCAN clustering\n\n";
  
  // Featured Projects
  context += "KEY PROJECTS:\n\n";
  projects.filter(p => p.featured).forEach(project => {
    context += `${project.title}\n`;
    context += `${project.longDescription || project.description}\n`;
    context += `Technologies: ${project.tags.join(", ")}\n\n`;
  });
  
  // Education
  if (education && education.length > 0) {
    context += "EDUCATION:\n";
    education.forEach(edu => {
      context += `${edu.degree} in ${edu.field}\n`;
      context += `${edu.institution} (Graduated ${edu.endDate})\n`;
    });
  }
  
  context += "\nCARRIER HIGHLIGHTS:\n";
  context += "- 7+ years of professional software development experience\n";
  context += "- Specialized in AI/LLM applications and backend systems\n";
  context += "- Led development teams and managed cross-functional projects\n";
  context += "- Experience with both product development and consulting\n";
  context += "- Strong track record of delivering production-grade solutions\n";
  
  return context;
}
