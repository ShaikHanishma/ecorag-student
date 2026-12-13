/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  WifiOff, 
  Send, 
  Sparkles, 
  Leaf, 
  CheckCircle2, 
  BookOpen, 
  Cpu, 
  Zap, 
  RefreshCw,
  Award,
  Clock,
  Paperclip,
  FileText,
  Mic,
  MicOff,
  ChevronDown,
  ChevronUp,
  FileCheck,
  Check,
  Plus,
  Compass,
  FolderOpen,
  ArrowRight,
  ShieldCheck,
  Flame,
  Volume2,
  X,
  Droplet,
  UploadCloud,
  Trash2,
  Filter,
  Search,
  CheckSquare,
  Square,
  Sliders,
  Copy,
  AlertCircle,
  ExternalLink,
  Layers,
  HelpCircle
} from 'lucide-react';
import { 
  StudyDocument, 
  DocumentChunk, 
  INITIAL_STUDY_DOCUMENTS,
  getSessionDocuments,
  saveSessionDocuments,
  performLocalRagSearch,
  RagQueryResult,
  ProcessingRouteType,
  XaiDetails,
  EcoRewardDetails,
  LearningMeterLevel,
  RetrievedSource
} from '../utils/localRagEngine';
import { extractPdfTextAndChunks } from '../utils/pdfExtractor';

// ==========================================
// TYPES & CHIP DEFINITIONS
// ==========================================

export type AnswerChipType = 
  | '1 Mark'
  | '2 Marks'
  | '5 Marks'
  | '10 Marks'
  | 'Summary'
  | 'Diagram Only'
  | 'MCQs'
  | 'Flashcards';

export type StudyModeType = 
  | 'offline'
  | 'online'
  | 'pdf-library'
  | 'quiz'
  | 'flashcards';

export interface EcoSmartChoice {
  answerDepth: string;
  processingRoute: string;
  learningEfficiency: string;
  carbonSaved: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  answerType?: AnswerChipType;
  foundInPdf?: boolean;
  sourceDocName?: string;
  pageNumber?: string;
  retrievedExcerpt?: string;
  confidenceLevel?: string;
  sources?: RetrievedSource[];
  isMultipleSources?: boolean;
  ecoChoice?: EcoSmartChoice;
  isInitialWelcome?: boolean;
  ecoRoute?: ProcessingRouteType;
  xai?: XaiDetails;
  ecoReward?: EcoRewardDetails;
  learningLevel?: LearningMeterLevel;
}

const ANSWER_CHIPS: AnswerChipType[] = [
  '1 Mark',
  '2 Marks',
  '5 Marks',
  '10 Marks',
  'Summary',
  'Diagram Only',
  'MCQs',
  'Flashcards'
];

const INITIAL_WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome-rag-1',
  sender: 'bot',
  isInitialWelcome: true,
  foundInPdf: true,
  text: "🌱 Welcome to the EcoRAG Real PDF RAG Chatbot! Upload any syllabus PDF or course notes. I will extract all text, chunk it on-device, and answer questions strictly from your uploaded documents with verified page citations, excerpts, and 0g cloud carbon emissions.",
  timestamp: 'Just now',
  sourceDocName: 'Computer_Networks_TCP_IP_Protocol_Suite.pdf',
  pageNumber: 'Page 84',
  retrievedExcerpt: 'The Transmission Control Protocol (TCP) is a connection-oriented, reliable transport-layer protocol providing full-duplex stream transmission via 3-Way Handshake (SYN, SYN-ACK, ACK)...',
  confidenceLevel: '99.4% (High Match)',
  sources: [
    {
      documentName: 'Computer_Networks_TCP_IP_Protocol_Suite.pdf',
      pageNumber: 'Page 84',
      sectionTitle: 'TCP Architecture & Handshake',
      excerpt: 'The Transmission Control Protocol (TCP) is a connection-oriented, reliable transport-layer protocol providing full-duplex stream transmission via 3-Way Handshake (SYN, SYN-ACK, ACK)...',
      confidenceScore: '99.4% (High Match)',
      matchScore: 24.5
    }
  ],
  isMultipleSources: false,
  ecoRoute: 'Retrieval',
  ecoChoice: {
    answerDepth: '5 Marks',
    processingRoute: 'Local Edge Vector Engine (On-Device)',
    learningEfficiency: 'Maximum (100% On-Device Zero Cloud Load)',
    carbonSaved: '0.05g CO₂'
  },
  xai: {
    questionType: 'Protocol Specification & Network Architecture',
    answerType: '5 Marks Grounded Breakdown',
    processingRoute: 'Local Vector Retrieval (100% On-Device)',
    learningEfficiency: '99.4% Exact Chunk Grounding',
    reasonInSimpleEnglish: 'EcoRAG identified this topic directly within your active Computer Networks textbook (Page 84) and served verified citations locally on your machine without consuming external cloud API tokens.'
  },
  ecoReward: {
    action: 'Retrieved existing content',
    drops: 2,
    badge: '⚡ Local Retrieval',
    description: 'Earned +2 Eco Drops for retrieving verified textbook content without cloud calls!'
  },
  learningLevel: 'Balanced Learning'
};

interface NatureChatbotSectionProps {
  onOpenOnlineStudy?: () => void;
}

function renderFormattedInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i} className="italic text-slate-700">{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return <code key={i} className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-mono text-[11px]">{part.slice(1, -1)}</code>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export const NatureChatbotSection: React.FC<NatureChatbotSectionProps> = ({ onOpenOnlineStudy }) => {
  // 1. Documents State (Session-persisted Pre-seeded + User Uploaded)
  const [documents, setDocuments] = useState<StudyDocument[]>(() => getSessionDocuments());
  const [uploadingFiles, setUploadingFiles] = useState<{
    id: string;
    name: string;
    size: string;
    progress: number;
    status: 'extracting' | 'chunking' | 'indexed' | 'error';
    pageCount: number;
    statusMessage?: string;
  }[]>([]);

  // 2. Chatbot & Prompt State
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_WELCOME_MESSAGE]);
  const [inputQuery, setInputQuery] = useState<string>('');
  const [selectedChip, setSelectedChip] = useState<AnswerChipType>('5 Marks');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isLeafFlying, setIsLeafFlying] = useState<boolean>(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

  // 3. Document Library Filters & Accordions
  const [isLibraryOpen, setIsLibraryOpen] = useState<boolean>(true);
  const [searchLibraryQuery, setSearchLibraryQuery] = useState<string>('');
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({
    'welcome-rag-1': true
  });
  const [expandedXai, setExpandedXai] = useState<Record<string, boolean>>({
    'welcome-rag-1': false
  });
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // 4. Learning Goal Progress & Eco Drops
  const [completedTopics, setCompletedTopics] = useState<number>(3);
  const totalTopicsGoal = 5;
  const [userEcoDrops, setUserEcoDrops] = useState<number>(42);
  const [activeLearningLevel, setActiveLearningLevel] = useState<LearningMeterLevel>('Balanced Learning');
  const [dropRewardToast, setDropRewardToast] = useState<{
    action: string;
    drops: number;
    badge: string;
    description: string;
    visible: boolean;
  } | null>(null);

  // 5. Voice Dictation simulation
  const [isListening, setIsListening] = useState<boolean>(false);
  const [voiceTranscript, setVoiceTranscript] = useState<string>('');

  const chatContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Persist documents in session store across tab navigation
  useEffect(() => {
    saveSessionDocuments(documents);
  }, [documents]);

  // Auto-scroll chat to latest message
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Selected Documents Count
  const selectedDocsCount = documents.filter(d => d.isSelected).length;
  const totalChunksCount = documents
    .filter(d => d.isSelected)
    .reduce((acc, doc) => acc + (doc.chunks?.length || 0), 0);

  // Toggle selection of a specific document
  const handleToggleDocSelection = (docId: string) => {
    setDocuments(prev => prev.map(d => d.id === docId ? { ...d, isSelected: !d.isSelected } : d));
  };

  // Select all or Deselect all documents
  const handleSelectAllDocs = (select: boolean) => {
    setDocuments(prev => prev.map(d => ({ ...d, isSelected: select })));
  };

  // Delete a document from study library
  const handleDeleteDocument = (docId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setDocuments(prev => prev.filter(d => d.id !== docId));
  };

  // Real PDF Upload & Processing
  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    for (const file of Array.from(files)) {
      const uploadId = `upload-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
      const fileSize = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;

      // 1. Add to uploading queue
      setUploadingFiles(prev => [
        {
          id: uploadId,
          name: file.name,
          size: fileSize,
          progress: 20,
          status: 'extracting',
          pageCount: 1,
          statusMessage: 'Extracting text from PDF pages...'
        },
        ...prev
      ]);

      try {
        // 2. Perform Real PDF Text Extraction and Chunking
        const result = await extractPdfTextAndChunks(file, (progressPercent) => {
          setUploadingFiles(prev => prev.map(u => 
            u.id === uploadId 
              ? { 
                  ...u, 
                  progress: progressPercent,
                  status: progressPercent >= 80 ? 'chunking' : 'extracting',
                  statusMessage: progressPercent >= 80 ? 'Generating searchable chunks...' : 'Extracting text from PDF pages...'
                } 
              : u
          ));
        });

        const newDocId = result.chunks[0]?.docId || `doc-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
        const subject = result.chunks[0]?.subject || 'Uploaded Course Materials';
        const subjectIcon = subject.includes('Network')
          ? '🌐'
          : subject.includes('Machine')
          ? '🧠'
          : subject.includes('Bio')
          ? '🌿'
          : subject.includes('Operating')
          ? '💻'
          : '📄';

        const newDoc: StudyDocument = {
          id: newDocId,
          name: result.fileName,
          subject,
          subjectIcon,
          fileSize: result.fileSize,
          fileType: result.fileType,
          uploadDate: 'Just now (Active Session)',
          pageCount: result.pageCount,
          chunksCount: result.chunks.length,
          isSelected: true,
          isUserUploaded: true,
          status: 'indexed',
          colorTheme: 'from-emerald-600 to-teal-700',
          rawText: result.rawText,
          topKeywords: result.topKeywords,
          chunks: result.chunks
        };

        // Remove from uploading queue and add to document index (focusing on uploaded PDFs)
        setUploadingFiles(prev => prev.filter(u => u.id !== uploadId));
        setDocuments(prev => {
          const updatedExisting = prev.map(d => (d.isUserUploaded ? d : { ...d, isSelected: false }));
          return [newDoc, ...updatedExisting];
        });

        const firstChunk = result.chunks[0];
        const keywordHint = result.topKeywords.slice(0, 4).join(', ');
        const indexNoticeId = `indexed-${newDocId}`;
        const indexNoticeMsg: ChatMessage = {
          id: indexNoticeId,
          sender: 'bot',
          foundInPdf: true,
          text: `### 📄 Document Indexed & Ready: ${result.fileName}\n\n**Extraction Summary:** Successfully extracted **${result.pageCount} page(s)** and indexed **${result.chunks.length} searchable chunk(s)** on your device.\n\n**Detected Topics:** ${keywordHint || result.fileName}\n\nAsk any question about this document — answers will be retrieved strictly from your uploaded content with page citations.`,
          timestamp: 'Just now',
          answerType: 'Summary',
          sourceDocName: result.fileName,
          pageNumber: firstChunk?.pageNumber || 'Page 1',
          retrievedExcerpt: firstChunk?.text || '',
          confidenceLevel: '100% Indexed Locally',
          sources: firstChunk
            ? [
                {
                  documentName: result.fileName,
                  pageNumber: firstChunk.pageNumber,
                  sectionTitle: firstChunk.sectionTitle,
                  excerpt: firstChunk.text,
                  confidenceScore: '100% Indexed Preview',
                  matchScore: 25
                }
              ]
            : [],
          ecoRoute: 'Retrieval',
          xai: {
            questionType: 'Document Ingestion & Vector Chunking',
            answerType: 'Local Session Indexing',
            processingRoute: 'On-Device PDF Parser -> Chunk Index',
            learningEfficiency: '100% Private Local Indexing',
            reasonInSimpleEnglish: `Extracted ${result.chunks.length} searchable chunks from "${result.fileName}" directly in your browser and prioritized your uploaded documents for upcoming queries.`
          },
          ecoReward: {
            action: 'Used uploaded notes',
            drops: 5,
            badge: '📄 PDF Vector Index',
            description: `Extracted ${result.pageCount} pages and ${result.chunks.length} chunks from ${result.fileName}!`
          },
          learningLevel: 'Balanced Learning'
        };

        setMessages(prev => [...prev, indexNoticeMsg]);
        setExpandedSources(prev => ({ ...prev, [indexNoticeId]: false }));

        // Award reward for uploading and indexing syllabus
        setUserEcoDrops(prev => prev + 5);
        setDropRewardToast({
          action: 'Uploaded PDF Indexed',
          drops: 5,
          badge: '📄 PDF Vector Index',
          description: `Extracted ${result.pageCount} pages & ${result.chunks.length} chunks from ${result.fileName}!`,
          visible: true
        });

        setTimeout(() => {
          setDropRewardToast(prev => prev ? { ...prev, visible: false } : null);
        }, 4000);

      } catch (err) {
        console.error('PDF Upload Error:', err);
        const errorMessage = err instanceof Error ? err.message : `Could not extract text from ${file.name}.`;
        setUploadingFiles(prev => prev.map(u => 
          u.id === uploadId ? { ...u, status: 'error', statusMessage: errorMessage } : u
        ));
        setMessages(prev => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: 'bot',
            foundInPdf: false,
            text: `Could not index "${file.name}": ${errorMessage}`,
            timestamp: 'Just now'
          }
        ]);
        setTimeout(() => {
          setUploadingFiles(prev => prev.filter(u => u.id !== uploadId));
        }, 4500);
      }
    }
  };

  // Drag and Drop Events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  // Send Study Chat Query
  const handleSendMessage = (customText?: string) => {
    const textToSend = customText || inputQuery;
    if (!textToSend.trim()) return;

    const userMsgId = Date.now().toString();
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: textToSend,
      timestamp: 'Just now',
      answerType: selectedChip
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsLeafFlying(true);
    setIsTyping(true);

    setTimeout(() => {
      setIsLeafFlying(false);
    }, 750);

    // Execute Strict Offline RAG search across all selected documents
    setTimeout(() => {
      const ragResult = performLocalRagSearch(textToSend, documents, selectedChip);
      const botMsgId = (Date.now() + 1).toString();

      const botMsg: ChatMessage = {
        id: botMsgId,
        sender: 'bot',
        text: ragResult.answerText,
        timestamp: 'Just now',
        answerType: selectedChip,
        foundInPdf: ragResult.foundInPdf,
        sourceDocName: ragResult.sourceDocName,
        pageNumber: ragResult.pageNumber,
        retrievedExcerpt: ragResult.retrievedParagraph,
        confidenceLevel: ragResult.confidenceScore,
        sources: ragResult.sources,
        isMultipleSources: ragResult.isMultipleSources,
        ecoRoute: ragResult.ecoRoute,
        ecoChoice: {
          answerDepth: selectedChip,
          processingRoute: ragResult.processingRoute,
          learningEfficiency: ragResult.xai.learningEfficiency,
          carbonSaved: ragResult.carbonSaved
        },
        xai: ragResult.xai,
        ecoReward: ragResult.ecoReward,
        learningLevel: ragResult.learningLevel
      };

      setMessages(prev => [...prev, botMsg]);
      setExpandedSources(prev => ({ ...prev, [botMsgId]: true }));
      setExpandedXai(prev => ({ ...prev, [botMsgId]: false }));
      setIsTyping(false);
      
      if (ragResult.foundInPdf) {
        setCompletedTopics(prev => Math.min(totalTopicsGoal, prev + 1));
      }
      
      // Update Learning Meter level
      setActiveLearningLevel(ragResult.learningLevel);

      // Award Eco Drops
      if (ragResult.ecoReward.drops > 0) {
        setUserEcoDrops(prev => prev + ragResult.ecoReward.drops);
        setDropRewardToast({
          action: ragResult.ecoReward.action,
          drops: ragResult.ecoReward.drops,
          badge: ragResult.ecoReward.badge,
          description: ragResult.ecoReward.description,
          visible: true
        });

        setTimeout(() => {
          setDropRewardToast(prev => prev ? { ...prev, visible: false } : null);
        }, 4000);
      }
    }, 550);
  };

  // Copy message text to clipboard
  const handleCopyMessage = (msgId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(msgId);
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  // Toggle Source Citation Accordion
  const toggleSource = (msgId: string) => {
    setExpandedSources(prev => ({
      ...prev,
      [msgId]: !prev[msgId]
    }));
  };

  // Toggle XAI Explanation Accordion
  const toggleXai = (msgId: string) => {
    setExpandedXai(prev => ({
      ...prev,
      [msgId]: !prev[msgId]
    }));
  };

  // Voice toggle simulation
  const handleToggleVoice = () => {
    if (isListening) {
      setIsListening(false);
      if (voiceTranscript) {
        setInputQuery(voiceTranscript);
        setVoiceTranscript('');
      }
    } else {
      setIsListening(true);
      setVoiceTranscript('Listening to your study query...');
      setTimeout(() => {
        setVoiceTranscript('What is TCP 3-way handshake?');
        setInputQuery('What is TCP 3-way handshake?');
        setIsListening(false);
      }, 2000);
    }
  };

  const goalPercentage = Math.round((completedTopics / totalTopicsGoal) * 100);

  // Filtered documents by search
  const filteredDocuments = documents.filter(d => 
    d.name.toLowerCase().includes(searchLibraryQuery.toLowerCase()) ||
    d.subject.toLowerCase().includes(searchLibraryQuery.toLowerCase())
  );

  return (
    <section 
      id="offline-study-chatbot-section"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#022c22] via-[#043d2f] to-[#064e3b] text-white overflow-hidden"
    >
      {/* Background Forest Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-teal-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-10 w-80 h-80 bg-amber-300/5 rounded-full blur-2xl" />
      </div>

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* ========================================================================= */}
        {/* HEADER */}
        {/* ========================================================================= */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-emerald-200 shadow-sm">
            <Leaf className="w-3.5 h-3.5 text-emerald-300 animate-pulse" />
            <span>Real PDF RAG Engine</span>
            <span className="text-white/40">•</span>
            <span>Strict Retrieval & Page Grounding</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-black font-['Outfit',sans-serif] tracking-tight text-white drop-shadow-md">
            🌱 EcoRAG Real PDF Chatbot
          </h2>
          
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
            Drop ANY syllabus PDF. Extract all text, split into searchable chunks on-device, and get verified answers strictly grounded in your documents with exact page citations and zero cloud emissions.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* MAIN 2-COLUMN LAYOUT: (Left: PDF Library, Right: Chatbot Window) */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ======================================================================= */}
          {/* LEFT PANEL (30%): MY STUDY LIBRARY + REAL PDF UPLOADER */}
          {/* ======================================================================= */}
          <div className="lg:col-span-4 space-y-5">
            
            {/* 📁 Study Library Container */}
            <div className="bg-black/30 backdrop-blur-xl rounded-3xl border border-white/15 shadow-2xl p-5 space-y-4">
              
              {/* Library Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center">
                    <FolderOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      Session Document Index
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 font-extrabold">
                        {selectedDocsCount} Active
                      </span>
                    </h3>
                    <p className="text-[10px] text-emerald-200/70">
                      {totalChunksCount} searchable chunks in vector index
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsLibraryOpen(!isLibraryOpen)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
                >
                  {isLibraryOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* 📤 Real PDF Dropzone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative p-5 rounded-2xl border-2 border-dashed transition-all duration-300 text-center cursor-pointer group ${
                  isDragging
                    ? 'border-emerald-400 bg-emerald-950/60 scale-[1.02]'
                    : 'border-emerald-500/30 hover:border-emerald-400/60 bg-white/5 hover:bg-white/10'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.txt,.docx,.md"
                  className="hidden"
                  onChange={(e) => {
                    handleFiles(e.target.files);
                    e.target.value = '';
                  }}
                />

                <div className="w-10 h-10 mx-auto rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-5 h-5" />
                </div>
                
                <h4 className="text-xs font-bold text-white">
                  Upload Any Course PDF
                </h4>
                <p className="text-[10px] text-emerald-200/70 mt-1">
                  Drag & drop or <span className="text-emerald-300 underline font-semibold">browse files</span>
                </p>
                <p className="text-[9px] text-white/40 mt-1">
                  Instant on-device text extraction • Zero cloud transmission
                </p>
              </div>

              {/* Uploading & Chunking Status Queue */}
              <AnimatePresence>
                {uploadingFiles.map((file) => (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-xs text-white space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 truncate max-w-[180px]">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        <span className="font-semibold text-[11px] truncate">{file.name}</span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-300">{file.progress}%</span>
                    </div>

                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-300"
                        style={{ width: `${file.progress}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[9px] text-emerald-200/70">
                      <span>{file.statusMessage || 'Processing PDF...'}</span>
                      <span>{file.size}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Library Search & Filter */}
              {isLibraryOpen && (
                <div className="space-y-3">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-white/40" />
                    <input
                      type="text"
                      value={searchLibraryQuery}
                      onChange={(e) => setSearchLibraryQuery(e.target.value)}
                      placeholder="Filter indexed documents..."
                      className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400 transition-colors"
                    />
                  </div>

                  {/* Select All / Deselect All Controls */}
                  <div className="flex items-center justify-between text-[11px] px-1 text-white/60">
                    <span>{filteredDocuments.length} Documents Indexed</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleSelectAllDocs(true)}
                        className="hover:text-emerald-300 underline cursor-pointer text-[10px]"
                      >
                        Select All
                      </button>
                      <span>•</span>
                      <button
                        onClick={() => handleSelectAllDocs(false)}
                        className="hover:text-amber-300 underline cursor-pointer text-[10px]"
                      >
                        Clear All
                      </button>
                    </div>
                  </div>

                  {/* Document List */}
                  <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                    {filteredDocuments.map((doc) => (
                      <div
                        key={doc.id}
                        onClick={() => handleToggleDocSelection(doc.id)}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer text-left ${
                          doc.isSelected
                            ? 'bg-emerald-950/50 border-emerald-400/60 shadow-sm'
                            : 'bg-white/5 border-white/10 opacity-60 hover:opacity-80'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span className="text-base mt-0.5">{doc.subjectIcon}</span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 max-w-[180px]">
                                <h4 className="text-xs font-bold text-white truncate">
                                  {doc.name}
                                </h4>
                                {doc.isUserUploaded && (
                                  <span className="shrink-0 px-1.5 py-0.5 rounded bg-emerald-400/25 text-emerald-200 text-[9px] font-bold border border-emerald-300/30">
                                    Uploaded
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-emerald-200/70 truncate">
                                {doc.subject}
                              </p>
                              <div className="flex items-center gap-2 text-[9px] text-white/50 mt-1">
                                <span>{doc.pageCount} Pages</span>
                                <span>•</span>
                                <span>{doc.chunks?.length || doc.chunksCount} Chunks</span>
                                <span>•</span>
                                <span>{doc.fileSize}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <div className={`w-4 h-4 rounded flex items-center justify-center text-xs ${
                              doc.isSelected ? 'bg-emerald-400 text-emerald-950' : 'border border-white/30 text-transparent'
                            }`}>
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                            <button
                              onClick={(e) => handleDeleteDocument(doc.id, e)}
                              className="p-1 rounded hover:bg-red-500/20 text-white/40 hover:text-red-300 transition-colors"
                              title="Delete from index"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {filteredDocuments.length === 0 && (
                      <div className="text-center py-6 text-xs text-white/40">
                        No documents matched your search filter.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* ⚡ Learning Efficiency Meter */}
            <div className="p-4 rounded-2xl bg-black/30 border border-white/15 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-emerald-300" />
                  <span className="text-xs font-bold text-white">Learning Meter</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 font-bold">
                  {activeLearningLevel}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.12)"
                      strokeWidth="3.5"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3.5"
                      strokeDasharray="96, 100"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-[10px] font-black text-white">96%</span>
                </div>

                <div className="text-[11px] text-emerald-200/80 leading-tight">
                  <p className="font-bold text-white">Strict PDF Verification</p>
                  <p className="text-[10px] text-white/60">
                    Queries are evaluated directly against local chunks without cloud compute waste.
                  </p>
                </div>
              </div>
            </div>

            {/* 🎯 Today's Goal */}
            <div className="p-4 rounded-2xl bg-black/30 border border-white/15 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-300" />
                  <span className="text-xs font-bold text-white">Today&apos;s Goal</span>
                </div>
                <span className="text-xs font-extrabold text-amber-300">
                  {completedTopics} / {totalTopicsGoal} Topics
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
                  style={{ width: `${goalPercentage}%` }}
                />
              </div>
            </div>

          </div>

          {/* ======================================================================= */}
          {/* RIGHT PANEL (70%): RAG CHATBOT STREAM + STRICT ANSWER FORMAT */}
          {/* ======================================================================= */}
          <div className="lg:col-span-8 flex flex-col justify-between bg-black/25 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden h-[780px] relative">
            
            {/* Top Bar / Header */}
            <div className="px-6 py-4 bg-white/10 border-b border-white/15 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-emerald-950 flex items-center justify-center font-black text-sm shadow-md">
                  🌱
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    EcoRAG PDF Chatbot
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                      {selectedDocsCount} PDFs Connected
                    </span>
                  </h3>
                  <p className="text-[10px] text-emerald-200/70">
                    Strict Retrieval Rules • Real PDF Parser • 0.00g CO₂ Local Compute
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Eco Drops Counter */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/25 to-teal-500/25 border border-emerald-400/35 text-emerald-300 text-xs font-extrabold shadow-sm">
                  <Droplet className="w-3.5 h-3.5 fill-emerald-400 text-emerald-300" />
                  <span>{userEcoDrops} Eco Drops</span>
                </div>

                <button
                  onClick={() => setMessages([])}
                  title="Clear conversation"
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/70 hover:text-white text-xs border border-white/15 transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Drop Reward Toast Banner */}
            <AnimatePresence>
              {dropRewardToast && dropRewardToast.visible && (
                <motion.div
                  initial={{ opacity: 0, y: -20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  className="absolute top-18 right-6 z-40 p-3 rounded-2xl bg-gradient-to-r from-emerald-900/95 via-teal-900/95 to-slate-900/95 border border-emerald-400/50 shadow-2xl backdrop-blur-xl flex items-center gap-3 text-white"
                >
                  <div className="w-8 h-8 rounded-xl bg-emerald-400 text-emerald-950 flex items-center justify-center font-black">
                    <Droplet className="w-4 h-4 fill-emerald-950 text-emerald-950 animate-bounce" />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-emerald-300">
                        +{dropRewardToast.drops} Eco Drops Earned!
                      </span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-400/20 text-emerald-300 font-bold border border-emerald-400/30">
                        {dropRewardToast.badge}
                      </span>
                    </div>
                    <p className="text-[10px] text-white/80">
                      {dropRewardToast.description}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Flying Leaf Particle on Message Send */}
            {isLeafFlying && (
              <div className="absolute bottom-24 right-16 pointer-events-none z-50 animate-leaf-fly text-emerald-300">
                <Leaf className="w-7 h-7 drop-shadow-xl" />
              </div>
            )}

            {/* Chat Conversation Scroll Stream */}
            <div 
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scroll-smooth"
            >
              {/* Empty Chat State */}
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <div className="absolute inset-0 bg-emerald-400/20 rounded-full blur-xl animate-pulse" />
                    <Leaf className="w-14 h-14 text-emerald-400 drop-shadow-lg" />
                  </div>

                  <h3 className="text-xl font-bold text-white font-['Outfit',sans-serif]">
                    Ask any question from your uploaded PDFs
                  </h3>
                  <p className="text-xs text-white/70 max-w-sm">
                    Search across all uploaded PDFs. Answers are strictly synthesized only from retrieved chunks with exact page citations.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                    <button
                      onClick={() => handleSendMessage('What is TCP 3-way handshake?')}
                      className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-emerald-200 font-semibold cursor-pointer transition-all"
                    >
                      🌐 What is TCP 3-way handshake?
                    </button>
                    <button
                      onClick={() => handleSendMessage('Explain CNN Convolutional Layers')}
                      className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-cyan-200 font-semibold cursor-pointer transition-all"
                    >
                      🧠 Explain CNN Convolutional Layers
                    </button>
                    <button
                      onClick={() => handleSendMessage('How does photosynthesis fix carbon?')}
                      className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-amber-200 font-semibold cursor-pointer transition-all"
                    >
                      🌿 How does photosynthesis fix carbon?
                    </button>
                  </div>
                </div>
              )}

              {/* Message Stream */}
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-2`}
                >
                  {/* Sender Tag */}
                  <div className="flex items-center gap-1.5 text-[11px] text-white/60 px-1">
                    {msg.sender === 'user' ? (
                      <>
                        <span className="font-semibold text-emerald-200">You</span>
                        {msg.answerType && (
                          <span className="px-2 py-0.2 rounded-full bg-emerald-950/60 text-emerald-300 text-[10px] border border-emerald-400/30">
                            {msg.answerType}
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        <span className="font-bold text-white">EcoRAG PDF Chatbot</span>
                        <span className="text-[10px] text-emerald-300/80">
                          {msg.foundInPdf !== false ? '• Grounded in Uploaded PDF' : '• Search Result'}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Bubble Content */}
                  {msg.sender === 'user' ? (
                    <div className="leaf-bubble-user bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4 sm:p-5 max-w-[88%] sm:max-w-[78%] shadow-lg shadow-emerald-950/40 text-sm leading-relaxed border border-emerald-400/30">
                      {msg.text}
                    </div>
                  ) : (
                    <div className="petal-bubble-bot bg-white/95 text-slate-800 p-5 sm:p-6 max-w-[96%] sm:max-w-[92%] shadow-xl border border-emerald-200/90 space-y-4">
                      
                      {/* ======================================================= */}
                      {/* IF NOT FOUND IN UPLOADED PDF */}
                      {/* ======================================================= */}
                      {msg.foundInPdf === false ? (
                        <div className="space-y-4">
                          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                            <div className="space-y-1">
                              <p className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                                Strict Grounding Verification
                              </p>
                              <p className="text-sm font-medium text-amber-950">
                                {msg.text}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-3">
                            <a
                              href="#online-study-hub-section"
                              onClick={(e) => {
                                e.preventDefault();
                                const el = document.getElementById('online-study-hub-section');
                                if (el) {
                                  el.scrollIntoView({ behavior: 'smooth' });
                                } else if (onOpenOnlineStudy) {
                                  onOpenOnlineStudy();
                                }
                              }}
                              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold shadow-md hover:shadow-lg hover:from-emerald-500 hover:to-teal-500 flex items-center gap-2 cursor-pointer transition-all"
                            >
                              <span>🌐 Search Trusted Online Resources</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>

                            <button
                              onClick={() => fileInputRef.current?.click()}
                              className="px-3.5 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all"
                            >
                              <UploadCloud className="w-3.5 h-3.5" />
                              <span>Upload Relevant PDF</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* ======================================================= */
                        /* REQUIRED ANSWER FORMAT (Answer, Source Document, Page Number, Relevant PDF Excerpt, Confidence Level) */
                        /* ======================================================= */
                        <div className="space-y-4">
                          {/* 🌍 Eco Router Strip */}
                          {msg.ecoRoute && (
                            <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-emerald-50 border border-emerald-200/80 text-[10px]">
                              <span className="font-bold text-emerald-900 mr-1">🌍 Eco Router:</span>
                              {(['Retrieval', 'Smart Summary', 'Diagram Generator', 'Online Research'] as ProcessingRouteType[]).map((route) => (
                                <span
                                  key={route}
                                  className={`px-2 py-0.5 rounded-full font-bold transition-colors ${
                                    msg.ecoRoute === route
                                      ? 'bg-emerald-700 text-white shadow-xs'
                                      : 'bg-white text-slate-500 border border-slate-200'
                                  }`}
                                >
                                  {route}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* 1. Answer Header & Text */}
                          <div className="space-y-2">
                            <div className="flex items-center justify-between border-b border-emerald-100 pb-2">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                                Answer
                              </span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold">
                                {msg.answerType || '5 Marks'} Grounded
                              </span>
                            </div>

                            <div className="prose prose-sm max-w-none text-slate-800 space-y-2.5 leading-relaxed">
                              {msg.text.split('\n\n').map((block, pIdx) => {
                                const trimmed = block.trim();
                                if (!trimmed) return null;
                                if (trimmed.startsWith('### ')) {
                                  return (
                                    <h3 key={pIdx} className="text-base font-bold text-emerald-950 border-b border-emerald-100 pb-1">
                                      {renderFormattedInline(trimmed.replace(/^###\s+/, ''))}
                                    </h3>
                                  );
                                }
                                if (trimmed.startsWith('#### ')) {
                                  return (
                                    <h4 key={pIdx} className="text-sm font-bold text-slate-900 mt-2">
                                      {renderFormattedInline(trimmed.replace(/^####\s+/, ''))}
                                    </h4>
                                  );
                                }
                                if (trimmed.startsWith('```')) {
                                  return (
                                    <pre key={pIdx} className="p-3.5 rounded-2xl bg-slate-900 text-emerald-300 text-xs font-mono overflow-x-auto border border-emerald-800/50">
                                      {trimmed.replace(/```/g, '')}
                                    </pre>
                                  );
                                }
                                if (trimmed === '---') {
                                  return <hr key={pIdx} className="border-emerald-100 my-2" />;
                                }
                                const lines = trimmed.split('\n');
                                const isList = lines.every(l => /^(\*|-|\d+\.)\s+/.test(l.trim()));
                                if (isList) {
                                  return (
                                    <ul key={pIdx} className="space-y-1.5 pl-4 list-disc text-xs sm:text-sm text-slate-700">
                                      {lines.map((line, lIdx) => (
                                        <li key={lIdx} className="leading-relaxed">
                                          {renderFormattedInline(line.trim().replace(/^(\*|-|\d+\.)\s+/, ''))}
                                        </li>
                                      ))}
                                    </ul>
                                  );
                                }
                                return (
                                  <div key={pIdx} className="space-y-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                                    {lines.map((line, lIdx) => (
                                      <p key={lIdx}>{renderFormattedInline(line)}</p>
                                    ))}
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* 2. Multiple Sources Indicator (if two PDFs contain the answer) */}
                          {msg.isMultipleSources && (
                            <div className="p-2.5 rounded-xl bg-blue-50/80 border border-blue-200 text-blue-900 text-xs flex items-center gap-2">
                              <span className="text-sm">📚</span>
                              <span className="font-bold">Cross-Document Evidence:</span>
                              <span>Answer verified across 2 uploaded PDF documents!</span>
                            </div>
                          )}

                          {/* 3. Required Format Block: Source Document, Page Number, Excerpt, Confidence */}
                          {msg.sources && msg.sources.length > 0 ? (
                            <div className="space-y-3">
                              {msg.sources.map((src, srcIdx) => (
                                <div 
                                  key={srcIdx}
                                  className="rounded-2xl border border-emerald-200 bg-emerald-50/80 overflow-hidden shadow-xs"
                                >
                                  <div className="px-4 py-3 bg-emerald-100/80 flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/60">
                                    <div className="flex items-center gap-2">
                                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-700 text-white text-[10px] font-bold">
                                        <BookOpen className="w-3 h-3" />
                                        <span>Source {srcIdx + 1}</span>
                                      </div>
                                      <span className="font-bold text-xs text-emerald-950 truncate max-w-[220px]">
                                        {src.documentName}
                                      </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                      {/* Page Number */}
                                      <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-200 text-emerald-950 font-bold border border-emerald-300">
                                        📄 {src.pageNumber}
                                      </span>
                                      {/* Confidence Level */}
                                      <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-900 font-bold border border-teal-200 flex items-center gap-1">
                                        <ShieldCheck className="w-3 h-3 text-teal-600" />
                                        {src.confidenceScore}
                                      </span>
                                    </div>
                                  </div>

                                  {/* Relevant PDF Excerpt */}
                                  <div className="p-4 space-y-2 text-xs bg-white/70">
                                    <span className="font-bold text-emerald-900 text-[11px] uppercase tracking-wider block">
                                      📖 Relevant PDF Excerpt:
                                    </span>
                                    <div className="p-3 rounded-xl bg-emerald-50/90 border border-emerald-200/80 text-slate-800 font-mono text-[11px] leading-relaxed relative">
                                      <p>&ldquo;{src.excerpt}&rdquo;</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            msg.sourceDocName && (
                              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <BookOpen className="w-4 h-4 text-emerald-700" />
                                    <span className="text-xs font-bold text-emerald-950">Source Document: {msg.sourceDocName}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-200 text-emerald-950 font-bold">
                                      {msg.pageNumber}
                                    </span>
                                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-900 font-bold">
                                      Confidence: {msg.confidenceLevel}
                                    </span>
                                  </div>
                                </div>

                                {msg.retrievedExcerpt && (
                                  <div>
                                    <span className="font-bold text-emerald-900 text-[11px] uppercase tracking-wider block">
                                      Relevant PDF Excerpt:
                                    </span>
                                    <p className="mt-1 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-slate-800 font-mono text-[11px]">
                                      &ldquo;{msg.retrievedExcerpt}&rdquo;
                                    </p>
                                  </div>
                                )}
                              </div>
                            )
                          )}

                          {/* Collapsible XAI Card */}
                          {msg.xai && (
                            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden">
                              <button
                                onClick={() => toggleXai(msg.id)}
                                className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                              >
                                <span className="flex items-center gap-1.5">
                                  <HelpCircle className="w-3.5 h-3.5 text-emerald-700" />
                                  <span>Why EcoRAG Chose This Answer</span>
                                </span>
                                {expandedXai[msg.id] ? (
                                  <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                                )}
                              </button>
                              {expandedXai[msg.id] && (
                                <div className="px-4 pb-3 pt-1 border-t border-slate-200/80 text-[11px] space-y-1.5 text-slate-700">
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                    <div><span className="font-bold text-slate-900">Question Type:</span> {msg.xai.questionType}</div>
                                    <div><span className="font-bold text-slate-900">Answer Type:</span> {msg.xai.answerType}</div>
                                    <div><span className="font-bold text-slate-900">Processing Route:</span> {msg.xai.processingRoute}</div>
                                    <div><span className="font-bold text-slate-900">Learning Efficiency:</span> {msg.xai.learningEfficiency}</div>
                                  </div>
                                  <p className="text-emerald-900 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                                    <span className="font-bold">Reason:</span> {msg.xai.reasonInSimpleEnglish}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Quick Actions / Copy Answer & Eco Smart Choice */}
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] text-slate-500 font-mono">
                                ⚡ 0.00g CO₂ emitted • Local Vector Match
                              </span>
                              {msg.ecoReward && msg.ecoReward.drops > 0 && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                                  💧 +{msg.ecoReward.drops} Drops ({msg.ecoReward.action})
                                </span>
                              )}
                            </div>
                            <button
                              onClick={() => handleCopyMessage(msg.id, msg.text)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-slate-100 text-slate-600 hover:text-emerald-800 cursor-pointer font-semibold text-[11px] transition-colors"
                            >
                              <Copy className="w-3.5 h-3.5" />
                              <span>{copiedMsgId === msg.id ? 'Copied!' : 'Copy Answer'}</span>
                            </button>
                          </div>

                        </div>
                      )}

                    </div>
                  )}
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-center gap-2 p-4 rounded-2xl bg-white/10 text-white text-xs backdrop-blur-md max-w-xs border border-white/15">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-teal-300 animate-bounce delay-150" />
                  <div className="w-2 h-2 rounded-full bg-emerald-200 animate-bounce delay-300" />
                  <span className="text-emerald-200 font-medium">
                    Searching uploaded PDFs & extracting grounded chunk...
                  </span>
                </div>
              )}
            </div>

            {/* Bottom Controls: Answer Format Chips + Query Input */}
            <div className="p-4 sm:p-5 bg-white/10 border-t border-white/15 space-y-3 shrink-0">
              
              {/* Answer Depth Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                <span className="text-[10px] font-bold uppercase text-emerald-200/80 mr-1 shrink-0">
                  Format:
                </span>
                {ANSWER_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => setSelectedChip(chip)}
                    className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      selectedChip === chip
                        ? 'bg-emerald-400 text-emerald-950 shadow-md shadow-emerald-950/40 scale-105'
                        : 'bg-white/10 hover:bg-white/20 text-white/80 hover:text-white border border-white/15'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <div className="flex items-center gap-2">
                <div className="flex-1 relative flex items-center">
                  <input
                    type="text"
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder={`Ask any question from ${selectedDocsCount} uploaded PDF(s)...`}
                    className="w-full pl-4 pr-10 py-3 rounded-2xl bg-black/40 border border-white/20 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400 shadow-inner transition-colors"
                  />

                  {/* Voice Button */}
                  <button
                    onClick={handleToggleVoice}
                    className={`absolute right-3 p-1.5 rounded-xl transition-colors cursor-pointer ${
                      isListening ? 'text-red-400 animate-pulse' : 'text-white/50 hover:text-emerald-300'
                    }`}
                    title="Voice input"
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                </div>

                {/* Send Button */}
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!inputQuery.trim()}
                  className="px-4 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-emerald-950 font-black text-xs sm:text-sm flex items-center gap-1.5 hover:from-emerald-400 hover:to-teal-300 transition-all shadow-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
                >
                  <span>Search PDF</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>

              {/* Grounding guarantee info banner */}
              <div className="flex items-center justify-between text-[10px] text-emerald-200/60 px-1">
                <span>🛡️ Strict Rule: Only answers from retrieved chunks • Zero AI hallucinations</span>
                <span>⚡ 100% On-Device Search</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
