import { Github, Linkedin, Mail } from "lucide-react";

export const recommendations = [
  {
    name: "Dr. A. Mensah",
    role: "AI Lecturer, University of Ghana",
    avatar: "https://i.pravatar.cc/80?img=11",
    quote:
      "Exodus shows exceptional curiosity in AI and machine learning. His ability to grasp complex concepts and apply them to real-world problems is remarkable.",
    color: "#5B6ABF",
  },
  {
    name: "Sarah K.",
    role: "Fellow Data Science Student",
    avatar: "https://i.pravatar.cc/80?img=5",
    quote:
      "Working with Exodus on our EDA project was amazing. He has a natural talent for data visualization and always finds patterns others miss.",
    color: "#2F3C7E",
  },
  {
    name: "Prof. E. Owusu",
    role: "IT Department, University of Ghana",
    avatar: "https://i.pravatar.cc/80?img=12",
    quote:
      "As a Short Course Tutor, Exodus demonstrated excellent communication skills. He made complex IT concepts accessible to over 20 students with patience and clarity.",
    color: "#8B9AD8",
  },
  {
    name: "Michael A.",
    role: "Software Engineering Peer",
    avatar: "https://i.pravatar.cc/80?img=53",
    quote:
      "Exodus is the go-to person when you're stuck on a Python problem. His deep understanding of algorithms and willingness to help makes him invaluable.",
    color: "#4a5999",
  },
  {
    name: "Grace T.",
    role: "Geospatial Research Group",
    avatar: "https://i.pravatar.cc/80?img=9",
    quote:
      "His vision for combining geospatial data with ML is inspiring. Exodus is building something that will genuinely impact location-based data in Africa.",
    color: "#5B6ABF",
  },
  {
    name: "Daniel O.",
    role: "Workshop Participant",
    avatar: "https://i.pravatar.cc/80?img=60",
    quote:
      "The IT workshop Exodus led was super helpful. I learned more about Microsoft Office in one session than I had in an entire semester!",
    color: "#2F3C7E",
  },
];

export const projects = [
  {
    title: "Exploratory Data Analysis (EDA)",
    description:
      "In-depth analysis using Python libraries like Pandas and Matplotlib.",
    tags: ["Data Science", "Python", "Visualization"],
    link: "#",
    github: "#",
  },
  {
    title: "ML Model Implementations",
    description:
      "Beginner-friendly implementations of machine learning algorithms.",
    tags: ["Machine Learning", "Scikit-Learn", "Algorithms"],
    link: "#",
    github: "#",
  },
  {
    title: "Geospatial Analysis Tool (WIP)",
    description:
      "Upcoming tool for analyzing location-based data.",
    tags: ["Geospatial", "AI", "Mapping"],
    link: "#",
    github: "#",
    isComingSoon: true,
  },
];

export const contactLinks = [
  {
    href: "mailto:exodusbnyame@gmail.com",
    icon: Mail,
    label: "Email",
    detail: "exodusbnyame@gmail.com",
  },
  {
    href: "https://github.com/EBNyame",
    icon: Github,
    label: "GitHub",
    detail: "github.com/EBNyame",
    external: true,
  },
  {
    href: "https://linkedin.com/in/exodus-blessed-nyame",
    icon: Linkedin,
    label: "LinkedIn",
    detail: "Exodus Blessed Nyame",
    external: true,
  },
];