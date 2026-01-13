import * as React from "react";
import Header from "../components/header";
import StoryboardCards from "../components/storyboardCards";

const StoryboardPage = () => {
  return (
    <main style={{ backgroundColor: "#0f0f0f", minHeight: "100vh", color: "#fff" }}>
      <Header />

      <section>
        <StoryboardCards />
      </section>
    </main>
  );
};

export default StoryboardPage;