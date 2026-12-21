import * as React from "react";
import Header from "../components/header";
import Gallery from "../components/gallery";
import Footer from "../components/footer";

const IndexPage = () => {
  return (
    <main className="site-main" style={{ minHeight: "200vh" }}>
      <Header />

      <section>
        <Gallery />
      </section>

      <Footer />
    </main>
  );
};

export default IndexPage;
