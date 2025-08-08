<template>
  <div>
    <!-- Header -->
    <header :style="headerStyle">
      <nav :style="navStyle">
        <div :style="logoStyle">Your Name</div>
        <div :style="navLinksStyle">
          <a href="#home" :style="linkStyle">Home</a>
          <a href="#about" :style="linkStyle">About</a>
          <a href="#projects" :style="linkStyle">Projects</a>
          <a href="#contact" :style="linkStyle">Contact</a>
        </div>
      </nav>
    </header>

    <!-- Hero Section -->
    <section id="home" :style="heroStyle">
      <div :style="heroContentStyle">
        <h1 :style="heroTitleStyle">
          Hi, I'm <span :style="nameStyle">Your Name</span>
        </h1>
        <p :style="heroSubtitleStyle">
          A passionate web developer creating beautiful and functional digital
          experiences
        </p>
        <div :style="heroButtonsStyle">
          <a href="#projects" :style="primaryButtonStyle">View My Work</a>
          <a href="#contact" :style="secondaryButtonStyle">Get In Touch</a>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" :style="aboutStyle">
      <div :style="containerStyle">
        <h2 :style="sectionTitleStyle">About Me</h2>
        <div :style="aboutContentStyle">
          <div :style="aboutTextStyle">
            <p :style="paragraphStyle">
              I'm a passionate web developer with 3+ years of experience
              creating beautiful, functional, and user-centered digital
              experiences. I love turning complex problems into simple, elegant
              solutions.
            </p>
            <p :style="paragraphStyle">
              My journey in web development started during college where I
              discovered my love for coding and design. Since then, I've worked
              on various projects ranging from small business websites to
              complex web applications.
            </p>
          </div>
          <div :style="skillsStyle">
            <h3 :style="skillsTitleStyle">Skills</h3>
            <div :style="skillsGridStyle">
              <div v-for="skill in skills" :key="skill" :style="skillItemStyle">
                {{ skill }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Projects Section -->
    <section id="projects" :style="projectsStyle">
      <div :style="containerStyle">
        <h2 :style="sectionTitleStyle">My Projects</h2>
        <div :style="projectsGridStyle">
          <div
            v-for="project in projects"
            :key="project.id"
            :style="projectCardStyle"
          >
            <div :style="projectImageStyle"></div>
            <div :style="projectContentStyle">
              <h3 :style="projectTitleStyle">{{ project.title }}</h3>
              <p :style="projectDescStyle">{{ project.description }}</p>
              <div :style="techStackStyle">
                <span
                  v-for="tech in project.technologies"
                  :key="tech"
                  :style="techTagStyle"
                >
                  {{ tech }}
                </span>
              </div>
              <div :style="projectLinksStyle">
                <a
                  :href="project.github"
                  :style="projectLinkStyle"
                  target="_blank"
                  >Code</a
                >
                <a
                  :href="project.demo"
                  :style="projectLinkStyle"
                  target="_blank"
                  >Demo</a
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" :style="contactStyle">
      <div :style="containerStyle">
        <h2 :style="sectionTitleStyle">Get In Touch</h2>
        <div :style="contactContentStyle">
          <div :style="contactInfoStyle">
            <div :style="contactItemStyle">
              <strong>Email:</strong> your.email@example.com
            </div>
            <div :style="contactItemStyle">
              <strong>Phone:</strong> +1 (555) 123-4567
            </div>
            <div :style="contactItemStyle">
              <strong>Location:</strong> Your City, Country
            </div>
          </div>
          <div :style="socialLinksStyle">
            <a
              href="https://github.com/yourusername"
              :style="socialLinkStyle"
              target="_blank"
              >GitHub</a
            >
            <a
              href="https://linkedin.com/in/yourusername"
              :style="socialLinkStyle"
              target="_blank"
              >LinkedIn</a
            >
            <a
              href="https://twitter.com/yourusername"
              :style="socialLinkStyle"
              target="_blank"
              >Twitter</a
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer :style="footerStyle">
      <div :style="containerStyle">
        <p :style="footerTextStyle">
          &copy; {{ currentYear }} Your Name. All rights reserved.
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup>
// Data
const currentYear = new Date().getFullYear();

const skills = [
  "Vue.js",
  "Nuxt.js",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "CSS",
  "HTML",
  "React",
  "Python",
  "Git",
];

const projects = [
  {
    id: 1,
    title: "E-commerce Website",
    description:
      "A full-stack e-commerce platform with modern design and smooth user experience.",
    technologies: ["Vue.js", "Node.js", "MongoDB"],
    github: "https://github.com/yourusername/project1",
    demo: "https://project1-demo.com",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates.",
    technologies: ["React", "Firebase", "CSS"],
    github: "https://github.com/yourusername/project2",
    demo: "https://project2-demo.com",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description:
      "A responsive portfolio website showcasing creative projects and skills.",
    technologies: ["Nuxt.js", "CSS", "JavaScript"],
    github: "https://github.com/yourusername/project3",
    demo: "https://project3-demo.com",
  },
];

// Styles
const headerStyle = {
  position: "fixed",
  top: "0",
  width: "100%",
  backgroundColor: "rgba(255, 255, 255, 0.95)",
  backdropFilter: "blur(10px)",
  zIndex: "1000",
  borderBottom: "1px solid #e5e7eb",
  padding: "1rem 0",
};

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 2rem",
};

const logoStyle = {
  fontSize: "1.5rem",
  fontWeight: "bold",
  color: "#1f2937",
};

const navLinksStyle = {
  display: "flex",
  gap: "2rem",
};

const linkStyle = {
  color: "#4b5563",
  textDecoration: "none",
  fontWeight: "500",
  transition: "color 0.3s ease",
};

const heroStyle = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  color: "white",
  textAlign: "center",
  padding: "2rem",
};

const heroContentStyle = {
  maxWidth: "800px",
};

const heroTitleStyle = {
  fontSize: "3.5rem",
  fontWeight: "bold",
  marginBottom: "1.5rem",
  lineHeight: "1.2",
};

const nameStyle = {
  color: "#fbbf24",
};

const heroSubtitleStyle = {
  fontSize: "1.25rem",
  marginBottom: "2rem",
  opacity: "0.9",
};

const heroButtonsStyle = {
  display: "flex",
  gap: "1rem",
  justifyContent: "center",
  flexWrap: "wrap",
};

const primaryButtonStyle = {
  backgroundColor: "#3b82f6",
  color: "white",
  padding: "0.75rem 2rem",
  borderRadius: "0.5rem",
  textDecoration: "none",
  fontWeight: "600",
  transition: "all 0.3s ease",
  border: "2px solid #3b82f6",
};

const secondaryButtonStyle = {
  backgroundColor: "transparent",
  color: "white",
  padding: "0.75rem 2rem",
  borderRadius: "0.5rem",
  textDecoration: "none",
  fontWeight: "600",
  transition: "all 0.3s ease",
  border: "2px solid white",
};

const aboutStyle = {
  padding: "5rem 0",
  backgroundColor: "#f9fafb",
};

const containerStyle = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 2rem",
};

const sectionTitleStyle = {
  fontSize: "2.5rem",
  fontWeight: "bold",
  textAlign: "center",
  marginBottom: "3rem",
  color: "#1f2937",
};

const aboutContentStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "3rem",
  alignItems: "start",
};

const aboutTextStyle = {
  fontSize: "1.1rem",
  lineHeight: "1.7",
};

const paragraphStyle = {
  marginBottom: "1.5rem",
  color: "#4b5563",
};

const skillsStyle = {
  backgroundColor: "white",
  padding: "2rem",
  borderRadius: "0.75rem",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
};

const skillsTitleStyle = {
  fontSize: "1.5rem",
  fontWeight: "bold",
  marginBottom: "1.5rem",
  color: "#1f2937",
};

const skillsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
  gap: "0.75rem",
};

const skillItemStyle = {
  backgroundColor: "#eff6ff",
  color: "#1d4ed8",
  padding: "0.5rem 1rem",
  borderRadius: "1.5rem",
  textAlign: "center",
  fontSize: "0.875rem",
  fontWeight: "500",
};

const projectsStyle = {
  padding: "5rem 0",
  backgroundColor: "white",
};

const projectsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
  gap: "2rem",
};

const projectCardStyle = {
  backgroundColor: "white",
  borderRadius: "0.75rem",
  overflow: "hidden",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
  border: "1px solid #e5e7eb",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
};

const projectImageStyle = {
  height: "200px",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
};

const projectContentStyle = {
  padding: "1.5rem",
};

const projectTitleStyle = {
  fontSize: "1.25rem",
  fontWeight: "bold",
  marginBottom: "0.75rem",
  color: "#1f2937",
};

const projectDescStyle = {
  color: "#6b7280",
  marginBottom: "1rem",
  lineHeight: "1.6",
};

const techStackStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.5rem",
  marginBottom: "1rem",
};

const techTagStyle = {
  backgroundColor: "#f3f4f6",
  color: "#374151",
  padding: "0.25rem 0.75rem",
  borderRadius: "1rem",
  fontSize: "0.875rem",
};

const projectLinksStyle = {
  display: "flex",
  gap: "1rem",
};

const projectLinkStyle = {
  color: "#3b82f6",
  textDecoration: "none",
  fontWeight: "500",
  transition: "color 0.3s ease",
};

const contactStyle = {
  padding: "5rem 0",
  backgroundColor: "#f9fafb",
};

const contactContentStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "3rem",
  alignItems: "center",
};

const contactInfoStyle = {
  fontSize: "1.1rem",
};

const contactItemStyle = {
  marginBottom: "1rem",
  color: "#4b5563",
};

const socialLinksStyle = {
  display: "flex",
  gap: "1rem",
  flexWrap: "wrap",
};

const socialLinkStyle = {
  backgroundColor: "#3b82f6",
  color: "white",
  padding: "0.75rem 1.5rem",
  borderRadius: "0.5rem",
  textDecoration: "none",
  fontWeight: "500",
  transition: "background-color 0.3s ease",
};

const footerStyle = {
  backgroundColor: "#1f2937",
  color: "white",
  padding: "2rem 0",
  textAlign: "center",
};

const footerTextStyle = {
  color: "#9ca3af",
};

// SEO
useHead({
  title: "Your Name - Portfolio",
  meta: [
    {
      name: "description",
      content: "Portfolio of Your Name - Web Developer & Designer",
    },
  ],
});
</script>
