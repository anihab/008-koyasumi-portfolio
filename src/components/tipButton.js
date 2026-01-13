import React, { useState } from "react";
import cakeDefault from "../images/cake-close.png";
import cakeHover from "../images/cake-open.png";

const TipButton = () => {
	const [isHovered, setIsHovered] = useState(false);

	return (
		<button
			onClick={() => {
				// TODO: Add link to tipping website
				console.log("Tip button clicked - add link to tipping service");
			}}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
			style={{
				background: "none",
				border: "none",
				cursor: "pointer",
				padding: "0",
				transition: "transform 0.3s ease",
				transform: isHovered ? "scale(1.08)" : "scale(1)",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				gap: "1rem",
			}}
			aria-label="Support with a tip"
		>
			<div
				style={{
					width: "150px",
					height: "150px",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					transition: "filter 0.3s ease",
				}}
			>
				<img
					src={isHovered ? cakeHover : cakeDefault}
					alt="Tip jar"
					style={{
						width: "100%",
						height: "100%",
						objectFit: "contain",
					}}
				/>
			</div>
		</button>
	);
};

export default TipButton;
