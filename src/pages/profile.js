import * as React from "react";
import Header from "../components/header";
import TipButton from "../components/tipButton";

const ProfilePage = () => {
  return (
    <main style={{ backgroundColor: "#0f0f0f", minHeight: "200vh", color: "#fff" }}>
      <Header />

      <section style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <TipButton />
      </section>
    </main>
  );
};

export default ProfilePage;