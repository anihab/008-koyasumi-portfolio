import * as React from "react";
import Header from "../components/header";
import MiscGallery from "../components/miscGallery";

const MiscPage = () => {
  return (
    <main style={{ backgroundColor: "#0f0f0f", minHeight: "200vh", color: "#fff" }}>
      <Header />

      <section>
        <MiscGallery />
      </section>
    </main>
  );
};

export default MiscPage;