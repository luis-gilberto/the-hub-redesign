// Run this in the browser console to download all files
const files = {
  'package.json': document.querySelector('[data-file="package.json"]')?.textContent,
  'vite.config.ts': document.querySelector('[data-file="vite.config.ts"]')?.textContent,
  // Add more files as needed
};

// This will help you download the project
console.log('Project files ready. Use the Bolt download feature or copy files manually.');
