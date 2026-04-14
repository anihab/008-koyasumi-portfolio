import * as React from "react";
import Header from "../components/header";
import MiscGallery from "../components/miscGallery";
import Footer from "../components/footer";
import banner from "../images/banner.png";

const MiscPage = () => {
  return (
    <main style={{ backgroundColor: "#0a0a0a", minHeight: "200vh", color: "#fff" }}>
      <Header />
      <section>
        <MiscGallery />
      </section>
      <Footer />
    </main>
  );
};

export default MiscPage;