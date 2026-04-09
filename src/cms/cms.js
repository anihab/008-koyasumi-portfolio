import CMS from 'netlify-cms-app';
import React from 'react';

// Preview template for Illustrations collection
const IllustrationPreview = ({ entry, getAsset }) => {
	const data = entry.getIn(['data']).toJS();
	const image = getAsset(data.image);
	return (
		<div style={{ padding: 16 }}>
			<h3>{data.title || 'Untitled'}</h3>
			{image && <img src={String(image)} alt={data.alt || data.title} style={{ maxWidth: '100%', maxHeight: 400, borderRadius: 8 }} />}
			{data.description && <p style={{ marginTop: 12, opacity: 0.8 }}>{data.description}</p>}
		</div>
	);
};

// Preview template for Misc collection
const MiscPreview = ({ entry, getAsset }) => {
	const data = entry.getIn(['data']).toJS();
	const image = getAsset(data.image);
	return (
		<div style={{ padding: 16 }}>
			<h3>{data.title || 'Untitled'}</h3>
			{data.category && <p style={{ fontSize: 12, opacity: 0.6, marginBottom: 8 }}>Category: {data.category}</p>}
			{image && <img src={String(image)} alt={data.alt || data.title} style={{ maxWidth: '100%', maxHeight: 400, borderRadius: 8 }} />}
			{data.description && <p style={{ marginTop: 12, opacity: 0.8 }}>{data.description}</p>}
		</div>
	);
};

// Visual Drag-and-Drop Order Preview for Gallery Order Settings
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

CMS.registerPreviewTemplate('illustrations', IllustrationPreview);
CMS.registerPreviewTemplate('misc', MiscPreview);
CMS.registerPreviewTemplate('gallery_order', GalleryOrderPreview);

CMS.init();
