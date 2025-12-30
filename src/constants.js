// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import csharpLogo from './assets/tech_logo/csharp.png';
import cLogo from './assets/tech_logo/c.png';

// Experience Section Logo's
import GSSOC from './assets/company_logo/GSSOC.png';
import logo1 from './assets/company_logo/logo1.png';

// Education Section Logo's
import iiitdmj from './assets/education_logo/iiitdmj-logo.jpg';
import SPS from './assets/education_logo/SPS.png';

// Project Logos
import newsMagImg from './assets/work_logo/News mag.jpeg';
import bmiImg from './assets/work_logo/BMI Calculator.jpg';
import amazonCloneImg from './assets/work_logo/Amazon Clone.jpeg';
import pictoPyImg from './assets/work_logo/PictoPy.jpg';
import taskManagerImg from './assets/work_logo/Task-manager app.jpeg';
import ticTacToeImg from './assets/work_logo/tic-tac-toe.png';

// Skills Data
export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
];

// Experience Data
export const experiences = [
  {
    id: 0,
    img: GSSOC,
    role: "Open Source Developer",
    company: "GirlScript Summer of Code (GSSOC)",
    date: "Aug 2025 - Oct 2025",
    desc: "Contributed as an Open Source Developer under GirlScript Summer of Code. Worked on the project 'Project_Vault', where I developed the NewsMag app using React and Bootstrap, and also created a BMI Calculator using ReactJS. Focused on building responsive and interactive UI while implementing clean and maintainable code.",
    skills: ["ReactJS", "Bootstrap", "JavaScript", "HTML", "CSS"],
  },
  {
    id: 1,
    img: logo1,
    role: "Open Source Contributor",
    company: "AOSSIE (Association for Open Source Software Innovation and Education)",
    date: "May 2025 - Present",
    desc: "Contributing to the open-source project PictoPy under AOSSIE, a GSoC organization. Primarily focused on developing and refining the onboarding flow using ReactJS, TypeScript, Redux Toolkit, Tailwind CSS, and shadcn/ui. Collaborated with maintainers to enhance user experience, ensure smooth state management, and deliver a modern, accessible interface.",
    skills: ["ReactJS", "TypeScript", "Redux Toolkit", "Tailwind CSS", "shadcn/ui", "CSS", "HTML"],
  },
];

// Education Data
export const education = [
  {
    id: 1,
    img: iiitdmj,
    school: "IIITDM Jabalpur",
    date: "Aug 2024 - May 2028",
    desc: "Pursuing a Bachelor of Technology (B.Tech) degree in Smart Manufacturing at IIITDM Jabalpur. My coursework integrates core areas of Computer Science and Manufacturing, focusing on technologies like Data Structures & Algorithms, Web Development, IoT, and AI in modern manufacturing systems. Alongside academics, I’m actively building projects that combine software development and problem-solving to create efficient, technology-driven solutions.",
    degree: "Bachelor of Technology - B.Tech (Smart Manufacturing)",
  },
  {
    id: 2,
    img: SPS,
    school: "Sagar Public School, Bhopal",
    date: "Apr 2022 - March 2023",
    grade: "94.2%",
    desc: "I completed my class 12 education from Sagar Public School, Bhopal, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "CBSE (XII) - PCM",
  },
  {
    id: 3,
    img: SPS,
    school: "Sagar Public School, Bhopal",
    date: "Apr 2020 - March 2021",
    grade: "97.2%",
    desc: "I completed my class 10 education from Sagar Public School, Bhopal, under the CBSE board, where I studied Science with Computer.",
    degree: "CBSE (X)",
  },
];

// Projects Data
export const projects = [
  {
    id: 1,
    title: "PictoPy",
    description:
      "An open-source project under AOSSIE focused on building an interactive onboarding flow and dashboard using ReactJS, TypeScript, Redux Toolkit, Tailwind CSS, and shadcn/ui. The project aims to simplify image organization and collaboration with a modern and responsive interface.",
    image: pictoPyImg,
    tags: ["ReactJS", "TypeScript", "Redux Toolkit", "Tailwind CSS", "shadcn/ui", "CSS", "HTML"],
    github: "https://github.com/AOSSIE-Org/PictoPy",
    webapp: "https://pictopy.vercel.app/",
  },
  {
    id: 2,
    title: "Task Manager App",
    description:
      "A task management application built with React.js, styled using Tailwind CSS, and powered by Firebase for real-time database and authentication.",
    image: taskManagerImg,
    tags: ["React JS", "Tailwind CSS", "Firebase"],
    github: "https://github.com/ssz2605/Task-Manager-App",
    webapp: null,
  },
  {
    id: 3,
    title: "NewsMag App",
    description:
      "NewsMag is a responsive and modern news application built with React.js, styled using Bootstrap, and powered by the NewsAPI. It provides users with the latest headlines categorized by topics such as Technology, Sports, Health, Entertainment, and more.",
    image: newsMagImg,
    tags: ["React JS", "Bootstrap", "NewsAPI", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/ssz2605/News-Maga",
    webapp: null,
  },
  {
    id: 4,
    title: "BMI Calculator",
    description:
      "A simple BMI Calculator built using ReactJS. Calculates Body Mass Index based on user input and provides feedback.",
    image: bmiImg,
    tags: ["ReactJS", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/ssz2605/BMICalculator",
    webapp: null,
  },
  {
    id: 5,
    title: "Tic Tac Toe Game",
    description:
      "Tic Tac Toe - Java Console Game. A simple console-based Tic Tac Toe game written in Java. Two players can play by taking turns entering their moves.",
    image: ticTacToeImg,
    tags: ["Java", "Console Game"],
    github: "https://github.com/ssz2605/Tic-Tac-Toe",
    webapp: null,
  },
  {
    id: 6,
    title: "Amazon Clone",
    description:
      "A fully responsive e-commerce clone of Amazon built using ReactJS, Tailwind CSS, and Firebase for backend functionality. Users can browse products, add to cart, and simulate checkout.",
    image: amazonCloneImg,
    tags: ["ReactJS", "Tailwind CSS", "Firebase"],
    github: "https://github.com/ssz2605/Amazon-Clone",
    webapp: null,
  },
];
