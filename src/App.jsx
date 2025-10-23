import Section1 from "./components/section1/Section1";

const CardData = [
  {
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1976",
    color: "orange",
    tagline: "Underbanked",
    info: "Frontend Developer, React expert, delivers sleek UIs with strong UX understanding.",
  },
  {
    img: "https://images.unsplash.com/photo-1673922022346-d557bdd168f9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
    color: "blue",
    tagline: "Employee",
    info: "Backend Engineer, Node.js specialist, ensures scalable, secure, and high-performance APIs",
  },
  {
    img: "https://images.unsplash.com/photo-1583289327465-2eda279c1b8a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
    color: "skyblue",
    tagline: "UnderTranie",
    info: "Full Stack Developer, MERN stack pro, passionate about clean, maintainable codebases.",
  },
  {
    color: "seagreen",
    tagline: "Fresher",
    info: "UI/UX Designer, creates intuitive, user-focused digital experiences with modern design tools.",
  },
  {
    img: "https://images.unsplash.com/photo-1745434159123-5b99b94206ca?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQyfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
    color: "red",
    tagline: "Assistant",
    info: "DevOps Engineer, automates deployment pipelines, enhancing reliability and cloud infrastructure efficiency.",
  },
  {
    img: "https://images.unsplash.com/photo-1706951413911-a4477e18ccd5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDU3fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
    color: "voilet",
    tagline: "Professor",
    info: "Data Analyst, interprets complex datasets into actionable business insights for growth.",
  },
  {
    img: "https://images.unsplash.com/photo-1726047336751-01e4dfab4bd0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDYyfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
    color: "purple",
    tagline: "SeniorDev",
    info: "",
  },
];

const App = () => {
  return (
    <div>
      <Section1 users={CardData} />
    </div>
  );
};

export default App;
