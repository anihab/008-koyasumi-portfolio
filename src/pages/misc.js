import * as React from "react";
import Header from "../components/header";
import MiscGallery from "../components/miscGallery";
import banner from "../images/banner.png";

const MiscPage = () => {
  return (
    <main style={{ backgroundColor: "#0f0f0f", minHeight: "200vh", color: "#fff" }}>
      <Header />

      {/* Banner Section */}
      <section style={{
        position: "relative",
        height: "400px",
      }}>
        {/* Red accent background */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "400px",
            height: "400px",
            background: "#701d17",
            clipPath: "polygon(50% 0%, 100% 0%, 100% 100%, 0% 100%)",
            opacity: 0.1,
            zIndex: 0,
          }}
        />
        
        {/* Banner image */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${banner})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />
      </section>

      <section>
        <MiscGallery />
      </section>
    </main>
  );
};

export default MiscPage;