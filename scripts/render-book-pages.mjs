import fs from 'fs';
import path from 'path';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createCanvas } from '@napi-rs/canvas';

async function renderAllPages() {
  const pdfPath = 'public/books/temple-book-2016.pdf';
  const outDir = 'public/books/pages';
  
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjs.getDocument({ data }).promise;
  const numPages = doc.numPages;
  console.log(`Starting render of ${numPages} pages from ${pdfPath}...`);

  const startTime = Date.now();

  for (let pageNum = 1; pageNum <= numPages; pageNum++) {
    const page = await doc.getPage(pageNum);
    // Scale 1.5 gives high-DPI quality (~1200x1700px), perfect for mobile and desktop reading
    const viewport = page.getViewport({ scale: 1.5 });
    const canvas = createCanvas(Math.floor(viewport.width), Math.floor(viewport.height));
    const ctx = canvas.getContext('2d');
    
    // Fill white background before rendering
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvasContext: ctx, viewport }).promise;
    
    const outPath = path.join(outDir, `page-${pageNum}.jpg`);
    const buffer = canvas.toBuffer('image/jpeg', { quality: 85 });
    fs.writeFileSync(outPath, buffer);

    if (pageNum % 10 === 0 || pageNum === numPages) {
      console.log(`Rendered page ${pageNum} / ${numPages} (${Math.round((pageNum / numPages) * 100)}%)`);
    }
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`All ${numPages} pages rendered successfully in ${duration}s!`);
}

renderAllPages().catch(err => {
  console.error('Error rendering pages:', err);
  process.exit(1);
});
