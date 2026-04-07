import React, { useState, useEffect, useRef, useCallback } from "react";
import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

const MiscGallery = () => {
	const data = useStaticQuery(graphql`
		query MiscImagesWithMeta {
			allFile(
				filter: { extension: { regex: "/(jpg|jpeg|png|gif|webp)/" }, relativeDirectory: { regex: "/misc/" } }
			) {
				nodes {
					id
					name
					relativeDirectory
					publicURL
					childImageSharp {
						gatsbyImageData(width: 600, placeholder: BLURRED, formats: [AUTO, WEBP])
					}
				}
			}
			allMarkdownRemark(
				filter: { fileAbsolutePath: { regex: "/content/misc/" } }
				sort: { fields: [frontmatter___title], order: [ASC] }
			) {
				nodes {
					id
					fileAbsolutePath
					frontmatter {
						title
						image
						alt
						category
						description
					}
				}
			}
			settingsMarkdown: markdownRemark(fileAbsolutePath: { regex: "/gallery-order/" }) {
				frontmatter {
					orderMisc
				}
			}
		}
	`);

	const files = data?.allFile?.nodes || [];
	const allMd = data?.allMarkdownRemark?.nodes || [];
	const orderMisc = data?.settingsMarkdown?.frontmatter?.orderMisc || [];

	// build lookup by filename for fast matching (case-insensitive)
	const fileByName = {};
	files.forEach((f) => {
		const parts = (f.publicURL || "").split("/");
		const basename = parts[parts.length - 1];
		fileByName[basename] = f;
		fileByName[basename.toLowerCase()] = f;
		fileByName[f.name] = f;
		fileByName[f.name.toLowerCase()] = f;
	});

	// map markdown entries to images
	const images = allMd
		.map((md) => {
			const imgPath = md.frontmatter?.image || "";
			const imgName = imgPath.split("/").pop();
			const file = fileByName[imgName] || fileByName[imgName.toLowerCase()] || fileByName[imgName.replace(/\?.*$/, "")];
			return {
				id: md.id,
				title: md.frontmatter?.title || imgName || "",
				category: md.frontmatter?.category || "",
				alt: md.frontmatter?.alt || md.frontmatter?.title || "",
				desc: md.frontmatter?.description || "",
				thumb: file?.childImageSharp ? getImage(file.childImageSharp.gatsbyImageData) : null,
				full: file?.publicURL || imgPath || null,
				imagePath: imgPath,
			};
		})
		.filter(Boolean)
		.sort((a, b) => {
			const aIndex = orderMisc.indexOf(a.imagePath);
			const bIndex = orderMisc.indexOf(b.imagePath);
			
			// If both are in orderMisc, sort by that order
			if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
			// If only a is in orderMisc, it comes first
			if (aIndex !== -1) return -1;
			// If only b is in orderMisc, it comes first
			if (bIndex !== -1) return 1;
			// If neither is in orderMisc, keep original order
			return 0;
		});

	// get unique categories
	const categories = Array.from(new Set(images.map(img => img.category).filter(Boolean)));

	const [open, setOpen] = useState(false);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [selectedCategory, setSelectedCategory] = useState(null);
	const lightboxRef = useRef(null);
	const closeBtnRef = useRef(null);
	const startXRef = useRef(0);
	const gridRef = useRef(null);
	const itemRefs = useRef([]);

	// filter images by selected category
	const filteredImages = selectedCategory ? images.filter(img => img.category === selectedCategory) : images;

	const openAt = useCallback((index) => {
		setCurrentIndex(index);
		setOpen(true);
	}, []);

	const close = useCallback(() => setOpen(false), []);
	const prev = useCallback(() => setCurrentIndex((i) => Math.max(0, i - 1)), []);
	const next = useCallback(() => setCurrentIndex((i) => Math.min(filteredImages.length - 1, i + 1)), [filteredImages.length]);

	// masonry layout effect
	useEffect(() => {
		if (!gridRef.current || filteredImages.length === 0) return;

		const layoutMasonry = () => {
			const grid = gridRef.current;
			const items = itemRefs.current.filter(Boolean);
			if (items.length === 0) return;

			const gridWidth = grid.offsetWidth;
			const minColWidth = 300;
			const gap = 16;
			const numCols = Math.max(1, Math.min(4, Math.floor((gridWidth + gap) / (minColWidth + gap))));

			const colHeights = Array(numCols).fill(0);
			const colWidth = (gridWidth - gap * (numCols - 1)) / numCols;

			items.forEach((item, idx) => {
				if (!item) return;

				const shortestCol = colHeights.indexOf(Math.min(...colHeights));

				const left = shortestCol * (colWidth + gap);
				const top = colHeights[shortestCol];

				item.style.position = 'absolute';
				item.style.left = `${left}px`;
				item.style.top = `${top}px`;
				item.style.width = `${colWidth}px`;

				const itemHeight = item.offsetHeight;
				colHeights[shortestCol] += itemHeight + gap;
			});

			const maxHeight = Math.max(...colHeights);
			grid.style.height = `${maxHeight}px`;
		};

		layoutMasonry();

		const handleResize = () => layoutMasonry();
		window.addEventListener('resize', handleResize);

		const timer = setTimeout(layoutMasonry, 100);

		return () => {
			window.removeEventListener('resize', handleResize);
			clearTimeout(timer);
		};
	}, [filteredImages]);

	useEffect(() => {
		function onKey(e) {
			if (!open) return;
			if (e.key === "Escape") close();
			if (e.key === "ArrowLeft") prev();
			if (e.key === "ArrowRight") next();
		}
		function onTouchStart(e) {
			startXRef.current = e.touches[0].clientX;
		}
		function onTouchEnd(e) {
			const diff = e.changedTouches[0].clientX - startXRef.current;
			if (diff > 50) prev();
			else if (diff < -50) next();
		}
		window.addEventListener("keydown", onKey);
		window.addEventListener("touchstart", onTouchStart);
		window.addEventListener("touchend", onTouchEnd);
		return () => {
			window.removeEventListener("keydown", onKey);
			window.removeEventListener("touchstart", onTouchStart);
			window.removeEventListener("touchend", onTouchEnd);
		};
	}, [open, close, prev, next]);

	if (!images || images.length === 0) return null;

	return (
		<>
			{/* Section Header */}
			<div
				style={{
					paddingLeft: "3rem",
					paddingRight: "3rem",
					marginTop: "2rem",
					marginBottom: "1rem",
					position: "relative",
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: "1rem",
						marginBottom: "2rem",
					}}
				>
					<div
						style={{
							width: "6px",
							height: "40px",
							background: "#701d17",
						}}
					/>
					<h2
						style={{
							margin: "0",
							fontSize: "2.2rem",
							fontWeight: "900",
							color: "#fff",
							textTransform: "uppercase",
							letterSpacing: "0.15em",
						}}
					>
						Miscellaneous
					</h2>
				</div>
			</div>

			{categories.length > 0 && (
			<div className="filter-bar" style={{ marginTop: "20px" }}>
					<button
						onClick={() => setSelectedCategory(null)}
						className={selectedCategory === null ? "active" : ""}
					>
						All
					</button>
					{categories.map((cat) => (
						<button
							key={cat}
							onClick={() => setSelectedCategory(cat)}
							className={selectedCategory === cat ? "active" : ""}
						>
							{cat}
						</button>
					))}
				</div>
			)}
			<div id="gallery" className="gallery">
				<div className="grid masonry" ref={gridRef}>
					{filteredImages.map((img, i) => (
						<div
							key={img.id}
							ref={(el) => (itemRefs.current[i] = el)}
							className="item"
							role="button"
							tabIndex={0}
							data-title={img.title}
							onClick={() => openAt(i)}
							onKeyDown={(e) => {
								if (e.key === "Enter" || e.key === " ") openAt(i);
							}}
						>
							{img.thumb ? (
								<GatsbyImage image={img.thumb} alt={img.title || `Image ${i + 1}`} />
							) : (
								<img src={img.full} alt={img.title || `Image ${i + 1}`} />
							)}
							<div className="overlay">{img.title}</div>
						</div>
					))}
				</div>
			</div>

			<div
				id="lightbox"
				ref={lightboxRef}
				className={`lightbox ${open ? "active" : ""}`}
				role="dialog"
				aria-modal="true"
				aria-label={filteredImages[currentIndex]?.title || "Image preview"}
				onClick={(e) => {
					if (e.target === lightboxRef.current) close();
				}}
			>
				<div className="lightbox-content">
					{filteredImages[currentIndex]?.full ? (
						<img id="lightbox-img" src={filteredImages[currentIndex].full} alt={filteredImages[currentIndex].title || `Image ${currentIndex + 1}`} />
					) : (
						filteredImages[currentIndex]?.thumb && <GatsbyImage image={filteredImages[currentIndex].thumb} alt={filteredImages[currentIndex].title} />
					)}
					<div className="lightbox-info">
						<h3 id="lightbox-title">{filteredImages[currentIndex].title}</h3>
					</div>
				</div>

				<button
					id="prev"
					className="lightbox-nav prev"
					onClick={prev}
					style={{ display: currentIndex === 0 ? "none" : "flex" }}
					aria-label="Previous image"
				>
					‹
				</button>

				<button
					id="next"
					className="lightbox-nav next"
					onClick={next}
					style={{ display: currentIndex === filteredImages.length - 1 ? "none" : "flex" }}
					aria-label="Next image"
				>
					›
				</button>

				<button id="close" ref={closeBtnRef} className="lightbox-close" onClick={close} aria-label="Close lightbox">
					×
				</button>
			</div>
		</>
	);
};

export default MiscGallery;
