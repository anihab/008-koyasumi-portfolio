import * as React from "react";
import Header from "../components/header";
import ProjectsCards from "../components/projectsCards";
import Footer from "../components/footer";

const StoryboardsPage = () => {
  return (
    <main className="site-main">
      <Header />

      <section>
        <ProjectsCards />
      </section>

      <Footer />
    </main>
  );
};

export default StoryboardsPage;
