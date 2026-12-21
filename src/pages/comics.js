import * as React from "react";
import { graphql, useStaticQuery } from "gatsby";
import Header from "../components/header";
import ComicReader from "../components/comicReader";
import Footer from "../components/footer";

const ComicsPage = () => {
  const data = useStaticQuery(graphql`
    query ComicPages {
      allFile(
        filter: {
          extension: { regex: "/(jpg|jpeg|png|gif|webp)/" }
          relativeDirectory: { regex: "/comics/" }
        }
      ) {
        nodes {
          name
          relativeDirectory
          publicURL
        }
      }
    }
  `);
  const pageOrder = new Intl.Collator(undefined, { numeric: true });
  const comics = data.allFile.nodes.reduce((groups, file) => {
    const title = file.relativeDirectory.split("/").pop();
    groups[title] = groups[title] || [];
    groups[title].push(file);
    return groups;
  }, {});

  return (
    <main style={{ backgroundColor: "#0a0a0a", minHeight: "100vh", color: "#fff" }}>
      <Header />

      <section>
        {Object.entries(comics)
          .sort(([a], [b]) => pageOrder.compare(a, b))
          .map(([title, files]) => (
            <ComicReader
              key={title}
              title={title}
              pages={files
                .sort((a, b) => pageOrder.compare(a.name, b.name))
                .map((file) => file.publicURL)}
            />
          ))}
      </section>

      <Footer />
    </main>
  );
};

export default ComicsPage;
