/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { DocumentChunk } from './localRagEngine';

// Configure PDF.js to use the locally bundled Vite worker (zero external CDN dependency)
if (typeof window !== 'undefined') {
  try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
  } catch (err) {
    console.warn('PDF.js worker initialization notice:', err);
  }
}

export interface ExtractedPage {
  pageNumber: number;
  text: string;
}

export interface PdfExtractionResult {
  fileName: string;
  fileSize: string;
  fileType: 'PDF' | 'TXT' | 'DOCX';
  pageCount: number;
  rawText: string;
  pages: ExtractedPage[];
  chunks: DocumentChunk[];
  topKeywords: string[];
}

const SHORT_TECH_TERMS = new Set([
  'ai', 'ml', 'dl', 'os', 'ip', 'io', 'db', 'ui', 'ux', 'qa', 'ci', 'cd',
  'js', 'ts', 'py', 'go', 'c', 'r', '5g', '4g', 'vr', 'ar', 'qc', 'nn', 'rl'
]);

const EXTRACTOR_STOP_WORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'and', 'a', 'an', 'in', 'to', 'of', 'for', 'with',
  'as', 'by', 'that', 'this', 'it', 'from', 'be', 'are', 'was', 'were', 'or', 'will',
  'can', 'all', 'has', 'have', 'had', 'been', 'each', 'than', 'into', 'also', 'such',
  'not', 'but', 'they', 'their', 'there', 'these', 'those', 'when', 'where', 'what',
  'how', 'why', 'who', 'may', 'might', 'could', 'would', 'should', 'must', 'more',
  'most', 'other', 'some', 'only', 'then', 'very', 'just', 'over', 'after', 'before',
  'between', 'through', 'during', 'under', 'about', 'using', 'used', 'use', 'page'
]);

/**
 * Clean and normalize extracted text while preserving paragraph breaks
 */
function cleanExtractedText(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/\t/g, ' ')
    .replace(/[ \u00A0]{2,}/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Reconstruct readable lines & paragraph breaks from PDF.js text items
 */
function reconstructPdfPageText(items: Array<Record<string, any>>): string {
  if (!items || items.length === 0) return '';

  let result = '';
  let lastY: number | null = null;
  let lastXEnd: number | null = null;
  let lastLineHeight = 12;

  for (const item of items) {
    if (!('str' in item)) continue;
    const str = String(item.str ?? '');
    if (!str && !item.hasEOL) continue;

    const transform = Array.isArray(item.transform) ? item.transform : null;
    const currentX = transform ? Number(transform[4]) : null;
    const currentY = transform ? Number(transform[5]) : null;
    const itemHeight = typeof item.height === 'number' && item.height > 0 ? item.height : lastLineHeight;

    if (lastY !== null && currentY !== null) {
      const yDiff = Math.abs(lastY - currentY);
      if (yDiff > itemHeight * 1.45) {
        // Larger vertical gap indicates a new paragraph / section
        result = result.trimEnd() + '\n\n';
        lastXEnd = null;
      } else if (yDiff > itemHeight * 0.45) {
        // Standard line break
        result = result.trimEnd() + '\n';
        lastXEnd = null;
      } else if (lastXEnd !== null && currentX !== null && currentX - lastXEnd > 2.5) {
        if (!result.endsWith(' ') && !result.endsWith('\n') && !str.startsWith(' ')) {
          result += ' ';
        }
      }
    }

    result += str;

    if (item.hasEOL) {
      result = result.trimEnd() + '\n';
      lastXEnd = null;
    } else if (currentX !== null && typeof item.width === 'number') {
      lastXEnd = currentX + item.width;
    }

    if (currentY !== null) {
      lastY = currentY;
    }
    if (itemHeight > 0) {
      lastLineHeight = itemHeight;
    }
  }

  return cleanExtractedText(result);
}

/**
 * Extract top keywords from a text chunk for fast indexing
 */
export function extractKeywords(text: string, limit = 20): string[] {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(t => (t.length > 2 || SHORT_TECH_TERMS.has(t)) && !EXTRACTOR_STOP_WORDS.has(t));

  const freqMap: Record<string, number> = {};
  for (const token of tokens) {
    freqMap[token] = (freqMap[token] || 0) + 1;
  }

  return Object.entries(freqMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([word]) => word);
}

/**
 * Pick a clean, human-readable section title from a chunk
 */
function buildSectionTitle(chunkText: string, pageNumber: number, chunkIndex: number): string {
  const lines = chunkText
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 3 && !/^(page\s*\d+|\d+)$/i.test(l));

  const candidateLine = lines[0] || chunkText;
  const firstSentence = candidateLine.split(/[.?!]/)[0]?.trim() || `Page ${pageNumber} Section ${chunkIndex}`;
  return firstSentence.length > 62 ? firstSentence.substring(0, 59).trimEnd() + '...' : firstSentence;
}

/**
 * Split an oversized text block into overlapping ~140-word chunks
 */
function splitOversizedBlock(block: string, maxWords = 150, overlapWords = 25): string[] {
  const words = block.split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) {
    return [block.trim()];
  }

  const subChunks: string[] = [];
  let start = 0;

  while (start < words.length) {
    let end = Math.min(words.length, start + maxWords);

    // Try to snap `end` to a sentence boundary nearby so chunks don't cut mid-sentence
    if (end < words.length) {
      for (let probe = end; probe > Math.max(start + 70, end - 35); probe--) {
        if (/[.?!]$/.test(words[probe - 1])) {
          end = probe;
          break;
        }
      }
    }

    const slice = words.slice(start, end).join(' ').trim();
    if (slice.length > 0) {
      subChunks.push(slice);
    }

    if (end >= words.length) break;
    start = Math.max(start + 1, end - overlapWords);
  }

  return subChunks;
}

/**
 * Split text from pages into searchable, focused chunks
 */
export function chunkExtractedPages(
  docId: string,
  docName: string,
  subject: string,
  pages: ExtractedPage[]
): DocumentChunk[] {
  const chunks: DocumentChunk[] = [];
  let globalChunkIndex = 1;

  for (const page of pages) {
    const pageText = cleanExtractedText(page.text);
    if (!pageText || pageText.length < 3) continue;

    // Split page into paragraphs; further subdivide any long paragraph (>150 words)
    const rawParagraphs = pageText.split(/\n\n+/).map(p => p.trim()).filter(p => p.length > 0);
    const normalizedUnits: string[] = [];

    for (const para of rawParagraphs) {
      const paraWordCount = para.split(/\s+/).length;
      if (paraWordCount > 150) {
        normalizedUnits.push(...splitOversizedBlock(para, 145, 25));
      } else {
        normalizedUnits.push(para);
      }
    }

    let currentChunkText = '';
    const flushChunk = () => {
      const trimmed = currentChunkText.trim();
      if (trimmed.length < 3) return;
      const sectionTitle = buildSectionTitle(trimmed, page.pageNumber, globalChunkIndex);
      chunks.push({
        id: `chk-${docId}-${globalChunkIndex}`,
        docId,
        docName,
        subject,
        pageNumber: `Page ${page.pageNumber}`,
        sectionTitle,
        text: trimmed,
        keywords: extractKeywords(trimmed)
      });
      globalChunkIndex++;
      currentChunkText = '';
    };

    for (const unit of normalizedUnits) {
      const combinedWords = (currentChunkText ? `${currentChunkText}\n\n${unit}` : unit).split(/\s+/).length;
      if (combinedWords > 175 && currentChunkText.trim().length > 0) {
        flushChunk();
        currentChunkText = unit;
      } else {
        currentChunkText = currentChunkText ? `${currentChunkText}\n\n${unit}` : unit;
      }
    }

    flushChunk();
  }

  return chunks;
}

/**
 * Lightweight browser-native .docx XML text extractor (no external package needed)
 */
async function extractDocxPages(file: File): Promise<ExtractedPage[]> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);

  // Locate PK local file headers (0x04034b50) for word/document.xml
  let offset = 0;
  let xmlText = '';

  while (offset + 30 < bytes.length) {
    const sig = view.getUint32(offset, true);
    if (sig !== 0x04034b50) {
      offset++;
      continue;
    }

    const compression = view.getUint16(offset + 8, true);
    const compressedSize = view.getUint32(offset + 18, true);
    const fileNameLen = view.getUint16(offset + 26, true);
    const extraLen = view.getUint16(offset + 28, true);
    const nameStart = offset + 30;
    const nameBytes = bytes.slice(nameStart, nameStart + fileNameLen);
    const entryName = new TextDecoder().decode(nameBytes);
    const dataStart = nameStart + fileNameLen + extraLen;

    if (entryName === 'word/document.xml' && compressedSize > 0 && dataStart + compressedSize <= bytes.length) {
      const compressedData = bytes.slice(dataStart, dataStart + compressedSize);
      if (compression === 0) {
        xmlText = new TextDecoder().decode(compressedData);
      } else if (compression === 8 && typeof DecompressionStream !== 'undefined') {
        const ds = new DecompressionStream('deflate-raw');
        const stream = new Blob([compressedData]).stream().pipeThrough(ds);
        const decompressedBuffer = await new Response(stream).arrayBuffer();
        xmlText = new TextDecoder().decode(decompressedBuffer);
      }
      break;
    }

    offset = dataStart + Math.max(1, compressedSize);
  }

  if (!xmlText) {
    throw new Error('Could not read text from this DOCX file. Please convert to PDF or TXT.');
  }

  // Extract text from <w:p> paragraphs and <w:t> runs
  const withParagraphs = xmlText
    .replace(/<\/w:p>/g, '\n\n')
    .replace(/<w:br[^>]*\/>/g, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

  const cleaned = cleanExtractedText(withParagraphs);
  if (cleaned.length < 5) {
    throw new Error('This DOCX document appears to be empty.');
  }

  // Split long DOCX into logical ~350-word pages
  const words = cleaned.split(/\s+/);
  const pages: ExtractedPage[] = [];
  const wordsPerPage = 350;
  for (let i = 0; i < words.length; i += wordsPerPage) {
    pages.push({
      pageNumber: Math.floor(i / wordsPerPage) + 1,
      text: words.slice(i, i + wordsPerPage).join(' ')
    });
  }

  return pages;
}

/**
 * Infer academic subject from filename & extracted content
 */
function inferSubject(fileName: string, sampleText: string): string {
  const combined = `${fileName} ${sampleText.slice(0, 600)}`.toLowerCase();
  if (combined.includes('tcp') || combined.includes('osi') || combined.includes('protocol') || combined.includes('network')) {
    return 'Computer Networks';
  }
  if (combined.includes('neural') || combined.includes('cnn') || combined.includes('gradient') || combined.includes('machine learning')) {
    return 'Machine Learning & AI';
  }
  if (combined.includes('photosynthesis') || combined.includes('ecology') || combined.includes('biology') || combined.includes('cell')) {
    return 'Biology & Ecology';
  }
  if (combined.includes('deadlock') || combined.includes('operating system') || combined.includes('semaphore') || combined.includes('scheduling')) {
    return 'Operating Systems';
  }
  if (combined.includes('algorithm') || combined.includes('data structure') || combined.includes('binary tree') || combined.includes('complexity')) {
    return 'Algorithms & Data Structures';
  }
  return 'Uploaded Course Materials';
}

/**
 * Extract full text and chunk ANY uploaded PDF (or TXT/MD/DOCX) in real-time
 */
export async function extractPdfTextAndChunks(
  file: File,
  onProgress?: (progressPercent: number) => void
): Promise<PdfExtractionResult> {
  const fileName = file.name;
  const sizeMb = file.size / (1024 * 1024);
  const fileSize = sizeMb >= 0.01 ? `${sizeMb.toFixed(2)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`;
  const docId = `pdf-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  const ext = fileName.split('.').pop()?.toLowerCase() || '';

  if (onProgress) onProgress(15);

  let pages: ExtractedPage[] = [];
  let fileType: 'PDF' | 'TXT' | 'DOCX' = 'PDF';

  if (ext === 'txt' || ext === 'md' || ext === 'csv' || file.type.startsWith('text/')) {
    fileType = 'TXT';
    const raw = await file.text();
    const cleaned = cleanExtractedText(raw);
    if (!cleaned || cleaned.length < 3) {
      throw new Error(`"${fileName}" contains no readable text.`);
    }
    const rawPages = cleaned.split(/\f+/).filter(p => p.trim().length > 0);
    if (rawPages.length > 1) {
      pages = rawPages.map((p, idx) => ({ pageNumber: idx + 1, text: cleanExtractedText(p) }));
    } else {
      const words = cleaned.split(/\s+/);
      const wordsPerPage = 350;
      for (let i = 0; i < words.length; i += wordsPerPage) {
        pages.push({
          pageNumber: Math.floor(i / wordsPerPage) + 1,
          text: words.slice(i, i + wordsPerPage).join(' ')
        });
      }
    }
    if (onProgress) onProgress(85);
  } else if (ext === 'docx') {
    fileType = 'DOCX';
    pages = await extractDocxPages(file);
    if (onProgress) onProgress(85);
  } else {
    // Real PDF binary extraction via pdfjs-dist
    fileType = 'PDF';
    const arrayBuffer = await file.arrayBuffer();
    if (onProgress) onProgress(30);

    const loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(arrayBuffer),
      useSystemFonts: true
    });

    const pdfDoc = await loadingTask.promise;
    const pageCount = pdfDoc.numPages;

    for (let i = 1; i <= pageCount; i++) {
      const page = await pdfDoc.getPage(i);
      const textContent = await page.getTextContent();
      const pageStr = reconstructPdfPageText(textContent.items as Array<Record<string, any>>);

      if (pageStr.length > 0) {
        pages.push({
          pageNumber: i,
          text: pageStr
        });
      }

      if (onProgress) {
        const percent = Math.min(85, Math.round(30 + (i / pageCount) * 55));
        onProgress(percent);
      }
    }

    if (pages.length === 0 || pages.every(p => p.text.trim().length < 5)) {
      throw new Error(
        `"${fileName}" appears to be a scanned/image-only PDF with no selectable text layer. Please upload a text-based PDF.`
      );
    }
  }

  if (onProgress) onProgress(90);

  const fullTextAcc = pages
    .map(p => `--- Page ${p.pageNumber} ---\n${p.text}`)
    .join('\n\n');

  const subject = inferSubject(fileName, fullTextAcc);
  const chunks = chunkExtractedPages(docId, fileName, subject, pages);

  if (chunks.length === 0) {
    throw new Error(`Could not extract searchable text chunks from "${fileName}".`);
  }

  const topKeywords = extractKeywords(fullTextAcc, 8);
  const pageCount = pages[pages.length - 1]?.pageNumber || pages.length;

  if (onProgress) onProgress(100);

  return {
    fileName,
    fileSize,
    fileType,
    pageCount,
    rawText: fullTextAcc,
    pages,
    chunks,
    topKeywords
  };
}
