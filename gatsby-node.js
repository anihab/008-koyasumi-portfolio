// Increase EventEmitter default listener limit to avoid MaxListenersExceededWarning
// during image processing or multiple concurrent streams in the build.
// 20 is a conservative increase; adjust as needed.
const { EventEmitter } = require("events");
EventEmitter.defaultMaxListeners = 20;

const fs = require('fs');
const path = require('path');
const YAML = require('yaml');

// Auto-populate gallery order from images in the illustrations folder
exports.onPreBuild = async () => {
  const illustrationsDir = path.join(__dirname, 'src/images/illustrations');
  const galleryOrderPath = path.join(__dirname, 'content/settings/gallery-order.md');

  // Check if illustrations directory exists
  if (!fs.existsSync(illustrationsDir)) {
    console.log('Illustrations directory not found');
    return;
  }

  // Read existing gallery order
  let fileContent = fs.readFileSync(galleryOrderPath, 'utf-8');
  const frontmatterMatch = fileContent.match(/^---\n([\s\S]*?)\n---/);
  
  if (!frontmatterMatch) {
    console.log('Invalid frontmatter in gallery-order.md');
    return;
  }

  const frontmatter = YAML.parse(frontmatterMatch[1]);
  const existingImages = frontmatter.orderImages || [];

  // Get all image files from the illustrations folder
  const imageFiles = fs.readdirSync(illustrationsDir)
    .filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file))
    .map(file => `/images/illustrations/${file}`)
    .sort();

  // Find new images that are not in the gallery order
  const newImages = imageFiles.filter(img => !existingImages.includes(img));

  if (newImages.length > 0) {
    // Add new images to the end of the existing list
    frontmatter.orderImages = [...existingImages, ...newImages];
    
    const updatedFrontmatter = YAML.stringify(frontmatter);
    const updatedContent = `---\n${updatedFrontmatter}---\n`;
    fs.writeFileSync(galleryOrderPath, updatedContent);
    
    console.log(`Added ${newImages.length} new images to gallery order`);
  } else {
    console.log('No new images to add to gallery order');
  }
};

// Keep schema customization minimal to avoid conflicts with Gatsby's ImageSharp types.
exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions;
  const typeDefs = `
    type MarkdownRemarkFrontmatter {
      title: String
      image: String
      alt: String
      description: String
      videoLink: String
      order: Int
      orderImages: [String]
      orderMisc: [String]
      category: String
      media: ProjectsMedia
    }
    type ProjectsMedia {
      file: String
      type: String
    }
  `;
  createTypes(typeDefs);
};