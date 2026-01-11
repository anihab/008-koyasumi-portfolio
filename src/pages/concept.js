import * as React from "react";
import Header from "../components/header";
import ConceptGallery from "../components/conceptGallery";

const ConceptPage = () => {
  return (
    <main style={{ backgroundColor: "#0f0f0f", minHeight: "200vh", color: "#fff" }}>
      <Header />

      <section>
        <ConceptGallery />
      </section>
    </main>
  );
};

export default ConceptPage;