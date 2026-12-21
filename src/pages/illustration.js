import * as React from "react";
import Header from "../components/header";
import Footer from "../components/footer";

const IllustPage = () => {
  return (
    <main className="site-main" style={{ minHeight: "200vh" }}>
      <Header />

      <section style={{ height: "100vh" }}></section>

      <Footer />
    </main>
  );
};

export default IllustPage;