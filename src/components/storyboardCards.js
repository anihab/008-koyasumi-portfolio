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
				gap: "4rem",
				padding: "2rem",
				paddingTop: "100px",
				maxWidth: "1400px",
				margin: "0 auto",
			}}
		>
			{items.map((item, index) => (
				<div key={item.id} style={{ position: "relative" }}>
					{/* Large red angular background accent */}
					<div
						style={{
							position: "absolute",
							top: "-60px",
							right: "-150px",
							width: "800px",
							height: "600px",
							background: "#701d17",
							clipPath: "polygon(30% 0%, 100% 0%, 100% 100%, 0% 70%)",
							zIndex: 0,
							opacity: 0.12,
						}}
					/>

					{/* Main card container */}
					<div
						style={{
							display: "grid",
							gridTemplateColumns: "1.1fr 1fr",
							gap: "3rem",
							alignItems: "start",
							position: "relative",
							zIndex: 1,
						}}
					>
						{/* Left: Featured media with red frame */}
						<div>
							<div
								style={{
									position: "relative",
									height: "500px",
									overflow: "hidden",
									border: "4px solid #701d17",
									boxShadow: "8px 8px 0px rgba(112, 29, 23, 0.3)",
								}}
							>
								<div style={{ width: "100%", height: "100%" }}>
									{renderMediaContent(item.frontmatter.media)}
								</div>
							</div>
						</div>

						{/* Right: Title and content */}
						<div style={{ display: "flex", flexDirection: "column", gap: "2.5rem", paddingTop: "1rem" }}>
							<div>
								<div
									style={{
										width: "6px",
										height: "40px",
										background: "#701d17",
										marginBottom: "1rem",
									}}
								/>
								<h2
									style={{
										margin: "0 0 1.5rem 0",
										fontSize: "2.8rem",
										fontWeight: "900",
										color: "#fff",
										textTransform: "uppercase",
										letterSpacing: "0.15em",
										lineHeight: "1.1",
									}}
								>
									{item.frontmatter.title}
								</h2>
							</div>

							{item.frontmatter.description && (
								<div
									style={{
										paddingLeft: "1rem",
										borderLeft: "4px solid #701d17",
										paddingTop: "1rem",
										paddingBottom: "1rem",
									}}
								>
									<h3
										style={{
											margin: "0 0 1rem 0",
											fontSize: "0.9rem",
											fontWeight: "700",
											color: "#701d17",
											textTransform: "uppercase",
											letterSpacing: "0.1em",
										}}
									>
										Creator's Comment
									</h3>
									<p
										style={{
											margin: "0",
											fontSize: "0.95rem",
											color: "#bbb",
											lineHeight: "1.8",
										}}
									>
										{item.frontmatter.description}
									</p>
								</div>
							)}
						</div>
					</div>

					{/* Detail images grid section */}
					<div
						style={{
							marginTop: "3rem",
							display: "grid",
							gridTemplateColumns: "repeat(3, 1fr)",
							gap: "2rem",
							position: "relative",
							zIndex: 1,
						}}
					>
						{[1, 2, 3].map((i) => (
							<div
								key={i}
								style={{
									position: "relative",
									height: "280px",
									overflow: "hidden",
									border: i === 2 ? "3px solid #701d17" : "1px solid #333",
									boxShadow: i === 2 ? "4px 4px 0px rgba(112, 29, 23, 0.2)" : "none",
									background: "#1a1a1a",
								}}
							>
								<div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
									<span style={{ color: "#555", fontSize: "0.9rem" }}>Detail {i}</span>
								</div>
								{i === 1 && (
									<div
										style={{
											position: "absolute",
											top: 0,
											right: 0,
											width: "20px",
											height: "20px",
											background: "#701d17",
										}}
									/>
								)}
								{i === 3 && (
									<div
										style={{
											position: "absolute",
											bottom: 0,
											left: 0,
											width: "40px",
											height: "40px",
											borderBottom: "3px solid #701d17",
											borderRight: "3px solid #701d17",
										}}
									/>
								)}
							</div>
						))}
					</div>
				</div>
			))}
		</div>
	);
};

export default StoryboardCards;