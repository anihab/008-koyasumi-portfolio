import * as React from "react";
import Header from "../components/header";
import Footer from "../components/footer";

const NotFoundPage = () => {
  return (
    <main style={{ backgroundColor: "#0a0a0a", minHeight: "100vh", color: "#fff" }}>
      <Header />
      <section style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80vh" }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>404</h1>
          <p style={{ fontSize: "1.2rem", opacity: 0.7 }}>Page not found</p>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default NotFoundPage;
