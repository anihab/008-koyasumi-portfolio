import React from "react";
import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

const StoryboardCards = () => {
	const data = useStaticQuery(graphql`
		query StoryboardWithMedia {
			allMarkdownRemark(
				filter: { fileAbsolutePath: { regex: "/content/storyboard/" } }
				sort: { fields: [frontmatter___title], order: [ASC] }
			) {
				nodes {
					id
					fileAbsolutePath
					frontmatter {
						title
						alt
						description
						media {
							file
							type
						}
					}
				}
			}
			allFile(filter: { relativeDirectory: { regex: "/media/storyboard/" } }) {
				nodes {
					id
					name
					sourceInstanceName
					relativePath
					extension
					publicURL
					childImageSharp {
						gatsbyImageData(width: 600, placeholder: BLURRED, formats: [AUTO, WEBP])
					}
				}
			}
		}
	`);

	const items = data?.allMarkdownRemark?.nodes || [];
	const files = data?.allFile?.nodes || [];

	// Build file lookup
	const fileByPath = {};
	files.forEach((f) => {
		fileByPath[f.publicURL] = f;
	});

	const renderMediaContent = (media) => {
		if (!media || !media.file) return null;

		const file = fileByPath[media.file];
		const mediaType = media.type || (file?.extension === "pdf" ? "pdf" : "image");

		switch (mediaType) {
			case "image":
				if (file?.childImageSharp) {
					return (
						<div style={{ width: "100%", height: "300px", overflow: "hidden" }}>
							<GatsbyImage
								image={getImage(file)}
								alt="Storyboard item"
								style={{ width: "100%", height: "100%", objectFit: "cover" }}
							/>
						</div>
					);
				}
				return (
					<img
						src={media.file}
						alt="Storyboard item"
						style={{ width: "100%", height: "300px", objectFit: "cover" }}
					/>
				);

			case "pdf":
				return (
					<div
						style={{
							width: "100%",
							height: "300px",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							backgroundColor: "#1a1a1a",
							fontSize: "3rem",
							cursor: "pointer",
						}}
						onClick={() => window.open(media.file, "_blank")}
						role="button"
						tabIndex={0}
						onKeyPress={(e) => {
							if (e.key === "Enter") window.open(media.file, "_blank");
						}}
					>
						📄
					</div>
				);

			case "video":
				return (
					<video
						style={{ width: "100%", height: "300px", objectFit: "cover", backgroundColor: "#000" }}
						controls
						preload="metadata"
					>
						<source src={media.file} />
						Your browser does not support the video tag.
					</video>
				);

			default:
				return null;
		}
	};

	return (
		<div
			style={{
				display: "grid",
				gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
				gap: "2rem",
				padding: "2rem",
				maxWidth: "1400px",
				margin: "0 auto",
			}}
		>
			{items.map((item) => (
				<div
					key={item.id}
					style={{
						backgroundColor: "#1a1a1a",
						borderRadius: "8px",
						overflow: "hidden",
						boxShadow: "0 4px 6px rgba(0, 0, 0, 0.5)",
						transition: "transform 0.3s, box-shadow 0.3s",
						cursor: "pointer",
					}}
					onMouseEnter={(e) => {
						e.currentTarget.style.transform = "translateY(-8px)";
						e.currentTarget.style.boxShadow = "0 8px 12px rgba(255, 255, 255, 0.2)";
					}}
					onMouseLeave={(e) => {
						e.currentTarget.style.transform = "translateY(0)";
						e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.5)";
					}}
				>
					{renderMediaContent(item.frontmatter.media)}

					<div style={{ padding: "1.5rem" }}>
						<h3
							style={{
								margin: "0 0 0.5rem 0",
								fontSize: "1.3rem",
								fontWeight: "600",
								color: "#fff",
							}}
						>
							{item.frontmatter.title}
						</h3>

						{item.frontmatter.description && (
							<p
								style={{
									margin: "0",
									fontSize: "0.95rem",
									color: "#aaa",
									lineHeight: "1.5",
								}}
							>
								{item.frontmatter.description}
							</p>
						)}
					</div>
				</div>
			))}
		</div>
	);
};

export default StoryboardCards;
