import * as React from "react";
import Header from "../components/header";
import StoryboardGallery from "../components/storyboardGallery";

const StoryboardPage = () => {
  return (
    <main style={{ backgroundColor: "#0f0f0f", minHeight: "200vh", color: "#fff" }}>
      <Header />

      <section>
        <StoryboardGallery />
      </section>
    </main>
  );
};

export default StoryboardPage;