import * as React from "react";
import Header from "../components/header";
import Footer from "../components/footer";

const IllustPage = () => {
  return (
    <main style={{ backgroundColor: "#0a0a0a", minHeight: "200vh", color: "#fff" }}>
      <Header />

      <section style={{ height: "100vh" }}></section>

      <Footer />
    </main>
  );
};

export default IllustPage;