import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: "var(--color-bg)",
        borderTop: "1px solid var(--color-border)",
        padding: "3rem 2rem",
        marginTop: "4rem",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "3rem",
          marginBottom: "2rem",
        }}
      >
        {/* Contact Info */}
        <div>
          <h3
            style={{
              margin: "0 0 1rem 0",
              fontSize: "var(--text-sm)",
              fontWeight: "700",
              color: "var(--color-accent-text)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Contact
          </h3>
          <ul
            style={{
              listStyle: "none",
              margin: "0",
              padding: "0",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            <li>
              <a
                href="mailto:koyasumiis@gmail.com"
                style={{
                  color: "var(--color-muted)",
                  textDecoration: "none",
                  fontSize: "var(--text-sm)",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent-hover)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
              >
                koyasumiis@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* Follow */}
        <div>
          <h3
            style={{
              margin: "0 0 1rem 0",
              fontSize: "var(--text-sm)",
              fontWeight: "700",
              color: "var(--color-accent-text)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Follow
          </h3>
          <ul
            style={{
              listStyle: "none",
              margin: "0",
              padding: "0",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            <li>
              <a
                href="https://x.com/koyasumii"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--color-muted)",
                  textDecoration: "none",
                  fontSize: "var(--text-sm)",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent-hover)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
              >
                Twitter / X
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/koyasumi"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--color-muted)",
                  textDecoration: "none",
                  fontSize: "var(--text-sm)",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent-hover)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>

        {/* Credits */}
        <div>
          <h3
            style={{
              margin: "0 0 1rem 0",
              fontSize: "var(--text-sm)",
              fontWeight: "700",
              color: "var(--color-accent-text)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Credits
          </h3>
          <a
            href="https://github.com/anihab"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              margin: "0",
              fontSize: "var(--text-sm)",
              color: "var(--color-muted)",
              lineHeight: "1.6",
              textDecoration: "none",
              transition: "color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
          >
            Developed by anisa.
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: "1px solid var(--color-border)",
          paddingTop: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <p
          style={{
            margin: "0",
            fontSize: "var(--text-xs)",
            color: "var(--color-muted)",
          }}
        >
          © {currentYear} Koyasumi. All rights reserved.
        </p>
        <div
          style={{
            display: "flex",
            gap: "2rem",
            fontSize: "var(--text-xs)",
          }}
        >
        </div>
      </div>
    </footer>
  );
};

export default Footer;
