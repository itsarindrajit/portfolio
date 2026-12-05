import project1 from "../assets/projects/project-1.webp";
import project2 from "../assets/projects/Screenshot (7).png";
import profilePic from "../assets/WhatsApp Image 2026-02-05 at 2.37.10 AM.jpeg";
import logo from "../assets/Gemini_Generated_Image_bi0pazbi0pazbi0p.png";
import resumePdf from "../assets/arindrajit cv.pdf";

// Toggle sections on/off without editing component code
export const SECTIONS = {
  showTechnologies: true,
  showProjects: true,
  showExperience: false,
  showContact: true,
};

// Navbar logo and social links
// Supported icon keys: "linkedin", "github", "leetcode", "instagram"
export const NAVBAR = {
  logo,
  logoAlt: "Arindrajit Sadhukhan Logo",
  socials: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/arindrajit-sadhukhan-312473277",
      icon: "linkedin",
    },
    {
      name: "GitHub",
      url: "https://github.com/itsarindrajit",
      icon: "github",
    },
    {
      name: "LeetCode",
      url: "https://www.leetcode.com/u/Arindra_jit",
      icon: "leetcode",
    },
  ],
};

// Hero section content
export const HERO = {
  name: "Arindrajit Sadhukhan",
  role: "Student",
  bio: "High-performing BCA student seeking opportunities to apply strong fundamentals in programming and web technologies while gaining hands-on exposure to enterprise-scale software development, innovation, and global collaboration.",
  profileImage: profilePic,
  profileAlt: "Arindrajit Sadhukhan",
  resumePdf,
  resumeLabel: "Download Resume",
};

// Technologies section
// Supported icon keys: "html", "css", "java", "react", "springboot"
export const TECHNOLOGIES = [
  { name: "HTML5", icon: "html", colorClass: "text-orange-400", duration: 3 },
  { name: "CSS3", icon: "css", colorClass: "text-cyan-400", duration: 5 },
  { name: "Java", icon: "java", colorClass: "text-white", duration: 2 },
  { name: "React", icon: "react", colorClass: "text-cyan-400", duration: 6 },
  { name: "Spring Boot", icon: "springboot", colorClass: "text-green-500", duration: 4 },
];

// Projects section — add, edit, or reorder projects here
export const PROJECTS = [
  {
    title: "Reel Fact Checker",
    image: project2,
    description:
      "Built a full-stack short-form video fact-checking web application using React, Tailwind CSS, and Spring Boot. Integrated yt-dlp with cookie authentication and Groq Whisper for media extraction and transcription, paired with Gemini 1.5 Flash and Tavily Search for claim verification and point-based credibility scoring.",
    technologies: [
      "REACT",
      "TAILWIND CSS",
      "SPRING BOOT",
      "YT-DLP",
      "GROQ WHISPER",
      "GEMINI API",
      "TAVILY API",
    ],
    link: "https://fact-checker-bice.vercel.app/",
  },
  {
    title: "Global News Navigator",
    image: project1,
    description:
      "Developed a responsive ReactJS and Bootstrap application that fetches real-time headlines via NewsAPI. Integrated dynamic state management to filter news by country and category, optimizing API performance for global data. Designed a mobile-first UI with responsive cards to ensure a seamless cross-platform user experience.",
    technologies: ["HTML", "CSS", "REACT", "BOOTSTRAP"],
    link: "", // Optional: add live demo or GitHub URL
  },
];

// Experience section (set SECTIONS.showExperience = true above to display)
export const EXPERIENCES = [
  {
    year: "2023 - Present",
    role: "Senior Full Stack Developer",
    company: "Google Inc.",
    description:
      "Led a team in developing and maintaining web applications using JavaScript, React.js, and Node.js. Implemented RESTful APIs and integrated with MongoDB databases. Collaborated with stakeholders to define project requirements and timelines.",
    technologies: ["Javascript", "React.js", "Next.js", "mongoDB"],
  },
];

// Contact section
export const CONTACT = {
  address: "23,kasundia road,howrah,west bengal,india",
  phoneNo: "+91 7980341280",
  email: "arindrajitsadhukhan@gmail.com",
};
