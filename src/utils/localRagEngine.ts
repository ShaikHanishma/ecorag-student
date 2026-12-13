/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DocumentChunk {
  id: string;
  docId: string;
  docName: string;
  subject: string;
  pageNumber: string;
  sectionTitle: string;
  text: string;
  keywords: string[];
}

export interface StudyDocument {
  id: string;
  name: string;
  subject: string;
  subjectIcon: string;
  fileSize: string;
  fileType: 'PDF' | 'PPT' | 'PPTX' | 'DOCX' | 'TXT';
  uploadDate: string;
  pageCount: number;
  chunksCount: number;
  isSelected: boolean;
  isUserUploaded?: boolean;
  status: 'indexed' | 'indexing' | 'error';
  colorTheme: string;
  rawText?: string;
  topKeywords?: string[];
  chunks: DocumentChunk[];
}

export type ProcessingRouteType = 'Retrieval' | 'Smart Summary' | 'Diagram Generator' | 'Online Research';

export interface XaiDetails {
  questionType: string;
  answerType: string;
  processingRoute: string;
  learningEfficiency: string;
  reasonInSimpleEnglish: string;
}

export interface EcoRewardDetails {
  action: 'Used uploaded notes' | 'Used summary' | 'Retrieved existing content' | 'Completed quiz';
  drops: number;
  badge: string;
  description: string;
}

export type LearningMeterLevel = 'Efficient Learning' | 'Balanced Learning' | 'Deep Learning';

export interface RetrievedSource {
  documentName: string;
  pageNumber: string;
  sectionTitle?: string;
  excerpt: string;
  confidenceScore: string;
  matchScore: number;
}

export interface RagQueryResult {
  foundInPdf: boolean;
  answerText: string;
  sourceDocName: string;
  pageNumber: string;
  retrievedParagraph: string;
  confidenceScore: string;
  carbonSaved: string;
  processingRoute: string;
  answerDepth: string;
  ecoRoute: ProcessingRouteType;
  xai: XaiDetails;
  ecoReward: EcoRewardDetails;
  learningLevel: LearningMeterLevel;
  sources: RetrievedSource[];
  isMultipleSources: boolean;
}

// ==========================================
// PRE-SEEDED CORE CURRICULUM DOCUMENTS
// ==========================================

export const INITIAL_STUDY_DOCUMENTS: StudyDocument[] = [
  {
    id: 'doc-net-101',
    name: 'Computer_Networks_TCP_IP_Protocol_Suite.pdf',
    subject: 'Computer Networks',
    subjectIcon: '🌐',
    fileSize: '5.4 MB',
    fileType: 'PDF',
    uploadDate: 'Session Pre-load',
    pageCount: 142,
    chunksCount: 3,
    isSelected: true,
    isUserUploaded: false,
    status: 'indexed',
    colorTheme: 'from-cyan-600 to-blue-700',
    chunks: [
      {
        id: 'chk-tcp-1',
        docId: 'doc-net-101',
        docName: 'Computer_Networks_TCP_IP_Protocol_Suite.pdf',
        subject: 'Computer Networks',
        pageNumber: 'Page 84',
        sectionTitle: 'Transmission Control Protocol (TCP) Architecture & Handshake',
        text: 'The Transmission Control Protocol (TCP) is a connection-oriented, reliable transport-layer protocol providing full-duplex stream transmission. TCP ensures reliability through sequence numbers, acknowledgments (ACKs), and retransmission timers. Connection establishment requires a 3-Way Handshake: 1. Client sends SYN (seq=x), 2. Server responds with SYN-ACK (seq=y, ack=x+1), 3. Client acknowledges with ACK (ack=y+1). Flow control is governed by sliding window buffers, while congestion control utilizes Slow Start, Congestion Avoidance, Fast Retransmit, and Fast Recovery.',
        keywords: ['tcp', 'handshake', 'syn', 'ack', 'transport', 'protocol', 'sliding window', 'congestion', 'network', 'reliable']
      },
      {
        id: 'chk-udp-2',
        docId: 'doc-net-101',
        docName: 'Computer_Networks_TCP_IP_Protocol_Suite.pdf',
        subject: 'Computer Networks',
        pageNumber: 'Page 91',
        sectionTitle: 'User Datagram Protocol (UDP) vs TCP',
        text: 'User Datagram Protocol (UDP) is a connectionless, lightweight transport protocol without error recovery, sequencing, or flow control. It is suited for real-time video streaming, DNS lookups, and VoIP where low latency is preferred over complete packet delivery guarantees.',
        keywords: ['udp', 'connectionless', 'datagram', 'dns', 'voip', 'streaming', 'latency', 'transport']
      },
      {
        id: 'chk-osi-3',
        docId: 'doc-net-101',
        docName: 'Computer_Networks_TCP_IP_Protocol_Suite.pdf',
        subject: 'Computer Networks',
        pageNumber: 'Page 12',
        sectionTitle: 'OSI 7-Layer Architecture',
        text: 'The OSI model comprises 7 layers: 1. Physical (bits), 2. Data Link (frames, MAC), 3. Network (packets, IP routing), 4. Transport (segments, TCP/UDP), 5. Session, 6. Presentation (encryption/compression), 7. Application (HTTP, DNS, SMTP).',
        keywords: ['osi', 'layers', 'physical', 'data link', 'network', 'transport', 'session', 'presentation', 'application']
      }
    ]
  },
  {
    id: 'doc-dl-201',
    name: 'Deep_Learning_Architectures_CNN_Optimization.pdf',
    subject: 'Machine Learning & AI',
    subjectIcon: '🧠',
    fileSize: '7.8 MB',
    fileType: 'PDF',
    uploadDate: 'Session Pre-load',
    pageCount: 210,
    chunksCount: 3,
    isSelected: true,
    isUserUploaded: false,
    status: 'indexed',
    colorTheme: 'from-purple-600 to-indigo-700',
    chunks: [
      {
        id: 'chk-cnn-1',
        docId: 'doc-dl-201',
        docName: 'Deep_Learning_Architectures_CNN_Optimization.pdf',
        subject: 'Machine Learning & AI',
        pageNumber: 'Page 112',
        sectionTitle: 'Convolutional Neural Networks (CNN) Architecture',
        text: 'Convolutional Neural Networks (CNNs) are specialized deep neural networks for grid-structured spatial data like 2D images. A standard CNN architecture comprises: 1. Convolutional Layers: Learnable kernels/filters compute spatial cross-correlation to produce 2D feature maps capturing edges, textures, and object motifs. 2. Non-linear Activation (ReLU): Applies max(0, x) to introduce essential non-linearity without vanishing gradients. 3. Pooling Layers (Max/Average): Downsamples spatial dimensions (width, height) to ensure translational invariance and reduce parameter count. 4. Fully Connected (Dense) Layers: Flattens high-level feature activations into category class probabilities via Softmax.',
        keywords: ['cnn', 'convolutional', 'kernel', 'filter', 'feature map', 'pooling', 'relu', 'max pooling', 'image', 'neural network']
      },
      {
        id: 'chk-gd-2',
        docId: 'doc-dl-201',
        docName: 'Deep_Learning_Architectures_CNN_Optimization.pdf',
        subject: 'Machine Learning & AI',
        pageNumber: 'Page 48',
        sectionTitle: 'Gradient Descent & Loss Optimization',
        text: 'Gradient Descent is a first-order iterative optimization algorithm used to minimize the cost/loss function J(θ) of a model by updating weights in the opposite direction of the gradient of the loss with respect to parameters: θ := θ - α * ∇J(θ), where α is the learning rate. Variants include Batch Gradient Descent (computes gradient on full dataset), Stochastic Gradient Descent (SGD, 1 sample per step offering faster convergence and escape from saddle points), and Mini-Batch SGD (balances GPU tensor parallelism and gradient noise). Advanced optimizers incorporate momentum, AdaGrad, RMSProp, and Adam (Adaptive Moment Estimation with bias correction).',
        keywords: ['gradient descent', 'gradient', 'descent', 'optimization', 'loss', 'learning rate', 'sgd', 'adam', 'backpropagation', 'weights']
      },
      {
        id: 'chk-backprop-3',
        docId: 'doc-dl-201',
        docName: 'Deep_Learning_Architectures_CNN_Optimization.pdf',
        subject: 'Machine Learning & AI',
        pageNumber: 'Page 62',
        sectionTitle: 'Backpropagation & Chain Rule of Calculus',
        text: 'Backpropagation computes the exact analytical gradient of the loss with respect to each weight matrix by recursive application of the multivariable calculus Chain Rule from output layer backwards to input layer.',
        keywords: ['backpropagation', 'chain rule', 'gradient', 'derivatives', 'calculus', 'neural']
      }
    ]
  },
  {
    id: 'doc-bio-301',
    name: 'Ecology_Photosynthesis_Carbon_Sinks_2026.pdf',
    subject: 'Biology & Ecology',
    subjectIcon: '🌿',
    fileSize: '3.2 MB',
    fileType: 'PDF',
    uploadDate: 'Session Pre-load',
    pageCount: 68,
    chunksCount: 2,
    isSelected: true,
    isUserUploaded: false,
    status: 'indexed',
    colorTheme: 'from-emerald-600 to-teal-700',
    chunks: [
      {
        id: 'chk-photo-1',
        docId: 'doc-bio-301',
        docName: 'Ecology_Photosynthesis_Carbon_Sinks_2026.pdf',
        subject: 'Biology & Ecology',
        pageNumber: 'Page 34',
        sectionTitle: 'Carbon Fixation & RuBisCO in the Calvin Cycle',
        text: 'Photosynthesis captures solar photons to convert atmospheric CO2 and water into high-energy organic carbohydrates: 6CO2 + 6H2O + light -> C6H12O6 + 6O2. During the light-independent Calvin cycle in the chloroplast stroma, RuBisCO catalyzes carbon fixation into 3-phosphoglycerate (3-PGA). The resulting glucose is polymerized into cellulose and lignin, sequestering carbon in woody tree trunks, branches, roots, and mycorrhizal soil sinks for hundreds of years.',
        keywords: ['photosynthesis', 'carbon', 'fixation', 'calvin cycle', 'rubisco', 'chloroplast', 'stroma', 'cellulose', 'lignin', 'sink', 'forest']
      },
      {
        id: 'chk-rhizo-2',
        docId: 'doc-bio-301',
        docName: 'Ecology_Photosynthesis_Carbon_Sinks_2026.pdf',
        subject: 'Biology & Ecology',
        pageNumber: 'Page 45',
        sectionTitle: 'Mycorrhizal Soil Networks & Humus Stability',
        text: 'Mycorrhizal fungi symbiotic networks transfer plant root photosynthates deeper into soil horizons, binding carbon with minerals to form stable humic compounds that resist microbial decomposition.',
        keywords: ['mycorrhizal', 'fungi', 'soil', 'humus', 'roots', 'rhizosphere', 'symbiosis']
      }
    ]
  },
  {
    id: 'doc-os-401',
    name: 'Operating_Systems_Concurrency_Deadlocks.pdf',
    subject: 'Operating Systems',
    subjectIcon: '💻',
    fileSize: '4.1 MB',
    fileType: 'PDF',
    uploadDate: 'Session Pre-load',
    pageCount: 52,
    chunksCount: 1,
    isSelected: true,
    isUserUploaded: false,
    status: 'indexed',
    colorTheme: 'from-amber-600 to-orange-700',
    chunks: [
      {
        id: 'chk-os-1',
        docId: 'doc-os-401',
        docName: 'Operating_Systems_Concurrency_Deadlocks.pdf',
        subject: 'Operating Systems',
        pageNumber: 'Page 18',
        sectionTitle: 'Four Necessary Coffman Conditions for Deadlock',
        text: 'A deadlock state occurs if and only if four Coffman conditions hold simultaneously: 1. Mutual Exclusion (non-shareable resources), 2. Hold and Wait (process holding allocated resource requests others), 3. No Preemption (resource cannot be forcibly taken), 4. Circular Wait (a closed chain of processes each waiting for a resource held by the next). Deadlocks can be prevented by breaking any one condition or managed via Dijkstra\'s Banker\'s Algorithm.',
        keywords: ['deadlock', 'coffman', 'mutual exclusion', 'hold and wait', 'preemption', 'circular wait', 'process', 'resource', 'banker']
      }
    ]
  }
];

// Session-scoped in-memory store so uploaded PDFs survive tab switches within the same session
let sessionDocumentsStore: StudyDocument[] | null = null;

export function getSessionDocuments(): StudyDocument[] {
  return sessionDocumentsStore ?? INITIAL_STUDY_DOCUMENTS;
}

export function saveSessionDocuments(docs: StudyDocument[]): void {
  sessionDocumentsStore = docs;
}

// ==========================================
// STRICT RAG RETRIEVAL & VECTOR ENGINE
// ==========================================

const SHORT_TECH_TERMS = new Set([
  'ai', 'ml', 'dl', 'os', 'ip', 'io', 'db', 'ui', 'ux', 'qa', 'ci', 'cd',
  'js', 'ts', 'py', 'go', 'c', 'r', '5g', '4g', 'vr', 'ar', 'qc', 'nn', 'rl'
]);

const STOP_WORDS = new Set([
  'what', 'is', 'the', 'of', 'in', 'and', 'to', 'a', 'an', 'explain', 'give', 'marks',
  'for', 'with', 'on', 'how', 'does', 'do', 'did', 'why', 'can', 'you', 'me', 'tell', 'about',
  'describe', 'define', 'summary', 'summarize', 'please', 'are', 'was', 'were', 'which', 'who',
  'where', 'when', 'from', 'into', 'that', 'this', 'these', 'those', 'their', 'there', 'they',
  'use', 'used', 'using', 'main', 'role', 'work', 'works', 'working', 'type', 'types', 'form',
  'make', 'makes', 'made', 'need', 'needs', 'help', 'helps', 'example', 'examples', 'difference',
  'between', 'advantage', 'advantages', 'disadvantage', 'disadvantages', 'feature', 'features',
  'importance', 'concept', 'definition', 'overview', 'detail', 'details', 'short', 'brief',
  'notes', 'write', 'list', 'name', 'state', 'mention', 'discuss', 'compare', 'contrast',
  'document', 'documents', 'pdf', 'pdfs', 'file', 'files', 'uploaded', 'upload', 'page', 'pages',
  'key', 'points', 'point', 'my', 'our', 'your', 'its', 'have', 'has', 'had', 'be', 'been'
]);

/**
 * Lightweight morphological stemmer so plural/verb forms match cleanly
 */
function stemToken(token: string): string {
  if (token.length <= 3) return token;
  if (token.endsWith('ies') && token.length > 4) return token.slice(0, -3) + 'y';
  if (token.endsWith('ches') || token.endsWith('shes') || token.endsWith('sses') || token.endsWith('xes')) {
    return token.slice(0, -2);
  }
  if (token.endsWith('ing') && token.length > 5) return token.slice(0, -3);
  if (token.endsWith('ed') && token.length > 4) return token.slice(0, -2);
  if (token.endsWith('s') && !token.endsWith('ss') && token.length > 3) return token.slice(0, -1);
  return token;
}

/**
 * Tokenize raw text into whole words (preserving short technical acronyms)
 */
function tokenizeTextWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/[\s-]+/)
    .filter(t => t.length >= 2 || SHORT_TECH_TERMS.has(t));
}

/**
 * Clean and tokenize a user query string into meaningful content tokens
 */
function tokenizeQuery(query: string): string[] {
  const words = tokenizeTextWords(query);
  const filtered = words.filter(t => (t.length > 2 || SHORT_TECH_TERMS.has(t)) && !STOP_WORDS.has(t));
  // Deduplicate while preserving order
  return Array.from(new Set(filtered));
}

/**
 * Detect explicit document-level overview/summary requests (e.g., "summarize this PDF")
 */
function isDocumentOverviewQuery(queryLower: string, contentTokens: string[]): boolean {
  const hasDocIntent =
    /\b(summar(y|ize)|overview|key\s*points?|main\s*ideas?|takeaways?|highlights?|what\s+is\s+(this|the)\s+(pdf|document|file|notes?)\s+about)\b/.test(
      queryLower
    );
  return hasDocIntent && contentTokens.length === 0;
}

interface ScoredChunk {
  chunk: DocumentChunk;
  score: number;
  matchedTokens: string[];
  exactPhraseMatch: boolean;
}

/**
 * Run TF-IDF + whole-word + stem + phrase scoring across a set of chunks
 */
function scoreChunksAgainstQuery(
  chunks: DocumentChunk[],
  queryTokens: string[],
  fullQueryLower: string
): ScoredChunk[] {
  if (chunks.length === 0 || queryTokens.length === 0) return [];

  // Precompute stemmed tokens & word sets for every chunk
  const chunkWordData = chunks.map(chunk => {
    const bodyWords = tokenizeTextWords(chunk.text);
    const titleWords = tokenizeTextWords(chunk.sectionTitle);
    const keywordWords = chunk.keywords.flatMap(k => tokenizeTextWords(k));

    const bodyFreq = new Map<string, number>();
    const bodyStems = new Set<string>();
    for (const w of bodyWords) {
      bodyFreq.set(w, (bodyFreq.get(w) || 0) + 1);
      bodyStems.add(stemToken(w));
    }

    const titleSet = new Set(titleWords);
    const titleStems = new Set(titleWords.map(stemToken));
    const keywordSet = new Set(keywordWords);
    const keywordStems = new Set(keywordWords.map(stemToken));

    return {
      chunk,
      bodyFreq,
      bodyStems,
      titleSet,
      titleStems,
      keywordSet,
      keywordStems
    };
  });

  // Compute IDF across chunks so specific query terms outweigh generic words
  const totalChunks = chunks.length;
  const idfByToken = new Map<string, number>();
  for (const token of queryTokens) {
    const stemmed = stemToken(token);
    let docFreq = 0;
    for (const data of chunkWordData) {
      if (
        data.bodyFreq.has(token) ||
        data.bodyStems.has(stemmed) ||
        data.titleSet.has(token) ||
        data.titleStems.has(stemmed)
      ) {
        docFreq++;
      }
    }
    const idf = Math.log((totalChunks + 1) / (docFreq + 0.5)) + 1;
    idfByToken.set(token, Math.max(1.0, Math.min(3.5, idf)));
  }

  // Extract contiguous phrase from query tokens (when >= 2 tokens)
  const cleanPhrase = queryTokens.join(' ');
  const rawNormalizedQuery = tokenizeTextWords(fullQueryLower)
    .filter(w => !['what', 'is', 'are', 'the', 'a', 'an', 'explain', 'define', 'describe'].includes(w))
    .join(' ');

  return chunkWordData
    .map(data => {
      let score = 0;
      const matchedTokens: string[] = [];
      const chunkTextNormalized = tokenizeTextWords(data.chunk.text).join(' ');
      const titleNormalized = tokenizeTextWords(data.chunk.sectionTitle).join(' ');

      // 1. Exact phrase matching bonus
      let exactPhraseMatch = false;
      if (
        (cleanPhrase.length > 4 &&
          (chunkTextNormalized.includes(cleanPhrase) || titleNormalized.includes(cleanPhrase))) ||
        (rawNormalizedQuery.length > 5 &&
          (chunkTextNormalized.includes(rawNormalizedQuery) || titleNormalized.includes(rawNormalizedQuery)))
      ) {
        score += 14;
        exactPhraseMatch = true;
      }

      // 2. Whole-word & stemmed token scoring weighted by IDF
      for (const token of queryTokens) {
        const stemmed = stemToken(token);
        const idf = idfByToken.get(token) || 1.0;
        let tokenMatched = false;

        // Title match
        if (data.titleSet.has(token) || data.titleStems.has(stemmed)) {
          score += 5 * idf;
          tokenMatched = true;
        }

        // Indexed keyword match
        if (data.keywordSet.has(token) || data.keywordStems.has(stemmed)) {
          score += 3 * idf;
          tokenMatched = true;
        }

        // Body exact word match
        const exactCount = data.bodyFreq.get(token) || 0;
        if (exactCount > 0) {
          score += Math.min(8, exactCount * 2.5) * idf;
          tokenMatched = true;
        } else if (data.bodyStems.has(stemmed)) {
          // Morphological/stem match
          score += 2.2 * idf;
          tokenMatched = true;
        }

        if (tokenMatched) {
          matchedTokens.push(token);
        }
      }

      // 3. Query coverage ratio bonus
      const coverage = queryTokens.length > 0 ? matchedTokens.length / queryTokens.length : 0;
      score += coverage * 7;

      // Penalize multi-token queries that only match 1 generic token when >= 3 content tokens were asked
      if (queryTokens.length >= 3 && matchedTokens.length === 1 && !exactPhraseMatch) {
        const singleTokenIdf = idfByToken.get(matchedTokens[0]) || 1;
        if (singleTokenIdf < 1.35) {
          score *= 0.45;
        }
      }

      return {
        chunk: data.chunk,
        score,
        matchedTokens,
        exactPhraseMatch
      };
    })
    .sort((a, b) => b.score - a.score);
}

/**
 * Strict RAG Search Function
 * Rules:
 * 1. Search uploaded PDFs first.
 * 2. Retrieve top matching chunk(s).
 * 3. Generate answer strictly from retrieved chunk.
 * 4. Never answer from general AI knowledge if relevant PDF content exists.
 * 5. If nothing is found, return:
 *    "This topic was not found in your uploaded PDF. Would you like to search trusted online resources?"
 * 6. Search across all uploaded PDFs; if two PDFs contain the answer, show both sources.
 */
export function performLocalRagSearch(
  query: string,
  activeDocs: StudyDocument[],
  answerType: string
): RagQueryResult {
  const queryTrimmed = query.trim();
  const queryLower = queryTrimmed.toLowerCase();
  const queryTokens = tokenizeQuery(queryLower);

  const selectedDocs = activeDocs.filter(d => d.isSelected);
  const uploadedSelectedDocs = selectedDocs.filter(d => d.isUserUploaded);
  const sampleSelectedDocs = selectedDocs.filter(d => !d.isUserUploaded);

  // Rule 4: Search uploaded PDFs first whenever the user has active uploaded documents
  const targetDocs = uploadedSelectedDocs.length > 0 ? uploadedSelectedDocs : sampleSelectedDocs;
  const searchableChunks: DocumentChunk[] = targetDocs.flatMap(doc => doc.chunks || []);

  if (searchableChunks.length === 0) {
    return {
      foundInPdf: false,
      answerText: 'This topic was not found in your uploaded PDF. Would you like to search trusted online resources?',
      sourceDocName: 'No Document Available',
      pageNumber: 'N/A',
      retrievedParagraph: 'Please upload or select a PDF from your Study Library to index and search your course materials.',
      confidenceScore: '0.0% Match',
      carbonSaved: '0.00g CO₂',
      processingRoute: 'Edge Vector Store (Empty)',
      answerDepth: answerType,
      ecoRoute: 'Retrieval',
      xai: {
        questionType: 'General Inquiry',
        answerType,
        processingRoute: 'Local Index (No PDFs Active)',
        learningEfficiency: '0% (No PDF active)',
        reasonInSimpleEnglish: 'No active PDF document is currently selected in your session index.'
      },
      ecoReward: {
        action: 'Retrieved existing content',
        drops: 0,
        badge: '🌱 Library Idle',
        description: 'Upload or select a PDF to start grounded retrieval.'
      },
      learningLevel: 'Efficient Learning',
      sources: [],
      isMultipleSources: false
    };
  }

  // Handle explicit document-overview / summary requests ("Summarize this PDF", "What is this document about?")
  if (isDocumentOverviewQuery(queryLower, queryTokens)) {
    const primaryDoc = targetDocs[0];
    const leadChunk = primaryDoc.chunks[0];
    const secondaryDoc = targetDocs.length > 1 ? targetDocs[1] : null;
    const secondaryChunk = secondaryDoc?.chunks[0] || null;

    const summaryText = generateDocumentOverviewFromChunks(primaryDoc, secondaryDoc);
    const sources: RetrievedSource[] = [
      {
        documentName: primaryDoc.name,
        pageNumber: leadChunk.pageNumber,
        sectionTitle: leadChunk.sectionTitle,
        excerpt: leadChunk.text,
        confidenceScore: '97.5% (Document Overview)',
        matchScore: 20
      }
    ];
    if (secondaryDoc && secondaryChunk) {
      sources.push({
        documentName: secondaryDoc.name,
        pageNumber: secondaryChunk.pageNumber,
        sectionTitle: secondaryChunk.sectionTitle,
        excerpt: secondaryChunk.text,
        confidenceScore: '94.0% (Document Overview)',
        matchScore: 18
      });
    }

    return {
      foundInPdf: true,
      answerText: summaryText,
      sourceDocName: primaryDoc.name,
      pageNumber: leadChunk.pageNumber,
      retrievedParagraph: leadChunk.text,
      confidenceScore: '97.5% (Document Overview)',
      carbonSaved: '0.05g CO₂',
      processingRoute: 'Local Vector Retrieval (100% On-Device)',
      answerDepth: answerType,
      ecoRoute: 'Smart Summary',
      xai: {
        questionType: 'Document Overview & High-Yield Summary',
        answerType: `${answerType} Grounded Summary`,
        processingRoute: 'On-Device Document Index Aggregation',
        learningEfficiency: '97.5% Complete Document Coverage',
        reasonInSimpleEnglish: `EcoRAG summarized the extracted chunks directly from "${primaryDoc.name}" without sending any text to external servers.`
      },
      ecoReward: {
        action: primaryDoc.isUserUploaded ? 'Used uploaded notes' : 'Used summary',
        drops: 3,
        badge: '🍃 Smart Summary',
        description: 'Earned +3 Eco Drops for summarizing your indexed notes locally!'
      },
      learningLevel: 'Efficient Learning',
      sources,
      isMultipleSources: sources.length > 1
    };
  }

  // Score chunks against query tokens
  const scoredChunks = scoreChunksAgainstQuery(searchableChunks, queryTokens, queryLower);
  const topScored = scoredChunks[0];
  const RELEVANCE_THRESHOLD = 4.2;

  // Rule 6: If nothing relevant is found in the uploaded PDF, return exact required message
  if (!topScored || topScored.score < RELEVANCE_THRESHOLD || topScored.matchedTokens.length === 0) {
    return {
      foundInPdf: false,
      answerText: 'This topic was not found in your uploaded PDF. Would you like to search trusted online resources?',
      sourceDocName: 'None (0 Matching Sections)',
      pageNumber: 'N/A',
      retrievedParagraph: 'The queried concepts were not found within any indexed sections of your active PDF document(s).',
      confidenceScore: '0.0% (Topic Not Found in PDF)',
      carbonSaved: '0.01g CO₂',
      processingRoute: 'Local Index Exhaustive Search (0 Matches)',
      answerDepth: answerType,
      ecoRoute: 'Online Research',
      xai: {
        questionType: 'Unmatched / Out-of-Document Query',
        answerType,
        processingRoute: 'Local PDF Search -> Trusted Online Fallback',
        learningEfficiency: '100% Strict Anti-Hallucination Grounding',
        reasonInSimpleEnglish: 'EcoRAG checked every extracted chunk across your active PDFs and refused to invent an answer not supported by your uploaded notes.'
      },
      ecoReward: {
        action: 'Retrieved existing content',
        drops: 1,
        badge: '🛡️ Strict Grounding',
        description: 'EcoRAG verified your PDFs strictly and prevented hallucination!'
      },
      learningLevel: 'Efficient Learning',
      sources: [],
      isMultipleSources: false
    };
  }

  const bestChunk = topScored.chunk;
  const coverageRatio = queryTokens.length > 0 ? topScored.matchedTokens.length / queryTokens.length : 1;
  const rawConfidence = 74 + Math.min(14, topScored.score * 0.55) + coverageRatio * 11;
  const baseConfidence = Math.min(99.5, Math.max(75.0, rawConfidence));
  const confidenceScoreStr = `${baseConfidence.toFixed(1)}% (${baseConfidence >= 88 ? 'High Match' : 'Relevant Match'})`;

  const relevantSources: RetrievedSource[] = [
    {
      documentName: bestChunk.docName,
      pageNumber: bestChunk.pageNumber,
      sectionTitle: bestChunk.sectionTitle,
      excerpt: bestChunk.text,
      confidenceScore: confidenceScoreStr,
      matchScore: topScored.score
    }
  ];

  // Multi-PDF check: if a DIFFERENT active document also contains strong matching content, show both sources
  const secondaryScored = scoredChunks.find(
    s =>
      s.chunk.docId !== bestChunk.docId &&
      s.score >= RELEVANCE_THRESHOLD &&
      s.score >= topScored.score * 0.55 &&
      s.matchedTokens.length > 0
  );

  let isMultipleSources = false;
  if (secondaryScored) {
    isMultipleSources = true;
    const secCov = queryTokens.length > 0 ? secondaryScored.matchedTokens.length / queryTokens.length : 1;
    const secConfidence = Math.min(98.5, Math.max(72.0, 70 + Math.min(14, secondaryScored.score * 0.55) + secCov * 11));
    relevantSources.push({
      documentName: secondaryScored.chunk.docName,
      pageNumber: secondaryScored.chunk.pageNumber,
      sectionTitle: secondaryScored.chunk.sectionTitle,
      excerpt: secondaryScored.chunk.text,
      confidenceScore: `${secConfidence.toFixed(1)}% (Secondary Match)`,
      matchScore: secondaryScored.score
    });
  }

  // Generate answer strictly from the retrieved chunk(s), prioritizing sentences matching the user's query
  const synthesizedAnswer = generateGroundedAnswerFromChunk(
    queryTokens,
    bestChunk,
    secondaryScored ? secondaryScored.chunk : null,
    answerType
  );

  // Eco processing route
  let selectedEcoRoute: ProcessingRouteType = 'Retrieval';
  if (answerType === 'Diagram Only' || queryLower.includes('diagram') || queryLower.includes('flowchart')) {
    selectedEcoRoute = 'Diagram Generator';
  } else if (answerType === 'Summary' || answerType === '1 Mark' || queryLower.includes('summary') || queryLower.includes('brief')) {
    selectedEcoRoute = 'Smart Summary';
  } else {
    selectedEcoRoute = 'Retrieval';
  }

  // Question Type categorization
  let detectedQuestionType = `${bestChunk.subject} Concept Query`;
  if (queryLower.includes('tcp') || queryLower.includes('udp') || queryLower.includes('handshake')) {
    detectedQuestionType = 'Protocol Specification & Transport Layer';
  } else if (queryLower.includes('cnn') || queryLower.includes('convolution') || queryLower.includes('vision')) {
    detectedQuestionType = 'Deep Learning & Computer Vision';
  } else if (queryLower.includes('gradient') || queryLower.includes('descent') || queryLower.includes('optimization')) {
    detectedQuestionType = 'Optimization & Calculus';
  } else if (queryLower.includes('photo') || queryLower.includes('carbon') || queryLower.includes('ecology')) {
    detectedQuestionType = 'Biology & Carbon Sequestration';
  } else if (queryLower.includes('deadlock') || queryLower.includes('coffman') || queryLower.includes('semaphore')) {
    detectedQuestionType = 'Operating Systems & Concurrency';
  }

  let simpleReason = `Retrieved directly from "${bestChunk.docName}" (${bestChunk.pageNumber}) matching [${topScored.matchedTokens.join(', ')}] with 0 cloud emissions.`;
  if (isMultipleSources && secondaryScored) {
    simpleReason = `Verified across 2 documents: "${bestChunk.docName}" (${bestChunk.pageNumber}) and "${secondaryScored.chunk.docName}" (${secondaryScored.chunk.pageNumber}).`;
  }

  let learningLevel: LearningMeterLevel = 'Balanced Learning';
  if (answerType === '1 Mark' || answerType === '2 Marks' || answerType === 'Summary') {
    learningLevel = 'Efficient Learning';
  } else if (answerType === '10 Marks' || answerType === 'Flashcards') {
    learningLevel = 'Deep Learning';
  }

  const usedUploaded = uploadedSelectedDocs.length > 0;

  return {
    foundInPdf: true,
    answerText: synthesizedAnswer,
    sourceDocName: bestChunk.docName,
    pageNumber: bestChunk.pageNumber,
    retrievedParagraph: bestChunk.text,
    confidenceScore: confidenceScoreStr,
    carbonSaved: '0.05g CO₂',
    processingRoute: 'Local Vector Retrieval (100% On-Device)',
    answerDepth: answerType,
    ecoRoute: selectedEcoRoute,
    xai: {
      questionType: detectedQuestionType,
      answerType: `${answerType} Grounded Response`,
      processingRoute: usedUploaded
        ? 'Uploaded PDF Chunk Index (Zero Cloud Watts)'
        : 'Local Indexed Chunk Vector Match (Zero Cloud Watts)',
      learningEfficiency: `${baseConfidence.toFixed(1)}% Chunk Grounding`,
      reasonInSimpleEnglish: simpleReason
    },
    ecoReward: {
      action: usedUploaded ? 'Used uploaded notes' : 'Retrieved existing content',
      drops: isMultipleSources ? 4 : 2,
      badge: isMultipleSources
        ? '📚 Multi-PDF Retrieval'
        : usedUploaded
        ? '📄 Uploaded Notes Grounded'
        : '⚡ Local PDF Retrieval',
      description: isMultipleSources
        ? 'Earned +4 Eco Drops for cross-referencing multiple uploaded PDFs!'
        : usedUploaded
        ? 'Earned +2 Eco Drops for studying directly from your uploaded PDF!'
        : 'Earned +2 Eco Drops for retrieving grounded textbook content locally!'
    },
    learningLevel,
    sources: relevantSources,
    isMultipleSources
  };
}

/**
 * Split a chunk into clean sentences/lines and rank them against the user's query tokens
 */
function rankSentencesByQuery(text: string, queryTokens: string[]): { bestSentences: string[]; allSentences: string[] } {
  const rawParts = text
    .split(/(?<=[.?!])\s+|\n+/)
    .map(s => s.trim())
    .filter(s => s.length > 4);

  if (rawParts.length === 0) {
    return { bestSentences: [text], allSentences: [text] };
  }

  const queryStems = queryTokens.map(stemToken);

  const scored = rawParts.map((sentence, index) => {
    const words = tokenizeTextWords(sentence);
    const wordSet = new Set(words);
    const stemSet = new Set(words.map(stemToken));

    let matchCount = 0;
    for (let i = 0; i < queryTokens.length; i++) {
      if (wordSet.has(queryTokens[i]) || stemSet.has(queryStems[i])) {
        matchCount++;
      }
    }

    // Slight preference for informative sentences over bare 2-word headings
    const lengthBonus = words.length >= 6 ? 0.5 : 0;
    return {
      sentence,
      index,
      score: matchCount * 2 + lengthBonus
    };
  });

  const sortedByScore = [...scored].sort((a, b) => b.score - a.score || a.index - b.index);
  return {
    bestSentences: sortedByScore.map(s => s.sentence),
    allSentences: rawParts
  };
}

/**
 * Generate a grounded document overview when the user asks to summarize their uploaded PDF
 */
function generateDocumentOverviewFromChunks(primaryDoc: StudyDocument, secondaryDoc: StudyDocument | null): string {
  const sampleChunks = primaryDoc.chunks.slice(0, 3);
  const keyLines = sampleChunks.map((chunk, idx) => {
    const firstSentence = chunk.text.split(/(?<=[.?!])\s+|\n+/)[0]?.trim() || chunk.text.slice(0, 180);
    return `* **${chunk.pageNumber} (${chunk.sectionTitle}):** ${firstSentence}`;
  });

  return `### 🍃 Grounded Document Overview: ${primaryDoc.name}

**Extracted Key Sections (${primaryDoc.pageCount} pages, ${primaryDoc.chunks.length} chunks):**
${keyLines.join('\n')}
${secondaryDoc ? `\n**Also Indexed (${secondaryDoc.name}):** ${secondaryDoc.chunks[0]?.text.split(/(?<=[.?!])\s+/)[0] || ''}` : ''}`;
}

/**
 * Synthesizes grounded answer ONLY from retrieved chunk text, centered on the user's query
 */
function generateGroundedAnswerFromChunk(
  queryTokens: string[],
  primaryChunk: DocumentChunk,
  secondaryChunk: DocumentChunk | null,
  depth: string
): string {
  const { bestSentences, allSentences } = rankSentencesByQuery(primaryChunk.text, queryTokens);

  const leadAnswer = bestSentences[0] || allSentences[0] || primaryChunk.text;
  const remainingDetails = allSentences.filter(s => s !== leadAnswer);

  // 1. 1 MARK FORMAT
  if (depth === '1 Mark') {
    return `**1 Mark Fact (${primaryChunk.pageNumber}):** ${leadAnswer}`;
  }

  // 2. 2 MARKS FORMAT
  if (depth === '2 Marks') {
    const secondPoint = (bestSentences[1] && bestSentences[1] !== leadAnswer)
      ? bestSentences[1]
      : remainingDetails[0];
    return `### 📌 2 Marks Key Points (${primaryChunk.pageNumber})

1. **Direct Answer:** ${leadAnswer}${secondPoint ? `\n2. **Supporting Detail:** ${secondPoint}` : `\n2. **Source Reference:** Extracted from **${primaryChunk.docName}** (${primaryChunk.pageNumber}).`}`;
  }

  // 3. SUMMARY FORMAT
  if (depth === 'Summary') {
    const supporting = (bestSentences.length > 1 ? bestSentences.slice(1, 3) : remainingDetails.slice(0, 2)).join(' ');
    return `### 🍃 Grounded Summary (${primaryChunk.docName} • ${primaryChunk.pageNumber})

* **Core Point:** ${leadAnswer}
${supporting ? `* **Key Details:** ${supporting}` : ''}
${secondaryChunk ? `* **Cross-Document Note (${secondaryChunk.docName}, ${secondaryChunk.pageNumber}):** ${secondaryChunk.text.split(/(?<=[.?!])\s+/)[0]}.` : ''}`;
  }

  // 4. DIAGRAM ONLY
  if (depth === 'Diagram Only') {
    const step1 = (leadAnswer.length > 54 ? leadAnswer.slice(0, 51) + '...' : leadAnswer).padEnd(54, ' ');
    const detail2 = (bestSentences[1] && bestSentences[1] !== leadAnswer) ? bestSentences[1] : (remainingDetails[0] || `Source: ${primaryChunk.pageNumber}`);
    const step2 = (detail2.length > 54 ? detail2.slice(0, 51) + '...' : detail2).padEnd(54, ' ');

    return `### 📊 Grounded Schematic: ${primaryChunk.sectionTitle}

\`\`\`
   ┌──────────────────────────────────────────────────────────┐
   │ Source: ${primaryChunk.docName.slice(0, 34).padEnd(34, ' ')} (${primaryChunk.pageNumber.padEnd(8, ' ')}) │
   └──────────────────────────────────────────────────────────┘
                                │
                                ▼
   ┌──────────────────────────────────────────────────────────┐
   │ ${step1} │
   └──────────────────────────────────────────────────────────┘
                                │
                                ▼
   ┌──────────────────────────────────────────────────────────┐
   │ ${step2} │
   └──────────────────────────────────────────────────────────┘
                                │
                                ▼
         [ Verified Strictly from ${primaryChunk.pageNumber} Excerpt ]
\`\`\``;
  }

  // 5. MCQS FORMAT
  if (depth === 'MCQs') {
    return `### 🎯 Grounded Practice Question (${primaryChunk.sectionTitle})

**Q1. Based on ${primaryChunk.docName} (${primaryChunk.pageNumber}), which statement is accurate?**
* [A] **${leadAnswer}** *(Correct)*
* [B] This concept operates independently of the rules described in ${primaryChunk.pageNumber}
* [C] None of the extracted document specifications apply
* [D] All parameters are ignored during execution

*Explanation: Verified directly from ${primaryChunk.pageNumber}: "${leadAnswer}"*`;
  }

  // 6. FLASHCARDS FORMAT
  if (depth === 'Flashcards') {
    const card2Answer = remainingDetails.slice(0, 3).join(' ');
    return `### 🗂️ Grounded Flashcards (${primaryChunk.pageNumber})

**Card 1 — Prompt:** *What does ${primaryChunk.docName} state about ${primaryChunk.sectionTitle}?*
**Card 1 — Answer:** ${leadAnswer}${card2Answer ? `\n\n---\n\n**Card 2 — Context:** *What additional details are covered on ${primaryChunk.pageNumber}?*\n**Card 2 — Answer:** ${card2Answer}` : ''}`;
  }

  // 7. 10 MARKS FORMAT
  if (depth === '10 Marks') {
    const detailPoints = remainingDetails.length > 0 ? remainingDetails : allSentences;
    return `### 📚 Comprehensive 10 Marks Breakdown: ${primaryChunk.sectionTitle}

#### 1. Direct Concept Answer (${primaryChunk.pageNumber})
${leadAnswer}

#### 2. Detailed Document Breakdown
${detailPoints.map((s, idx) => `* **Point ${idx + 1}:** ${s}`).join('\n')}

${secondaryChunk ? `#### 3. Corroborating Source (${secondaryChunk.docName}, ${secondaryChunk.pageNumber})\n${secondaryChunk.text}\n` : ''}
#### 4. Grounded Citation Summary
All points above are derived strictly from **${primaryChunk.docName}** (${primaryChunk.pageNumber}).`;
  }

  // DEFAULT / 5 MARKS FORMAT
  const keyBullets = remainingDetails.slice(0, 4);
  return `### 🌿 Grounded Answer: ${primaryChunk.sectionTitle}

**Direct Answer (${primaryChunk.pageNumber}):**
${leadAnswer}

${keyBullets.length > 0 ? `**Supporting Details from Excerpt:**\n${keyBullets.map((s, i) => `* **Point ${i + 1}:** ${s}`).join('\n')}` : ''}

${secondaryChunk ? `\n**Additional Context from ${secondaryChunk.docName} (${secondaryChunk.pageNumber}):**\n${secondaryChunk.text}` : ''}`;
}
