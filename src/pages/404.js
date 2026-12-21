import * as React from "react";
import Header from "../components/header";
import Footer from "../components/footer";

const NotFoundPage = () => {
  return (
    <main className="site-main">
      <Header />
      <section style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80vh" }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ fontSize: "var(--text-display)", marginBottom: "1rem" }}>404</h1>
          <p style={{ fontSize: "var(--text-lg)", color: "var(--color-muted)" }}>Page not found</p>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default NotFoundPage;
