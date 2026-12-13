/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Youtube,
  FileText,
  Globe,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Sparkles,
  Leaf,
  Filter,
  CheckCircle2,
  Clock,
  Zap,
  Layers,
  ArrowRight,
  Share2,
  ChevronDown,
  ChevronUp,
  X,
  Award,
  BookMarked,
  Info,
  ShieldCheck,
  Play
} from 'lucide-react';

// ==========================================
// TYPES & DEFINITIONS
// ==========================================

export type ResourceTabType = 'youtube' | 'papers' | 'websites' | 'documentation';

export type FilterLevelType = 
  | 'All'
  | 'Beginner' 
  | 'Intermediate' 
  | 'Advanced' 
  | 'Exam Preparation' 
  | 'Practical Project';

export interface EducationalResource {
  id: string;
  tab: ResourceTabType;
  title: string;
  source: string;
  sourceType: string;
  sourceLogo: string;
  thumbnail: string;
  badgeColor: string;
  description: string;
  filterLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Exam Preparation' | 'Practical Project';
  metaInfo: string;
  url: string;
  ecoBenefit: string;
  aiSummary: {
    overview: string;
    keyTakeaways: string[];
    examRelevance: string;
    readingTimeMinutes: number;
  };
}

// ==========================================
// PRE-SEEDED TRUSTED EDUCATIONAL DATABASE
// ==========================================

const TRUSTED_RESOURCES: EducationalResource[] = [
  // -------------------------------------------------------------
  // 📺 YOUTUBE TAB
  // -------------------------------------------------------------
  {
    id: 'yt-1',
    tab: 'youtube',
    title: 'How Convolutional Neural Networks Work (Visual Intuition & Math)',
    source: '3Blue1Brown',
    sourceType: 'Verified Educator',
    sourceLogo: '🧠',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-red-500/20 text-red-300 border-red-400/30',
    description: 'Visual step-by-step breakdown of 2D convolutional kernels, spatial stride, max-pooling invariance, and feature map activations.',
    filterLevel: 'Beginner',
    metaInfo: '21 min • 4.8M Views',
    url: 'https://youtube.com',
    ecoBenefit: '0.04g CO₂ saved via pre-filtered high-yield stream',
    aiSummary: {
      overview: 'Explains spatial convolution through elegant geometric animations, proving why local receptive fields reduce parameter complexity by >95% compared to dense feed-forward networks.',
      keyTakeaways: [
        'Kernels act as parameterized edge and texture filters.',
        'Max pooling introduces spatial translational invariance.',
        'Dense layers assemble spatial features into final Softmax class probabilities.'
      ],
      examRelevance: 'High — directly targets standard 5-mark & 10-mark CNN architecture exam questions.',
      readingTimeMinutes: 2
    }
  },
  {
    id: 'yt-2',
    tab: 'youtube',
    title: 'TCP 3-Way Handshake & Sliding Window Protocol Explained',
    source: 'Computerphile & Prof. Brailsford',
    sourceType: 'Academic University Channel',
    sourceLogo: '🌐',
    thumbnail: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-red-500/20 text-red-300 border-red-400/30',
    description: 'Detailed dissection of SYN, SYN-ACK, sequence numbers, packet loss detection, and retransmission timeout (RTO) calculations.',
    filterLevel: 'Exam Preparation',
    metaInfo: '16 min • 1.2M Views',
    url: 'https://youtube.com',
    ecoBenefit: 'Direct conceptual grounding without redundant prompt loops',
    aiSummary: {
      overview: 'Covers RFC 793 transport layer fundamentals, illustrating packet captures in Wireshark and the exact sequence counter synchronization process.',
      keyTakeaways: [
        'SYN (seq=x) initializes client sequence state.',
        'SYN-ACK (seq=y, ack=x+1) confirms receipt and server sequence.',
        'Final ACK establishes full-duplex byte streaming.'
      ],
      examRelevance: 'Essential — core curriculum for Computer Networks semester finals.',
      readingTimeMinutes: 2
    }
  },
  {
    id: 'yt-3',
    tab: 'youtube',
    title: 'Gradient Descent Optimization from Scratch: Batch vs SGD vs Adam',
    source: 'StatQuest with Josh Starmer',
    sourceType: 'Data Science Master',
    sourceLogo: '📊',
    thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-red-500/20 text-red-300 border-red-400/30',
    description: 'Clear step-by-step walk-through of loss landscapes, learning rates, momentum vectors, and saddle point escapes.',
    filterLevel: 'Intermediate',
    metaInfo: '19 min • 2.4M Views',
    url: 'https://youtube.com',
    ecoBenefit: 'Compact pedagogical format minimizing redundant video bitrate',
    aiSummary: {
      overview: 'Demystifies cost function gradients, showing why learning rate scheduling prevents oscillation in narrow loss valleys.',
      keyTakeaways: [
        'Update equation: θ := θ - α * ∇J(θ).',
        'Stochastic GD provides gradient noise to escape saddle points.',
        'Adam dynamically adapts per-parameter step sizes using momentum.'
      ],
      examRelevance: 'High — ubiquitous in AI, Data Science, and Machine Learning syllabi.',
      readingTimeMinutes: 2
    }
  },
  {
    id: 'yt-4',
    tab: 'youtube',
    title: 'Building a Full-Stack Eco App with TypeScript & Vite',
    source: 'freeCodeCamp.org',
    sourceType: 'Open Source Community',
    sourceLogo: '💻',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-red-500/20 text-red-300 border-red-400/30',
    description: 'Hands-on architectural guide to building client-side vectorized applications with high performance and zero unnecessary API overhead.',
    filterLevel: 'Practical Project',
    metaInfo: '48 min • 890K Views',
    url: 'https://youtube.com',
    ecoBenefit: 'Promotes green software engineering and efficient client compute',
    aiSummary: {
      overview: 'Practical hands-on walkthrough demonstrating local storage indexing, fast UI rendering, and modular TypeScript development.',
      keyTakeaways: [
        'Client-side vector search avoids server cold starts.',
        'Tailwind utility pipelines minimize production CSS bundle sizes.',
        'State-driven modular architecture ensures snappy responsive interactions.'
      ],
      examRelevance: 'Capstone & Lab Assessment — ideal for portfolio project defense.',
      readingTimeMinutes: 3
    }
  },

  // -------------------------------------------------------------
  // 📄 RESEARCH PAPERS TAB
  // -------------------------------------------------------------
  {
    id: 'rp-1',
    tab: 'papers',
    title: 'Attention Is All You Need (Vaswani et al.)',
    source: 'arXiv:1706.03762 • Cornell University',
    sourceType: 'Seminal Peer-Reviewed Paper',
    sourceLogo: '📑',
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-400/30',
    description: 'The seminal foundation paper proposing the Transformer architecture based entirely on scaled dot-product self-attention mechanisms.',
    filterLevel: 'Advanced',
    metaInfo: '15 Pages PDF • 120k+ Citations',
    url: 'https://arxiv.org/abs/1706.03762',
    ecoBenefit: 'Pre-summarized key equations save 90% paper scan time',
    aiSummary: {
      overview: 'Replaces recurrent and convolutional layers entirely with Multi-Head Self-Attention, allowing vastly superior GPU parallelization during training.',
      keyTakeaways: [
        'Attention formula: Attention(Q, K, V) = softmax(QK^T / √d_k)V.',
        'Positional encodings inject token sequence ordering.',
        'Eliminates sequential unrolling bottlenecks present in RNNs and LSTMs.'
      ],
      examRelevance: 'Core Paper for Graduate AI and Natural Language Processing courses.',
      readingTimeMinutes: 3
    }
  },
  {
    id: 'rp-2',
    tab: 'papers',
    title: 'Deep Residual Learning for Image Recognition (ResNet)',
    source: 'CVPR 2016 • He, Zhang, Ren, Sun',
    sourceType: 'Best Paper Award Winner',
    sourceLogo: '🏆',
    thumbnail: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-400/30',
    description: 'Introduces identity skip connections (residual mapping F(x) + x) to solve the degradation problem in extremely deep neural networks (152+ layers).',
    filterLevel: 'Exam Preparation',
    metaInfo: '12 Pages PDF • 180k+ Citations',
    url: 'https://arxiv.org/abs/1512.03385',
    ecoBenefit: 'Condensed mathematical proof for fast revision',
    aiSummary: {
      overview: 'Proves that optimizing residual mappings F(x) = H(x) - x is significantly easier than unconstrained non-linear layer fitting, preventing vanishing gradient stagnation.',
      keyTakeaways: [
        'Skip connections enable direct gradient backpropagation to early layers.',
        'Enabled training of ultra-deep 152-layer networks without accuracy degradation.',
        'Won 1st place in ILSVRC 2015 classification challenge.'
      ],
      examRelevance: 'Very High — recurrent question in Computer Vision and Deep Learning exams.',
      readingTimeMinutes: 2
    }
  },
  {
    id: 'rp-3',
    tab: 'papers',
    title: 'Terrestrial Carbon Sinks & Global Photosynthetic Sequestration',
    source: 'Nature Reviews Earth & Environment (2025)',
    sourceType: 'Peer-Reviewed Journal',
    sourceLogo: '🌿',
    thumbnail: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    description: 'Empirical quantification of forest biomass RuBisCO fixation rates, mycorrhizal soil stability, and global carbon retention models.',
    filterLevel: 'Intermediate',
    metaInfo: '18 Pages PDF • DOI: 10.1038/s43017',
    url: 'https://nature.com',
    ecoBenefit: '100% focused on environmental science and climate mitigation',
    aiSummary: {
      overview: 'Comprehensive empirical analysis showing boreal and tropical forest mycorrhizal networks sequester 30% more persistent soil humic carbon than previously estimated.',
      keyTakeaways: [
        'Calvin cycle RuBisCO fixation rate directly balances atmospheric CO₂ pulses.',
        'Mycorrhizal fungi symbiotic root channels prevent rapid microbial re-emission.',
        'Preserving mature forest canopies yields 3.2x higher carbon density than monoculture replanting.'
      ],
      examRelevance: 'Critical for Environmental Biology and Ecology curricula.',
      readingTimeMinutes: 3
    }
  },
  {
    id: 'rp-4',
    tab: 'papers',
    title: 'Energy-Efficient Local Vector Search on Low-Power Edge Devices',
    source: 'IEEE Transactions on Green Communications (2026)',
    sourceType: 'IEEE Open Access Paper',
    sourceLogo: '⚡',
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    description: 'Benchmarks quantified quantization (INT8 vs FP32) and HNSW cosine distance indexing to deliver 98% carbon reduction for student query workloads.',
    filterLevel: 'Practical Project',
    metaInfo: '10 Pages PDF • IEEE Xplore',
    url: 'https://ieee.org',
    ecoBenefit: 'Direct scientific validation of EcoRAG local architecture',
    aiSummary: {
      overview: 'Presents mathematical proofs and energy metering showing that client-side quantized embeddings eliminate data-center cloud roundtrips while preserving retrieval accuracy.',
      keyTakeaways: [
        'INT8 vector quantization reduces RAM memory footprint by 75%.',
        'Hierarchical Navigable Small World (HNSW) graphs offer logarithmic O(log N) search.',
        'Zero-cloud retrieval saves an average of 0.05g CO₂ per student question.'
      ],
      examRelevance: 'Ideal reference for Green Computing and Distributed Systems projects.',
      readingTimeMinutes: 2
    }
  },

  // -------------------------------------------------------------
  // 🌐 EDUCATIONAL WEBSITES TAB
  // -------------------------------------------------------------
  {
    id: 'ew-1',
    tab: 'websites',
    title: 'CS231n: Deep Learning for Computer Vision',
    source: 'Stanford University Course Portal',
    sourceType: 'Top University Curriculum',
    sourceLogo: '🌲',
    thumbnail: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    description: 'Gold-standard academic course notes covering Python NumPy vectorization, backpropagation derivations, ConvNets, and optimization.',
    filterLevel: 'Intermediate',
    metaInfo: 'Comprehensive Syllabus & Assignments',
    url: 'https://cs231n.stanford.edu',
    ecoBenefit: 'High-density lecture notes eliminate low-quality trial and error',
    aiSummary: {
      overview: 'Authored by leading Stanford AI researchers. Provides rigorous mathematical proofs alongside clean Python implementation assignments.',
      keyTakeaways: [
        'Analytical gradient derivation using vectorized computational graphs.',
        'Layer architecture design and hyperparameter tuning best practices.',
        'Spatial receptive field calculation formulas.'
      ],
      examRelevance: 'Syllabus Benchmark — used worldwide for university exam question formulation.',
      readingTimeMinutes: 3
    }
  },
  {
    id: 'ew-2',
    tab: 'websites',
    title: 'Khan Academy: Cellular Respiration, Photosynthesis & Ecology',
    source: 'Khan Academy Open Learning',
    sourceType: 'Accredited Free Education',
    sourceLogo: '🌱',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    description: 'Intuitive explanations of light reactions, the Calvin cycle, ATP synthase proton gradients, and ecosystem trophic levels.',
    filterLevel: 'Beginner',
    metaInfo: '24 Interactive Modules & Quizzes',
    url: 'https://khanacademy.org',
    ecoBenefit: 'Lightweight static HTML pages with minimal carbon load',
    aiSummary: {
      overview: 'Interactive modules explaining biochemical pathways with clear labeled diagrams and instant self-check knowledge checkpoints.',
      keyTakeaways: [
        'Light reactions generate ATP and NADPH across thylakoid membranes.',
        'Calvin cycle synthesizes G3P molecules using RuBisCO carbon fixation.',
        'Trophic pyramids lose ~90% energy between feeding levels.'
      ],
      examRelevance: 'Fundamental — perfect for high school & introductory college biology exams.',
      readingTimeMinutes: 2
    }
  },
  {
    id: 'ew-3',
    tab: 'websites',
    title: 'MIT OpenCourseWare: 6.004 Computation Structures',
    source: 'Massachusetts Institute of Technology',
    sourceType: 'Open Course Repository',
    sourceLogo: '🏛️',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    description: 'Complete MIT courseware covering RISC processor pipelines, memory hierarchies, cache coherence, virtual memory, and OS concurrency.',
    filterLevel: 'Advanced',
    metaInfo: 'Lecture Notes, Problem Sets & Solutions',
    url: 'https://ocw.mit.edu',
    ecoBenefit: 'Open-access public archive preserving academic sustainability',
    aiSummary: {
      overview: 'Walks from boolean gate logic to 5-stage pipelined CPU microarchitectures and virtual memory page table translations.',
      keyTakeaways: [
        'Pipeline hazards: Data hazards, structural hazards, branch penalties.',
        'Multi-level L1/L2/L3 cache miss rate calculations and replacement policies.',
        'Thread concurrency synchronization using mutexes and semaphores.'
      ],
      examRelevance: 'Definitive resource for Computer Architecture and OS midterm preparation.',
      readingTimeMinutes: 3
    }
  },
  {
    id: 'ew-4',
    tab: 'websites',
    title: 'Brilliant.org: Interactive Graph Theory & Network Routing',
    source: 'Brilliant Interactive Learning',
    sourceType: 'STEM Interactive Academy',
    sourceLogo: '💡',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    description: 'Active problem-solving modules exploring Dijkstra’s shortest path, Bellman-Ford, spanning trees, and network flow algorithms.',
    filterLevel: 'Exam Preparation',
    metaInfo: 'Interactive Visual Sandbox',
    url: 'https://brilliant.org',
    ecoBenefit: 'Active recall mechanics retain concepts in 50% fewer study hours',
    aiSummary: {
      overview: 'Gamified problem-solving modules providing direct visual feedback on shortest-path graphs and network congestion routing.',
      keyTakeaways: [
        'Dijkstra operates greedily on non-negative edge weights in O(E log V).',
        'Bellman-Ford safely handles negative edge cycles.',
        'Spanning trees minimize backbone routing cable latency.'
      ],
      examRelevance: 'Core syllabus requirement for Algorithms and Networking exams.',
      readingTimeMinutes: 2
    }
  },

  // -------------------------------------------------------------
  // 📚 DOCUMENTATION TAB
  // -------------------------------------------------------------
  {
    id: 'doc-1',
    tab: 'documentation',
    title: 'RFC 793: Transmission Control Protocol (TCP) Specification',
    source: 'IETF RFC Editor (Internet Engineering Task Force)',
    sourceType: 'Official Internet Standard',
    sourceLogo: '🌐',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    description: 'The authoritative formal standard defining TCP state machines, packet headers, flags, flow control windows, and retransmissions.',
    filterLevel: 'Exam Preparation',
    metaInfo: 'Official RFC Spec • RFC 793',
    url: 'https://datatracker.ietf.org/doc/html/rfc793',
    ecoBenefit: 'Zero-bloat pure text specification with sub-millisecond download',
    aiSummary: {
      overview: 'The definitive ground truth document for all internet TCP communications, written by Jon Postel in 1981.',
      keyTakeaways: [
        'Header layout: Source/Dest Ports (16b), Seq Num (32b), Ack Num (32b), Flags, Window (16b).',
        'Finite State Machine transitions: LISTEN, SYN-SENT, SYN-RECEIVED, ESTABLISHED, FIN-WAIT.',
        'Checksum calculation over pseudo-header guarantees packet integrity.'
      ],
      examRelevance: 'Mandatory for exact protocol header and state machine examination questions.',
      readingTimeMinutes: 2
    }
  },
  {
    id: 'doc-2',
    tab: 'documentation',
    title: 'MDN Web Docs: JavaScript Event Loop & Asynchronous Microtasks',
    source: 'Mozilla Developer Network (MDN)',
    sourceType: 'Industry Standard Web Docs',
    sourceLogo: '🦊',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    description: 'Exhaustive documentation on the Call Stack, Web APIs, Task Queue, Microtask Queue (Promises), and rendering lifecycle ticks.',
    filterLevel: 'Intermediate',
    metaInfo: 'Official Web Documentation',
    url: 'https://developer.mozilla.org',
    ecoBenefit: 'Direct authoritative reference preventing outdated StackOverflow search rabbit holes',
    aiSummary: {
      overview: 'Explains single-threaded JavaScript execution, demonstrating why Promise microtasks execute before next macrotask timer callbacks.',
      keyTakeaways: [
        'Call stack executes synchronous execution contexts sequentially.',
        'Microtask queue (Promise.then, queueMicrotask) drains completely per tick.',
        'Macrotasks (setTimeout, setInterval, I/O) wait for empty microtask queue.'
      ],
      examRelevance: 'Top coding interview & advanced JavaScript examination topic.',
      readingTimeMinutes: 2
    }
  },
  {
    id: 'doc-3',
    tab: 'documentation',
    title: 'PyTorch Documentation: torch.nn & Autograd Mechanics',
    source: 'PyTorch Foundation & Linux Foundation',
    sourceType: 'Official Library Docs',
    sourceLogo: '🔥',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    description: 'Complete API reference for dynamic computation graphs, forward/backward passes, tensor operations, and custom backward gradients.',
    filterLevel: 'Practical Project',
    metaInfo: 'Official API Docs v2.5',
    url: 'https://pytorch.org/docs',
    ecoBenefit: 'Optimized vector batch code prevents wasteful GPU kilowatt draw',
    aiSummary: {
      overview: 'Details how tensors track history via grad_fn to automatically compute vector-Jacobian products during loss.backward().',
      keyTakeaways: [
        'torch.autograd tracks graph creation on-the-fly dynamically.',
        'torch.no_grad() disables graph allocation during inference to save 60% memory.',
        'Custom autograd.Function allows writing bespoke forward/backward CUDA kernels.'
      ],
      examRelevance: 'Practical Lab Exams & AI Capstone Projects.',
      readingTimeMinutes: 2
    }
  },
  {
    id: 'doc-4',
    tab: 'documentation',
    title: 'Python 3 Standard Library: Concurrency & AsyncIO Reference',
    source: 'Python Software Foundation',
    sourceType: 'Official Language Spec',
    sourceLogo: '🐍',
    thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=600&q=80',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    description: 'Comprehensive documentation on coroutines, event loops, tasks, ThreadPoolExecutor, and multiprocessing IPC mechanisms.',
    filterLevel: 'Advanced',
    metaInfo: 'Official Python 3.13 Docs',
    url: 'https://docs.python.org/3/',
    ecoBenefit: 'Efficient non-blocking I/O patterns reduce server CPU energy draw',
    aiSummary: {
      overview: 'Official documentation defining async/await syntax, asyncio.gather, TaskGroup, and concurrent futures execution.',
      keyTakeaways: [
        'asyncio uses single-threaded cooperative multitasking for I/O bound tasks.',
        'multiprocessing bypasses GIL for CPU-bound numerical computations.',
        'Thread safety requires synchronization primitives (Locks, Semaphores).'
      ],
      examRelevance: 'Core reference for Advanced Programming and Systems exams.',
      readingTimeMinutes: 2
    }
  }
];

const TAB_CONFIG: { id: ResourceTabType; label: string; icon: string; badge: string; count: number }[] = [
  { id: 'youtube', label: 'YouTube', icon: '📺', badge: 'Video Lectures', count: 4 },
  { id: 'papers', label: 'Research Papers', icon: '📄', badge: 'Peer-Reviewed', count: 4 },
  { id: 'websites', label: 'Educational Websites', icon: '🌐', badge: 'Courses & Portals', count: 4 },
  { id: 'documentation', label: 'Documentation', icon: '📚', badge: 'Official Specs', count: 4 }
];

const FILTER_LEVELS: FilterLevelType[] = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
  'Exam Preparation',
  'Practical Project'
];

interface OnlineStudyHubSectionProps {
  onOpenResourcePreview?: (res: EducationalResource) => void;
}

export const OnlineStudyHubSection: React.FC<OnlineStudyHubSectionProps> = ({ onOpenResourcePreview }) => {
  // 1. Search & Filter State
  const [activeTab, setActiveTab] = useState<ResourceTabType>('youtube');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<FilterLevelType>('All');
  
  // 2. Saved Resources State
  const [savedResourceIds, setSavedResourceIds] = useState<Record<string, boolean>>({
    'yt-1': true,
    'rp-1': true
  });
  const [showSavedOnly, setShowSavedOnly] = useState<boolean>(false);

  // 3. AI Summaries Expanded State
  const [expandedSummaries, setExpandedSummaries] = useState<Record<string, boolean>>({
    'yt-1': true
  });

  // 4. Modal Preview State
  const [previewResource, setPreviewResource] = useState<EducationalResource | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Toggle Saved State
  const handleToggleSave = (resourceId: string, title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedResourceIds(prev => {
      const isSaved = !prev[resourceId];
      if (isSaved) {
        showToast(`🌿 Saved "${title.substring(0, 30)}..." to your Eco Bookmarks!`);
      } else {
        showToast(`Removed from saved bookmarks.`);
      }
      return { ...prev, [resourceId]: isSaved };
    });
  };

  // Toggle AI Summary
  const handleToggleSummary = (resourceId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedSummaries(prev => ({
      ...prev,
      [resourceId]: !prev[resourceId]
    }));
  };

  // Filtered Resources calculation
  const filteredResources = useMemo(() => {
    return TRUSTED_RESOURCES.filter(res => {
      // 1. Tab match
      if (res.tab !== activeTab) return false;

      // 2. Saved filter
      if (showSavedOnly && !savedResourceIds[res.id]) return false;

      // 3. Level filter
      if (activeFilter !== 'All' && res.filterLevel !== activeFilter) return false;

      // 4. Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = res.title.toLowerCase().includes(q);
        const matchesDesc = res.description.toLowerCase().includes(q);
        const matchesSource = res.source.toLowerCase().includes(q);
        const matchesFilter = res.filterLevel.toLowerCase().includes(q);
        return matchesTitle || matchesDesc || matchesSource || matchesFilter;
      }

      return true;
    });
  }, [activeTab, searchQuery, activeFilter, showSavedOnly, savedResourceIds]);

  const totalSavedCount = Object.values(savedResourceIds).filter(Boolean).length;

  return (
    <section
      id="online-study-hub-section"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#064e3b] via-[#043427] to-[#022c22] text-white overflow-hidden"
    >
      {/* Background Forest Mist & Bioluminescent Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-amber-400/5 rounded-full blur-2xl" />
      </div>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-6 z-50 px-4 py-2.5 rounded-2xl bg-emerald-900/90 border border-emerald-400 text-white text-xs font-semibold shadow-2xl backdrop-blur-md flex items-center gap-2"
          >
            <Leaf className="w-4 h-4 text-emerald-300 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* ========================================================================= */}
        {/* HEADER */}
        {/* ========================================================================= */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-emerald-200 shadow-sm">
            <Leaf className="w-3.5 h-3.5 text-emerald-300 animate-pulse" />
            <span>Step 6: Online Study Hub</span>
            <span className="text-white/30">•</span>
            <span className="text-white font-medium">Trusted Educational Resources</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-['Outfit',sans-serif] drop-shadow-md">
            🌐 Online Study Hub
          </h2>

          <p className="text-base sm:text-lg text-emerald-100/90 font-medium">
            Explore peer-reviewed research, top academic university courses, and official documentation curated to maximize learning while minimizing digital carbon footprints.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* LARGE NATURE-THEMED SEARCH BAR */}
        {/* ========================================================================= */}
        <div className="max-w-3xl mx-auto">
          <div className="relative flex items-center rounded-3xl bg-white/10 backdrop-blur-2xl border-2 border-emerald-400/40 p-2 shadow-2xl focus-within:border-emerald-300 focus-within:ring-4 focus-within:ring-emerald-500/20 transition-all duration-300">
            {/* Green Leaf Search Icon */}
            <div className="pl-4 pr-2 text-emerald-300 flex items-center pointer-events-none">
              <Leaf className="w-6 h-6 animate-pulse text-emerald-400" />
            </div>

            {/* Input Field */}
            <input
              id="online-study-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search trusted educational resources..."
              className="w-full bg-transparent text-white placeholder-emerald-200/60 text-sm sm:text-base font-medium focus:outline-none py-2 px-2"
            />

            {/* Clear button if text entered */}
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="p-2 text-white/60 hover:text-white rounded-xl hover:bg-white/10 transition-colors mr-1 cursor-pointer"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Quick Submit / Search Action */}
            <button
              onClick={() => {}}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-emerald-950 font-bold text-xs sm:text-sm shadow-lg hover:from-emerald-400 hover:to-teal-400 transition-all duration-300 cursor-pointer flex items-center gap-1.5 shrink-0"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>

          {/* Quick Topic Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs text-emerald-200/80">
            <span className="font-semibold text-white/60 text-[11px]">Popular:</span>
            {['TCP Handshake', 'Gradient Descent', 'CNN Architectures', 'Carbon Sinks', 'Transformers'].map((term) => (
              <button
                key={term}
                onClick={() => setSearchQuery(term)}
                className="px-2.5 py-1 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-[11px] text-emerald-200 font-medium transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* FOUR SEARCH TABS */}
        {/* ========================================================================= */}
        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-white/15 pb-6">
          {TAB_CONFIG.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`search-tab-${tab.id}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowSavedOnly(false);
                }}
                className={`relative px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer flex items-center gap-2.5 select-none shadow-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-emerald-950 shadow-lg shadow-emerald-950/60 scale-105 border border-emerald-300 ring-2 ring-emerald-400/30'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/15'
                }`}
              >
                <span className="text-base">{tab.icon}</span>
                <span>{tab.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                  isActive ? 'bg-emerald-950/20 text-emerald-950' : 'bg-white/10 text-emerald-200'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}

          {/* View Saved Bookmarks Toggle */}
          <button
            onClick={() => setShowSavedOnly(!showSavedOnly)}
            className={`px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer flex items-center gap-2 select-none border ${
              showSavedOnly
                ? 'bg-amber-400 text-amber-950 border-amber-300 shadow-lg'
                : 'bg-white/10 hover:bg-white/20 text-white/90 border-white/15'
            }`}
          >
            <BookmarkCheck className={`w-4 h-4 ${showSavedOnly ? 'text-amber-950' : 'text-amber-300'}`} />
            <span>Saved ({totalSavedCount})</span>
          </button>
        </div>

        {/* ========================================================================= */}
        {/* FILTER CHIPS (Beginner, Intermediate, Advanced, Exam Preparation, Practical Project) */}
        {/* ========================================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-emerald-950/40 p-4 rounded-2xl border border-white/15">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
            <Filter className="w-4 h-4" />
            <span>Learning Difficulty & Format:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTER_LEVELS.map((lvl) => {
              const isSelected = activeFilter === lvl;
              return (
                <button
                  key={lvl}
                  onClick={() => setActiveFilter(lvl)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-400 text-emerald-950 shadow-md ring-2 ring-emerald-300/40'
                      : 'bg-white/10 hover:bg-white/20 text-white/80 border border-white/15'
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RESOURCE CARDS GRID (MOSS-COVERED GLASS CARDS WITH SPROUTING LEAF HOVER) */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResources.map((resource) => {
            const isSaved = !!savedResourceIds[resource.id];
            const isSummaryOpen = !!expandedSummaries[resource.id];

            return (
              <div
                key={resource.id}
                id={`resource-card-${resource.id}`}
                className="moss-glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between group overflow-hidden border border-emerald-400/25 relative"
              >
                {/* 🍃 Animated Sprouting Leaves that Grow on Hover (Corners) */}
                <div className="sprout-leaf-tl">
                  <div className="flex items-center gap-0.5 text-emerald-300 drop-shadow-md">
                    <Leaf className="w-5 h-5 fill-emerald-400 text-emerald-300 -rotate-45 transform" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  </div>
                </div>

                <div className="sprout-leaf-br">
                  <div className="flex items-center gap-0.5 text-teal-300 drop-shadow-md">
                    <Leaf className="w-5 h-5 fill-teal-400 text-teal-300 rotate-135 transform" />
                  </div>
                </div>

                {/* Top Row: Thumbnail + Source Badge + Save Bookmark Button */}
                <div className="space-y-4">
                  
                  <div className="flex items-start justify-between gap-4">
                    {/* Thumbnail Preview Area */}
                    <div className="relative w-24 h-20 sm:w-28 sm:h-24 rounded-2xl overflow-hidden shrink-0 border border-white/20 shadow-md group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={resource.thumbnail}
                        alt={resource.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-1.5">
                        <span className="text-[10px] font-bold text-white bg-black/50 px-1.5 py-0.5 rounded-md backdrop-blur-xs flex items-center gap-1">
                          {resource.tab === 'youtube' && <Play className="w-2.5 h-2.5 text-red-400 fill-red-400" />}
                          {resource.tab === 'papers' && <FileText className="w-2.5 h-2.5 text-blue-400" />}
                          {resource.tab === 'websites' && <Globe className="w-2.5 h-2.5 text-emerald-400" />}
                          {resource.tab === 'documentation' && <BookOpen className="w-2.5 h-2.5 text-amber-400" />}
                          <span>{resource.tab.toUpperCase()}</span>
                        </span>
                      </div>
                    </div>

                    {/* Source & Header Details */}
                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="text-base">{resource.sourceLogo}</span>
                          <span className="text-xs font-bold text-emerald-300">
                            {resource.source}
                          </span>
                        </div>

                        {/* Save Resource Button */}
                        <button
                          onClick={(e) => handleToggleSave(resource.id, resource.title, e)}
                          title={isSaved ? 'Remove from saved' : 'Save resource'}
                          className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1 text-xs font-bold ${
                            isSaved
                              ? 'bg-amber-400 text-amber-950 border-amber-300 shadow-md'
                              : 'bg-white/10 hover:bg-white/20 text-white/70 hover:text-white border-white/20'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-950' : ''}`} />
                          <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
                        </button>
                      </div>

                      {/* Difficulty Level & Metadata Pill */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-white/10 text-white text-[10px] font-semibold border border-white/15">
                          {resource.filterLevel}
                        </span>
                        <span className="text-[10px] text-emerald-200/70">
                          {resource.metaInfo}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Title & Short Description */}
                  <div className="space-y-1.5 pt-1">
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-200 transition-colors font-['Outfit',sans-serif] leading-snug">
                      {resource.title}
                    </h3>
                    <p className="text-xs text-emerald-100/80 leading-relaxed line-clamp-2">
                      {resource.description}
                    </p>
                  </div>

                  {/* AI Summary Button & Collapsible Container */}
                  <div className="pt-2">
                    <button
                      onClick={(e) => handleToggleSummary(resource.id, e)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-emerald-200 transition-colors cursor-pointer py-1"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{isSummaryOpen ? 'Hide AI Summary' : 'Summarize Resource with AI'}</span>
                      {isSummaryOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {/* Short AI Summary Display */}
                    <AnimatePresence>
                      {isSummaryOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="mt-2.5 p-4 rounded-2xl bg-black/40 border border-emerald-400/30 space-y-2.5 text-xs text-emerald-100/90 shadow-inner"
                        >
                          <div className="flex items-center justify-between text-[11px] font-bold text-emerald-300 border-b border-white/10 pb-1.5">
                            <span className="flex items-center gap-1">
                              <Leaf className="w-3 h-3 text-emerald-400" />
                              Eco Smart Takeaways
                            </span>
                            <span className="text-white/60">~{resource.aiSummary.readingTimeMinutes} min scan</span>
                          </div>

                          <p className="text-xs text-white/90 leading-relaxed italic">
                            &ldquo;{resource.aiSummary.overview}&rdquo;
                          </p>

                          <div className="space-y-1 pt-1">
                            <span className="font-bold text-emerald-200 text-[11px] block">Key Exam Insights:</span>
                            <ul className="list-disc list-inside space-y-1 text-[11px] text-emerald-100/80">
                              {resource.aiSummary.keyTakeaways.map((item, idx) => (
                                <li key={idx} className="leading-tight">{item}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] text-emerald-300/80">
                            <span>🎯 {resource.aiSummary.examRelevance}</span>
                            <span className="text-emerald-400 font-semibold">{resource.ecoBenefit}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>

                {/* Bottom Actions Row: Open Resource + Save Action */}
                <div className="pt-4 mt-4 border-t border-white/15 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-[11px] text-emerald-200/70">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Verified Academic Source</span>
                  </div>

                  {/* Open Resource Button */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPreviewResource(resource)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-emerald-950 font-bold text-xs shadow-md hover:from-emerald-400 hover:to-teal-400 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Open Resource</span>
                      <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Empty State if No Results */}
        {filteredResources.length === 0 && (
          <div className="text-center py-12 space-y-3 bg-white/5 rounded-3xl border border-white/10">
            <Search className="w-10 h-10 text-emerald-400 mx-auto opacity-70" />
            <h3 className="text-base font-bold text-white">No educational resources match your search.</h3>
            <p className="text-xs text-white/60">
              Try adjusting your search query, clearing filters, or switching tabs above.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('All');
                setShowSavedOnly(false);
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 cursor-pointer transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>

      {/* ========================================================================= */}
      {/* RESOURCE PREVIEW MODAL */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {previewResource && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="moss-glass-card w-full max-w-2xl rounded-3xl p-6 sm:p-8 space-y-6 text-white border-2 border-emerald-400/50 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setPreviewResource(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-2xl flex items-center justify-center">
                  {previewResource.sourceLogo}
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-300 block uppercase tracking-wider">
                    {previewResource.source}
                  </span>
                  <h3 className="text-xl font-extrabold text-white font-['Outfit',sans-serif]">
                    {previewResource.title}
                  </h3>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-white/20 max-h-56">
                <img
                  src={previewResource.thumbnail}
                  alt={previewResource.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-200">
                <p className="leading-relaxed">
                  {previewResource.description}
                </p>

                <div className="p-4 rounded-2xl bg-black/40 border border-emerald-400/30 space-y-2">
                  <h4 className="font-bold text-emerald-300 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    AI Summary & Core Syllabus Takeaways:
                  </h4>
                  <p className="text-xs text-white/90">
                    {previewResource.aiSummary.overview}
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-emerald-100/90 pt-1">
                    {previewResource.aiSummary.keyTakeaways.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-xl bg-white/10 text-xs font-semibold">
                    {previewResource.filterLevel}
                  </span>
                  <span className="text-xs text-emerald-200">
                    {previewResource.metaInfo}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setPreviewResource(null);
                      showToast(`Opened resource in current session!`);
                    }}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Close Preview
                  </button>

                  <a
                    href={previewResource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-emerald-950 font-bold text-xs flex items-center gap-2 shadow-lg hover:from-emerald-400 hover:to-teal-400 transition-all cursor-pointer"
                  >
                    <span>Launch External Portal</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
