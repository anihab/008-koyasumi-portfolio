import * as React from "react";
import Header from "../components/header";
import ProjectsCards from "../components/projectsCards";

const ProjectsPage = () => {
  return (
    <main style={{ backgroundColor: "#0f0f0f", minHeight: "100vh", color: "#fff" }}>
      <Header />

      <section>
        <ProjectsCards />
      </section>
    </main>
  );
};

export default ProjectsPage;