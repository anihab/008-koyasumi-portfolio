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
						<div style={{ width: "100%", height: "100%", overflow: "cover" }}>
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
						style={{ width: "100%", height: "100%", objectFit: "cover" }}
					/>
				);

			case "pdf":
				return (
					<div
						style={{
							width: "100%",
							height: "100%",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							cursor: "pointer",
							overflow: "hidden",
							position: "relative",
						}}
						onClick={() => window.open(media.file, "_blank")}
						role="button"
						tabIndex={0}
						onKeyPress={(e) => {
							if (e.key === "Enter") window.open(media.file, "_blank");
						}}
					>
						<iframe
							src={`${media.file}#toolbar=0`}
							style={{
								width: "100%",
								height: "100%",
								border: "none",
								pointerEvents: "none",
							}}
							title="PDF Preview"
						/>
						<div
							style={{
								position: "absolute",
								top: 0,
								left: 0,
								right: 0,
								bottom: 0,
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								opacity: 0,
								transition: "opacity 0.3s",
							}}
							className="pdf-overlay"
						>
							<span style={{ fontSize: "1.2rem", color: "#fff", fontWeight: "bold" }}>
								Click to open PDF
							</span>
						</div>
					</div>
				);

			case "video":
				return (
					<video
						style={{ width: "100%", height: "100%", objectFit: "cover", backgroundColor: "#000" }}
						controls
						preload="metadata"
						poster={media.poster}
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
				display: "flex",
				flexDirection: "column",
				gap: "2rem",
				padding: "2rem",
				paddingTop: "150px",
				maxWidth: "1400px",
				margin: "0 auto",
			}}
		>
			{items.map((item) => (
				<div
					key={item.id}
					style={{
						backgroundColor: "#1a1a1a",
						borderRadius: "0 24px 0 24px",
						overflow: "hidden",
						boxShadow: "0 4px 6px rgba(0, 0, 0, 0.5)",
						transition: "transform 0.3s, box-shadow 0.3s",
						cursor: "pointer",
						position: "relative",
						height: "400px",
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
<div style={{ position: "absolute", width: "100%", height: "100%", top: 0, left: 0 }}>
						<div style={{ width: "100%", height: "100%" }}>{renderMediaContent(item.frontmatter.media)}</div>

						<div
							style={{
								position: "absolute",
								top: 0,
								left: 0,
								right: 0,
								padding: "2rem",
								zIndex: 10,
							}}
						>
							<h3
								style={{
									margin: "0",
									fontSize: "1.8rem",
									fontWeight: "700",
									color: "#fff",
									textTransform: "uppercase",
									letterSpacing: "0.1em",
									lineHeight: "1.2",
								}}
							>
								{item.frontmatter.title}
							</h3>
						</div>

						{item.frontmatter.description && (
							<div
								style={{
									position: "absolute",
									bottom: 0,
									left: 0,
									right: 0,
									padding: "2rem",
									background: "linear-gradient(180deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.9) 100%)",
									zIndex: 10,
								}}
							>
								<p
									style={{
										margin: "0",
										fontSize: "0.95rem",
										color: "#ccc",
										lineHeight: "1.5",
									}}
								>
									{item.frontmatter.description}
								</p>
							</div>
						)}
					</div>
				</div>
			))}
		</div>
	);
};

export default StoryboardCards;
