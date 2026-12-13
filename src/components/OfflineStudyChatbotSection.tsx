/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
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
  ShieldCheck,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { 
  performLocalRagSearch, 
  INITIAL_STUDY_DOCUMENTS, 
  StudyDocument,
  RetrievedSource 
} from '../utils/localRagEngine';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  carbonEmitted: string;
  foundInPdf?: boolean;
  sourceDocName?: string;
  pageNumber?: string;
  retrievedExcerpt?: string;
  confidenceLevel?: string;
  sources?: RetrievedSource[];
  isMultipleSources?: boolean;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    sender: 'bot',
    foundInPdf: true,
    text: '🌱 Welcome to your zero-carbon Offline PDF RAG Assistant! All queries run locally on your device against your indexed PDF course notes. How can I help you study responsibly today?',
    timestamp: 'Just now',
    carbonEmitted: '0.00g CO₂',
    sourceDocName: 'Computer_Networks_TCP_IP_Protocol_Suite.pdf',
    pageNumber: 'Page 84',
    retrievedExcerpt: 'The Transmission Control Protocol (TCP) is a connection-oriented, reliable transport-layer protocol providing full-duplex stream transmission via 3-Way Handshake (SYN, SYN-ACK, ACK)...',
    confidenceLevel: '99.4% (High Match)'
  }
];

const PRESET_QUERIES = [
  'What is TCP 3-way handshake?',
  'Explain CNN Convolutional Layers',
  'How does photosynthesis sequester carbon in trees?'
];

export const OfflineStudyChatbotSection: React.FC = () => {
  const [documents] = useState<StudyDocument[]>(INITIAL_STUDY_DOCUMENTS);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputQuery, setInputQuery] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [totalCarbonSaved, setTotalCarbonSaved] = useState<number>(0.24);

  const handleSendMessage = (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: 'Just now',
      carbonEmitted: '0.00g CO₂'
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsProcessing(true);

    // Execute strict PDF RAG retrieval
    setTimeout(() => {
      const result = performLocalRagSearch(textToSend, documents, '5 Marks');

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: result.answerText,
        timestamp: 'Just now',
        carbonEmitted: '0.00g CO₂ (Saved ~0.05g CO₂)',
        foundInPdf: result.foundInPdf,
        sourceDocName: result.sourceDocName,
        pageNumber: result.pageNumber,
        retrievedExcerpt: result.retrievedParagraph,
        confidenceLevel: result.confidenceScore,
        sources: result.sources,
        isMultipleSources: result.isMultipleSources
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsProcessing(false);
      if (result.foundInPdf) {
        setTotalCarbonSaved((prev) => parseFloat((prev + 0.05).toFixed(3)));
      }
    }, 400);
  };

  return (
    <section 
      id="offline-study-chatbot-section"
      className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#064e3b] to-[#022c22] text-white relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-semibold border border-white/15">
              <WifiOff className="w-3.5 h-3.5" />
              <span>Offline Edge Intelligence</span>
              <span className="text-white/40">•</span>
              <span>Strict PDF Retrieval</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-['Outfit',sans-serif] tracking-tight">
              🌱 Offline PDF RAG Assistant
            </h2>
            <p className="text-xs sm:text-sm text-white/75 max-w-xl">
              Query pre-indexed PDF modules and syllabus notes directly on device. Fast, private, and strictly grounded in your course materials.
            </p>
          </div>

          {/* Telemetry Counter */}
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20">
            <div className="w-8 h-8 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center">
              <Leaf className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-white/60 block">Saved with Offline AI</span>
              <span className="text-lg font-black text-emerald-300">{totalCarbonSaved}g CO₂</span>
            </div>
          </div>
        </div>

        {/* Chatbot Interface */}
        <div className="bg-black/30 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden flex flex-col h-[580px]">
          {/* Top Bar */}
          <div className="px-6 py-3.5 bg-white/10 border-b border-white/15 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold text-white">EcoRAG Local Engine (Strict Vector Grounding)</span>
            </div>
            <span className="text-[11px] font-mono text-emerald-300 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
              ⚡ 0 Watts Cloud Load
            </span>
          </div>

          {/* Message Stream */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-1.5`}
              >
                <div
                  className={`max-w-2xl p-4 sm:p-5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-emerald-600 text-white rounded-br-xs shadow-md'
                      : 'bg-white/15 backdrop-blur-md text-white border border-white/20 rounded-bl-xs'
                  }`}
                >
                  {msg.foundInPdf === false ? (
                    <div className="space-y-3">
                      <div className="flex items-start gap-2 text-amber-200">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <p>{msg.text}</p>
                      </div>
                      <a
                        href="#online-study-hub-section"
                        onClick={(e) => {
                          e.preventDefault();
                          const el = document.getElementById('online-study-hub-section');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs transition-colors"
                      >
                        <span>Search Trusted Online Resources</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {/* Answer */}
                      <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>

                      {/* Required Format Block: Source Document, Page Number, Excerpt, Confidence */}
                      {msg.sourceDocName && (
                        <div className="pt-3 border-t border-white/15 space-y-2 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 text-emerald-300 font-bold">
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>{msg.sourceDocName}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded-md bg-emerald-950/80 text-emerald-200 text-[10px] font-mono border border-emerald-500/30">
                                📄 {msg.pageNumber}
                              </span>
                              <span className="px-2 py-0.5 rounded-md bg-teal-950/80 text-teal-200 text-[10px] font-semibold border border-teal-500/30">
                                Confidence: {msg.confidenceLevel}
                              </span>
                            </div>
                          </div>

                          {msg.retrievedExcerpt && (
                            <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 text-emerald-100/90 font-mono text-[11px] leading-relaxed">
                              <span className="text-[10px] text-emerald-400 font-bold uppercase block mb-1">
                                Relevant PDF Excerpt:
                              </span>
                              &ldquo;{msg.retrievedExcerpt}&rdquo;
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[10px] text-white/50 px-1 pt-2">
                    <span>{msg.timestamp}</span>
                    <span className="font-mono text-emerald-300">{msg.carbonEmitted}</span>
                  </div>
                </div>
              </div>
            ))}

            {isProcessing && (
              <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-white/10 text-white text-xs max-w-xs border border-white/15">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-300">Searching local PDF vector index...</span>
              </div>
            )}
          </div>

          {/* Quick Presets */}
          <div className="px-6 py-2.5 bg-black/20 border-t border-white/10 flex items-center gap-2 overflow-x-auto">
            <span className="text-[11px] font-bold text-emerald-300 shrink-0">Try Query:</span>
            {PRESET_QUERIES.map((query, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(query)}
                className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-xs text-white/80 whitespace-nowrap cursor-pointer transition-all hover:text-white"
              >
                {query}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-4 bg-white/10 border-t border-white/15 flex items-center gap-3">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask a question from your indexed course PDF..."
              className="flex-1 px-4 py-3 rounded-2xl bg-black/30 border border-white/20 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400 shadow-inner"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputQuery.trim() || isProcessing}
              className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-lg disabled:opacity-50 cursor-pointer"
            >
              <span>Ask</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
