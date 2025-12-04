const sharp = require('sharp');
const fs = require('fs');

async function generateFavicon() {
  try {
    // Generate favicon.ico (32x32)
    await sharp('images/new-logo-google.png')
      .resize(32, 32)
      .toFile('favicon.ico');
    
    console.log('✓ Generated favicon.ico');
    
    // Generate icon.svg (copy the PNG as fallback or create SVG)
    // For now, we'll create a 512x512 PNG for the icon
    await sharp('images/new-logo-google.png')
      .resize(512, 512)
      .png()
      .toFile('icon-512.png');
    
    console.log('✓ Generated icon-512.png');
    
    console.log('\nAll favicon files generated successfully!');
    console.log('Please clear your browser cache to see the new favicon.');
  } catch (error) {
    console.error('Error generating favicon:', error);
  }
}

generateFavicon();

