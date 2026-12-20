
const projects = [
  {
    title: "AI Interview Bot",
    category: "Generative AI",
    description: "An AI-powered interview preparation assistant designed to help users practise interview questions.",
    technologies: ["Python", "Groq API", "FastAPI", "Streamlit"],
    icon: "🤖",
    reason: "I wanted to explore how Generative AI can make interview preparation more interactive and accessible.",
    process: "The project combines a user interface with a Python backend and an AI model API to generate responses.",
    features: [
      "AI-generated interview questions",
      "Interactive user experience",
      "AI-powered responses",
      "Python backend integration"
    ],
    learning: "I explored API integration, prompt engineering, backend development and connecting AI models to applications.",
    usage: "Interview practice, question preparation and learning support."
  },
  {
    title: "Agentic AI Weather Assistant",
    category: "Agentic AI",
    description: "A weather assistant that uses AI agent concepts to respond to weather-related queries.",
    technologies: ["Python", "Agentic AI", "Weather API"],
    icon: "🌦️",
    reason: "I wanted to understand how AI agents can interact with external tools and provide useful information.",
    process: "The application receives a query, uses its weather-data integration and prepares a response.",
    features: [
      "Weather-related question answering",
      "External API integration",
      "Python-based application",
      "AI-assisted responses"
    ],
    learning: "I learned about tool integration, agent workflows and connecting external APIs.",
    usage: "Weather information and conversational assistance."
  },
  {
    title: "Swiggy Power BI Dashboard",
    category: "Data Analytics",
    description: "A sales analytics dashboard exploring food delivery business data through visual reports.",
    technologies: ["Power BI", "Data Analytics", "Visualization"],
    icon: "📊",
    reason: "I wanted to practise transforming business data into useful visual insights.",
    process: "The project focuses on preparing data, creating visualizations and presenting key metrics.",
    features: [
      "Interactive dashboard visuals",
      "Sales data exploration",
      "Business performance analysis",
      "Visual reporting"
    ],
    learning: "I developed an understanding of dashboard design and data storytelling.",
    usage: "Business reporting and data analysis."
  },
  {
    title: "Personal Portfolio Website",
    category: "Web Development",
    description: "A responsive portfolio website presenting my projects, skills and services.",
    technologies: ["HTML", "CSS", "JavaScript"],
    icon: "🌐",
    reason: "I wanted to create a personal space to showcase my work and digital skills.",
    process: "The website uses HTML for structure, CSS for styling and JavaScript for interactions.",
    features: [
      "Two visual themes",
      "Responsive layouts",
      "Project showcase pages",
      "Contact section"
    ],
    learning: "I practised responsive design, frontend development and interactive web experiences.",
    usage: "Personal branding, job applications and freelance portfolio presentation."
  }
];

const welcome = document.getElementById("welcome");
const portfolio = document.getElementById("portfolio");
const detail = document.getElementById("projectDetail");

function enterPortfolio(mode) {
  document.body.classList.toggle("creative-mode", mode === "creative");
  welcome.classList.add("hidden");
  portfolio.classList.remove("hidden");
  detail.classList.add("hidden");
  window.scrollTo(0, 0);
  renderProjects();
}

function toggleTheme() {
  document.body.classList.toggle("creative-mode");
}

function showHome() {
  detail.classList.add("hidden");
  portfolio.classList.remove("hidden");
  window.scrollTo(0, 0);
}

function renderProjects() {
  const grid = document.getElementById("projectGrid");

  grid.innerHTML = projects.map((project, index) => `
    <article class="project-card">
      <span class="project-number">PROJECT 0${index + 1}</span>
      <div style="font-size:38px;margin-top:20px">${project.icon}</div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="tags">
        ${project.technologies.map(t => `<span>${t}</span>`).join("")}
      </div>
      <button class="view-project" onclick="openProject(${index})">
        Explore Full Project ↗
      </button>
    </article>
  `).join("");
}

function openProject(index) {
  const p = projects[index];

  portfolio.classList.add("hidden");
  detail.classList.remove("hidden");

  document.getElementById("projectContent").innerHTML = `
    <span class="eyebrow">PROJECT SHOWCASE / 0${index + 1}</span>
    <h1>${p.icon} ${p.title}</h1>
    <p>${p.description}</p>

    <div class="detail-banner">${p.icon} &nbsp; ${p.category}</div>

    <h2>01. Project Introduction</h2>
    <p>${p.description}</p>

    <h2>02. Why I Created This Project</h2>
    <p>${p.reason}</p>

    <h2>03. Technologies Used</h2>
    <div class="tags">
      ${p.technologies.map(t => `<span>${t}</span>`).join("")}
    </div>

    <h2>04. Development Process</h2>
    <p>${p.process}</p>

    <h2>05. Key Features</h2>
    <ul>${p.features.map(f => `<li>${f}</li>`).join("")}</ul>

    <h2>06. How It Works</h2>
    <p>${p.process}</p>

    <h2>07. Practical Uses</h2>
    <p>${p.usage}</p>

    <h2>08. What I Learned</h2>
    <p>${p.learning}</p>

    <h2>09. Project Preview</h2>
    <p>Add your actual deployed project screenshots here.</p>
    <div class="detail-banner" style="font-size:18px">
      📸 Replace this section with your real project screenshots.
    </div>

    <h2>10. Project Information</h2>
    <p><strong>Category:</strong> ${p.category}</p>
    <p><strong>Technology Stack:</strong> ${p.technologies.join(", ")}</p>

    <div class="detail-nav">
      <button class="outline-btn" onclick="openProject(${(index + projects.length - 1) % projects.length})">← Previous</button>
      <button class="primary-btn" onclick="openProject(${(index + 1) % projects.length})">Next Project →</button>
    </div>
  `;

  window.scrollTo(0, 0);
}

function closeProject() {
  showHome();
}

renderProjects();
