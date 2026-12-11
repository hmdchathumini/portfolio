export const site = {
  name: "Dinithi Chathumini",
  role: "Information Technology Undergraduate & Software Developer",
  location: "Sri Lanka",
  headline:
    "Building web applications and software solutions that are clean, practical, and reliable.",
  about:
    "I'm an Information Technology undergraduate at the University of Moratuwa with a strong interest in software engineering and full-stack web development. I enjoy building practical applications, working with modern technologies, and turning ideas into reliable software solutions. Through academic and team projects, I have gained hands-on experience in web application development, backend development, databases, and IoT systems.",
  education: {
    institution: "University of Moratuwa",
    degree: "BSc (Hons) in Information Technology",
    period: "2023 – Present (Expected 2028)",
    coursework: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Software Engineering",
      "Web Development",
      "Object-Oriented Analysis & Design",
    ],
  },
  certificates: [
    {
      title: "Cloud Computing Fundamentals",
      issuer: "IBM SkillsBuild",
    },
    {
      title: "Java Intermediate",
      issuer: "SoloLearn",
    },
    {
      title: "Introduction to Programming Using Java",
      issuer: "SoloLearn",
    },
    {
      title: "Frontend for Beginners",
      issuer: "SoloLearn",
    },
    {
      title: "Introduction to SQL",
      issuer: "SoloLearn",
    },
  ],
  extracurricular: [
    {
      role: "Marketing Committee Member",
      organization:
        "IEEE Women in Engineering Student Branch Affinity Group – University of Moratuwa",
      period: "2025 – Present",
    },
  ],
  skills: {
    languages: ["Java", "TypeScript", "JavaScript", "Python"],
    frameworks: ["Spring Boot", "Next.js", "React.js", "Tailwind CSS", "Bootstrap"],
    databases: ["MySQL", "Microsoft SQL Server", "PostgreSQL", "MongoDB"],
    tools: ["REST APIs", "JWT", "Socket.io", "Webhooks", "GitHub"],
    iot: ["Arduino", "ESP32"],
    concepts: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Database Management",
      "Software Engineering",
      "Web Development",
      "Agile Development",
    ],
  },
  links: {
    email: "dinithichathumini878@gmail.com",
    github: "https://github.com/hmdchathumini",
    linkedin: "https://www.linkedin.com/in/dinithi-chathumini-746b64309/",
  },
  projects: [
    {
      title: "SwiftDrop",
      subtitle: "Delivering trust, every mile. · Event-Driven Microservices Platform",
      description:
        "Full-stack parcel delivery and courier management system built on a microservices architecture (Spring Cloud Gateway, RabbitMQ event bus, Redis rate limiting, database-per-service PostgreSQL 16, React 18 frontend). Supports four roles — Customer, Merchant, Courier, and Admin — covering parcel booking, dynamic pricing, courier dispatch, live tracking, and notifications. My role: Backend Developer & Notification Service Owner. Engineered the event-driven Notification Service (Java 21 / Spring Boot 3.4) consuming RabbitMQ dispatch events with two-layer idempotency, milestone filtering, HTML email delivery via Spring Mail, Flyway-managed audit schema, stateless JWT security, and full JUnit 5 / Mockito test coverage.",
      techStack: [
        "Java 21",
        "Spring Boot",
        "RabbitMQ",
        "PostgreSQL",
        "Flyway",
        "Spring Security",
        "JWT",
        "Docker",
        "React",
        "TypeScript",
        "Spring Cloud Gateway",
        "Redis",
        "JUnit 5",
        "GitHub Actions",
      ],
      githubUrl: "https://github.com/swiftdrop-ead-team/swiftdrop-courier-management",
      featured: true,
      type: "Microservices Platform",
    },
    {
      title: "FixZone",
      subtitle: "Smart Vehicle Service Management Platform",
      description:
        "A multi-tenant web platform designed to streamline vehicle service center operations, including service management, online bookings, customer management, and role-based workflows.",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Spring Boot", "PostgreSQL", "JWT"],
      githubUrl: "https://github.com/SyntaxSoulG10",
      featured: true,
      type: "Web Platform",
    },
    {
      title: "Smart Cube",
      subtitle: "IoT-Based Connected Device",
      description:
        "An IoT-based project developed as a team project, combining hardware and software components to create a practical connected system.",
      techStack: ["Arduino", "ESP32", "IoT"],
      githubUrl: "https://github.com/Electrocrew-team",
      featured: false,
      type: "IoT Project",
    },
    {
      title: "Learning Management System",
      subtitle: "Web-Based Educational Platform",
      description:
        "A web-based learning management system designed to support learning activities and provide a structured platform for managing educational content and interactions.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "JWT"],
      githubUrl: "https://github.com/NovaXHacklite",
      featured: false,
      type: "Web Application",
    },
  ],
} as const;
