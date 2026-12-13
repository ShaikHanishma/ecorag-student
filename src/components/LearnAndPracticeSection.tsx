import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  Sparkles,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Flame,
  Award,
  BookOpen,
  Zap,
  Leaf,
  Droplet,
  ChevronRight,
  ChevronLeft,
  RotateCw,
  PenTool,
  Send,
  Layers,
  ArrowRight,
  TrendingUp,
  Brain,
  FileText,
  Target,
  Trees,
  Check,
  X,
  Compass,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export type QuizType = 'mcq' | 'true-false' | 'fill-blanks' | 'flashcards' | 'one-word' | 'try-before-ai';

interface QuestionMCQ {
  id: string;
  type: 'mcq';
  subject: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  citation: string;
  drops: number;
}

interface QuestionTrueFalse {
  id: string;
  type: 'true-false';
  subject: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
  citation: string;
  drops: number;
}

interface QuestionFillBlanks {
  id: string;
  type: 'fill-blanks';
  subject: string;
  sentence: string; // contains '_____'
  acceptableAnswers: string[];
  hint: string;
  explanation: string;
  citation: string;
  drops: number;
}

interface Flashcard {
  id: string;
  type: 'flashcards';
  subject: string;
  front: string;
  subtitle: string;
  back: string;
  keyPoints: string[];
  citation: string;
  drops: number;
}

interface QuestionOneWord {
  id: string;
  type: 'one-word';
  subject: string;
  clue: string;
  acceptableAnswers: string[];
  hint: string;
  explanation: string;
  citation: string;
  drops: number;
}

interface TryBeforeAIQuestion {
  id: string;
  type: 'try-before-ai';
  subject: string;
  prompt: string;
  marks: number;
  idealAnswer: string;
  requiredKeyConcepts: {
    name: string;
    keywords: string[];
    importance: string;
  }[];
  citation: string;
  drops: number;
}

const SUBJECT_LIST = [
  'All Topics',
  'Computer Networks',
  'Machine Learning',
  'Operating Systems',
  'Ecology & Green AI'
];

// Sample Curated Question Bank
const MCQ_QUESTIONS: QuestionMCQ[] = [
  {
    id: 'mcq-1',
    type: 'mcq',
    subject: 'Computer Networks',
    question: 'In the TCP 3-Way Handshake, which combination of flags is transmitted in the second segment from the server to the client?',
    options: [
      'SYN = 1, ACK = 0',
      'SYN = 1, ACK = 1',
      'FIN = 1, ACK = 1',
      'RST = 1, ACK = 0'
    ],
    correctIndex: 1,
    explanation: 'The server responds with a single segment containing both SYN=1 (to synchronize its own sequence number) and ACK=1 (acknowledging the client’s initial sequence number + 1).',
    citation: 'Kurose & Ross: Computer Networking, Ch 3.5, Pg 248',
    drops: 10
  },
  {
    id: 'mcq-2',
    type: 'mcq',
    subject: 'Machine Learning',
    question: 'Why does Adam optimizer typically converge faster than standard Stochastic Gradient Descent (SGD) with constant learning rate?',
    options: [
      'It computes the exact second-order Hessian matrix at every step',
      'It maintains adaptive learning rates for each parameter using 1st and 2nd moment estimates',
      'It eliminates the need for backpropagation through layers',
      'It discards all past gradient history to save GPU cache memory'
    ],
    correctIndex: 1,
    explanation: 'Adam (Adaptive Moment Estimation) computes exponentially decaying averages of past gradients (1st moment / momentum) and past squared gradients (2nd moment / uncentered variance).',
    citation: 'Goodfellow: Deep Learning MIT Press, Ch 8.5, Pg 301',
    drops: 10
  },
  {
    id: 'mcq-3',
    type: 'mcq',
    subject: 'Operating Systems',
    question: 'Which of the following conditions is NOT one of the four necessary Coffman conditions required for a Deadlock to occur?',
    options: [
      'Mutual Exclusion',
      'Hold and Wait',
      'Preemptive Resource Reallocation',
      'Circular Wait'
    ],
    correctIndex: 2,
    explanation: 'The condition is "No Preemption" (resources cannot be forcibly reclaimed). Preemptive resource reallocation actually breaks deadlocks.',
    citation: 'Silberschatz: Operating System Concepts 10th Ed, Ch 8.2, Pg 320',
    drops: 10
  },
  {
    id: 'mcq-4',
    type: 'mcq',
    subject: 'Ecology & Green AI',
    question: 'How does Local On-Device Vector Retrieval (EcoRAG) achieve a 98.6% carbon reduction over traditional cloud LLMs?',
    options: [
      'By turning off the student’s computer display during inference',
      'By avoiding high-wattage cloud GPU clusters and performing exact cosine tensor queries locally in Wasm',
      'By rounding all numbers to single-digit integers',
      'By querying external servers only during nighttime'
    ],
    correctIndex: 1,
    explanation: 'EcoRAG executes quantized embeddings (e.g. MiniLM-L6-v2 in ONNX) on the client CPU/NPU, bypassing multi-kilowatt datacenter round-trips.',
    citation: 'GreenAI Institute Benchmark Report, Sec 4.1',
    drops: 10
  }
];

const TRUE_FALSE_QUESTIONS: QuestionTrueFalse[] = [
  {
    id: 'tf-1',
    type: 'true-false',
    subject: 'Computer Networks',
    statement: 'UDP provides connection-oriented, guaranteed in-order packet delivery using sliding-window flow control.',
    isTrue: false,
    explanation: 'False! UDP is a connectionless, lightweight transport protocol that provides best-effort datagram delivery without retransmissions or in-order guarantees.',
    citation: 'Tanenbaum: Computer Networks 5th Ed, Ch 6.4, Pg 512',
    drops: 10
  },
  {
    id: 'tf-2',
    type: 'true-false',
    subject: 'Machine Learning',
    statement: 'Dropout during training randomly deactivates a fraction of neurons in a layer to prevent co-adaptation and reduce overfitting.',
    isTrue: true,
    explanation: 'True! By randomly zeroing out neuron outputs with probability p during forward propagation, dropout acts as an ensemble of thinned sub-networks.',
    citation: 'Srivastava et al.: Dropout - JMLR 2014, Pg 1929',
    drops: 10
  },
  {
    id: 'tf-3',
    type: 'true-false',
    subject: 'Operating Systems',
    statement: 'In Virtual Memory, page faults occur when a requested memory page is currently residing in secondary storage (swap/disk) rather than physical RAM.',
    isTrue: true,
    explanation: 'True! When the valid bit in the page table is 0, the MMU raises a page-fault trap to the operating system kernel to fetch the page into a free frame.',
    citation: 'Silberschatz: Operating System Concepts, Ch 10.2, Pg 392',
    drops: 10
  },
  {
    id: 'tf-4',
    type: 'true-false',
    subject: 'Ecology & Green AI',
    statement: 'Training a single large transformer model produces less carbon than boiling a single cup of tap water.',
    isTrue: false,
    explanation: 'False! Training frontier cloud foundation models can emit hundreds of metric tons of CO₂ equivalent, which is why edge retrieval and prompt compression are vital.',
    citation: 'Strubell et al.: Energy and Policy Considerations for Modern NLP',
    drops: 10
  }
];

const FILL_BLANKS_QUESTIONS: QuestionFillBlanks[] = [
  {
    id: 'fb-1',
    type: 'fill-blanks',
    subject: 'Computer Networks',
    sentence: 'The _____ protocol translates human-readable domain names (like example.com) into numerical IP addresses.',
    acceptableAnswers: ['dns', 'domain name system', 'domain name service'],
    hint: '3-letter acronym responsible for name resolution on port 53.',
    explanation: 'The Domain Name System (DNS) is the hierarchical and decentralized naming service for internet-connected resources.',
    citation: 'RFC 1035: Domain Names - Implementation and Specification',
    drops: 10
  },
  {
    id: 'fb-2',
    type: 'fill-blanks',
    subject: 'Machine Learning',
    sentence: 'The process of calculating the gradient of the loss function with respect to weights using the chain rule is known as _____.',
    acceptableAnswers: ['backpropagation', 'backprop', 'backward propagation', 'reverse-mode autodiff'],
    hint: 'Begins with "back" and propagates errors from output to input.',
    explanation: 'Backpropagation uses the calculus chain rule recursively to compute partial derivatives layer by layer.',
    citation: 'Rumelhart, Hinton & Williams: Nature 1986',
    drops: 10
  },
  {
    id: 'fb-3',
    type: 'fill-blanks',
    subject: 'Operating Systems',
    sentence: 'The _____ algorithm is a deadlock avoidance algorithm that checks for safe states before granting resource requests.',
    acceptableAnswers: ['banker', "banker's", 'bankers', "banker's algorithm"],
    hint: 'Named after a financial institution assessing credit limits.',
    explanation: "Dijkstra's Banker's Algorithm simulates resource allocation to determine whether a safe execution sequence exists without risk of deadlock.",
    citation: 'Dijkstra: Co-operating Sequential Processes',
    drops: 10
  }
];

const FLASHCARDS_LIST: Flashcard[] = [
  {
    id: 'fc-1',
    type: 'flashcards',
    subject: 'Computer Networks',
    front: 'OSI Model Layers (7 Layers in Order)',
    subtitle: 'Networking Fundamentals',
    back: 'The 7 layers from bottom to top are:\n1. Physical (Bits, Cables, RF)\n2. Data Link (Frames, MAC, Switches)\n3. Network (Packets, IP, Routers)\n4. Transport (Segments, TCP/UDP, Ports)\n5. Session (Sockets, Dialog Control)\n6. Presentation (Encryption, Compression, MIME)\n7. Application (HTTP, DNS, SSH, SMTP)',
    keyPoints: [
      'Mnemonic: "Please Do Not Throw Sausage Pizza Away"',
      'Routers operate at Layer 3; Switches operate at Layer 2',
      'End-to-end reliability is handled at Layer 4 (Transport)'
    ],
    citation: 'ISO/IEC 7498-1 Open Systems Interconnection Standard',
    drops: 10
  },
  {
    id: 'fc-2',
    type: 'flashcards',
    subject: 'Machine Learning',
    front: 'Convolutional Layer (CNN): Formula & Stride',
    subtitle: 'Computer Vision & Deep Learning',
    back: 'Output spatial dimension formula:\nO = ⌊(W - K + 2P) / S⌋ + 1\n\nWhere:\n• W = Input Width/Height\n• K = Kernel / Filter Size\n• P = Padding Amount\n• S = Stride (Step size)',
    keyPoints: [
      'Parameter Sharing: Same filter applied across entire image reduces weights',
      'Translation Equivariance: Detects features regardless of spatial translation',
      'Pooling (Max/Avg): Downsamples feature maps to lower compute and prevent overfitting'
    ],
    citation: 'LeCun et al.: Gradient-Based Learning Applied to Document Recognition',
    drops: 10
  },
  {
    id: 'fc-3',
    type: 'flashcards',
    subject: 'Operating Systems',
    front: "Semaphore: Wait() and Signal() Operations",
    subtitle: 'Concurrency & Synchronization',
    back: 'A semaphore is an integer variable used for mutual exclusion:\n\n• wait(S) / P(S):\n  while (S <= 0) { /* block */ }\n  S--;\n\n• signal(S) / V(S):\n  S++;\n  /* unblock one waiting process */',
    keyPoints: [
      'Binary Semaphore: Range [0, 1] acts as a Mutex Lock',
      'Counting Semaphore: Range [0, N] manages finite resource pools',
      'Atomic Execution: Both operations must be indivisible'
    ],
    citation: 'Silberschatz: OS Concepts, Ch 6.5, Pg 265',
    drops: 10
  },
  {
    id: 'fc-4',
    type: 'flashcards',
    subject: 'Ecology & Green AI',
    front: 'PUE (Power Usage Effectiveness) in Green Data Centers',
    subtitle: 'Sustainable Infrastructure',
    back: 'PUE = Total Facility Energy / IT Equipment Energy\n\n• Ideal Score: 1.0 (100% of power fuels computation)\n• Industry Average: 1.55 – 1.80\n• Eco Cloud / Edge Standard: < 1.15',
    keyPoints: [
      'Lower PUE means less energy wasted on mechanical HVAC cooling',
      'Local Edge Inference reduces server load, yielding net zero data transmission power'
    ],
    citation: 'The Green Grid: PUE Metric Standard',
    drops: 10
  }
];

const ONE_WORD_QUESTIONS: QuestionOneWord[] = [
  {
    id: 'ow-1',
    type: 'one-word',
    subject: 'Computer Networks',
    clue: 'The unique 48-bit hardware address burned into a Network Interface Card (NIC) at Layer 2.',
    acceptableAnswers: ['mac', 'mac address', 'media access control', 'ethernet address'],
    hint: '3-letter acronym starting with M.',
    explanation: 'MAC (Media Access Control) address provides physical addressing within a local broadcast domain.',
    citation: 'IEEE 802.3 Ethernet Standards',
    drops: 10
  },
  {
    id: 'ow-2',
    type: 'one-word',
    subject: 'Machine Learning',
    clue: 'The non-linear activation function defined as f(x) = max(0, x), which mitigates vanishing gradients in deep networks.',
    acceptableAnswers: ['relu', 'rectified linear unit', 'rectified linear'],
    hint: '4-letter acronym starting with R.',
    explanation: 'ReLU (Rectified Linear Unit) has constant derivative 1 for positive inputs, enabling deep networks to train efficiently.',
    citation: 'Nair & Hinton: ICML 2010',
    drops: 10
  },
  {
    id: 'ow-3',
    type: 'one-word',
    subject: 'Operating Systems',
    clue: 'A situation where two or more concurrent processes compete to modify shared data, leading to non-deterministic outcome depending on thread timing.',
    acceptableAnswers: ['race condition', 'race conditions', 'race-condition'],
    hint: 'Two words: Starts with "Race".',
    explanation: 'A Race Condition occurs when the correct execution of a program depends on the relative timing or interleaving of threads.',
    citation: 'Silberschatz: OS Concepts, Ch 6.1',
    drops: 10
  },
  {
    id: 'ow-4',
    type: 'one-word',
    subject: 'Ecology & Green AI',
    clue: 'The biological green pigment in plant chloroplasts that absorbs sunlight during photosynthesis to synthesize glucose and oxygen.',
    acceptableAnswers: ['chlorophyll', 'chlorophyll a', 'chlorophyll b'],
    hint: 'Starts with "Chloro".',
    explanation: 'Chlorophyll absorbs blue and red wavelengths of light while reflecting green light, powering cellular photo-phosphorylation.',
    citation: 'Campbell Biology 11th Ed, Ch 10',
    drops: 10
  }
];

const TRY_BEFORE_AI_QUESTIONS: TryBeforeAIQuestion[] = [
  {
    id: 'tba-1',
    type: 'try-before-ai',
    subject: 'Computer Networks',
    prompt: 'Explain the TCP 3-Way Handshake step-by-step. Include the flag combinations (SYN, SYN-ACK, ACK) and explain why a 3-way handshake is necessary instead of a 2-way handshake.',
    marks: 5,
    idealAnswer: `The TCP 3-Way Handshake establishes a reliable, full-duplex transmission control connection through three distinct steps:

1. Step 1 (SYN from Client): The client sends a TCP segment with the SYN flag set (SYN=1) and an initial sequence number (e.g., ISN_c = X) to request connection initialization.
2. Step 2 (SYN-ACK from Server): The server receives the request and acknowledges it by sending SYN=1 and ACK=1. It sets Acknowledgment Number = X + 1 and chooses its own initial sequence number ISN_s = Y.
3. Step 3 (ACK from Client): The client sends ACK=1 with Acknowledgment Number = Y + 1. The connection is now ESTABLISHED and data payload can be transmitted.

Why 3-way is required over 2-way:
A 2-way handshake cannot guarantee bidirectional synchronization or prevent duplicate delayed SYNs from previous terminated sessions from causing half-open ghost connections on the server.`,
    requiredKeyConcepts: [
      {
        name: 'Step 1: Client SYN & Initial Sequence Number (ISN)',
        keywords: ['syn', 'client', 'sequence number', 'isn', 'initial sequence'],
        importance: 'Critical'
      },
      {
        name: 'Step 2: Server SYN-ACK response with (X+1, Y)',
        keywords: ['syn-ack', 'syn/ack', 'syn and ack', 'ack=1', 'server response'],
        importance: 'Critical'
      },
      {
        name: 'Step 3: Client final ACK confirmation',
        keywords: ['client ack', 'final ack', 'established', 'ack=y+1', 'acknowledgment'],
        importance: 'Critical'
      },
      {
        name: 'Justification: Prevent duplicate delayed packets & ensure bidirectional state',
        keywords: ['delayed', 'duplicate', '2-way', 'half-open', 'bidirectional', 'ghost', 'prevent'],
        importance: 'High-Yield'
      }
    ],
    citation: 'RFC 793 Transmission Control Protocol Specification & Kurose Ross Ch 3.5',
    drops: 25
  },
  {
    id: 'tba-2',
    type: 'try-before-ai',
    subject: 'Machine Learning',
    prompt: 'Define Overfitting in Machine Learning. List two distinct regularization techniques used to combat overfitting in deep neural networks, explaining how each technique works.',
    marks: 5,
    idealAnswer: `Overfitting occurs when a machine learning model learns the training data, including noise and specific random fluctuations, too closely, resulting in high training accuracy but poor generalization performance on unseen test/validation data (high variance).

Techniques to combat overfitting:
1. L2 Regularization (Weight Decay): Adds a penalty term proportional to the squared magnitude of the model weights (λ/2 * ||w||²) to the loss function. This discourages excessively large weights and enforces smoother decision boundaries.
2. Dropout: During training, randomly deactivates a fraction p of neurons in hidden layers at each forward pass. This forces neurons to learn robust features without relying on co-adaptations with neighboring neurons.
3. Early Stopping / Data Augmentation: Halts training when validation loss stops improving, or synthetically expands dataset diversity.`,
    requiredKeyConcepts: [
      {
        name: 'Definition of Overfitting (High variance / poor test generalization)',
        keywords: ['overfitting', 'generalization', 'test data', 'noise', 'variance', 'unseen'],
        importance: 'Critical'
      },
      {
        name: 'Regularization Technique 1 (L2 / Weight Decay / L1)',
        keywords: ['l2', 'l1', 'weight decay', 'penalty', 'regularization', 'norm'],
        importance: 'Critical'
      },
      {
        name: 'Regularization Technique 2 (Dropout / Early Stopping / Data Augmentation)',
        keywords: ['dropout', 'early stopping', 'augmentation', 'co-adaptation', 'neurons'],
        importance: 'Critical'
      },
      {
        name: 'Mechanism Explanation (Weight restriction or ensemble sub-networks)',
        keywords: ['penalty', 'smooth', 'randomly deactivates', 'validation loss', 'sub-networks'],
        importance: 'High-Yield'
      }
    ],
    citation: 'Goodfellow et al.: Deep Learning, Chapter 7 (Regularization)',
    drops: 25
  },
  {
    id: 'tba-3',
    type: 'try-before-ai',
    subject: 'Operating Systems',
    prompt: 'What are the four necessary Coffman conditions for a Deadlock in Operating Systems? Name all four and briefly explain each.',
    marks: 5,
    idealAnswer: `A deadlock can occur if and only if the following four Coffman conditions hold simultaneously in a concurrent system:

1. Mutual Exclusion: At least one resource must be held in a non-shareable mode (only one process can use the resource at any given time).
2. Hold and Wait: A process must be currently holding at least one resource while waiting to acquire additional resources held by other processes.
3. No Preemption: Resources cannot be forcibly preempted from a process; a resource can only be released voluntarily by the holding process after completing its task.
4. Circular Wait: A closed chain of processes exists such that P0 is waiting for a resource held by P1, P1 is waiting for P2, ..., and Pn is waiting for a resource held by P0.`,
    requiredKeyConcepts: [
      {
        name: 'Mutual Exclusion (Non-shareable resource)',
        keywords: ['mutual exclusion', 'non-shareable', 'one process at a time', 'exclusive'],
        importance: 'Critical'
      },
      {
        name: 'Hold and Wait (Holding resource while waiting for more)',
        keywords: ['hold and wait', 'holding', 'waiting for', 'acquiring additional'],
        importance: 'Critical'
      },
      {
        name: 'No Preemption (Cannot be forcibly taken away)',
        keywords: ['no preemption', 'non-preemptive', 'cannot be preempted', 'voluntarily released'],
        importance: 'Critical'
      },
      {
        name: 'Circular Wait (Closed chain of dependencies)',
        keywords: ['circular wait', 'cycle', 'closed chain', 'circular chain'],
        importance: 'Critical'
      }
    ],
    citation: "Coffman, Elphick & Arefi (1971) & Silberschatz OS Concepts Ch 8.2",
    drops: 25
  }
];

export const LearnAndPracticeSection: React.FC = () => {
  // Navigation & Category state
  const [selectedType, setSelectedType] = useState<QuizType>('mcq');
  const [selectedSubject, setSelectedSubject] = useState<string>('All Topics');
  
  // Progress & Telemetry State
  const [accuracyScore, setAccuracyScore] = useState<number>(94.2);
  const [topicsMastered, setTopicsMastered] = useState<number>(18);
  const [learningStreak, setLearningStreak] = useState<number>(7);
  const [todayCompleted, setTodayCompleted] = useState<number>(12);
  const [todayGoal] = useState<number>(15);
  const [ecoDrops, setEcoDrops] = useState<number>(3840);
  const [treeGrowthLevel, setTreeGrowthLevel] = useState<number>(4);
  const [treeGrowthPercent, setTreeGrowthPercent] = useState<number>(72);

  // Question Indices
  const [mcqIndex, setMcqIndex] = useState<number>(0);
  const [mcqSelected, setMcqSelected] = useState<number | null>(null);
  const [mcqSubmitted, setMcqSubmitted] = useState<boolean>(false);

  const [tfIndex, setTfIndex] = useState<number>(0);
  const [tfSelected, setTfSelected] = useState<boolean | null>(null);
  const [tfSubmitted, setTfSubmitted] = useState<boolean>(false);

  const [fbIndex, setFbIndex] = useState<number>(0);
  const [fbAnswer, setFbAnswer] = useState<string>('');
  const [fbSubmitted, setFbSubmitted] = useState<boolean>(false);
  const [fbIsCorrect, setFbIsCorrect] = useState<boolean>(false);

  const [fcIndex, setFcIndex] = useState<number>(0);
  const [fcIsFlipped, setFcIsFlipped] = useState<boolean>(false);

  const [owIndex, setOwIndex] = useState<number>(0);
  const [owAnswer, setOwAnswer] = useState<string>('');
  const [owSubmitted, setOwSubmitted] = useState<boolean>(false);
  const [owIsCorrect, setOwIsCorrect] = useState<boolean>(false);

  // Try Before AI State
  const [tbaIndex, setTbaIndex] = useState<number>(0);
  const [studentWrittenAnswer, setStudentWrittenAnswer] = useState<string>('');
  const [tbaSubmitted, setTbaSubmitted] = useState<boolean>(false);
  const [tbaEvaluating, setTbaEvaluating] = useState<boolean>(false);
  const [tbaEvaluationResult, setTbaEvaluationResult] = useState<{
    score: number;
    grade: string;
    coveredConcepts: string[];
    missingConcepts: { name: string; importance: string; advice: string }[];
    feedbackSummary: string;
  } | null>(null);

  // Celebration state
  const [isCelebrating, setIsCelebrating] = useState<boolean>(false);
  const [celebrationMessage, setCelebrationMessage] = useState<string>('');
  const [leafParticles, setLeafParticles] = useState<{ id: number; x: number; y: number; rotate: number; scale: number }[]>([]);

  // Trigger celebration leaf burst & tree growth
  const triggerCelebration = (dropsEarned: number, customMessage: string) => {
    setIsCelebrating(true);
    setCelebrationMessage(`+${dropsEarned} Eco Drops Earned! ${customMessage}`);
    setEcoDrops((prev) => prev + dropsEarned);
    
    // Grow tree slightly
    setTreeGrowthPercent((prev) => {
      const next = prev + 8;
      if (next >= 100) {
        setTreeGrowthLevel((lvl) => Math.min(lvl + 1, 5));
        return next - 100;
      }
      return next;
    });

    // Generate leaf particles
    const particles = Array.from({ length: 14 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 400,
      y: -Math.random() * 300 - 50,
      rotate: Math.random() * 360,
      scale: 0.7 + Math.random() * 0.6
    }));
    setLeafParticles(particles);

    // Update daily progress
    setTodayCompleted((prev) => prev + 1);

    setTimeout(() => {
      setIsCelebrating(false);
      setLeafParticles([]);
    }, 3500);
  };

  // Filter questions by subject
  const currentMcqList = selectedSubject === 'All Topics'
    ? MCQ_QUESTIONS
    : MCQ_QUESTIONS.filter((q) => q.subject === selectedSubject);
  const currentMcq = currentMcqList[mcqIndex % currentMcqList.length] || MCQ_QUESTIONS[0];

  const currentTfList = selectedSubject === 'All Topics'
    ? TRUE_FALSE_QUESTIONS
    : TRUE_FALSE_QUESTIONS.filter((q) => q.subject === selectedSubject);
  const currentTf = currentTfList[tfIndex % currentTfList.length] || TRUE_FALSE_QUESTIONS[0];

  const currentFbList = selectedSubject === 'All Topics'
    ? FILL_BLANKS_QUESTIONS
    : FILL_BLANKS_QUESTIONS.filter((q) => q.subject === selectedSubject);
  const currentFb = currentFbList[fbIndex % currentFbList.length] || FILL_BLANKS_QUESTIONS[0];

  const currentFcList = selectedSubject === 'All Topics'
    ? FLASHCARDS_LIST
    : FLASHCARDS_LIST.filter((q) => q.subject === selectedSubject);
  const currentFc = currentFcList[fcIndex % currentFcList.length] || FLASHCARDS_LIST[0];

  const currentOwList = selectedSubject === 'All Topics'
    ? ONE_WORD_QUESTIONS
    : ONE_WORD_QUESTIONS.filter((q) => q.subject === selectedSubject);
  const currentOw = currentOwList[owIndex % currentOwList.length] || ONE_WORD_QUESTIONS[0];

  const currentTbaList = selectedSubject === 'All Topics'
    ? TRY_BEFORE_AI_QUESTIONS
    : TRY_BEFORE_AI_QUESTIONS.filter((q) => q.subject === selectedSubject);
  const currentTba = currentTbaList[tbaIndex % currentTbaList.length] || TRY_BEFORE_AI_QUESTIONS[0];

  // Evaluate Student Written Answer vs Ideal Answer in "Try Before AI"
  const handleEvaluateStudentAnswer = () => {
    if (!studentWrittenAnswer.trim()) return;
    setTbaEvaluating(true);

    setTimeout(() => {
      const lower = studentWrittenAnswer.toLowerCase();
      const covered: string[] = [];
      const missing: { name: string; importance: string; advice: string }[] = [];

      currentTba.requiredKeyConcepts.forEach((concept) => {
        const found = concept.keywords.some((kw) => lower.includes(kw.toLowerCase()));
        if (found) {
          covered.push(concept.name);
        } else {
          missing.push({
            name: concept.name,
            importance: concept.importance,
            advice: `Consider including keywords such as "${concept.keywords.slice(0, 3).join(', ')}" to demonstrate complete syllabus mastery.`
          });
        }
      });

      const conceptScore = (covered.length / currentTba.requiredKeyConcepts.length) * 100;
      // Word length depth heuristic
      const depthBonus = Math.min(studentWrittenAnswer.split(/\s+/).length > 25 ? 10 : 0, 10);
      const finalScore = Math.min(Math.round(conceptScore * 0.9 + depthBonus), 100);

      let grade = 'Excellent (A+)';
      if (finalScore < 50) grade = 'Needs Review (C)';
      else if (finalScore < 75) grade = 'Good Effort (B)';
      else if (finalScore < 90) grade = 'Very Good (A)';

      const result = {
        score: finalScore,
        grade,
        coveredConcepts: covered,
        missingConcepts: missing,
        feedbackSummary: finalScore >= 80
          ? 'Exceptional effort! You accurately recalled the primary mechanics before reviewing the AI synthesis.'
          : 'Good start. You captured parts of the foundational idea, but missed key technical steps needed for maximum exam marks.'
      };

      setTbaEvaluationResult(result);
      setTbaEvaluating(false);
      setTbaSubmitted(true);

      if (finalScore >= 60) {
        triggerCelebration(currentTba.drops, 'Syllabus mastery verified!');
      }
    }, 900);
  };

  return (
    <section id="learn-practice-section" className="py-16 sm:py-20 relative overflow-hidden">
      
      {/* Background Biophilic Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-br from-emerald-100/40 via-teal-50/30 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Floating Celebration Particles */}
      {isCelebrating && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
          {leafParticles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 1, x: 0, y: 0, scale: 0.5, rotate: 0 }}
              animate={{
                opacity: [1, 1, 0],
                x: p.x,
                y: p.y,
                scale: p.scale,
                rotate: p.rotate
              }}
              transition={{ duration: 2.2, ease: 'easeOut' }}
              className="absolute text-emerald-500 drop-shadow-md"
            >
              <Leaf className="w-8 h-8 fill-emerald-400" />
            </motion.div>
          ))}

          {/* Celebration Toast Center Screen */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="px-6 py-4 rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white border-2 border-emerald-400/80 shadow-2xl backdrop-blur-xl flex items-center gap-3.5 z-50 max-w-md mx-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-400 text-emerald-950 flex items-center justify-center font-black shrink-0 shadow-lg">
              <Trees className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-300">
                  Active Recall Mastered!
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/40 font-bold">
                  Tree Growth +8%
                </span>
              </div>
              <p className="text-xs font-bold text-white mt-0.5">
                {celebrationMessage}
              </p>
            </div>
          </motion.div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* ======================================================= */}
        {/* 1. SECTION HEADER */}
        {/* ======================================================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-emerald-100 pb-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-300/80 text-emerald-900 text-xs font-black shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
              <span>Step 9: Learn & Practice Suite</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-emerald-700 font-semibold">Active Recall & Exam Mastery</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 font-['Outfit',sans-serif]">
              Learn & Practice <span className="text-emerald-600">Smart Quizzes</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Strengthen cognitive retention with 5 interactive quiz archetypes and the signature <strong>"Try Before AI"</strong> challenge. Every correct recall plants trees in your student bio-reserve.
            </p>
          </div>

          {/* Subject Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200 shadow-2xs">
            {SUBJECT_LIST.map((subj) => (
              <button
                key={subj}
                onClick={() => {
                  setSelectedSubject(subj);
                  setMcqIndex(0);
                  setTfIndex(0);
                  setFbIndex(0);
                  setFcIndex(0);
                  setOwIndex(0);
                  setTbaIndex(0);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedSubject === subj
                    ? 'bg-emerald-600 text-white shadow-sm font-black'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>

        {/* ======================================================= */}
        {/* 2. PROGRESS & TELEMETRY STRIP */}
        {/* ======================================================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Stat 1: Accuracy */}
          <div className="p-5 rounded-3xl bg-white border border-emerald-100 shadow-xl shadow-emerald-950/5 flex items-center justify-between group hover:border-emerald-300 transition-all">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Recall Accuracy
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit',sans-serif]">
                  {accuracyScore}%
                </span>
                <span className="text-xs font-bold text-emerald-600">
                  ↑ 3.4%
                </span>
              </div>
              <span className="text-[11px] text-slate-500 mt-0.5 block">
                Across 58 active recall cycles
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Target className="w-6 h-6" />
            </div>
          </div>

          {/* Stat 2: Topics Mastered */}
          <div className="p-5 rounded-3xl bg-white border border-emerald-100 shadow-xl shadow-emerald-950/5 flex items-center justify-between group hover:border-teal-300 transition-all">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Topics Mastered
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-2xl sm:text-3xl font-black text-teal-700 font-['Outfit',sans-serif]">
                  {topicsMastered} <span className="text-sm text-slate-400 font-medium">/ 24</span>
                </span>
                <span className="text-xs font-bold text-teal-600">
                  75%
                </span>
              </div>
              <span className="text-[11px] text-slate-500 mt-0.5 block">
                Syllabus chapters fully verified
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
          </div>

          {/* Stat 3: Learning Streak */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-white border border-amber-200/80 shadow-xl shadow-amber-950/5 flex items-center justify-between group hover:border-amber-400 transition-all">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
                Learning Streak
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-2xl sm:text-3xl font-black text-amber-900 font-['Outfit',sans-serif]">
                  {learningStreak} Days
                </span>
                <span className="text-xs font-black text-amber-600">
                  🔥 Active
                </span>
              </div>
              <span className="text-[11px] text-amber-800/80 mt-0.5 block">
                Daily goal unlocked each morning
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Flame className="w-6 h-6 animate-pulse" />
            </div>
          </div>

          {/* Stat 4: Today's Progress & Tree Growth */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 text-white border border-emerald-500/40 shadow-xl flex items-center justify-between group">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                  Today&apos;s Goal: {todayCompleted}/{todayGoal}
                </span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-400/20 text-emerald-300 font-bold border border-emerald-400/30">
                  Lvl {treeGrowthLevel} Tree
                </span>
              </div>
              <div className="w-36 bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-emerald-400 to-teal-300 h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((todayCompleted / todayGoal) * 100, 100)}%` }}
                />
              </div>
              <div className="flex items-center gap-2 text-[11px] text-emerald-200/90 font-medium">
                <Droplet className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
                <span>{ecoDrops} Eco Drops</span>
              </div>
            </div>

            {/* Tree Growth Icon Graphic */}
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 flex items-center justify-center shrink-0">
              <Trees className="w-6 h-6 text-emerald-400 animate-pulse" />
            </div>
          </div>

        </div>

        {/* ======================================================= */}
        {/* 3. QUIZ TYPE SELECTOR TABS */}
        {/* ======================================================= */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-100/80 border border-slate-200 shadow-inner overflow-x-auto">
          {[
            { id: 'try-before-ai', label: 'Try Before AI ⭐', icon: Brain, badge: 'Signature' },
            { id: 'mcq', label: 'Multiple Choice (MCQ)', icon: HelpCircle },
            { id: 'true-false', label: 'True / False', icon: CheckCircle2 },
            { id: 'fill-blanks', label: 'Fill in the Blanks', icon: PenTool },
            { id: 'flashcards', label: 'Flashcards 3D', icon: Layers },
            { id: 'one-word', label: 'One Word Questions', icon: Zap },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = selectedType === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedType(tab.id as QuizType)}
                className={`px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md font-black ring-2 ring-emerald-600/30'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-black uppercase ${
                    isActive ? 'bg-white text-emerald-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ======================================================= */}
        {/* 4. ACTIVE QUIZ PLAYGROUND CANVAS */}
        {/* ======================================================= */}
        <div className="bg-white rounded-3xl border border-emerald-100 shadow-2xl p-6 sm:p-8 lg:p-10 relative">

          {/* ======================================================= */}
          {/* MODE A: TRY BEFORE AI (SIGNATURE COGNITIVE CHALLENGE) */}
          {/* ======================================================= */}
          {selectedType === 'try-before-ai' && (
            <div className="space-y-6">
              
              {/* Header Banner */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white border border-emerald-500/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-emerald-400" />
                    <h3 className="text-base sm:text-lg font-black font-['Outfit',sans-serif] text-white">
                      Try Before AI Challenge
                    </h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400 text-emerald-950 font-black">
                      +{currentTba.drops} ECO DROPS
                    </span>
                  </div>
                  <p className="text-xs text-emerald-200/80">
                    Formulate your answer first without AI crutches. EcoRAG will analyze your response, score concept recall, and highlight missing syllabus points.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-slate-400">Question {tbaIndex + 1} of {currentTbaList.length}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setTbaIndex((prev) => (prev > 0 ? prev - 1 : currentTbaList.length - 1));
                        setTbaSubmitted(false);
                        setTbaEvaluationResult(null);
                        setStudentWrittenAnswer('');
                      }}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setTbaIndex((prev) => (prev + 1) % currentTbaList.length);
                        setTbaSubmitted(false);
                        setTbaEvaluationResult(null);
                        setStudentWrittenAnswer('');
                      }}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Question Card */}
              <div className="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                    {currentTba.subject} • {currentTba.marks} Marks Exam Question
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    Citation: {currentTba.citation.split('&')[0]}
                  </span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  {currentTba.prompt}
                </h4>
              </div>

              {/* Student Writing Area */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <PenTool className="w-3.5 h-3.5 text-emerald-600" />
                    Your Written Answer (Recall step-by-step from memory):
                  </label>
                  <span className="text-xs text-slate-400">
                    {studentWrittenAnswer.trim().split(/\s+/).filter(Boolean).length} words
                  </span>
                </div>

                <textarea
                  value={studentWrittenAnswer}
                  onChange={(e) => setStudentWrittenAnswer(e.target.value)}
                  disabled={tbaSubmitted || tbaEvaluating}
                  rows={6}
                  placeholder="Type your exam response here... e.g. Step 1 involves the client sending a SYN packet with sequence number X. Then the server acknowledges with SYN-ACK..."
                  className="w-full p-4 rounded-2xl border border-slate-300 focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/20 text-sm text-slate-900 bg-white placeholder:text-slate-400 outline-none leading-relaxed transition-all shadow-inner"
                />

                {!tbaSubmitted ? (
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => {
                        // Quick fill for demo / testing convenience
                        setStudentWrittenAnswer(
                          `In step 1, client sends SYN with sequence number X. In step 2, server responds with SYN-ACK and acknowledges X+1 while generating its own sequence number Y. In step 3, client acknowledges with ACK = Y+1. This is needed because a 2-way handshake cannot prevent duplicate delayed packets.`
                        );
                      }}
                      className="text-xs text-emerald-700 hover:text-emerald-900 font-bold underline cursor-pointer"
                    >
                      Fill Sample Student Answer
                    </button>

                    <button
                      onClick={handleEvaluateStudentAnswer}
                      disabled={!studentWrittenAnswer.trim() || tbaEvaluating}
                      className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-black flex items-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer transition-all"
                    >
                      {tbaEvaluating ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>EcoRAG Semantic Evaluation in progress...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Compare With EcoRAG Ideal Answer</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => {
                        setTbaSubmitted(false);
                        setTbaEvaluationResult(null);
                        setStudentWrittenAnswer('');
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Try Another Answer</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Evaluation Report Breakdown */}
              {tbaEvaluationResult && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 border border-emerald-400/50 shadow-2xl space-y-6"
                >
                  {/* Score Ribbon */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 flex flex-col items-center justify-center font-black shadow-lg">
                        <span className="text-xl leading-none">{tbaEvaluationResult.score}%</span>
                        <span className="text-[9px] uppercase tracking-wider font-extrabold mt-0.5">SCORE</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-base font-black text-white font-['Outfit',sans-serif]">
                            Grade: {tbaEvaluationResult.grade}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-400/30">
                            Verified by EcoRAG
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1">
                          {tbaEvaluationResult.feedbackSummary}
                        </p>
                      </div>
                    </div>

                    <div className="text-right sm:border-l sm:border-slate-800 sm:pl-6">
                      <span className="text-xs text-slate-400 block">Reward Awarded</span>
                      <span className="text-lg font-black text-emerald-400 flex items-center gap-1.5 justify-end">
                        +{currentTba.drops} Eco Drops <Droplet className="w-4 h-4 fill-emerald-400" />
                      </span>
                    </div>
                  </div>

                  {/* Concept Coverage Analysis */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Covered Concepts */}
                    <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-2.5">
                      <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        Concepts Mastered ({tbaEvaluationResult.coveredConcepts.length})
                      </span>
                      {tbaEvaluationResult.coveredConcepts.length === 0 ? (
                        <p className="text-xs text-slate-400">None detected in the current attempt.</p>
                      ) : (
                        <ul className="space-y-1.5 text-xs text-slate-200">
                          {tbaEvaluationResult.coveredConcepts.map((c, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-emerald-400 font-bold">✓</span>
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Missing Concepts */}
                    <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 space-y-2.5">
                      <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-amber-400" />
                        Missing Syllabus Points ({tbaEvaluationResult.missingConcepts.length})
                      </span>
                      {tbaEvaluationResult.missingConcepts.length === 0 ? (
                        <p className="text-xs text-emerald-300">Flawless! All key syllabus points were covered.</p>
                      ) : (
                        <ul className="space-y-2 text-xs text-slate-300">
                          {tbaEvaluationResult.missingConcepts.map((m, i) => (
                            <li key={i} className="space-y-0.5">
                              <div className="flex items-center gap-1.5 font-bold text-amber-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                                <span>{m.name}</span>
                                <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300">
                                  {m.importance}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-400 pl-3">{m.advice}</p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                  </div>

                  {/* Ideal Syllabus Answer Comparison */}
                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4" /> EcoRAG Ideal Exam Model Answer
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {currentTba.citation}
                      </span>
                    </div>
                    <pre className="text-xs text-slate-300 font-sans whitespace-pre-wrap leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                      {currentTba.idealAnswer}
                    </pre>
                  </div>
                </motion.div>
              )}

            </div>
          )}

          {/* ======================================================= */}
          {/* MODE B: MULTIPLE CHOICE QUESTIONS (MCQ) */}
          {/* ======================================================= */}
          {selectedType === 'mcq' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">
                    {currentMcq.subject}
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    Question {mcqIndex + 1} of {currentMcqList.length}
                  </span>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold">
                  +{currentMcq.drops} Drops on Correct
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
                {currentMcq.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {currentMcq.options.map((option, idx) => {
                  const isSelected = mcqSelected === idx;
                  const isCorrect = idx === currentMcq.correctIndex;
                  
                  let btnStyle = 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800';
                  if (mcqSubmitted) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold ring-2 ring-emerald-500/20';
                    } else if (isSelected && !isCorrect) {
                      btnStyle = 'bg-rose-50 border-rose-400 text-rose-950 font-semibold';
                    } else {
                      btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                    }
                  } else if (isSelected) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-md';
                  }

                  return (
                    <button
                      key={idx}
                      disabled={mcqSubmitted}
                      onClick={() => setMcqSelected(idx)}
                      className={`p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all duration-200 flex items-start gap-3 cursor-pointer ${btnStyle}`}
                    >
                      <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                        mcqSubmitted && isCorrect
                          ? 'bg-emerald-500 text-white'
                          : isSelected
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="leading-snug pt-0.5">{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Action / Feedback Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
                {!mcqSubmitted ? (
                  <div className="flex items-center gap-3 w-full justify-between sm:justify-end">
                    <span className="text-xs text-slate-400">Select an option and submit</span>
                    <button
                      disabled={mcqSelected === null}
                      onClick={() => {
                        setMcqSubmitted(true);
                        if (mcqSelected === currentMcq.correctIndex) {
                          triggerCelebration(currentMcq.drops, 'Flawless recall!');
                        }
                      }}
                      className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-black shadow-md cursor-pointer transition-all"
                    >
                      Submit Answer
                    </button>
                  </div>
                ) : (
                  <div className="w-full space-y-4">
                    <div className={`p-4 rounded-2xl border ${
                      mcqSelected === currentMcq.correctIndex
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}>
                      <div className="flex items-center gap-2 font-bold text-xs">
                        {mcqSelected === currentMcq.correctIndex ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Correct! Outstanding understanding.</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-rose-600" />
                            <span>Incorrect. Here is the verified explanation:</span>
                          </>
                        )}
                      </div>
                      <p className="text-xs mt-1.5 leading-relaxed text-slate-700">
                        {currentMcq.explanation}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-2 font-mono">
                        📖 Citation: {currentMcq.citation}
                      </p>
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={() => {
                          setMcqIndex((prev) => (prev + 1) % currentMcqList.length);
                          setMcqSelected(null);
                          setMcqSubmitted(false);
                        }}
                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-md"
                      >
                        <span>Next Question</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* ======================================================= */}
          {/* MODE C: TRUE / FALSE */}
          {/* ======================================================= */}
          {selectedType === 'true-false' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">
                    {currentTf.subject}
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    Statement {tfIndex + 1} of {currentTfList.length}
                  </span>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold">
                  +{currentTf.drops} Eco Drops
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Determine if the following academic statement is True or False:
                </span>
                <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  "{currentTf.statement}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  disabled={tfSubmitted}
                  onClick={() => setTfSelected(true)}
                  className={`p-6 rounded-2xl border text-center transition-all cursor-pointer ${
                    tfSelected === true
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-black shadow-md ring-2 ring-emerald-500/20'
                      : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                  <span className="text-base font-black">TRUE</span>
                </button>

                <button
                  disabled={tfSubmitted}
                  onClick={() => setTfSelected(false)}
                  className={`p-6 rounded-2xl border text-center transition-all cursor-pointer ${
                    tfSelected === false
                      ? 'bg-rose-50 border-rose-500 text-rose-950 font-black shadow-md ring-2 ring-rose-500/20'
                      : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <XCircle className="w-6 h-6 text-rose-600 mx-auto mb-2" />
                  <span className="text-base font-black">FALSE</span>
                </button>
              </div>

              {/* Submit & Explanation */}
              <div className="pt-4 border-t border-slate-100">
                {!tfSubmitted ? (
                  <div className="flex justify-end">
                    <button
                      disabled={tfSelected === null}
                      onClick={() => {
                        setTfSubmitted(true);
                        if (tfSelected === currentTf.isTrue) {
                          triggerCelebration(currentTf.drops, 'Statement verified accurately!');
                        }
                      }}
                      className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-black shadow-md cursor-pointer transition-all"
                    >
                      Check Truth Value
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className={`p-4 rounded-2xl border ${
                      tfSelected === currentTf.isTrue
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}>
                      <div className="flex items-center gap-2 font-bold text-xs">
                        {tfSelected === currentTf.isTrue ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600" />
                        )}
                        <span>{tfSelected === currentTf.isTrue ? 'Correct!' : 'Incorrect.'}</span>
                      </div>
                      <p className="text-xs mt-1.5 leading-relaxed text-slate-700">
                        {currentTf.explanation}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-2 font-mono">
                        📖 {currentTf.citation}
                      </p>
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={() => {
                          setTfIndex((prev) => (prev + 1) % currentTfList.length);
                          setTfSelected(null);
                          setTfSubmitted(false);
                        }}
                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md"
                      >
                        <span>Next Statement</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* ======================================================= */}
          {/* MODE D: FILL IN THE BLANKS */}
          {/* ======================================================= */}
          {selectedType === 'fill-blanks' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">
                    {currentFb.subject}
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    Challenge {fbIndex + 1} of {currentFbList.length}
                  </span>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold">
                  +{currentFb.drops} Eco Drops
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200">
                <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  {currentFb.sentence}
                </p>
                <p className="text-xs text-slate-500 mt-3">
                  💡 Hint: {currentFb.hint}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={fbAnswer}
                  onChange={(e) => setFbAnswer(e.target.value)}
                  disabled={fbSubmitted}
                  placeholder="Type missing term here..."
                  className="flex-1 p-3.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm text-slate-900 outline-none"
                />

                {!fbSubmitted ? (
                  <button
                    disabled={!fbAnswer.trim()}
                    onClick={() => {
                      const clean = fbAnswer.trim().toLowerCase();
                      const isMatch = currentFb.acceptableAnswers.some((a) => a.toLowerCase() === clean);
                      setFbIsCorrect(isMatch);
                      setFbSubmitted(true);
                      if (isMatch) {
                        triggerCelebration(currentFb.drops, 'Term accurately recalled!');
                      }
                    }}
                    className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-black cursor-pointer shadow-md"
                  >
                    Check Blank
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setFbIndex((prev) => (prev + 1) % currentFbList.length);
                      setFbAnswer('');
                      setFbSubmitted(false);
                    }}
                    className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <span>Next Blank</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {fbSubmitted && (
                <div className={`p-4 rounded-2xl border ${
                  fbIsCorrect
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}>
                  <p className="text-xs font-bold">
                    {fbIsCorrect ? '✓ Exact Term Match!' : `✗ Expected Answer: "${currentFb.acceptableAnswers[0]}"`}
                  </p>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                    {currentFb.explanation}
                  </p>
                </div>
              )}

            </div>
          )}

          {/* ======================================================= */}
          {/* MODE E: FLASHCARDS 3D */}
          {/* ======================================================= */}
          {selectedType === 'flashcards' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">
                    {currentFc.subject}
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    Flashcard {fcIndex + 1} of {currentFcList.length}
                  </span>
                </div>
                <button
                  onClick={() => setFcIsFlipped(!fcIsFlipped)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Click Card to Flip</span>
                </button>
              </div>

              {/* Interactive Flipping Card Container */}
              <div
                onClick={() => setFcIsFlipped(!fcIsFlipped)}
                className="cursor-pointer min-h-[300px] sm:min-h-[320px] rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white border-2 border-emerald-500/40 shadow-2xl flex flex-col justify-between transition-all duration-300 hover:border-emerald-400 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Layers className="w-32 h-32 text-emerald-400" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                      {fcIsFlipped ? 'CARD REVERSE (DETAILED SYNTHESIS)' : currentFc.subtitle}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 font-bold border border-emerald-400/30">
                      {fcIsFlipped ? 'Answer View' : 'Question View'}
                    </span>
                  </div>

                  {!fcIsFlipped ? (
                    <div className="space-y-4 pt-6">
                      <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white font-['Outfit',sans-serif]">
                        {currentFc.front}
                      </h3>
                      <p className="text-xs text-slate-400">
                        Try to explain this concept in your own words before flipping the card.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <pre className="text-xs sm:text-sm text-emerald-100 font-sans whitespace-pre-wrap leading-relaxed">
                        {currentFc.back}
                      </pre>
                      <div className="space-y-1.5 pt-2 border-t border-white/10">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                          High-Yield Key Takeaways:
                        </span>
                        <ul className="space-y-1 text-xs text-slate-300">
                          {currentFc.keyPoints.map((kp, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="text-emerald-400">•</span>
                              <span>{kp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-white/10 mt-6">
                  <span>📖 {currentFc.citation}</span>
                  <span className="text-emerald-300 font-bold">Flip for details ↻</span>
                </div>
              </div>

              {/* Card Controls */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => {
                    setFcIndex((prev) => (prev > 0 ? prev - 1 : currentFcList.length - 1));
                    setFcIsFlipped(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      triggerCelebration(currentFc.drops, 'Flashcard mastered!');
                      setFcIndex((prev) => (prev + 1) % currentFcList.length);
                      setFcIsFlipped(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>I Got This Right (+{currentFc.drops} 💧)</span>
                  </button>

                  <button
                    onClick={() => {
                      setFcIndex((prev) => (prev + 1) % currentFcList.length);
                      setFcIsFlipped(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shadow-md"
                  >
                    <span>Next Card</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* ======================================================= */}
          {/* MODE F: ONE WORD QUESTIONS */}
          {/* ======================================================= */}
          {selectedType === 'one-word' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">
                    {currentOw.subject}
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    Question {owIndex + 1} of {currentOwList.length}
                  </span>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold">
                  +{currentOw.drops} Eco Drops
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200">
                <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block mb-2">
                  Technical Concept Clue:
                </span>
                <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  "{currentOw.clue}"
                </p>
                <p className="text-xs text-slate-500 mt-3">
                  💡 Hint: {currentOw.hint}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={owAnswer}
                  onChange={(e) => setOwAnswer(e.target.value)}
                  disabled={owSubmitted}
                  placeholder="Enter exact technical term/acronym..."
                  className="flex-1 p-3.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-sm text-slate-900 outline-none"
                />

                {!owSubmitted ? (
                  <button
                    disabled={!owAnswer.trim()}
                    onClick={() => {
                      const clean = owAnswer.trim().toLowerCase();
                      const isMatch = currentOw.acceptableAnswers.some((a) => a.toLowerCase() === clean);
                      setOwIsCorrect(isMatch);
                      setOwSubmitted(true);
                      if (isMatch) {
                        triggerCelebration(currentOw.drops, 'Technical terminology verified!');
                      }
                    }}
                    className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-black cursor-pointer shadow-md"
                  >
                    Submit Word
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setOwIndex((prev) => (prev + 1) % currentOwList.length);
                      setOwAnswer('');
                      setOwSubmitted(false);
                    }}
                    className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <span>Next Term</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {owSubmitted && (
                <div className={`p-4 rounded-2xl border ${
                  owIsCorrect
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}>
                  <p className="text-xs font-bold">
                    {owIsCorrect ? '✓ Exact Term Verified!' : `✗ Correct Term: "${currentOw.acceptableAnswers[0].toUpperCase()}"`}
                  </p>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                    {currentOw.explanation}
                  </p>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
