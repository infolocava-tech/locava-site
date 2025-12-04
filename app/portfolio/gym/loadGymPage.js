import fs from "fs";
import path from "path";

// Helper function to load gym pages from public directory
export function loadGymPage(filename) {
  try {
    const filePath = path.join(process.cwd(), "public", "portfolio", "gym", filename);

    // Check if file exists, fall back to index.html if not
    let actualPath = filePath;
    if (!fs.existsSync(filePath)) {
      console.warn(`Gym page ${filename} not found, falling back to index.html`);
      actualPath = path.join(process.cwd(), "public", "portfolio", "gym", "index.html");

      if (!fs.existsSync(actualPath)) {
        throw new Error(`Neither ${filename} nor index.html found in gym directory`);
      }
    }

    const raw = fs.readFileSync(actualPath, "utf8");

    // Extract body content
    const match = raw.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    let body = match ? match[1] : raw;

    // Extract metadata
    const titleMatch = raw.match(/<title>(.*?)<\/title>/i);
    const descMatch = raw.match(/<meta\s+name="description"\s+content="([^"]*)"/i);

    const metadata = {
      title: titleMatch ? titleMatch[1] : "APEX Elite Fitness",
      description: descMatch ? descMatch[1] : "Vancouver's premier fitness destination"
    };

    return { body, metadata };
  } catch (error) {
    console.error('Error loading gym page:', error);
    throw error;
  }
}

