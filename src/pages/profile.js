import React, { useState } from "react"
import Header from "../components/header";
import TipButton from "../components/tipButton";
import FAQModal from "../components/faqModal";
import Footer from "../components/footer";
import "../styles/profile.css"
import character from "../images/character.png"

//TODO: Add contact button link
const ProfilePage = () => {
  const [faqOpen, setFaqOpen] = useState(false);

  return (
    <main style={{ backgroundColor: "#0a0a0a", minHeight: "200vh", color: "#fff" }}>
      <Header onOpenFAQ={() => setFaqOpen(true)} />

      <FAQModal isOpen={faqOpen} onClose={() => setFaqOpen(false)} />

      <section className="container">
        <div className="card">

          {/* Header */}
          <div className="header">
            <span className="kanji">基</span>
            <span className="title">基本情報!</span>
          </div>

          {/* Image */}
          <div className="profile-img">
            <img src={character} alt="Character" />
          </div>

          {/* Name */}
          <div className="name">
            <span className="small">PORTFOLIO</span>
            <span className="big">KOYASUMI</span>
          </div>

          {/* Info */}
          <div className="info">
            <p>text, text, more text.</p>
            <p>
              a short little description can but put here i guess?,
              now i'm just filling space.
            </p>
            <TipButton />
          </div>

          {/* Buttons */}
          <div className="buttons">
            <button onClick={() => setFaqOpen(true)}>FAQ</button>
            <button>CONTACT</button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default ProfilePage