export interface Project {
  id: number;
  name: string;
  description: string;
  language: string;
  githubUrl: string;
  liveUrl?: string;
  tags: string[];
  color: string;
}

export const projects: Project[] = [
  {
    id: 0,
    name: "Samaritan",
    description: "Backend API for managing charity operations and communications. Implements ASP.NET Core Web API with entity models, controllers, and endpoints to manage structured data. Secured with role-based logic (Admin / Subleader / Dialler roles).",
    language: "C# / ASP.NET Core",
    githubUrl: "https://github.com/kierllosmedhat/Samaritan",
    tags: ["ASP.NET Core", "C#", "SQL Server", "EF Core", "Role-Based Auth"],
    color: "green",
  },
  {
    id: 1,
    name: "E-Commerce Application",
    description: "A fully-featured e-commerce platform developed with Angular, TypeScript & Tailwind CSS. Includes product listings, cart management, and checkout flow.",
    language: "Angular / TypeScript",
    githubUrl: "https://github.com/KierllosMedhat/e-commerce-application",
    tags: ["Angular", "TypeScript", "Tailwind CSS", "HTML"],
    color: "blue",
  },
  {
    id: 2,
    name: "FakeBook",
    description: "A social media platform built with Angular, TypeScript & Tailwind CSS. Features include user profiles, posts, and real-time interactions.",
    language: "Angular / TypeScript",
    githubUrl: "https://github.com/KierllosMedhat/fake-book",
    liveUrl: "https://fake-book.vercel.app",
    tags: ["Angular", "TypeScript", "Tailwind CSS"],
    color: "green",
  },
  {
    id: 3,
    name: "Blood Donation Platform",
    description: "Blood Donation Management Platform for hospitals, donors & patients. Built with ASP.NET MVC, managing donations, appointments, and blood inventory.",
    language: "C# / ASP.NET MVC",
    githubUrl: "https://github.com/KierllosMedhat/Blood-Donation-Website",
    tags: ["ASP.NET MVC", "C#", "SQL Server", "Entity Framework"],
    color: "red",
  },
  {
    id: 4,
    name: "Order Management System",
    description: "A robust Order Management System REST API developed using ASP.NET Core, featuring full CRUD operations and secure endpoints.",
    language: "C# / ASP.NET Core",
    githubUrl: "https://github.com/KierllosMedhat/Order-Management-System",
    tags: ["ASP.NET Core", "Web API", "C#", "SQL Server"],
    color: "yellow",
  },
  {
    id: 5,
    name: "Social Application",
    description: "A JavaFX-based social media desktop application with user authentication, friend connections, and message sharing features.",
    language: "Java / JavaFX",
    githubUrl: "https://github.com/KierllosMedhat/social-application",
    tags: ["Java", "JavaFX", "OOP"],
    color: "purple",
  },
  {
    id: 6,
    name: "Elite Homes",
    description: "Real estate discovery platform showcasing properties in prime locations — from modern condos to luxury estates.",
    language: "HTML / CSS / JS",
    githubUrl: "https://github.com/KierllosMedhat/elite-homes",
    tags: ["HTML", "CSS", "JavaScript"],
    color: "blue",
  },
  {
    id: 7,
    name: "Contact Hub",
    description: "A contact management phonebook application allowing users to store, search, and manage their contacts efficiently.",
    language: "JavaScript",
    githubUrl: "https://github.com/KierllosMedhat/contact-hub",
    tags: ["JavaScript", "HTML", "CSS"],
    color: "green",
  },
  {
    id: 8,
    name: "Mudabbir Finance",
    description: "A personal finance dashboard to track income, expenses, and budgets for smarter financial decisions.",
    language: "HTML / CSS / JS",
    githubUrl: "https://github.com/KierllosMedhat/mudabbir",
    tags: ["HTML", "CSS", "JavaScript"],
    color: "yellow",
  },
  {
    id: 9,
    name: "Kanban Board",
    description: "A project management Kanban board with drag-and-drop task management across customizable columns.",
    language: "CSS / JS",
    githubUrl: "https://github.com/KierllosMedhat/kanban-board",
    tags: ["HTML", "CSS", "JavaScript"],
    color: "red",
  },
  {
    id: 10,
    name: "Cosmos Space App",
    description: "A space-themed demo application exploring the cosmos with interactive visual elements and animations.",
    language: "HTML / CSS",
    githubUrl: "https://github.com/KierllosMedhat/cosmos-space-app",
    tags: ["HTML", "CSS", "JavaScript"],
    color: "purple",
  },
];
