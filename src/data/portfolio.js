import { Github, Linkedin, Mail, Smartphone } from "lucide-react";

export const portfolioData = {
    personalInfo: {
        name: "Dipika Rajput",
        role: "Python Developer",
        bio: "I am a passionate Python Developer with a strong foundation in web development. I enjoy building efficient, scalable applications and solving complex problems with code. My expertise spans from backend development with Django to frontend interfaces.",
        email: "dipikarajput706@gmail.com",
        linkedin: "https://www.linkedin.com/in/dipika-rajput526/",
        github: "https://github.com/DipikaRajput526",
    },
    education: [
        {
            institution: "Sant Singaji Institute of Science & Management, Sandalpur",
            degree: "Bachelor of Computer Applications - BCA",
            year: "2023 - 2026",
            grade: "Pursuing"
        },
        {
            institution: "Stylus Public Higher Secondary School, Khategaon",
            degree: "Higher Secondary Education (PCM)",
            year: "2022 - 2023",
            grade: "Completed"
        },
        {
            institution: "Stylus Public Higher Secondary School, Khategaon",
            degree: "Secondary Education",
            year: "2020 - 2021",
            grade: "Completed"
        }
    ],
    skills: [
        { name: "HTML", category: "Frontend" },
        { name: "CSS", category: "Frontend" },
        { name: "JavaScript", category: "Frontend" },
        { name: "React", category: "Frontend" },
        { name: "Bootstrap", category: "Frontend" },
        { name: "Python", category: "Backend" },
        { name: "Django", category: "Backend" },
        { name: "Java", category: "Backend" },
        { name: "MySQL", category: "Database" },
        { name: "SQLite3", category: "Database" },
        { name: "VS Code", category: "Tools" },
        { name: "Antigravity", category: "Tools" },
        { name: "Git", category: "Tools" },
        { name: "GitHub", category: "Tools" },
        { name: "ChatGPT", category: "AI Tools" },
        { name: "GitHub Copilot", category: "AI Tools" },
        { name: "Amazon Q", category: "AI Tools" },
        { name: "Gemini", category: "AI Tools" },
    ],
    projects: [
        {
            title: "Smart Parking Management System",
            description: "A system to manage parking spaces efficiently, tracking availability and bookings.",
            techStack: ["Python", "Django", "PostgreSQL", "React", "Bootstrap", "Tailwind CSS"],
            github: "https://github.com/pavanbbca2023-del/smart-parking-management-system"
        },
        {
            title: "Hospital Management System",
            description: "Comprehensive software for managing hospital operations including patient records and appointments.",
            techStack: ["Java", "SQL"],
            github: "https://github.com/DipikaRajput526/JavaAndSql"
        },
        {
            title: "Ceramic Shop",
            description: "E-commerce platform for a ceramic shop showcasing products and managing orders.",
            techStack: ["HTML", "CSS", "JavaScript"],
            github: "https://github.com/DipikaRajput526/Ceramic-shop"
        },
        {
            title: "Tic-Tac-Toe Game",
            description: "A classic game implemented to demonstrate logic and UI skills.",
            techStack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
            github: "https://github.com/DipikaRajput526/TicTacToeGame"
        }
    ]
};
