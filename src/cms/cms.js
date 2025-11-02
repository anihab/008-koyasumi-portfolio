import CMS from 'netlify-cms-app';
import React from 'react';

// Optional: Visual preview for the Gallery Order file to help editors see thumbnails
const GalleryOrderPreview = ({ entry, getAsset }) => {
	const data = entry.getIn(['data']).toJS();
	const images = Array.isArray(data.orderImages) ? data.orderImages : [];
	return (
		<div style={{ padding: 16 }}>
			<h3 style={{ margin: '0 0 12px' }}>Gallery Order Preview</h3>
			{images.length === 0 ? (
				<p style={{ opacity: 0.8 }}>No images selected yet. Use "Order (by image)" to pick illustrations and drag to reorder.</p>
			) : (
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
					{images.map((img, i) => {
						const src = getAsset(img);
						return (
							<figure key={`${img}-${i}`} style={{ margin: 0 }}>
								{/* getAsset can return an object or string depending on backend */}
								<img src={String(src)} alt={img} style={{ width: '100%', borderRadius: 8, display: 'block' }} />
								<figcaption style={{ fontSize: 12, marginTop: 6, opacity: 0.8 }}>#{i + 1}</figcaption>
							</figure>
						);
					})}
				</div>
			)}
		</div>
	);
};

// Register preview only for the file-based template name
CMS.registerPreviewTemplate('gallery_order', GalleryOrderPreview);

// Initialize the CMS
CMS.init();
