// ===== PORTFOLIO CONTENT =====
// Edit only this file to change your text, links and pictures.
// Image paths point to the /public/images folder.

// ----- HERO + ABOUT -----
export const profile = {
  name: "Claui H. Janiola",
  title: "IT Student and Aspiring Web Developer",
  summary:
    "I am an Information Technology student who enjoys building small, useful web applications. I like turning a clear problem into clean, working software, and I am currently focused on front-end development with React.",
  photo: "images/Janiola(1).jpg", // your picture
  resume: "Janiola_Resume.pdf",        // file in /public
};

// ----- SKILLS (grouped; each group becomes a tab) -----
export const skills = [
  { group: "Languages", items: ["JavaScript", "HTML", "CSS", "Python", "SQL", "Java", "C++", "Kotlin"] },
  { group: "Frameworks", items: ["React", "Node.js", "Bootstrap"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Figma", "Vite", "Android Studio"] },
  { group: "Databases", items: ["MySQL", "SQLite", "Firebase"] },
];

// ----- PROJECTS (at least 3 required) -----
// image = screenshot / visual preview of the project
export const projects = [
  {
    title: "EduTrack Android Application System",
    description: "A Cloud-Based Academic Task and Deadline Management System.",
    tech: ["Kotlin", "Java", "Firebase", "Android Studio"],
    image: "images/Project 1.png",
    repo: "https://github.com/clauijaniola-tech/IPT-FINAL-PROJECT.git",
    demo: "https://appetize.io/app/b_ccryjoiyub6vgp34e4jz3ofp4i", // leave "" if none
  },
  {
    title: "ExpenseTracker",
    description: "A simpleapp for tracking daily expenses. Add an amount and category, view the list in a table, delete entries, and see the total update automatically..",
    tech: ["Java Swing", "Java"],
    image: "images/Project 2.png",
    repo: "https://github.com/clauijaniola-tech/ExpenseTracker.git",
    demo: "https://clauijaniola-tech.github.io/ExpenseTracker/",
  },
  {
    title: "Foodaro",
    description: "A simple and convenient website for browsing menus, ordering favorite meals, and enjoying hassle-free online food ordering..",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "images/Project 3.png",
    repo: "https://github.com/clauijaniola-tech/HCI_project.git",
    demo: "https://clauijaniola-tech.github.io/HCI_project/",
  },
];

// ----- CONTACT LINKS -----
export const contacts = [
  { label: "GitHub", href: "https://github.com/clauijaniola-tech" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/claui-h-janiola-7b2a8b21b/" },
];
