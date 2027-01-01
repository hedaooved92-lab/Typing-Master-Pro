(() => {
  // src/data/passages.ts
  var BUILTIN_PASSAGES = [
    // ===================== ENGLISH (EASY / BEGINNER) =====================
    {
      id: "en-easy-1",
      title: "Morning Routine & Focus",
      language: "english",
      difficulty: "easy",
      level: "beginner",
      category: "Everyday",
      text: "The sun rises gently over the quiet town as birds begin to sing in the tall trees. A fresh cup of warm tea sits on the wooden desk beside an open notebook. Calm focus helps every single keystroke land cleanly and smoothly."
    },
    {
      id: "en-easy-2",
      title: "The Rhythm of Practice",
      language: "english",
      difficulty: "easy",
      level: "beginner",
      category: "Skill Building",
      text: "Good typing starts with steady posture and relaxed hands resting lightly on the home row. Keep your eyes on the screen rather than the keys below. Speed grows naturally when accuracy comes first in every daily session."
    },
    {
      id: "en-easy-3",
      title: "A Walk in the Park",
      language: "english",
      difficulty: "easy",
      level: "beginner",
      category: "Nature",
      text: "Green leaves sway in the cool breeze while children laugh near the bright flower beds. A small dog chases a red ball across the open lawn. Simple moments in the afternoon bring peace to a busy mind."
    },
    {
      id: "en-easy-4",
      title: "Library Reading Room",
      language: "english",
      difficulty: "easy",
      level: "beginner",
      category: "Education",
      text: "Rows of neat shelves hold stories from every corner of the world. Students sit quietly at long tables with pencils and crisp paper. Learning new ideas becomes joyful when you take your time and read with care."
    },
    // ===================== ENGLISH (MEDIUM / INTERMEDIATE) =====================
    {
      id: "en-med-1",
      title: "Digital India & Software Craft",
      language: "english",
      difficulty: "medium",
      level: "intermediate",
      category: "Technology",
      text: "Across Bengaluru, Pune, and Hyderabad, engineering teams build reliable software used by millions of people every day. Clear communication, thoughtful architecture, and disciplined testing transform complex ideas into dependable tools that simplify modern work."
    },
    {
      id: "en-med-2",
      title: "Office Correspondence",
      language: "english",
      difficulty: "medium",
      level: "intermediate",
      category: "Business",
      text: "Dear Team, please review the quarterly schedule before Friday at 4:30 PM. All project milestones, budget notes, and client feedback have been organized in the shared folder. Kindly confirm your availability for the review meeting."
    },
    {
      id: "en-med-3",
      title: "Space Exploration & ISRO",
      language: "english",
      difficulty: "medium",
      level: "intermediate",
      category: "Science",
      text: "Precision telemetry and patient calculation guided the lunar lander smoothly toward the southern highlands of the Moon. Scientists celebrated not only a historic landing, but also decades of teamwork, resilience, and scientific curiosity."
    },
    {
      id: "en-med-4",
      title: "Monsoon in the Western Ghats",
      language: "english",
      difficulty: "medium",
      level: "intermediate",
      category: "Geography",
      text: "When June clouds drift across the Sahyadri hills, silver waterfalls awaken along steep basalt cliffs. Misty valleys turn emerald overnight, filling rivers and reservoirs that nourish farms, forests, and vibrant coastal towns."
    },
    // ===================== ENGLISH (DIFFICULT / ADVANCED) =====================
    {
      id: "en-hard-1",
      title: "Algorithmic Efficiency & Precision",
      language: "english",
      difficulty: "difficult",
      level: "advanced",
      category: "Computer Science",
      text: "Optimizing latency-sensitive pipelines requires measuring p99 response times, minimizing unnecessary heap allocations, and verifying O(n log n) complexity under realistic load. Empirical profiling\u2014never guesswork\u2014distinguishes resilient systems from fragile prototypes."
    },
    {
      id: "en-hard-2",
      title: "Financial & Statistical Summary",
      language: "english",
      difficulty: "difficult",
      level: "advanced",
      category: "Finance",
      text: "In FY 2025-26, operating revenue rose by 18.4% (Rs. 4,250 crore), while net margins stabilized at 14.75%. Auditors verified 99.92% reconciliation accuracy across 128 regional branches, noting zero compliance discrepancies in Q4."
    },
    {
      id: "en-hard-3",
      title: "Constitutional & Legal Prose",
      language: "english",
      difficulty: "difficult",
      level: "advanced",
      category: "Governance",
      text: "Notwithstanding anything contained in sub-clause (b) of paragraph 4, the committee shall evaluate each representation objectively, ensuring procedural fairness, transparent documentation, and timely adjudication within thirty (30) working days."
    },
    {
      id: "en-hard-4",
      title: "Typography & Human-Computer Interaction",
      language: "english",
      difficulty: "difficult",
      level: "advanced",
      category: "Design",
      text: "Legible interfaces balance optical hierarchy, generous whitespace, and predictable keyboard ergonomics. Whether rendering Latin glyphs or complex Devanagari conjuncts, crisp kerning and high-contrast palettes reduce cognitive fatigue during extended sessions."
    },
    // ===================== HINDI (EASY / MEDIUM / DIFFICULT) =====================
    {
      id: "hi-easy-1",
      title: "\u092A\u094D\u0930\u093E\u0924\u0903\u0915\u093E\u0932 \u0915\u093E \u0905\u092D\u094D\u092F\u093E\u0938 (Morning Practice)",
      language: "hindi",
      difficulty: "easy",
      level: "beginner",
      category: "\u0926\u0948\u0928\u093F\u0915 \u091C\u0940\u0935\u0928",
      text: "\u0938\u0941\u092C\u0939 \u0915\u0940 \u0924\u093E\u091C\u0940 \u0939\u0935\u093E \u092E\u0928 \u0915\u094B \u0936\u093E\u0902\u0924 \u0915\u0930\u0924\u0940 \u0939\u0948\u0964 \u0930\u094B\u091C \u0925\u094B\u0921\u093C\u093E \u0905\u092D\u094D\u092F\u093E\u0938 \u0915\u0930\u0928\u0947 \u0938\u0947 \u0915\u093E\u092E \u0906\u0938\u093E\u0928 \u0939\u094B \u091C\u093E\u0924\u093E \u0939\u0948\u0964 \u0938\u0939\u0940 \u0917\u0924\u093F \u0914\u0930 \u0936\u0941\u0926\u094D\u0927\u0924\u093E \u0915\u0947 \u0932\u093F\u090F \u0927\u0948\u0930\u094D\u092F \u092C\u0939\u0941\u0924 \u091C\u0930\u0942\u0930\u0940 \u0939\u0948\u0964"
    },
    {
      id: "hi-easy-2",
      title: "\u092A\u0941\u0938\u094D\u0924\u0915\u093E\u0932\u092F \u0914\u0930 \u0936\u093F\u0915\u094D\u0937\u093E (Library & Learning)",
      language: "hindi",
      difficulty: "easy",
      level: "beginner",
      category: "\u0936\u093F\u0915\u094D\u0937\u093E",
      text: "\u0905\u091A\u094D\u091B\u0940 \u092A\u0941\u0938\u094D\u0924\u0915\u0947\u0902 \u0939\u092E\u093E\u0930\u0940 \u0938\u092C\u0938\u0947 \u0938\u091A\u094D\u091A\u0940 \u092E\u093F\u0924\u094D\u0930 \u0939\u094B\u0924\u0940 \u0939\u0948\u0902\u0964 \u0935\u0947 \u0939\u092E\u0947\u0902 \u0928\u092F\u093E \u091C\u094D\u091E\u093E\u0928 \u0914\u0930 \u0938\u0939\u0940 \u0926\u093F\u0936\u093E \u0926\u0947\u0924\u0940 \u0939\u0948\u0902\u0964 \u0939\u0930 \u0926\u093F\u0928 \u0915\u0941\u091B \u0928\u092F\u093E \u0938\u0940\u0916\u0928\u093E \u091C\u0940\u0935\u0928 \u0915\u094B \u0938\u0941\u0902\u0926\u0930 \u092C\u0928\u093E\u0924\u093E \u0939\u0948\u0964"
    },
    {
      id: "hi-med-1",
      title: "\u0921\u093F\u091C\u093F\u091F\u0932 \u092D\u093E\u0930\u0924 \u0914\u0930 \u0924\u0915\u0928\u0940\u0915 (Digital India)",
      language: "hindi",
      difficulty: "medium",
      level: "intermediate",
      category: "\u0924\u0915\u0928\u0940\u0915",
      text: "\u0906\u0927\u0941\u0928\u093F\u0915 \u092F\u0941\u0917 \u092E\u0947\u0902 \u0915\u0902\u092A\u094D\u092F\u0942\u091F\u0930 \u0914\u0930 \u0939\u093F\u0902\u0926\u0940 \u091F\u093E\u0907\u092A\u093F\u0902\u0917 \u0915\u093E \u092E\u0939\u0924\u094D\u0935 \u0924\u0947\u091C\u0940 \u0938\u0947 \u092C\u0922\u093C \u0930\u0939\u093E \u0939\u0948\u0964 \u0938\u0930\u0915\u093E\u0930\u0940 \u0915\u093E\u0930\u094D\u092F\u093E\u0932\u092F\u094B\u0902, \u0936\u093F\u0915\u094D\u0937\u093E \u0938\u0902\u0938\u094D\u0925\u093E\u0928\u094B\u0902 \u0914\u0930 \u0938\u092E\u093E\u091A\u093E\u0930 \u092E\u093E\u0927\u094D\u092F\u092E\u094B\u0902 \u092E\u0947\u0902 \u0936\u0941\u0926\u094D\u0927 \u0926\u0947\u0935\u0928\u093E\u0917\u0930\u0940 \u0932\u0947\u0916\u0928 \u090F\u0915 \u0906\u0935\u0936\u094D\u092F\u0915 \u0915\u094C\u0936\u0932 \u092C\u0928 \u0917\u092F\u093E \u0939\u0948\u0964 \u0928\u093F\u092F\u092E\u093F\u0924 \u0905\u092D\u094D\u092F\u093E\u0938 \u0938\u0947 \u0917\u0924\u093F \u0914\u0930 \u0938\u091F\u0940\u0915\u0924\u093E \u0926\u094B\u0928\u094B\u0902 \u092E\u0947\u0902 \u0938\u0941\u0927\u093E\u0930 \u0939\u094B\u0924\u093E \u0939\u0948\u0964"
    },
    {
      id: "hi-med-2",
      title: "\u092A\u0930\u094D\u092F\u093E\u0935\u0930\u0923 \u0938\u0902\u0930\u0915\u094D\u0937\u0923 (Environment)",
      language: "hindi",
      difficulty: "medium",
      level: "intermediate",
      category: "\u092A\u094D\u0930\u0915\u0943\u0924\u093F",
      text: "\u0938\u094D\u0935\u091A\u094D\u091B \u091C\u0932, \u0936\u0941\u0926\u094D\u0927 \u0935\u093E\u092F\u0941 \u0914\u0930 \u0939\u0930\u0947-\u092D\u0930\u0947 \u0935\u0943\u0915\u094D\u0937 \u0939\u092E\u093E\u0930\u0947 \u091C\u0940\u0935\u0928 \u0915\u093E \u0906\u0927\u093E\u0930 \u0939\u0948\u0902\u0964 \u0939\u092E\u0947\u0902 \u0905\u0927\u093F\u0915 \u0938\u0947 \u0905\u0927\u093F\u0915 \u092A\u0947\u0921\u093C \u0932\u0917\u093E\u0928\u0947 \u091A\u093E\u0939\u093F\u090F \u0914\u0930 \u092A\u094D\u0930\u093E\u0915\u0943\u0924\u093F\u0915 \u0938\u0902\u0938\u093E\u0927\u0928\u094B\u0902 \u0915\u093E \u0938\u092E\u091D\u0926\u093E\u0930\u0940 \u0938\u0947 \u0909\u092A\u092F\u094B\u0917 \u0915\u0930\u0928\u093E \u091A\u093E\u0939\u093F\u090F\u0964 \u0938\u0941\u0930\u0915\u094D\u0937\u093F\u0924 \u092D\u0935\u093F\u0937\u094D\u092F \u0915\u0947 \u0932\u093F\u090F \u092A\u094D\u0930\u0915\u0943\u0924\u093F \u0915\u093E \u0938\u092E\u094D\u092E\u093E\u0928 \u0915\u0930\u0928\u093E \u0939\u092E \u0938\u092C\u0915\u093E \u0915\u0930\u094D\u0924\u0935\u094D\u092F \u0939\u0948\u0964"
    },
    {
      id: "hi-hard-1",
      title: "\u0915\u093E\u0930\u094D\u092F\u093E\u0932\u092F\u0940\u0928 \u092A\u0924\u094D\u0930\u093E\u091A\u093E\u0930 \u090F\u0935\u0902 \u092A\u094D\u0930\u0936\u093E\u0938\u0928 (Official Hindi)",
      language: "hindi",
      difficulty: "difficult",
      level: "advanced",
      category: "\u092A\u094D\u0930\u0936\u093E\u0938\u0928",
      text: "\u0938\u092D\u0940 \u0938\u0902\u092C\u0902\u0927\u093F\u0924 \u0935\u093F\u092D\u093E\u0917\u094B\u0902 \u0915\u094B \u0938\u0942\u091A\u093F\u0924 \u0915\u093F\u092F\u093E \u091C\u093E\u0924\u093E \u0939\u0948 \u0915\u093F \u0935\u093E\u0930\u094D\u0937\u093F\u0915 \u092A\u094D\u0930\u0917\u0924\u093F \u092A\u094D\u0930\u0924\u093F\u0935\u0947\u0926\u0928 \u0906\u0917\u093E\u092E\u0940 \u0938\u094B\u092E\u0935\u093E\u0930, \u0926\u093F\u0928\u093E\u0902\u0915 15 \u0905\u092A\u094D\u0930\u0948\u0932 \u0924\u0915 \u0928\u093F\u0930\u094D\u0927\u093E\u0930\u093F\u0924 \u092A\u094D\u0930\u093E\u0930\u0942\u092A \u092E\u0947\u0902 \u092A\u094D\u0930\u0938\u094D\u0924\u0941\u0924 \u0915\u093F\u092F\u093E \u091C\u093E\u090F\u0964 \u0906\u0902\u0915\u0921\u093C\u094B\u0902 \u0915\u0940 \u092A\u094D\u0930\u092E\u093E\u0923\u093F\u0915\u0924\u093E, \u0935\u0930\u094D\u0924\u0928\u0940 \u0915\u0940 \u0936\u0941\u0926\u094D\u0927\u0924\u093E \u0924\u0925\u093E \u0938\u092E\u092F\u092C\u0926\u094D\u0927 \u0928\u093F\u0937\u094D\u092A\u093E\u0926\u0928 \u0938\u0941\u0928\u093F\u0936\u094D\u091A\u093F\u0924 \u0915\u0930\u0928\u093E \u0905\u0928\u093F\u0935\u093E\u0930\u094D\u092F \u0939\u0948\u0964"
    },
    {
      id: "hi-hard-2",
      title: "\u0935\u093F\u091C\u094D\u091E\u093E\u0928 \u0914\u0930 \u0905\u0928\u0941\u0938\u0902\u0927\u093E\u0928 (Science & Research)",
      language: "hindi",
      difficulty: "difficult",
      level: "advanced",
      category: "\u0935\u093F\u091C\u094D\u091E\u093E\u0928",
      text: "\u0905\u0902\u0924\u0930\u093F\u0915\u094D\u0937 \u0905\u0928\u0941\u0938\u0902\u0927\u093E\u0928 \u0914\u0930 \u0928\u0935\u0940\u0915\u0930\u0923\u0940\u092F \u090A\u0930\u094D\u091C\u093E \u0915\u0947 \u0915\u094D\u0937\u0947\u0924\u094D\u0930 \u092E\u0947\u0902 \u092D\u093E\u0930\u0924\u0940\u092F \u0935\u0948\u091C\u094D\u091E\u093E\u0928\u093F\u0915\u094B\u0902 \u0928\u0947 \u0909\u0932\u094D\u0932\u0947\u0916\u0928\u0940\u092F \u0909\u092A\u0932\u092C\u094D\u0927\u093F\u092F\u093E\u0901 \u092A\u094D\u0930\u093E\u092A\u094D\u0924 \u0915\u0940 \u0939\u0948\u0902\u0964 \u0938\u091F\u0940\u0915 \u0935\u093F\u0936\u094D\u0932\u0947\u0937\u0923, \u0928\u0935\u093E\u091A\u093E\u0930 \u0914\u0930 \u0938\u093E\u092E\u0942\u0939\u093F\u0915 \u092A\u0930\u093F\u0936\u094D\u0930\u092E \u0915\u093F\u0938\u0940 \u092D\u0940 \u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u0915\u0940 \u0926\u0940\u0930\u094D\u0918\u0915\u093E\u0932\u093F\u0915 \u092A\u094D\u0930\u0917\u0924\u093F \u0915\u093E \u0906\u0927\u093E\u0930 \u0938\u094D\u0924\u0902\u092D \u0939\u094B\u0924\u0947 \u0939\u0948\u0902\u0964"
    },
    // ===================== MARATHI (EASY / MEDIUM / DIFFICULT) =====================
    {
      id: "mr-easy-1",
      title: "\u0938\u0915\u093E\u0933\u091A\u093E \u0938\u0930\u093E\u0935 (Morning Practice)",
      language: "marathi",
      difficulty: "easy",
      level: "beginner",
      category: "\u0926\u0948\u0928\u093F\u0915 \u091C\u0940\u0935\u0928",
      text: "\u0938\u0915\u093E\u0933\u091A\u0947 \u0936\u093E\u0902\u0924 \u0935\u093E\u0924\u093E\u0935\u0930\u0923 \u0905\u092D\u094D\u092F\u093E\u0938\u093E\u0938\u093E\u0920\u0940 \u0909\u0924\u094D\u0924\u092E \u0905\u0938\u0924\u0947. \u0926\u0930\u0930\u094B\u091C \u0925\u094B\u0921\u093E \u0938\u0930\u093E\u0935 \u0915\u0947\u0932\u094D\u092F\u093E\u0928\u0947 \u091F\u093E\u092F\u092A\u093F\u0902\u0917 \u0938\u094B\u092A\u0947 \u0939\u094B\u0924\u0947. \u0905\u091A\u0942\u0915\u0924\u093E \u091C\u092A\u0932\u0940 \u0924\u0930 \u0935\u0947\u0917 \u0906\u092A\u094B\u0906\u092A \u0935\u093E\u0922\u0924\u094B."
    },
    {
      id: "mr-easy-2",
      title: "\u0935\u093E\u091A\u0928 \u0906\u0923\u093F \u091C\u094D\u091E\u093E\u0928 (Reading & Knowledge)",
      language: "marathi",
      difficulty: "easy",
      level: "beginner",
      category: "\u0936\u093F\u0915\u094D\u0937\u0923",
      text: "\u091A\u093E\u0902\u0917\u0932\u0940 \u092A\u0941\u0938\u094D\u0924\u0915\u0947 \u0906\u092A\u0932\u094D\u092F\u093E\u0932\u093E \u0928\u0935\u0947 \u0935\u093F\u091A\u093E\u0930 \u0926\u0947\u0924\u093E\u0924. \u0928\u093F\u092F\u092E\u093F\u0924 \u0935\u093E\u091A\u0928\u093E\u092E\u0941\u0933\u0947 \u092D\u093E\u0937\u093E \u0938\u092E\u0943\u0926\u094D\u0927 \u0939\u094B\u0924\u0947. \u0936\u093E\u0902\u0924 \u092E\u0928\u093E\u0928\u0947 \u0915\u0947\u0932\u0947\u0932\u093E \u0905\u092D\u094D\u092F\u093E\u0938 \u0928\u0947\u0939\u092E\u0940 \u092F\u0936 \u0926\u0947\u0924\u094B."
    },
    {
      id: "mr-med-1",
      title: "\u0938\u0939\u094D\u092F\u093E\u0926\u094D\u0930\u0940 \u0906\u0923\u093F \u0928\u093F\u0938\u0930\u094D\u0917 (Sahyadri & Nature)",
      language: "marathi",
      difficulty: "medium",
      level: "intermediate",
      category: "\u0928\u093F\u0938\u0930\u094D\u0917",
      text: "\u092A\u093E\u0935\u0938\u093E\u0933\u094D\u092F\u093E\u0924 \u0938\u0939\u094D\u092F\u093E\u0926\u094D\u0930\u0940\u091A\u094D\u092F\u093E \u0930\u093E\u0902\u0917\u093E \u0939\u093F\u0930\u0935\u094D\u092F\u093E\u0917\u093E\u0930 \u0936\u093E\u0932\u0942\u0928\u0947 \u0928\u091F\u0924\u093E\u0924. \u0921\u094B\u0902\u0917\u0930\u0915\u0921\u094D\u092F\u093E\u0902\u0935\u0930\u0942\u0928 \u0915\u094B\u0938\u0933\u0923\u093E\u0930\u0947 \u0927\u092C\u0927\u092C\u0947 \u0906\u0923\u093F \u0926\u093E\u091F \u0927\u0941\u0915\u0947 \u092A\u093E\u0939\u0942\u0928 \u092E\u0928 \u092A\u094D\u0930\u0938\u0928\u094D\u0928 \u0939\u094B\u0924\u0947. \u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930\u093E\u091A\u093E \u0939\u093E \u0928\u093F\u0938\u0930\u094D\u0917\u0920\u0947\u0935\u093E \u091C\u092A\u0923\u0947 \u0939\u0940 \u0906\u092A\u0932\u0940 \u0938\u0930\u094D\u0935\u093E\u0902\u091A\u0940 \u091C\u092C\u093E\u092C\u0926\u093E\u0930\u0940 \u0906\u0939\u0947."
    },
    {
      id: "mr-med-2",
      title: "\u092E\u0930\u093E\u0920\u0940 \u091F\u093E\u092F\u092A\u093F\u0902\u0917\u091A\u0947 \u092E\u0939\u0924\u094D\u0924\u094D\u0935 (Marathi Typing)",
      language: "marathi",
      difficulty: "medium",
      level: "intermediate",
      category: "\u0915\u094C\u0936\u0932\u094D\u092F",
      text: "\u0936\u093E\u0938\u0915\u0940\u092F \u092A\u0930\u0940\u0915\u094D\u0937\u093E, \u0915\u093E\u0930\u094D\u092F\u093E\u0932\u092F\u0940\u0928 \u0915\u093E\u092E\u0915\u093E\u091C \u0906\u0923\u093F \u0921\u093F\u091C\u093F\u091F\u0932 \u092E\u093E\u0927\u094D\u092F\u092E\u093E\u0902\u092E\u0927\u094D\u092F\u0947 \u092E\u0930\u093E\u0920\u0940 \u091F\u093E\u092F\u092A\u093F\u0902\u0917\u091A\u0947 \u0915\u094C\u0936\u0932\u094D\u092F \u0905\u0924\u094D\u092F\u0902\u0924 \u0909\u092A\u092F\u0941\u0915\u094D\u0924 \u0920\u0930\u0924\u0947. \u0926\u0947\u0935\u0928\u093E\u0917\u0930\u0940 \u0932\u093F\u092A\u0940\u0924\u0940\u0932 \u091C\u094B\u0921\u093E\u0915\u094D\u0937\u0930\u0947 \u0906\u0923\u093F \u092E\u093E\u0924\u094D\u0930\u093E \u092F\u093E\u0902\u091A\u093E \u092F\u094B\u0917\u094D\u092F \u0938\u0930\u093E\u0935 \u0915\u0947\u0932\u094D\u092F\u093E\u0938 \u0909\u0924\u094D\u0915\u0943\u0937\u094D\u091F \u0917\u0924\u0940 \u0938\u093E\u0927\u0924\u093E \u092F\u0947\u0924\u0947."
    },
    {
      id: "mr-hard-1",
      title: "\u0915\u093E\u0930\u094D\u092F\u093E\u0932\u092F\u0940\u0928 \u092A\u0930\u093F\u092A\u0924\u094D\u0930\u0915 (Official Marathi)",
      language: "marathi",
      difficulty: "difficult",
      level: "advanced",
      category: "\u092A\u094D\u0930\u0936\u093E\u0938\u0928",
      text: "\u0938\u0930\u094D\u0935 \u0935\u093F\u092D\u093E\u0917\u092A\u094D\u0930\u092E\u0941\u0916\u093E\u0902\u0928\u093E \u0915\u0933\u0935\u093F\u0923\u094D\u092F\u093E\u0924 \u092F\u0947\u0924\u0947 \u0915\u0940, \u0935\u093E\u0930\u094D\u0937\u093F\u0915 \u0906\u0922\u093E\u0935\u093E \u092C\u0948\u0920\u0915\u0940\u0938\u093E\u0920\u0940 \u0906\u0935\u0936\u094D\u092F\u0915 \u0905\u0938\u0932\u0947\u0932\u0940 \u0938\u093E\u0902\u0916\u094D\u092F\u093F\u0915\u0940 \u092E\u093E\u0939\u093F\u0924\u0940 \u0935 \u092A\u094D\u0930\u0917\u0924\u0940 \u0905\u0939\u0935\u093E\u0932 \u0935\u093F\u0939\u093F\u0924 \u092E\u0941\u0926\u0924\u0940\u0924 \u0938\u093E\u0926\u0930 \u0915\u0930\u093E\u0935\u093E. \u0926\u0938\u094D\u0924\u0910\u0935\u091C\u093E\u0902\u091A\u0940 \u0905\u091A\u0942\u0915\u0924\u093E \u0935 \u0936\u0941\u0926\u094D\u0927\u0932\u0947\u0916\u0928 \u0924\u092A\u093E\u0938\u0923\u0947 \u092C\u0902\u0927\u0928\u0915\u093E\u0930\u0915 \u0930\u093E\u0939\u0940\u0932."
    },
    {
      id: "mr-hard-2",
      title: "\u0924\u0902\u0924\u094D\u0930\u091C\u094D\u091E\u093E\u0928 \u0906\u0923\u093F \u092A\u094D\u0930\u0917\u0924\u0940 (Technology & Progress)",
      language: "marathi",
      difficulty: "difficult",
      level: "advanced",
      category: "\u0924\u0902\u0924\u094D\u0930\u091C\u094D\u091E\u093E\u0928",
      text: "\u0938\u0902\u0917\u0923\u0915\u0940\u092F \u092A\u094D\u0930\u0923\u093E\u0932\u0940, \u0915\u0943\u0924\u094D\u0930\u093F\u092E \u092C\u0941\u0926\u094D\u0927\u093F\u092E\u0924\u094D\u0924\u093E \u0906\u0923\u093F \u0938\u094D\u0925\u093E\u0928\u093F\u0915 \u092D\u093E\u0937\u093E\u0902\u092E\u0927\u0940\u0932 \u0938\u0949\u092B\u094D\u091F\u0935\u0947\u0905\u0930 \u092F\u093E\u092E\u0941\u0933\u0947 \u0938\u093E\u092E\u093E\u0928\u094D\u092F \u0928\u093E\u0917\u0930\u093F\u0915\u093E\u0902\u092A\u0930\u094D\u092F\u0902\u0924 \u0938\u0947\u0935\u093E \u092A\u094B\u0939\u094B\u091A\u0935\u093F\u0923\u0947 \u0905\u0927\u093F\u0915 \u0938\u0941\u0915\u0930 \u091D\u093E\u0932\u0947 \u0906\u0939\u0947. \u0938\u093E\u0924\u0924\u094D\u092F\u092A\u0942\u0930\u094D\u0923 \u0936\u093F\u0915\u094D\u0937\u0923 \u0935 \u0915\u094C\u0936\u0932\u094D\u092F\u093E\u0902\u091A\u093E \u0935\u093F\u0915\u093E\u0938 \u0939\u093E\u091A \u0906\u0927\u0941\u0928\u093F\u0915 \u092A\u094D\u0930\u0917\u0924\u0940\u091A\u093E \u092A\u093E\u092F\u093E \u0906\u0939\u0947."
    }
  ];

  // src/data/lessons.ts
  var BUILTIN_LESSONS = [
    {
      id: "lesson-1",
      order: 1,
      title: "Home Row Foundations",
      subtitle: "Master A S D F and J K L ; with index fingers on F & J",
      language: "english",
      difficulty: "easy",
      category: "Home Row",
      targetWpm: 20,
      targetAccuracy: 94,
      fingerTip: "Rest left fingers on A-S-D-F and right fingers on J-K-L-;. Use thumbs for Space.",
      focusKeys: ["a", "s", "d", "f", "j", "k", "l", ";"],
      text: "asdf jkl; asdf jkl; dad sad lad ask fall flask salad; all fall dads ask; jkl; asdf ask a lad; a sad dad falls; flask salad ask;"
    },
    {
      id: "lesson-2",
      order: 2,
      title: "Home Row Reach: G & H",
      subtitle: "Extend your index fingers inward for G and H",
      language: "english",
      difficulty: "easy",
      category: "Home Row",
      targetWpm: 22,
      targetAccuracy: 94,
      fingerTip: "Left index reaches right to G; right index reaches left to H, then return to F & J.",
      focusKeys: ["g", "h", "f", "j", "a", "s", "d", "k", "l"],
      text: "fgf jhj glad half hall hash dash flash flag; a glad lad had a half glass; dash past the hall; a flash had a glad flag;"
    },
    {
      id: "lesson-3",
      order: 3,
      title: "Top Row Keys: E, R, T & U, I, O",
      subtitle: "Build upward reach without lifting wrists",
      language: "english",
      difficulty: "easy",
      category: "Top Row",
      targetWpm: 25,
      targetAccuracy: 94,
      fingerTip: "Keep wrists steady and stretch each finger straight up to its top-row key.",
      focusKeys: ["e", "r", "t", "u", "i", "o"],
      text: "tree true tire fire ride side guide; our quiet router lit the red light; try to type four true words right here;"
    },
    {
      id: "lesson-4",
      order: 4,
      title: "Full Top Row: Q, W, Y, P",
      subtitle: "Complete the upper alpha row with pinky and ring control",
      language: "english",
      difficulty: "medium",
      category: "Top Row",
      targetWpm: 28,
      targetAccuracy: 94,
      fingerTip: "Use left pinky for Q, left ring for W, right index for Y, and right pinky for P.",
      focusKeys: ["q", "w", "y", "p"],
      text: "quick power play reply quiet party; we type quality papers with steady power; why wait when you can write well today;"
    },
    {
      id: "lesson-5",
      order: 5,
      title: "Bottom Row: Z, X, C, V, B, N, M",
      subtitle: "Develop smooth downward finger transitions",
      language: "english",
      difficulty: "medium",
      category: "Bottom Row",
      targetWpm: 28,
      targetAccuracy: 94,
      fingerTip: "Curl fingers gently downward; left index handles V & B, right index handles N & M.",
      focusKeys: ["z", "x", "c", "v", "b", "n", "m"],
      text: "calm cabin zebra box next move; seven brave men climb calm mountain zones; mix crisp logic with vivid vision;"
    },
    {
      id: "lesson-6",
      order: 6,
      title: "Common Letter Combinations",
      subtitle: "Drill high-frequency English bigrams & trigrams",
      language: "english",
      difficulty: "medium",
      category: "Combinations",
      targetWpm: 35,
      targetAccuracy: 95,
      fingerTip: "Read whole syllables (th, in, er, ing, tion) to build rhythmic muscle memory.",
      focusKeys: ["t", "h", "e", "i", "n", "g", "r", "o"],
      text: "the there their thinking nothing morning evening; station nation action creation; together weather feather gather stronger;"
    },
    {
      id: "lesson-7",
      order: 7,
      title: "Capitals & Punctuation",
      subtitle: "Coordinate opposite-hand Shift with commas and periods",
      language: "english",
      difficulty: "medium",
      category: "Punctuation",
      targetWpm: 35,
      targetAccuracy: 95,
      fingerTip: "Hold Right Shift for left-hand capitals and Left Shift for right-hand capitals.",
      focusKeys: ["Shift", ",", ".", "?", "!"],
      text: "Hello, Priya! Did you finish the report? Yes, Arjun; it is ready. Keep sentences clear, concise, and accurate."
    },
    {
      id: "lesson-8",
      order: 8,
      title: "Number Row Precision",
      subtitle: "Type digits 0-9 confidently without looking down",
      language: "english",
      difficulty: "difficult",
      category: "Numbers & Symbols",
      targetWpm: 30,
      targetAccuracy: 95,
      fingerTip: "Reach up two rows with the same finger assigned to each column, then anchor back to home row.",
      focusKeys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
      text: "Order 1048 shipped on 25/09/2026 with 36 units at 750 each. Pin code 411001, room 208, extension 9432."
    },
    {
      id: "lesson-9",
      order: 9,
      title: "Symbols & Technical Characters",
      subtitle: "Practice brackets, operators, and email/code punctuation",
      language: "english",
      difficulty: "difficult",
      category: "Numbers & Symbols",
      targetWpm: 30,
      targetAccuracy: 94,
      fingerTip: "Keep your pinky relaxed when reaching for symbols like -, =, [, ], @, and #.",
      focusKeys: ["@", "#", "$", "%", "&", "(", ")", "-", "="],
      text: "Rate = 12.5% + (4 * 2); contact support@typingpro.in #402. Check [A-Z] & {0-9} values: $100 -> Rs. 8,350."
    },
    {
      id: "lesson-10",
      order: 10,
      title: "Speed & Flow Sprint",
      subtitle: "Maintain 45+ WPM with minimal hesitation",
      language: "english",
      difficulty: "difficult",
      category: "Speed Drill",
      targetWpm: 45,
      targetAccuracy: 96,
      fingerTip: "Look one word ahead of your cursor to eliminate micro-pauses between words.",
      focusKeys: ["a", "e", "i", "o", "u", "s", "t", "n"],
      text: "Consistent daily practice builds effortless speed. Keep your shoulders relaxed, breathe steadily, and trust your fingertips to find every letter with precision and rhythm."
    },
    {
      id: "lesson-11",
      order: 11,
      title: "\u0939\u093F\u0928\u094D\u0926\u0940 \u0906\u0927\u093E\u0930\u092D\u0942\u0924 \u0905\u092D\u094D\u092F\u093E\u0938 (Hindi Basics)",
      subtitle: "Devanagari home-row consonants & simple words",
      language: "hindi",
      difficulty: "easy",
      category: "\u0939\u093F\u0928\u094D\u0926\u0940 / Hindi",
      targetWpm: 18,
      targetAccuracy: 92,
      fingerTip: "Enable the built-in Devanagari InScript Helper (or OS Hindi IME) to type Hindi directly.",
      focusKeys: ["k", "j", "l", "h", "c", "v"],
      text: "\u0915\u0930 \u092A\u0930 \u0915\u0932 \u091C\u0932 \u092E\u0928 \u0928\u0932 \u0915\u092E\u0932 \u092E\u0939\u0932 \u0938\u0930\u0932 \u0917\u0930\u092E\u0964 \u0906\u091C \u0918\u0930 \u091A\u0932\u0964 \u0938\u092C \u0915\u093E\u092E \u0938\u092E\u092F \u092A\u0930 \u0915\u0930\u0964"
    },
    {
      id: "lesson-12",
      order: 12,
      title: "\u092E\u0930\u093E\u0920\u0940 \u092E\u0942\u0932\u092D\u0942\u0924 \u0938\u0930\u093E\u0935 (Marathi Basics)",
      subtitle: "Marathi Devanagari words & everyday phrases",
      language: "marathi",
      difficulty: "easy",
      category: "\u092E\u0930\u093E\u0920\u0940 / Marathi",
      targetWpm: 18,
      targetAccuracy: 92,
      fingerTip: "Enable the built-in Devanagari InScript Helper (or OS Marathi IME) to type Marathi smoothly.",
      focusKeys: ["k", "j", "l", "m", "c", "v"],
      text: "\u0918\u0930 \u0915\u092E\u0933 \u0938\u0930\u0933 \u0928\u0917\u0930 \u0938\u092B\u0930 \u092E\u0928\u0928\u0964 \u0906\u091C \u091B\u093E\u0928 \u0926\u093F\u0935\u0938 \u0906\u0939\u0947\u0964 \u0930\u094B\u091C \u0938\u0930\u093E\u0935 \u0915\u0930\u093E \u0906\u0923\u093F \u092A\u094D\u0930\u0917\u0924\u0940 \u0938\u093E\u0927\u093E\u0964"
    }
  ];

  // src/engine/typingEngine.ts
  function splitGraphemes(text) {
    if (!text) return [];
    const normalized = text.normalize("NFC");
    const IntlAny = Intl;
    if (typeof IntlAny.Segmenter === "function") {
      const segmenter = new IntlAny.Segmenter("en", { granularity: "grapheme" });
      const out = [];
      for (const seg of segmenter.segment(normalized)) {
        out.push(seg.segment);
      }
      return out;
    }
    const chars = Array.from(normalized);
    const clusters = [];
    const combiningRegex = /[\u0300-\u036f\u0900-\u0903\u093a-\u094f\u0951-\u0957\u0962-\u0963\u200d]/;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (clusters.length > 0 && combiningRegex.test(ch)) {
        clusters[clusters.length - 1] += ch;
        if (ch === "\u094D" && i + 1 < chars.length) {
          clusters[clusters.length - 1] += chars[++i];
        }
      } else {
        clusters.push(ch);
      }
    }
    return clusters;
  }
  function calculateWpm(correctChars, elapsedSeconds) {
    if (!Number.isFinite(correctChars) || !Number.isFinite(elapsedSeconds)) return 0;
    if (correctChars <= 0 || elapsedSeconds <= 0) return 0;
    const minutes = elapsedSeconds / 60;
    const wpm = correctChars / 5 / minutes;
    return Math.round(wpm * 10) / 10;
  }
  function calculateRawWpm(totalTypedChars, elapsedSeconds) {
    if (!Number.isFinite(totalTypedChars) || !Number.isFinite(elapsedSeconds)) return 0;
    if (totalTypedChars <= 0 || elapsedSeconds <= 0) return 0;
    const minutes = elapsedSeconds / 60;
    const wpm = totalTypedChars / 5 / minutes;
    return Math.round(wpm * 10) / 10;
  }
  function calculateCpm(correctChars, elapsedSeconds) {
    if (!Number.isFinite(correctChars) || !Number.isFinite(elapsedSeconds)) return 0;
    if (correctChars <= 0 || elapsedSeconds <= 0) return 0;
    const minutes = elapsedSeconds / 60;
    return Math.round(correctChars / minutes);
  }
  function calculateAccuracy(correctChars, totalTypedChars) {
    if (!Number.isFinite(correctChars) || !Number.isFinite(totalTypedChars)) return 0;
    if (totalTypedChars <= 0) return 0;
    const clampedCorrect = Math.max(0, Math.min(correctChars, totalTypedChars));
    const pct = clampedCorrect / totalTypedChars * 100;
    return Math.round(pct * 10) / 10;
  }
  function calculateConsistency(wpmSamples) {
    const valid = wpmSamples.filter((v) => Number.isFinite(v) && v >= 0);
    if (valid.length < 2) return 100;
    const mean = valid.reduce((sum, v) => sum + v, 0) / valid.length;
    if (mean <= 0) return 0;
    const variance = valid.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / valid.length;
    const stdDev = Math.sqrt(variance);
    const score = Math.max(0, Math.min(100, (1 - stdDev / mean) * 100));
    return Math.round(score * 10) / 10;
  }
  function countWords(text) {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }
  function evaluateTyping(targetText, typedText) {
    const targetUnits = splitGraphemes(targetText);
    const typedUnits = splitGraphemes(typedText);
    const chars = [];
    let correctChars = 0;
    let incorrectChars = 0;
    let extraChars = 0;
    const mistakeMap = /* @__PURE__ */ new Map();
    const recordMistake = (expected, typed) => {
      const key = `${expected}\0${typed}`;
      const existing = mistakeMap.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        mistakeMap.set(key, { expected, typed, count: 1 });
      }
    };
    for (let i = 0; i < targetUnits.length; i++) {
      const expected = targetUnits[i];
      if (i < typedUnits.length) {
        const typed = typedUnits[i];
        if (typed === expected) {
          correctChars += 1;
          chars.push({ expected, typed, status: "correct", index: i });
        } else {
          incorrectChars += 1;
          recordMistake(expected, typed);
          chars.push({ expected, typed, status: "incorrect", index: i });
        }
      } else {
        chars.push({ expected, typed: "", status: "pending", index: i });
      }
    }
    if (typedUnits.length > targetUnits.length) {
      for (let i = targetUnits.length; i < typedUnits.length; i++) {
        const typed = typedUnits[i];
        extraChars += 1;
        incorrectChars += 1;
        recordMistake("[end]", typed);
        chars.push({ expected: "", typed, status: "extra", index: i });
      }
    }
    const mistakes = Array.from(mistakeMap.values()).sort((a, b) => b.count - a.count);
    const isComplete = targetUnits.length > 0 && typedUnits.length >= targetUnits.length;
    return {
      chars,
      correctChars,
      incorrectChars,
      extraChars,
      totalTypedChars: typedUnits.length,
      totalTargetChars: targetUnits.length,
      mistakes,
      isComplete
    };
  }
  function computeTypingMetrics(targetText, typedText, elapsedSeconds, wpmSamples = []) {
    const evalResult = evaluateTyping(targetText, typedText);
    const safeElapsed = Math.max(0, Number.isFinite(elapsedSeconds) ? elapsedSeconds : 0);
    const wpm = calculateWpm(evalResult.correctChars, safeElapsed);
    const rawWpm = calculateRawWpm(evalResult.totalTypedChars, safeElapsed);
    const cpm = calculateCpm(evalResult.correctChars, safeElapsed);
    const accuracy = calculateAccuracy(evalResult.correctChars, evalResult.totalTypedChars);
    const consistency = calculateConsistency(wpmSamples);
    const progressPercent = evalResult.totalTargetChars > 0 ? Math.min(100, Math.round(evalResult.totalTypedChars / evalResult.totalTargetChars * 100)) : 0;
    return {
      wpm,
      rawWpm,
      cpm,
      accuracy,
      correctChars: evalResult.correctChars,
      incorrectChars: evalResult.incorrectChars,
      extraChars: evalResult.extraChars,
      totalTypedChars: evalResult.totalTypedChars,
      totalTargetChars: evalResult.totalTargetChars,
      totalTypedWords: countWords(typedText),
      consistency,
      elapsedSeconds: Math.round(safeElapsed * 10) / 10,
      progressPercent
    };
  }
  var SessionTimer = class {
    mode;
    durationMs;
    elapsedMs = 0;
    running = false;
    paused = false;
    expired = false;
    onExpire;
    constructor(options) {
      this.mode = options.mode;
      this.durationMs = Math.max(0, (options.durationSeconds ?? 0) * 1e3);
      this.onExpire = options.onExpire;
    }
    start() {
      if (this.expired) return;
      this.running = true;
      this.paused = false;
    }
    pause() {
      if (!this.running) return;
      this.paused = true;
    }
    resume() {
      if (!this.running || this.expired) return;
      this.paused = false;
    }
    stop() {
      this.running = false;
      this.paused = false;
    }
    reset(newDurationSeconds) {
      if (typeof newDurationSeconds === "number") {
        this.durationMs = Math.max(0, newDurationSeconds * 1e3);
      }
      this.elapsedMs = 0;
      this.running = false;
      this.paused = false;
      this.expired = false;
    }
    tick(deltaMs) {
      if (!this.running || this.paused || this.expired) return;
      if (!Number.isFinite(deltaMs) || deltaMs <= 0) return;
      this.elapsedMs += deltaMs;
      if (this.mode === "countdown" && this.durationMs > 0 && this.elapsedMs >= this.durationMs) {
        this.elapsedMs = this.durationMs;
        this.expired = true;
        this.running = false;
        this.onExpire?.();
      }
    }
    get isRunning() {
      return this.running && !this.paused;
    }
    get isPaused() {
      return this.paused;
    }
    get isExpired() {
      return this.expired;
    }
    get elapsedSeconds() {
      return this.elapsedMs / 1e3;
    }
    get remainingSeconds() {
      if (this.mode !== "countdown") return 0;
      return Math.max(0, (this.durationMs - this.elapsedMs) / 1e3);
    }
    formatTime() {
      const secs = this.mode === "countdown" ? Math.ceil(this.remainingSeconds) : Math.floor(this.elapsedSeconds);
      const mins = Math.floor(secs / 60);
      const rem = secs % 60;
      return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
    }
  };

  // src/engine/devanagari.ts
  var INSCRIPT_KEY_MAP = {
    // Lowercase row - vowels/matras (left) & consonants (right)
    q: "\u094C",
    w: "\u0948",
    e: "\u093E",
    r: "\u0940",
    t: "\u0942",
    y: "\u092C",
    u: "\u0939",
    i: "\u0917",
    o: "\u0926",
    p: "\u091C",
    "[": "\u0921",
    "]": "\u093C",
    a: "\u094B",
    s: "\u0947",
    d: "\u094D",
    f: "\u093F",
    g: "\u0941",
    h: "\u092A",
    j: "\u0930",
    k: "\u0915",
    l: "\u0924",
    ";": "\u091A",
    "'": "\u091F",
    z: "\u0949",
    x: "\u0902",
    c: "\u092E",
    v: "\u0928",
    b: "\u0935",
    n: "\u0932",
    m: "\u0938",
    ",": ",",
    ".": "\u0964",
    "/": "\u092F",
    // Uppercase (Shift) - independent vowels & aspirated consonants
    Q: "\u0914",
    W: "\u0910",
    E: "\u0906",
    R: "\u0908",
    T: "\u090A",
    Y: "\u092D",
    U: "\u0919",
    I: "\u0918",
    O: "\u0927",
    P: "\u091D",
    "{": "\u0922",
    "}": "\u091E",
    A: "\u0913",
    S: "\u090F",
    D: "\u0905",
    F: "\u0907",
    G: "\u0909",
    H: "\u092B",
    J: "\u0931",
    K: "\u0916",
    L: "\u0925",
    ":": "\u091B",
    '"': "\u0920",
    Z: "\u0911",
    X: "\u0901",
    C: "\u0923",
    V: "\u0929",
    B: "\u0933",
    N: "\u0933",
    M: "\u0936",
    "<": "\u0937",
    ">": "\u0964",
    "?": "\u092F"
  };
  function mapKeyToDevanagari(key) {
    if (key.length !== 1) return null;
    return INSCRIPT_KEY_MAP[key] ?? null;
  }

  // ../opt/pillowfort/web-kit/platform.ts
  var HOST_STORAGE_TIMEOUT_MS = 2e3;
  var timedOutStorages = /* @__PURE__ */ new WeakSet();
  function getPillowfort() {
    return globalThis.pillowfort;
  }
  function callHostStorage(storage, fn) {
    if (timedOutStorages.has(storage)) {
      return Promise.reject(new Error("Host storage timed out"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOutStorages.add(storage);
        console.warn(
          "[web-kit] host storage timed out; falling back to localStorage for this session."
        );
        reject(new Error("Host storage timed out"));
      }, HOST_STORAGE_TIMEOUT_MS);
      Promise.resolve().then(fn).then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      );
    });
  }
  function readLocalStorage(key, defaultValue) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      if (raw === null || raw === void 0) return defaultValue;
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  }
  function writeLocalStorage(key, value) {
    try {
      if (value === void 0) {
        globalThis.localStorage?.removeItem(key);
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized !== void 0) {
        globalThis.localStorage?.setItem(key, serialized);
      }
    } catch {
    }
  }
  async function loadState(key, defaultValue) {
    const storage = getPillowfort()?.storage;
    if (storage?.get) {
      try {
        const value = await callHostStorage(
          storage,
          () => storage.get(key, defaultValue)
        );
        return value === null || value === void 0 ? defaultValue : value;
      } catch {
      }
    }
    return readLocalStorage(key, defaultValue);
  }
  async function saveState(key, value) {
    const storage = getPillowfort()?.storage;
    if (storage?.set) {
      try {
        return await callHostStorage(storage, () => storage.set(key, value));
      } catch {
      }
    }
    writeLocalStorage(key, value);
    return value;
  }
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
  }

  // src/storage/database.ts
  var DB_STORAGE_KEY = "typing_master_pro_db_v1";
  var DB_SCHEMA_VERSION = 1;
  var DEFAULT_PREFERENCES = {
    theme: "light",
    fontSize: 22,
    soundEnabled: true,
    ambientMusicEnabled: false,
    defaultLanguage: "english",
    showVisualKeyboard: true,
    smoothCaret: true,
    strictBackspace: false,
    devanagariPhoneticHelper: true
  };
  var AVATAR_PALETTE = [
    "#2563eb",
    "#0d9488",
    "#7c3aed",
    "#db2777",
    "#ea580c",
    "#16a34a"
  ];
  var platformStorageAdapter = {
    load: (key, fallback) => loadState(key, fallback),
    save: async (key, value) => {
      await saveState(key, value);
    }
  };
  function makeId(prefix) {
    const rand = Math.random().toString(36).slice(2, 8);
    return `${prefix}_${Date.now().toString(36)}_${rand}`;
  }
  function createDefaultProfile(name = "Default Typist") {
    return {
      id: "profile_default",
      name,
      avatarColor: AVATAR_PALETTE[0],
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      preferences: { ...DEFAULT_PREFERENCES }
    };
  }
  function createDefaultSnapshot() {
    const defaultProfile = createDefaultProfile();
    return {
      schemaVersion: DB_SCHEMA_VERSION,
      activeProfileId: defaultProfile.id,
      profiles: [defaultProfile],
      sessions: [],
      customPassages: []
    };
  }
  function sanitizePreferences(raw) {
    const obj = raw && typeof raw === "object" ? raw : {};
    const validLanguages = ["english", "hindi", "marathi"];
    return {
      theme: obj.theme === "dark" ? "dark" : "light",
      fontSize: typeof obj.fontSize === "number" && Number.isFinite(obj.fontSize) ? Math.max(16, Math.min(32, Math.round(obj.fontSize))) : DEFAULT_PREFERENCES.fontSize,
      soundEnabled: typeof obj.soundEnabled === "boolean" ? obj.soundEnabled : DEFAULT_PREFERENCES.soundEnabled,
      ambientMusicEnabled: typeof obj.ambientMusicEnabled === "boolean" ? obj.ambientMusicEnabled : DEFAULT_PREFERENCES.ambientMusicEnabled,
      defaultLanguage: validLanguages.includes(obj.defaultLanguage) ? obj.defaultLanguage : DEFAULT_PREFERENCES.defaultLanguage,
      showVisualKeyboard: typeof obj.showVisualKeyboard === "boolean" ? obj.showVisualKeyboard : DEFAULT_PREFERENCES.showVisualKeyboard,
      smoothCaret: typeof obj.smoothCaret === "boolean" ? obj.smoothCaret : DEFAULT_PREFERENCES.smoothCaret,
      strictBackspace: typeof obj.strictBackspace === "boolean" ? obj.strictBackspace : DEFAULT_PREFERENCES.strictBackspace,
      devanagariPhoneticHelper: typeof obj.devanagariPhoneticHelper === "boolean" ? obj.devanagariPhoneticHelper : DEFAULT_PREFERENCES.devanagariPhoneticHelper
    };
  }
  function hydrateSnapshot(raw) {
    if (!raw || typeof raw !== "object") {
      return createDefaultSnapshot();
    }
    const data = raw;
    const rawProfiles = Array.isArray(data.profiles) ? data.profiles : [];
    const profiles = rawProfiles.filter((p) => Boolean(p && typeof p === "object")).map((p, idx) => ({
      id: typeof p.id === "string" && p.id.trim() ? p.id : makeId("profile"),
      name: typeof p.name === "string" && p.name.trim() ? p.name.trim().slice(0, 40) : `Typist ${idx + 1}`,
      avatarColor: typeof p.avatarColor === "string" && /^#[0-9a-fA-F]{6}$/.test(p.avatarColor) ? p.avatarColor : AVATAR_PALETTE[idx % AVATAR_PALETTE.length],
      createdAt: typeof p.createdAt === "string" ? p.createdAt : (/* @__PURE__ */ new Date()).toISOString(),
      preferences: sanitizePreferences(p.preferences)
    }));
    if (profiles.length === 0) {
      profiles.push(createDefaultProfile());
    }
    const validProfileIds = new Set(profiles.map((p) => p.id));
    const activeProfileId = typeof data.activeProfileId === "string" && validProfileIds.has(data.activeProfileId) ? data.activeProfileId : profiles[0].id;
    const rawSessions = Array.isArray(data.sessions) ? data.sessions : [];
    const sessions = rawSessions.filter((s) => Boolean(s && typeof s === "object")).map((s) => ({
      id: typeof s.id === "string" ? s.id : makeId("sess"),
      profileId: typeof s.profileId === "string" && validProfileIds.has(s.profileId) ? s.profileId : activeProfileId,
      mode: s.mode === "exam" || s.mode === "lesson" || s.mode === "practice" ? s.mode : "practice",
      language: s.language === "hindi" || s.language === "marathi" || s.language === "english" ? s.language : "english",
      difficulty: s.difficulty === "medium" || s.difficulty === "difficult" || s.difficulty === "easy" ? s.difficulty : "easy",
      title: typeof s.title === "string" ? s.title : "Typing Session",
      lessonId: typeof s.lessonId === "string" ? s.lessonId : void 0,
      durationMinutes: typeof s.durationMinutes === "number" && Number.isFinite(s.durationMinutes) ? s.durationMinutes : void 0,
      wpm: Number.isFinite(s.wpm) ? Number(s.wpm) : 0,
      rawWpm: Number.isFinite(s.rawWpm) ? Number(s.rawWpm) : 0,
      cpm: Number.isFinite(s.cpm) ? Number(s.cpm) : 0,
      accuracy: Number.isFinite(s.accuracy) ? Number(s.accuracy) : 0,
      consistency: Number.isFinite(s.consistency) ? Number(s.consistency) : 100,
      correctChars: Number.isFinite(s.correctChars) ? Number(s.correctChars) : 0,
      incorrectChars: Number.isFinite(s.incorrectChars) ? Number(s.incorrectChars) : 0,
      extraChars: Number.isFinite(s.extraChars) ? Number(s.extraChars) : 0,
      totalTypedChars: Number.isFinite(s.totalTypedChars) ? Number(s.totalTypedChars) : 0,
      totalTypedWords: Number.isFinite(s.totalTypedWords) ? Number(s.totalTypedWords) : 0,
      elapsedSeconds: Number.isFinite(s.elapsedSeconds) ? Number(s.elapsedSeconds) : 0,
      mistakes: Array.isArray(s.mistakes) ? s.mistakes.filter((m) => Boolean(m && typeof m === "object")).slice(0, 30).map((m) => ({
        expected: String(m.expected ?? ""),
        typed: String(m.typed ?? ""),
        count: Number.isFinite(m.count) ? Number(m.count) : 1
      })) : [],
      completedAt: typeof s.completedAt === "string" ? s.completedAt : (/* @__PURE__ */ new Date()).toISOString(),
      passed: typeof s.passed === "boolean" ? s.passed : void 0
    })).slice(0, 200);
    const rawPassages = Array.isArray(data.customPassages) ? data.customPassages : [];
    const customPassages = rawPassages.filter((p) => Boolean(p && typeof p === "object")).filter((p) => typeof p.text === "string" && p.text.trim().length > 0).map((p) => ({
      id: typeof p.id === "string" ? p.id : makeId("custom"),
      title: typeof p.title === "string" && p.title.trim() ? p.title.trim() : "Custom Passage",
      language: p.language === "hindi" || p.language === "marathi" || p.language === "english" ? p.language : "english",
      difficulty: p.difficulty === "medium" || p.difficulty === "difficult" || p.difficulty === "easy" ? p.difficulty : "medium",
      level: p.level === "beginner" || p.level === "intermediate" || p.level === "advanced" ? p.level : "intermediate",
      category: typeof p.category === "string" && p.category.trim() ? p.category.trim() : "Custom",
      text: String(p.text).trim(),
      isCustom: true,
      createdAt: typeof p.createdAt === "string" ? p.createdAt : (/* @__PURE__ */ new Date()).toISOString()
    }));
    return {
      schemaVersion: DB_SCHEMA_VERSION,
      activeProfileId,
      profiles,
      sessions,
      customPassages
    };
  }
  var TypingDatabase = class {
    adapter;
    state = createDefaultSnapshot();
    unsubscribeAutoSave;
    constructor(adapter = platformStorageAdapter) {
      this.adapter = adapter;
    }
    async init(enableAutoSave = true) {
      const raw = await this.adapter.load(DB_STORAGE_KEY, null);
      this.state = hydrateSnapshot(raw);
      if (enableAutoSave && this.adapter === platformStorageAdapter) {
        this.unsubscribeAutoSave?.();
        this.unsubscribeAutoSave = registerAutoSave(
          () => ({ [DB_STORAGE_KEY]: this.state }),
          { intervalMs: 15e3 }
        );
      }
    }
    async persist() {
      if (this.state.sessions.length > 150) {
        this.state.sessions = this.state.sessions.slice(0, 150);
      }
      await this.adapter.save(DB_STORAGE_KEY, this.state);
    }
    dispose() {
      this.unsubscribeAutoSave?.();
    }
    getSnapshot() {
      return structuredClone(this.state);
    }
    // ===================== PROFILES =====================
    getProfiles() {
      return this.state.profiles.map((p) => structuredClone(p));
    }
    getActiveProfile() {
      const found = this.state.profiles.find((p) => p.id === this.state.activeProfileId);
      return structuredClone(found ?? this.state.profiles[0]);
    }
    async createProfile(name) {
      const clean = name.trim().slice(0, 40);
      if (!clean) {
        throw new Error("Profile name cannot be empty.");
      }
      const profile = {
        id: makeId("profile"),
        name: clean,
        avatarColor: AVATAR_PALETTE[this.state.profiles.length % AVATAR_PALETTE.length],
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        preferences: { ...DEFAULT_PREFERENCES }
      };
      this.state.profiles.push(profile);
      this.state.activeProfileId = profile.id;
      await this.persist();
      return structuredClone(profile);
    }
    async switchProfile(profileId) {
      const target = this.state.profiles.find((p) => p.id === profileId);
      if (!target) {
        throw new Error(`Profile not found: ${profileId}`);
      }
      this.state.activeProfileId = target.id;
      await this.persist();
      return structuredClone(target);
    }
    async renameProfile(profileId, newName) {
      const clean = newName.trim().slice(0, 40);
      if (!clean) throw new Error("Profile name cannot be empty.");
      const target = this.state.profiles.find((p) => p.id === profileId);
      if (!target) throw new Error(`Profile not found: ${profileId}`);
      target.name = clean;
      await this.persist();
      return structuredClone(target);
    }
    async deleteProfile(profileId) {
      if (this.state.profiles.length <= 1) {
        throw new Error("Cannot delete the last remaining profile.");
      }
      this.state.profiles = this.state.profiles.filter((p) => p.id !== profileId);
      this.state.sessions = this.state.sessions.filter((s) => s.profileId !== profileId);
      if (this.state.activeProfileId === profileId) {
        this.state.activeProfileId = this.state.profiles[0].id;
      }
      await this.persist();
    }
    async updatePreferences(partial) {
      const profile = this.state.profiles.find((p) => p.id === this.state.activeProfileId);
      if (!profile) throw new Error("Active profile missing.");
      profile.preferences = sanitizePreferences({ ...profile.preferences, ...partial });
      await this.persist();
      return structuredClone(profile.preferences);
    }
    // ===================== SESSIONS & RESULTS =====================
    async saveSession(input) {
      const record = {
        ...input,
        id: makeId("sess"),
        profileId: input.profileId ?? this.state.activeProfileId,
        completedAt: input.completedAt ?? (/* @__PURE__ */ new Date()).toISOString(),
        mistakes: (input.mistakes ?? []).slice(0, 20)
      };
      this.state.sessions.unshift(record);
      await this.persist();
      return structuredClone(record);
    }
    getSessionsForProfile(profileId = this.state.activeProfileId) {
      return this.state.sessions.filter((s) => s.profileId === profileId).map((s) => structuredClone(s));
    }
    getCompletedLessonIds(profileId = this.state.activeProfileId) {
      const ids = /* @__PURE__ */ new Set();
      for (const s of this.state.sessions) {
        if (s.profileId === profileId && s.mode === "lesson" && s.lessonId && s.passed) {
          ids.add(s.lessonId);
        }
      }
      return ids;
    }
    getProfileStats(profileId = this.state.activeProfileId) {
      const list = this.state.sessions.filter((s) => s.profileId === profileId);
      if (list.length === 0) {
        return {
          totalTests: 0,
          examCount: 0,
          practiceCount: 0,
          lessonCount: 0,
          averageWpm: 0,
          averageAccuracy: 0,
          bestWpm: 0,
          totalWordsTyped: 0,
          totalTimeMinutes: 0
        };
      }
      let wpmSum = 0;
      let accSum = 0;
      let bestWpm = 0;
      let totalWords = 0;
      let totalSeconds = 0;
      let examCount = 0;
      let practiceCount = 0;
      let lessonCount = 0;
      for (const s of list) {
        wpmSum += s.wpm;
        accSum += s.accuracy;
        if (s.wpm > bestWpm) bestWpm = s.wpm;
        totalWords += s.totalTypedWords;
        totalSeconds += s.elapsedSeconds;
        if (s.mode === "exam") examCount++;
        else if (s.mode === "lesson") lessonCount++;
        else practiceCount++;
      }
      return {
        totalTests: list.length,
        examCount,
        practiceCount,
        lessonCount,
        averageWpm: Math.round(wpmSum / list.length * 10) / 10,
        averageAccuracy: Math.round(accSum / list.length * 10) / 10,
        bestWpm: Math.round(bestWpm * 10) / 10,
        totalWordsTyped: totalWords,
        totalTimeMinutes: Math.round(totalSeconds / 60 * 10) / 10
      };
    }
    async clearProfileHistory(profileId = this.state.activeProfileId) {
      this.state.sessions = this.state.sessions.filter((s) => s.profileId !== profileId);
      await this.persist();
    }
    // ===================== CUSTOM PASSAGES =====================
    getCustomPassages() {
      return this.state.customPassages.map((p) => structuredClone(p));
    }
    async addCustomPassage(input) {
      const cleanTitle = input.title.trim();
      const cleanText = input.text.trim();
      if (!cleanTitle || cleanText.length < 10) {
        throw new Error("Passage requires a title and at least 10 characters of text.");
      }
      const levelMap = {
        easy: "beginner",
        medium: "intermediate",
        difficult: "advanced"
      };
      const passage = {
        id: makeId("custom"),
        title: cleanTitle.slice(0, 80),
        language: input.language,
        difficulty: input.difficulty,
        level: levelMap[input.difficulty],
        category: input.category?.trim() || "Custom",
        text: cleanText,
        isCustom: true,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      this.state.customPassages.unshift(passage);
      await this.persist();
      return structuredClone(passage);
    }
    async deleteCustomPassage(passageId) {
      this.state.customPassages = this.state.customPassages.filter((p) => p.id !== passageId);
      await this.persist();
    }
    // ===================== BACKUP & RESTORE =====================
    exportBackupJson() {
      return JSON.stringify(this.state, null, 2);
    }
    async importBackupJson(jsonText) {
      let parsed;
      try {
        parsed = JSON.parse(jsonText);
      } catch {
        throw new Error("Invalid JSON backup file.");
      }
      if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.profiles)) {
        throw new Error("Backup file is missing required Typing Master Pro data.");
      }
      this.state = hydrateSnapshot(parsed);
      await this.persist();
      return this.getSnapshot();
    }
  };

  // ../opt/pillowfort/web-kit/audio.ts
  function clamp01(v) {
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
  }
  async function readSavedMute(key) {
    const val = await loadState(key, null);
    return typeof val === "boolean" ? val : null;
  }
  function writeSavedMute(key, muted) {
    void saveState(key, muted);
  }
  function createAudio(options = {}) {
    let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
    let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
    let muted = Boolean(options.muted ?? false);
    const muteStorageKey = options.muteStorageKey;
    const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
    const now = options.now ?? (() => performance.now());
    let ctx = null;
    let masterGain = null;
    let bgmGain = null;
    let sfxGain = null;
    let disposed = false;
    let muteExplicitlySet = false;
    const rawBytes = /* @__PURE__ */ new Map();
    const decoded = /* @__PURE__ */ new Map();
    const pendingLoads = /* @__PURE__ */ new Map();
    const registeredKeys = /* @__PURE__ */ new Set();
    const pendingDecodes = /* @__PURE__ */ new Map();
    const lastSfxAt = /* @__PURE__ */ new Map();
    let currentBgm = null;
    let pendingBgm = null;
    let loadingBgmKey = null;
    let bgmGeneration = 0;
    if (muteStorageKey) {
      void readSavedMute(muteStorageKey).then((saved) => {
        if (!disposed && !muteExplicitlySet && saved !== null) {
          muted = saved;
          syncGains();
        }
      });
    }
    function syncGains() {
      if (masterGain) masterGain.gain.value = muted ? 0 : 1;
      if (bgmGain) bgmGain.gain.value = bgmVolume;
      if (sfxGain) sfxGain.gain.value = sfxVolume;
    }
    function ensureContext() {
      if (disposed) return null;
      if (ctx) return ctx;
      const ctor = options.createContext ?? (() => {
        const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (!AudioCtx) throw new Error("AudioContext unavailable");
        return new AudioCtx();
      });
      try {
        ctx = ctor();
        masterGain = ctx.createGain();
        bgmGain = ctx.createGain();
        sfxGain = ctx.createGain();
        bgmGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(ctx.destination);
        syncGains();
        return ctx;
      } catch {
        ctx = null;
        return null;
      }
    }
    async function fetchBytes(url) {
      try {
        const res = await fetch(String(url));
        if (!res.ok) return null;
        return await res.arrayBuffer();
      } catch {
        return null;
      }
    }
    async function resolveBuffer(keyOrUrl) {
      if (disposed) return null;
      const cached = decoded.get(keyOrUrl);
      if (cached) return cached;
      const inflight = pendingDecodes.get(keyOrUrl);
      if (inflight) return inflight;
      const task = (async () => {
        try {
          const pendingLoad = pendingLoads.get(keyOrUrl);
          if (pendingLoad) {
            await pendingLoad;
            if (disposed) return null;
            const afterLoad = decoded.get(keyOrUrl);
            if (afterLoad) return afterLoad;
          }
          const audioCtx = ensureContext();
          if (!audioCtx) return null;
          let bytes = rawBytes.get(keyOrUrl);
          if (!bytes) {
            if (registeredKeys.has(keyOrUrl)) return null;
            const fetched = await fetchBytes(keyOrUrl);
            if (!fetched || disposed) return null;
            bytes = fetched;
          }
          const buf = await audioCtx.decodeAudioData(bytes.slice(0));
          if (disposed) return null;
          rawBytes.delete(keyOrUrl);
          decoded.set(keyOrUrl, buf);
          return buf;
        } catch {
          rawBytes.delete(keyOrUrl);
          return null;
        } finally {
          pendingDecodes.delete(keyOrUrl);
        }
      })();
      pendingDecodes.set(keyOrUrl, task);
      return task;
    }
    function stopBgm(fadeMs = 0) {
      bgmGeneration++;
      pendingBgm = null;
      loadingBgmKey = null;
      if (!currentBgm) return;
      const active = currentBgm;
      currentBgm = null;
      try {
        if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          active.gain.gain.cancelScheduledValues?.(t);
          active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
          active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
          active.source.stop(t + fadeMs / 1e3);
        } else {
          active.source.stop();
        }
      } catch {
      }
    }
    function startBgmNow(key, opts, gen) {
      loadingBgmKey = key;
      void resolveBuffer(key).then((buffer) => {
        if (gen === bgmGeneration && loadingBgmKey === key) {
          loadingBgmKey = null;
        }
        if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
          return;
        }
        if (ctx.state === "suspended") {
          pendingBgm = { key, opts };
          return;
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const targetVol = clamp01(opts.volume ?? 1);
        source.buffer = buffer;
        source.loop = opts.loop ?? true;
        source.connect(gain);
        gain.connect(bgmGain);
        const fadeMs = Math.max(0, opts.fadeMs ?? 0);
        if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          gain.gain.setValueAtTime?.(0, t);
          gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
        } else {
          gain.gain.value = targetVol;
        }
        source.onended = () => {
          if (currentBgm?.source === source) {
            currentBgm = null;
          }
        };
        source.start();
        currentBgm = { key, source, gain };
      });
    }
    function playBgm(keyOrUrl, opts = {}) {
      if (disposed) return;
      if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
      stopBgm(opts.fadeMs ?? 0);
      const gen = ++bgmGeneration;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended") {
        pendingBgm = { key: keyOrUrl, opts };
        return;
      }
      startBgmNow(keyOrUrl, opts, gen);
    }
    async function unlock() {
      if (disposed) return;
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          return;
        }
      }
      if (audioCtx.state === "running") {
        abort.abort();
        if (pendingBgm && !disposed) {
          const { key, opts } = pendingBgm;
          pendingBgm = null;
          startBgmNow(key, opts, bgmGeneration);
        }
      }
    }
    const abort = new AbortController();
    const win = globalThis.window;
    if (win?.addEventListener) {
      const onGesture = () => {
        void unlock();
      };
      win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
      win.addEventListener("keydown", onGesture, { signal: abort.signal });
    }
    return {
      get context() {
        return ctx;
      },
      get bgmGain() {
        return bgmGain;
      },
      get sfxGain() {
        return sfxGain;
      },
      unlock,
      async load(tracks) {
        if (disposed) return { loaded: [], failed: Object.keys(tracks) };
        const loaded = [];
        const failed = [];
        await Promise.all(
          Object.entries(tracks).map(([key, url]) => {
            registeredKeys.add(key);
            const task = (async () => {
              const bytes = await fetchBytes(url);
              if (!bytes || disposed) {
                failed.push(key);
                return;
              }
              if (ctx) {
                try {
                  const buf = await ctx.decodeAudioData(bytes.slice(0));
                  if (disposed) {
                    failed.push(key);
                    return;
                  }
                  decoded.set(key, buf);
                  loaded.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded.push(key);
            })();
            const tracked = task.finally(() => {
              if (pendingLoads.get(key) === tracked) {
                pendingLoads.delete(key);
              }
            });
            pendingLoads.set(key, tracked);
            return tracked;
          })
        );
        return { loaded, failed };
      },
      playBgm,
      stopBgm,
      playSfx(keyOrUrl, opts = {}) {
        if (disposed || muted) return;
        const audioCtx = ensureContext();
        if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
        const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
        const t = now();
        const prev = lastSfxAt.get(keyOrUrl);
        if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
        lastSfxAt.set(keyOrUrl, t);
        void resolveBuffer(keyOrUrl).then((buffer) => {
          if (disposed || muted || !buffer || !ctx || !sfxGain) return;
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          const baseRate = opts.rate ?? 1;
          const jitter = opts.jitter ?? 0;
          if (source.playbackRate) {
            source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
          }
          gain.gain.value = clamp01(opts.volume ?? 1);
          source.connect(gain);
          gain.connect(sfxGain);
          source.start();
        });
      },
      setMuted(next) {
        muteExplicitlySet = true;
        muted = Boolean(next);
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      },
      toggleMute() {
        muteExplicitlySet = true;
        muted = !muted;
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
        return muted;
      },
      isMuted: () => muted,
      setBgmVolume(volume) {
        bgmVolume = clamp01(volume);
        syncGains();
      },
      setSfxVolume(volume) {
        sfxVolume = clamp01(volume);
        syncGains();
      },
      dispose() {
        disposed = true;
        stopBgm();
        abort.abort();
        const toClose = ctx;
        ctx = null;
        masterGain = null;
        bgmGain = null;
        sfxGain = null;
        void toClose?.close?.().catch(() => {
        });
      }
    };
  }

  // src/audio/soundManager.ts
  var SoundManager = class {
    audio = createAudio({
      bgmVolume: 0.22,
      sfxVolume: 0.45,
      muteStorageKey: "typing_master_pro_muted"
    });
    sfxEnabled = true;
    ambientEnabled = false;
    bgmLoaded = false;
    unlocked = false;
    async init() {
      try {
        const res = await this.audio.load({
          ambient: "assets/audio/focus_ambient.mp3"
        });
        this.bgmLoaded = res.loaded.includes("ambient");
      } catch {
        this.bgmLoaded = false;
      }
    }
    unlock() {
      if (this.unlocked) return;
      this.unlocked = true;
      this.audio.unlock();
      if (this.ambientEnabled && this.bgmLoaded) {
        this.audio.playBgm("ambient", { loop: true, volume: 0.22, fadeMs: 600 });
      }
    }
    setSfxEnabled(enabled) {
      this.sfxEnabled = enabled;
    }
    setAmbientEnabled(enabled) {
      this.ambientEnabled = enabled;
      if (!this.unlocked) return;
      if (enabled && this.bgmLoaded) {
        this.audio.playBgm("ambient", { loop: true, volume: 0.22, fadeMs: 500 });
      } else {
        this.audio.stopBgm(400);
      }
    }
    playKeyClick(isSpace = false) {
      if (!this.sfxEnabled) return;
      this.unlock();
      const ctx = this.audio.context;
      const bus = this.audio.sfxGain;
      if (!ctx || !bus) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      const baseFreq = isSpace ? 190 : 320 + Math.random() * 45;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.032);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.035);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.04);
    }
    playError() {
      if (!this.sfxEnabled) return;
      this.unlock();
      const ctx = this.audio.context;
      const bus = this.audio.sfxGain;
      if (!ctx || !bus) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.1);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.11);
    }
    playComplete() {
      if (!this.sfxEnabled) return;
      this.unlock();
      const ctx = this.audio.context;
      const bus = this.audio.sfxGain;
      if (!ctx || !bus) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const now = ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.075;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(1e-3, start);
        gain.gain.linearRampToValueAtTime(0.16, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(1e-3, start + 0.28);
        osc.connect(gain);
        gain.connect(bus);
        osc.start(start);
        osc.stop(start + 0.3);
      });
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/ui/charts.ts
  function renderProgressChart(canvas, sessions, theme) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const cssWidth = Math.max(280, Math.floor(rect.width || 560));
    const cssHeight = Math.max(160, Math.floor(rect.height || 220));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(cssWidth * dpr);
    canvas.height = Math.floor(cssHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const isDark = theme === "dark";
    const bg = isDark ? "#111827" : "#ffffff";
    const gridColor = isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(15, 23, 42, 0.08)";
    const labelColor = isDark ? "#94a3b8" : "#64748b";
    const wpmColor = "#3b82f6";
    const accColor = "#10b981";
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cssWidth, cssHeight);
    const recent = [...sessions].reverse().slice(-15);
    const padL = 42;
    const padR = 42;
    const padT = 26;
    const padB = 28;
    const chartW = cssWidth - padL - padR;
    const chartH = cssHeight - padT - padB;
    if (recent.length === 0) {
      ctx.fillStyle = labelColor;
      ctx.font = '13px "SpaceMono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Complete a practice, lesson, or exam to see your progress curve", cssWidth / 2, cssHeight / 2);
      return;
    }
    const maxWpm = Math.max(40, Math.ceil((Math.max(...recent.map((s) => s.wpm)) + 10) / 10) * 10);
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.font = '11px "SpaceMono", monospace';
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const y = padT + chartH * i / steps;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + chartW, y);
      ctx.stroke();
      const wpmVal = Math.round(maxWpm - maxWpm * i / steps);
      ctx.fillStyle = labelColor;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(`${wpmVal}`, padL - 8, y);
      const accVal = Math.round(100 - 100 * i / steps);
      ctx.textAlign = "left";
      ctx.fillText(`${accVal}%`, padL + chartW + 6, y);
    }
    const getX = (idx) => recent.length === 1 ? padL + chartW / 2 : padL + chartW * idx / (recent.length - 1);
    const grad = ctx.createLinearGradient(0, padT, 0, padT + chartH);
    grad.addColorStop(0, isDark ? "rgba(59, 130, 246, 0.30)" : "rgba(59, 130, 246, 0.20)");
    grad.addColorStop(1, "rgba(59, 130, 246, 0.0)");
    ctx.beginPath();
    recent.forEach((s, idx) => {
      const x = getX(idx);
      const y = padT + chartH - s.wpm / maxWpm * chartH;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.lineTo(getX(recent.length - 1), padT + chartH);
    ctx.lineTo(getX(0), padT + chartH);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.beginPath();
    ctx.strokeStyle = wpmColor;
    ctx.lineWidth = 2.5;
    recent.forEach((s, idx) => {
      const x = getX(idx);
      const y = padT + chartH - s.wpm / maxWpm * chartH;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.beginPath();
    ctx.strokeStyle = accColor;
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    recent.forEach((s, idx) => {
      const x = getX(idx);
      const y = padT + chartH - Math.min(100, Math.max(0, s.accuracy)) / 100 * chartH;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    recent.forEach((s, idx) => {
      const x = getX(idx);
      const yWpm = padT + chartH - s.wpm / maxWpm * chartH;
      const yAcc = padT + chartH - Math.min(100, Math.max(0, s.accuracy)) / 100 * chartH;
      ctx.beginPath();
      ctx.fillStyle = wpmColor;
      ctx.arc(x, yWpm, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = accColor;
      ctx.arc(x, yAcc, 3, 0, Math.PI * 2);
      ctx.fill();
      if (recent.length <= 10 || idx % 2 === 0 || idx === recent.length - 1) {
        ctx.fillStyle = labelColor;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(`#${idx + 1}`, x, padT + chartH + 8);
      }
    });
    ctx.font = 'bold 11px "SpaceMono", monospace';
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.fillStyle = wpmColor;
    ctx.fillText("\u25CF WPM (Left)", padL, 6);
    ctx.fillStyle = accColor;
    ctx.fillText("--- Accuracy % (Right)", padL + 108, 6);
  }

  // src/ui/keyboard.ts
  var KEY_ROWS = [
    [
      { code: "1", label: "1", shift: "!", finger: "lp" },
      { code: "2", label: "2", shift: "@", finger: "lr" },
      { code: "3", label: "3", shift: "#", finger: "lm" },
      { code: "4", label: "4", shift: "$", finger: "li" },
      { code: "5", label: "5", shift: "%", finger: "li" },
      { code: "6", label: "6", shift: "^", finger: "ri" },
      { code: "7", label: "7", shift: "&", finger: "ri" },
      { code: "8", label: "8", shift: "*", finger: "rm" },
      { code: "9", label: "9", shift: "(", finger: "rr" },
      { code: "0", label: "0", shift: ")", finger: "rp" },
      { code: "-", label: "-", shift: "_", finger: "rp" },
      { code: "=", label: "=", shift: "+", finger: "rp" }
    ],
    [
      { code: "q", label: "Q", finger: "lp" },
      { code: "w", label: "W", finger: "lr" },
      { code: "e", label: "E", finger: "lm" },
      { code: "r", label: "R", finger: "li" },
      { code: "t", label: "T", finger: "li" },
      { code: "y", label: "Y", finger: "ri" },
      { code: "u", label: "U", finger: "ri" },
      { code: "i", label: "I", finger: "rm" },
      { code: "o", label: "O", finger: "rr" },
      { code: "p", label: "P", finger: "rp" },
      { code: "[", label: "[", shift: "{", finger: "rp" },
      { code: "]", label: "]", shift: "}", finger: "rp" }
    ],
    [
      { code: "a", label: "A", finger: "lp" },
      { code: "s", label: "S", finger: "lr" },
      { code: "d", label: "D", finger: "lm" },
      { code: "f", label: "F", finger: "li" },
      { code: "g", label: "G", finger: "li" },
      { code: "h", label: "H", finger: "ri" },
      { code: "j", label: "J", finger: "ri" },
      { code: "k", label: "K", finger: "rm" },
      { code: "l", label: "L", finger: "rr" },
      { code: ";", label: ";", shift: ":", finger: "rp" },
      { code: "'", label: "'", shift: '"', finger: "rp" }
    ],
    [
      { code: "z", label: "Z", finger: "lp" },
      { code: "x", label: "X", finger: "lr" },
      { code: "c", label: "C", finger: "lm" },
      { code: "v", label: "V", finger: "li" },
      { code: "b", label: "B", finger: "li" },
      { code: "n", label: "N", finger: "ri" },
      { code: "m", label: "M", finger: "ri" },
      { code: ",", label: ",", shift: "<", finger: "rm" },
      { code: ".", label: ".", shift: ">", finger: "rr" },
      { code: "/", label: "/", shift: "?", finger: "rp" }
    ],
    [{ code: " ", label: "SPACE", finger: "th", wide: "space" }]
  ];
  var FINGER_NAMES = {
    lp: "Left Pinky",
    lr: "Left Ring",
    lm: "Left Middle",
    li: "Left Index",
    ri: "Right Index",
    rm: "Right Middle",
    rr: "Right Ring",
    rp: "Right Pinky",
    th: "Either Thumb"
  };
  function findKeyForExpectedChar(expectedChar, language) {
    if (!expectedChar) return null;
    if (expectedChar === " ") {
      return KEY_ROWS[4][0];
    }
    if (language !== "english") {
      const firstUnit = Array.from(expectedChar)[0];
      for (const [latinKey, devChar] of Object.entries(INSCRIPT_KEY_MAP)) {
        if (devChar === firstUnit) {
          const lower2 = latinKey.toLowerCase();
          for (const row of KEY_ROWS) {
            for (const k of row) {
              if (k.code === lower2) return k;
            }
          }
        }
      }
    }
    const lower = expectedChar.toLowerCase();
    for (const row of KEY_ROWS) {
      for (const k of row) {
        if (k.code === lower || k.shift === expectedChar) {
          return k;
        }
      }
    }
    return null;
  }
  function renderVisualKeyboard(container, expectedChar, language, showDevanagariLegend) {
    const activeKey = findKeyForExpectedChar(expectedChar, language);
    const fingerText = activeKey ? `Next: "${expectedChar === " " ? "Space" : expectedChar}" \u2014 ${FINGER_NAMES[activeKey.finger]}` : "Rest fingers on A S D F  |  J K L ;";
    const rowsHtml = KEY_ROWS.map((row) => {
      const keysHtml = row.map((k) => {
        const isActive = activeKey?.code === k.code;
        const isHome = k.code === "f" || k.code === "j";
        const devLabel = showDevanagariLegend ? INSCRIPT_KEY_MAP[k.code] ?? "" : "";
        return `
          <div class="vk-key finger-${k.finger} ${k.wide ? "vk-" + k.wide : ""} ${isActive ? "vk-active" : ""} ${isHome ? "vk-home" : ""}">
            <span class="vk-main">${k.label}</span>
            ${devLabel ? `<span class="vk-sub">${devLabel}</span>` : ""}
          </div>
        `;
      }).join("");
      return `<div class="vk-row">${keysHtml}</div>`;
    }).join("");
    container.innerHTML = `
    <div class="vk-header">
      <span class="vk-hint">${fingerText}</span>
      <div class="vk-legend">
        <span class="vk-dot finger-lp">Pinky</span>
        <span class="vk-dot finger-lr">Ring</span>
        <span class="vk-dot finger-lm">Middle</span>
        <span class="vk-dot finger-li">Index</span>
        <span class="vk-dot finger-th">Thumb</span>
      </div>
    </div>
    <div class="vk-board">${rowsHtml}</div>
  `;
  }

  // src/app.ts
  function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function formatDateShort(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return iso;
    }
  }
  function langLabel(lang) {
    if (lang === "hindi") return "\u0939\u093F\u0928\u094D\u0926\u0940 (Hindi)";
    if (lang === "marathi") return "\u092E\u0930\u093E\u0920\u0940 (Marathi)";
    return "English (IN)";
  }
  function levelToDifficulty(level) {
    if (level === "beginner") return "easy";
    if (level === "advanced") return "difficult";
    return "medium";
  }
  function difficultyToLevel(diff) {
    if (diff === "easy") return "beginner";
    if (diff === "difficult") return "advanced";
    return "intermediate";
  }
  // src/engine/streak.ts
  var DAILY_PRACTICE_GOAL_SECONDS = 300;
  var STREAK_MILESTONES = [3, 7, 14, 30, 60, 100];
  function localDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  function dateFromKey(key) {
    const [year, month, day] = key.split("-").map(Number);
    return new Date(year, month - 1, day, 12, 0, 0, 0);
  }
  function shiftDate(date, amount) {
    const next = new Date(date);
    next.setDate(next.getDate() + amount);
    return next;
  }
  function calculatePracticeStreak(sessions, now = /* @__PURE__ */ new Date()) {
    const secondsByDay = /* @__PURE__ */ new Map();
    for (const session of sessions) {
      if (!Number.isFinite(session.elapsedSeconds) || session.elapsedSeconds < 60) continue;
      if (!Number.isFinite(session.correctChars) || session.correctChars < 30) continue;
      const completedAt = new Date(session.completedAt);
      if (Number.isNaN(completedAt.getTime())) continue;
      const key = localDateKey(completedAt);
      secondsByDay.set(key, (secondsByDay.get(key) ?? 0) + session.elapsedSeconds);
    }
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
    const todayKey = localDateKey(today);
    const todaySeconds = secondsByDay.get(todayKey) ?? 0;
    const todayCompleted = todaySeconds >= DAILY_PRACTICE_GOAL_SECONDS;
    let currentStreak = 0;
    const firstDay = todayCompleted ? 0 : -1;
    for (let offset = firstDay; ; offset--) {
      const key = localDateKey(shiftDate(today, offset));
      if ((secondsByDay.get(key) ?? 0) < DAILY_PRACTICE_GOAL_SECONDS) break;
      currentStreak++;
    }
    const completedKeys = [...secondsByDay.entries()].filter(([, seconds]) => seconds >= DAILY_PRACTICE_GOAL_SECONDS).map(([key]) => key).sort();
    let longestStreak = 0;
    let run = 0;
    let previous = null;
    for (const key of completedKeys) {
      const date = dateFromKey(key);
      if (previous && localDateKey(shiftDate(previous, 1)) === key) run++;
      else run = 1;
      longestStreak = Math.max(longestStreak, run);
      previous = date;
    }
    const week = Array.from({ length: 7 }, (_, index) => {
      const date = shiftDate(today, index - 6);
      const key = localDateKey(date);
      const seconds = secondsByDay.get(key) ?? 0;
      return { dateKey: key, label: date.toLocaleDateString("en-IN", { weekday: "short" }), minutes: Math.floor(seconds / 60), completed: seconds >= DAILY_PRACTICE_GOAL_SECONDS, isToday: key === todayKey };
    });
    const achievedMilestones = STREAK_MILESTONES.filter((milestone) => longestStreak >= milestone);
    const nextMilestone = STREAK_MILESTONES.find((milestone) => currentStreak < milestone) ?? null;
    return { currentStreak, longestStreak, todayMinutes: Math.floor(todaySeconds / 60), goalMinutes: DAILY_PRACTICE_GOAL_SECONDS / 60, todayCompleted, week, nextMilestone, achievedMilestones };
  }
  var TypingMasterApp = class {
    db = new TypingDatabase();
    sound = new SoundManager();
    root;
    currentView = "dashboard";
    screen = "title";
    mobileMenuOpen = false;
    // Practice selections
    practiceLanguage = "english";
    practiceLevel = "beginner";
    practiceDifficulty = "easy";
    practicePassageId = BUILTIN_PASSAGES[0].id;
    // Exam selections
    examDurationMinutes = 5;
    examLanguage = "english";
    examDifficulty = "medium";
    examStage = "setup";
    lastExamResult = null;
    // Lesson selections
    activeLessonId = BUILTIN_LESSONS[0].id;
    // Library filters
    libSearch = "";
    libLang = "all";
    libDiff = "all";
    libSource = "all";
    showAddPassageModal = false;
    // History filters & modal
    historyMode = "all";
    historyLang = "all";
    reviewSession = null;
    // Generic modal/toast state
    sessionResultModal = null;
    streakCelebrationDays = null;
    streakCelebrationKey = null;
    toastMessage = "";
    toastType = "info";
    toastTimerId = null;
    pendingConfirmClear = false;
    renamingProfileId = null;
    // Active typing engine state
    typing = null;
    // Loop & animation
    rafId = 0;
    lastFrameTime = 0;
    bgTime = 0;
    bgCanvas = null;
    constructor(root) {
      this.root = root;
    }
    async init() {
      await this.db.init(true);
      await this.sound.init();
      const prefs = this.db.getActiveProfile().preferences;
      this.practiceLanguage = prefs.defaultLanguage;
      this.examLanguage = prefs.defaultLanguage;
      this.sound.setSfxEnabled(prefs.soundEnabled);
      this.sound.setAmbientEnabled(prefs.ambientMusicEnabled);
      this.applyTheme();
      this.selectMatchingPracticePassage();
      this.render();
      this.registerWindowHandle();
      this.startLoop();
      window.addEventListener("resize", () => this.onResize());
      window.addEventListener("keydown", (e) => {
        if (this.screen !== "playing") return;
        const tag = e.target?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if (this.currentView === "dashboard" && (e.code === "Space" || e.code === "Enter")) {
          e.preventDefault();
          this.sound.unlock();
          this.navigate("practice");
          this.focusTypingInput();
        }
      });
    }
    getAllPassages() {
      return [...this.db.getCustomPassages(), ...BUILTIN_PASSAGES];
    }
    selectMatchingPracticePassage() {
      const all = this.getAllPassages();
      const match = all.find(
        (p) => p.language === this.practiceLanguage && p.difficulty === this.practiceDifficulty
      ) ?? all.find((p) => p.language === this.practiceLanguage) ?? all[0];
      if (match) {
        this.practicePassageId = match.id;
      }
    }
    applyTheme() {
      const prefs = this.db.getActiveProfile().preferences;
      document.documentElement.setAttribute("data-theme", prefs.theme);
      document.documentElement.style.setProperty("--typing-font-size", `${prefs.fontSize}px`);
    }
    showToast(msg, type = "info") {
      this.toastMessage = msg;
      this.toastType = type;
      const toastEl = document.getElementById("app-toast");
      if (toastEl) {
        toastEl.textContent = msg;
        toastEl.className = `toast toast-${type} toast-visible`;
      }
      if (this.toastTimerId !== null) {
        window.clearTimeout(this.toastTimerId);
      }
      this.toastTimerId = window.setTimeout(() => {
        this.toastMessage = "";
        const el = document.getElementById("app-toast");
        if (el) el.className = "toast";
      }, 3200);
    }
    registerWindowHandle() {
      const app = this;
      window.game = {
        get state() {
          const profile = app.db.getActiveProfile();
          const stats = app.db.getProfileStats(profile.id);
          const liveMetrics = app.typing ? computeTypingMetrics(
            app.typing.targetText,
            app.typing.typedText,
            app.typing.timer.elapsedSeconds,
            app.typing.wpmSamples
          ) : null;
          return {
            screen: app.screen,
            score: Math.round(liveMetrics?.wpm ?? stats.bestWpm),
            lives: 3,
            view: app.currentView,
            activeProfile: profile.name,
            wpm: liveMetrics?.wpm ?? stats.averageWpm,
            accuracy: liveMetrics?.accuracy ?? stats.averageAccuracy,
            isTypingActive: Boolean(app.typing && app.typing.started && !app.typing.finished),
            player: {
              name: profile.name,
              bestWpm: stats.bestWpm,
              totalTests: stats.totalTests
            }
          };
        },
        sim(seconds) {
          const steps = Math.max(1, Math.round(seconds * 10));
          const dtMs = seconds * 1e3 / steps;
          for (let i = 0; i < steps; i++) {
            app.stepSimulation(dtMs);
          }
        },
        pause() {
          if (app.typing && app.typing.started && !app.typing.finished) {
            app.typing.timer.pause();
            app.updateTypingUI();
          }
        },
        resume() {
          if (app.typing && app.typing.started && !app.typing.finished) {
            app.typing.timer.resume();
            app.updateTypingUI();
          }
        },
        navigate(view) {
          app.screen = "playing";
          app.navigate(view);
        }
      };
    }
    startLoop() {
      this.lastFrameTime = performance.now();
      const tick = (now) => {
        const dtMs = Math.min(100, Math.max(0, now - this.lastFrameTime));
        this.lastFrameTime = now;
        this.stepSimulation(dtMs);
        this.renderAmbientCanvas(dtMs);
        this.rafId = window.requestAnimationFrame(tick);
      };
      this.rafId = window.requestAnimationFrame(tick);
    }
    stepSimulation(dtMs) {
      this.bgTime += dtMs * 1e-3;
      if (!this.typing || !this.typing.started || this.typing.finished) return;
      if (this.typing.timer.isPaused) return;
      this.typing.timer.tick(dtMs);
      this.typing.sampleAccumulatorMs += dtMs;
      if (this.typing.sampleAccumulatorMs >= 2e3) {
        this.typing.sampleAccumulatorMs = 0;
        const m = computeTypingMetrics(
          this.typing.targetText,
          this.typing.typedText,
          this.typing.timer.elapsedSeconds
        );
        this.typing.wpmSamples.push(m.wpm);
      }
      this.updateLiveStatsBarOnly();
    }
    renderAmbientCanvas(_dtMs) {
      const canvas = this.bgCanvas;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;
      const isDark = this.db.getActiveProfile().preferences.theme === "dark";
      ctx.clearRect(0, 0, w, h);
      const count = 6;
      for (let i = 0; i < count; i++) {
        const x = (Math.sin(this.bgTime * 0.18 + i * 1.4) + 1) * 0.5 * w;
        const y = (Math.cos(this.bgTime * 0.14 + i * 1.9) + 1) * 0.5 * h;
        const r = 90 + i % 3 * 55;
        const grad = ctx.createRadialGradient(x, y, 4, x, y, r);
        if (isDark) {
          grad.addColorStop(0, i % 2 === 0 ? "rgba(59,130,246,0.08)" : "rgba(16,185,129,0.06)");
          grad.addColorStop(1, "rgba(15,23,42,0)");
        } else {
          grad.addColorStop(0, i % 2 === 0 ? "rgba(37,99,235,0.06)" : "rgba(13,148,136,0.05)");
          grad.addColorStop(1, "rgba(248,250,252,0)");
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    onResize() {
      this.syncAmbientCanvasSize();
      this.drawVisibleCharts();
    }
    syncAmbientCanvasSize() {
      const canvas = this.bgCanvas;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    drawVisibleCharts() {
      const theme = this.db.getActiveProfile().preferences.theme;
      const sessions = this.db.getSessionsForProfile();
      const dashChart = document.getElementById("dashboard-progress-chart");
      if (dashChart) {
        renderProgressChart(dashChart, sessions, theme);
      }
      const histChart = document.getElementById("history-progress-chart");
      if (histChart) {
        renderProgressChart(histChart, this.getFilteredHistory(), theme);
      }
    }
    navigate(view) {
      this.currentView = view;
      this.mobileMenuOpen = false;
      this.pendingConfirmClear = false;
      this.renamingProfileId = null;
      if (view === "practice") {
        this.preparePracticeSession();
      } else if (view === "lessons") {
        this.prepareLessonSession(this.activeLessonId);
      } else if (view === "exam") {
        if (this.examStage !== "active") {
          this.typing = null;
        }
      } else {
        if (this.typing && this.typing.started && !this.typing.finished) {
          this.typing.timer.pause();
        }
      }
      this.render();
    }
    preparePracticeSession(passage) {
      const chosen = passage ?? this.getAllPassages().find((p) => p.id === this.practicePassageId) ?? BUILTIN_PASSAGES[0];
      this.practicePassageId = chosen.id;
      this.practiceLanguage = chosen.language;
      this.practiceDifficulty = chosen.difficulty;
      this.practiceLevel = chosen.level;
      this.typing = {
        mode: "practice",
        title: chosen.title,
        language: chosen.language,
        difficulty: chosen.difficulty,
        targetText: chosen.text,
        typedText: "",
        timer: new SessionTimer({ mode: "elapsed" }),
        started: false,
        finished: false,
        wpmSamples: [],
        sampleAccumulatorMs: 0,
        lastEvalLength: 0
      };
    }
    prepareLessonSession(lessonId) {
      const lesson = BUILTIN_LESSONS.find((l) => l.id === lessonId) ?? BUILTIN_LESSONS[0];
      this.activeLessonId = lesson.id;
      this.typing = {
        mode: "lesson",
        title: `Lesson ${lesson.order}: ${lesson.title}`,
        language: lesson.language,
        difficulty: lesson.difficulty,
        targetText: lesson.text,
        typedText: "",
        timer: new SessionTimer({ mode: "elapsed" }),
        started: false,
        finished: false,
        wpmSamples: [],
        sampleAccumulatorMs: 0,
        lesson,
        lastEvalLength: 0
      };
    }
    startExamSession() {
      const all = this.getAllPassages();
      const matching = all.filter(
        (p) => p.language === this.examLanguage && p.difficulty === this.examDifficulty
      );
      const fallback = all.filter((p) => p.language === this.examLanguage);
      const pool = matching.length > 0 ? matching : fallback.length > 0 ? fallback : BUILTIN_PASSAGES;
      const minChars = Math.max(400, this.examDurationMinutes * 260);
      const chunks = [];
      let totalLen = 0;
      let idx = 0;
      while (totalLen < minChars) {
        const text = pool[idx % pool.length].text;
        chunks.push(text);
        totalLen += text.length;
        idx++;
      }
      const combinedText = chunks.join(" ");
      this.examStage = "active";
      this.lastExamResult = null;
      const timer = new SessionTimer({
        mode: "countdown",
        durationSeconds: this.examDurationMinutes * 60,
        onExpire: () => {
          void this.finishCurrentTypingSession(true);
        }
      });
      this.typing = {
        mode: "exam",
        title: `${this.examDurationMinutes}-Min ${langLabel(this.examLanguage)} Exam`,
        language: this.examLanguage,
        difficulty: this.examDifficulty,
        targetText: combinedText,
        typedText: "",
        timer,
        started: true,
        finished: false,
        wpmSamples: [],
        sampleAccumulatorMs: 0,
        durationMinutes: this.examDurationMinutes,
        lastEvalLength: 0
      };
      this.typing.timer.start();
      this.render();
      this.focusTypingInput();
    }
    async finishCurrentTypingSession(autoSubmitted = false) {
      if (!this.typing || this.typing.finished) return;
      this.typing.finished = true;
      this.typing.timer.stop();
      this.sound.playComplete();
      const elapsed = Math.max(0.5, this.typing.timer.elapsedSeconds);
      const evalRes = evaluateTyping(this.typing.targetText, this.typing.typedText);
      const metrics = computeTypingMetrics(
        this.typing.targetText,
        this.typing.typedText,
        elapsed,
        this.typing.wpmSamples
      );
      let passed;
      if (this.typing.mode === "lesson" && this.typing.lesson) {
        passed = metrics.wpm >= this.typing.lesson.targetWpm && metrics.accuracy >= this.typing.lesson.targetAccuracy;
      } else if (this.typing.mode === "exam") {
        passed = metrics.wpm >= 25 && metrics.accuracy >= 85;
      }
      const activeProfileId = this.db.getActiveProfile().id;
      const streakBefore = calculatePracticeStreak(this.db.getSessionsForProfile(activeProfileId));
      const saved = await this.db.saveSession({
        mode: this.typing.mode,
        language: this.typing.language,
        difficulty: this.typing.difficulty,
        title: this.typing.title,
        lessonId: this.typing.lesson?.id,
        durationMinutes: this.typing.durationMinutes,
        wpm: metrics.wpm,
        rawWpm: metrics.rawWpm,
        cpm: metrics.cpm,
        accuracy: metrics.accuracy,
        consistency: metrics.consistency,
        correctChars: metrics.correctChars,
        incorrectChars: metrics.incorrectChars,
        extraChars: metrics.extraChars,
        totalTypedChars: metrics.totalTypedChars,
        totalTypedWords: metrics.totalTypedWords,
        elapsedSeconds: metrics.elapsedSeconds,
        mistakes: evalRes.mistakes,
        passed
      });
      const streakAfter = calculatePracticeStreak(this.db.getSessionsForProfile(activeProfileId));
      const now = new Date();
      const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      const celebrationKey = `${activeProfileId}:${todayKey}`;
      if (!streakBefore.todayCompleted && streakAfter.todayCompleted && this.streakCelebrationKey !== celebrationKey) {
        this.streakCelebrationDays = streakAfter.currentStreak;
        this.streakCelebrationKey = celebrationKey;
      }
      if (this.typing.mode === "exam") {
        this.examStage = "result";
        this.lastExamResult = saved;
        this.showToast(
          autoSubmitted ? "Time is up! Exam submitted automatically." : "Exam submitted and saved.",
          "success"
        );
        this.render();
      } else {
        this.sessionResultModal = saved;
        this.showToast("Session completed and saved to history!", "success");
        this.render();
      }
    }
    handleTypingInput(newValue) {
      if (!this.typing || this.typing.finished || this.typing.timer.isPaused) return;
      this.sound.unlock();
      const prefs = this.db.getActiveProfile().preferences;
      if (prefs.strictBackspace && newValue.length < this.typing.typedText.length) {
        const inputEl = document.getElementById("typing-hidden-input");
        if (inputEl) inputEl.value = this.typing.typedText;
        return;
      }
      if (!this.typing.started && newValue.length > 0) {
        this.typing.started = true;
        this.typing.timer.start();
      }
      const prevLen = splitGraphemes(this.typing.typedText).length;
      this.typing.typedText = newValue;
      const evalRes = evaluateTyping(this.typing.targetText, this.typing.typedText);
      if (evalRes.totalTypedChars > prevLen) {
        const lastIdx = evalRes.totalTypedChars - 1;
        const lastChar = evalRes.chars[lastIdx];
        if (lastChar && (lastChar.status === "incorrect" || lastChar.status === "extra")) {
          this.sound.playError();
        } else {
          this.sound.playKeyClick(lastChar?.typed === " ");
        }
      }
      this.updateTypingUI();
      if (evalRes.isComplete && this.typing.mode !== "exam") {
        void this.finishCurrentTypingSession(false);
      }
    }
    handleDevanagariKeydown(e) {
      if (!this.typing || this.typing.finished || this.typing.timer.isPaused) return;
      const prefs = this.db.getActiveProfile().preferences;
      if (this.typing.language === "english" || !prefs.devanagariPhoneticHelper || e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }
      const mapped = mapKeyToDevanagari(e.key);
      if (!mapped) return;
      e.preventDefault();
      const inputEl = e.target;
      const nextVal = this.typing.typedText + mapped;
      inputEl.value = nextVal;
      this.handleTypingInput(nextVal);
    }
    focusTypingInput() {
      window.requestAnimationFrame(() => {
        const el = document.getElementById("typing-hidden-input");
        if (el) {
          el.focus({ preventScroll: true });
        }
      });
    }
    updateLiveStatsBarOnly() {
      if (!this.typing) return;
      const m = computeTypingMetrics(
        this.typing.targetText,
        this.typing.typedText,
        this.typing.timer.elapsedSeconds,
        this.typing.wpmSamples
      );
      const set = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      set("stat-wpm", `${m.wpm}`);
      set("stat-acc", `${m.totalTypedChars === 0 ? 100 : m.accuracy}%`);
      set("stat-cpm", `${m.cpm}`);
      set("stat-err", `${m.incorrectChars}`);
      set("stat-cons", `${m.consistency}%`);
      set("stat-words", `${m.totalTypedWords}`);
      set("stat-time", this.typing.timer.formatTime());
      const timerBadge = document.getElementById("exam-timer-badge");
      if (timerBadge && this.typing.mode === "exam") {
        const rem = this.typing.timer.remainingSeconds;
        timerBadge.classList.toggle("timer-warn", rem <= 60 && rem > 15);
        timerBadge.classList.toggle("timer-danger", rem <= 15);
      }
      const bar = document.getElementById("typing-progress-fill");
      if (bar) {
        bar.style.width = `${m.progressPercent}%`;
      }
    }
    updateTypingUI() {
      if (!this.typing) return;
      this.updateLiveStatsBarOnly();
      const displayEl = document.getElementById("typing-passage-display");
      if (!displayEl) return;
      const evalRes = evaluateTyping(this.typing.targetText, this.typing.typedText);
      const cursorIndex = evalRes.totalTypedChars;
      const prefs = this.db.getActiveProfile().preferences;
      const spans = evalRes.chars.map((c, idx) => {
        const isCurrent = idx === cursorIndex;
        const charText = c.status === "extra" ? c.typed : c.expected;
        const displayChar = charText === " " ? c.status === "incorrect" ? "\xB7" : " " : escapeHtml(charText);
        const cls = `t-char t-${c.status}${isCurrent ? " t-current" : ""}${isCurrent && prefs.smoothCaret ? " t-smooth" : ""}`;
        return `<span class="${cls}"${isCurrent ? ' id="active-caret-char"' : ""}>${displayChar}</span>`;
      }).join("");
      displayEl.innerHTML = spans;
      const caretEl = document.getElementById("active-caret-char");
      if (caretEl) {
        const targetTop = caretEl.offsetTop;
        const viewTop = displayEl.scrollTop;
        const viewBottom = viewTop + displayEl.clientHeight;
        if (targetTop + caretEl.offsetHeight > viewBottom - 8 || targetTop < viewTop + 4) {
          displayEl.scrollTop = Math.max(0, targetTop - Math.floor(displayEl.clientHeight * 0.35));
        }
      }
      const vkEl = document.getElementById("visual-keyboard-container");
      if (vkEl) {
        const nextExpected = evalRes.chars[cursorIndex]?.expected ?? "";
        renderVisualKeyboard(
          vkEl,
          nextExpected,
          this.typing.language,
          this.typing.language !== "english" && prefs.devanagariPhoneticHelper
        );
      }
      const pauseBtn = document.getElementById("btn-pause-typing");
      if (pauseBtn) {
        pauseBtn.textContent = this.typing.timer.isPaused ? "\u25B6 Resume" : "Pause";
      }
      const pauseMask = document.getElementById("typing-paused-mask");
      if (pauseMask) {
        pauseMask.classList.toggle("hidden", !this.typing.timer.isPaused);
      }
    }
    getFilteredPassages() {
      const q = this.libSearch.trim().toLowerCase();
      return this.getAllPassages().filter((p) => {
        if (this.libLang !== "all" && p.language !== this.libLang) return false;
        if (this.libDiff !== "all" && p.difficulty !== this.libDiff) return false;
        if (this.libSource === "builtin" && p.isCustom) return false;
        if (this.libSource === "custom" && !p.isCustom) return false;
        if (q) {
          const hay = `${p.title} ${p.category} ${p.text}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }
    getFilteredHistory() {
      return this.db.getSessionsForProfile().filter((s) => {
        if (this.historyMode !== "all" && s.mode !== this.historyMode) return false;
        if (this.historyLang !== "all" && s.language !== this.historyLang) return false;
        return true;
      });
    }
    // ===================== RENDERING =====================
    render() {
      const profile = this.db.getActiveProfile();
      const prefs = profile.preferences;
      const stats = this.db.getProfileStats(profile.id);
      const navItems = [
        { id: "dashboard", icon: "\u229E", label: "Dashboard" },
        { id: "practice", icon: "\u2328", label: "Typing Practice" },
        { id: "exam", icon: "\u23F1", label: "Typing Exam" },
        { id: "lessons", icon: "\u25A4", label: "Lessons" },
        { id: "library", icon: "\u25EB", label: "Passage Library" },
        { id: "history", icon: "\u2197", label: "Results & History" },
        { id: "profiles", icon: "\u25C9", label: "User Profiles" },
        { id: "settings", icon: "\u2699", label: "Settings" }
      ];
      this.root.innerHTML = `
      <canvas id="ambient-bg-canvas" aria-hidden="true"></canvas>

      ${this.screen === "title" ? this.renderWelcomeOverlay() : `<div class="app-shell">
        <aside class="sidebar ${this.mobileMenuOpen ? "sidebar-open" : ""}">
          <div class="sidebar-brand">
            <div class="brand-logo">TM</div>
            <div class="brand-copy">
              <div class="brand-title">Typing Master Pro</div>
              <div class="brand-sub">Desktop Typing Tutor</div>
            </div>
            <button class="mobile-close-btn" id="btn-close-nav" aria-label="Close Menu">\u2715</button>
          </div>

          <button class="profile-pill" id="btn-sidebar-profile" title="Switch Profile">
            <span class="avatar-badge" style="background:${profile.avatarColor}">${escapeHtml(profile.name.slice(0, 2).toUpperCase())}</span>
            <span class="profile-pill-info">
              <span class="profile-pill-name">${escapeHtml(profile.name)}</span>
              <span class="profile-pill-meta">${stats.totalTests} tests \xB7 ${stats.bestWpm} best WPM</span>
            </span>
          </button>

          <nav class="sidebar-nav" aria-label="Main Navigation">
            ${navItems.map(
        (item) => `
              <button class="nav-item ${this.currentView === item.id ? "active" : ""}" data-nav="${item.id}">
                <span class="nav-icon">${item.icon}</span>
                <span class="nav-label">${item.label}</span>
              </button>`
      ).join("")}
          </nav>

          <div class="sidebar-footer">
            <button class="icon-toggle-btn" id="btn-quick-theme" title="Toggle Light / Dark Theme">
              ${prefs.theme === "dark" ? "\u2600 Light" : "\u263E Dark"}
            </button>
            <button class="icon-toggle-btn ${prefs.ambientMusicEnabled ? "active" : ""}" id="btn-quick-ambient" title="Toggle Ambient Focus Music">
              ${prefs.ambientMusicEnabled ? "\u266B Music On" : "\u266B Music Off"}
            </button>
          </div>
        </aside>

        <div class="main-column">
          <header class="mobile-topbar">
            <button class="mobile-menu-btn" id="btn-open-nav" aria-label="Open Navigation">\u2630</button>
            <span class="mobile-topbar-title">Typing Master Pro</span>
            <button class="mobile-theme-btn" id="btn-mobile-theme">${prefs.theme === "dark" ? "\u2600" : "\u263E"}</button>
          </header>

          <main class="view-container">
            ${this.renderCurrentView()}
          </main>
        </div>
      </div>`}

      ${this.sessionResultModal ? this.renderSessionModal(this.sessionResultModal) : ""}
      ${this.reviewSession ? this.renderSessionModal(this.reviewSession, true) : ""}
      ${this.showAddPassageModal ? this.renderAddPassageModal() : ""}
      ${this.streakCelebrationDays !== null ? this.renderStreakCelebration() : ""}

      <div id="app-toast" class="toast ${this.toastMessage ? `toast-${this.toastType} toast-visible` : ""}">${escapeHtml(this.toastMessage)}</div>
    `;
      this.bgCanvas = document.getElementById("ambient-bg-canvas");
      this.syncAmbientCanvasSize();
      this.bindEvents();
      this.drawVisibleCharts();
      if (this.typing && (this.currentView === "practice" || this.currentView === "lessons" || this.currentView === "exam" && this.examStage === "active")) {
        this.updateTypingUI();
      }
    }
    renderStreakCelebration() {
      const profile = this.db.getActiveProfile();
      const streak = calculatePracticeStreak(this.db.getSessionsForProfile(profile.id));
      const days = this.streakCelebrationDays ?? streak.currentStreak;
      const confetti = Array.from({ length: 28 }, (_, index) => `<i class="streak-confetti-piece piece-${index % 7}" style="--piece:${index};--delay:${index * 18}ms;--x:${(index - 14) * 19}px;--rot:${index * 93}deg;"></i>`).join("");
      return `
      <div class="streak-celebration-backdrop" role="dialog" aria-modal="true" aria-labelledby="streak-celebration-title">
        <div class="streak-confetti" aria-hidden="true">${confetti}</div>
        <section class="streak-celebration-card">
          <div class="streak-celebration-glow" aria-hidden="true"></div>
          <div class="streak-celebration-flame" aria-hidden="true"><svg viewBox="0 0 100 120" role="img"><path d="M53 4C57 27 34 31 39 53 27 43 24 35 27 24 9 43 5 62 12 82c7 22 23 34 41 34 23 0 39-17 39-39 0-21-14-39-39-73Z" fill="#ff8a00"/><path d="M53 55c2 12-9 17-6 29-7-5-10-12-8-20-9 10-10 23-3 32 5 7 12 10 20 8 13-3 19-16 14-28-3-8-10-14-17-21Z" fill="#ffd34e"/></svg></div>
          <div class="streak-celebration-kicker">DAILY GOAL COMPLETED</div>
          <div class="streak-celebration-number">${days}</div>
          <h2 id="streak-celebration-title">Day${days === 1 ? "" : "s"} Streak!</h2>
          <p>Your typing habit is getting stronger. Keep the rhythm going!</p>
          <div class="streak-celebration-week">${streak.week.map((day) => `<div class="${day.completed ? "is-done" : ""} ${day.isToday ? "is-today" : ""}"><span>${day.label}</span><i>${day.completed ? "✓" : "·"}</i></div>`).join("")}</div>
          <button class="btn btn-primary streak-celebration-continue" id="btn-close-streak-celebration">Continue practicing</button>
        </section>
      </div>
    `;
    }
    renderWelcomeOverlay() {
      const profile = this.db.getActiveProfile();
      return `
      <div class="welcome-overlay" id="welcome-overlay">
        <div class="welcome-card">
          <div class="welcome-badge">OFFLINE DESKTOP EDITION \xB7 EN / \u0939\u093F\u0928\u094D\u0926\u0940 / \u092E\u0930\u093E\u0920\u0940</div>
          <h1 class="welcome-title">Typing Master Pro</h1>
          <p class="welcome-desc">
            Build effortless speed and precision with real-time WPM telemetry, structured finger-placement lessons, timed examinations, and full Unicode Devanagari support.
          </p>
          <div class="welcome-features">
            <div class="wf-item"><strong>5-Char WPM Engine</strong><span>Live WPM, CPM, Accuracy & Consistency</span></div>
            <div class="wf-item"><strong>3 Languages</strong><span>English (IN), Hindi & Marathi InScript</span></div>
            <div class="wf-item"><strong>6 Exam Modes</strong><span>5 to 60 min auto-submit exams</span></div>
          </div>
          <div class="welcome-actions">
            <button class="btn btn-primary btn-lg" id="start-app-btn">Start Typing</button>
            <span class="welcome-profile-note">Active Profile: <strong>${escapeHtml(profile.name)}</strong></span>
          </div>
        </div>
      </div>
    `;
    }
    renderCurrentView() {
      switch (this.currentView) {
        case "dashboard":
          return this.renderDashboardView();
        case "practice":
          return this.renderPracticeView();
        case "exam":
          return this.renderExamView();
        case "lessons":
          return this.renderLessonsView();
        case "library":
          return this.renderLibraryView();
        case "history":
          return this.renderHistoryView();
        case "profiles":
          return this.renderProfilesView();
        case "settings":
          return this.renderSettingsView();
      }
    }
    renderDashboardView() {
      const profile = this.db.getActiveProfile();
      const stats = this.db.getProfileStats(profile.id);
      const recent = this.db.getSessionsForProfile(profile.id).slice(0, 5);
      const completedLessons = this.db.getCompletedLessonIds(profile.id).size;
      const streak = calculatePracticeStreak(this.db.getSessionsForProfile(profile.id));
      const streakProgress = streak.todayCompleted ? 100 : Math.min(99, Math.round(streak.todayMinutes / streak.goalMinutes * 100));
      const nextMilestoneText = streak.nextMilestone ? `${Math.max(0, streak.nextMilestone - streak.currentStreak)} days to ${streak.nextMilestone}-day badge` : "All streak milestones unlocked";
      return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Welcome back, ${escapeHtml(profile.name)}</h1>
          <p class="page-subtitle">Track your typing accuracy, speed milestones, and daily practice streaks.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" data-quick-nav="practice">\u2328 Start Practice</button>
          <button class="btn btn-accent" data-quick-nav="exam">\u23F1 Take Exam</button>
        </div>
      </div>

      <section class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Tests Completed</div>
          <div class="kpi-value">${stats.totalTests}</div>
          <div class="kpi-sub">${stats.practiceCount} practice \xB7 ${stats.examCount} exams \xB7 ${stats.lessonCount} lessons</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Average WPM</div>
          <div class="kpi-value accent-text">${stats.averageWpm}</div>
          <div class="kpi-sub">Standard 5-char word formula</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Average Accuracy</div>
          <div class="kpi-value success-text">${stats.averageAccuracy}%</div>
          <div class="kpi-sub">${stats.totalWordsTyped} total words typed</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Best WPM</div>
          <div class="kpi-value">${stats.bestWpm}</div>
          <div class="kpi-sub">${completedLessons}/${BUILTIN_LESSONS.length} lessons passed</div>
        </div>
      </section>

      <section class="card streak-card" aria-label="Daily practice streak">
        <div class="streak-topline">
          <div>
            <div class="streak-eyebrow">YOUR PRACTICE RHYTHM</div>
            <h2 class="streak-heading">${streak.currentStreak > 0 ? "🔥" : "🌱"} ${streak.currentStreak} day${streak.currentStreak === 1 ? "" : "s"} in a row</h2>
            <p class="streak-caption">A day counts after ${streak.goalMinutes} minutes of meaningful typing practice.</p>
          </div>
          <div class="streak-best"><span>PERSONAL BEST</span><strong>🏆 ${streak.longestStreak} days</strong></div>
        </div>
        <div class="streak-goal-row">
          <div class="streak-goal-copy"><strong>${streak.todayCompleted ? "Daily goal complete" : `${Math.min(streak.todayMinutes, streak.goalMinutes)} / ${streak.goalMinutes} min today`}</strong><span>${streak.todayCompleted ? "Nice work. Your practice day is secured." : `${Math.max(0, streak.goalMinutes - streak.todayMinutes)} min left to complete today’s goal`}</span></div>
          <span class="streak-percent">${streakProgress}%</span>
        </div>
        <div class="streak-progress-track"><div class="streak-progress-fill ${streak.todayCompleted ? "is-complete" : ""}" style="width:${streakProgress}%"></div></div>
        <div class="streak-week" aria-label="Last seven days practice activity">
          ${streak.week.map((day) => `<div class="streak-day ${day.completed ? "is-done" : ""} ${day.isToday ? "is-today" : ""}"><span>${day.label}</span><i title="${day.minutes} practice minutes">${day.completed ? "✓" : day.minutes > 0 ? "·" : "—"}</i></div>`).join("")}
        </div>
        <div class="streak-footer"><span>🏅 ${nextMilestoneText}</span><span>Longest streak: ${streak.longestStreak} days</span></div>
      </section>

      <div class="dashboard-split">
        <section class="card">
          <div class="card-header">
            <h2>Progress Overview</h2>
            <button class="btn btn-ghost btn-sm" data-quick-nav="history">Full Analytics \u2192</button>
          </div>
          <div class="chart-wrap">
            <canvas id="dashboard-progress-chart"></canvas>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h2>Recent Activity</h2>
            <button class="btn btn-ghost btn-sm" data-quick-nav="lessons">Lessons \u2192</button>
          </div>
          ${recent.length === 0 ? `<div class="empty-state">
                  <p>No completed sessions yet.</p>
                  <button class="btn btn-primary btn-sm" data-quick-nav="practice">Start Your First Session</button>
                </div>` : `<div class="activity-list">
                  ${recent.map(
        (s) => `
                    <div class="activity-row" data-review-session="${s.id}">
                      <div class="activity-main">
                        <span class="badge badge-${s.mode}">${s.mode}</span>
                        <div>
                          <div class="activity-title">${escapeHtml(s.title)}</div>
                          <div class="activity-meta">${langLabel(s.language)} \xB7 ${formatDateShort(s.completedAt)}</div>
                        </div>
                      </div>
                      <div class="activity-metrics">
                        <strong>${s.wpm} WPM</strong>
                        <span>${s.accuracy}% acc</span>
                      </div>
                    </div>`
      ).join("")}
                </div>`}
        </section>
      </div>
    `;
    }
    renderPracticeView() {
      const prefs = this.db.getActiveProfile().preferences;
      const allPassages = this.getAllPassages().filter(
        (p) => p.language === this.practiceLanguage
      );
      const activePassage = allPassages.find((p) => p.id === this.practicePassageId) ?? allPassages[0];
      return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Typing Practice</h1>
          <p class="page-subtitle">Practice in English, Hindi, or Marathi with live accuracy and WPM telemetry.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-ghost" id="btn-pause-typing">\u23F8 Pause</button>
          <button class="btn btn-secondary" id="btn-restart-typing">\u21BB Restart</button>
          <button class="btn btn-primary" id="btn-finish-typing">\u2713 Finish</button>
        </div>
      </div>

      <section class="card controls-bar">
        <div class="control-group">
          <label for="sel-practice-lang">Language</label>
          <select id="sel-practice-lang">
            <option value="english" ${this.practiceLanguage === "english" ? "selected" : ""}>English (India)</option>
            <option value="hindi" ${this.practiceLanguage === "hindi" ? "selected" : ""}>\u0939\u093F\u0928\u094D\u0926\u0940 (Hindi)</option>
            <option value="marathi" ${this.practiceLanguage === "marathi" ? "selected" : ""}>\u092E\u0930\u093E\u0920\u0940 (Marathi)</option>
          </select>
        </div>

        <div class="control-group">
          <label for="sel-practice-level">Level</label>
          <select id="sel-practice-level">
            <option value="beginner" ${this.practiceLevel === "beginner" ? "selected" : ""}>Beginner</option>
            <option value="intermediate" ${this.practiceLevel === "intermediate" ? "selected" : ""}>Intermediate</option>
            <option value="advanced" ${this.practiceLevel === "advanced" ? "selected" : ""}>Advanced</option>
          </select>
        </div>

        <div class="control-group">
          <label for="sel-practice-diff">Difficulty</label>
          <select id="sel-practice-diff">
            <option value="easy" ${this.practiceDifficulty === "easy" ? "selected" : ""}>Easy</option>
            <option value="medium" ${this.practiceDifficulty === "medium" ? "selected" : ""}>Medium</option>
            <option value="difficult" ${this.practiceDifficulty === "difficult" ? "selected" : ""}>Difficult</option>
          </select>
        </div>

        <div class="control-group control-grow">
          <label for="sel-practice-passage">Passage</label>
          <select id="sel-practice-passage">
            ${allPassages.map(
        (p) => `<option value="${p.id}" ${p.id === activePassage?.id ? "selected" : ""}>${escapeHtml(p.title)} (${p.difficulty})</option>`
      ).join("")}
          </select>
        </div>

        ${this.practiceLanguage !== "english" ? `<label class="inline-check">
                <input type="checkbox" id="chk-devanagari-helper" ${prefs.devanagariPhoneticHelper ? "checked" : ""} />
                <span>InScript Key Helper</span>
              </label>` : ""}
      </section>

      ${this.renderTypingWorkspace(prefs.showVisualKeyboard)}
    `;
    }
    renderTypingWorkspace(showKeyboard, isExam = false) {
      return `
      <section class="stats-strip">
        <div class="stat-pill"><span>WPM</span><strong id="stat-wpm">0</strong></div>
        <div class="stat-pill"><span>Accuracy</span><strong id="stat-acc">100%</strong></div>
        <div class="stat-pill"><span>CPM</span><strong id="stat-cpm">0</strong></div>
        <div class="stat-pill"><span>Errors</span><strong id="stat-err">0</strong></div>
        <div class="stat-pill"><span>Consistency</span><strong id="stat-cons">100%</strong></div>
        <div class="stat-pill ${isExam ? "stat-pill-timer" : ""}" id="exam-timer-badge">
          <span>${isExam ? "Remaining" : "Elapsed"}</span>
          <strong id="stat-time">${this.typing?.timer.formatTime() ?? "00:00"}</strong>
        </div>
      </section>

      <div class="progress-track"><div class="progress-fill" id="typing-progress-fill" style="width:0%"></div></div>

      <section class="card typing-stage" id="typing-stage-box" tabindex="0">
        <div class="typing-stage-hint">
          <span>Click anywhere in the text box and start typing.</span>
          <span class="mono-meta">Words: <strong id="stat-words">0</strong></span>
        </div>
        <div class="typing-passage ${this.typing?.language !== "english" ? "devanagari-text" : ""}" id="typing-passage-display"></div>
        <textarea
          id="typing-hidden-input"
          class="typing-hidden-input"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          spellcheck="false"
          aria-label="Typing input area"
        >${escapeHtml(this.typing?.typedText ?? "")}</textarea>
        <div class="typing-paused-mask hidden" id="typing-paused-mask">
          <div class="paused-box">
            <h3>Session Paused</h3>
            <button class="btn btn-primary" id="btn-resume-overlay">\u25B6 Resume Typing</button>
          </div>
        </div>
      </section>

      ${showKeyboard ? `<section class="card keyboard-card" id="visual-keyboard-container"></section>` : ""}
    `;
    }
    renderExamView() {
      if (this.examStage === "active" && this.typing) {
        return `
        <div class="view-header">
          <div>
            <h1 class="page-title">${escapeHtml(this.typing.title)}</h1>
            <p class="page-subtitle">Examination in progress \u2014 timer will automatically submit when time expires.</p>
          </div>
          <div class="header-actions">
            <button class="btn btn-ghost" id="btn-pause-typing">\u23F8 Pause</button>
            <button class="btn btn-danger" id="btn-submit-exam-now">Submit Exam Now</button>
          </div>
        </div>
        ${this.renderTypingWorkspace(false, true)}
      `;
      }
      if (this.examStage === "result" && this.lastExamResult) {
        const r = this.lastExamResult;
        return `
        <div class="view-header">
          <div>
            <h1 class="page-title">Examination Result</h1>
            <p class="page-subtitle">${escapeHtml(r.title)} \xB7 Completed ${formatDateShort(r.completedAt)}</p>
          </div>
          <div class="header-actions">
            <button class="btn btn-secondary" id="btn-exam-new">Configure New Exam</button>
            <button class="btn btn-primary" data-quick-nav="history">View History</button>
          </div>
        </div>

        <section class="card exam-result-hero">
          <div class="result-badge ${r.passed ? "badge-pass" : "badge-review"}">
            ${r.passed ? "\u2713 QUALIFIED" : "KEEP PRACTICING"}
          </div>
          <div class="result-primary-metrics">
            <div class="rpm-box"><span>Net WPM</span><strong>${r.wpm}</strong></div>
            <div class="rpm-box"><span>Accuracy</span><strong>${r.accuracy}%</strong></div>
            <div class="rpm-box"><span>CPM</span><strong>${r.cpm}</strong></div>
            <div class="rpm-box"><span>Consistency</span><strong>${r.consistency}%</strong></div>
          </div>
          <div class="result-detail-grid">
            <div><span>Correct Characters</span><strong>${r.correctChars}</strong></div>
            <div><span>Incorrect Characters</span><strong>${r.incorrectChars}</strong></div>
            <div><span>Total Typed Words</span><strong>${r.totalTypedWords}</strong></div>
            <div><span>Time Elapsed</span><strong>${Math.round(r.elapsedSeconds)}s</strong></div>
          </div>
          ${this.renderMistakeListHtml(r)}
        </section>
      `;
      }
      const durations = [5, 10, 15, 20, 30, 60];
      return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Typing Examination</h1>
          <p class="page-subtitle">Timed certification-style exams with automatic submission and detailed scoring.</p>
        </div>
      </div>

      <div class="exam-setup-grid">
        <section class="card">
          <h2>Exam Configuration</h2>
          <div class="form-section">
            <label class="form-label">Select Duration</label>
            <div class="duration-grid">
              ${durations.map(
        (d) => `
                <button class="duration-btn ${this.examDurationMinutes === d ? "active" : ""}" data-exam-dur="${d}">
                  <strong>${d}</strong><span>min</span>
                </button>`
      ).join("")}
            </div>
          </div>

          <div class="form-row-2">
            <div class="control-group">
              <label for="sel-exam-lang">Language</label>
              <select id="sel-exam-lang">
                <option value="english" ${this.examLanguage === "english" ? "selected" : ""}>English (India)</option>
                <option value="hindi" ${this.examLanguage === "hindi" ? "selected" : ""}>\u0939\u093F\u0928\u094D\u0926\u0940 (Hindi)</option>
                <option value="marathi" ${this.examLanguage === "marathi" ? "selected" : ""}>\u092E\u0930\u093E\u0920\u0940 (Marathi)</option>
              </select>
            </div>
            <div class="control-group">
              <label for="sel-exam-diff">Difficulty</label>
              <select id="sel-exam-diff">
                <option value="easy" ${this.examDifficulty === "easy" ? "selected" : ""}>Easy</option>
                <option value="medium" ${this.examDifficulty === "medium" ? "selected" : ""}>Medium</option>
                <option value="difficult" ${this.examDifficulty === "difficult" ? "selected" : ""}>Difficult</option>
              </select>
            </div>
          </div>

          <button class="btn btn-primary btn-lg full-width" id="btn-start-exam">
            Start ${this.examDurationMinutes}-Minute Examination
          </button>
        </section>

        <section class="card instructions-card">
          <h2>Examination Instructions</h2>
          <ul class="instructions-list">
            <li><strong>Standard 5-Char WPM:</strong> Calculated as <code>(Correct Characters / 5) / Minutes</code>.</li>
            <li><strong>Accuracy Formula:</strong> Calculated as <code>(Correct Characters / Total Typed Characters) \xD7 100</code>.</li>
            <li><strong>Automatic Submission:</strong> Your exam submits automatically when the countdown timer reaches <code>00:00</code>.</li>
            <li><strong>Qualifying Benchmark:</strong> Aim for at least <strong>25 WPM</strong> with <strong>85%+ accuracy</strong>.</li>
            <li><strong>Unicode Support:</strong> Full Devanagari grapheme handling for Hindi and Marathi exams.</li>
          </ul>
        </section>
      </div>
    `;
    }
    renderLessonsView() {
      const completedIds = this.db.getCompletedLessonIds();
      const active = BUILTIN_LESSONS.find((l) => l.id === this.activeLessonId) ?? BUILTIN_LESSONS[0];
      return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Structured Typing Lessons</h1>
          <p class="page-subtitle">Master home-row posture, finger placement, combinations, numbers, and Devanagari.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary" id="btn-restart-typing">\u21BB Restart Lesson</button>
        </div>
      </div>

      <div class="lessons-layout">
        <aside class="card lessons-sidebar">
          <div class="card-header">
            <h2>Curriculum (${completedIds.size}/${BUILTIN_LESSONS.length})</h2>
          </div>
          <div class="lesson-list">
            ${BUILTIN_LESSONS.map(
        (l) => `
              <button class="lesson-item ${l.id === active.id ? "active" : ""}" data-lesson-id="${l.id}">
                <div class="lesson-num ${completedIds.has(l.id) ? "done" : ""}">
                  ${completedIds.has(l.id) ? "\u2713" : l.order}
                </div>
                <div class="lesson-meta">
                  <div class="lesson-item-title">${escapeHtml(l.title)}</div>
                  <div class="lesson-item-sub">${escapeHtml(l.category)} \xB7 Goal ${l.targetWpm} WPM</div>
                </div>
              </button>`
      ).join("")}
          </div>
        </aside>

        <div class="lesson-main">
          <section class="card lesson-banner">
            <div>
              <div class="lesson-banner-cat">${escapeHtml(active.category)} \xB7 ${active.difficulty.toUpperCase()}</div>
              <h2>Lesson ${active.order}: ${escapeHtml(active.title)}</h2>
              <p class="finger-tip">\u{1F590} <strong>Finger Guide:</strong> ${escapeHtml(active.fingerTip)}</p>
            </div>
            <div class="lesson-goals">
              <span>Target: <strong>${active.targetWpm} WPM</strong></span>
              <span>Accuracy: <strong>${active.targetAccuracy}%</strong></span>
            </div>
          </section>

          ${this.renderTypingWorkspace(true)}
        </div>
      </div>
    `;
    }
    renderLibraryView() {
      const passages = this.getFilteredPassages();
      return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Passage Library</h1>
          <p class="page-subtitle">Browse curated English, Hindi, and Marathi passages or add your own custom text.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" id="btn-open-add-passage">+ Add Custom Passage</button>
        </div>
      </div>

      <section class="card controls-bar">
        <div class="control-group control-grow">
          <label for="inp-lib-search">Search Passages</label>
          <input type="text" id="inp-lib-search" placeholder="Search by title, topic, or text..." value="${escapeHtml(this.libSearch)}" />
        </div>
        <div class="control-group">
          <label for="sel-lib-lang">Language</label>
          <select id="sel-lib-lang">
            <option value="all" ${this.libLang === "all" ? "selected" : ""}>All Languages</option>
            <option value="english" ${this.libLang === "english" ? "selected" : ""}>English (IN)</option>
            <option value="hindi" ${this.libLang === "hindi" ? "selected" : ""}>\u0939\u093F\u0928\u094D\u0926\u0940 (Hindi)</option>
            <option value="marathi" ${this.libLang === "marathi" ? "selected" : ""}>\u092E\u0930\u093E\u0920\u0940 (Marathi)</option>
          </select>
        </div>
        <div class="control-group">
          <label for="sel-lib-diff">Difficulty</label>
          <select id="sel-lib-diff">
            <option value="all" ${this.libDiff === "all" ? "selected" : ""}>All Levels</option>
            <option value="easy" ${this.libDiff === "easy" ? "selected" : ""}>Easy</option>
            <option value="medium" ${this.libDiff === "medium" ? "selected" : ""}>Medium</option>
            <option value="difficult" ${this.libDiff === "difficult" ? "selected" : ""}>Difficult</option>
          </select>
        </div>
        <div class="control-group">
          <label for="sel-lib-src">Source</label>
          <select id="sel-lib-src">
            <option value="all" ${this.libSource === "all" ? "selected" : ""}>All</option>
            <option value="builtin" ${this.libSource === "builtin" ? "selected" : ""}>Built-in</option>
            <option value="custom" ${this.libSource === "custom" ? "selected" : ""}>Custom</option>
          </select>
        </div>
      </section>

      <div class="passage-grid">
        ${passages.length === 0 ? `<div class="card empty-state"><p>No passages match your filter.</p></div>` : passages.map(
        (p) => `
              <article class="card passage-card">
                <div class="passage-card-top">
                  <span class="badge badge-${p.difficulty}">${p.difficulty}</span>
                  <span class="badge badge-lang">${langLabel(p.language)}</span>
                  ${p.isCustom ? '<span class="badge badge-custom">Custom</span>' : ""}
                </div>
                <h3>${escapeHtml(p.title)}</h3>
                <p class="passage-preview ${p.language !== "english" ? "devanagari-text" : ""}">${escapeHtml(p.text.slice(0, 140))}${p.text.length > 140 ? "\u2026" : ""}</p>
                <div class="passage-card-foot">
                  <span class="mono-meta">${splitGraphemes(p.text).length} chars</span>
                  <div class="passage-card-btns">
                    ${p.isCustom ? `<button class="btn btn-ghost btn-sm" data-delete-passage="${p.id}">Delete</button>` : ""}
                    <button class="btn btn-primary btn-sm" data-practice-passage="${p.id}">Practice \u2192</button>
                  </div>
                </div>
              </article>`
      ).join("")}
      </div>
    `;
    }
    renderHistoryView() {
      const filtered = this.getFilteredHistory();
      const stats = this.db.getProfileStats();
      return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Results & History</h1>
          <p class="page-subtitle">Review completed practice runs, exams, progress charts, and mistake patterns.</p>
        </div>
      </div>

      <section class="card">
        <div class="card-header">
          <h2>Speed & Accuracy Over Time</h2>
          <span class="mono-meta">Avg ${stats.averageWpm} WPM \xB7 Best ${stats.bestWpm} WPM \xB7 ${stats.averageAccuracy}% Acc</span>
        </div>
        <div class="chart-wrap">
          <canvas id="history-progress-chart"></canvas>
        </div>
      </section>

      <section class="card controls-bar">
        <div class="control-group">
          <label for="sel-hist-mode">Mode</label>
          <select id="sel-hist-mode">
            <option value="all" ${this.historyMode === "all" ? "selected" : ""}>All Modes</option>
            <option value="practice" ${this.historyMode === "practice" ? "selected" : ""}>Practice</option>
            <option value="exam" ${this.historyMode === "exam" ? "selected" : ""}>Examination</option>
            <option value="lesson" ${this.historyMode === "lesson" ? "selected" : ""}>Lesson</option>
          </select>
        </div>
        <div class="control-group">
          <label for="sel-hist-lang">Language</label>
          <select id="sel-hist-lang">
            <option value="all" ${this.historyLang === "all" ? "selected" : ""}>All Languages</option>
            <option value="english" ${this.historyLang === "english" ? "selected" : ""}>English (IN)</option>
            <option value="hindi" ${this.historyLang === "hindi" ? "selected" : ""}>\u0939\u093F\u0928\u094D\u0926\u0940 (Hindi)</option>
            <option value="marathi" ${this.historyLang === "marathi" ? "selected" : ""}>\u092E\u0930\u093E\u0920\u0940 (Marathi)</option>
          </select>
        </div>
      </section>

      <section class="card table-card">
        ${filtered.length === 0 ? `<div class="empty-state"><p>No history records found for this filter.</p></div>` : `<table class="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Mode</th>
                    <th>Title</th>
                    <th>Language</th>
                    <th>WPM</th>
                    <th>Accuracy</th>
                    <th>CPM</th>
                    <th>Errors</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered.map(
        (s) => `
                    <tr>
                      <td>${formatDateShort(s.completedAt)}</td>
                      <td><span class="badge badge-${s.mode}">${s.mode}</span></td>
                      <td>${escapeHtml(s.title)}</td>
                      <td>${langLabel(s.language)}</td>
                      <td><strong>${s.wpm}</strong></td>
                      <td>${s.accuracy}%</td>
                      <td>${s.cpm}</td>
                      <td>${s.incorrectChars}</td>
                      <td><button class="btn btn-ghost btn-sm" data-review-session="${s.id}">Review</button></td>
                    </tr>`
      ).join("")}
                </tbody>
              </table>`}
      </section>
    `;
    }
    renderProfilesView() {
      const profiles = this.db.getProfiles();
      const activeId = this.db.getActiveProfile().id;
      return `
      <div class="view-header">
        <div>
          <h1 class="page-title">User Profiles</h1>
          <p class="page-subtitle">Keep each typist's history, statistics, and preferences neatly separated.</p>
        </div>
      </div>

      <section class="card create-profile-card">
        <h2>Create New Profile</h2>
        <form id="form-create-profile" class="inline-form">
          <input type="text" id="inp-new-profile-name" placeholder="Enter profile display name (e.g. Aarav, Office Desk)" maxlength="40" required />
          <button type="submit" class="btn btn-primary">+ Create Profile</button>
        </form>
      </section>

      <div class="profiles-grid">
        ${profiles.map((p) => {
        const st = this.db.getProfileStats(p.id);
        const isActive = p.id === activeId;
        const isRenaming = this.renamingProfileId === p.id;
        return `
            <article class="card profile-card ${isActive ? "profile-card-active" : ""}">
              <div class="profile-card-head">
                <span class="avatar-badge avatar-lg" style="background:${p.avatarColor}">${escapeHtml(p.name.slice(0, 2).toUpperCase())}</span>
                <div class="profile-card-title">
                  ${isRenaming ? `<form class="rename-form" data-rename-submit="${p.id}">
                          <input type="text" id="inp-rename-profile" value="${escapeHtml(p.name)}" maxlength="40" required />
                          <button type="submit" class="btn btn-primary btn-sm">Save</button>
                        </form>` : `<h3>${escapeHtml(p.name)}</h3>`}
                  <span class="mono-meta">${isActive ? "\u25CF Active Profile" : "Local Profile"}</span>
                </div>
              </div>
              <div class="profile-card-stats">
                <div><span>Tests</span><strong>${st.totalTests}</strong></div>
                <div><span>Avg WPM</span><strong>${st.averageWpm}</strong></div>
                <div><span>Best WPM</span><strong>${st.bestWpm}</strong></div>
                <div><span>Accuracy</span><strong>${st.averageAccuracy}%</strong></div>
              </div>
              <div class="profile-card-actions">
                ${isActive ? `<span class="badge badge-pass">Current</span>` : `<button class="btn btn-primary btn-sm" data-switch-profile="${p.id}">Switch</button>`}
                <button class="btn btn-ghost btn-sm" data-start-rename="${p.id}">Rename</button>
                ${profiles.length > 1 ? `<button class="btn btn-ghost btn-sm danger-text" data-delete-profile="${p.id}">Delete</button>` : ""}
              </div>
            </article>`;
      }).join("")}
      </div>
    `;
    }
    renderSettingsView() {
      const prefs = this.db.getActiveProfile().preferences;
      return `
      <div class="view-header">
        <div>
          <h1 class="page-title">Settings</h1>
          <p class="page-subtitle">Personalise theme, typography, audio feedback, typing rules, and local backups.</p>
        </div>
      </div>

      <div class="settings-grid">
        <section class="card">
          <h2>Appearance & Typography</h2>
          <div class="setting-row">
            <div>
              <strong>Application Theme</strong>
              <p>Switch between crisp Light and low-glare Dark workspace.</p>
            </div>
            <div class="segmented">
              <button class="seg-btn ${prefs.theme === "light" ? "active" : ""}" data-set-theme="light">Light</button>
              <button class="seg-btn ${prefs.theme === "dark" ? "active" : ""}" data-set-theme="dark">Dark</button>
            </div>
          </div>

          <div class="setting-row">
            <div>
              <strong>Typing Passage Font Size (<span id="lbl-font-size">${prefs.fontSize}px</span>)</strong>
              <p>Adjust passage text legibility from 16px to 32px.</p>
            </div>
            <input type="range" id="rng-font-size" min="16" max="32" step="1" value="${prefs.fontSize}" />
          </div>

          <div class="setting-row">
            <div>
              <strong>Default Typing Language</strong>
              <p>Pre-selected language for Practice and Examinations.</p>
            </div>
            <select id="sel-default-lang">
              <option value="english" ${prefs.defaultLanguage === "english" ? "selected" : ""}>English (India)</option>
              <option value="hindi" ${prefs.defaultLanguage === "hindi" ? "selected" : ""}>\u0939\u093F\u0928\u094D\u0926\u0940 (Hindi)</option>
              <option value="marathi" ${prefs.defaultLanguage === "marathi" ? "selected" : ""}>\u092E\u0930\u093E\u0920\u0940 (Marathi)</option>
            </select>
          </div>
        </section>

        <section class="card">
          <h2>Audio & Typing Preferences</h2>
          <label class="setting-toggle">
            <div>
              <strong>Keystroke & Completion Sound Effects</strong>
              <p>Subtle mechanical click, error feedback, and finish chime.</p>
            </div>
            <input type="checkbox" id="chk-sound-enabled" ${prefs.soundEnabled ? "checked" : ""} />
          </label>

          <label class="setting-toggle">
            <div>
              <strong>Ambient Focus Music</strong>
              <p>Soft, calm instrumental background loop while practicing.</p>
            </div>
            <input type="checkbox" id="chk-ambient-enabled" ${prefs.ambientMusicEnabled ? "checked" : ""} />
          </label>

          <label class="setting-toggle">
            <div>
              <strong>Show Visual Finger Keyboard in Practice</strong>
              <p>Displays colour-coded finger placement below the typing box.</p>
            </div>
            <input type="checkbox" id="chk-show-vk" ${prefs.showVisualKeyboard ? "checked" : ""} />
          </label>

          <label class="setting-toggle">
            <div>
              <strong>Built-in Devanagari InScript Key Helper</strong>
              <p>Map English QWERTY keys to Hindi/Marathi Devanagari automatically.</p>
            </div>
            <input type="checkbox" id="chk-dev-helper" ${prefs.devanagariPhoneticHelper ? "checked" : ""} />
          </label>

          <label class="setting-toggle">
            <div>
              <strong>Strict Mode (Disable Backspace)</strong>
              <p>Train forward-only precision by locking backspace edits.</p>
            </div>
            <input type="checkbox" id="chk-strict-bs" ${prefs.strictBackspace ? "checked" : ""} />
          </label>
        </section>

        <section class="card">
          <h2>Backup & Restore Data</h2>
          <p class="page-subtitle">Export all profiles, history, custom passages, and settings to a JSON file, or restore a previous backup.</p>
          <div class="backup-actions">
            <button class="btn btn-primary" id="btn-export-json">\u2B07 Download JSON Backup</button>
            <label class="btn btn-secondary file-btn">
              \u2B06 Restore JSON Backup
              <input type="file" id="inp-import-json" accept="application/json,.json" hidden />
            </label>
          </div>
          <div class="danger-zone">
            ${this.pendingConfirmClear ? `<div class="confirm-inline">
                    <span>Clear all history for <strong>${escapeHtml(this.db.getActiveProfile().name)}</strong>?</span>
                    <button class="btn btn-danger btn-sm" id="btn-confirm-clear-history">Yes, Clear History</button>
                    <button class="btn btn-ghost btn-sm" id="btn-cancel-clear-history">Cancel</button>
                  </div>` : `<button class="btn btn-ghost danger-text" id="btn-clear-history">Clear Active Profile History</button>`}
          </div>
        </section>
      </div>
    `;
    }
    renderMistakeListHtml(session) {
      if (!session.mistakes || session.mistakes.length === 0) {
        return `<div class="perfect-banner">\u2605 Zero mistakes recorded in this session!</div>`;
      }
      return `
      <div class="mistakes-section">
        <h3>Mistake Review (Top Character Errors)</h3>
        <div class="mistake-chips">
          ${session.mistakes.slice(0, 12).map(
        (m) => `
            <div class="mistake-chip">
              <span class="mc-exp">${m.expected === " " ? "Space" : escapeHtml(m.expected)}</span>
              <span class="mc-arrow">\u2192</span>
              <span class="mc-typ">${m.typed === " " ? "Space" : escapeHtml(m.typed)}</span>
              <span class="mc-cnt">\xD7${m.count}</span>
            </div>`
      ).join("")}
        </div>
      </div>
    `;
    }
    renderSessionModal(session, isHistoryReview = false) {
      return `
      <div class="modal-backdrop" id="modal-session-backdrop">
        <div class="modal-card">
          <div class="modal-head">
            <div>
              <span class="badge badge-${session.mode}">${session.mode}</span>
              <h2>${escapeHtml(session.title)}</h2>
              <p class="mono-meta">${langLabel(session.language)} \xB7 ${formatDateShort(session.completedAt)}</p>
            </div>
            <button class="btn btn-ghost" id="btn-close-session-modal">\u2715</button>
          </div>

          ${typeof session.passed === "boolean" ? `<div class="result-badge ${session.passed ? "badge-pass" : "badge-review"}">
                  ${session.passed ? "\u2713 TARGET ACHIEVED" : "PRACTICE AGAIN TO HIT TARGET"}
                </div>` : ""}

          <div class="result-primary-metrics">
            <div class="rpm-box"><span>WPM</span><strong>${session.wpm}</strong></div>
            <div class="rpm-box"><span>Accuracy</span><strong>${session.accuracy}%</strong></div>
            <div class="rpm-box"><span>CPM</span><strong>${session.cpm}</strong></div>
            <div class="rpm-box"><span>Consistency</span><strong>${session.consistency}%</strong></div>
          </div>

          <div class="result-detail-grid">
            <div><span>Correct Chars</span><strong>${session.correctChars}</strong></div>
            <div><span>Errors</span><strong>${session.incorrectChars}</strong></div>
            <div><span>Typed Words</span><strong>${session.totalTypedWords}</strong></div>
            <div><span>Duration</span><strong>${session.elapsedSeconds}s</strong></div>
          </div>

          ${this.renderMistakeListHtml(session)}

          <div class="modal-foot">
            ${!isHistoryReview ? `<button class="btn btn-secondary" id="btn-modal-retry">\u21BB Try Again</button>` : ""}
            <button class="btn btn-primary" id="btn-modal-done">Close</button>
          </div>
        </div>
      </div>
    `;
    }
    renderAddPassageModal() {
      return `
      <div class="modal-backdrop" id="modal-add-passage-backdrop">
        <div class="modal-card">
          <div class="modal-head">
            <h2>Add Custom Passage</h2>
            <button class="btn btn-ghost" id="btn-close-add-passage">\u2715</button>
          </div>
          <form id="form-add-passage" class="modal-form">
            <div class="control-group">
              <label for="inp-cp-title">Passage Title</label>
              <input type="text" id="inp-cp-title" placeholder="e.g. Legal Notice Draft or Hindi Essay" maxlength="80" required />
            </div>
            <div class="form-row-2">
              <div class="control-group">
                <label for="sel-cp-lang">Language</label>
                <select id="sel-cp-lang">
                  <option value="english">English (India)</option>
                  <option value="hindi">\u0939\u093F\u0928\u094D\u0926\u0940 (Hindi)</option>
                  <option value="marathi">\u092E\u0930\u093E\u0920\u0940 (Marathi)</option>
                </select>
              </div>
              <div class="control-group">
                <label for="sel-cp-diff">Difficulty</label>
                <select id="sel-cp-diff">
                  <option value="easy">Easy</option>
                  <option value="medium" selected>Medium</option>
                  <option value="difficult">Difficult</option>
                </select>
              </div>
            </div>
            <div class="control-group">
              <label for="inp-cp-text">Passage Text (English, Hindi, or Marathi)</label>
              <textarea id="inp-cp-text" rows="5" placeholder="Paste or type your practice passage here (minimum 10 characters)..." required></textarea>
            </div>
            <div class="modal-foot">
              <button type="button" class="btn btn-ghost" id="btn-cancel-add-passage">Cancel</button>
              <button type="submit" class="btn btn-primary">Save Passage</button>
            </div>
          </form>
        </div>
      </div>
    `;
    }
    // ===================== EVENT BINDING =====================
    bindEvents() {
      document.getElementById("btn-close-streak-celebration")?.addEventListener("click", () => {
        this.streakCelebrationDays = null;
        this.render();
      });
      document.getElementById("start-app-btn")?.addEventListener("click", () => {
        this.sound.unlock();
        this.screen = "playing";
        this.render();
      });
      this.root.querySelectorAll("[data-nav]").forEach((el) => {
        el.addEventListener("click", () => {
          this.sound.unlock();
          const target = el.dataset.nav;
          if (target) this.navigate(target);
        });
      });
      this.root.querySelectorAll("[data-quick-nav]").forEach((el) => {
        el.addEventListener("click", () => {
          this.sound.unlock();
          const target = el.dataset.quickNav;
          if (target) this.navigate(target);
        });
      });
      document.getElementById("btn-sidebar-profile")?.addEventListener("click", () => {
        this.navigate("profiles");
      });
      document.getElementById("btn-open-nav")?.addEventListener("click", () => {
        this.mobileMenuOpen = true;
        this.render();
      });
      document.getElementById("btn-close-nav")?.addEventListener("click", () => {
        this.mobileMenuOpen = false;
        this.render();
      });
      const toggleTheme = async () => {
        this.sound.unlock();
        const cur = this.db.getActiveProfile().preferences.theme;
        await this.db.updatePreferences({ theme: cur === "dark" ? "light" : "dark" });
        this.applyTheme();
        this.render();
      };
      document.getElementById("btn-quick-theme")?.addEventListener("click", () => void toggleTheme());
      document.getElementById("btn-mobile-theme")?.addEventListener("click", () => void toggleTheme());
      document.getElementById("btn-quick-ambient")?.addEventListener("click", async () => {
        this.sound.unlock();
        const cur = this.db.getActiveProfile().preferences.ambientMusicEnabled;
        const next = !cur;
        await this.db.updatePreferences({ ambientMusicEnabled: next });
        this.sound.setAmbientEnabled(next);
        this.render();
      });
      document.getElementById("sel-practice-lang")?.addEventListener("change", (e) => {
        this.practiceLanguage = e.target.value;
        this.selectMatchingPracticePassage();
        this.preparePracticeSession();
        this.render();
      });
      document.getElementById("sel-practice-level")?.addEventListener("change", (e) => {
        this.practiceLevel = e.target.value;
        this.practiceDifficulty = levelToDifficulty(this.practiceLevel);
        this.selectMatchingPracticePassage();
        this.preparePracticeSession();
        this.render();
      });
      document.getElementById("sel-practice-diff")?.addEventListener("change", (e) => {
        this.practiceDifficulty = e.target.value;
        this.practiceLevel = difficultyToLevel(this.practiceDifficulty);
        this.selectMatchingPracticePassage();
        this.preparePracticeSession();
        this.render();
      });
      document.getElementById("sel-practice-passage")?.addEventListener("change", (e) => {
        this.practicePassageId = e.target.value;
        this.preparePracticeSession();
        this.render();
      });
      document.getElementById("chk-devanagari-helper")?.addEventListener("change", async (e) => {
        const checked = e.target.checked;
        await this.db.updatePreferences({ devanagariPhoneticHelper: checked });
        this.updateTypingUI();
      });
      const stageBox = document.getElementById("typing-stage-box");
      const hiddenInput = document.getElementById("typing-hidden-input");
      stageBox?.addEventListener("click", () => {
        this.sound.unlock();
        this.focusTypingInput();
      });
      hiddenInput?.addEventListener("input", (e) => {
        this.handleTypingInput(e.target.value);
      });
      hiddenInput?.addEventListener("keydown", (e) => {
        this.handleDevanagariKeydown(e);
      });
      document.getElementById("btn-restart-typing")?.addEventListener("click", () => {
        if (this.currentView === "lessons") {
          this.prepareLessonSession(this.activeLessonId);
        } else {
          this.preparePracticeSession();
        }
        this.render();
        this.focusTypingInput();
      });
      document.getElementById("btn-pause-typing")?.addEventListener("click", () => {
        if (!this.typing || !this.typing.started || this.typing.finished) return;
        if (this.typing.timer.isPaused) {
          this.typing.timer.resume();
          this.focusTypingInput();
        } else {
          this.typing.timer.pause();
        }
        this.updateTypingUI();
      });
      document.getElementById("btn-resume-overlay")?.addEventListener("click", () => {
        if (!this.typing) return;
        this.typing.timer.resume();
        this.updateTypingUI();
        this.focusTypingInput();
      });
      document.getElementById("btn-finish-typing")?.addEventListener("click", () => {
        if (this.typing && this.typing.typedText.length > 0) {
          void this.finishCurrentTypingSession(false);
        } else {
          this.showToast("Type at least a few characters before finishing.", "info");
        }
      });
      document.getElementById("btn-submit-exam-now")?.addEventListener("click", () => {
        void this.finishCurrentTypingSession(false);
      });
      this.root.querySelectorAll("[data-exam-dur]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.examDurationMinutes = Number(btn.dataset.examDur) || 5;
          this.render();
        });
      });
      document.getElementById("sel-exam-lang")?.addEventListener("change", (e) => {
        this.examLanguage = e.target.value;
      });
      document.getElementById("sel-exam-diff")?.addEventListener("change", (e) => {
        this.examDifficulty = e.target.value;
      });
      document.getElementById("btn-start-exam")?.addEventListener("click", () => {
        this.sound.unlock();
        this.startExamSession();
      });
      document.getElementById("btn-exam-new")?.addEventListener("click", () => {
        this.examStage = "setup";
        this.lastExamResult = null;
        this.typing = null;
        this.render();
      });
      this.root.querySelectorAll("[data-lesson-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.lessonId;
          if (id) {
            this.prepareLessonSession(id);
            this.render();
            this.focusTypingInput();
          }
        });
      });
      document.getElementById("inp-lib-search")?.addEventListener("input", (e) => {
        this.libSearch = e.target.value;
        this.render();
        const el = document.getElementById("inp-lib-search");
        el?.focus();
        el?.setSelectionRange(this.libSearch.length, this.libSearch.length);
      });
      document.getElementById("sel-lib-lang")?.addEventListener("change", (e) => {
        this.libLang = e.target.value;
        this.render();
      });
      document.getElementById("sel-lib-diff")?.addEventListener("change", (e) => {
        this.libDiff = e.target.value;
        this.render();
      });
      document.getElementById("sel-lib-src")?.addEventListener("change", (e) => {
        this.libSource = e.target.value;
        this.render();
      });
      document.getElementById("btn-open-add-passage")?.addEventListener("click", () => {
        this.showAddPassageModal = true;
        this.render();
      });
      document.getElementById("btn-close-add-passage")?.addEventListener("click", () => {
        this.showAddPassageModal = false;
        this.render();
      });
      document.getElementById("btn-cancel-add-passage")?.addEventListener("click", () => {
        this.showAddPassageModal = false;
        this.render();
      });
      document.getElementById("form-add-passage")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const title = document.getElementById("inp-cp-title").value;
        const language = document.getElementById("sel-cp-lang").value;
        const difficulty = document.getElementById("sel-cp-diff").value;
        const text = document.getElementById("inp-cp-text").value;
        try {
          await this.db.addCustomPassage({ title, language, difficulty, text });
          this.showAddPassageModal = false;
          this.showToast("Custom passage saved to library!", "success");
          this.render();
        } catch (err) {
          this.showToast(err.message, "error");
        }
      });
      this.root.querySelectorAll("[data-practice-passage]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.practicePassage;
          const found = this.getAllPassages().find((p) => p.id === id);
          if (found) {
            this.currentView = "practice";
            this.preparePracticeSession(found);
            this.render();
            this.focusTypingInput();
          }
        });
      });
      this.root.querySelectorAll("[data-delete-passage]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.deletePassage;
          if (id) {
            await this.db.deleteCustomPassage(id);
            this.showToast("Custom passage removed.", "info");
            this.render();
          }
        });
      });
      document.getElementById("sel-hist-mode")?.addEventListener("change", (e) => {
        this.historyMode = e.target.value;
        this.render();
      });
      document.getElementById("sel-hist-lang")?.addEventListener("change", (e) => {
        this.historyLang = e.target.value;
        this.render();
      });
      this.root.querySelectorAll("[data-review-session]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.dataset.reviewSession;
          const found = this.db.getSessionsForProfile().find((s) => s.id === id);
          if (found) {
            this.reviewSession = found;
            this.render();
          }
        });
      });
      const closeSessionModal = () => {
        this.sessionResultModal = null;
        this.reviewSession = null;
        this.render();
      };
      document.getElementById("btn-close-session-modal")?.addEventListener("click", closeSessionModal);
      document.getElementById("btn-modal-done")?.addEventListener("click", closeSessionModal);
      document.getElementById("btn-modal-retry")?.addEventListener("click", () => {
        this.sessionResultModal = null;
        if (this.currentView === "lessons") this.prepareLessonSession(this.activeLessonId);
        else this.preparePracticeSession();
        this.render();
        this.focusTypingInput();
      });
      document.getElementById("form-create-profile")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const inp = document.getElementById("inp-new-profile-name");
        try {
          const created = await this.db.createProfile(inp.value);
          this.applyTheme();
          this.showToast(`Switched to new profile "${created.name}".`, "success");
          this.render();
        } catch (err) {
          this.showToast(err.message, "error");
        }
      });
      this.root.querySelectorAll("[data-switch-profile]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.switchProfile;
          if (!id) return;
          const p = await this.db.switchProfile(id);
          this.applyTheme();
          this.sound.setSfxEnabled(p.preferences.soundEnabled);
          this.sound.setAmbientEnabled(p.preferences.ambientMusicEnabled);
          this.showToast(`Active profile: ${p.name}`, "success");
          this.render();
        });
      });
      this.root.querySelectorAll("[data-start-rename]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.renamingProfileId = btn.dataset.startRename ?? null;
          this.render();
        });
      });
      this.root.querySelectorAll("[data-rename-submit]").forEach((form) => {
        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const id = form.dataset.renameSubmit;
          const inp = form.querySelector("input");
          if (id && inp) {
            try {
              await this.db.renameProfile(id, inp.value);
              this.renamingProfileId = null;
              this.showToast("Profile renamed.", "success");
              this.render();
            } catch (err) {
              this.showToast(err.message, "error");
            }
          }
        });
      });
      this.root.querySelectorAll("[data-delete-profile]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.deleteProfile;
          if (!id) return;
          try {
            await this.db.deleteProfile(id);
            this.applyTheme();
            this.showToast("Profile deleted.", "info");
            this.render();
          } catch (err) {
            this.showToast(err.message, "error");
          }
        });
      });
      this.root.querySelectorAll("[data-set-theme]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const theme = btn.dataset.setTheme === "dark" ? "dark" : "light";
          await this.db.updatePreferences({ theme });
          this.applyTheme();
          this.render();
        });
      });
      document.getElementById("rng-font-size")?.addEventListener("input", async (e) => {
        const size = Number(e.target.value);
        const lbl = document.getElementById("lbl-font-size");
        if (lbl) lbl.textContent = `${size}px`;
        document.documentElement.style.setProperty("--typing-font-size", `${size}px`);
        await this.db.updatePreferences({ fontSize: size });
      });
      document.getElementById("sel-default-lang")?.addEventListener("change", async (e) => {
        const lang = e.target.value;
        await this.db.updatePreferences({ defaultLanguage: lang });
        this.practiceLanguage = lang;
        this.examLanguage = lang;
        this.showToast("Default language updated.", "success");
      });
      document.getElementById("chk-sound-enabled")?.addEventListener("change", async (e) => {
        const val = e.target.checked;
        await this.db.updatePreferences({ soundEnabled: val });
        this.sound.setSfxEnabled(val);
      });
      document.getElementById("chk-ambient-enabled")?.addEventListener("change", async (e) => {
        const val = e.target.checked;
        await this.db.updatePreferences({ ambientMusicEnabled: val });
        this.sound.setAmbientEnabled(val);
      });
      document.getElementById("chk-show-vk")?.addEventListener("change", async (e) => {
        await this.db.updatePreferences({ showVisualKeyboard: e.target.checked });
      });
      document.getElementById("chk-dev-helper")?.addEventListener("change", async (e) => {
        await this.db.updatePreferences({
          devanagariPhoneticHelper: e.target.checked
        });
      });
      document.getElementById("chk-strict-bs")?.addEventListener("change", async (e) => {
        await this.db.updatePreferences({ strictBackspace: e.target.checked });
      });
      document.getElementById("btn-export-json")?.addEventListener("click", () => {
        const json = this.db.exportBackupJson();
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `typing-master-pro-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        this.showToast("Backup JSON downloaded.", "success");
      });
      document.getElementById("inp-import-json")?.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const text = await file.text();
          await this.db.importBackupJson(text);
          this.applyTheme();
          this.showToast("Backup restored successfully!", "success");
          this.render();
        } catch (err) {
          this.showToast(err.message, "error");
        }
      });
      document.getElementById("btn-clear-history")?.addEventListener("click", () => {
        this.pendingConfirmClear = true;
        this.render();
      });
      document.getElementById("btn-cancel-clear-history")?.addEventListener("click", () => {
        this.pendingConfirmClear = false;
        this.render();
      });
      document.getElementById("btn-confirm-clear-history")?.addEventListener("click", async () => {
        await this.db.clearProfileHistory();
        this.pendingConfirmClear = false;
        this.showToast("Active profile history cleared.", "info");
        this.render();
      });
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const root = document.getElementById("app");
    if (!root) return;
    const app = new TypingMasterApp(root);
    await app.init();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      void bootstrap();
    });
  } else {
    void bootstrap();
  }
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL2RhdGEvcGFzc2FnZXMudHMiLCAiLi4vc3JjL2RhdGEvbGVzc29ucy50cyIsICIuLi9zcmMvZW5naW5lL3R5cGluZ0VuZ2luZS50cyIsICIuLi9zcmMvZW5naW5lL2RldmFuYWdhcmkudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi9zcmMvc3RvcmFnZS9kYXRhYmFzZS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby9zb3VuZE1hbmFnZXIudHMiLCAiLi4vc3JjL3VpL2NoYXJ0cy50cyIsICIuLi9zcmMvdWkva2V5Ym9hcmQudHMiLCAiLi4vc3JjL2FwcC50cyIsICIuLi9zcmMvbWFpbi50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHR5cGUgeyBQYXNzYWdlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgQlVJTFRJTl9QQVNTQUdFUzogUGFzc2FnZVtdID0gW1xuICAvLyA9PT09PT09PT09PT09PT09PT09PT0gRU5HTElTSCAoRUFTWSAvIEJFR0lOTkVSKSA9PT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiAnZW4tZWFzeS0xJyxcbiAgICB0aXRsZTogJ01vcm5pbmcgUm91dGluZSAmIEZvY3VzJyxcbiAgICBsYW5ndWFnZTogJ2VuZ2xpc2gnLFxuICAgIGRpZmZpY3VsdHk6ICdlYXN5JyxcbiAgICBsZXZlbDogJ2JlZ2lubmVyJyxcbiAgICBjYXRlZ29yeTogJ0V2ZXJ5ZGF5JyxcbiAgICB0ZXh0OiAnVGhlIHN1biByaXNlcyBnZW50bHkgb3ZlciB0aGUgcXVpZXQgdG93biBhcyBiaXJkcyBiZWdpbiB0byBzaW5nIGluIHRoZSB0YWxsIHRyZWVzLiBBIGZyZXNoIGN1cCBvZiB3YXJtIHRlYSBzaXRzIG9uIHRoZSB3b29kZW4gZGVzayBiZXNpZGUgYW4gb3BlbiBub3RlYm9vay4gQ2FsbSBmb2N1cyBoZWxwcyBldmVyeSBzaW5nbGUga2V5c3Ryb2tlIGxhbmQgY2xlYW5seSBhbmQgc21vb3RobHkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZW4tZWFzeS0yJyxcbiAgICB0aXRsZTogJ1RoZSBSaHl0aG0gb2YgUHJhY3RpY2UnLFxuICAgIGxhbmd1YWdlOiAnZW5nbGlzaCcsXG4gICAgZGlmZmljdWx0eTogJ2Vhc3knLFxuICAgIGxldmVsOiAnYmVnaW5uZXInLFxuICAgIGNhdGVnb3J5OiAnU2tpbGwgQnVpbGRpbmcnLFxuICAgIHRleHQ6ICdHb29kIHR5cGluZyBzdGFydHMgd2l0aCBzdGVhZHkgcG9zdHVyZSBhbmQgcmVsYXhlZCBoYW5kcyByZXN0aW5nIGxpZ2h0bHkgb24gdGhlIGhvbWUgcm93LiBLZWVwIHlvdXIgZXllcyBvbiB0aGUgc2NyZWVuIHJhdGhlciB0aGFuIHRoZSBrZXlzIGJlbG93LiBTcGVlZCBncm93cyBuYXR1cmFsbHkgd2hlbiBhY2N1cmFjeSBjb21lcyBmaXJzdCBpbiBldmVyeSBkYWlseSBzZXNzaW9uLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2VuLWVhc3ktMycsXG4gICAgdGl0bGU6ICdBIFdhbGsgaW4gdGhlIFBhcmsnLFxuICAgIGxhbmd1YWdlOiAnZW5nbGlzaCcsXG4gICAgZGlmZmljdWx0eTogJ2Vhc3knLFxuICAgIGxldmVsOiAnYmVnaW5uZXInLFxuICAgIGNhdGVnb3J5OiAnTmF0dXJlJyxcbiAgICB0ZXh0OiAnR3JlZW4gbGVhdmVzIHN3YXkgaW4gdGhlIGNvb2wgYnJlZXplIHdoaWxlIGNoaWxkcmVuIGxhdWdoIG5lYXIgdGhlIGJyaWdodCBmbG93ZXIgYmVkcy4gQSBzbWFsbCBkb2cgY2hhc2VzIGEgcmVkIGJhbGwgYWNyb3NzIHRoZSBvcGVuIGxhd24uIFNpbXBsZSBtb21lbnRzIGluIHRoZSBhZnRlcm5vb24gYnJpbmcgcGVhY2UgdG8gYSBidXN5IG1pbmQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZW4tZWFzeS00JyxcbiAgICB0aXRsZTogJ0xpYnJhcnkgUmVhZGluZyBSb29tJyxcbiAgICBsYW5ndWFnZTogJ2VuZ2xpc2gnLFxuICAgIGRpZmZpY3VsdHk6ICdlYXN5JyxcbiAgICBsZXZlbDogJ2JlZ2lubmVyJyxcbiAgICBjYXRlZ29yeTogJ0VkdWNhdGlvbicsXG4gICAgdGV4dDogJ1Jvd3Mgb2YgbmVhdCBzaGVsdmVzIGhvbGQgc3RvcmllcyBmcm9tIGV2ZXJ5IGNvcm5lciBvZiB0aGUgd29ybGQuIFN0dWRlbnRzIHNpdCBxdWlldGx5IGF0IGxvbmcgdGFibGVzIHdpdGggcGVuY2lscyBhbmQgY3Jpc3AgcGFwZXIuIExlYXJuaW5nIG5ldyBpZGVhcyBiZWNvbWVzIGpveWZ1bCB3aGVuIHlvdSB0YWtlIHlvdXIgdGltZSBhbmQgcmVhZCB3aXRoIGNhcmUuJyxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT0gRU5HTElTSCAoTUVESVVNIC8gSU5URVJNRURJQVRFKSA9PT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiAnZW4tbWVkLTEnLFxuICAgIHRpdGxlOiAnRGlnaXRhbCBJbmRpYSAmIFNvZnR3YXJlIENyYWZ0JyxcbiAgICBsYW5ndWFnZTogJ2VuZ2xpc2gnLFxuICAgIGRpZmZpY3VsdHk6ICdtZWRpdW0nLFxuICAgIGxldmVsOiAnaW50ZXJtZWRpYXRlJyxcbiAgICBjYXRlZ29yeTogJ1RlY2hub2xvZ3knLFxuICAgIHRleHQ6ICdBY3Jvc3MgQmVuZ2FsdXJ1LCBQdW5lLCBhbmQgSHlkZXJhYmFkLCBlbmdpbmVlcmluZyB0ZWFtcyBidWlsZCByZWxpYWJsZSBzb2Z0d2FyZSB1c2VkIGJ5IG1pbGxpb25zIG9mIHBlb3BsZSBldmVyeSBkYXkuIENsZWFyIGNvbW11bmljYXRpb24sIHRob3VnaHRmdWwgYXJjaGl0ZWN0dXJlLCBhbmQgZGlzY2lwbGluZWQgdGVzdGluZyB0cmFuc2Zvcm0gY29tcGxleCBpZGVhcyBpbnRvIGRlcGVuZGFibGUgdG9vbHMgdGhhdCBzaW1wbGlmeSBtb2Rlcm4gd29yay4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbi1tZWQtMicsXG4gICAgdGl0bGU6ICdPZmZpY2UgQ29ycmVzcG9uZGVuY2UnLFxuICAgIGxhbmd1YWdlOiAnZW5nbGlzaCcsXG4gICAgZGlmZmljdWx0eTogJ21lZGl1bScsXG4gICAgbGV2ZWw6ICdpbnRlcm1lZGlhdGUnLFxuICAgIGNhdGVnb3J5OiAnQnVzaW5lc3MnLFxuICAgIHRleHQ6ICdEZWFyIFRlYW0sIHBsZWFzZSByZXZpZXcgdGhlIHF1YXJ0ZXJseSBzY2hlZHVsZSBiZWZvcmUgRnJpZGF5IGF0IDQ6MzAgUE0uIEFsbCBwcm9qZWN0IG1pbGVzdG9uZXMsIGJ1ZGdldCBub3RlcywgYW5kIGNsaWVudCBmZWVkYmFjayBoYXZlIGJlZW4gb3JnYW5pemVkIGluIHRoZSBzaGFyZWQgZm9sZGVyLiBLaW5kbHkgY29uZmlybSB5b3VyIGF2YWlsYWJpbGl0eSBmb3IgdGhlIHJldmlldyBtZWV0aW5nLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2VuLW1lZC0zJyxcbiAgICB0aXRsZTogJ1NwYWNlIEV4cGxvcmF0aW9uICYgSVNSTycsXG4gICAgbGFuZ3VhZ2U6ICdlbmdsaXNoJyxcbiAgICBkaWZmaWN1bHR5OiAnbWVkaXVtJyxcbiAgICBsZXZlbDogJ2ludGVybWVkaWF0ZScsXG4gICAgY2F0ZWdvcnk6ICdTY2llbmNlJyxcbiAgICB0ZXh0OiAnUHJlY2lzaW9uIHRlbGVtZXRyeSBhbmQgcGF0aWVudCBjYWxjdWxhdGlvbiBndWlkZWQgdGhlIGx1bmFyIGxhbmRlciBzbW9vdGhseSB0b3dhcmQgdGhlIHNvdXRoZXJuIGhpZ2hsYW5kcyBvZiB0aGUgTW9vbi4gU2NpZW50aXN0cyBjZWxlYnJhdGVkIG5vdCBvbmx5IGEgaGlzdG9yaWMgbGFuZGluZywgYnV0IGFsc28gZGVjYWRlcyBvZiB0ZWFtd29yaywgcmVzaWxpZW5jZSwgYW5kIHNjaWVudGlmaWMgY3VyaW9zaXR5LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2VuLW1lZC00JyxcbiAgICB0aXRsZTogJ01vbnNvb24gaW4gdGhlIFdlc3Rlcm4gR2hhdHMnLFxuICAgIGxhbmd1YWdlOiAnZW5nbGlzaCcsXG4gICAgZGlmZmljdWx0eTogJ21lZGl1bScsXG4gICAgbGV2ZWw6ICdpbnRlcm1lZGlhdGUnLFxuICAgIGNhdGVnb3J5OiAnR2VvZ3JhcGh5JyxcbiAgICB0ZXh0OiAnV2hlbiBKdW5lIGNsb3VkcyBkcmlmdCBhY3Jvc3MgdGhlIFNhaHlhZHJpIGhpbGxzLCBzaWx2ZXIgd2F0ZXJmYWxscyBhd2FrZW4gYWxvbmcgc3RlZXAgYmFzYWx0IGNsaWZmcy4gTWlzdHkgdmFsbGV5cyB0dXJuIGVtZXJhbGQgb3Zlcm5pZ2h0LCBmaWxsaW5nIHJpdmVycyBhbmQgcmVzZXJ2b2lycyB0aGF0IG5vdXJpc2ggZmFybXMsIGZvcmVzdHMsIGFuZCB2aWJyYW50IGNvYXN0YWwgdG93bnMuJyxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT0gRU5HTElTSCAoRElGRklDVUxUIC8gQURWQU5DRUQpID09PT09PT09PT09PT09PT09PT09PVxuICB7XG4gICAgaWQ6ICdlbi1oYXJkLTEnLFxuICAgIHRpdGxlOiAnQWxnb3JpdGhtaWMgRWZmaWNpZW5jeSAmIFByZWNpc2lvbicsXG4gICAgbGFuZ3VhZ2U6ICdlbmdsaXNoJyxcbiAgICBkaWZmaWN1bHR5OiAnZGlmZmljdWx0JyxcbiAgICBsZXZlbDogJ2FkdmFuY2VkJyxcbiAgICBjYXRlZ29yeTogJ0NvbXB1dGVyIFNjaWVuY2UnLFxuICAgIHRleHQ6ICdPcHRpbWl6aW5nIGxhdGVuY3ktc2Vuc2l0aXZlIHBpcGVsaW5lcyByZXF1aXJlcyBtZWFzdXJpbmcgcDk5IHJlc3BvbnNlIHRpbWVzLCBtaW5pbWl6aW5nIHVubmVjZXNzYXJ5IGhlYXAgYWxsb2NhdGlvbnMsIGFuZCB2ZXJpZnlpbmcgTyhuIGxvZyBuKSBjb21wbGV4aXR5IHVuZGVyIHJlYWxpc3RpYyBsb2FkLiBFbXBpcmljYWwgcHJvZmlsaW5nXHUyMDE0bmV2ZXIgZ3Vlc3N3b3JrXHUyMDE0ZGlzdGluZ3Vpc2hlcyByZXNpbGllbnQgc3lzdGVtcyBmcm9tIGZyYWdpbGUgcHJvdG90eXBlcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbi1oYXJkLTInLFxuICAgIHRpdGxlOiAnRmluYW5jaWFsICYgU3RhdGlzdGljYWwgU3VtbWFyeScsXG4gICAgbGFuZ3VhZ2U6ICdlbmdsaXNoJyxcbiAgICBkaWZmaWN1bHR5OiAnZGlmZmljdWx0JyxcbiAgICBsZXZlbDogJ2FkdmFuY2VkJyxcbiAgICBjYXRlZ29yeTogJ0ZpbmFuY2UnLFxuICAgIHRleHQ6ICdJbiBGWSAyMDI1LTI2LCBvcGVyYXRpbmcgcmV2ZW51ZSByb3NlIGJ5IDE4LjQlIChScy4gNCwyNTAgY3JvcmUpLCB3aGlsZSBuZXQgbWFyZ2lucyBzdGFiaWxpemVkIGF0IDE0Ljc1JS4gQXVkaXRvcnMgdmVyaWZpZWQgOTkuOTIlIHJlY29uY2lsaWF0aW9uIGFjY3VyYWN5IGFjcm9zcyAxMjggcmVnaW9uYWwgYnJhbmNoZXMsIG5vdGluZyB6ZXJvIGNvbXBsaWFuY2UgZGlzY3JlcGFuY2llcyBpbiBRNC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdlbi1oYXJkLTMnLFxuICAgIHRpdGxlOiAnQ29uc3RpdHV0aW9uYWwgJiBMZWdhbCBQcm9zZScsXG4gICAgbGFuZ3VhZ2U6ICdlbmdsaXNoJyxcbiAgICBkaWZmaWN1bHR5OiAnZGlmZmljdWx0JyxcbiAgICBsZXZlbDogJ2FkdmFuY2VkJyxcbiAgICBjYXRlZ29yeTogJ0dvdmVybmFuY2UnLFxuICAgIHRleHQ6ICdOb3R3aXRoc3RhbmRpbmcgYW55dGhpbmcgY29udGFpbmVkIGluIHN1Yi1jbGF1c2UgKGIpIG9mIHBhcmFncmFwaCA0LCB0aGUgY29tbWl0dGVlIHNoYWxsIGV2YWx1YXRlIGVhY2ggcmVwcmVzZW50YXRpb24gb2JqZWN0aXZlbHksIGVuc3VyaW5nIHByb2NlZHVyYWwgZmFpcm5lc3MsIHRyYW5zcGFyZW50IGRvY3VtZW50YXRpb24sIGFuZCB0aW1lbHkgYWRqdWRpY2F0aW9uIHdpdGhpbiB0aGlydHkgKDMwKSB3b3JraW5nIGRheXMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZW4taGFyZC00JyxcbiAgICB0aXRsZTogJ1R5cG9ncmFwaHkgJiBIdW1hbi1Db21wdXRlciBJbnRlcmFjdGlvbicsXG4gICAgbGFuZ3VhZ2U6ICdlbmdsaXNoJyxcbiAgICBkaWZmaWN1bHR5OiAnZGlmZmljdWx0JyxcbiAgICBsZXZlbDogJ2FkdmFuY2VkJyxcbiAgICBjYXRlZ29yeTogJ0Rlc2lnbicsXG4gICAgdGV4dDogJ0xlZ2libGUgaW50ZXJmYWNlcyBiYWxhbmNlIG9wdGljYWwgaGllcmFyY2h5LCBnZW5lcm91cyB3aGl0ZXNwYWNlLCBhbmQgcHJlZGljdGFibGUga2V5Ym9hcmQgZXJnb25vbWljcy4gV2hldGhlciByZW5kZXJpbmcgTGF0aW4gZ2x5cGhzIG9yIGNvbXBsZXggRGV2YW5hZ2FyaSBjb25qdW5jdHMsIGNyaXNwIGtlcm5pbmcgYW5kIGhpZ2gtY29udHJhc3QgcGFsZXR0ZXMgcmVkdWNlIGNvZ25pdGl2ZSBmYXRpZ3VlIGR1cmluZyBleHRlbmRlZCBzZXNzaW9ucy4nLFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PSBISU5ESSAoRUFTWSAvIE1FRElVTSAvIERJRkZJQ1VMVCkgPT09PT09PT09PT09PT09PT09PT09XG4gIHtcbiAgICBpZDogJ2hpLWVhc3ktMScsXG4gICAgdGl0bGU6ICdcdTA5MkFcdTA5NERcdTA5MzBcdTA5M0VcdTA5MjRcdTA5MDNcdTA5MTVcdTA5M0VcdTA5MzIgXHUwOTE1XHUwOTNFIFx1MDkwNVx1MDkyRFx1MDk0RFx1MDkyRlx1MDkzRVx1MDkzOCAoTW9ybmluZyBQcmFjdGljZSknLFxuICAgIGxhbmd1YWdlOiAnaGluZGknLFxuICAgIGRpZmZpY3VsdHk6ICdlYXN5JyxcbiAgICBsZXZlbDogJ2JlZ2lubmVyJyxcbiAgICBjYXRlZ29yeTogJ1x1MDkyNlx1MDk0OFx1MDkyOFx1MDkzRlx1MDkxNSBcdTA5MUNcdTA5NDBcdTA5MzVcdTA5MjgnLFxuICAgIHRleHQ6ICdcdTA5MzhcdTA5NDFcdTA5MkNcdTA5MzkgXHUwOTE1XHUwOTQwIFx1MDkyNFx1MDkzRVx1MDkxQ1x1MDk0MCBcdTA5MzlcdTA5MzVcdTA5M0UgXHUwOTJFXHUwOTI4IFx1MDkxNVx1MDk0QiBcdTA5MzZcdTA5M0VcdTA5MDJcdTA5MjQgXHUwOTE1XHUwOTMwXHUwOTI0XHUwOTQwIFx1MDkzOVx1MDk0OFx1MDk2NCBcdTA5MzBcdTA5NEJcdTA5MUMgXHUwOTI1XHUwOTRCXHUwOTIxXHUwOTNDXHUwOTNFIFx1MDkwNVx1MDkyRFx1MDk0RFx1MDkyRlx1MDkzRVx1MDkzOCBcdTA5MTVcdTA5MzBcdTA5MjhcdTA5NDcgXHUwOTM4XHUwOTQ3IFx1MDkxNVx1MDkzRVx1MDkyRSBcdTA5MDZcdTA5MzhcdTA5M0VcdTA5MjggXHUwOTM5XHUwOTRCIFx1MDkxQ1x1MDkzRVx1MDkyNFx1MDkzRSBcdTA5MzlcdTA5NDhcdTA5NjQgXHUwOTM4XHUwOTM5XHUwOTQwIFx1MDkxN1x1MDkyNFx1MDkzRiBcdTA5MTRcdTA5MzAgXHUwOTM2XHUwOTQxXHUwOTI2XHUwOTREXHUwOTI3XHUwOTI0XHUwOTNFIFx1MDkxNVx1MDk0NyBcdTA5MzJcdTA5M0ZcdTA5MEYgXHUwOTI3XHUwOTQ4XHUwOTMwXHUwOTREXHUwOTJGIFx1MDkyQ1x1MDkzOVx1MDk0MVx1MDkyNCBcdTA5MUNcdTA5MzBcdTA5NDJcdTA5MzBcdTA5NDAgXHUwOTM5XHUwOTQ4XHUwOTY0JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnaGktZWFzeS0yJyxcbiAgICB0aXRsZTogJ1x1MDkyQVx1MDk0MVx1MDkzOFx1MDk0RFx1MDkyNFx1MDkxNVx1MDkzRVx1MDkzMlx1MDkyRiBcdTA5MTRcdTA5MzAgXHUwOTM2XHUwOTNGXHUwOTE1XHUwOTREXHUwOTM3XHUwOTNFIChMaWJyYXJ5ICYgTGVhcm5pbmcpJyxcbiAgICBsYW5ndWFnZTogJ2hpbmRpJyxcbiAgICBkaWZmaWN1bHR5OiAnZWFzeScsXG4gICAgbGV2ZWw6ICdiZWdpbm5lcicsXG4gICAgY2F0ZWdvcnk6ICdcdTA5MzZcdTA5M0ZcdTA5MTVcdTA5NERcdTA5MzdcdTA5M0UnLFxuICAgIHRleHQ6ICdcdTA5MDVcdTA5MUFcdTA5NERcdTA5MUJcdTA5NDAgXHUwOTJBXHUwOTQxXHUwOTM4XHUwOTREXHUwOTI0XHUwOTE1XHUwOTQ3XHUwOTAyIFx1MDkzOVx1MDkyRVx1MDkzRVx1MDkzMFx1MDk0MCBcdTA5MzhcdTA5MkNcdTA5MzhcdTA5NDcgXHUwOTM4XHUwOTFBXHUwOTREXHUwOTFBXHUwOTQwIFx1MDkyRVx1MDkzRlx1MDkyNFx1MDk0RFx1MDkzMCBcdTA5MzlcdTA5NEJcdTA5MjRcdTA5NDAgXHUwOTM5XHUwOTQ4XHUwOTAyXHUwOTY0IFx1MDkzNVx1MDk0NyBcdTA5MzlcdTA5MkVcdTA5NDdcdTA5MDIgXHUwOTI4XHUwOTJGXHUwOTNFIFx1MDkxQ1x1MDk0RFx1MDkxRVx1MDkzRVx1MDkyOCBcdTA5MTRcdTA5MzAgXHUwOTM4XHUwOTM5XHUwOTQwIFx1MDkyNlx1MDkzRlx1MDkzNlx1MDkzRSBcdTA5MjZcdTA5NDdcdTA5MjRcdTA5NDAgXHUwOTM5XHUwOTQ4XHUwOTAyXHUwOTY0IFx1MDkzOVx1MDkzMCBcdTA5MjZcdTA5M0ZcdTA5MjggXHUwOTE1XHUwOTQxXHUwOTFCIFx1MDkyOFx1MDkyRlx1MDkzRSBcdTA5MzhcdTA5NDBcdTA5MTZcdTA5MjhcdTA5M0UgXHUwOTFDXHUwOTQwXHUwOTM1XHUwOTI4IFx1MDkxNVx1MDk0QiBcdTA5MzhcdTA5NDFcdTA5MDJcdTA5MjZcdTA5MzAgXHUwOTJDXHUwOTI4XHUwOTNFXHUwOTI0XHUwOTNFIFx1MDkzOVx1MDk0OFx1MDk2NCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hpLW1lZC0xJyxcbiAgICB0aXRsZTogJ1x1MDkyMVx1MDkzRlx1MDkxQ1x1MDkzRlx1MDkxRlx1MDkzMiBcdTA5MkRcdTA5M0VcdTA5MzBcdTA5MjQgXHUwOTE0XHUwOTMwIFx1MDkyNFx1MDkxNVx1MDkyOFx1MDk0MFx1MDkxNSAoRGlnaXRhbCBJbmRpYSknLFxuICAgIGxhbmd1YWdlOiAnaGluZGknLFxuICAgIGRpZmZpY3VsdHk6ICdtZWRpdW0nLFxuICAgIGxldmVsOiAnaW50ZXJtZWRpYXRlJyxcbiAgICBjYXRlZ29yeTogJ1x1MDkyNFx1MDkxNVx1MDkyOFx1MDk0MFx1MDkxNScsXG4gICAgdGV4dDogJ1x1MDkwNlx1MDkyN1x1MDk0MVx1MDkyOFx1MDkzRlx1MDkxNSBcdTA5MkZcdTA5NDFcdTA5MTcgXHUwOTJFXHUwOTQ3XHUwOTAyIFx1MDkxNVx1MDkwMlx1MDkyQVx1MDk0RFx1MDkyRlx1MDk0Mlx1MDkxRlx1MDkzMCBcdTA5MTRcdTA5MzAgXHUwOTM5XHUwOTNGXHUwOTAyXHUwOTI2XHUwOTQwIFx1MDkxRlx1MDkzRVx1MDkwN1x1MDkyQVx1MDkzRlx1MDkwMlx1MDkxNyBcdTA5MTVcdTA5M0UgXHUwOTJFXHUwOTM5XHUwOTI0XHUwOTREXHUwOTM1IFx1MDkyNFx1MDk0N1x1MDkxQ1x1MDk0MCBcdTA5MzhcdTA5NDcgXHUwOTJDXHUwOTIyXHUwOTNDIFx1MDkzMFx1MDkzOVx1MDkzRSBcdTA5MzlcdTA5NDhcdTA5NjQgXHUwOTM4XHUwOTMwXHUwOTE1XHUwOTNFXHUwOTMwXHUwOTQwIFx1MDkxNVx1MDkzRVx1MDkzMFx1MDk0RFx1MDkyRlx1MDkzRVx1MDkzMlx1MDkyRlx1MDk0Qlx1MDkwMiwgXHUwOTM2XHUwOTNGXHUwOTE1XHUwOTREXHUwOTM3XHUwOTNFIFx1MDkzOFx1MDkwMlx1MDkzOFx1MDk0RFx1MDkyNVx1MDkzRVx1MDkyOFx1MDk0Qlx1MDkwMiBcdTA5MTRcdTA5MzAgXHUwOTM4XHUwOTJFXHUwOTNFXHUwOTFBXHUwOTNFXHUwOTMwIFx1MDkyRVx1MDkzRVx1MDkyN1x1MDk0RFx1MDkyRlx1MDkyRVx1MDk0Qlx1MDkwMiBcdTA5MkVcdTA5NDdcdTA5MDIgXHUwOTM2XHUwOTQxXHUwOTI2XHUwOTREXHUwOTI3IFx1MDkyNlx1MDk0N1x1MDkzNVx1MDkyOFx1MDkzRVx1MDkxN1x1MDkzMFx1MDk0MCBcdTA5MzJcdTA5NDdcdTA5MTZcdTA5MjggXHUwOTBGXHUwOTE1IFx1MDkwNlx1MDkzNVx1MDkzNlx1MDk0RFx1MDkyRlx1MDkxNSBcdTA5MTVcdTA5NENcdTA5MzZcdTA5MzIgXHUwOTJDXHUwOTI4IFx1MDkxN1x1MDkyRlx1MDkzRSBcdTA5MzlcdTA5NDhcdTA5NjQgXHUwOTI4XHUwOTNGXHUwOTJGXHUwOTJFXHUwOTNGXHUwOTI0IFx1MDkwNVx1MDkyRFx1MDk0RFx1MDkyRlx1MDkzRVx1MDkzOCBcdTA5MzhcdTA5NDcgXHUwOTE3XHUwOTI0XHUwOTNGIFx1MDkxNFx1MDkzMCBcdTA5MzhcdTA5MUZcdTA5NDBcdTA5MTVcdTA5MjRcdTA5M0UgXHUwOTI2XHUwOTRCXHUwOTI4XHUwOTRCXHUwOTAyIFx1MDkyRVx1MDk0N1x1MDkwMiBcdTA5MzhcdTA5NDFcdTA5MjdcdTA5M0VcdTA5MzAgXHUwOTM5XHUwOTRCXHUwOTI0XHUwOTNFIFx1MDkzOVx1MDk0OFx1MDk2NCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hpLW1lZC0yJyxcbiAgICB0aXRsZTogJ1x1MDkyQVx1MDkzMFx1MDk0RFx1MDkyRlx1MDkzRVx1MDkzNVx1MDkzMFx1MDkyMyBcdTA5MzhcdTA5MDJcdTA5MzBcdTA5MTVcdTA5NERcdTA5MzdcdTA5MjMgKEVudmlyb25tZW50KScsXG4gICAgbGFuZ3VhZ2U6ICdoaW5kaScsXG4gICAgZGlmZmljdWx0eTogJ21lZGl1bScsXG4gICAgbGV2ZWw6ICdpbnRlcm1lZGlhdGUnLFxuICAgIGNhdGVnb3J5OiAnXHUwOTJBXHUwOTREXHUwOTMwXHUwOTE1XHUwOTQzXHUwOTI0XHUwOTNGJyxcbiAgICB0ZXh0OiAnXHUwOTM4XHUwOTREXHUwOTM1XHUwOTFBXHUwOTREXHUwOTFCIFx1MDkxQ1x1MDkzMiwgXHUwOTM2XHUwOTQxXHUwOTI2XHUwOTREXHUwOTI3IFx1MDkzNVx1MDkzRVx1MDkyRlx1MDk0MSBcdTA5MTRcdTA5MzAgXHUwOTM5XHUwOTMwXHUwOTQ3LVx1MDkyRFx1MDkzMFx1MDk0NyBcdTA5MzVcdTA5NDNcdTA5MTVcdTA5NERcdTA5MzcgXHUwOTM5XHUwOTJFXHUwOTNFXHUwOTMwXHUwOTQ3IFx1MDkxQ1x1MDk0MFx1MDkzNVx1MDkyOCBcdTA5MTVcdTA5M0UgXHUwOTA2XHUwOTI3XHUwOTNFXHUwOTMwIFx1MDkzOVx1MDk0OFx1MDkwMlx1MDk2NCBcdTA5MzlcdTA5MkVcdTA5NDdcdTA5MDIgXHUwOTA1XHUwOTI3XHUwOTNGXHUwOTE1IFx1MDkzOFx1MDk0NyBcdTA5MDVcdTA5MjdcdTA5M0ZcdTA5MTUgXHUwOTJBXHUwOTQ3XHUwOTIxXHUwOTNDIFx1MDkzMlx1MDkxN1x1MDkzRVx1MDkyOFx1MDk0NyBcdTA5MUFcdTA5M0VcdTA5MzlcdTA5M0ZcdTA5MEYgXHUwOTE0XHUwOTMwIFx1MDkyQVx1MDk0RFx1MDkzMFx1MDkzRVx1MDkxNVx1MDk0M1x1MDkyNFx1MDkzRlx1MDkxNSBcdTA5MzhcdTA5MDJcdTA5MzhcdTA5M0VcdTA5MjdcdTA5MjhcdTA5NEJcdTA5MDIgXHUwOTE1XHUwOTNFIFx1MDkzOFx1MDkyRVx1MDkxRFx1MDkyNlx1MDkzRVx1MDkzMFx1MDk0MCBcdTA5MzhcdTA5NDcgXHUwOTA5XHUwOTJBXHUwOTJGXHUwOTRCXHUwOTE3IFx1MDkxNVx1MDkzMFx1MDkyOFx1MDkzRSBcdTA5MUFcdTA5M0VcdTA5MzlcdTA5M0ZcdTA5MEZcdTA5NjQgXHUwOTM4XHUwOTQxXHUwOTMwXHUwOTE1XHUwOTREXHUwOTM3XHUwOTNGXHUwOTI0IFx1MDkyRFx1MDkzNVx1MDkzRlx1MDkzN1x1MDk0RFx1MDkyRiBcdTA5MTVcdTA5NDcgXHUwOTMyXHUwOTNGXHUwOTBGIFx1MDkyQVx1MDk0RFx1MDkzMFx1MDkxNVx1MDk0M1x1MDkyNFx1MDkzRiBcdTA5MTVcdTA5M0UgXHUwOTM4XHUwOTJFXHUwOTREXHUwOTJFXHUwOTNFXHUwOTI4IFx1MDkxNVx1MDkzMFx1MDkyOFx1MDkzRSBcdTA5MzlcdTA5MkUgXHUwOTM4XHUwOTJDXHUwOTE1XHUwOTNFIFx1MDkxNVx1MDkzMFx1MDk0RFx1MDkyNFx1MDkzNVx1MDk0RFx1MDkyRiBcdTA5MzlcdTA5NDhcdTA5NjQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdoaS1oYXJkLTEnLFxuICAgIHRpdGxlOiAnXHUwOTE1XHUwOTNFXHUwOTMwXHUwOTREXHUwOTJGXHUwOTNFXHUwOTMyXHUwOTJGXHUwOTQwXHUwOTI4IFx1MDkyQVx1MDkyNFx1MDk0RFx1MDkzMFx1MDkzRVx1MDkxQVx1MDkzRVx1MDkzMCBcdTA5MEZcdTA5MzVcdTA5MDIgXHUwOTJBXHUwOTREXHUwOTMwXHUwOTM2XHUwOTNFXHUwOTM4XHUwOTI4IChPZmZpY2lhbCBIaW5kaSknLFxuICAgIGxhbmd1YWdlOiAnaGluZGknLFxuICAgIGRpZmZpY3VsdHk6ICdkaWZmaWN1bHQnLFxuICAgIGxldmVsOiAnYWR2YW5jZWQnLFxuICAgIGNhdGVnb3J5OiAnXHUwOTJBXHUwOTREXHUwOTMwXHUwOTM2XHUwOTNFXHUwOTM4XHUwOTI4JyxcbiAgICB0ZXh0OiAnXHUwOTM4XHUwOTJEXHUwOTQwIFx1MDkzOFx1MDkwMlx1MDkyQ1x1MDkwMlx1MDkyN1x1MDkzRlx1MDkyNCBcdTA5MzVcdTA5M0ZcdTA5MkRcdTA5M0VcdTA5MTdcdTA5NEJcdTA5MDIgXHUwOTE1XHUwOTRCIFx1MDkzOFx1MDk0Mlx1MDkxQVx1MDkzRlx1MDkyNCBcdTA5MTVcdTA5M0ZcdTA5MkZcdTA5M0UgXHUwOTFDXHUwOTNFXHUwOTI0XHUwOTNFIFx1MDkzOVx1MDk0OCBcdTA5MTVcdTA5M0YgXHUwOTM1XHUwOTNFXHUwOTMwXHUwOTREXHUwOTM3XHUwOTNGXHUwOTE1IFx1MDkyQVx1MDk0RFx1MDkzMFx1MDkxN1x1MDkyNFx1MDkzRiBcdTA5MkFcdTA5NERcdTA5MzBcdTA5MjRcdTA5M0ZcdTA5MzVcdTA5NDdcdTA5MjZcdTA5MjggXHUwOTA2XHUwOTE3XHUwOTNFXHUwOTJFXHUwOTQwIFx1MDkzOFx1MDk0Qlx1MDkyRVx1MDkzNVx1MDkzRVx1MDkzMCwgXHUwOTI2XHUwOTNGXHUwOTI4XHUwOTNFXHUwOTAyXHUwOTE1IDE1IFx1MDkwNVx1MDkyQVx1MDk0RFx1MDkzMFx1MDk0OFx1MDkzMiBcdTA5MjRcdTA5MTUgXHUwOTI4XHUwOTNGXHUwOTMwXHUwOTREXHUwOTI3XHUwOTNFXHUwOTMwXHUwOTNGXHUwOTI0IFx1MDkyQVx1MDk0RFx1MDkzMFx1MDkzRVx1MDkzMFx1MDk0Mlx1MDkyQSBcdTA5MkVcdTA5NDdcdTA5MDIgXHUwOTJBXHUwOTREXHUwOTMwXHUwOTM4XHUwOTREXHUwOTI0XHUwOTQxXHUwOTI0IFx1MDkxNVx1MDkzRlx1MDkyRlx1MDkzRSBcdTA5MUNcdTA5M0VcdTA5MEZcdTA5NjQgXHUwOTA2XHUwOTAyXHUwOTE1XHUwOTIxXHUwOTNDXHUwOTRCXHUwOTAyIFx1MDkxNVx1MDk0MCBcdTA5MkFcdTA5NERcdTA5MzBcdTA5MkVcdTA5M0VcdTA5MjNcdTA5M0ZcdTA5MTVcdTA5MjRcdTA5M0UsIFx1MDkzNVx1MDkzMFx1MDk0RFx1MDkyNFx1MDkyOFx1MDk0MCBcdTA5MTVcdTA5NDAgXHUwOTM2XHUwOTQxXHUwOTI2XHUwOTREXHUwOTI3XHUwOTI0XHUwOTNFIFx1MDkyNFx1MDkyNVx1MDkzRSBcdTA5MzhcdTA5MkVcdTA5MkZcdTA5MkNcdTA5MjZcdTA5NERcdTA5MjcgXHUwOTI4XHUwOTNGXHUwOTM3XHUwOTREXHUwOTJBXHUwOTNFXHUwOTI2XHUwOTI4IFx1MDkzOFx1MDk0MVx1MDkyOFx1MDkzRlx1MDkzNlx1MDk0RFx1MDkxQVx1MDkzRlx1MDkyNCBcdTA5MTVcdTA5MzBcdTA5MjhcdTA5M0UgXHUwOTA1XHUwOTI4XHUwOTNGXHUwOTM1XHUwOTNFXHUwOTMwXHUwOTREXHUwOTJGIFx1MDkzOVx1MDk0OFx1MDk2NCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hpLWhhcmQtMicsXG4gICAgdGl0bGU6ICdcdTA5MzVcdTA5M0ZcdTA5MUNcdTA5NERcdTA5MUVcdTA5M0VcdTA5MjggXHUwOTE0XHUwOTMwIFx1MDkwNVx1MDkyOFx1MDk0MVx1MDkzOFx1MDkwMlx1MDkyN1x1MDkzRVx1MDkyOCAoU2NpZW5jZSAmIFJlc2VhcmNoKScsXG4gICAgbGFuZ3VhZ2U6ICdoaW5kaScsXG4gICAgZGlmZmljdWx0eTogJ2RpZmZpY3VsdCcsXG4gICAgbGV2ZWw6ICdhZHZhbmNlZCcsXG4gICAgY2F0ZWdvcnk6ICdcdTA5MzVcdTA5M0ZcdTA5MUNcdTA5NERcdTA5MUVcdTA5M0VcdTA5MjgnLFxuICAgIHRleHQ6ICdcdTA5MDVcdTA5MDJcdTA5MjRcdTA5MzBcdTA5M0ZcdTA5MTVcdTA5NERcdTA5MzcgXHUwOTA1XHUwOTI4XHUwOTQxXHUwOTM4XHUwOTAyXHUwOTI3XHUwOTNFXHUwOTI4IFx1MDkxNFx1MDkzMCBcdTA5MjhcdTA5MzVcdTA5NDBcdTA5MTVcdTA5MzBcdTA5MjNcdTA5NDBcdTA5MkYgXHUwOTBBXHUwOTMwXHUwOTREXHUwOTFDXHUwOTNFIFx1MDkxNVx1MDk0NyBcdTA5MTVcdTA5NERcdTA5MzdcdTA5NDdcdTA5MjRcdTA5NERcdTA5MzAgXHUwOTJFXHUwOTQ3XHUwOTAyIFx1MDkyRFx1MDkzRVx1MDkzMFx1MDkyNFx1MDk0MFx1MDkyRiBcdTA5MzVcdTA5NDhcdTA5MUNcdTA5NERcdTA5MUVcdTA5M0VcdTA5MjhcdTA5M0ZcdTA5MTVcdTA5NEJcdTA5MDIgXHUwOTI4XHUwOTQ3IFx1MDkwOVx1MDkzMlx1MDk0RFx1MDkzMlx1MDk0N1x1MDkxNlx1MDkyOFx1MDk0MFx1MDkyRiBcdTA5MDlcdTA5MkFcdTA5MzJcdTA5MkNcdTA5NERcdTA5MjdcdTA5M0ZcdTA5MkZcdTA5M0VcdTA5MDEgXHUwOTJBXHUwOTREXHUwOTMwXHUwOTNFXHUwOTJBXHUwOTREXHUwOTI0IFx1MDkxNVx1MDk0MCBcdTA5MzlcdTA5NDhcdTA5MDJcdTA5NjQgXHUwOTM4XHUwOTFGXHUwOTQwXHUwOTE1IFx1MDkzNVx1MDkzRlx1MDkzNlx1MDk0RFx1MDkzMlx1MDk0N1x1MDkzN1x1MDkyMywgXHUwOTI4XHUwOTM1XHUwOTNFXHUwOTFBXHUwOTNFXHUwOTMwIFx1MDkxNFx1MDkzMCBcdTA5MzhcdTA5M0VcdTA5MkVcdTA5NDJcdTA5MzlcdTA5M0ZcdTA5MTUgXHUwOTJBXHUwOTMwXHUwOTNGXHUwOTM2XHUwOTREXHUwOTMwXHUwOTJFIFx1MDkxNVx1MDkzRlx1MDkzOFx1MDk0MCBcdTA5MkRcdTA5NDAgXHUwOTMwXHUwOTNFXHUwOTM3XHUwOTREXHUwOTFGXHUwOTREXHUwOTMwIFx1MDkxNVx1MDk0MCBcdTA5MjZcdTA5NDBcdTA5MzBcdTA5NERcdTA5MThcdTA5MTVcdTA5M0VcdTA5MzJcdTA5M0ZcdTA5MTUgXHUwOTJBXHUwOTREXHUwOTMwXHUwOTE3XHUwOTI0XHUwOTNGIFx1MDkxNVx1MDkzRSBcdTA5MDZcdTA5MjdcdTA5M0VcdTA5MzAgXHUwOTM4XHUwOTREXHUwOTI0XHUwOTAyXHUwOTJEIFx1MDkzOVx1MDk0Qlx1MDkyNFx1MDk0NyBcdTA5MzlcdTA5NDhcdTA5MDJcdTA5NjQnLFxuICB9LFxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PSBNQVJBVEhJIChFQVNZIC8gTUVESVVNIC8gRElGRklDVUxUKSA9PT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiAnbXItZWFzeS0xJyxcbiAgICB0aXRsZTogJ1x1MDkzOFx1MDkxNVx1MDkzRVx1MDkzM1x1MDkxQVx1MDkzRSBcdTA5MzhcdTA5MzBcdTA5M0VcdTA5MzUgKE1vcm5pbmcgUHJhY3RpY2UpJyxcbiAgICBsYW5ndWFnZTogJ21hcmF0aGknLFxuICAgIGRpZmZpY3VsdHk6ICdlYXN5JyxcbiAgICBsZXZlbDogJ2JlZ2lubmVyJyxcbiAgICBjYXRlZ29yeTogJ1x1MDkyNlx1MDk0OFx1MDkyOFx1MDkzRlx1MDkxNSBcdTA5MUNcdTA5NDBcdTA5MzVcdTA5MjgnLFxuICAgIHRleHQ6ICdcdTA5MzhcdTA5MTVcdTA5M0VcdTA5MzNcdTA5MUFcdTA5NDcgXHUwOTM2XHUwOTNFXHUwOTAyXHUwOTI0IFx1MDkzNVx1MDkzRVx1MDkyNFx1MDkzRVx1MDkzNVx1MDkzMFx1MDkyMyBcdTA5MDVcdTA5MkRcdTA5NERcdTA5MkZcdTA5M0VcdTA5MzhcdTA5M0VcdTA5MzhcdTA5M0VcdTA5MjBcdTA5NDAgXHUwOTA5XHUwOTI0XHUwOTREXHUwOTI0XHUwOTJFIFx1MDkwNVx1MDkzOFx1MDkyNFx1MDk0Ny4gXHUwOTI2XHUwOTMwXHUwOTMwXHUwOTRCXHUwOTFDIFx1MDkyNVx1MDk0Qlx1MDkyMVx1MDkzRSBcdTA5MzhcdTA5MzBcdTA5M0VcdTA5MzUgXHUwOTE1XHUwOTQ3XHUwOTMyXHUwOTREXHUwOTJGXHUwOTNFXHUwOTI4XHUwOTQ3IFx1MDkxRlx1MDkzRVx1MDkyRlx1MDkyQVx1MDkzRlx1MDkwMlx1MDkxNyBcdTA5MzhcdTA5NEJcdTA5MkFcdTA5NDcgXHUwOTM5XHUwOTRCXHUwOTI0XHUwOTQ3LiBcdTA5MDVcdTA5MUFcdTA5NDJcdTA5MTVcdTA5MjRcdTA5M0UgXHUwOTFDXHUwOTJBXHUwOTMyXHUwOTQwIFx1MDkyNFx1MDkzMCBcdTA5MzVcdTA5NDdcdTA5MTcgXHUwOTA2XHUwOTJBXHUwOTRCXHUwOTA2XHUwOTJBIFx1MDkzNVx1MDkzRVx1MDkyMlx1MDkyNFx1MDk0Qi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtci1lYXN5LTInLFxuICAgIHRpdGxlOiAnXHUwOTM1XHUwOTNFXHUwOTFBXHUwOTI4IFx1MDkwNlx1MDkyM1x1MDkzRiBcdTA5MUNcdTA5NERcdTA5MUVcdTA5M0VcdTA5MjggKFJlYWRpbmcgJiBLbm93bGVkZ2UpJyxcbiAgICBsYW5ndWFnZTogJ21hcmF0aGknLFxuICAgIGRpZmZpY3VsdHk6ICdlYXN5JyxcbiAgICBsZXZlbDogJ2JlZ2lubmVyJyxcbiAgICBjYXRlZ29yeTogJ1x1MDkzNlx1MDkzRlx1MDkxNVx1MDk0RFx1MDkzN1x1MDkyMycsXG4gICAgdGV4dDogJ1x1MDkxQVx1MDkzRVx1MDkwMlx1MDkxN1x1MDkzMlx1MDk0MCBcdTA5MkFcdTA5NDFcdTA5MzhcdTA5NERcdTA5MjRcdTA5MTVcdTA5NDcgXHUwOTA2XHUwOTJBXHUwOTMyXHUwOTREXHUwOTJGXHUwOTNFXHUwOTMyXHUwOTNFIFx1MDkyOFx1MDkzNVx1MDk0NyBcdTA5MzVcdTA5M0ZcdTA5MUFcdTA5M0VcdTA5MzAgXHUwOTI2XHUwOTQ3XHUwOTI0XHUwOTNFXHUwOTI0LiBcdTA5MjhcdTA5M0ZcdTA5MkZcdTA5MkVcdTA5M0ZcdTA5MjQgXHUwOTM1XHUwOTNFXHUwOTFBXHUwOTI4XHUwOTNFXHUwOTJFXHUwOTQxXHUwOTMzXHUwOTQ3IFx1MDkyRFx1MDkzRVx1MDkzN1x1MDkzRSBcdTA5MzhcdTA5MkVcdTA5NDNcdTA5MjZcdTA5NERcdTA5MjcgXHUwOTM5XHUwOTRCXHUwOTI0XHUwOTQ3LiBcdTA5MzZcdTA5M0VcdTA5MDJcdTA5MjQgXHUwOTJFXHUwOTI4XHUwOTNFXHUwOTI4XHUwOTQ3IFx1MDkxNVx1MDk0N1x1MDkzMlx1MDk0N1x1MDkzMlx1MDkzRSBcdTA5MDVcdTA5MkRcdTA5NERcdTA5MkZcdTA5M0VcdTA5MzggXHUwOTI4XHUwOTQ3XHUwOTM5XHUwOTJFXHUwOTQwIFx1MDkyRlx1MDkzNiBcdTA5MjZcdTA5NDdcdTA5MjRcdTA5NEIuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbXItbWVkLTEnLFxuICAgIHRpdGxlOiAnXHUwOTM4XHUwOTM5XHUwOTREXHUwOTJGXHUwOTNFXHUwOTI2XHUwOTREXHUwOTMwXHUwOTQwIFx1MDkwNlx1MDkyM1x1MDkzRiBcdTA5MjhcdTA5M0ZcdTA5MzhcdTA5MzBcdTA5NERcdTA5MTcgKFNhaHlhZHJpICYgTmF0dXJlKScsXG4gICAgbGFuZ3VhZ2U6ICdtYXJhdGhpJyxcbiAgICBkaWZmaWN1bHR5OiAnbWVkaXVtJyxcbiAgICBsZXZlbDogJ2ludGVybWVkaWF0ZScsXG4gICAgY2F0ZWdvcnk6ICdcdTA5MjhcdTA5M0ZcdTA5MzhcdTA5MzBcdTA5NERcdTA5MTcnLFxuICAgIHRleHQ6ICdcdTA5MkFcdTA5M0VcdTA5MzVcdTA5MzhcdTA5M0VcdTA5MzNcdTA5NERcdTA5MkZcdTA5M0VcdTA5MjQgXHUwOTM4XHUwOTM5XHUwOTREXHUwOTJGXHUwOTNFXHUwOTI2XHUwOTREXHUwOTMwXHUwOTQwXHUwOTFBXHUwOTREXHUwOTJGXHUwOTNFIFx1MDkzMFx1MDkzRVx1MDkwMlx1MDkxN1x1MDkzRSBcdTA5MzlcdTA5M0ZcdTA5MzBcdTA5MzVcdTA5NERcdTA5MkZcdTA5M0VcdTA5MTdcdTA5M0VcdTA5MzAgXHUwOTM2XHUwOTNFXHUwOTMyXHUwOTQyXHUwOTI4XHUwOTQ3IFx1MDkyOFx1MDkxRlx1MDkyNFx1MDkzRVx1MDkyNC4gXHUwOTIxXHUwOTRCXHUwOTAyXHUwOTE3XHUwOTMwXHUwOTE1XHUwOTIxXHUwOTREXHUwOTJGXHUwOTNFXHUwOTAyXHUwOTM1XHUwOTMwXHUwOTQyXHUwOTI4IFx1MDkxNVx1MDk0Qlx1MDkzOFx1MDkzM1x1MDkyM1x1MDkzRVx1MDkzMFx1MDk0NyBcdTA5MjdcdTA5MkNcdTA5MjdcdTA5MkNcdTA5NDcgXHUwOTA2XHUwOTIzXHUwOTNGIFx1MDkyNlx1MDkzRVx1MDkxRiBcdTA5MjdcdTA5NDFcdTA5MTVcdTA5NDcgXHUwOTJBXHUwOTNFXHUwOTM5XHUwOTQyXHUwOTI4IFx1MDkyRVx1MDkyOCBcdTA5MkFcdTA5NERcdTA5MzBcdTA5MzhcdTA5MjhcdTA5NERcdTA5MjggXHUwOTM5XHUwOTRCXHUwOTI0XHUwOTQ3LiBcdTA5MkVcdTA5MzlcdTA5M0VcdTA5MzBcdTA5M0VcdTA5MzdcdTA5NERcdTA5MUZcdTA5NERcdTA5MzBcdTA5M0VcdTA5MUFcdTA5M0UgXHUwOTM5XHUwOTNFIFx1MDkyOFx1MDkzRlx1MDkzOFx1MDkzMFx1MDk0RFx1MDkxN1x1MDkyMFx1MDk0N1x1MDkzNVx1MDkzRSBcdTA5MUNcdTA5MkFcdTA5MjNcdTA5NDcgXHUwOTM5XHUwOTQwIFx1MDkwNlx1MDkyQVx1MDkzMlx1MDk0MCBcdTA5MzhcdTA5MzBcdTA5NERcdTA5MzVcdTA5M0VcdTA5MDJcdTA5MUFcdTA5NDAgXHUwOTFDXHUwOTJDXHUwOTNFXHUwOTJDXHUwOTI2XHUwOTNFXHUwOTMwXHUwOTQwIFx1MDkwNlx1MDkzOVx1MDk0Ny4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtci1tZWQtMicsXG4gICAgdGl0bGU6ICdcdTA5MkVcdTA5MzBcdTA5M0VcdTA5MjBcdTA5NDAgXHUwOTFGXHUwOTNFXHUwOTJGXHUwOTJBXHUwOTNGXHUwOTAyXHUwOTE3XHUwOTFBXHUwOTQ3IFx1MDkyRVx1MDkzOVx1MDkyNFx1MDk0RFx1MDkyNFx1MDk0RFx1MDkzNSAoTWFyYXRoaSBUeXBpbmcpJyxcbiAgICBsYW5ndWFnZTogJ21hcmF0aGknLFxuICAgIGRpZmZpY3VsdHk6ICdtZWRpdW0nLFxuICAgIGxldmVsOiAnaW50ZXJtZWRpYXRlJyxcbiAgICBjYXRlZ29yeTogJ1x1MDkxNVx1MDk0Q1x1MDkzNlx1MDkzMlx1MDk0RFx1MDkyRicsXG4gICAgdGV4dDogJ1x1MDkzNlx1MDkzRVx1MDkzOFx1MDkxNVx1MDk0MFx1MDkyRiBcdTA5MkFcdTA5MzBcdTA5NDBcdTA5MTVcdTA5NERcdTA5MzdcdTA5M0UsIFx1MDkxNVx1MDkzRVx1MDkzMFx1MDk0RFx1MDkyRlx1MDkzRVx1MDkzMlx1MDkyRlx1MDk0MFx1MDkyOCBcdTA5MTVcdTA5M0VcdTA5MkVcdTA5MTVcdTA5M0VcdTA5MUMgXHUwOTA2XHUwOTIzXHUwOTNGIFx1MDkyMVx1MDkzRlx1MDkxQ1x1MDkzRlx1MDkxRlx1MDkzMiBcdTA5MkVcdTA5M0VcdTA5MjdcdTA5NERcdTA5MkZcdTA5MkVcdTA5M0VcdTA5MDJcdTA5MkVcdTA5MjdcdTA5NERcdTA5MkZcdTA5NDcgXHUwOTJFXHUwOTMwXHUwOTNFXHUwOTIwXHUwOTQwIFx1MDkxRlx1MDkzRVx1MDkyRlx1MDkyQVx1MDkzRlx1MDkwMlx1MDkxN1x1MDkxQVx1MDk0NyBcdTA5MTVcdTA5NENcdTA5MzZcdTA5MzJcdTA5NERcdTA5MkYgXHUwOTA1XHUwOTI0XHUwOTREXHUwOTJGXHUwOTAyXHUwOTI0IFx1MDkwOVx1MDkyQVx1MDkyRlx1MDk0MVx1MDkxNVx1MDk0RFx1MDkyNCBcdTA5MjBcdTA5MzBcdTA5MjRcdTA5NDcuIFx1MDkyNlx1MDk0N1x1MDkzNVx1MDkyOFx1MDkzRVx1MDkxN1x1MDkzMFx1MDk0MCBcdTA5MzJcdTA5M0ZcdTA5MkFcdTA5NDBcdTA5MjRcdTA5NDBcdTA5MzIgXHUwOTFDXHUwOTRCXHUwOTIxXHUwOTNFXHUwOTE1XHUwOTREXHUwOTM3XHUwOTMwXHUwOTQ3IFx1MDkwNlx1MDkyM1x1MDkzRiBcdTA5MkVcdTA5M0VcdTA5MjRcdTA5NERcdTA5MzBcdTA5M0UgXHUwOTJGXHUwOTNFXHUwOTAyXHUwOTFBXHUwOTNFIFx1MDkyRlx1MDk0Qlx1MDkxN1x1MDk0RFx1MDkyRiBcdTA5MzhcdTA5MzBcdTA5M0VcdTA5MzUgXHUwOTE1XHUwOTQ3XHUwOTMyXHUwOTREXHUwOTJGXHUwOTNFXHUwOTM4IFx1MDkwOVx1MDkyNFx1MDk0RFx1MDkxNVx1MDk0M1x1MDkzN1x1MDk0RFx1MDkxRiBcdTA5MTdcdTA5MjRcdTA5NDAgXHUwOTM4XHUwOTNFXHUwOTI3XHUwOTI0XHUwOTNFIFx1MDkyRlx1MDk0N1x1MDkyNFx1MDk0Ny4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtci1oYXJkLTEnLFxuICAgIHRpdGxlOiAnXHUwOTE1XHUwOTNFXHUwOTMwXHUwOTREXHUwOTJGXHUwOTNFXHUwOTMyXHUwOTJGXHUwOTQwXHUwOTI4IFx1MDkyQVx1MDkzMFx1MDkzRlx1MDkyQVx1MDkyNFx1MDk0RFx1MDkzMFx1MDkxNSAoT2ZmaWNpYWwgTWFyYXRoaSknLFxuICAgIGxhbmd1YWdlOiAnbWFyYXRoaScsXG4gICAgZGlmZmljdWx0eTogJ2RpZmZpY3VsdCcsXG4gICAgbGV2ZWw6ICdhZHZhbmNlZCcsXG4gICAgY2F0ZWdvcnk6ICdcdTA5MkFcdTA5NERcdTA5MzBcdTA5MzZcdTA5M0VcdTA5MzhcdTA5MjgnLFxuICAgIHRleHQ6ICdcdTA5MzhcdTA5MzBcdTA5NERcdTA5MzUgXHUwOTM1XHUwOTNGXHUwOTJEXHUwOTNFXHUwOTE3XHUwOTJBXHUwOTREXHUwOTMwXHUwOTJFXHUwOTQxXHUwOTE2XHUwOTNFXHUwOTAyXHUwOTI4XHUwOTNFIFx1MDkxNVx1MDkzM1x1MDkzNVx1MDkzRlx1MDkyM1x1MDk0RFx1MDkyRlx1MDkzRVx1MDkyNCBcdTA5MkZcdTA5NDdcdTA5MjRcdTA5NDcgXHUwOTE1XHUwOTQwLCBcdTA5MzVcdTA5M0VcdTA5MzBcdTA5NERcdTA5MzdcdTA5M0ZcdTA5MTUgXHUwOTA2XHUwOTIyXHUwOTNFXHUwOTM1XHUwOTNFIFx1MDkyQ1x1MDk0OFx1MDkyMFx1MDkxNVx1MDk0MFx1MDkzOFx1MDkzRVx1MDkyMFx1MDk0MCBcdTA5MDZcdTA5MzVcdTA5MzZcdTA5NERcdTA5MkZcdTA5MTUgXHUwOTA1XHUwOTM4XHUwOTMyXHUwOTQ3XHUwOTMyXHUwOTQwIFx1MDkzOFx1MDkzRVx1MDkwMlx1MDkxNlx1MDk0RFx1MDkyRlx1MDkzRlx1MDkxNVx1MDk0MCBcdTA5MkVcdTA5M0VcdTA5MzlcdTA5M0ZcdTA5MjRcdTA5NDAgXHUwOTM1IFx1MDkyQVx1MDk0RFx1MDkzMFx1MDkxN1x1MDkyNFx1MDk0MCBcdTA5MDVcdTA5MzlcdTA5MzVcdTA5M0VcdTA5MzIgXHUwOTM1XHUwOTNGXHUwOTM5XHUwOTNGXHUwOTI0IFx1MDkyRVx1MDk0MVx1MDkyNlx1MDkyNFx1MDk0MFx1MDkyNCBcdTA5MzhcdTA5M0VcdTA5MjZcdTA5MzAgXHUwOTE1XHUwOTMwXHUwOTNFXHUwOTM1XHUwOTNFLiBcdTA5MjZcdTA5MzhcdTA5NERcdTA5MjRcdTA5MTBcdTA5MzVcdTA5MUNcdTA5M0VcdTA5MDJcdTA5MUFcdTA5NDAgXHUwOTA1XHUwOTFBXHUwOTQyXHUwOTE1XHUwOTI0XHUwOTNFIFx1MDkzNSBcdTA5MzZcdTA5NDFcdTA5MjZcdTA5NERcdTA5MjdcdTA5MzJcdTA5NDdcdTA5MTZcdTA5MjggXHUwOTI0XHUwOTJBXHUwOTNFXHUwOTM4XHUwOTIzXHUwOTQ3IFx1MDkyQ1x1MDkwMlx1MDkyN1x1MDkyOFx1MDkxNVx1MDkzRVx1MDkzMFx1MDkxNSBcdTA5MzBcdTA5M0VcdTA5MzlcdTA5NDBcdTA5MzIuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbXItaGFyZC0yJyxcbiAgICB0aXRsZTogJ1x1MDkyNFx1MDkwMlx1MDkyNFx1MDk0RFx1MDkzMFx1MDkxQ1x1MDk0RFx1MDkxRVx1MDkzRVx1MDkyOCBcdTA5MDZcdTA5MjNcdTA5M0YgXHUwOTJBXHUwOTREXHUwOTMwXHUwOTE3XHUwOTI0XHUwOTQwIChUZWNobm9sb2d5ICYgUHJvZ3Jlc3MpJyxcbiAgICBsYW5ndWFnZTogJ21hcmF0aGknLFxuICAgIGRpZmZpY3VsdHk6ICdkaWZmaWN1bHQnLFxuICAgIGxldmVsOiAnYWR2YW5jZWQnLFxuICAgIGNhdGVnb3J5OiAnXHUwOTI0XHUwOTAyXHUwOTI0XHUwOTREXHUwOTMwXHUwOTFDXHUwOTREXHUwOTFFXHUwOTNFXHUwOTI4JyxcbiAgICB0ZXh0OiAnXHUwOTM4XHUwOTAyXHUwOTE3XHUwOTIzXHUwOTE1XHUwOTQwXHUwOTJGIFx1MDkyQVx1MDk0RFx1MDkzMFx1MDkyM1x1MDkzRVx1MDkzMlx1MDk0MCwgXHUwOTE1XHUwOTQzXHUwOTI0XHUwOTREXHUwOTMwXHUwOTNGXHUwOTJFIFx1MDkyQ1x1MDk0MVx1MDkyNlx1MDk0RFx1MDkyN1x1MDkzRlx1MDkyRVx1MDkyNFx1MDk0RFx1MDkyNFx1MDkzRSBcdTA5MDZcdTA5MjNcdTA5M0YgXHUwOTM4XHUwOTREXHUwOTI1XHUwOTNFXHUwOTI4XHUwOTNGXHUwOTE1IFx1MDkyRFx1MDkzRVx1MDkzN1x1MDkzRVx1MDkwMlx1MDkyRVx1MDkyN1x1MDk0MFx1MDkzMiBcdTA5MzhcdTA5NDlcdTA5MkJcdTA5NERcdTA5MUZcdTA5MzVcdTA5NDdcdTA5MDVcdTA5MzAgXHUwOTJGXHUwOTNFXHUwOTJFXHUwOTQxXHUwOTMzXHUwOTQ3IFx1MDkzOFx1MDkzRVx1MDkyRVx1MDkzRVx1MDkyOFx1MDk0RFx1MDkyRiBcdTA5MjhcdTA5M0VcdTA5MTdcdTA5MzBcdTA5M0ZcdTA5MTVcdTA5M0VcdTA5MDJcdTA5MkFcdTA5MzBcdTA5NERcdTA5MkZcdTA5MDJcdTA5MjQgXHUwOTM4XHUwOTQ3XHUwOTM1XHUwOTNFIFx1MDkyQVx1MDk0Qlx1MDkzOVx1MDk0Qlx1MDkxQVx1MDkzNVx1MDkzRlx1MDkyM1x1MDk0NyBcdTA5MDVcdTA5MjdcdTA5M0ZcdTA5MTUgXHUwOTM4XHUwOTQxXHUwOTE1XHUwOTMwIFx1MDkxRFx1MDkzRVx1MDkzMlx1MDk0NyBcdTA5MDZcdTA5MzlcdTA5NDcuIFx1MDkzOFx1MDkzRVx1MDkyNFx1MDkyNFx1MDk0RFx1MDkyRlx1MDkyQVx1MDk0Mlx1MDkzMFx1MDk0RFx1MDkyMyBcdTA5MzZcdTA5M0ZcdTA5MTVcdTA5NERcdTA5MzdcdTA5MjMgXHUwOTM1IFx1MDkxNVx1MDk0Q1x1MDkzNlx1MDkzMlx1MDk0RFx1MDkyRlx1MDkzRVx1MDkwMlx1MDkxQVx1MDkzRSBcdTA5MzVcdTA5M0ZcdTA5MTVcdTA5M0VcdTA5MzggXHUwOTM5XHUwOTNFXHUwOTFBIFx1MDkwNlx1MDkyN1x1MDk0MVx1MDkyOFx1MDkzRlx1MDkxNSBcdTA5MkFcdTA5NERcdTA5MzBcdTA5MTdcdTA5MjRcdTA5NDBcdTA5MUFcdTA5M0UgXHUwOTJBXHUwOTNFXHUwOTJGXHUwOTNFIFx1MDkwNlx1MDkzOVx1MDk0Ny4nLFxuICB9LFxuXTtcbiIsICJpbXBvcnQgdHlwZSB7IExlc3NvbiB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEJVSUxUSU5fTEVTU09OUzogTGVzc29uW10gPSBbXG4gIHtcbiAgICBpZDogJ2xlc3Nvbi0xJyxcbiAgICBvcmRlcjogMSxcbiAgICB0aXRsZTogJ0hvbWUgUm93IEZvdW5kYXRpb25zJyxcbiAgICBzdWJ0aXRsZTogJ01hc3RlciBBIFMgRCBGIGFuZCBKIEsgTCA7IHdpdGggaW5kZXggZmluZ2VycyBvbiBGICYgSicsXG4gICAgbGFuZ3VhZ2U6ICdlbmdsaXNoJyxcbiAgICBkaWZmaWN1bHR5OiAnZWFzeScsXG4gICAgY2F0ZWdvcnk6ICdIb21lIFJvdycsXG4gICAgdGFyZ2V0V3BtOiAyMCxcbiAgICB0YXJnZXRBY2N1cmFjeTogOTQsXG4gICAgZmluZ2VyVGlwOiAnUmVzdCBsZWZ0IGZpbmdlcnMgb24gQS1TLUQtRiBhbmQgcmlnaHQgZmluZ2VycyBvbiBKLUstTC07LiBVc2UgdGh1bWJzIGZvciBTcGFjZS4nLFxuICAgIGZvY3VzS2V5czogWydhJywgJ3MnLCAnZCcsICdmJywgJ2onLCAnaycsICdsJywgJzsnXSxcbiAgICB0ZXh0OiAnYXNkZiBqa2w7IGFzZGYgamtsOyBkYWQgc2FkIGxhZCBhc2sgZmFsbCBmbGFzayBzYWxhZDsgYWxsIGZhbGwgZGFkcyBhc2s7IGprbDsgYXNkZiBhc2sgYSBsYWQ7IGEgc2FkIGRhZCBmYWxsczsgZmxhc2sgc2FsYWQgYXNrOycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xlc3Nvbi0yJyxcbiAgICBvcmRlcjogMixcbiAgICB0aXRsZTogJ0hvbWUgUm93IFJlYWNoOiBHICYgSCcsXG4gICAgc3VidGl0bGU6ICdFeHRlbmQgeW91ciBpbmRleCBmaW5nZXJzIGlud2FyZCBmb3IgRyBhbmQgSCcsXG4gICAgbGFuZ3VhZ2U6ICdlbmdsaXNoJyxcbiAgICBkaWZmaWN1bHR5OiAnZWFzeScsXG4gICAgY2F0ZWdvcnk6ICdIb21lIFJvdycsXG4gICAgdGFyZ2V0V3BtOiAyMixcbiAgICB0YXJnZXRBY2N1cmFjeTogOTQsXG4gICAgZmluZ2VyVGlwOiAnTGVmdCBpbmRleCByZWFjaGVzIHJpZ2h0IHRvIEc7IHJpZ2h0IGluZGV4IHJlYWNoZXMgbGVmdCB0byBILCB0aGVuIHJldHVybiB0byBGICYgSi4nLFxuICAgIGZvY3VzS2V5czogWydnJywgJ2gnLCAnZicsICdqJywgJ2EnLCAncycsICdkJywgJ2snLCAnbCddLFxuICAgIHRleHQ6ICdmZ2YgamhqIGdsYWQgaGFsZiBoYWxsIGhhc2ggZGFzaCBmbGFzaCBmbGFnOyBhIGdsYWQgbGFkIGhhZCBhIGhhbGYgZ2xhc3M7IGRhc2ggcGFzdCB0aGUgaGFsbDsgYSBmbGFzaCBoYWQgYSBnbGFkIGZsYWc7JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGVzc29uLTMnLFxuICAgIG9yZGVyOiAzLFxuICAgIHRpdGxlOiAnVG9wIFJvdyBLZXlzOiBFLCBSLCBUICYgVSwgSSwgTycsXG4gICAgc3VidGl0bGU6ICdCdWlsZCB1cHdhcmQgcmVhY2ggd2l0aG91dCBsaWZ0aW5nIHdyaXN0cycsXG4gICAgbGFuZ3VhZ2U6ICdlbmdsaXNoJyxcbiAgICBkaWZmaWN1bHR5OiAnZWFzeScsXG4gICAgY2F0ZWdvcnk6ICdUb3AgUm93JyxcbiAgICB0YXJnZXRXcG06IDI1LFxuICAgIHRhcmdldEFjY3VyYWN5OiA5NCxcbiAgICBmaW5nZXJUaXA6ICdLZWVwIHdyaXN0cyBzdGVhZHkgYW5kIHN0cmV0Y2ggZWFjaCBmaW5nZXIgc3RyYWlnaHQgdXAgdG8gaXRzIHRvcC1yb3cga2V5LicsXG4gICAgZm9jdXNLZXlzOiBbJ2UnLCAncicsICd0JywgJ3UnLCAnaScsICdvJ10sXG4gICAgdGV4dDogJ3RyZWUgdHJ1ZSB0aXJlIGZpcmUgcmlkZSBzaWRlIGd1aWRlOyBvdXIgcXVpZXQgcm91dGVyIGxpdCB0aGUgcmVkIGxpZ2h0OyB0cnkgdG8gdHlwZSBmb3VyIHRydWUgd29yZHMgcmlnaHQgaGVyZTsnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdsZXNzb24tNCcsXG4gICAgb3JkZXI6IDQsXG4gICAgdGl0bGU6ICdGdWxsIFRvcCBSb3c6IFEsIFcsIFksIFAnLFxuICAgIHN1YnRpdGxlOiAnQ29tcGxldGUgdGhlIHVwcGVyIGFscGhhIHJvdyB3aXRoIHBpbmt5IGFuZCByaW5nIGNvbnRyb2wnLFxuICAgIGxhbmd1YWdlOiAnZW5nbGlzaCcsXG4gICAgZGlmZmljdWx0eTogJ21lZGl1bScsXG4gICAgY2F0ZWdvcnk6ICdUb3AgUm93JyxcbiAgICB0YXJnZXRXcG06IDI4LFxuICAgIHRhcmdldEFjY3VyYWN5OiA5NCxcbiAgICBmaW5nZXJUaXA6ICdVc2UgbGVmdCBwaW5reSBmb3IgUSwgbGVmdCByaW5nIGZvciBXLCByaWdodCBpbmRleCBmb3IgWSwgYW5kIHJpZ2h0IHBpbmt5IGZvciBQLicsXG4gICAgZm9jdXNLZXlzOiBbJ3EnLCAndycsICd5JywgJ3AnXSxcbiAgICB0ZXh0OiAncXVpY2sgcG93ZXIgcGxheSByZXBseSBxdWlldCBwYXJ0eTsgd2UgdHlwZSBxdWFsaXR5IHBhcGVycyB3aXRoIHN0ZWFkeSBwb3dlcjsgd2h5IHdhaXQgd2hlbiB5b3UgY2FuIHdyaXRlIHdlbGwgdG9kYXk7JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGVzc29uLTUnLFxuICAgIG9yZGVyOiA1LFxuICAgIHRpdGxlOiAnQm90dG9tIFJvdzogWiwgWCwgQywgViwgQiwgTiwgTScsXG4gICAgc3VidGl0bGU6ICdEZXZlbG9wIHNtb290aCBkb3dud2FyZCBmaW5nZXIgdHJhbnNpdGlvbnMnLFxuICAgIGxhbmd1YWdlOiAnZW5nbGlzaCcsXG4gICAgZGlmZmljdWx0eTogJ21lZGl1bScsXG4gICAgY2F0ZWdvcnk6ICdCb3R0b20gUm93JyxcbiAgICB0YXJnZXRXcG06IDI4LFxuICAgIHRhcmdldEFjY3VyYWN5OiA5NCxcbiAgICBmaW5nZXJUaXA6ICdDdXJsIGZpbmdlcnMgZ2VudGx5IGRvd253YXJkOyBsZWZ0IGluZGV4IGhhbmRsZXMgViAmIEIsIHJpZ2h0IGluZGV4IGhhbmRsZXMgTiAmIE0uJyxcbiAgICBmb2N1c0tleXM6IFsneicsICd4JywgJ2MnLCAndicsICdiJywgJ24nLCAnbSddLFxuICAgIHRleHQ6ICdjYWxtIGNhYmluIHplYnJhIGJveCBuZXh0IG1vdmU7IHNldmVuIGJyYXZlIG1lbiBjbGltYiBjYWxtIG1vdW50YWluIHpvbmVzOyBtaXggY3Jpc3AgbG9naWMgd2l0aCB2aXZpZCB2aXNpb247JyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGVzc29uLTYnLFxuICAgIG9yZGVyOiA2LFxuICAgIHRpdGxlOiAnQ29tbW9uIExldHRlciBDb21iaW5hdGlvbnMnLFxuICAgIHN1YnRpdGxlOiAnRHJpbGwgaGlnaC1mcmVxdWVuY3kgRW5nbGlzaCBiaWdyYW1zICYgdHJpZ3JhbXMnLFxuICAgIGxhbmd1YWdlOiAnZW5nbGlzaCcsXG4gICAgZGlmZmljdWx0eTogJ21lZGl1bScsXG4gICAgY2F0ZWdvcnk6ICdDb21iaW5hdGlvbnMnLFxuICAgIHRhcmdldFdwbTogMzUsXG4gICAgdGFyZ2V0QWNjdXJhY3k6IDk1LFxuICAgIGZpbmdlclRpcDogJ1JlYWQgd2hvbGUgc3lsbGFibGVzICh0aCwgaW4sIGVyLCBpbmcsIHRpb24pIHRvIGJ1aWxkIHJoeXRobWljIG11c2NsZSBtZW1vcnkuJyxcbiAgICBmb2N1c0tleXM6IFsndCcsICdoJywgJ2UnLCAnaScsICduJywgJ2cnLCAncicsICdvJ10sXG4gICAgdGV4dDogJ3RoZSB0aGVyZSB0aGVpciB0aGlua2luZyBub3RoaW5nIG1vcm5pbmcgZXZlbmluZzsgc3RhdGlvbiBuYXRpb24gYWN0aW9uIGNyZWF0aW9uOyB0b2dldGhlciB3ZWF0aGVyIGZlYXRoZXIgZ2F0aGVyIHN0cm9uZ2VyOycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xlc3Nvbi03JyxcbiAgICBvcmRlcjogNyxcbiAgICB0aXRsZTogJ0NhcGl0YWxzICYgUHVuY3R1YXRpb24nLFxuICAgIHN1YnRpdGxlOiAnQ29vcmRpbmF0ZSBvcHBvc2l0ZS1oYW5kIFNoaWZ0IHdpdGggY29tbWFzIGFuZCBwZXJpb2RzJyxcbiAgICBsYW5ndWFnZTogJ2VuZ2xpc2gnLFxuICAgIGRpZmZpY3VsdHk6ICdtZWRpdW0nLFxuICAgIGNhdGVnb3J5OiAnUHVuY3R1YXRpb24nLFxuICAgIHRhcmdldFdwbTogMzUsXG4gICAgdGFyZ2V0QWNjdXJhY3k6IDk1LFxuICAgIGZpbmdlclRpcDogJ0hvbGQgUmlnaHQgU2hpZnQgZm9yIGxlZnQtaGFuZCBjYXBpdGFscyBhbmQgTGVmdCBTaGlmdCBmb3IgcmlnaHQtaGFuZCBjYXBpdGFscy4nLFxuICAgIGZvY3VzS2V5czogWydTaGlmdCcsICcsJywgJy4nLCAnPycsICchJ10sXG4gICAgdGV4dDogJ0hlbGxvLCBQcml5YSEgRGlkIHlvdSBmaW5pc2ggdGhlIHJlcG9ydD8gWWVzLCBBcmp1bjsgaXQgaXMgcmVhZHkuIEtlZXAgc2VudGVuY2VzIGNsZWFyLCBjb25jaXNlLCBhbmQgYWNjdXJhdGUuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGVzc29uLTgnLFxuICAgIG9yZGVyOiA4LFxuICAgIHRpdGxlOiAnTnVtYmVyIFJvdyBQcmVjaXNpb24nLFxuICAgIHN1YnRpdGxlOiAnVHlwZSBkaWdpdHMgMC05IGNvbmZpZGVudGx5IHdpdGhvdXQgbG9va2luZyBkb3duJyxcbiAgICBsYW5ndWFnZTogJ2VuZ2xpc2gnLFxuICAgIGRpZmZpY3VsdHk6ICdkaWZmaWN1bHQnLFxuICAgIGNhdGVnb3J5OiAnTnVtYmVycyAmIFN5bWJvbHMnLFxuICAgIHRhcmdldFdwbTogMzAsXG4gICAgdGFyZ2V0QWNjdXJhY3k6IDk1LFxuICAgIGZpbmdlclRpcDogJ1JlYWNoIHVwIHR3byByb3dzIHdpdGggdGhlIHNhbWUgZmluZ2VyIGFzc2lnbmVkIHRvIGVhY2ggY29sdW1uLCB0aGVuIGFuY2hvciBiYWNrIHRvIGhvbWUgcm93LicsXG4gICAgZm9jdXNLZXlzOiBbJzEnLCAnMicsICczJywgJzQnLCAnNScsICc2JywgJzcnLCAnOCcsICc5JywgJzAnXSxcbiAgICB0ZXh0OiAnT3JkZXIgMTA0OCBzaGlwcGVkIG9uIDI1LzA5LzIwMjYgd2l0aCAzNiB1bml0cyBhdCA3NTAgZWFjaC4gUGluIGNvZGUgNDExMDAxLCByb29tIDIwOCwgZXh0ZW5zaW9uIDk0MzIuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGVzc29uLTknLFxuICAgIG9yZGVyOiA5LFxuICAgIHRpdGxlOiAnU3ltYm9scyAmIFRlY2huaWNhbCBDaGFyYWN0ZXJzJyxcbiAgICBzdWJ0aXRsZTogJ1ByYWN0aWNlIGJyYWNrZXRzLCBvcGVyYXRvcnMsIGFuZCBlbWFpbC9jb2RlIHB1bmN0dWF0aW9uJyxcbiAgICBsYW5ndWFnZTogJ2VuZ2xpc2gnLFxuICAgIGRpZmZpY3VsdHk6ICdkaWZmaWN1bHQnLFxuICAgIGNhdGVnb3J5OiAnTnVtYmVycyAmIFN5bWJvbHMnLFxuICAgIHRhcmdldFdwbTogMzAsXG4gICAgdGFyZ2V0QWNjdXJhY3k6IDk0LFxuICAgIGZpbmdlclRpcDogJ0tlZXAgeW91ciBwaW5reSByZWxheGVkIHdoZW4gcmVhY2hpbmcgZm9yIHN5bWJvbHMgbGlrZSAtLCA9LCBbLCBdLCBALCBhbmQgIy4nLFxuICAgIGZvY3VzS2V5czogWydAJywgJyMnLCAnJCcsICclJywgJyYnLCAnKCcsICcpJywgJy0nLCAnPSddLFxuICAgIHRleHQ6ICdSYXRlID0gMTIuNSUgKyAoNCAqIDIpOyBjb250YWN0IHN1cHBvcnRAdHlwaW5ncHJvLmluICM0MDIuIENoZWNrIFtBLVpdICYgezAtOX0gdmFsdWVzOiAkMTAwIC0+IFJzLiA4LDM1MC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdsZXNzb24tMTAnLFxuICAgIG9yZGVyOiAxMCxcbiAgICB0aXRsZTogJ1NwZWVkICYgRmxvdyBTcHJpbnQnLFxuICAgIHN1YnRpdGxlOiAnTWFpbnRhaW4gNDUrIFdQTSB3aXRoIG1pbmltYWwgaGVzaXRhdGlvbicsXG4gICAgbGFuZ3VhZ2U6ICdlbmdsaXNoJyxcbiAgICBkaWZmaWN1bHR5OiAnZGlmZmljdWx0JyxcbiAgICBjYXRlZ29yeTogJ1NwZWVkIERyaWxsJyxcbiAgICB0YXJnZXRXcG06IDQ1LFxuICAgIHRhcmdldEFjY3VyYWN5OiA5NixcbiAgICBmaW5nZXJUaXA6ICdMb29rIG9uZSB3b3JkIGFoZWFkIG9mIHlvdXIgY3Vyc29yIHRvIGVsaW1pbmF0ZSBtaWNyby1wYXVzZXMgYmV0d2VlbiB3b3Jkcy4nLFxuICAgIGZvY3VzS2V5czogWydhJywgJ2UnLCAnaScsICdvJywgJ3UnLCAncycsICd0JywgJ24nXSxcbiAgICB0ZXh0OiAnQ29uc2lzdGVudCBkYWlseSBwcmFjdGljZSBidWlsZHMgZWZmb3J0bGVzcyBzcGVlZC4gS2VlcCB5b3VyIHNob3VsZGVycyByZWxheGVkLCBicmVhdGhlIHN0ZWFkaWx5LCBhbmQgdHJ1c3QgeW91ciBmaW5nZXJ0aXBzIHRvIGZpbmQgZXZlcnkgbGV0dGVyIHdpdGggcHJlY2lzaW9uIGFuZCByaHl0aG0uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGVzc29uLTExJyxcbiAgICBvcmRlcjogMTEsXG4gICAgdGl0bGU6ICdcdTA5MzlcdTA5M0ZcdTA5MjhcdTA5NERcdTA5MjZcdTA5NDAgXHUwOTA2XHUwOTI3XHUwOTNFXHUwOTMwXHUwOTJEXHUwOTQyXHUwOTI0IFx1MDkwNVx1MDkyRFx1MDk0RFx1MDkyRlx1MDkzRVx1MDkzOCAoSGluZGkgQmFzaWNzKScsXG4gICAgc3VidGl0bGU6ICdEZXZhbmFnYXJpIGhvbWUtcm93IGNvbnNvbmFudHMgJiBzaW1wbGUgd29yZHMnLFxuICAgIGxhbmd1YWdlOiAnaGluZGknLFxuICAgIGRpZmZpY3VsdHk6ICdlYXN5JyxcbiAgICBjYXRlZ29yeTogJ1x1MDkzOVx1MDkzRlx1MDkyOFx1MDk0RFx1MDkyNlx1MDk0MCAvIEhpbmRpJyxcbiAgICB0YXJnZXRXcG06IDE4LFxuICAgIHRhcmdldEFjY3VyYWN5OiA5MixcbiAgICBmaW5nZXJUaXA6ICdFbmFibGUgdGhlIGJ1aWx0LWluIERldmFuYWdhcmkgSW5TY3JpcHQgSGVscGVyIChvciBPUyBIaW5kaSBJTUUpIHRvIHR5cGUgSGluZGkgZGlyZWN0bHkuJyxcbiAgICBmb2N1c0tleXM6IFsnaycsICdqJywgJ2wnLCAnaCcsICdjJywgJ3YnXSxcbiAgICB0ZXh0OiAnXHUwOTE1XHUwOTMwIFx1MDkyQVx1MDkzMCBcdTA5MTVcdTA5MzIgXHUwOTFDXHUwOTMyIFx1MDkyRVx1MDkyOCBcdTA5MjhcdTA5MzIgXHUwOTE1XHUwOTJFXHUwOTMyIFx1MDkyRVx1MDkzOVx1MDkzMiBcdTA5MzhcdTA5MzBcdTA5MzIgXHUwOTE3XHUwOTMwXHUwOTJFXHUwOTY0IFx1MDkwNlx1MDkxQyBcdTA5MThcdTA5MzAgXHUwOTFBXHUwOTMyXHUwOTY0IFx1MDkzOFx1MDkyQyBcdTA5MTVcdTA5M0VcdTA5MkUgXHUwOTM4XHUwOTJFXHUwOTJGIFx1MDkyQVx1MDkzMCBcdTA5MTVcdTA5MzBcdTA5NjQnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdsZXNzb24tMTInLFxuICAgIG9yZGVyOiAxMixcbiAgICB0aXRsZTogJ1x1MDkyRVx1MDkzMFx1MDkzRVx1MDkyMFx1MDk0MCBcdTA5MkVcdTA5NDJcdTA5MzJcdTA5MkRcdTA5NDJcdTA5MjQgXHUwOTM4XHUwOTMwXHUwOTNFXHUwOTM1IChNYXJhdGhpIEJhc2ljcyknLFxuICAgIHN1YnRpdGxlOiAnTWFyYXRoaSBEZXZhbmFnYXJpIHdvcmRzICYgZXZlcnlkYXkgcGhyYXNlcycsXG4gICAgbGFuZ3VhZ2U6ICdtYXJhdGhpJyxcbiAgICBkaWZmaWN1bHR5OiAnZWFzeScsXG4gICAgY2F0ZWdvcnk6ICdcdTA5MkVcdTA5MzBcdTA5M0VcdTA5MjBcdTA5NDAgLyBNYXJhdGhpJyxcbiAgICB0YXJnZXRXcG06IDE4LFxuICAgIHRhcmdldEFjY3VyYWN5OiA5MixcbiAgICBmaW5nZXJUaXA6ICdFbmFibGUgdGhlIGJ1aWx0LWluIERldmFuYWdhcmkgSW5TY3JpcHQgSGVscGVyIChvciBPUyBNYXJhdGhpIElNRSkgdG8gdHlwZSBNYXJhdGhpIHNtb290aGx5LicsXG4gICAgZm9jdXNLZXlzOiBbJ2snLCAnaicsICdsJywgJ20nLCAnYycsICd2J10sXG4gICAgdGV4dDogJ1x1MDkxOFx1MDkzMCBcdTA5MTVcdTA5MkVcdTA5MzMgXHUwOTM4XHUwOTMwXHUwOTMzIFx1MDkyOFx1MDkxN1x1MDkzMCBcdTA5MzhcdTA5MkJcdTA5MzAgXHUwOTJFXHUwOTI4XHUwOTI4XHUwOTY0IFx1MDkwNlx1MDkxQyBcdTA5MUJcdTA5M0VcdTA5MjggXHUwOTI2XHUwOTNGXHUwOTM1XHUwOTM4IFx1MDkwNlx1MDkzOVx1MDk0N1x1MDk2NCBcdTA5MzBcdTA5NEJcdTA5MUMgXHUwOTM4XHUwOTMwXHUwOTNFXHUwOTM1IFx1MDkxNVx1MDkzMFx1MDkzRSBcdTA5MDZcdTA5MjNcdTA5M0YgXHUwOTJBXHUwOTREXHUwOTMwXHUwOTE3XHUwOTI0XHUwOTQwIFx1MDkzOFx1MDkzRVx1MDkyN1x1MDkzRVx1MDk2NCcsXG4gIH0sXG5dO1xuIiwgImltcG9ydCB0eXBlIHtcbiAgRXZhbHVhdGVkQ2hhcixcbiAgTWlzdGFrZUVudHJ5LFxuICBUeXBpbmdNZXRyaWNzLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbi8qKlxuICogU3BsaXRzIGEgc3RyaW5nIGludG8gdXNlci1wZXJjZWl2ZWQgVW5pY29kZSBncmFwaGVtZSBjbHVzdGVycyBzb1xuICogRW5nbGlzaCBjaGFyYWN0ZXJzLCBwdW5jdHVhdGlvbiwgc3BhY2VzLCBhbmQgRGV2YW5hZ2FyaSAoSGluZGkgLyBNYXJhdGhpKVxuICogY29uc29uYW50cyArIG1hdHJhcyArIGhhbGFudCBjb25qdW5jdHMgYXJlIGhhbmRsZWQgYWNjdXJhdGVseS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNwbGl0R3JhcGhlbWVzKHRleHQ6IHN0cmluZyk6IHN0cmluZ1tdIHtcbiAgaWYgKCF0ZXh0KSByZXR1cm4gW107XG4gIGNvbnN0IG5vcm1hbGl6ZWQgPSB0ZXh0Lm5vcm1hbGl6ZSgnTkZDJyk7XG4gIGNvbnN0IEludGxBbnkgPSBJbnRsIGFzIHVua25vd24gYXMge1xuICAgIFNlZ21lbnRlcj86IG5ldyAoXG4gICAgICBsb2NhbGU/OiBzdHJpbmcsXG4gICAgICBvcHRpb25zPzogeyBncmFudWxhcml0eTogJ2dyYXBoZW1lJyB8ICd3b3JkJyB8ICdzZW50ZW5jZScgfVxuICAgICkgPT4geyBzZWdtZW50KGlucHV0OiBzdHJpbmcpOiBJdGVyYWJsZTx7IHNlZ21lbnQ6IHN0cmluZyB9PiB9O1xuICB9O1xuXG4gIGlmICh0eXBlb2YgSW50bEFueS5TZWdtZW50ZXIgPT09ICdmdW5jdGlvbicpIHtcbiAgICBjb25zdCBzZWdtZW50ZXIgPSBuZXcgSW50bEFueS5TZWdtZW50ZXIoJ2VuJywgeyBncmFudWxhcml0eTogJ2dyYXBoZW1lJyB9KTtcbiAgICBjb25zdCBvdXQ6IHN0cmluZ1tdID0gW107XG4gICAgZm9yIChjb25zdCBzZWcgb2Ygc2VnbWVudGVyLnNlZ21lbnQobm9ybWFsaXplZCkpIHtcbiAgICAgIG91dC5wdXNoKHNlZy5zZWdtZW50KTtcbiAgICB9XG4gICAgcmV0dXJuIG91dDtcbiAgfVxuXG4gIC8vIEZhbGxiYWNrIGZvciBlbnZpcm9ubWVudHMgd2l0aG91dCBJbnRsLlNlZ21lbnRlcjogZ3JvdXAgY29tYmluaW5nIG1hcmtzICYgRGV2YW5hZ2FyaSBtYXRyYXNcbiAgY29uc3QgY2hhcnMgPSBBcnJheS5mcm9tKG5vcm1hbGl6ZWQpO1xuICBjb25zdCBjbHVzdGVyczogc3RyaW5nW10gPSBbXTtcbiAgY29uc3QgY29tYmluaW5nUmVnZXggPSAvW1xcdTAzMDAtXFx1MDM2ZlxcdTA5MDAtXFx1MDkwM1xcdTA5M2EtXFx1MDk0ZlxcdTA5NTEtXFx1MDk1N1xcdTA5NjItXFx1MDk2M1xcdTIwMGRdLztcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBjaGFycy5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IGNoID0gY2hhcnNbaV07XG4gICAgaWYgKGNsdXN0ZXJzLmxlbmd0aCA+IDAgJiYgY29tYmluaW5nUmVnZXgudGVzdChjaCkpIHtcbiAgICAgIGNsdXN0ZXJzW2NsdXN0ZXJzLmxlbmd0aCAtIDFdICs9IGNoO1xuICAgICAgLy8gSWYgRGV2YW5hZ2FyaSB2aXJhbWEvaGFsYW50IChcXHUwOTRkKSBmb2xsb3dlZCBieSBhbm90aGVyIGNvbnNvbmFudCwgam9pbiBjb25qdW5jdFxuICAgICAgaWYgKGNoID09PSAnXFx1MDk0ZCcgJiYgaSArIDEgPCBjaGFycy5sZW5ndGgpIHtcbiAgICAgICAgY2x1c3RlcnNbY2x1c3RlcnMubGVuZ3RoIC0gMV0gKz0gY2hhcnNbKytpXTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgY2x1c3RlcnMucHVzaChjaCk7XG4gICAgfVxuICB9XG4gIHJldHVybiBjbHVzdGVycztcbn1cblxuLyoqXG4gKiBTdGFuZGFyZCA1LWNoYXJhY3RlciB3b3JkIFdQTSBmb3JtdWxhOlxuICogICBXUE0gPSAoQ29ycmVjdCBDaGFyYWN0ZXJzIC8gNSkgLyBUaW1lIGluIE1pbnV0ZXNcbiAqXG4gKiBSZXR1cm5zIDAgd2hlbiBlbGFwc2VkU2Vjb25kcyA8PSAwIG9yIGNvcnJlY3RDaGFycyA8PSAwLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlV3BtKGNvcnJlY3RDaGFyczogbnVtYmVyLCBlbGFwc2VkU2Vjb25kczogbnVtYmVyKTogbnVtYmVyIHtcbiAgaWYgKCFOdW1iZXIuaXNGaW5pdGUoY29ycmVjdENoYXJzKSB8fCAhTnVtYmVyLmlzRmluaXRlKGVsYXBzZWRTZWNvbmRzKSkgcmV0dXJuIDA7XG4gIGlmIChjb3JyZWN0Q2hhcnMgPD0gMCB8fCBlbGFwc2VkU2Vjb25kcyA8PSAwKSByZXR1cm4gMDtcbiAgY29uc3QgbWludXRlcyA9IGVsYXBzZWRTZWNvbmRzIC8gNjA7XG4gIGNvbnN0IHdwbSA9IChjb3JyZWN0Q2hhcnMgLyA1KSAvIG1pbnV0ZXM7XG4gIHJldHVybiBNYXRoLnJvdW5kKHdwbSAqIDEwKSAvIDEwO1xufVxuXG4vKipcbiAqIEdyb3NzIC8gUmF3IFdQTSBiYXNlZCBvbiB0b3RhbCB0eXBlZCBjaGFyYWN0ZXJzOlxuICogICBSYXcgV1BNID0gKFRvdGFsIFR5cGVkIENoYXJhY3RlcnMgLyA1KSAvIFRpbWUgaW4gTWludXRlc1xuICovXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlUmF3V3BtKHRvdGFsVHlwZWRDaGFyczogbnVtYmVyLCBlbGFwc2VkU2Vjb25kczogbnVtYmVyKTogbnVtYmVyIHtcbiAgaWYgKCFOdW1iZXIuaXNGaW5pdGUodG90YWxUeXBlZENoYXJzKSB8fCAhTnVtYmVyLmlzRmluaXRlKGVsYXBzZWRTZWNvbmRzKSkgcmV0dXJuIDA7XG4gIGlmICh0b3RhbFR5cGVkQ2hhcnMgPD0gMCB8fCBlbGFwc2VkU2Vjb25kcyA8PSAwKSByZXR1cm4gMDtcbiAgY29uc3QgbWludXRlcyA9IGVsYXBzZWRTZWNvbmRzIC8gNjA7XG4gIGNvbnN0IHdwbSA9ICh0b3RhbFR5cGVkQ2hhcnMgLyA1KSAvIG1pbnV0ZXM7XG4gIHJldHVybiBNYXRoLnJvdW5kKHdwbSAqIDEwKSAvIDEwO1xufVxuXG4vKipcbiAqIENoYXJhY3RlcnMgUGVyIE1pbnV0ZSAoQ1BNKSBiYXNlZCBvbiBjb3JyZWN0IGNoYXJhY3RlcnM6XG4gKiAgIENQTSA9IENvcnJlY3QgQ2hhcmFjdGVycyAvIFRpbWUgaW4gTWludXRlc1xuICovXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlQ3BtKGNvcnJlY3RDaGFyczogbnVtYmVyLCBlbGFwc2VkU2Vjb25kczogbnVtYmVyKTogbnVtYmVyIHtcbiAgaWYgKCFOdW1iZXIuaXNGaW5pdGUoY29ycmVjdENoYXJzKSB8fCAhTnVtYmVyLmlzRmluaXRlKGVsYXBzZWRTZWNvbmRzKSkgcmV0dXJuIDA7XG4gIGlmIChjb3JyZWN0Q2hhcnMgPD0gMCB8fCBlbGFwc2VkU2Vjb25kcyA8PSAwKSByZXR1cm4gMDtcbiAgY29uc3QgbWludXRlcyA9IGVsYXBzZWRTZWNvbmRzIC8gNjA7XG4gIHJldHVybiBNYXRoLnJvdW5kKGNvcnJlY3RDaGFycyAvIG1pbnV0ZXMpO1xufVxuXG4vKipcbiAqIEFjY3VyYWN5IHBlcmNlbnRhZ2U6XG4gKiAgIEFjY3VyYWN5ID0gKENvcnJlY3QgQ2hhcmFjdGVycyAvIFRvdGFsIFR5cGVkIENoYXJhY3RlcnMpICogMTAwXG4gKlxuICogUmV0dXJucyAwIHdoZW4gdG90YWxUeXBlZENoYXJzIDw9IDAuIENsYW1wZWQgdG8gWzAsIDEwMF0uXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjYWxjdWxhdGVBY2N1cmFjeShjb3JyZWN0Q2hhcnM6IG51bWJlciwgdG90YWxUeXBlZENoYXJzOiBudW1iZXIpOiBudW1iZXIge1xuICBpZiAoIU51bWJlci5pc0Zpbml0ZShjb3JyZWN0Q2hhcnMpIHx8ICFOdW1iZXIuaXNGaW5pdGUodG90YWxUeXBlZENoYXJzKSkgcmV0dXJuIDA7XG4gIGlmICh0b3RhbFR5cGVkQ2hhcnMgPD0gMCkgcmV0dXJuIDA7XG4gIGNvbnN0IGNsYW1wZWRDb3JyZWN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oY29ycmVjdENoYXJzLCB0b3RhbFR5cGVkQ2hhcnMpKTtcbiAgY29uc3QgcGN0ID0gKGNsYW1wZWRDb3JyZWN0IC8gdG90YWxUeXBlZENoYXJzKSAqIDEwMDtcbiAgcmV0dXJuIE1hdGgucm91bmQocGN0ICogMTApIC8gMTA7XG59XG5cbi8qKlxuICogVHlwaW5nIGNvbnNpc3RlbmN5ICgwLTEwMCUpIGRlcml2ZWQgZnJvbSBwZXJpb2RpYyBXUE0gc2FtcGxlcyB1c2luZ1xuICogY29lZmZpY2llbnQgb2YgdmFyaWF0aW9uOiBtYXgoMCwgcm91bmQoMTAwICogKDEgLSBzdGREZXYgLyBtZWFuKSkpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlQ29uc2lzdGVuY3kod3BtU2FtcGxlczogbnVtYmVyW10pOiBudW1iZXIge1xuICBjb25zdCB2YWxpZCA9IHdwbVNhbXBsZXMuZmlsdGVyKCh2KSA9PiBOdW1iZXIuaXNGaW5pdGUodikgJiYgdiA+PSAwKTtcbiAgaWYgKHZhbGlkLmxlbmd0aCA8IDIpIHJldHVybiAxMDA7XG4gIGNvbnN0IG1lYW4gPSB2YWxpZC5yZWR1Y2UoKHN1bSwgdikgPT4gc3VtICsgdiwgMCkgLyB2YWxpZC5sZW5ndGg7XG4gIGlmIChtZWFuIDw9IDApIHJldHVybiAwO1xuICBjb25zdCB2YXJpYW5jZSA9XG4gICAgdmFsaWQucmVkdWNlKChzdW0sIHYpID0+IHN1bSArIE1hdGgucG93KHYgLSBtZWFuLCAyKSwgMCkgLyB2YWxpZC5sZW5ndGg7XG4gIGNvbnN0IHN0ZERldiA9IE1hdGguc3FydCh2YXJpYW5jZSk7XG4gIGNvbnN0IHNjb3JlID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCAoMSAtIHN0ZERldiAvIG1lYW4pICogMTAwKSk7XG4gIHJldHVybiBNYXRoLnJvdW5kKHNjb3JlICogMTApIC8gMTA7XG59XG5cbi8qKlxuICogQ291bnRzIHdvcmRzIHR5cGVkIGJ5IHNwbGl0dGluZyBvbiBVbmljb2RlIHdoaXRlc3BhY2UuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjb3VudFdvcmRzKHRleHQ6IHN0cmluZyk6IG51bWJlciB7XG4gIGNvbnN0IHRyaW1tZWQgPSB0ZXh0LnRyaW0oKTtcbiAgaWYgKCF0cmltbWVkKSByZXR1cm4gMDtcbiAgcmV0dXJuIHRyaW1tZWQuc3BsaXQoL1xccysvKS5sZW5ndGg7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgRXZhbHVhdGlvblJlc3VsdCB7XG4gIGNoYXJzOiBFdmFsdWF0ZWRDaGFyW107XG4gIGNvcnJlY3RDaGFyczogbnVtYmVyO1xuICBpbmNvcnJlY3RDaGFyczogbnVtYmVyO1xuICBleHRyYUNoYXJzOiBudW1iZXI7XG4gIHRvdGFsVHlwZWRDaGFyczogbnVtYmVyO1xuICB0b3RhbFRhcmdldENoYXJzOiBudW1iZXI7XG4gIG1pc3Rha2VzOiBNaXN0YWtlRW50cnlbXTtcbiAgaXNDb21wbGV0ZTogYm9vbGVhbjtcbn1cblxuLyoqXG4gKiBFdmFsdWF0ZXMgdHlwZWQgdGV4dCBhZ2FpbnN0IHRhcmdldCB0ZXh0IGF0IFVuaWNvZGUgZ3JhcGhlbWUgZ3JhbnVsYXJpdHkuXG4gKiBIYW5kbGVzIGVtcHR5IGlucHV0LCBleHRyYSB0cmFpbGluZyBjaGFyYWN0ZXJzLCBzcGFjZXMsIHB1bmN0dWF0aW9uLFxuICogYW5kIERldmFuYWdhcmkgLyBVbmljb2RlIGNsdXN0ZXJzLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZXZhbHVhdGVUeXBpbmcodGFyZ2V0VGV4dDogc3RyaW5nLCB0eXBlZFRleHQ6IHN0cmluZyk6IEV2YWx1YXRpb25SZXN1bHQge1xuICBjb25zdCB0YXJnZXRVbml0cyA9IHNwbGl0R3JhcGhlbWVzKHRhcmdldFRleHQpO1xuICBjb25zdCB0eXBlZFVuaXRzID0gc3BsaXRHcmFwaGVtZXModHlwZWRUZXh0KTtcblxuICBjb25zdCBjaGFyczogRXZhbHVhdGVkQ2hhcltdID0gW107XG4gIGxldCBjb3JyZWN0Q2hhcnMgPSAwO1xuICBsZXQgaW5jb3JyZWN0Q2hhcnMgPSAwO1xuICBsZXQgZXh0cmFDaGFycyA9IDA7XG5cbiAgY29uc3QgbWlzdGFrZU1hcCA9IG5ldyBNYXA8c3RyaW5nLCBNaXN0YWtlRW50cnk+KCk7XG5cbiAgY29uc3QgcmVjb3JkTWlzdGFrZSA9IChleHBlY3RlZDogc3RyaW5nLCB0eXBlZDogc3RyaW5nKTogdm9pZCA9PiB7XG4gICAgY29uc3Qga2V5ID0gYCR7ZXhwZWN0ZWR9XFx1MDAwMCR7dHlwZWR9YDtcbiAgICBjb25zdCBleGlzdGluZyA9IG1pc3Rha2VNYXAuZ2V0KGtleSk7XG4gICAgaWYgKGV4aXN0aW5nKSB7XG4gICAgICBleGlzdGluZy5jb3VudCArPSAxO1xuICAgIH0gZWxzZSB7XG4gICAgICBtaXN0YWtlTWFwLnNldChrZXksIHsgZXhwZWN0ZWQsIHR5cGVkLCBjb3VudDogMSB9KTtcbiAgICB9XG4gIH07XG5cbiAgZm9yIChsZXQgaSA9IDA7IGkgPCB0YXJnZXRVbml0cy5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IGV4cGVjdGVkID0gdGFyZ2V0VW5pdHNbaV07XG4gICAgaWYgKGkgPCB0eXBlZFVuaXRzLmxlbmd0aCkge1xuICAgICAgY29uc3QgdHlwZWQgPSB0eXBlZFVuaXRzW2ldO1xuICAgICAgaWYgKHR5cGVkID09PSBleHBlY3RlZCkge1xuICAgICAgICBjb3JyZWN0Q2hhcnMgKz0gMTtcbiAgICAgICAgY2hhcnMucHVzaCh7IGV4cGVjdGVkLCB0eXBlZCwgc3RhdHVzOiAnY29ycmVjdCcsIGluZGV4OiBpIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaW5jb3JyZWN0Q2hhcnMgKz0gMTtcbiAgICAgICAgcmVjb3JkTWlzdGFrZShleHBlY3RlZCwgdHlwZWQpO1xuICAgICAgICBjaGFycy5wdXNoKHsgZXhwZWN0ZWQsIHR5cGVkLCBzdGF0dXM6ICdpbmNvcnJlY3QnLCBpbmRleDogaSB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgY2hhcnMucHVzaCh7IGV4cGVjdGVkLCB0eXBlZDogJycsIHN0YXR1czogJ3BlbmRpbmcnLCBpbmRleDogaSB9KTtcbiAgICB9XG4gIH1cblxuICAvLyBIYW5kbGUgZXh0cmEgY2hhcmFjdGVycyB0eXBlZCBiZXlvbmQgdGFyZ2V0IGxlbmd0aFxuICBpZiAodHlwZWRVbml0cy5sZW5ndGggPiB0YXJnZXRVbml0cy5sZW5ndGgpIHtcbiAgICBmb3IgKGxldCBpID0gdGFyZ2V0VW5pdHMubGVuZ3RoOyBpIDwgdHlwZWRVbml0cy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgdHlwZWQgPSB0eXBlZFVuaXRzW2ldO1xuICAgICAgZXh0cmFDaGFycyArPSAxO1xuICAgICAgaW5jb3JyZWN0Q2hhcnMgKz0gMTtcbiAgICAgIHJlY29yZE1pc3Rha2UoJ1tlbmRdJywgdHlwZWQpO1xuICAgICAgY2hhcnMucHVzaCh7IGV4cGVjdGVkOiAnJywgdHlwZWQsIHN0YXR1czogJ2V4dHJhJywgaW5kZXg6IGkgfSk7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgbWlzdGFrZXMgPSBBcnJheS5mcm9tKG1pc3Rha2VNYXAudmFsdWVzKCkpLnNvcnQoKGEsIGIpID0+IGIuY291bnQgLSBhLmNvdW50KTtcbiAgY29uc3QgaXNDb21wbGV0ZSA9IHRhcmdldFVuaXRzLmxlbmd0aCA+IDAgJiYgdHlwZWRVbml0cy5sZW5ndGggPj0gdGFyZ2V0VW5pdHMubGVuZ3RoO1xuXG4gIHJldHVybiB7XG4gICAgY2hhcnMsXG4gICAgY29ycmVjdENoYXJzLFxuICAgIGluY29ycmVjdENoYXJzLFxuICAgIGV4dHJhQ2hhcnMsXG4gICAgdG90YWxUeXBlZENoYXJzOiB0eXBlZFVuaXRzLmxlbmd0aCxcbiAgICB0b3RhbFRhcmdldENoYXJzOiB0YXJnZXRVbml0cy5sZW5ndGgsXG4gICAgbWlzdGFrZXMsXG4gICAgaXNDb21wbGV0ZSxcbiAgfTtcbn1cblxuLyoqXG4gKiBDb21wdXRlcyBmdWxsIFR5cGluZ01ldHJpY3Mgc25hcHNob3QgZnJvbSB0YXJnZXQsIHR5cGVkIGlucHV0LCBlbGFwc2VkIHNlY29uZHMsXG4gKiBhbmQgb3B0aW9uYWwgV1BNIGludGVydmFsIHNhbXBsZXMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlVHlwaW5nTWV0cmljcyhcbiAgdGFyZ2V0VGV4dDogc3RyaW5nLFxuICB0eXBlZFRleHQ6IHN0cmluZyxcbiAgZWxhcHNlZFNlY29uZHM6IG51bWJlcixcbiAgd3BtU2FtcGxlczogbnVtYmVyW10gPSBbXVxuKTogVHlwaW5nTWV0cmljcyB7XG4gIGNvbnN0IGV2YWxSZXN1bHQgPSBldmFsdWF0ZVR5cGluZyh0YXJnZXRUZXh0LCB0eXBlZFRleHQpO1xuICBjb25zdCBzYWZlRWxhcHNlZCA9IE1hdGgubWF4KDAsIE51bWJlci5pc0Zpbml0ZShlbGFwc2VkU2Vjb25kcykgPyBlbGFwc2VkU2Vjb25kcyA6IDApO1xuICBjb25zdCB3cG0gPSBjYWxjdWxhdGVXcG0oZXZhbFJlc3VsdC5jb3JyZWN0Q2hhcnMsIHNhZmVFbGFwc2VkKTtcbiAgY29uc3QgcmF3V3BtID0gY2FsY3VsYXRlUmF3V3BtKGV2YWxSZXN1bHQudG90YWxUeXBlZENoYXJzLCBzYWZlRWxhcHNlZCk7XG4gIGNvbnN0IGNwbSA9IGNhbGN1bGF0ZUNwbShldmFsUmVzdWx0LmNvcnJlY3RDaGFycywgc2FmZUVsYXBzZWQpO1xuICBjb25zdCBhY2N1cmFjeSA9IGNhbGN1bGF0ZUFjY3VyYWN5KGV2YWxSZXN1bHQuY29ycmVjdENoYXJzLCBldmFsUmVzdWx0LnRvdGFsVHlwZWRDaGFycyk7XG4gIGNvbnN0IGNvbnNpc3RlbmN5ID0gY2FsY3VsYXRlQ29uc2lzdGVuY3kod3BtU2FtcGxlcyk7XG4gIGNvbnN0IHByb2dyZXNzUGVyY2VudCA9XG4gICAgZXZhbFJlc3VsdC50b3RhbFRhcmdldENoYXJzID4gMFxuICAgICAgPyBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQoKGV2YWxSZXN1bHQudG90YWxUeXBlZENoYXJzIC8gZXZhbFJlc3VsdC50b3RhbFRhcmdldENoYXJzKSAqIDEwMCkpXG4gICAgICA6IDA7XG5cbiAgcmV0dXJuIHtcbiAgICB3cG0sXG4gICAgcmF3V3BtLFxuICAgIGNwbSxcbiAgICBhY2N1cmFjeSxcbiAgICBjb3JyZWN0Q2hhcnM6IGV2YWxSZXN1bHQuY29ycmVjdENoYXJzLFxuICAgIGluY29ycmVjdENoYXJzOiBldmFsUmVzdWx0LmluY29ycmVjdENoYXJzLFxuICAgIGV4dHJhQ2hhcnM6IGV2YWxSZXN1bHQuZXh0cmFDaGFycyxcbiAgICB0b3RhbFR5cGVkQ2hhcnM6IGV2YWxSZXN1bHQudG90YWxUeXBlZENoYXJzLFxuICAgIHRvdGFsVGFyZ2V0Q2hhcnM6IGV2YWxSZXN1bHQudG90YWxUYXJnZXRDaGFycyxcbiAgICB0b3RhbFR5cGVkV29yZHM6IGNvdW50V29yZHModHlwZWRUZXh0KSxcbiAgICBjb25zaXN0ZW5jeSxcbiAgICBlbGFwc2VkU2Vjb25kczogTWF0aC5yb3VuZChzYWZlRWxhcHNlZCAqIDEwKSAvIDEwLFxuICAgIHByb2dyZXNzUGVyY2VudCxcbiAgfTtcbn1cblxuLyoqXG4gKiBEZXRlcm1pbmlzdGljIHRpbWVyIHN1cHBvcnRpbmcgYm90aCBlbGFwc2VkIChwcmFjdGljZS9sZXNzb24pIGFuZFxuICogY291bnRkb3duIChleGFtKSBtb2RlcyB3aXRoIHBhdXNlLCByZXN1bWUsIGFuZCBleHBpcnkgY2FsbGJhY2suXG4gKi9cbmV4cG9ydCBjbGFzcyBTZXNzaW9uVGltZXIge1xuICBwcml2YXRlIG1vZGU6ICdlbGFwc2VkJyB8ICdjb3VudGRvd24nO1xuICBwcml2YXRlIGR1cmF0aW9uTXM6IG51bWJlcjtcbiAgcHJpdmF0ZSBlbGFwc2VkTXMgPSAwO1xuICBwcml2YXRlIHJ1bm5pbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBleHBpcmVkID0gZmFsc2U7XG4gIHByaXZhdGUgb25FeHBpcmU/OiAoKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKG9wdGlvbnM6IHtcbiAgICBtb2RlOiAnZWxhcHNlZCcgfCAnY291bnRkb3duJztcbiAgICBkdXJhdGlvblNlY29uZHM/OiBudW1iZXI7XG4gICAgb25FeHBpcmU/OiAoKSA9PiB2b2lkO1xuICB9KSB7XG4gICAgdGhpcy5tb2RlID0gb3B0aW9ucy5tb2RlO1xuICAgIHRoaXMuZHVyYXRpb25NcyA9IE1hdGgubWF4KDAsIChvcHRpb25zLmR1cmF0aW9uU2Vjb25kcyA/PyAwKSAqIDEwMDApO1xuICAgIHRoaXMub25FeHBpcmUgPSBvcHRpb25zLm9uRXhwaXJlO1xuICB9XG5cbiAgc3RhcnQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZXhwaXJlZCkgcmV0dXJuO1xuICAgIHRoaXMucnVubmluZyA9IHRydWU7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgfVxuXG4gIHBhdXNlKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5ydW5uaW5nKSByZXR1cm47XG4gICAgdGhpcy5wYXVzZWQgPSB0cnVlO1xuICB9XG5cbiAgcmVzdW1lKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5ydW5uaW5nIHx8IHRoaXMuZXhwaXJlZCkgcmV0dXJuO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gIH1cblxuICBzdG9wKCk6IHZvaWQge1xuICAgIHRoaXMucnVubmluZyA9IGZhbHNlO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gIH1cblxuICByZXNldChuZXdEdXJhdGlvblNlY29uZHM/OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodHlwZW9mIG5ld0R1cmF0aW9uU2Vjb25kcyA9PT0gJ251bWJlcicpIHtcbiAgICAgIHRoaXMuZHVyYXRpb25NcyA9IE1hdGgubWF4KDAsIG5ld0R1cmF0aW9uU2Vjb25kcyAqIDEwMDApO1xuICAgIH1cbiAgICB0aGlzLmVsYXBzZWRNcyA9IDA7XG4gICAgdGhpcy5ydW5uaW5nID0gZmFsc2U7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmV4cGlyZWQgPSBmYWxzZTtcbiAgfVxuXG4gIHRpY2soZGVsdGFNczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnJ1bm5pbmcgfHwgdGhpcy5wYXVzZWQgfHwgdGhpcy5leHBpcmVkKSByZXR1cm47XG4gICAgaWYgKCFOdW1iZXIuaXNGaW5pdGUoZGVsdGFNcykgfHwgZGVsdGFNcyA8PSAwKSByZXR1cm47XG5cbiAgICB0aGlzLmVsYXBzZWRNcyArPSBkZWx0YU1zO1xuXG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ2NvdW50ZG93bicgJiYgdGhpcy5kdXJhdGlvbk1zID4gMCAmJiB0aGlzLmVsYXBzZWRNcyA+PSB0aGlzLmR1cmF0aW9uTXMpIHtcbiAgICAgIHRoaXMuZWxhcHNlZE1zID0gdGhpcy5kdXJhdGlvbk1zO1xuICAgICAgdGhpcy5leHBpcmVkID0gdHJ1ZTtcbiAgICAgIHRoaXMucnVubmluZyA9IGZhbHNlO1xuICAgICAgdGhpcy5vbkV4cGlyZT8uKCk7XG4gICAgfVxuICB9XG5cbiAgZ2V0IGlzUnVubmluZygpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5ydW5uaW5nICYmICF0aGlzLnBhdXNlZDtcbiAgfVxuXG4gIGdldCBpc1BhdXNlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5wYXVzZWQ7XG4gIH1cblxuICBnZXQgaXNFeHBpcmVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmV4cGlyZWQ7XG4gIH1cblxuICBnZXQgZWxhcHNlZFNlY29uZHMoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5lbGFwc2VkTXMgLyAxMDAwO1xuICB9XG5cbiAgZ2V0IHJlbWFpbmluZ1NlY29uZHMoKTogbnVtYmVyIHtcbiAgICBpZiAodGhpcy5tb2RlICE9PSAnY291bnRkb3duJykgcmV0dXJuIDA7XG4gICAgcmV0dXJuIE1hdGgubWF4KDAsICh0aGlzLmR1cmF0aW9uTXMgLSB0aGlzLmVsYXBzZWRNcykgLyAxMDAwKTtcbiAgfVxuXG4gIGZvcm1hdFRpbWUoKTogc3RyaW5nIHtcbiAgICBjb25zdCBzZWNzID1cbiAgICAgIHRoaXMubW9kZSA9PT0gJ2NvdW50ZG93bidcbiAgICAgICAgPyBNYXRoLmNlaWwodGhpcy5yZW1haW5pbmdTZWNvbmRzKVxuICAgICAgICA6IE1hdGguZmxvb3IodGhpcy5lbGFwc2VkU2Vjb25kcyk7XG4gICAgY29uc3QgbWlucyA9IE1hdGguZmxvb3Ioc2VjcyAvIDYwKTtcbiAgICBjb25zdCByZW0gPSBzZWNzICUgNjA7XG4gICAgcmV0dXJuIGAke1N0cmluZyhtaW5zKS5wYWRTdGFydCgyLCAnMCcpfToke1N0cmluZyhyZW0pLnBhZFN0YXJ0KDIsICcwJyl9YDtcbiAgfVxufVxuIiwgIi8qKlxuICogQnVpbHQtaW4gSW5TY3JpcHQtaW5zcGlyZWQgc2luZ2xlLWtleSBEZXZhbmFnYXJpIGhlbHBlciBzbyB1c2VycyBvbiBhbiBFbmdsaXNoXG4gKiBRV0VSVFkga2V5Ym9hcmQgY2FuIHR5cGUgSGluZGkgYW5kIE1hcmF0aGkgZGlyZWN0bHkgd2l0aG91dCBpbnN0YWxsaW5nIGFuIE9TIElNRS5cbiAqIFVzZXJzIHdpdGggYSBuYXRpdmUgT1MgSGluZGkvTWFyYXRoaSBJTUUgY2FuIHNpbXBseSBsZWF2ZSB0aGlzIHRvZ2dsZSBvZmYuXG4gKi9cbmV4cG9ydCBjb25zdCBJTlNDUklQVF9LRVlfTUFQOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICAvLyBMb3dlcmNhc2Ugcm93IC0gdm93ZWxzL21hdHJhcyAobGVmdCkgJiBjb25zb25hbnRzIChyaWdodClcbiAgcTogJ1x1MDk0QycsXG4gIHc6ICdcdTA5NDgnLFxuICBlOiAnXHUwOTNFJyxcbiAgcjogJ1x1MDk0MCcsXG4gIHQ6ICdcdTA5NDInLFxuICB5OiAnXHUwOTJDJyxcbiAgdTogJ1x1MDkzOScsXG4gIGk6ICdcdTA5MTcnLFxuICBvOiAnXHUwOTI2JyxcbiAgcDogJ1x1MDkxQycsXG4gICdbJzogJ1x1MDkyMScsXG4gICddJzogJ1x1MDkzQycsXG5cbiAgYTogJ1x1MDk0QicsXG4gIHM6ICdcdTA5NDcnLFxuICBkOiAnXHUwOTREJyxcbiAgZjogJ1x1MDkzRicsXG4gIGc6ICdcdTA5NDEnLFxuICBoOiAnXHUwOTJBJyxcbiAgajogJ1x1MDkzMCcsXG4gIGs6ICdcdTA5MTUnLFxuICBsOiAnXHUwOTI0JyxcbiAgJzsnOiAnXHUwOTFBJyxcbiAgXCInXCI6ICdcdTA5MUYnLFxuXG4gIHo6ICdcdTA5NDknLFxuICB4OiAnXHUwOTAyJyxcbiAgYzogJ1x1MDkyRScsXG4gIHY6ICdcdTA5MjgnLFxuICBiOiAnXHUwOTM1JyxcbiAgbjogJ1x1MDkzMicsXG4gIG06ICdcdTA5MzgnLFxuICAnLCc6ICcsJyxcbiAgJy4nOiAnXHUwOTY0JyxcbiAgJy8nOiAnXHUwOTJGJyxcblxuICAvLyBVcHBlcmNhc2UgKFNoaWZ0KSAtIGluZGVwZW5kZW50IHZvd2VscyAmIGFzcGlyYXRlZCBjb25zb25hbnRzXG4gIFE6ICdcdTA5MTQnLFxuICBXOiAnXHUwOTEwJyxcbiAgRTogJ1x1MDkwNicsXG4gIFI6ICdcdTA5MDgnLFxuICBUOiAnXHUwOTBBJyxcbiAgWTogJ1x1MDkyRCcsXG4gIFU6ICdcdTA5MTknLFxuICBJOiAnXHUwOTE4JyxcbiAgTzogJ1x1MDkyNycsXG4gIFA6ICdcdTA5MUQnLFxuICAneyc6ICdcdTA5MjInLFxuICAnfSc6ICdcdTA5MUUnLFxuXG4gIEE6ICdcdTA5MTMnLFxuICBTOiAnXHUwOTBGJyxcbiAgRDogJ1x1MDkwNScsXG4gIEY6ICdcdTA5MDcnLFxuICBHOiAnXHUwOTA5JyxcbiAgSDogJ1x1MDkyQicsXG4gIEo6ICdcdTA5MzEnLFxuICBLOiAnXHUwOTE2JyxcbiAgTDogJ1x1MDkyNScsXG4gICc6JzogJ1x1MDkxQicsXG4gICdcIic6ICdcdTA5MjAnLFxuXG4gIFo6ICdcdTA5MTEnLFxuICBYOiAnXHUwOTAxJyxcbiAgQzogJ1x1MDkyMycsXG4gIFY6ICdcdTA5MjknLFxuICBCOiAnXHUwOTMzJyxcbiAgTjogJ1x1MDkzMycsXG4gIE06ICdcdTA5MzYnLFxuICAnPCc6ICdcdTA5MzcnLFxuICAnPic6ICdcdTA5NjQnLFxuICAnPyc6ICdcdTA5MkYnLFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIG1hcEtleVRvRGV2YW5hZ2FyaShrZXk6IHN0cmluZyk6IHN0cmluZyB8IG51bGwge1xuICBpZiAoa2V5Lmxlbmd0aCAhPT0gMSkgcmV0dXJuIG51bGw7XG4gIHJldHVybiBJTlNDUklQVF9LRVlfTUFQW2tleV0gPz8gbnVsbDtcbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBsb2FkU3RhdGUsXG4gIHNhdmVTdGF0ZSxcbiAgcmVnaXN0ZXJBdXRvU2F2ZSxcbn0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQgdHlwZSB7XG4gIERhdGFiYXNlU25hcHNob3QsXG4gIERpZmZpY3VsdHksXG4gIExhbmd1YWdlLFxuICBQYXNzYWdlLFxuICBQcmFjdGljZUxldmVsLFxuICBQcm9maWxlUHJlZmVyZW5jZXMsXG4gIFByb2ZpbGVTdGF0cyxcbiAgU2Vzc2lvblJlc3VsdCxcbiAgVXNlclByb2ZpbGUsXG59IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IERCX1NUT1JBR0VfS0VZID0gJ3R5cGluZ19tYXN0ZXJfcHJvX2RiX3YxJztcbmV4cG9ydCBjb25zdCBEQl9TQ0hFTUFfVkVSU0lPTiA9IDE7XG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX1BSRUZFUkVOQ0VTOiBQcm9maWxlUHJlZmVyZW5jZXMgPSB7XG4gIHRoZW1lOiAnbGlnaHQnLFxuICBmb250U2l6ZTogMjIsXG4gIHNvdW5kRW5hYmxlZDogdHJ1ZSxcbiAgYW1iaWVudE11c2ljRW5hYmxlZDogZmFsc2UsXG4gIGRlZmF1bHRMYW5ndWFnZTogJ2VuZ2xpc2gnLFxuICBzaG93VmlzdWFsS2V5Ym9hcmQ6IHRydWUsXG4gIHNtb290aENhcmV0OiB0cnVlLFxuICBzdHJpY3RCYWNrc3BhY2U6IGZhbHNlLFxuICBkZXZhbmFnYXJpUGhvbmV0aWNIZWxwZXI6IHRydWUsXG59O1xuXG5jb25zdCBBVkFUQVJfUEFMRVRURSA9IFtcbiAgJyMyNTYzZWInLFxuICAnIzBkOTQ4OCcsXG4gICcjN2MzYWVkJyxcbiAgJyNkYjI3NzcnLFxuICAnI2VhNTgwYycsXG4gICcjMTZhMzRhJyxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgU3RvcmFnZUFkYXB0ZXIge1xuICBsb2FkPFQ+KGtleTogc3RyaW5nLCBmYWxsYmFjazogVCk6IFByb21pc2U8VD47XG4gIHNhdmU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTx2b2lkPjtcbn1cblxuY29uc3QgcGxhdGZvcm1TdG9yYWdlQWRhcHRlcjogU3RvcmFnZUFkYXB0ZXIgPSB7XG4gIGxvYWQ6IDxUPihrZXk6IHN0cmluZywgZmFsbGJhY2s6IFQpID0+IGxvYWRTdGF0ZTxUPihrZXksIGZhbGxiYWNrKSxcbiAgc2F2ZTogYXN5bmMgPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8dm9pZD4gPT4ge1xuICAgIGF3YWl0IHNhdmVTdGF0ZTxUPihrZXksIHZhbHVlKTtcbiAgfSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVNZW1vcnlTdG9yYWdlQWRhcHRlcigpOiBTdG9yYWdlQWRhcHRlciB7XG4gIGNvbnN0IHN0b3JlID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbiAgcmV0dXJuIHtcbiAgICBhc3luYyBsb2FkPFQ+KGtleTogc3RyaW5nLCBmYWxsYmFjazogVCk6IFByb21pc2U8VD4ge1xuICAgICAgY29uc3QgcmF3ID0gc3RvcmUuZ2V0KGtleSk7XG4gICAgICBpZiAocmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUoZmFsbGJhY2spO1xuICAgICAgdHJ5IHtcbiAgICAgICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUoZmFsbGJhY2spO1xuICAgICAgfVxuICAgIH0sXG4gICAgYXN5bmMgc2F2ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAgIHN0b3JlLnNldChrZXksIEpTT04uc3RyaW5naWZ5KHZhbHVlKSk7XG4gICAgfSxcbiAgfTtcbn1cblxuZnVuY3Rpb24gbWFrZUlkKHByZWZpeDogc3RyaW5nKTogc3RyaW5nIHtcbiAgY29uc3QgcmFuZCA9IE1hdGgucmFuZG9tKCkudG9TdHJpbmcoMzYpLnNsaWNlKDIsIDgpO1xuICByZXR1cm4gYCR7cHJlZml4fV8ke0RhdGUubm93KCkudG9TdHJpbmcoMzYpfV8ke3JhbmR9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZURlZmF1bHRQcm9maWxlKG5hbWUgPSAnRGVmYXVsdCBUeXBpc3QnKTogVXNlclByb2ZpbGUge1xuICByZXR1cm4ge1xuICAgIGlkOiAncHJvZmlsZV9kZWZhdWx0JyxcbiAgICBuYW1lLFxuICAgIGF2YXRhckNvbG9yOiBBVkFUQVJfUEFMRVRURVswXSxcbiAgICBjcmVhdGVkQXQ6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcbiAgICBwcmVmZXJlbmNlczogeyAuLi5ERUZBVUxUX1BSRUZFUkVOQ0VTIH0sXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVEZWZhdWx0U25hcHNob3QoKTogRGF0YWJhc2VTbmFwc2hvdCB7XG4gIGNvbnN0IGRlZmF1bHRQcm9maWxlID0gY3JlYXRlRGVmYXVsdFByb2ZpbGUoKTtcbiAgcmV0dXJuIHtcbiAgICBzY2hlbWFWZXJzaW9uOiBEQl9TQ0hFTUFfVkVSU0lPTixcbiAgICBhY3RpdmVQcm9maWxlSWQ6IGRlZmF1bHRQcm9maWxlLmlkLFxuICAgIHByb2ZpbGVzOiBbZGVmYXVsdFByb2ZpbGVdLFxuICAgIHNlc3Npb25zOiBbXSxcbiAgICBjdXN0b21QYXNzYWdlczogW10sXG4gIH07XG59XG5cbmZ1bmN0aW9uIHNhbml0aXplUHJlZmVyZW5jZXMocmF3OiB1bmtub3duKTogUHJvZmlsZVByZWZlcmVuY2VzIHtcbiAgY29uc3Qgb2JqID0gcmF3ICYmIHR5cGVvZiByYXcgPT09ICdvYmplY3QnID8gKHJhdyBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikgOiB7fTtcbiAgY29uc3QgdmFsaWRMYW5ndWFnZXM6IExhbmd1YWdlW10gPSBbJ2VuZ2xpc2gnLCAnaGluZGknLCAnbWFyYXRoaSddO1xuICByZXR1cm4ge1xuICAgIHRoZW1lOiBvYmoudGhlbWUgPT09ICdkYXJrJyA/ICdkYXJrJyA6ICdsaWdodCcsXG4gICAgZm9udFNpemU6XG4gICAgICB0eXBlb2Ygb2JqLmZvbnRTaXplID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUob2JqLmZvbnRTaXplKVxuICAgICAgICA/IE1hdGgubWF4KDE2LCBNYXRoLm1pbigzMiwgTWF0aC5yb3VuZChvYmouZm9udFNpemUpKSlcbiAgICAgICAgOiBERUZBVUxUX1BSRUZFUkVOQ0VTLmZvbnRTaXplLFxuICAgIHNvdW5kRW5hYmxlZDpcbiAgICAgIHR5cGVvZiBvYmouc291bmRFbmFibGVkID09PSAnYm9vbGVhbidcbiAgICAgICAgPyBvYmouc291bmRFbmFibGVkXG4gICAgICAgIDogREVGQVVMVF9QUkVGRVJFTkNFUy5zb3VuZEVuYWJsZWQsXG4gICAgYW1iaWVudE11c2ljRW5hYmxlZDpcbiAgICAgIHR5cGVvZiBvYmouYW1iaWVudE11c2ljRW5hYmxlZCA9PT0gJ2Jvb2xlYW4nXG4gICAgICAgID8gb2JqLmFtYmllbnRNdXNpY0VuYWJsZWRcbiAgICAgICAgOiBERUZBVUxUX1BSRUZFUkVOQ0VTLmFtYmllbnRNdXNpY0VuYWJsZWQsXG4gICAgZGVmYXVsdExhbmd1YWdlOiB2YWxpZExhbmd1YWdlcy5pbmNsdWRlcyhvYmouZGVmYXVsdExhbmd1YWdlIGFzIExhbmd1YWdlKVxuICAgICAgPyAob2JqLmRlZmF1bHRMYW5ndWFnZSBhcyBMYW5ndWFnZSlcbiAgICAgIDogREVGQVVMVF9QUkVGRVJFTkNFUy5kZWZhdWx0TGFuZ3VhZ2UsXG4gICAgc2hvd1Zpc3VhbEtleWJvYXJkOlxuICAgICAgdHlwZW9mIG9iai5zaG93VmlzdWFsS2V5Ym9hcmQgPT09ICdib29sZWFuJ1xuICAgICAgICA/IG9iai5zaG93VmlzdWFsS2V5Ym9hcmRcbiAgICAgICAgOiBERUZBVUxUX1BSRUZFUkVOQ0VTLnNob3dWaXN1YWxLZXlib2FyZCxcbiAgICBzbW9vdGhDYXJldDpcbiAgICAgIHR5cGVvZiBvYmouc21vb3RoQ2FyZXQgPT09ICdib29sZWFuJ1xuICAgICAgICA/IG9iai5zbW9vdGhDYXJldFxuICAgICAgICA6IERFRkFVTFRfUFJFRkVSRU5DRVMuc21vb3RoQ2FyZXQsXG4gICAgc3RyaWN0QmFja3NwYWNlOlxuICAgICAgdHlwZW9mIG9iai5zdHJpY3RCYWNrc3BhY2UgPT09ICdib29sZWFuJ1xuICAgICAgICA/IG9iai5zdHJpY3RCYWNrc3BhY2VcbiAgICAgICAgOiBERUZBVUxUX1BSRUZFUkVOQ0VTLnN0cmljdEJhY2tzcGFjZSxcbiAgICBkZXZhbmFnYXJpUGhvbmV0aWNIZWxwZXI6XG4gICAgICB0eXBlb2Ygb2JqLmRldmFuYWdhcmlQaG9uZXRpY0hlbHBlciA9PT0gJ2Jvb2xlYW4nXG4gICAgICAgID8gb2JqLmRldmFuYWdhcmlQaG9uZXRpY0hlbHBlclxuICAgICAgICA6IERFRkFVTFRfUFJFRkVSRU5DRVMuZGV2YW5hZ2FyaVBob25ldGljSGVscGVyLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaHlkcmF0ZVNuYXBzaG90KHJhdzogdW5rbm93bik6IERhdGFiYXNlU25hcHNob3Qge1xuICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0Jykge1xuICAgIHJldHVybiBjcmVhdGVEZWZhdWx0U25hcHNob3QoKTtcbiAgfVxuICBjb25zdCBkYXRhID0gcmF3IGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+O1xuXG4gIGNvbnN0IHJhd1Byb2ZpbGVzID0gQXJyYXkuaXNBcnJheShkYXRhLnByb2ZpbGVzKSA/IGRhdGEucHJvZmlsZXMgOiBbXTtcbiAgY29uc3QgcHJvZmlsZXM6IFVzZXJQcm9maWxlW10gPSByYXdQcm9maWxlc1xuICAgIC5maWx0ZXIoKHApOiBwIGlzIFJlY29yZDxzdHJpbmcsIHVua25vd24+ID0+IEJvb2xlYW4ocCAmJiB0eXBlb2YgcCA9PT0gJ29iamVjdCcpKVxuICAgIC5tYXAoKHAsIGlkeCkgPT4gKHtcbiAgICAgIGlkOiB0eXBlb2YgcC5pZCA9PT0gJ3N0cmluZycgJiYgcC5pZC50cmltKCkgPyBwLmlkIDogbWFrZUlkKCdwcm9maWxlJyksXG4gICAgICBuYW1lOlxuICAgICAgICB0eXBlb2YgcC5uYW1lID09PSAnc3RyaW5nJyAmJiBwLm5hbWUudHJpbSgpXG4gICAgICAgICAgPyBwLm5hbWUudHJpbSgpLnNsaWNlKDAsIDQwKVxuICAgICAgICAgIDogYFR5cGlzdCAke2lkeCArIDF9YCxcbiAgICAgIGF2YXRhckNvbG9yOlxuICAgICAgICB0eXBlb2YgcC5hdmF0YXJDb2xvciA9PT0gJ3N0cmluZycgJiYgL14jWzAtOWEtZkEtRl17Nn0kLy50ZXN0KHAuYXZhdGFyQ29sb3IpXG4gICAgICAgICAgPyBwLmF2YXRhckNvbG9yXG4gICAgICAgICAgOiBBVkFUQVJfUEFMRVRURVtpZHggJSBBVkFUQVJfUEFMRVRURS5sZW5ndGhdLFxuICAgICAgY3JlYXRlZEF0OlxuICAgICAgICB0eXBlb2YgcC5jcmVhdGVkQXQgPT09ICdzdHJpbmcnID8gcC5jcmVhdGVkQXQgOiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gICAgICBwcmVmZXJlbmNlczogc2FuaXRpemVQcmVmZXJlbmNlcyhwLnByZWZlcmVuY2VzKSxcbiAgICB9KSk7XG5cbiAgaWYgKHByb2ZpbGVzLmxlbmd0aCA9PT0gMCkge1xuICAgIHByb2ZpbGVzLnB1c2goY3JlYXRlRGVmYXVsdFByb2ZpbGUoKSk7XG4gIH1cblxuICBjb25zdCB2YWxpZFByb2ZpbGVJZHMgPSBuZXcgU2V0KHByb2ZpbGVzLm1hcCgocCkgPT4gcC5pZCkpO1xuICBjb25zdCBhY3RpdmVQcm9maWxlSWQgPVxuICAgIHR5cGVvZiBkYXRhLmFjdGl2ZVByb2ZpbGVJZCA9PT0gJ3N0cmluZycgJiYgdmFsaWRQcm9maWxlSWRzLmhhcyhkYXRhLmFjdGl2ZVByb2ZpbGVJZClcbiAgICAgID8gZGF0YS5hY3RpdmVQcm9maWxlSWRcbiAgICAgIDogcHJvZmlsZXNbMF0uaWQ7XG5cbiAgY29uc3QgcmF3U2Vzc2lvbnMgPSBBcnJheS5pc0FycmF5KGRhdGEuc2Vzc2lvbnMpID8gZGF0YS5zZXNzaW9ucyA6IFtdO1xuICBjb25zdCBzZXNzaW9uczogU2Vzc2lvblJlc3VsdFtdID0gcmF3U2Vzc2lvbnNcbiAgICAuZmlsdGVyKChzKTogcyBpcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiA9PiBCb29sZWFuKHMgJiYgdHlwZW9mIHMgPT09ICdvYmplY3QnKSlcbiAgICAubWFwKChzKSA9PiAoe1xuICAgICAgaWQ6IHR5cGVvZiBzLmlkID09PSAnc3RyaW5nJyA/IHMuaWQgOiBtYWtlSWQoJ3Nlc3MnKSxcbiAgICAgIHByb2ZpbGVJZDpcbiAgICAgICAgdHlwZW9mIHMucHJvZmlsZUlkID09PSAnc3RyaW5nJyAmJiB2YWxpZFByb2ZpbGVJZHMuaGFzKHMucHJvZmlsZUlkKVxuICAgICAgICAgID8gcy5wcm9maWxlSWRcbiAgICAgICAgICA6IGFjdGl2ZVByb2ZpbGVJZCxcbiAgICAgIG1vZGU6IChcbiAgICAgICAgcy5tb2RlID09PSAnZXhhbScgfHwgcy5tb2RlID09PSAnbGVzc29uJyB8fCBzLm1vZGUgPT09ICdwcmFjdGljZSdcbiAgICAgICAgICA/IHMubW9kZVxuICAgICAgICAgIDogJ3ByYWN0aWNlJ1xuICAgICAgKSBhcyBTZXNzaW9uUmVzdWx0Wydtb2RlJ10sXG4gICAgICBsYW5ndWFnZTogKFxuICAgICAgICBzLmxhbmd1YWdlID09PSAnaGluZGknIHx8IHMubGFuZ3VhZ2UgPT09ICdtYXJhdGhpJyB8fCBzLmxhbmd1YWdlID09PSAnZW5nbGlzaCdcbiAgICAgICAgICA/IHMubGFuZ3VhZ2VcbiAgICAgICAgICA6ICdlbmdsaXNoJ1xuICAgICAgKSBhcyBMYW5ndWFnZSxcbiAgICAgIGRpZmZpY3VsdHk6IChcbiAgICAgICAgcy5kaWZmaWN1bHR5ID09PSAnbWVkaXVtJyB8fCBzLmRpZmZpY3VsdHkgPT09ICdkaWZmaWN1bHQnIHx8IHMuZGlmZmljdWx0eSA9PT0gJ2Vhc3knXG4gICAgICAgICAgPyBzLmRpZmZpY3VsdHlcbiAgICAgICAgICA6ICdlYXN5J1xuICAgICAgKSBhcyBEaWZmaWN1bHR5LFxuICAgICAgdGl0bGU6IHR5cGVvZiBzLnRpdGxlID09PSAnc3RyaW5nJyA/IHMudGl0bGUgOiAnVHlwaW5nIFNlc3Npb24nLFxuICAgICAgbGVzc29uSWQ6IHR5cGVvZiBzLmxlc3NvbklkID09PSAnc3RyaW5nJyA/IHMubGVzc29uSWQgOiB1bmRlZmluZWQsXG4gICAgICBkdXJhdGlvbk1pbnV0ZXM6XG4gICAgICAgIHR5cGVvZiBzLmR1cmF0aW9uTWludXRlcyA9PT0gJ251bWJlcicgJiYgTnVtYmVyLmlzRmluaXRlKHMuZHVyYXRpb25NaW51dGVzKVxuICAgICAgICAgID8gcy5kdXJhdGlvbk1pbnV0ZXNcbiAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgIHdwbTogTnVtYmVyLmlzRmluaXRlKHMud3BtKSA/IE51bWJlcihzLndwbSkgOiAwLFxuICAgICAgcmF3V3BtOiBOdW1iZXIuaXNGaW5pdGUocy5yYXdXcG0pID8gTnVtYmVyKHMucmF3V3BtKSA6IDAsXG4gICAgICBjcG06IE51bWJlci5pc0Zpbml0ZShzLmNwbSkgPyBOdW1iZXIocy5jcG0pIDogMCxcbiAgICAgIGFjY3VyYWN5OiBOdW1iZXIuaXNGaW5pdGUocy5hY2N1cmFjeSkgPyBOdW1iZXIocy5hY2N1cmFjeSkgOiAwLFxuICAgICAgY29uc2lzdGVuY3k6IE51bWJlci5pc0Zpbml0ZShzLmNvbnNpc3RlbmN5KSA/IE51bWJlcihzLmNvbnNpc3RlbmN5KSA6IDEwMCxcbiAgICAgIGNvcnJlY3RDaGFyczogTnVtYmVyLmlzRmluaXRlKHMuY29ycmVjdENoYXJzKSA/IE51bWJlcihzLmNvcnJlY3RDaGFycykgOiAwLFxuICAgICAgaW5jb3JyZWN0Q2hhcnM6IE51bWJlci5pc0Zpbml0ZShzLmluY29ycmVjdENoYXJzKSA/IE51bWJlcihzLmluY29ycmVjdENoYXJzKSA6IDAsXG4gICAgICBleHRyYUNoYXJzOiBOdW1iZXIuaXNGaW5pdGUocy5leHRyYUNoYXJzKSA/IE51bWJlcihzLmV4dHJhQ2hhcnMpIDogMCxcbiAgICAgIHRvdGFsVHlwZWRDaGFyczogTnVtYmVyLmlzRmluaXRlKHMudG90YWxUeXBlZENoYXJzKSA/IE51bWJlcihzLnRvdGFsVHlwZWRDaGFycykgOiAwLFxuICAgICAgdG90YWxUeXBlZFdvcmRzOiBOdW1iZXIuaXNGaW5pdGUocy50b3RhbFR5cGVkV29yZHMpID8gTnVtYmVyKHMudG90YWxUeXBlZFdvcmRzKSA6IDAsXG4gICAgICBlbGFwc2VkU2Vjb25kczogTnVtYmVyLmlzRmluaXRlKHMuZWxhcHNlZFNlY29uZHMpID8gTnVtYmVyKHMuZWxhcHNlZFNlY29uZHMpIDogMCxcbiAgICAgIG1pc3Rha2VzOiBBcnJheS5pc0FycmF5KHMubWlzdGFrZXMpXG4gICAgICAgID8gcy5taXN0YWtlc1xuICAgICAgICAgICAgLmZpbHRlcigobSk6IG0gaXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4gPT4gQm9vbGVhbihtICYmIHR5cGVvZiBtID09PSAnb2JqZWN0JykpXG4gICAgICAgICAgICAuc2xpY2UoMCwgMzApXG4gICAgICAgICAgICAubWFwKChtKSA9PiAoe1xuICAgICAgICAgICAgICBleHBlY3RlZDogU3RyaW5nKG0uZXhwZWN0ZWQgPz8gJycpLFxuICAgICAgICAgICAgICB0eXBlZDogU3RyaW5nKG0udHlwZWQgPz8gJycpLFxuICAgICAgICAgICAgICBjb3VudDogTnVtYmVyLmlzRmluaXRlKG0uY291bnQpID8gTnVtYmVyKG0uY291bnQpIDogMSxcbiAgICAgICAgICAgIH0pKVxuICAgICAgICA6IFtdLFxuICAgICAgY29tcGxldGVkQXQ6XG4gICAgICAgIHR5cGVvZiBzLmNvbXBsZXRlZEF0ID09PSAnc3RyaW5nJyA/IHMuY29tcGxldGVkQXQgOiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gICAgICBwYXNzZWQ6IHR5cGVvZiBzLnBhc3NlZCA9PT0gJ2Jvb2xlYW4nID8gcy5wYXNzZWQgOiB1bmRlZmluZWQsXG4gICAgfSkpXG4gICAgLnNsaWNlKDAsIDIwMCk7XG5cbiAgY29uc3QgcmF3UGFzc2FnZXMgPSBBcnJheS5pc0FycmF5KGRhdGEuY3VzdG9tUGFzc2FnZXMpID8gZGF0YS5jdXN0b21QYXNzYWdlcyA6IFtdO1xuICBjb25zdCBjdXN0b21QYXNzYWdlczogUGFzc2FnZVtdID0gcmF3UGFzc2FnZXNcbiAgICAuZmlsdGVyKChwKTogcCBpcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiA9PiBCb29sZWFuKHAgJiYgdHlwZW9mIHAgPT09ICdvYmplY3QnKSlcbiAgICAuZmlsdGVyKChwKSA9PiB0eXBlb2YgcC50ZXh0ID09PSAnc3RyaW5nJyAmJiBwLnRleHQudHJpbSgpLmxlbmd0aCA+IDApXG4gICAgLm1hcCgocCkgPT4gKHtcbiAgICAgIGlkOiB0eXBlb2YgcC5pZCA9PT0gJ3N0cmluZycgPyBwLmlkIDogbWFrZUlkKCdjdXN0b20nKSxcbiAgICAgIHRpdGxlOiB0eXBlb2YgcC50aXRsZSA9PT0gJ3N0cmluZycgJiYgcC50aXRsZS50cmltKCkgPyBwLnRpdGxlLnRyaW0oKSA6ICdDdXN0b20gUGFzc2FnZScsXG4gICAgICBsYW5ndWFnZTpcbiAgICAgICAgcC5sYW5ndWFnZSA9PT0gJ2hpbmRpJyB8fCBwLmxhbmd1YWdlID09PSAnbWFyYXRoaScgfHwgcC5sYW5ndWFnZSA9PT0gJ2VuZ2xpc2gnXG4gICAgICAgICAgPyBwLmxhbmd1YWdlXG4gICAgICAgICAgOiAnZW5nbGlzaCcsXG4gICAgICBkaWZmaWN1bHR5OlxuICAgICAgICBwLmRpZmZpY3VsdHkgPT09ICdtZWRpdW0nIHx8IHAuZGlmZmljdWx0eSA9PT0gJ2RpZmZpY3VsdCcgfHwgcC5kaWZmaWN1bHR5ID09PSAnZWFzeSdcbiAgICAgICAgICA/IHAuZGlmZmljdWx0eVxuICAgICAgICAgIDogJ21lZGl1bScsXG4gICAgICBsZXZlbDpcbiAgICAgICAgcC5sZXZlbCA9PT0gJ2JlZ2lubmVyJyB8fCBwLmxldmVsID09PSAnaW50ZXJtZWRpYXRlJyB8fCBwLmxldmVsID09PSAnYWR2YW5jZWQnXG4gICAgICAgICAgPyBwLmxldmVsXG4gICAgICAgICAgOiAnaW50ZXJtZWRpYXRlJyxcbiAgICAgIGNhdGVnb3J5OiB0eXBlb2YgcC5jYXRlZ29yeSA9PT0gJ3N0cmluZycgJiYgcC5jYXRlZ29yeS50cmltKCkgPyBwLmNhdGVnb3J5LnRyaW0oKSA6ICdDdXN0b20nLFxuICAgICAgdGV4dDogU3RyaW5nKHAudGV4dCkudHJpbSgpLFxuICAgICAgaXNDdXN0b206IHRydWUsXG4gICAgICBjcmVhdGVkQXQ6IHR5cGVvZiBwLmNyZWF0ZWRBdCA9PT0gJ3N0cmluZycgPyBwLmNyZWF0ZWRBdCA6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcbiAgICB9KSk7XG5cbiAgcmV0dXJuIHtcbiAgICBzY2hlbWFWZXJzaW9uOiBEQl9TQ0hFTUFfVkVSU0lPTixcbiAgICBhY3RpdmVQcm9maWxlSWQsXG4gICAgcHJvZmlsZXMsXG4gICAgc2Vzc2lvbnMsXG4gICAgY3VzdG9tUGFzc2FnZXMsXG4gIH07XG59XG5cbi8qKlxuICogTG9jYWwgU1FMaXRlLXN0eWxlIHJlbGF0aW9uYWwgZGF0YSBzdG9yZSBwZXJzaXN0ZWQgdmlhIFBpbGxvd2ZvcnQgUGxhdGZvcm0gU3RvcmFnZVxuICogKHdpdGggbG9jYWxTdG9yYWdlIGZhbGxiYWNrIGFuZCBpbmplY3RhYmxlIHRlc3QgYWRhcHRlcikuXG4gKi9cbmV4cG9ydCBjbGFzcyBUeXBpbmdEYXRhYmFzZSB7XG4gIHByaXZhdGUgYWRhcHRlcjogU3RvcmFnZUFkYXB0ZXI7XG4gIHByaXZhdGUgc3RhdGU6IERhdGFiYXNlU25hcHNob3QgPSBjcmVhdGVEZWZhdWx0U25hcHNob3QoKTtcbiAgcHJpdmF0ZSB1bnN1YnNjcmliZUF1dG9TYXZlPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcihhZGFwdGVyOiBTdG9yYWdlQWRhcHRlciA9IHBsYXRmb3JtU3RvcmFnZUFkYXB0ZXIpIHtcbiAgICB0aGlzLmFkYXB0ZXIgPSBhZGFwdGVyO1xuICB9XG5cbiAgYXN5bmMgaW5pdChlbmFibGVBdXRvU2F2ZSA9IHRydWUpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCByYXcgPSBhd2FpdCB0aGlzLmFkYXB0ZXIubG9hZDx1bmtub3duPihEQl9TVE9SQUdFX0tFWSwgbnVsbCk7XG4gICAgdGhpcy5zdGF0ZSA9IGh5ZHJhdGVTbmFwc2hvdChyYXcpO1xuICAgIGlmIChlbmFibGVBdXRvU2F2ZSAmJiB0aGlzLmFkYXB0ZXIgPT09IHBsYXRmb3JtU3RvcmFnZUFkYXB0ZXIpIHtcbiAgICAgIHRoaXMudW5zdWJzY3JpYmVBdXRvU2F2ZT8uKCk7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlQXV0b1NhdmUgPSByZWdpc3RlckF1dG9TYXZlKFxuICAgICAgICAoKSA9PiAoeyBbREJfU1RPUkFHRV9LRVldOiB0aGlzLnN0YXRlIH0pLFxuICAgICAgICB7IGludGVydmFsTXM6IDE1MDAwIH1cbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgcGVyc2lzdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICAvLyBLZWVwIHBheWxvYWQgc2FmZWx5IHVuZGVyIHRoZSA2NCBLQiBwZXIta2V5IHF1b3RhIGJ5IGNhcHBpbmcgc2Vzc2lvbiBoaXN0b3J5XG4gICAgaWYgKHRoaXMuc3RhdGUuc2Vzc2lvbnMubGVuZ3RoID4gMTUwKSB7XG4gICAgICB0aGlzLnN0YXRlLnNlc3Npb25zID0gdGhpcy5zdGF0ZS5zZXNzaW9ucy5zbGljZSgwLCAxNTApO1xuICAgIH1cbiAgICBhd2FpdCB0aGlzLmFkYXB0ZXIuc2F2ZShEQl9TVE9SQUdFX0tFWSwgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMudW5zdWJzY3JpYmVBdXRvU2F2ZT8uKCk7XG4gIH1cblxuICBnZXRTbmFwc2hvdCgpOiBEYXRhYmFzZVNuYXBzaG90IHtcbiAgICByZXR1cm4gc3RydWN0dXJlZENsb25lKHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09IFBST0ZJTEVTID09PT09PT09PT09PT09PT09PT09PVxuICBnZXRQcm9maWxlcygpOiBVc2VyUHJvZmlsZVtdIHtcbiAgICByZXR1cm4gdGhpcy5zdGF0ZS5wcm9maWxlcy5tYXAoKHApID0+IHN0cnVjdHVyZWRDbG9uZShwKSk7XG4gIH1cblxuICBnZXRBY3RpdmVQcm9maWxlKCk6IFVzZXJQcm9maWxlIHtcbiAgICBjb25zdCBmb3VuZCA9IHRoaXMuc3RhdGUucHJvZmlsZXMuZmluZCgocCkgPT4gcC5pZCA9PT0gdGhpcy5zdGF0ZS5hY3RpdmVQcm9maWxlSWQpO1xuICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUoZm91bmQgPz8gdGhpcy5zdGF0ZS5wcm9maWxlc1swXSk7XG4gIH1cblxuICBhc3luYyBjcmVhdGVQcm9maWxlKG5hbWU6IHN0cmluZyk6IFByb21pc2U8VXNlclByb2ZpbGU+IHtcbiAgICBjb25zdCBjbGVhbiA9IG5hbWUudHJpbSgpLnNsaWNlKDAsIDQwKTtcbiAgICBpZiAoIWNsZWFuKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ1Byb2ZpbGUgbmFtZSBjYW5ub3QgYmUgZW1wdHkuJyk7XG4gICAgfVxuICAgIGNvbnN0IHByb2ZpbGU6IFVzZXJQcm9maWxlID0ge1xuICAgICAgaWQ6IG1ha2VJZCgncHJvZmlsZScpLFxuICAgICAgbmFtZTogY2xlYW4sXG4gICAgICBhdmF0YXJDb2xvcjogQVZBVEFSX1BBTEVUVEVbdGhpcy5zdGF0ZS5wcm9maWxlcy5sZW5ndGggJSBBVkFUQVJfUEFMRVRURS5sZW5ndGhdLFxuICAgICAgY3JlYXRlZEF0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gICAgICBwcmVmZXJlbmNlczogeyAuLi5ERUZBVUxUX1BSRUZFUkVOQ0VTIH0sXG4gICAgfTtcbiAgICB0aGlzLnN0YXRlLnByb2ZpbGVzLnB1c2gocHJvZmlsZSk7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVQcm9maWxlSWQgPSBwcm9maWxlLmlkO1xuICAgIGF3YWl0IHRoaXMucGVyc2lzdCgpO1xuICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUocHJvZmlsZSk7XG4gIH1cblxuICBhc3luYyBzd2l0Y2hQcm9maWxlKHByb2ZpbGVJZDogc3RyaW5nKTogUHJvbWlzZTxVc2VyUHJvZmlsZT4ge1xuICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuc3RhdGUucHJvZmlsZXMuZmluZCgocCkgPT4gcC5pZCA9PT0gcHJvZmlsZUlkKTtcbiAgICBpZiAoIXRhcmdldCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGBQcm9maWxlIG5vdCBmb3VuZDogJHtwcm9maWxlSWR9YCk7XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuYWN0aXZlUHJvZmlsZUlkID0gdGFyZ2V0LmlkO1xuICAgIGF3YWl0IHRoaXMucGVyc2lzdCgpO1xuICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUodGFyZ2V0KTtcbiAgfVxuXG4gIGFzeW5jIHJlbmFtZVByb2ZpbGUocHJvZmlsZUlkOiBzdHJpbmcsIG5ld05hbWU6IHN0cmluZyk6IFByb21pc2U8VXNlclByb2ZpbGU+IHtcbiAgICBjb25zdCBjbGVhbiA9IG5ld05hbWUudHJpbSgpLnNsaWNlKDAsIDQwKTtcbiAgICBpZiAoIWNsZWFuKSB0aHJvdyBuZXcgRXJyb3IoJ1Byb2ZpbGUgbmFtZSBjYW5ub3QgYmUgZW1wdHkuJyk7XG4gICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5zdGF0ZS5wcm9maWxlcy5maW5kKChwKSA9PiBwLmlkID09PSBwcm9maWxlSWQpO1xuICAgIGlmICghdGFyZ2V0KSB0aHJvdyBuZXcgRXJyb3IoYFByb2ZpbGUgbm90IGZvdW5kOiAke3Byb2ZpbGVJZH1gKTtcbiAgICB0YXJnZXQubmFtZSA9IGNsZWFuO1xuICAgIGF3YWl0IHRoaXMucGVyc2lzdCgpO1xuICAgIHJldHVybiBzdHJ1Y3R1cmVkQ2xvbmUodGFyZ2V0KTtcbiAgfVxuXG4gIGFzeW5jIGRlbGV0ZVByb2ZpbGUocHJvZmlsZUlkOiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5zdGF0ZS5wcm9maWxlcy5sZW5ndGggPD0gMSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdDYW5ub3QgZGVsZXRlIHRoZSBsYXN0IHJlbWFpbmluZyBwcm9maWxlLicpO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnByb2ZpbGVzID0gdGhpcy5zdGF0ZS5wcm9maWxlcy5maWx0ZXIoKHApID0+IHAuaWQgIT09IHByb2ZpbGVJZCk7XG4gICAgdGhpcy5zdGF0ZS5zZXNzaW9ucyA9IHRoaXMuc3RhdGUuc2Vzc2lvbnMuZmlsdGVyKChzKSA9PiBzLnByb2ZpbGVJZCAhPT0gcHJvZmlsZUlkKTtcbiAgICBpZiAodGhpcy5zdGF0ZS5hY3RpdmVQcm9maWxlSWQgPT09IHByb2ZpbGVJZCkge1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVQcm9maWxlSWQgPSB0aGlzLnN0YXRlLnByb2ZpbGVzWzBdLmlkO1xuICAgIH1cbiAgICBhd2FpdCB0aGlzLnBlcnNpc3QoKTtcbiAgfVxuXG4gIGFzeW5jIHVwZGF0ZVByZWZlcmVuY2VzKHBhcnRpYWw6IFBhcnRpYWw8UHJvZmlsZVByZWZlcmVuY2VzPik6IFByb21pc2U8UHJvZmlsZVByZWZlcmVuY2VzPiB7XG4gICAgY29uc3QgcHJvZmlsZSA9IHRoaXMuc3RhdGUucHJvZmlsZXMuZmluZCgocCkgPT4gcC5pZCA9PT0gdGhpcy5zdGF0ZS5hY3RpdmVQcm9maWxlSWQpO1xuICAgIGlmICghcHJvZmlsZSkgdGhyb3cgbmV3IEVycm9yKCdBY3RpdmUgcHJvZmlsZSBtaXNzaW5nLicpO1xuICAgIHByb2ZpbGUucHJlZmVyZW5jZXMgPSBzYW5pdGl6ZVByZWZlcmVuY2VzKHsgLi4ucHJvZmlsZS5wcmVmZXJlbmNlcywgLi4ucGFydGlhbCB9KTtcbiAgICBhd2FpdCB0aGlzLnBlcnNpc3QoKTtcbiAgICByZXR1cm4gc3RydWN0dXJlZENsb25lKHByb2ZpbGUucHJlZmVyZW5jZXMpO1xuICB9XG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09IFNFU1NJT05TICYgUkVTVUxUUyA9PT09PT09PT09PT09PT09PT09PT1cbiAgYXN5bmMgc2F2ZVNlc3Npb24oXG4gICAgaW5wdXQ6IE9taXQ8U2Vzc2lvblJlc3VsdCwgJ2lkJyB8ICdwcm9maWxlSWQnIHwgJ2NvbXBsZXRlZEF0Jz4gJiB7XG4gICAgICBwcm9maWxlSWQ/OiBzdHJpbmc7XG4gICAgICBjb21wbGV0ZWRBdD86IHN0cmluZztcbiAgICB9XG4gICk6IFByb21pc2U8U2Vzc2lvblJlc3VsdD4ge1xuICAgIGNvbnN0IHJlY29yZDogU2Vzc2lvblJlc3VsdCA9IHtcbiAgICAgIC4uLmlucHV0LFxuICAgICAgaWQ6IG1ha2VJZCgnc2VzcycpLFxuICAgICAgcHJvZmlsZUlkOiBpbnB1dC5wcm9maWxlSWQgPz8gdGhpcy5zdGF0ZS5hY3RpdmVQcm9maWxlSWQsXG4gICAgICBjb21wbGV0ZWRBdDogaW5wdXQuY29tcGxldGVkQXQgPz8gbmV3IERhdGUoKS50b0lTT1N0cmluZygpLFxuICAgICAgbWlzdGFrZXM6IChpbnB1dC5taXN0YWtlcyA/PyBbXSkuc2xpY2UoMCwgMjApLFxuICAgIH07XG4gICAgdGhpcy5zdGF0ZS5zZXNzaW9ucy51bnNoaWZ0KHJlY29yZCk7XG4gICAgYXdhaXQgdGhpcy5wZXJzaXN0KCk7XG4gICAgcmV0dXJuIHN0cnVjdHVyZWRDbG9uZShyZWNvcmQpO1xuICB9XG5cbiAgZ2V0U2Vzc2lvbnNGb3JQcm9maWxlKHByb2ZpbGVJZCA9IHRoaXMuc3RhdGUuYWN0aXZlUHJvZmlsZUlkKTogU2Vzc2lvblJlc3VsdFtdIHtcbiAgICByZXR1cm4gdGhpcy5zdGF0ZS5zZXNzaW9uc1xuICAgICAgLmZpbHRlcigocykgPT4gcy5wcm9maWxlSWQgPT09IHByb2ZpbGVJZClcbiAgICAgIC5tYXAoKHMpID0+IHN0cnVjdHVyZWRDbG9uZShzKSk7XG4gIH1cblxuICBnZXRDb21wbGV0ZWRMZXNzb25JZHMocHJvZmlsZUlkID0gdGhpcy5zdGF0ZS5hY3RpdmVQcm9maWxlSWQpOiBTZXQ8c3RyaW5nPiB7XG4gICAgY29uc3QgaWRzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc3RhdGUuc2Vzc2lvbnMpIHtcbiAgICAgIGlmIChzLnByb2ZpbGVJZCA9PT0gcHJvZmlsZUlkICYmIHMubW9kZSA9PT0gJ2xlc3NvbicgJiYgcy5sZXNzb25JZCAmJiBzLnBhc3NlZCkge1xuICAgICAgICBpZHMuYWRkKHMubGVzc29uSWQpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gaWRzO1xuICB9XG5cbiAgZ2V0UHJvZmlsZVN0YXRzKHByb2ZpbGVJZCA9IHRoaXMuc3RhdGUuYWN0aXZlUHJvZmlsZUlkKTogUHJvZmlsZVN0YXRzIHtcbiAgICBjb25zdCBsaXN0ID0gdGhpcy5zdGF0ZS5zZXNzaW9ucy5maWx0ZXIoKHMpID0+IHMucHJvZmlsZUlkID09PSBwcm9maWxlSWQpO1xuICAgIGlmIChsaXN0Lmxlbmd0aCA9PT0gMCkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgdG90YWxUZXN0czogMCxcbiAgICAgICAgZXhhbUNvdW50OiAwLFxuICAgICAgICBwcmFjdGljZUNvdW50OiAwLFxuICAgICAgICBsZXNzb25Db3VudDogMCxcbiAgICAgICAgYXZlcmFnZVdwbTogMCxcbiAgICAgICAgYXZlcmFnZUFjY3VyYWN5OiAwLFxuICAgICAgICBiZXN0V3BtOiAwLFxuICAgICAgICB0b3RhbFdvcmRzVHlwZWQ6IDAsXG4gICAgICAgIHRvdGFsVGltZU1pbnV0ZXM6IDAsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGxldCB3cG1TdW0gPSAwO1xuICAgIGxldCBhY2NTdW0gPSAwO1xuICAgIGxldCBiZXN0V3BtID0gMDtcbiAgICBsZXQgdG90YWxXb3JkcyA9IDA7XG4gICAgbGV0IHRvdGFsU2Vjb25kcyA9IDA7XG4gICAgbGV0IGV4YW1Db3VudCA9IDA7XG4gICAgbGV0IHByYWN0aWNlQ291bnQgPSAwO1xuICAgIGxldCBsZXNzb25Db3VudCA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IHMgb2YgbGlzdCkge1xuICAgICAgd3BtU3VtICs9IHMud3BtO1xuICAgICAgYWNjU3VtICs9IHMuYWNjdXJhY3k7XG4gICAgICBpZiAocy53cG0gPiBiZXN0V3BtKSBiZXN0V3BtID0gcy53cG07XG4gICAgICB0b3RhbFdvcmRzICs9IHMudG90YWxUeXBlZFdvcmRzO1xuICAgICAgdG90YWxTZWNvbmRzICs9IHMuZWxhcHNlZFNlY29uZHM7XG4gICAgICBpZiAocy5tb2RlID09PSAnZXhhbScpIGV4YW1Db3VudCsrO1xuICAgICAgZWxzZSBpZiAocy5tb2RlID09PSAnbGVzc29uJykgbGVzc29uQ291bnQrKztcbiAgICAgIGVsc2UgcHJhY3RpY2VDb3VudCsrO1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICB0b3RhbFRlc3RzOiBsaXN0Lmxlbmd0aCxcbiAgICAgIGV4YW1Db3VudCxcbiAgICAgIHByYWN0aWNlQ291bnQsXG4gICAgICBsZXNzb25Db3VudCxcbiAgICAgIGF2ZXJhZ2VXcG06IE1hdGgucm91bmQoKHdwbVN1bSAvIGxpc3QubGVuZ3RoKSAqIDEwKSAvIDEwLFxuICAgICAgYXZlcmFnZUFjY3VyYWN5OiBNYXRoLnJvdW5kKChhY2NTdW0gLyBsaXN0Lmxlbmd0aCkgKiAxMCkgLyAxMCxcbiAgICAgIGJlc3RXcG06IE1hdGgucm91bmQoYmVzdFdwbSAqIDEwKSAvIDEwLFxuICAgICAgdG90YWxXb3Jkc1R5cGVkOiB0b3RhbFdvcmRzLFxuICAgICAgdG90YWxUaW1lTWludXRlczogTWF0aC5yb3VuZCgodG90YWxTZWNvbmRzIC8gNjApICogMTApIC8gMTAsXG4gICAgfTtcbiAgfVxuXG4gIGFzeW5jIGNsZWFyUHJvZmlsZUhpc3RvcnkocHJvZmlsZUlkID0gdGhpcy5zdGF0ZS5hY3RpdmVQcm9maWxlSWQpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0aGlzLnN0YXRlLnNlc3Npb25zID0gdGhpcy5zdGF0ZS5zZXNzaW9ucy5maWx0ZXIoKHMpID0+IHMucHJvZmlsZUlkICE9PSBwcm9maWxlSWQpO1xuICAgIGF3YWl0IHRoaXMucGVyc2lzdCgpO1xuICB9XG5cbiAgLy8gPT09PT09PT09PT09PT09PT09PT09IENVU1RPTSBQQVNTQUdFUyA9PT09PT09PT09PT09PT09PT09PT1cbiAgZ2V0Q3VzdG9tUGFzc2FnZXMoKTogUGFzc2FnZVtdIHtcbiAgICByZXR1cm4gdGhpcy5zdGF0ZS5jdXN0b21QYXNzYWdlcy5tYXAoKHApID0+IHN0cnVjdHVyZWRDbG9uZShwKSk7XG4gIH1cblxuICBhc3luYyBhZGRDdXN0b21QYXNzYWdlKGlucHV0OiB7XG4gICAgdGl0bGU6IHN0cmluZztcbiAgICBsYW5ndWFnZTogTGFuZ3VhZ2U7XG4gICAgZGlmZmljdWx0eTogRGlmZmljdWx0eTtcbiAgICBjYXRlZ29yeT86IHN0cmluZztcbiAgICB0ZXh0OiBzdHJpbmc7XG4gIH0pOiBQcm9taXNlPFBhc3NhZ2U+IHtcbiAgICBjb25zdCBjbGVhblRpdGxlID0gaW5wdXQudGl0bGUudHJpbSgpO1xuICAgIGNvbnN0IGNsZWFuVGV4dCA9IGlucHV0LnRleHQudHJpbSgpO1xuICAgIGlmICghY2xlYW5UaXRsZSB8fCBjbGVhblRleHQubGVuZ3RoIDwgMTApIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignUGFzc2FnZSByZXF1aXJlcyBhIHRpdGxlIGFuZCBhdCBsZWFzdCAxMCBjaGFyYWN0ZXJzIG9mIHRleHQuJyk7XG4gICAgfVxuICAgIGNvbnN0IGxldmVsTWFwOiBSZWNvcmQ8RGlmZmljdWx0eSwgUHJhY3RpY2VMZXZlbD4gPSB7XG4gICAgICBlYXN5OiAnYmVnaW5uZXInLFxuICAgICAgbWVkaXVtOiAnaW50ZXJtZWRpYXRlJyxcbiAgICAgIGRpZmZpY3VsdDogJ2FkdmFuY2VkJyxcbiAgICB9O1xuICAgIGNvbnN0IHBhc3NhZ2U6IFBhc3NhZ2UgPSB7XG4gICAgICBpZDogbWFrZUlkKCdjdXN0b20nKSxcbiAgICAgIHRpdGxlOiBjbGVhblRpdGxlLnNsaWNlKDAsIDgwKSxcbiAgICAgIGxhbmd1YWdlOiBpbnB1dC5sYW5ndWFnZSxcbiAgICAgIGRpZmZpY3VsdHk6IGlucHV0LmRpZmZpY3VsdHksXG4gICAgICBsZXZlbDogbGV2ZWxNYXBbaW5wdXQuZGlmZmljdWx0eV0sXG4gICAgICBjYXRlZ29yeTogaW5wdXQuY2F0ZWdvcnk/LnRyaW0oKSB8fCAnQ3VzdG9tJyxcbiAgICAgIHRleHQ6IGNsZWFuVGV4dCxcbiAgICAgIGlzQ3VzdG9tOiB0cnVlLFxuICAgICAgY3JlYXRlZEF0OiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gICAgfTtcbiAgICB0aGlzLnN0YXRlLmN1c3RvbVBhc3NhZ2VzLnVuc2hpZnQocGFzc2FnZSk7XG4gICAgYXdhaXQgdGhpcy5wZXJzaXN0KCk7XG4gICAgcmV0dXJuIHN0cnVjdHVyZWRDbG9uZShwYXNzYWdlKTtcbiAgfVxuXG4gIGFzeW5jIGRlbGV0ZUN1c3RvbVBhc3NhZ2UocGFzc2FnZUlkOiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0aGlzLnN0YXRlLmN1c3RvbVBhc3NhZ2VzID0gdGhpcy5zdGF0ZS5jdXN0b21QYXNzYWdlcy5maWx0ZXIoKHApID0+IHAuaWQgIT09IHBhc3NhZ2VJZCk7XG4gICAgYXdhaXQgdGhpcy5wZXJzaXN0KCk7XG4gIH1cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT0gQkFDS1VQICYgUkVTVE9SRSA9PT09PT09PT09PT09PT09PT09PT1cbiAgZXhwb3J0QmFja3VwSnNvbigpOiBzdHJpbmcge1xuICAgIHJldHVybiBKU09OLnN0cmluZ2lmeSh0aGlzLnN0YXRlLCBudWxsLCAyKTtcbiAgfVxuXG4gIGFzeW5jIGltcG9ydEJhY2t1cEpzb24oanNvblRleHQ6IHN0cmluZyk6IFByb21pc2U8RGF0YWJhc2VTbmFwc2hvdD4ge1xuICAgIGxldCBwYXJzZWQ6IHVua25vd247XG4gICAgdHJ5IHtcbiAgICAgIHBhcnNlZCA9IEpTT04ucGFyc2UoanNvblRleHQpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdJbnZhbGlkIEpTT04gYmFja3VwIGZpbGUuJyk7XG4gICAgfVxuICAgIGlmICghcGFyc2VkIHx8IHR5cGVvZiBwYXJzZWQgIT09ICdvYmplY3QnIHx8ICFBcnJheS5pc0FycmF5KChwYXJzZWQgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pLnByb2ZpbGVzKSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdCYWNrdXAgZmlsZSBpcyBtaXNzaW5nIHJlcXVpcmVkIFR5cGluZyBNYXN0ZXIgUHJvIGRhdGEuJyk7XG4gICAgfVxuICAgIHRoaXMuc3RhdGUgPSBoeWRyYXRlU25hcHNob3QocGFyc2VkKTtcbiAgICBhd2FpdCB0aGlzLnBlcnNpc3QoKTtcbiAgICByZXR1cm4gdGhpcy5nZXRTbmFwc2hvdCgpO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBTb3VuZE1hbmFnZXIge1xuICBwcml2YXRlIGF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgIGJnbVZvbHVtZTogMC4yMixcbiAgICBzZnhWb2x1bWU6IDAuNDUsXG4gICAgbXV0ZVN0b3JhZ2VLZXk6ICd0eXBpbmdfbWFzdGVyX3Byb19tdXRlZCcsXG4gIH0pO1xuICBwcml2YXRlIHNmeEVuYWJsZWQgPSB0cnVlO1xuICBwcml2YXRlIGFtYmllbnRFbmFibGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtTG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgdW5sb2NrZWQgPSBmYWxzZTtcblxuICBhc3luYyBpbml0KCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgICBhbWJpZW50OiAnYXNzZXRzL2F1ZGlvL2ZvY3VzX2FtYmllbnQubXAzJyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5iZ21Mb2FkZWQgPSByZXMubG9hZGVkLmluY2x1ZGVzKCdhbWJpZW50Jyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICB0aGlzLmJnbUxvYWRlZCA9IGZhbHNlO1xuICAgIH1cbiAgfVxuXG4gIHVubG9jaygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy51bmxvY2tlZCkgcmV0dXJuO1xuICAgIHRoaXMudW5sb2NrZWQgPSB0cnVlO1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKHRoaXMuYW1iaWVudEVuYWJsZWQgJiYgdGhpcy5iZ21Mb2FkZWQpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYW1iaWVudCcsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjIyLCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBzZXRTZnhFbmFibGVkKGVuYWJsZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnNmeEVuYWJsZWQgPSBlbmFibGVkO1xuICB9XG5cbiAgc2V0QW1iaWVudEVuYWJsZWQoZW5hYmxlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYW1iaWVudEVuYWJsZWQgPSBlbmFibGVkO1xuICAgIGlmICghdGhpcy51bmxvY2tlZCkgcmV0dXJuO1xuICAgIGlmIChlbmFibGVkICYmIHRoaXMuYmdtTG9hZGVkKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2FtYmllbnQnLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4yMiwgZmFkZU1zOiA1MDAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYXVkaW8uc3RvcEJnbSg0MDApO1xuICAgIH1cbiAgfVxuXG4gIHBsYXlLZXlDbGljayhpc1NwYWNlID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2Z4RW5hYmxlZCkgcmV0dXJuO1xuICAgIHRoaXMudW5sb2NrKCk7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5hdWRpby5jb250ZXh0O1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMuYXVkaW8uc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhYnVzKSByZXR1cm47XG5cbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcblxuICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBjb25zdCBiYXNlRnJlcSA9IGlzU3BhY2UgPyAxOTAgOiAzMjAgKyBNYXRoLnJhbmRvbSgpICogNDU7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShiYXNlRnJlcSwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoOTUsIG5vdyArIDAuMDMyKTtcblxuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE2LCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjAzNSk7XG5cbiAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICBnYWluLmNvbm5lY3QoYnVzKTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjA0KTtcbiAgfVxuXG4gIHBsYXlFcnJvcigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2Z4RW5hYmxlZCkgcmV0dXJuO1xuICAgIHRoaXMudW5sb2NrKCk7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5hdWRpby5jb250ZXh0O1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMuYXVkaW8uc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhYnVzKSByZXR1cm47XG5cbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcblxuICAgIG9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE2NSwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMTEwLCBub3cgKyAwLjA5KTtcblxuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjEyLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjEpO1xuXG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4xMSk7XG4gIH1cblxuICBwbGF5Q29tcGxldGUoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNmeEVuYWJsZWQpIHJldHVybjtcbiAgICB0aGlzLnVubG9jaygpO1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuYXVkaW8uY29udGV4dDtcbiAgICBjb25zdCBidXMgPSB0aGlzLmF1ZGlvLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIWJ1cykgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm90ZXMgPSBbNTIzLjI1LCA2NTkuMjUsIDc4My45OSwgMTA0Ni41XTtcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgbm90ZXMuZm9yRWFjaCgoZnJlcSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCBzdGFydCA9IG5vdyArIGlkeCAqIDAuMDc1O1xuICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHN0YXJ0KTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgc3RhcnQpO1xuICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMTYsIHN0YXJ0ICsgMC4wMik7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgc3RhcnQgKyAwLjI4KTtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJ1cyk7XG4gICAgICBvc2Muc3RhcnQoc3RhcnQpO1xuICAgICAgb3NjLnN0b3Aoc3RhcnQgKyAwLjMpO1xuICAgIH0pO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgU2Vzc2lvblJlc3VsdCwgVGhlbWVNb2RlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG4vKipcbiAqIERyYXdzIGEgY3Jpc3AgSGlEUEkgV1BNICYgQWNjdXJhY3kgcHJvZ3Jlc3MgY2hhcnQgb250byBhIDxjYW52YXM+LlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVyUHJvZ3Jlc3NDaGFydChcbiAgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCxcbiAgc2Vzc2lvbnM6IFNlc3Npb25SZXN1bHRbXSxcbiAgdGhlbWU6IFRoZW1lTW9kZVxuKTogdm9pZCB7XG4gIGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpO1xuICBpZiAoIWN0eCkgcmV0dXJuO1xuXG4gIGNvbnN0IHJlY3QgPSBjYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gIGNvbnN0IGNzc1dpZHRoID0gTWF0aC5tYXgoMjgwLCBNYXRoLmZsb29yKHJlY3Qud2lkdGggfHwgNTYwKSk7XG4gIGNvbnN0IGNzc0hlaWdodCA9IE1hdGgubWF4KDE2MCwgTWF0aC5mbG9vcihyZWN0LmhlaWdodCB8fCAyMjApKTtcbiAgY29uc3QgZHByID0gTWF0aC5taW4od2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMSwgMik7XG5cbiAgY2FudmFzLndpZHRoID0gTWF0aC5mbG9vcihjc3NXaWR0aCAqIGRwcik7XG4gIGNhbnZhcy5oZWlnaHQgPSBNYXRoLmZsb29yKGNzc0hlaWdodCAqIGRwcik7XG4gIGN0eC5zZXRUcmFuc2Zvcm0oZHByLCAwLCAwLCBkcHIsIDAsIDApO1xuXG4gIGNvbnN0IGlzRGFyayA9IHRoZW1lID09PSAnZGFyayc7XG4gIGNvbnN0IGJnID0gaXNEYXJrID8gJyMxMTE4MjcnIDogJyNmZmZmZmYnO1xuICBjb25zdCBncmlkQ29sb3IgPSBpc0RhcmsgPyAncmdiYSgxNDgsIDE2MywgMTg0LCAwLjE0KScgOiAncmdiYSgxNSwgMjMsIDQyLCAwLjA4KSc7XG4gIGNvbnN0IGxhYmVsQ29sb3IgPSBpc0RhcmsgPyAnIzk0YTNiOCcgOiAnIzY0NzQ4Yic7XG4gIGNvbnN0IHdwbUNvbG9yID0gJyMzYjgyZjYnO1xuICBjb25zdCBhY2NDb2xvciA9ICcjMTBiOTgxJztcblxuICBjdHguZmlsbFN0eWxlID0gYmc7XG4gIGN0eC5maWxsUmVjdCgwLCAwLCBjc3NXaWR0aCwgY3NzSGVpZ2h0KTtcblxuICBjb25zdCByZWNlbnQgPSBbLi4uc2Vzc2lvbnNdLnJldmVyc2UoKS5zbGljZSgtMTUpO1xuICBjb25zdCBwYWRMID0gNDI7XG4gIGNvbnN0IHBhZFIgPSA0MjtcbiAgY29uc3QgcGFkVCA9IDI2O1xuICBjb25zdCBwYWRCID0gMjg7XG4gIGNvbnN0IGNoYXJ0VyA9IGNzc1dpZHRoIC0gcGFkTCAtIHBhZFI7XG4gIGNvbnN0IGNoYXJ0SCA9IGNzc0hlaWdodCAtIHBhZFQgLSBwYWRCO1xuXG4gIGlmIChyZWNlbnQubGVuZ3RoID09PSAwKSB7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGxhYmVsQ29sb3I7XG4gICAgY3R4LmZvbnQgPSAnMTNweCBcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2UnO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgY3R4LmZpbGxUZXh0KCdDb21wbGV0ZSBhIHByYWN0aWNlLCBsZXNzb24sIG9yIGV4YW0gdG8gc2VlIHlvdXIgcHJvZ3Jlc3MgY3VydmUnLCBjc3NXaWR0aCAvIDIsIGNzc0hlaWdodCAvIDIpO1xuICAgIHJldHVybjtcbiAgfVxuXG4gIGNvbnN0IG1heFdwbSA9IE1hdGgubWF4KDQwLCBNYXRoLmNlaWwoKE1hdGgubWF4KC4uLnJlY2VudC5tYXAoKHMpID0+IHMud3BtKSkgKyAxMCkgLyAxMCkgKiAxMCk7XG5cbiAgLy8gSG9yaXpvbnRhbCBncmlkIGxpbmVzXG4gIGN0eC5zdHJva2VTdHlsZSA9IGdyaWRDb2xvcjtcbiAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gIGN0eC5mb250ID0gJzExcHggXCJTcGFjZU1vbm9cIiwgbW9ub3NwYWNlJztcbiAgY29uc3Qgc3RlcHMgPSA0O1xuICBmb3IgKGxldCBpID0gMDsgaSA8PSBzdGVwczsgaSsrKSB7XG4gICAgY29uc3QgeSA9IHBhZFQgKyAoY2hhcnRIICogaSkgLyBzdGVwcztcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyhwYWRMLCB5KTtcbiAgICBjdHgubGluZVRvKHBhZEwgKyBjaGFydFcsIHkpO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIGNvbnN0IHdwbVZhbCA9IE1hdGgucm91bmQobWF4V3BtIC0gKG1heFdwbSAqIGkpIC8gc3RlcHMpO1xuICAgIGN0eC5maWxsU3R5bGUgPSBsYWJlbENvbG9yO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAncmlnaHQnO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcbiAgICBjdHguZmlsbFRleHQoYCR7d3BtVmFsfWAsIHBhZEwgLSA4LCB5KTtcblxuICAgIGNvbnN0IGFjY1ZhbCA9IE1hdGgucm91bmQoMTAwIC0gKDEwMCAqIGkpIC8gc3RlcHMpO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnbGVmdCc7XG4gICAgY3R4LmZpbGxUZXh0KGAke2FjY1ZhbH0lYCwgcGFkTCArIGNoYXJ0VyArIDYsIHkpO1xuICB9XG5cbiAgY29uc3QgZ2V0WCA9IChpZHg6IG51bWJlcik6IG51bWJlciA9PlxuICAgIHJlY2VudC5sZW5ndGggPT09IDFcbiAgICAgID8gcGFkTCArIGNoYXJ0VyAvIDJcbiAgICAgIDogcGFkTCArIChjaGFydFcgKiBpZHgpIC8gKHJlY2VudC5sZW5ndGggLSAxKTtcblxuICAvLyBXUE0gYXJlYSBmaWxsXG4gIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlTGluZWFyR3JhZGllbnQoMCwgcGFkVCwgMCwgcGFkVCArIGNoYXJ0SCk7XG4gIGdyYWQuYWRkQ29sb3JTdG9wKDAsIGlzRGFyayA/ICdyZ2JhKDU5LCAxMzAsIDI0NiwgMC4zMCknIDogJ3JnYmEoNTksIDEzMCwgMjQ2LCAwLjIwKScpO1xuICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSg1OSwgMTMwLCAyNDYsIDAuMCknKTtcblxuICBjdHguYmVnaW5QYXRoKCk7XG4gIHJlY2VudC5mb3JFYWNoKChzLCBpZHgpID0+IHtcbiAgICBjb25zdCB4ID0gZ2V0WChpZHgpO1xuICAgIGNvbnN0IHkgPSBwYWRUICsgY2hhcnRIIC0gKHMud3BtIC8gbWF4V3BtKSAqIGNoYXJ0SDtcbiAgICBpZiAoaWR4ID09PSAwKSBjdHgubW92ZVRvKHgsIHkpO1xuICAgIGVsc2UgY3R4LmxpbmVUbyh4LCB5KTtcbiAgfSk7XG4gIGN0eC5saW5lVG8oZ2V0WChyZWNlbnQubGVuZ3RoIC0gMSksIHBhZFQgKyBjaGFydEgpO1xuICBjdHgubGluZVRvKGdldFgoMCksIHBhZFQgKyBjaGFydEgpO1xuICBjdHguY2xvc2VQYXRoKCk7XG4gIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICBjdHguZmlsbCgpO1xuXG4gIC8vIFdQTSBsaW5lXG4gIGN0eC5iZWdpblBhdGgoKTtcbiAgY3R4LnN0cm9rZVN0eWxlID0gd3BtQ29sb3I7XG4gIGN0eC5saW5lV2lkdGggPSAyLjU7XG4gIHJlY2VudC5mb3JFYWNoKChzLCBpZHgpID0+IHtcbiAgICBjb25zdCB4ID0gZ2V0WChpZHgpO1xuICAgIGNvbnN0IHkgPSBwYWRUICsgY2hhcnRIIC0gKHMud3BtIC8gbWF4V3BtKSAqIGNoYXJ0SDtcbiAgICBpZiAoaWR4ID09PSAwKSBjdHgubW92ZVRvKHgsIHkpO1xuICAgIGVsc2UgY3R4LmxpbmVUbyh4LCB5KTtcbiAgfSk7XG4gIGN0eC5zdHJva2UoKTtcblxuICAvLyBBY2N1cmFjeSBkYXNoZWQgbGluZVxuICBjdHguYmVnaW5QYXRoKCk7XG4gIGN0eC5zdHJva2VTdHlsZSA9IGFjY0NvbG9yO1xuICBjdHgubGluZVdpZHRoID0gMjtcbiAgY3R4LnNldExpbmVEYXNoKFs1LCA0XSk7XG4gIHJlY2VudC5mb3JFYWNoKChzLCBpZHgpID0+IHtcbiAgICBjb25zdCB4ID0gZ2V0WChpZHgpO1xuICAgIGNvbnN0IHkgPSBwYWRUICsgY2hhcnRIIC0gKE1hdGgubWluKDEwMCwgTWF0aC5tYXgoMCwgcy5hY2N1cmFjeSkpIC8gMTAwKSAqIGNoYXJ0SDtcbiAgICBpZiAoaWR4ID09PSAwKSBjdHgubW92ZVRvKHgsIHkpO1xuICAgIGVsc2UgY3R4LmxpbmVUbyh4LCB5KTtcbiAgfSk7XG4gIGN0eC5zdHJva2UoKTtcbiAgY3R4LnNldExpbmVEYXNoKFtdKTtcblxuICAvLyBQb2ludHMgJiBYLWF4aXMgbGFiZWxzXG4gIHJlY2VudC5mb3JFYWNoKChzLCBpZHgpID0+IHtcbiAgICBjb25zdCB4ID0gZ2V0WChpZHgpO1xuICAgIGNvbnN0IHlXcG0gPSBwYWRUICsgY2hhcnRIIC0gKHMud3BtIC8gbWF4V3BtKSAqIGNoYXJ0SDtcbiAgICBjb25zdCB5QWNjID0gcGFkVCArIGNoYXJ0SCAtIChNYXRoLm1pbigxMDAsIE1hdGgubWF4KDAsIHMuYWNjdXJhY3kpKSAvIDEwMCkgKiBjaGFydEg7XG5cbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IHdwbUNvbG9yO1xuICAgIGN0eC5hcmMoeCwgeVdwbSwgMy41LCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGwoKTtcblxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguZmlsbFN0eWxlID0gYWNjQ29sb3I7XG4gICAgY3R4LmFyYyh4LCB5QWNjLCAzLCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGwoKTtcblxuICAgIGlmIChyZWNlbnQubGVuZ3RoIDw9IDEwIHx8IGlkeCAlIDIgPT09IDAgfHwgaWR4ID09PSByZWNlbnQubGVuZ3RoIC0gMSkge1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGxhYmVsQ29sb3I7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ3RvcCc7XG4gICAgICBjdHguZmlsbFRleHQoYCMke2lkeCArIDF9YCwgeCwgcGFkVCArIGNoYXJ0SCArIDgpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gTGVnZW5kIHRvcC1sZWZ0XG4gIGN0eC5mb250ID0gJ2JvbGQgMTFweCBcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2UnO1xuICBjdHgudGV4dEJhc2VsaW5lID0gJ3RvcCc7XG4gIGN0eC50ZXh0QWxpZ24gPSAnbGVmdCc7XG4gIGN0eC5maWxsU3R5bGUgPSB3cG1Db2xvcjtcbiAgY3R4LmZpbGxUZXh0KCdcdTI1Q0YgV1BNIChMZWZ0KScsIHBhZEwsIDYpO1xuICBjdHguZmlsbFN0eWxlID0gYWNjQ29sb3I7XG4gIGN0eC5maWxsVGV4dCgnLS0tIEFjY3VyYWN5ICUgKFJpZ2h0KScsIHBhZEwgKyAxMDgsIDYpO1xufVxuIiwgImltcG9ydCB7IElOU0NSSVBUX0tFWV9NQVAgfSBmcm9tICcuLi9lbmdpbmUvZGV2YW5hZ2FyaSc7XG5pbXBvcnQgdHlwZSB7IExhbmd1YWdlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgS2V5U3BlYyB7XG4gIGNvZGU6IHN0cmluZztcbiAgbGFiZWw6IHN0cmluZztcbiAgc2hpZnQ/OiBzdHJpbmc7XG4gIGZpbmdlcjogJ2xwJyB8ICdscicgfCAnbG0nIHwgJ2xpJyB8ICdyaScgfCAncm0nIHwgJ3JyJyB8ICdycCcgfCAndGgnO1xuICB3aWRlPzogc3RyaW5nO1xufVxuXG5jb25zdCBLRVlfUk9XUzogS2V5U3BlY1tdW10gPSBbXG4gIFtcbiAgICB7IGNvZGU6ICcxJywgbGFiZWw6ICcxJywgc2hpZnQ6ICchJywgZmluZ2VyOiAnbHAnIH0sXG4gICAgeyBjb2RlOiAnMicsIGxhYmVsOiAnMicsIHNoaWZ0OiAnQCcsIGZpbmdlcjogJ2xyJyB9LFxuICAgIHsgY29kZTogJzMnLCBsYWJlbDogJzMnLCBzaGlmdDogJyMnLCBmaW5nZXI6ICdsbScgfSxcbiAgICB7IGNvZGU6ICc0JywgbGFiZWw6ICc0Jywgc2hpZnQ6ICckJywgZmluZ2VyOiAnbGknIH0sXG4gICAgeyBjb2RlOiAnNScsIGxhYmVsOiAnNScsIHNoaWZ0OiAnJScsIGZpbmdlcjogJ2xpJyB9LFxuICAgIHsgY29kZTogJzYnLCBsYWJlbDogJzYnLCBzaGlmdDogJ14nLCBmaW5nZXI6ICdyaScgfSxcbiAgICB7IGNvZGU6ICc3JywgbGFiZWw6ICc3Jywgc2hpZnQ6ICcmJywgZmluZ2VyOiAncmknIH0sXG4gICAgeyBjb2RlOiAnOCcsIGxhYmVsOiAnOCcsIHNoaWZ0OiAnKicsIGZpbmdlcjogJ3JtJyB9LFxuICAgIHsgY29kZTogJzknLCBsYWJlbDogJzknLCBzaGlmdDogJygnLCBmaW5nZXI6ICdycicgfSxcbiAgICB7IGNvZGU6ICcwJywgbGFiZWw6ICcwJywgc2hpZnQ6ICcpJywgZmluZ2VyOiAncnAnIH0sXG4gICAgeyBjb2RlOiAnLScsIGxhYmVsOiAnLScsIHNoaWZ0OiAnXycsIGZpbmdlcjogJ3JwJyB9LFxuICAgIHsgY29kZTogJz0nLCBsYWJlbDogJz0nLCBzaGlmdDogJysnLCBmaW5nZXI6ICdycCcgfSxcbiAgXSxcbiAgW1xuICAgIHsgY29kZTogJ3EnLCBsYWJlbDogJ1EnLCBmaW5nZXI6ICdscCcgfSxcbiAgICB7IGNvZGU6ICd3JywgbGFiZWw6ICdXJywgZmluZ2VyOiAnbHInIH0sXG4gICAgeyBjb2RlOiAnZScsIGxhYmVsOiAnRScsIGZpbmdlcjogJ2xtJyB9LFxuICAgIHsgY29kZTogJ3InLCBsYWJlbDogJ1InLCBmaW5nZXI6ICdsaScgfSxcbiAgICB7IGNvZGU6ICd0JywgbGFiZWw6ICdUJywgZmluZ2VyOiAnbGknIH0sXG4gICAgeyBjb2RlOiAneScsIGxhYmVsOiAnWScsIGZpbmdlcjogJ3JpJyB9LFxuICAgIHsgY29kZTogJ3UnLCBsYWJlbDogJ1UnLCBmaW5nZXI6ICdyaScgfSxcbiAgICB7IGNvZGU6ICdpJywgbGFiZWw6ICdJJywgZmluZ2VyOiAncm0nIH0sXG4gICAgeyBjb2RlOiAnbycsIGxhYmVsOiAnTycsIGZpbmdlcjogJ3JyJyB9LFxuICAgIHsgY29kZTogJ3AnLCBsYWJlbDogJ1AnLCBmaW5nZXI6ICdycCcgfSxcbiAgICB7IGNvZGU6ICdbJywgbGFiZWw6ICdbJywgc2hpZnQ6ICd7JywgZmluZ2VyOiAncnAnIH0sXG4gICAgeyBjb2RlOiAnXScsIGxhYmVsOiAnXScsIHNoaWZ0OiAnfScsIGZpbmdlcjogJ3JwJyB9LFxuICBdLFxuICBbXG4gICAgeyBjb2RlOiAnYScsIGxhYmVsOiAnQScsIGZpbmdlcjogJ2xwJyB9LFxuICAgIHsgY29kZTogJ3MnLCBsYWJlbDogJ1MnLCBmaW5nZXI6ICdscicgfSxcbiAgICB7IGNvZGU6ICdkJywgbGFiZWw6ICdEJywgZmluZ2VyOiAnbG0nIH0sXG4gICAgeyBjb2RlOiAnZicsIGxhYmVsOiAnRicsIGZpbmdlcjogJ2xpJyB9LFxuICAgIHsgY29kZTogJ2cnLCBsYWJlbDogJ0cnLCBmaW5nZXI6ICdsaScgfSxcbiAgICB7IGNvZGU6ICdoJywgbGFiZWw6ICdIJywgZmluZ2VyOiAncmknIH0sXG4gICAgeyBjb2RlOiAnaicsIGxhYmVsOiAnSicsIGZpbmdlcjogJ3JpJyB9LFxuICAgIHsgY29kZTogJ2snLCBsYWJlbDogJ0snLCBmaW5nZXI6ICdybScgfSxcbiAgICB7IGNvZGU6ICdsJywgbGFiZWw6ICdMJywgZmluZ2VyOiAncnInIH0sXG4gICAgeyBjb2RlOiAnOycsIGxhYmVsOiAnOycsIHNoaWZ0OiAnOicsIGZpbmdlcjogJ3JwJyB9LFxuICAgIHsgY29kZTogXCInXCIsIGxhYmVsOiBcIidcIiwgc2hpZnQ6ICdcIicsIGZpbmdlcjogJ3JwJyB9LFxuICBdLFxuICBbXG4gICAgeyBjb2RlOiAneicsIGxhYmVsOiAnWicsIGZpbmdlcjogJ2xwJyB9LFxuICAgIHsgY29kZTogJ3gnLCBsYWJlbDogJ1gnLCBmaW5nZXI6ICdscicgfSxcbiAgICB7IGNvZGU6ICdjJywgbGFiZWw6ICdDJywgZmluZ2VyOiAnbG0nIH0sXG4gICAgeyBjb2RlOiAndicsIGxhYmVsOiAnVicsIGZpbmdlcjogJ2xpJyB9LFxuICAgIHsgY29kZTogJ2InLCBsYWJlbDogJ0InLCBmaW5nZXI6ICdsaScgfSxcbiAgICB7IGNvZGU6ICduJywgbGFiZWw6ICdOJywgZmluZ2VyOiAncmknIH0sXG4gICAgeyBjb2RlOiAnbScsIGxhYmVsOiAnTScsIGZpbmdlcjogJ3JpJyB9LFxuICAgIHsgY29kZTogJywnLCBsYWJlbDogJywnLCBzaGlmdDogJzwnLCBmaW5nZXI6ICdybScgfSxcbiAgICB7IGNvZGU6ICcuJywgbGFiZWw6ICcuJywgc2hpZnQ6ICc+JywgZmluZ2VyOiAncnInIH0sXG4gICAgeyBjb2RlOiAnLycsIGxhYmVsOiAnLycsIHNoaWZ0OiAnPycsIGZpbmdlcjogJ3JwJyB9LFxuICBdLFxuICBbeyBjb2RlOiAnICcsIGxhYmVsOiAnU1BBQ0UnLCBmaW5nZXI6ICd0aCcsIHdpZGU6ICdzcGFjZScgfV0sXG5dO1xuXG5jb25zdCBGSU5HRVJfTkFNRVM6IFJlY29yZDxLZXlTcGVjWydmaW5nZXInXSwgc3RyaW5nPiA9IHtcbiAgbHA6ICdMZWZ0IFBpbmt5JyxcbiAgbHI6ICdMZWZ0IFJpbmcnLFxuICBsbTogJ0xlZnQgTWlkZGxlJyxcbiAgbGk6ICdMZWZ0IEluZGV4JyxcbiAgcmk6ICdSaWdodCBJbmRleCcsXG4gIHJtOiAnUmlnaHQgTWlkZGxlJyxcbiAgcnI6ICdSaWdodCBSaW5nJyxcbiAgcnA6ICdSaWdodCBQaW5reScsXG4gIHRoOiAnRWl0aGVyIFRodW1iJyxcbn07XG5cbmZ1bmN0aW9uIGZpbmRLZXlGb3JFeHBlY3RlZENoYXIoZXhwZWN0ZWRDaGFyOiBzdHJpbmcsIGxhbmd1YWdlOiBMYW5ndWFnZSk6IEtleVNwZWMgfCBudWxsIHtcbiAgaWYgKCFleHBlY3RlZENoYXIpIHJldHVybiBudWxsO1xuICBpZiAoZXhwZWN0ZWRDaGFyID09PSAnICcpIHtcbiAgICByZXR1cm4gS0VZX1JPV1NbNF1bMF07XG4gIH1cblxuICAvLyBGb3IgRGV2YW5hZ2FyaSBjaGFyYWN0ZXJzLCBtYXRjaCBmaXJzdCBjb2RlIHBvaW50IGFnYWluc3QgSW5TY3JpcHQgbWFwXG4gIGlmIChsYW5ndWFnZSAhPT0gJ2VuZ2xpc2gnKSB7XG4gICAgY29uc3QgZmlyc3RVbml0ID0gQXJyYXkuZnJvbShleHBlY3RlZENoYXIpWzBdO1xuICAgIGZvciAoY29uc3QgW2xhdGluS2V5LCBkZXZDaGFyXSBvZiBPYmplY3QuZW50cmllcyhJTlNDUklQVF9LRVlfTUFQKSkge1xuICAgICAgaWYgKGRldkNoYXIgPT09IGZpcnN0VW5pdCkge1xuICAgICAgICBjb25zdCBsb3dlciA9IGxhdGluS2V5LnRvTG93ZXJDYXNlKCk7XG4gICAgICAgIGZvciAoY29uc3Qgcm93IG9mIEtFWV9ST1dTKSB7XG4gICAgICAgICAgZm9yIChjb25zdCBrIG9mIHJvdykge1xuICAgICAgICAgICAgaWYgKGsuY29kZSA9PT0gbG93ZXIpIHJldHVybiBrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGxvd2VyID0gZXhwZWN0ZWRDaGFyLnRvTG93ZXJDYXNlKCk7XG4gIGZvciAoY29uc3Qgcm93IG9mIEtFWV9ST1dTKSB7XG4gICAgZm9yIChjb25zdCBrIG9mIHJvdykge1xuICAgICAgaWYgKGsuY29kZSA9PT0gbG93ZXIgfHwgay5zaGlmdCA9PT0gZXhwZWN0ZWRDaGFyKSB7XG4gICAgICAgIHJldHVybiBrO1xuICAgICAgfVxuICAgIH1cbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlbmRlclZpc3VhbEtleWJvYXJkKFxuICBjb250YWluZXI6IEhUTUxFbGVtZW50LFxuICBleHBlY3RlZENoYXI6IHN0cmluZyxcbiAgbGFuZ3VhZ2U6IExhbmd1YWdlLFxuICBzaG93RGV2YW5hZ2FyaUxlZ2VuZDogYm9vbGVhblxuKTogdm9pZCB7XG4gIGNvbnN0IGFjdGl2ZUtleSA9IGZpbmRLZXlGb3JFeHBlY3RlZENoYXIoZXhwZWN0ZWRDaGFyLCBsYW5ndWFnZSk7XG4gIGNvbnN0IGZpbmdlclRleHQgPSBhY3RpdmVLZXlcbiAgICA/IGBOZXh0OiBcIiR7ZXhwZWN0ZWRDaGFyID09PSAnICcgPyAnU3BhY2UnIDogZXhwZWN0ZWRDaGFyfVwiIFx1MjAxNCAke0ZJTkdFUl9OQU1FU1thY3RpdmVLZXkuZmluZ2VyXX1gXG4gICAgOiAnUmVzdCBmaW5nZXJzIG9uIEEgUyBEIEYgIHwgIEogSyBMIDsnO1xuXG4gIGNvbnN0IHJvd3NIdG1sID0gS0VZX1JPV1MubWFwKChyb3cpID0+IHtcbiAgICBjb25zdCBrZXlzSHRtbCA9IHJvd1xuICAgICAgLm1hcCgoaykgPT4ge1xuICAgICAgICBjb25zdCBpc0FjdGl2ZSA9IGFjdGl2ZUtleT8uY29kZSA9PT0gay5jb2RlO1xuICAgICAgICBjb25zdCBpc0hvbWUgPSBrLmNvZGUgPT09ICdmJyB8fCBrLmNvZGUgPT09ICdqJztcbiAgICAgICAgY29uc3QgZGV2TGFiZWwgPSBzaG93RGV2YW5hZ2FyaUxlZ2VuZCA/IElOU0NSSVBUX0tFWV9NQVBbay5jb2RlXSA/PyAnJyA6ICcnO1xuICAgICAgICByZXR1cm4gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2ay1rZXkgZmluZ2VyLSR7ay5maW5nZXJ9ICR7ay53aWRlID8gJ3ZrLScgKyBrLndpZGUgOiAnJ30gJHtpc0FjdGl2ZSA/ICd2ay1hY3RpdmUnIDogJyd9ICR7aXNIb21lID8gJ3ZrLWhvbWUnIDogJyd9XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInZrLW1haW5cIj4ke2subGFiZWx9PC9zcGFuPlxuICAgICAgICAgICAgJHtkZXZMYWJlbCA/IGA8c3BhbiBjbGFzcz1cInZrLXN1YlwiPiR7ZGV2TGFiZWx9PC9zcGFuPmAgOiAnJ31cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG4gICAgcmV0dXJuIGA8ZGl2IGNsYXNzPVwidmstcm93XCI+JHtrZXlzSHRtbH08L2Rpdj5gO1xuICB9KS5qb2luKCcnKTtcblxuICBjb250YWluZXIuaW5uZXJIVE1MID0gYFxuICAgIDxkaXYgY2xhc3M9XCJ2ay1oZWFkZXJcIj5cbiAgICAgIDxzcGFuIGNsYXNzPVwidmstaGludFwiPiR7ZmluZ2VyVGV4dH08L3NwYW4+XG4gICAgICA8ZGl2IGNsYXNzPVwidmstbGVnZW5kXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidmstZG90IGZpbmdlci1scFwiPlBpbmt5PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInZrLWRvdCBmaW5nZXItbHJcIj5SaW5nPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInZrLWRvdCBmaW5nZXItbG1cIj5NaWRkbGU8L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidmstZG90IGZpbmdlci1saVwiPkluZGV4PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInZrLWRvdCBmaW5nZXItdGhcIj5UaHVtYjwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICAgIDxkaXYgY2xhc3M9XCJ2ay1ib2FyZFwiPiR7cm93c0h0bWx9PC9kaXY+XG4gIGA7XG59XG4iLCAiaW1wb3J0IHsgQlVJTFRJTl9QQVNTQUdFUyB9IGZyb20gJy4vZGF0YS9wYXNzYWdlcyc7XG5pbXBvcnQgeyBCVUlMVElOX0xFU1NPTlMgfSBmcm9tICcuL2RhdGEvbGVzc29ucyc7XG5pbXBvcnQge1xuICBjb21wdXRlVHlwaW5nTWV0cmljcyxcbiAgZXZhbHVhdGVUeXBpbmcsXG4gIFNlc3Npb25UaW1lcixcbiAgc3BsaXRHcmFwaGVtZXMsXG59IGZyb20gJy4vZW5naW5lL3R5cGluZ0VuZ2luZSc7XG5pbXBvcnQgeyBtYXBLZXlUb0RldmFuYWdhcmkgfSBmcm9tICcuL2VuZ2luZS9kZXZhbmFnYXJpJztcbmltcG9ydCB7IFR5cGluZ0RhdGFiYXNlIH0gZnJvbSAnLi9zdG9yYWdlL2RhdGFiYXNlJztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4vYXVkaW8vc291bmRNYW5hZ2VyJztcbmltcG9ydCB7IHJlbmRlclByb2dyZXNzQ2hhcnQgfSBmcm9tICcuL3VpL2NoYXJ0cyc7XG5pbXBvcnQgeyByZW5kZXJWaXN1YWxLZXlib2FyZCB9IGZyb20gJy4vdWkva2V5Ym9hcmQnO1xuaW1wb3J0IHR5cGUge1xuICBEaWZmaWN1bHR5LFxuICBMYW5ndWFnZSxcbiAgTGVzc29uLFxuICBOYXZWaWV3LFxuICBQYXNzYWdlLFxuICBQcmFjdGljZUxldmVsLFxuICBTZXNzaW9uUmVzdWx0LFxufSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gZXNjYXBlSHRtbCh0ZXh0OiBzdHJpbmcpOiBzdHJpbmcge1xuICByZXR1cm4gdGV4dFxuICAgIC5yZXBsYWNlKC8mL2csICcmYW1wOycpXG4gICAgLnJlcGxhY2UoLzwvZywgJyZsdDsnKVxuICAgIC5yZXBsYWNlKC8+L2csICcmZ3Q7JylcbiAgICAucmVwbGFjZSgvXCIvZywgJyZxdW90OycpO1xufVxuXG5mdW5jdGlvbiBmb3JtYXREYXRlU2hvcnQoaXNvOiBzdHJpbmcpOiBzdHJpbmcge1xuICB0cnkge1xuICAgIGNvbnN0IGQgPSBuZXcgRGF0ZShpc28pO1xuICAgIHJldHVybiBkLnRvTG9jYWxlRGF0ZVN0cmluZygnZW4tSU4nLCB7XG4gICAgICBkYXk6ICcyLWRpZ2l0JyxcbiAgICAgIG1vbnRoOiAnc2hvcnQnLFxuICAgICAgaG91cjogJzItZGlnaXQnLFxuICAgICAgbWludXRlOiAnMi1kaWdpdCcsXG4gICAgfSk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBpc287XG4gIH1cbn1cblxuZnVuY3Rpb24gbGFuZ0xhYmVsKGxhbmc6IExhbmd1YWdlKTogc3RyaW5nIHtcbiAgaWYgKGxhbmcgPT09ICdoaW5kaScpIHJldHVybiAnXHUwOTM5XHUwOTNGXHUwOTI4XHUwOTREXHUwOTI2XHUwOTQwIChIaW5kaSknO1xuICBpZiAobGFuZyA9PT0gJ21hcmF0aGknKSByZXR1cm4gJ1x1MDkyRVx1MDkzMFx1MDkzRVx1MDkyMFx1MDk0MCAoTWFyYXRoaSknO1xuICByZXR1cm4gJ0VuZ2xpc2ggKElOKSc7XG59XG5cbmZ1bmN0aW9uIGxldmVsVG9EaWZmaWN1bHR5KGxldmVsOiBQcmFjdGljZUxldmVsKTogRGlmZmljdWx0eSB7XG4gIGlmIChsZXZlbCA9PT0gJ2JlZ2lubmVyJykgcmV0dXJuICdlYXN5JztcbiAgaWYgKGxldmVsID09PSAnYWR2YW5jZWQnKSByZXR1cm4gJ2RpZmZpY3VsdCc7XG4gIHJldHVybiAnbWVkaXVtJztcbn1cblxuZnVuY3Rpb24gZGlmZmljdWx0eVRvTGV2ZWwoZGlmZjogRGlmZmljdWx0eSk6IFByYWN0aWNlTGV2ZWwge1xuICBpZiAoZGlmZiA9PT0gJ2Vhc3knKSByZXR1cm4gJ2JlZ2lubmVyJztcbiAgaWYgKGRpZmYgPT09ICdkaWZmaWN1bHQnKSByZXR1cm4gJ2FkdmFuY2VkJztcbiAgcmV0dXJuICdpbnRlcm1lZGlhdGUnO1xufVxuXG5pbnRlcmZhY2UgQWN0aXZlVHlwaW5nU3RhdGUge1xuICBtb2RlOiAncHJhY3RpY2UnIHwgJ2V4YW0nIHwgJ2xlc3Nvbic7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGxhbmd1YWdlOiBMYW5ndWFnZTtcbiAgZGlmZmljdWx0eTogRGlmZmljdWx0eTtcbiAgdGFyZ2V0VGV4dDogc3RyaW5nO1xuICB0eXBlZFRleHQ6IHN0cmluZztcbiAgdGltZXI6IFNlc3Npb25UaW1lcjtcbiAgc3RhcnRlZDogYm9vbGVhbjtcbiAgZmluaXNoZWQ6IGJvb2xlYW47XG4gIHdwbVNhbXBsZXM6IG51bWJlcltdO1xuICBzYW1wbGVBY2N1bXVsYXRvck1zOiBudW1iZXI7XG4gIGR1cmF0aW9uTWludXRlcz86IG51bWJlcjtcbiAgbGVzc29uPzogTGVzc29uO1xuICBsYXN0RXZhbExlbmd0aDogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgVHlwaW5nTWFzdGVyQXBwIHtcbiAgcHVibGljIHJlYWRvbmx5IGRiID0gbmV3IFR5cGluZ0RhdGFiYXNlKCk7XG4gIHB1YmxpYyByZWFkb25seSBzb3VuZCA9IG5ldyBTb3VuZE1hbmFnZXIoKTtcblxuICBwcml2YXRlIHJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGN1cnJlbnRWaWV3OiBOYXZWaWV3ID0gJ2Rhc2hib2FyZCc7XG4gIHByaXZhdGUgc2NyZWVuOiAndGl0bGUnIHwgJ3BsYXlpbmcnIHwgJ2dhbWVvdmVyJyA9ICd0aXRsZSc7XG4gIHByaXZhdGUgbW9iaWxlTWVudU9wZW4gPSBmYWxzZTtcblxuICAvLyBQcmFjdGljZSBzZWxlY3Rpb25zXG4gIHByaXZhdGUgcHJhY3RpY2VMYW5ndWFnZTogTGFuZ3VhZ2UgPSAnZW5nbGlzaCc7XG4gIHByaXZhdGUgcHJhY3RpY2VMZXZlbDogUHJhY3RpY2VMZXZlbCA9ICdiZWdpbm5lcic7XG4gIHByaXZhdGUgcHJhY3RpY2VEaWZmaWN1bHR5OiBEaWZmaWN1bHR5ID0gJ2Vhc3knO1xuICBwcml2YXRlIHByYWN0aWNlUGFzc2FnZUlkOiBzdHJpbmcgPSBCVUlMVElOX1BBU1NBR0VTWzBdLmlkO1xuXG4gIC8vIEV4YW0gc2VsZWN0aW9uc1xuICBwcml2YXRlIGV4YW1EdXJhdGlvbk1pbnV0ZXMgPSA1O1xuICBwcml2YXRlIGV4YW1MYW5ndWFnZTogTGFuZ3VhZ2UgPSAnZW5nbGlzaCc7XG4gIHByaXZhdGUgZXhhbURpZmZpY3VsdHk6IERpZmZpY3VsdHkgPSAnbWVkaXVtJztcbiAgcHJpdmF0ZSBleGFtU3RhZ2U6ICdzZXR1cCcgfCAnYWN0aXZlJyB8ICdyZXN1bHQnID0gJ3NldHVwJztcbiAgcHJpdmF0ZSBsYXN0RXhhbVJlc3VsdDogU2Vzc2lvblJlc3VsdCB8IG51bGwgPSBudWxsO1xuXG4gIC8vIExlc3NvbiBzZWxlY3Rpb25zXG4gIHByaXZhdGUgYWN0aXZlTGVzc29uSWQ6IHN0cmluZyA9IEJVSUxUSU5fTEVTU09OU1swXS5pZDtcblxuICAvLyBMaWJyYXJ5IGZpbHRlcnNcbiAgcHJpdmF0ZSBsaWJTZWFyY2ggPSAnJztcbiAgcHJpdmF0ZSBsaWJMYW5nOiBMYW5ndWFnZSB8ICdhbGwnID0gJ2FsbCc7XG4gIHByaXZhdGUgbGliRGlmZjogRGlmZmljdWx0eSB8ICdhbGwnID0gJ2FsbCc7XG4gIHByaXZhdGUgbGliU291cmNlOiAnYWxsJyB8ICdidWlsdGluJyB8ICdjdXN0b20nID0gJ2FsbCc7XG4gIHByaXZhdGUgc2hvd0FkZFBhc3NhZ2VNb2RhbCA9IGZhbHNlO1xuXG4gIC8vIEhpc3RvcnkgZmlsdGVycyAmIG1vZGFsXG4gIHByaXZhdGUgaGlzdG9yeU1vZGU6ICdhbGwnIHwgJ3ByYWN0aWNlJyB8ICdleGFtJyB8ICdsZXNzb24nID0gJ2FsbCc7XG4gIHByaXZhdGUgaGlzdG9yeUxhbmc6IExhbmd1YWdlIHwgJ2FsbCcgPSAnYWxsJztcbiAgcHJpdmF0ZSByZXZpZXdTZXNzaW9uOiBTZXNzaW9uUmVzdWx0IHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gR2VuZXJpYyBtb2RhbC90b2FzdCBzdGF0ZVxuICBwcml2YXRlIHNlc3Npb25SZXN1bHRNb2RhbDogU2Vzc2lvblJlc3VsdCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHRvYXN0TWVzc2FnZSA9ICcnO1xuICBwcml2YXRlIHRvYXN0VHlwZTogJ2luZm8nIHwgJ3N1Y2Nlc3MnIHwgJ2Vycm9yJyA9ICdpbmZvJztcbiAgcHJpdmF0ZSB0b2FzdFRpbWVySWQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBlbmRpbmdDb25maXJtQ2xlYXIgPSBmYWxzZTtcbiAgcHJpdmF0ZSByZW5hbWluZ1Byb2ZpbGVJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gQWN0aXZlIHR5cGluZyBlbmdpbmUgc3RhdGVcbiAgcHJpdmF0ZSB0eXBpbmc6IEFjdGl2ZVR5cGluZ1N0YXRlIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gTG9vcCAmIGFuaW1hdGlvblxuICBwcml2YXRlIHJhZklkID0gMDtcbiAgcHJpdmF0ZSBsYXN0RnJhbWVUaW1lID0gMDtcbiAgcHJpdmF0ZSBiZ1RpbWUgPSAwO1xuICBwcml2YXRlIGJnQ2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKHJvb3Q6IEhUTUxFbGVtZW50KSB7XG4gICAgdGhpcy5yb290ID0gcm9vdDtcbiAgfVxuXG4gIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgYXdhaXQgdGhpcy5kYi5pbml0KHRydWUpO1xuICAgIGF3YWl0IHRoaXMuc291bmQuaW5pdCgpO1xuXG4gICAgY29uc3QgcHJlZnMgPSB0aGlzLmRiLmdldEFjdGl2ZVByb2ZpbGUoKS5wcmVmZXJlbmNlcztcbiAgICB0aGlzLnByYWN0aWNlTGFuZ3VhZ2UgPSBwcmVmcy5kZWZhdWx0TGFuZ3VhZ2U7XG4gICAgdGhpcy5leGFtTGFuZ3VhZ2UgPSBwcmVmcy5kZWZhdWx0TGFuZ3VhZ2U7XG4gICAgdGhpcy5zb3VuZC5zZXRTZnhFbmFibGVkKHByZWZzLnNvdW5kRW5hYmxlZCk7XG4gICAgdGhpcy5zb3VuZC5zZXRBbWJpZW50RW5hYmxlZChwcmVmcy5hbWJpZW50TXVzaWNFbmFibGVkKTtcbiAgICB0aGlzLmFwcGx5VGhlbWUoKTtcblxuICAgIHRoaXMuc2VsZWN0TWF0Y2hpbmdQcmFjdGljZVBhc3NhZ2UoKTtcbiAgICB0aGlzLnJlbmRlcigpO1xuICAgIHRoaXMucmVnaXN0ZXJXaW5kb3dIYW5kbGUoKTtcbiAgICB0aGlzLnN0YXJ0TG9vcCgpO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsICgpID0+IHRoaXMub25SZXNpemUoKSk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGNvbnN0IHRhZyA9IChlLnRhcmdldCBhcyBIVE1MRWxlbWVudCB8IG51bGwpPy50YWdOYW1lO1xuICAgICAgaWYgKHRhZyA9PT0gJ0lOUFVUJyB8fCB0YWcgPT09ICdURVhUQVJFQScgfHwgdGFnID09PSAnU0VMRUNUJykgcmV0dXJuO1xuICAgICAgaWYgKHRoaXMuY3VycmVudFZpZXcgPT09ICdkYXNoYm9hcmQnICYmIChlLmNvZGUgPT09ICdTcGFjZScgfHwgZS5jb2RlID09PSAnRW50ZXInKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuc291bmQudW5sb2NrKCk7XG4gICAgICAgIHRoaXMubmF2aWdhdGUoJ3ByYWN0aWNlJyk7XG4gICAgICAgIHRoaXMuZm9jdXNUeXBpbmdJbnB1dCgpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRBbGxQYXNzYWdlcygpOiBQYXNzYWdlW10ge1xuICAgIHJldHVybiBbLi4udGhpcy5kYi5nZXRDdXN0b21QYXNzYWdlcygpLCAuLi5CVUlMVElOX1BBU1NBR0VTXTtcbiAgfVxuXG4gIHByaXZhdGUgc2VsZWN0TWF0Y2hpbmdQcmFjdGljZVBhc3NhZ2UoKTogdm9pZCB7XG4gICAgY29uc3QgYWxsID0gdGhpcy5nZXRBbGxQYXNzYWdlcygpO1xuICAgIGNvbnN0IG1hdGNoID1cbiAgICAgIGFsbC5maW5kKFxuICAgICAgICAocCkgPT5cbiAgICAgICAgICBwLmxhbmd1YWdlID09PSB0aGlzLnByYWN0aWNlTGFuZ3VhZ2UgJiZcbiAgICAgICAgICBwLmRpZmZpY3VsdHkgPT09IHRoaXMucHJhY3RpY2VEaWZmaWN1bHR5XG4gICAgICApID8/XG4gICAgICBhbGwuZmluZCgocCkgPT4gcC5sYW5ndWFnZSA9PT0gdGhpcy5wcmFjdGljZUxhbmd1YWdlKSA/P1xuICAgICAgYWxsWzBdO1xuICAgIGlmIChtYXRjaCkge1xuICAgICAgdGhpcy5wcmFjdGljZVBhc3NhZ2VJZCA9IG1hdGNoLmlkO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlUaGVtZSgpOiB2b2lkIHtcbiAgICBjb25zdCBwcmVmcyA9IHRoaXMuZGIuZ2V0QWN0aXZlUHJvZmlsZSgpLnByZWZlcmVuY2VzO1xuICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnLCBwcmVmcy50aGVtZSk7XG4gICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLnNldFByb3BlcnR5KCctLXR5cGluZy1mb250LXNpemUnLCBgJHtwcmVmcy5mb250U2l6ZX1weGApO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93VG9hc3QobXNnOiBzdHJpbmcsIHR5cGU6ICdpbmZvJyB8ICdzdWNjZXNzJyB8ICdlcnJvcicgPSAnaW5mbycpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0TWVzc2FnZSA9IG1zZztcbiAgICB0aGlzLnRvYXN0VHlwZSA9IHR5cGU7XG4gICAgY29uc3QgdG9hc3RFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhcHAtdG9hc3QnKTtcbiAgICBpZiAodG9hc3RFbCkge1xuICAgICAgdG9hc3RFbC50ZXh0Q29udGVudCA9IG1zZztcbiAgICAgIHRvYXN0RWwuY2xhc3NOYW1lID0gYHRvYXN0IHRvYXN0LSR7dHlwZX0gdG9hc3QtdmlzaWJsZWA7XG4gICAgfVxuICAgIGlmICh0aGlzLnRvYXN0VGltZXJJZCAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXJJZCk7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lcklkID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdE1lc3NhZ2UgPSAnJztcbiAgICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FwcC10b2FzdCcpO1xuICAgICAgaWYgKGVsKSBlbC5jbGFzc05hbWUgPSAndG9hc3QnO1xuICAgIH0sIDMyMDApO1xuICB9XG5cbiAgcHJpdmF0ZSByZWdpc3RlcldpbmRvd0hhbmRsZSgpOiB2b2lkIHtcbiAgICBjb25zdCBhcHAgPSB0aGlzO1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgZ2V0IHN0YXRlKCkge1xuICAgICAgICBjb25zdCBwcm9maWxlID0gYXBwLmRiLmdldEFjdGl2ZVByb2ZpbGUoKTtcbiAgICAgICAgY29uc3Qgc3RhdHMgPSBhcHAuZGIuZ2V0UHJvZmlsZVN0YXRzKHByb2ZpbGUuaWQpO1xuICAgICAgICBjb25zdCBsaXZlTWV0cmljcyA9IGFwcC50eXBpbmdcbiAgICAgICAgICA/IGNvbXB1dGVUeXBpbmdNZXRyaWNzKFxuICAgICAgICAgICAgICBhcHAudHlwaW5nLnRhcmdldFRleHQsXG4gICAgICAgICAgICAgIGFwcC50eXBpbmcudHlwZWRUZXh0LFxuICAgICAgICAgICAgICBhcHAudHlwaW5nLnRpbWVyLmVsYXBzZWRTZWNvbmRzLFxuICAgICAgICAgICAgICBhcHAudHlwaW5nLndwbVNhbXBsZXNcbiAgICAgICAgICAgIClcbiAgICAgICAgICA6IG51bGw7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgc2NyZWVuOiBhcHAuc2NyZWVuLFxuICAgICAgICAgIHNjb3JlOiBNYXRoLnJvdW5kKGxpdmVNZXRyaWNzPy53cG0gPz8gc3RhdHMuYmVzdFdwbSksXG4gICAgICAgICAgbGl2ZXM6IDMsXG4gICAgICAgICAgdmlldzogYXBwLmN1cnJlbnRWaWV3LFxuICAgICAgICAgIGFjdGl2ZVByb2ZpbGU6IHByb2ZpbGUubmFtZSxcbiAgICAgICAgICB3cG06IGxpdmVNZXRyaWNzPy53cG0gPz8gc3RhdHMuYXZlcmFnZVdwbSxcbiAgICAgICAgICBhY2N1cmFjeTogbGl2ZU1ldHJpY3M/LmFjY3VyYWN5ID8/IHN0YXRzLmF2ZXJhZ2VBY2N1cmFjeSxcbiAgICAgICAgICBpc1R5cGluZ0FjdGl2ZTogQm9vbGVhbihhcHAudHlwaW5nICYmIGFwcC50eXBpbmcuc3RhcnRlZCAmJiAhYXBwLnR5cGluZy5maW5pc2hlZCksXG4gICAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgICBuYW1lOiBwcm9maWxlLm5hbWUsXG4gICAgICAgICAgICBiZXN0V3BtOiBzdGF0cy5iZXN0V3BtLFxuICAgICAgICAgICAgdG90YWxUZXN0czogc3RhdHMudG90YWxUZXN0cyxcbiAgICAgICAgICB9LFxuICAgICAgICB9O1xuICAgICAgfSxcbiAgICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiAxMCkpO1xuICAgICAgICBjb25zdCBkdE1zID0gKHNlY29uZHMgKiAxMDAwKSAvIHN0ZXBzO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICBhcHAuc3RlcFNpbXVsYXRpb24oZHRNcyk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwYXVzZSgpIHtcbiAgICAgICAgaWYgKGFwcC50eXBpbmcgJiYgYXBwLnR5cGluZy5zdGFydGVkICYmICFhcHAudHlwaW5nLmZpbmlzaGVkKSB7XG4gICAgICAgICAgYXBwLnR5cGluZy50aW1lci5wYXVzZSgpO1xuICAgICAgICAgIGFwcC51cGRhdGVUeXBpbmdVSSgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgcmVzdW1lKCkge1xuICAgICAgICBpZiAoYXBwLnR5cGluZyAmJiBhcHAudHlwaW5nLnN0YXJ0ZWQgJiYgIWFwcC50eXBpbmcuZmluaXNoZWQpIHtcbiAgICAgICAgICBhcHAudHlwaW5nLnRpbWVyLnJlc3VtZSgpO1xuICAgICAgICAgIGFwcC51cGRhdGVUeXBpbmdVSSgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgbmF2aWdhdGUodmlldzogTmF2Vmlldykge1xuICAgICAgICBhcHAuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgICBhcHAubmF2aWdhdGUodmlldyk7XG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0TG9vcCgpOiB2b2lkIHtcbiAgICB0aGlzLmxhc3RGcmFtZVRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBjb25zdCB0aWNrID0gKG5vdzogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBkdE1zID0gTWF0aC5taW4oMTAwLCBNYXRoLm1heCgwLCBub3cgLSB0aGlzLmxhc3RGcmFtZVRpbWUpKTtcbiAgICAgIHRoaXMubGFzdEZyYW1lVGltZSA9IG5vdztcbiAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHRNcyk7XG4gICAgICB0aGlzLnJlbmRlckFtYmllbnRDYW52YXMoZHRNcyk7XG4gICAgICB0aGlzLnJhZklkID0gd2luZG93LnJlcXVlc3RBbmltYXRpb25GcmFtZSh0aWNrKTtcbiAgICB9O1xuICAgIHRoaXMucmFmSWQgPSB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKHRpY2spO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwU2ltdWxhdGlvbihkdE1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmJnVGltZSArPSBkdE1zICogMC4wMDE7XG4gICAgaWYgKCF0aGlzLnR5cGluZyB8fCAhdGhpcy50eXBpbmcuc3RhcnRlZCB8fCB0aGlzLnR5cGluZy5maW5pc2hlZCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnR5cGluZy50aW1lci5pc1BhdXNlZCkgcmV0dXJuO1xuXG4gICAgdGhpcy50eXBpbmcudGltZXIudGljayhkdE1zKTtcbiAgICB0aGlzLnR5cGluZy5zYW1wbGVBY2N1bXVsYXRvck1zICs9IGR0TXM7XG4gICAgaWYgKHRoaXMudHlwaW5nLnNhbXBsZUFjY3VtdWxhdG9yTXMgPj0gMjAwMCkge1xuICAgICAgdGhpcy50eXBpbmcuc2FtcGxlQWNjdW11bGF0b3JNcyA9IDA7XG4gICAgICBjb25zdCBtID0gY29tcHV0ZVR5cGluZ01ldHJpY3MoXG4gICAgICAgIHRoaXMudHlwaW5nLnRhcmdldFRleHQsXG4gICAgICAgIHRoaXMudHlwaW5nLnR5cGVkVGV4dCxcbiAgICAgICAgdGhpcy50eXBpbmcudGltZXIuZWxhcHNlZFNlY29uZHNcbiAgICAgICk7XG4gICAgICB0aGlzLnR5cGluZy53cG1TYW1wbGVzLnB1c2gobS53cG0pO1xuICAgIH1cblxuICAgIHRoaXMudXBkYXRlTGl2ZVN0YXRzQmFyT25seSgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJBbWJpZW50Q2FudmFzKF9kdE1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW52YXMgPSB0aGlzLmJnQ2FudmFzO1xuICAgIGlmICghY2FudmFzKSByZXR1cm47XG4gICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgaWYgKCFjdHgpIHJldHVybjtcblxuICAgIGNvbnN0IHcgPSBjYW52YXMud2lkdGg7XG4gICAgY29uc3QgaCA9IGNhbnZhcy5oZWlnaHQ7XG4gICAgaWYgKHcgPT09IDAgfHwgaCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgY29uc3QgaXNEYXJrID0gdGhpcy5kYi5nZXRBY3RpdmVQcm9maWxlKCkucHJlZmVyZW5jZXMudGhlbWUgPT09ICdkYXJrJztcbiAgICBjdHguY2xlYXJSZWN0KDAsIDAsIHcsIGgpO1xuXG4gICAgLy8gU3VidGxlIGZsb2F0aW5nIGdlb21ldHJpYyBhY2NlbnRzXG4gICAgY29uc3QgY291bnQgPSA2O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgeCA9ICgoTWF0aC5zaW4odGhpcy5iZ1RpbWUgKiAwLjE4ICsgaSAqIDEuNCkgKyAxKSAqIDAuNSkgKiB3O1xuICAgICAgY29uc3QgeSA9ICgoTWF0aC5jb3ModGhpcy5iZ1RpbWUgKiAwLjE0ICsgaSAqIDEuOSkgKyAxKSAqIDAuNSkgKiBoO1xuICAgICAgY29uc3QgciA9IDkwICsgKGkgJSAzKSAqIDU1O1xuICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCh4LCB5LCA0LCB4LCB5LCByKTtcbiAgICAgIGlmIChpc0RhcmspIHtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgaSAlIDIgPT09IDAgPyAncmdiYSg1OSwxMzAsMjQ2LDAuMDgpJyA6ICdyZ2JhKDE2LDE4NSwxMjksMC4wNiknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMTUsMjMsNDIsMCknKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsIGkgJSAyID09PSAwID8gJ3JnYmEoMzcsOTksMjM1LDAuMDYpJyA6ICdyZ2JhKDEzLDE0OCwxMzYsMC4wNSknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMjQ4LDI1MCwyNTIsMCknKTtcbiAgICAgIH1cbiAgICAgIGN0eC5maWxsU3R5bGUgPSBncmFkO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyh4LCB5LCByLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25SZXNpemUoKTogdm9pZCB7XG4gICAgdGhpcy5zeW5jQW1iaWVudENhbnZhc1NpemUoKTtcbiAgICB0aGlzLmRyYXdWaXNpYmxlQ2hhcnRzKCk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNBbWJpZW50Q2FudmFzU2l6ZSgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW52YXMgPSB0aGlzLmJnQ2FudmFzO1xuICAgIGlmICghY2FudmFzKSByZXR1cm47XG4gICAgY2FudmFzLndpZHRoID0gd2luZG93LmlubmVyV2lkdGg7XG4gICAgY2FudmFzLmhlaWdodCA9IHdpbmRvdy5pbm5lckhlaWdodDtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1Zpc2libGVDaGFydHMoKTogdm9pZCB7XG4gICAgY29uc3QgdGhlbWUgPSB0aGlzLmRiLmdldEFjdGl2ZVByb2ZpbGUoKS5wcmVmZXJlbmNlcy50aGVtZTtcbiAgICBjb25zdCBzZXNzaW9ucyA9IHRoaXMuZGIuZ2V0U2Vzc2lvbnNGb3JQcm9maWxlKCk7XG4gICAgY29uc3QgZGFzaENoYXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rhc2hib2FyZC1wcm9ncmVzcy1jaGFydCcpIGFzIEhUTUxDYW52YXNFbGVtZW50IHwgbnVsbDtcbiAgICBpZiAoZGFzaENoYXJ0KSB7XG4gICAgICByZW5kZXJQcm9ncmVzc0NoYXJ0KGRhc2hDaGFydCwgc2Vzc2lvbnMsIHRoZW1lKTtcbiAgICB9XG4gICAgY29uc3QgaGlzdENoYXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpc3RvcnktcHJvZ3Jlc3MtY2hhcnQnKSBhcyBIVE1MQ2FudmFzRWxlbWVudCB8IG51bGw7XG4gICAgaWYgKGhpc3RDaGFydCkge1xuICAgICAgcmVuZGVyUHJvZ3Jlc3NDaGFydChoaXN0Q2hhcnQsIHRoaXMuZ2V0RmlsdGVyZWRIaXN0b3J5KCksIHRoZW1lKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgbmF2aWdhdGUodmlldzogTmF2Vmlldyk6IHZvaWQge1xuICAgIHRoaXMuY3VycmVudFZpZXcgPSB2aWV3O1xuICAgIHRoaXMubW9iaWxlTWVudU9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLnBlbmRpbmdDb25maXJtQ2xlYXIgPSBmYWxzZTtcbiAgICB0aGlzLnJlbmFtaW5nUHJvZmlsZUlkID0gbnVsbDtcblxuICAgIGlmICh2aWV3ID09PSAncHJhY3RpY2UnKSB7XG4gICAgICB0aGlzLnByZXBhcmVQcmFjdGljZVNlc3Npb24oKTtcbiAgICB9IGVsc2UgaWYgKHZpZXcgPT09ICdsZXNzb25zJykge1xuICAgICAgdGhpcy5wcmVwYXJlTGVzc29uU2Vzc2lvbih0aGlzLmFjdGl2ZUxlc3NvbklkKTtcbiAgICB9IGVsc2UgaWYgKHZpZXcgPT09ICdleGFtJykge1xuICAgICAgaWYgKHRoaXMuZXhhbVN0YWdlICE9PSAnYWN0aXZlJykge1xuICAgICAgICB0aGlzLnR5cGluZyA9IG51bGw7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0aGlzLnR5cGluZyAmJiB0aGlzLnR5cGluZy5zdGFydGVkICYmICF0aGlzLnR5cGluZy5maW5pc2hlZCkge1xuICAgICAgICB0aGlzLnR5cGluZy50aW1lci5wYXVzZSgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucmVuZGVyKCk7XG4gIH1cblxuICBwcml2YXRlIHByZXBhcmVQcmFjdGljZVNlc3Npb24ocGFzc2FnZT86IFBhc3NhZ2UpOiB2b2lkIHtcbiAgICBjb25zdCBjaG9zZW4gPVxuICAgICAgcGFzc2FnZSA/P1xuICAgICAgdGhpcy5nZXRBbGxQYXNzYWdlcygpLmZpbmQoKHApID0+IHAuaWQgPT09IHRoaXMucHJhY3RpY2VQYXNzYWdlSWQpID8/XG4gICAgICBCVUlMVElOX1BBU1NBR0VTWzBdO1xuICAgIHRoaXMucHJhY3RpY2VQYXNzYWdlSWQgPSBjaG9zZW4uaWQ7XG4gICAgdGhpcy5wcmFjdGljZUxhbmd1YWdlID0gY2hvc2VuLmxhbmd1YWdlO1xuICAgIHRoaXMucHJhY3RpY2VEaWZmaWN1bHR5ID0gY2hvc2VuLmRpZmZpY3VsdHk7XG4gICAgdGhpcy5wcmFjdGljZUxldmVsID0gY2hvc2VuLmxldmVsO1xuXG4gICAgdGhpcy50eXBpbmcgPSB7XG4gICAgICBtb2RlOiAncHJhY3RpY2UnLFxuICAgICAgdGl0bGU6IGNob3Nlbi50aXRsZSxcbiAgICAgIGxhbmd1YWdlOiBjaG9zZW4ubGFuZ3VhZ2UsXG4gICAgICBkaWZmaWN1bHR5OiBjaG9zZW4uZGlmZmljdWx0eSxcbiAgICAgIHRhcmdldFRleHQ6IGNob3Nlbi50ZXh0LFxuICAgICAgdHlwZWRUZXh0OiAnJyxcbiAgICAgIHRpbWVyOiBuZXcgU2Vzc2lvblRpbWVyKHsgbW9kZTogJ2VsYXBzZWQnIH0pLFxuICAgICAgc3RhcnRlZDogZmFsc2UsXG4gICAgICBmaW5pc2hlZDogZmFsc2UsXG4gICAgICB3cG1TYW1wbGVzOiBbXSxcbiAgICAgIHNhbXBsZUFjY3VtdWxhdG9yTXM6IDAsXG4gICAgICBsYXN0RXZhbExlbmd0aDogMCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBwcmVwYXJlTGVzc29uU2Vzc2lvbihsZXNzb25JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbGVzc29uID1cbiAgICAgIEJVSUxUSU5fTEVTU09OUy5maW5kKChsKSA9PiBsLmlkID09PSBsZXNzb25JZCkgPz8gQlVJTFRJTl9MRVNTT05TWzBdO1xuICAgIHRoaXMuYWN0aXZlTGVzc29uSWQgPSBsZXNzb24uaWQ7XG4gICAgdGhpcy50eXBpbmcgPSB7XG4gICAgICBtb2RlOiAnbGVzc29uJyxcbiAgICAgIHRpdGxlOiBgTGVzc29uICR7bGVzc29uLm9yZGVyfTogJHtsZXNzb24udGl0bGV9YCxcbiAgICAgIGxhbmd1YWdlOiBsZXNzb24ubGFuZ3VhZ2UsXG4gICAgICBkaWZmaWN1bHR5OiBsZXNzb24uZGlmZmljdWx0eSxcbiAgICAgIHRhcmdldFRleHQ6IGxlc3Nvbi50ZXh0LFxuICAgICAgdHlwZWRUZXh0OiAnJyxcbiAgICAgIHRpbWVyOiBuZXcgU2Vzc2lvblRpbWVyKHsgbW9kZTogJ2VsYXBzZWQnIH0pLFxuICAgICAgc3RhcnRlZDogZmFsc2UsXG4gICAgICBmaW5pc2hlZDogZmFsc2UsXG4gICAgICB3cG1TYW1wbGVzOiBbXSxcbiAgICAgIHNhbXBsZUFjY3VtdWxhdG9yTXM6IDAsXG4gICAgICBsZXNzb24sXG4gICAgICBsYXN0RXZhbExlbmd0aDogMCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzdGFydEV4YW1TZXNzaW9uKCk6IHZvaWQge1xuICAgIC8vIENvbWJpbmUgcGFzc2FnZXMgb2YgdGhlIHNlbGVjdGVkIGxhbmd1YWdlICYgZGlmZmljdWx0eSBzbyBsb25nIGV4YW1zICg1LTYwIG1pbikgaGF2ZSByaWNoIHRleHRcbiAgICBjb25zdCBhbGwgPSB0aGlzLmdldEFsbFBhc3NhZ2VzKCk7XG4gICAgY29uc3QgbWF0Y2hpbmcgPSBhbGwuZmlsdGVyKFxuICAgICAgKHApID0+IHAubGFuZ3VhZ2UgPT09IHRoaXMuZXhhbUxhbmd1YWdlICYmIHAuZGlmZmljdWx0eSA9PT0gdGhpcy5leGFtRGlmZmljdWx0eVxuICAgICk7XG4gICAgY29uc3QgZmFsbGJhY2sgPSBhbGwuZmlsdGVyKChwKSA9PiBwLmxhbmd1YWdlID09PSB0aGlzLmV4YW1MYW5ndWFnZSk7XG4gICAgY29uc3QgcG9vbCA9IG1hdGNoaW5nLmxlbmd0aCA+IDAgPyBtYXRjaGluZyA6IGZhbGxiYWNrLmxlbmd0aCA+IDAgPyBmYWxsYmFjayA6IEJVSUxUSU5fUEFTU0FHRVM7XG5cbiAgICAvLyBCdWlsZCBhbiBleHRlbmRlZCBleGFtIHRleHQgKH4yNTAgY2hhcnMgcGVyIG1pbnV0ZSB0YXJnZXQgc28gdXNlciBuZXZlciBydW5zIG91dCBlYXJseSlcbiAgICBjb25zdCBtaW5DaGFycyA9IE1hdGgubWF4KDQwMCwgdGhpcy5leGFtRHVyYXRpb25NaW51dGVzICogMjYwKTtcbiAgICBjb25zdCBjaHVua3M6IHN0cmluZ1tdID0gW107XG4gICAgbGV0IHRvdGFsTGVuID0gMDtcbiAgICBsZXQgaWR4ID0gMDtcbiAgICB3aGlsZSAodG90YWxMZW4gPCBtaW5DaGFycykge1xuICAgICAgY29uc3QgdGV4dCA9IHBvb2xbaWR4ICUgcG9vbC5sZW5ndGhdLnRleHQ7XG4gICAgICBjaHVua3MucHVzaCh0ZXh0KTtcbiAgICAgIHRvdGFsTGVuICs9IHRleHQubGVuZ3RoO1xuICAgICAgaWR4Kys7XG4gICAgfVxuICAgIGNvbnN0IGNvbWJpbmVkVGV4dCA9IGNodW5rcy5qb2luKCcgJyk7XG5cbiAgICB0aGlzLmV4YW1TdGFnZSA9ICdhY3RpdmUnO1xuICAgIHRoaXMubGFzdEV4YW1SZXN1bHQgPSBudWxsO1xuICAgIGNvbnN0IHRpbWVyID0gbmV3IFNlc3Npb25UaW1lcih7XG4gICAgICBtb2RlOiAnY291bnRkb3duJyxcbiAgICAgIGR1cmF0aW9uU2Vjb25kczogdGhpcy5leGFtRHVyYXRpb25NaW51dGVzICogNjAsXG4gICAgICBvbkV4cGlyZTogKCkgPT4ge1xuICAgICAgICB2b2lkIHRoaXMuZmluaXNoQ3VycmVudFR5cGluZ1Nlc3Npb24odHJ1ZSk7XG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgdGhpcy50eXBpbmcgPSB7XG4gICAgICBtb2RlOiAnZXhhbScsXG4gICAgICB0aXRsZTogYCR7dGhpcy5leGFtRHVyYXRpb25NaW51dGVzfS1NaW4gJHtsYW5nTGFiZWwodGhpcy5leGFtTGFuZ3VhZ2UpfSBFeGFtYCxcbiAgICAgIGxhbmd1YWdlOiB0aGlzLmV4YW1MYW5ndWFnZSxcbiAgICAgIGRpZmZpY3VsdHk6IHRoaXMuZXhhbURpZmZpY3VsdHksXG4gICAgICB0YXJnZXRUZXh0OiBjb21iaW5lZFRleHQsXG4gICAgICB0eXBlZFRleHQ6ICcnLFxuICAgICAgdGltZXIsXG4gICAgICBzdGFydGVkOiB0cnVlLFxuICAgICAgZmluaXNoZWQ6IGZhbHNlLFxuICAgICAgd3BtU2FtcGxlczogW10sXG4gICAgICBzYW1wbGVBY2N1bXVsYXRvck1zOiAwLFxuICAgICAgZHVyYXRpb25NaW51dGVzOiB0aGlzLmV4YW1EdXJhdGlvbk1pbnV0ZXMsXG4gICAgICBsYXN0RXZhbExlbmd0aDogMCxcbiAgICB9O1xuICAgIHRoaXMudHlwaW5nLnRpbWVyLnN0YXJ0KCk7XG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgICB0aGlzLmZvY3VzVHlwaW5nSW5wdXQoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgZmluaXNoQ3VycmVudFR5cGluZ1Nlc3Npb24oYXV0b1N1Ym1pdHRlZCA9IGZhbHNlKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKCF0aGlzLnR5cGluZyB8fCB0aGlzLnR5cGluZy5maW5pc2hlZCkgcmV0dXJuO1xuICAgIHRoaXMudHlwaW5nLmZpbmlzaGVkID0gdHJ1ZTtcbiAgICB0aGlzLnR5cGluZy50aW1lci5zdG9wKCk7XG4gICAgdGhpcy5zb3VuZC5wbGF5Q29tcGxldGUoKTtcblxuICAgIGNvbnN0IGVsYXBzZWQgPSBNYXRoLm1heCgwLjUsIHRoaXMudHlwaW5nLnRpbWVyLmVsYXBzZWRTZWNvbmRzKTtcbiAgICBjb25zdCBldmFsUmVzID0gZXZhbHVhdGVUeXBpbmcodGhpcy50eXBpbmcudGFyZ2V0VGV4dCwgdGhpcy50eXBpbmcudHlwZWRUZXh0KTtcbiAgICBjb25zdCBtZXRyaWNzID0gY29tcHV0ZVR5cGluZ01ldHJpY3MoXG4gICAgICB0aGlzLnR5cGluZy50YXJnZXRUZXh0LFxuICAgICAgdGhpcy50eXBpbmcudHlwZWRUZXh0LFxuICAgICAgZWxhcHNlZCxcbiAgICAgIHRoaXMudHlwaW5nLndwbVNhbXBsZXNcbiAgICApO1xuXG4gICAgbGV0IHBhc3NlZDogYm9vbGVhbiB8IHVuZGVmaW5lZDtcbiAgICBpZiAodGhpcy50eXBpbmcubW9kZSA9PT0gJ2xlc3NvbicgJiYgdGhpcy50eXBpbmcubGVzc29uKSB7XG4gICAgICBwYXNzZWQgPVxuICAgICAgICBtZXRyaWNzLndwbSA+PSB0aGlzLnR5cGluZy5sZXNzb24udGFyZ2V0V3BtICYmXG4gICAgICAgIG1ldHJpY3MuYWNjdXJhY3kgPj0gdGhpcy50eXBpbmcubGVzc29uLnRhcmdldEFjY3VyYWN5O1xuICAgIH0gZWxzZSBpZiAodGhpcy50eXBpbmcubW9kZSA9PT0gJ2V4YW0nKSB7XG4gICAgICBwYXNzZWQgPSBtZXRyaWNzLndwbSA+PSAyNSAmJiBtZXRyaWNzLmFjY3VyYWN5ID49IDg1O1xuICAgIH1cblxuICAgIGNvbnN0IHNhdmVkID0gYXdhaXQgdGhpcy5kYi5zYXZlU2Vzc2lvbih7XG4gICAgICBtb2RlOiB0aGlzLnR5cGluZy5tb2RlLFxuICAgICAgbGFuZ3VhZ2U6IHRoaXMudHlwaW5nLmxhbmd1YWdlLFxuICAgICAgZGlmZmljdWx0eTogdGhpcy50eXBpbmcuZGlmZmljdWx0eSxcbiAgICAgIHRpdGxlOiB0aGlzLnR5cGluZy50aXRsZSxcbiAgICAgIGxlc3NvbklkOiB0aGlzLnR5cGluZy5sZXNzb24/LmlkLFxuICAgICAgZHVyYXRpb25NaW51dGVzOiB0aGlzLnR5cGluZy5kdXJhdGlvbk1pbnV0ZXMsXG4gICAgICB3cG06IG1ldHJpY3Mud3BtLFxuICAgICAgcmF3V3BtOiBtZXRyaWNzLnJhd1dwbSxcbiAgICAgIGNwbTogbWV0cmljcy5jcG0sXG4gICAgICBhY2N1cmFjeTogbWV0cmljcy5hY2N1cmFjeSxcbiAgICAgIGNvbnNpc3RlbmN5OiBtZXRyaWNzLmNvbnNpc3RlbmN5LFxuICAgICAgY29ycmVjdENoYXJzOiBtZXRyaWNzLmNvcnJlY3RDaGFycyxcbiAgICAgIGluY29ycmVjdENoYXJzOiBtZXRyaWNzLmluY29ycmVjdENoYXJzLFxuICAgICAgZXh0cmFDaGFyczogbWV0cmljcy5leHRyYUNoYXJzLFxuICAgICAgdG90YWxUeXBlZENoYXJzOiBtZXRyaWNzLnRvdGFsVHlwZWRDaGFycyxcbiAgICAgIHRvdGFsVHlwZWRXb3JkczogbWV0cmljcy50b3RhbFR5cGVkV29yZHMsXG4gICAgICBlbGFwc2VkU2Vjb25kczogbWV0cmljcy5lbGFwc2VkU2Vjb25kcyxcbiAgICAgIG1pc3Rha2VzOiBldmFsUmVzLm1pc3Rha2VzLFxuICAgICAgcGFzc2VkLFxuICAgIH0pO1xuXG4gICAgaWYgKHRoaXMudHlwaW5nLm1vZGUgPT09ICdleGFtJykge1xuICAgICAgdGhpcy5leGFtU3RhZ2UgPSAncmVzdWx0JztcbiAgICAgIHRoaXMubGFzdEV4YW1SZXN1bHQgPSBzYXZlZDtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KFxuICAgICAgICBhdXRvU3VibWl0dGVkID8gJ1RpbWUgaXMgdXAhIEV4YW0gc3VibWl0dGVkIGF1dG9tYXRpY2FsbHkuJyA6ICdFeGFtIHN1Ym1pdHRlZCBhbmQgc2F2ZWQuJyxcbiAgICAgICAgJ3N1Y2Nlc3MnXG4gICAgICApO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zZXNzaW9uUmVzdWx0TW9kYWwgPSBzYXZlZDtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KCdTZXNzaW9uIGNvbXBsZXRlZCBhbmQgc2F2ZWQgdG8gaGlzdG9yeSEnLCAnc3VjY2VzcycpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVR5cGluZ0lucHV0KG5ld1ZhbHVlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudHlwaW5nIHx8IHRoaXMudHlwaW5nLmZpbmlzaGVkIHx8IHRoaXMudHlwaW5nLnRpbWVyLmlzUGF1c2VkKSByZXR1cm47XG4gICAgdGhpcy5zb3VuZC51bmxvY2soKTtcblxuICAgIGNvbnN0IHByZWZzID0gdGhpcy5kYi5nZXRBY3RpdmVQcm9maWxlKCkucHJlZmVyZW5jZXM7XG4gICAgLy8gU3RyaWN0IGJhY2tzcGFjZSBwcmV2ZW50cyBkZWxldGluZyBjaGFyYWN0ZXJzIGlmIGVuYWJsZWRcbiAgICBpZiAocHJlZnMuc3RyaWN0QmFja3NwYWNlICYmIG5ld1ZhbHVlLmxlbmd0aCA8IHRoaXMudHlwaW5nLnR5cGVkVGV4dC5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IGlucHV0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHlwaW5nLWhpZGRlbi1pbnB1dCcpIGFzIEhUTUxUZXh0QXJlYUVsZW1lbnQgfCBudWxsO1xuICAgICAgaWYgKGlucHV0RWwpIGlucHV0RWwudmFsdWUgPSB0aGlzLnR5cGluZy50eXBlZFRleHQ7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLnR5cGluZy5zdGFydGVkICYmIG5ld1ZhbHVlLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMudHlwaW5nLnN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy50eXBpbmcudGltZXIuc3RhcnQoKTtcbiAgICB9XG5cbiAgICBjb25zdCBwcmV2TGVuID0gc3BsaXRHcmFwaGVtZXModGhpcy50eXBpbmcudHlwZWRUZXh0KS5sZW5ndGg7XG4gICAgdGhpcy50eXBpbmcudHlwZWRUZXh0ID0gbmV3VmFsdWU7XG4gICAgY29uc3QgZXZhbFJlcyA9IGV2YWx1YXRlVHlwaW5nKHRoaXMudHlwaW5nLnRhcmdldFRleHQsIHRoaXMudHlwaW5nLnR5cGVkVGV4dCk7XG5cbiAgICBpZiAoZXZhbFJlcy50b3RhbFR5cGVkQ2hhcnMgPiBwcmV2TGVuKSB7XG4gICAgICBjb25zdCBsYXN0SWR4ID0gZXZhbFJlcy50b3RhbFR5cGVkQ2hhcnMgLSAxO1xuICAgICAgY29uc3QgbGFzdENoYXIgPSBldmFsUmVzLmNoYXJzW2xhc3RJZHhdO1xuICAgICAgaWYgKGxhc3RDaGFyICYmIChsYXN0Q2hhci5zdGF0dXMgPT09ICdpbmNvcnJlY3QnIHx8IGxhc3RDaGFyLnN0YXR1cyA9PT0gJ2V4dHJhJykpIHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5RXJyb3IoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc291bmQucGxheUtleUNsaWNrKGxhc3RDaGFyPy50eXBlZCA9PT0gJyAnKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnVwZGF0ZVR5cGluZ1VJKCk7XG5cbiAgICBpZiAoZXZhbFJlcy5pc0NvbXBsZXRlICYmIHRoaXMudHlwaW5nLm1vZGUgIT09ICdleGFtJykge1xuICAgICAgdm9pZCB0aGlzLmZpbmlzaEN1cnJlbnRUeXBpbmdTZXNzaW9uKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZURldmFuYWdhcmlLZXlkb3duKGU6IEtleWJvYXJkRXZlbnQpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudHlwaW5nIHx8IHRoaXMudHlwaW5nLmZpbmlzaGVkIHx8IHRoaXMudHlwaW5nLnRpbWVyLmlzUGF1c2VkKSByZXR1cm47XG4gICAgY29uc3QgcHJlZnMgPSB0aGlzLmRiLmdldEFjdGl2ZVByb2ZpbGUoKS5wcmVmZXJlbmNlcztcbiAgICBpZiAoXG4gICAgICB0aGlzLnR5cGluZy5sYW5ndWFnZSA9PT0gJ2VuZ2xpc2gnIHx8XG4gICAgICAhcHJlZnMuZGV2YW5hZ2FyaVBob25ldGljSGVscGVyIHx8XG4gICAgICBlLmN0cmxLZXkgfHxcbiAgICAgIGUubWV0YUtleSB8fFxuICAgICAgZS5hbHRLZXlcbiAgICApIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgbWFwcGVkID0gbWFwS2V5VG9EZXZhbmFnYXJpKGUua2V5KTtcbiAgICBpZiAoIW1hcHBlZCkgcmV0dXJuO1xuXG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIGNvbnN0IGlucHV0RWwgPSBlLnRhcmdldCBhcyBIVE1MVGV4dEFyZWFFbGVtZW50O1xuICAgIGNvbnN0IG5leHRWYWwgPSB0aGlzLnR5cGluZy50eXBlZFRleHQgKyBtYXBwZWQ7XG4gICAgaW5wdXRFbC52YWx1ZSA9IG5leHRWYWw7XG4gICAgdGhpcy5oYW5kbGVUeXBpbmdJbnB1dChuZXh0VmFsKTtcbiAgfVxuXG4gIHByaXZhdGUgZm9jdXNUeXBpbmdJbnB1dCgpOiB2b2lkIHtcbiAgICB3aW5kb3cucmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R5cGluZy1oaWRkZW4taW5wdXQnKSBhcyBIVE1MVGV4dEFyZWFFbGVtZW50IHwgbnVsbDtcbiAgICAgIGlmIChlbCkge1xuICAgICAgICBlbC5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUxpdmVTdGF0c0Jhck9ubHkoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnR5cGluZykgcmV0dXJuO1xuICAgIGNvbnN0IG0gPSBjb21wdXRlVHlwaW5nTWV0cmljcyhcbiAgICAgIHRoaXMudHlwaW5nLnRhcmdldFRleHQsXG4gICAgICB0aGlzLnR5cGluZy50eXBlZFRleHQsXG4gICAgICB0aGlzLnR5cGluZy50aW1lci5lbGFwc2VkU2Vjb25kcyxcbiAgICAgIHRoaXMudHlwaW5nLndwbVNhbXBsZXNcbiAgICApO1xuICAgIGNvbnN0IHNldCA9IChpZDogc3RyaW5nLCB2YWw6IHN0cmluZykgPT4ge1xuICAgICAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk7XG4gICAgICBpZiAoZWwpIGVsLnRleHRDb250ZW50ID0gdmFsO1xuICAgIH07XG4gICAgc2V0KCdzdGF0LXdwbScsIGAke20ud3BtfWApO1xuICAgIHNldCgnc3RhdC1hY2MnLCBgJHttLnRvdGFsVHlwZWRDaGFycyA9PT0gMCA/IDEwMCA6IG0uYWNjdXJhY3l9JWApO1xuICAgIHNldCgnc3RhdC1jcG0nLCBgJHttLmNwbX1gKTtcbiAgICBzZXQoJ3N0YXQtZXJyJywgYCR7bS5pbmNvcnJlY3RDaGFyc31gKTtcbiAgICBzZXQoJ3N0YXQtY29ucycsIGAke20uY29uc2lzdGVuY3l9JWApO1xuICAgIHNldCgnc3RhdC13b3JkcycsIGAke20udG90YWxUeXBlZFdvcmRzfWApO1xuICAgIHNldCgnc3RhdC10aW1lJywgdGhpcy50eXBpbmcudGltZXIuZm9ybWF0VGltZSgpKTtcblxuICAgIGNvbnN0IHRpbWVyQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXhhbS10aW1lci1iYWRnZScpO1xuICAgIGlmICh0aW1lckJhZGdlICYmIHRoaXMudHlwaW5nLm1vZGUgPT09ICdleGFtJykge1xuICAgICAgY29uc3QgcmVtID0gdGhpcy50eXBpbmcudGltZXIucmVtYWluaW5nU2Vjb25kcztcbiAgICAgIHRpbWVyQmFkZ2UuY2xhc3NMaXN0LnRvZ2dsZSgndGltZXItd2FybicsIHJlbSA8PSA2MCAmJiByZW0gPiAxNSk7XG4gICAgICB0aW1lckJhZGdlLmNsYXNzTGlzdC50b2dnbGUoJ3RpbWVyLWRhbmdlcicsIHJlbSA8PSAxNSk7XG4gICAgfVxuXG4gICAgY29uc3QgYmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R5cGluZy1wcm9ncmVzcy1maWxsJyk7XG4gICAgaWYgKGJhcikge1xuICAgICAgYmFyLnN0eWxlLndpZHRoID0gYCR7bS5wcm9ncmVzc1BlcmNlbnR9JWA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVUeXBpbmdVSSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudHlwaW5nKSByZXR1cm47XG4gICAgdGhpcy51cGRhdGVMaXZlU3RhdHNCYXJPbmx5KCk7XG5cbiAgICBjb25zdCBkaXNwbGF5RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHlwaW5nLXBhc3NhZ2UtZGlzcGxheScpO1xuICAgIGlmICghZGlzcGxheUVsKSByZXR1cm47XG5cbiAgICBjb25zdCBldmFsUmVzID0gZXZhbHVhdGVUeXBpbmcodGhpcy50eXBpbmcudGFyZ2V0VGV4dCwgdGhpcy50eXBpbmcudHlwZWRUZXh0KTtcbiAgICBjb25zdCBjdXJzb3JJbmRleCA9IGV2YWxSZXMudG90YWxUeXBlZENoYXJzO1xuICAgIGNvbnN0IHByZWZzID0gdGhpcy5kYi5nZXRBY3RpdmVQcm9maWxlKCkucHJlZmVyZW5jZXM7XG5cbiAgICBjb25zdCBzcGFucyA9IGV2YWxSZXMuY2hhcnNcbiAgICAgIC5tYXAoKGMsIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCBpc0N1cnJlbnQgPSBpZHggPT09IGN1cnNvckluZGV4O1xuICAgICAgICBjb25zdCBjaGFyVGV4dCA9IGMuc3RhdHVzID09PSAnZXh0cmEnID8gYy50eXBlZCA6IGMuZXhwZWN0ZWQ7XG4gICAgICAgIGNvbnN0IGRpc3BsYXlDaGFyID0gY2hhclRleHQgPT09ICcgJyA/IChjLnN0YXR1cyA9PT0gJ2luY29ycmVjdCcgPyAnXHUwMEI3JyA6ICcgJykgOiBlc2NhcGVIdG1sKGNoYXJUZXh0KTtcbiAgICAgICAgY29uc3QgY2xzID0gYHQtY2hhciB0LSR7Yy5zdGF0dXN9JHtpc0N1cnJlbnQgPyAnIHQtY3VycmVudCcgOiAnJ30ke1xuICAgICAgICAgIGlzQ3VycmVudCAmJiBwcmVmcy5zbW9vdGhDYXJldCA/ICcgdC1zbW9vdGgnIDogJydcbiAgICAgICAgfWA7XG4gICAgICAgIHJldHVybiBgPHNwYW4gY2xhc3M9XCIke2Nsc31cIiR7aXNDdXJyZW50ID8gJyBpZD1cImFjdGl2ZS1jYXJldC1jaGFyXCInIDogJyd9PiR7ZGlzcGxheUNoYXJ9PC9zcGFuPmA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgZGlzcGxheUVsLmlubmVySFRNTCA9IHNwYW5zO1xuXG4gICAgLy8gQXV0by1zY3JvbGwgYWN0aXZlIGNhcmV0IHdpdGhpbiB0aGUgcGFzc2FnZSBib3ggb25seSAod2l0aG91dCBzY3JvbGxpbmcgb3V0ZXIgdmlldy1jb250YWluZXIpXG4gICAgY29uc3QgY2FyZXRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3RpdmUtY2FyZXQtY2hhcicpO1xuICAgIGlmIChjYXJldEVsKSB7XG4gICAgICBjb25zdCB0YXJnZXRUb3AgPSBjYXJldEVsLm9mZnNldFRvcDtcbiAgICAgIGNvbnN0IHZpZXdUb3AgPSBkaXNwbGF5RWwuc2Nyb2xsVG9wO1xuICAgICAgY29uc3Qgdmlld0JvdHRvbSA9IHZpZXdUb3AgKyBkaXNwbGF5RWwuY2xpZW50SGVpZ2h0O1xuICAgICAgaWYgKHRhcmdldFRvcCArIGNhcmV0RWwub2Zmc2V0SGVpZ2h0ID4gdmlld0JvdHRvbSAtIDggfHwgdGFyZ2V0VG9wIDwgdmlld1RvcCArIDQpIHtcbiAgICAgICAgZGlzcGxheUVsLnNjcm9sbFRvcCA9IE1hdGgubWF4KDAsIHRhcmdldFRvcCAtIE1hdGguZmxvb3IoZGlzcGxheUVsLmNsaWVudEhlaWdodCAqIDAuMzUpKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgdmlzdWFsIGtleWJvYXJkIGlmIHByZXNlbnRcbiAgICBjb25zdCB2a0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Zpc3VhbC1rZXlib2FyZC1jb250YWluZXInKTtcbiAgICBpZiAodmtFbCkge1xuICAgICAgY29uc3QgbmV4dEV4cGVjdGVkID0gZXZhbFJlcy5jaGFyc1tjdXJzb3JJbmRleF0/LmV4cGVjdGVkID8/ICcnO1xuICAgICAgcmVuZGVyVmlzdWFsS2V5Ym9hcmQoXG4gICAgICAgIHZrRWwsXG4gICAgICAgIG5leHRFeHBlY3RlZCxcbiAgICAgICAgdGhpcy50eXBpbmcubGFuZ3VhZ2UsXG4gICAgICAgIHRoaXMudHlwaW5nLmxhbmd1YWdlICE9PSAnZW5nbGlzaCcgJiYgcHJlZnMuZGV2YW5hZ2FyaVBob25ldGljSGVscGVyXG4gICAgICApO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBwYXVzZSBvdmVybGF5IHZpc2liaWxpdHlcbiAgICBjb25zdCBwYXVzZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UtdHlwaW5nJyk7XG4gICAgaWYgKHBhdXNlQnRuKSB7XG4gICAgICBwYXVzZUJ0bi50ZXh0Q29udGVudCA9IHRoaXMudHlwaW5nLnRpbWVyLmlzUGF1c2VkID8gJ1x1MjVCNiBSZXN1bWUnIDogJ1BhdXNlJztcbiAgICB9XG4gICAgY29uc3QgcGF1c2VNYXNrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R5cGluZy1wYXVzZWQtbWFzaycpO1xuICAgIGlmIChwYXVzZU1hc2spIHtcbiAgICAgIHBhdXNlTWFzay5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhdGhpcy50eXBpbmcudGltZXIuaXNQYXVzZWQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0RmlsdGVyZWRQYXNzYWdlcygpOiBQYXNzYWdlW10ge1xuICAgIGNvbnN0IHEgPSB0aGlzLmxpYlNlYXJjaC50cmltKCkudG9Mb3dlckNhc2UoKTtcbiAgICByZXR1cm4gdGhpcy5nZXRBbGxQYXNzYWdlcygpLmZpbHRlcigocCkgPT4ge1xuICAgICAgaWYgKHRoaXMubGliTGFuZyAhPT0gJ2FsbCcgJiYgcC5sYW5ndWFnZSAhPT0gdGhpcy5saWJMYW5nKSByZXR1cm4gZmFsc2U7XG4gICAgICBpZiAodGhpcy5saWJEaWZmICE9PSAnYWxsJyAmJiBwLmRpZmZpY3VsdHkgIT09IHRoaXMubGliRGlmZikgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKHRoaXMubGliU291cmNlID09PSAnYnVpbHRpbicgJiYgcC5pc0N1c3RvbSkgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKHRoaXMubGliU291cmNlID09PSAnY3VzdG9tJyAmJiAhcC5pc0N1c3RvbSkgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKHEpIHtcbiAgICAgICAgY29uc3QgaGF5ID0gYCR7cC50aXRsZX0gJHtwLmNhdGVnb3J5fSAke3AudGV4dH1gLnRvTG93ZXJDYXNlKCk7XG4gICAgICAgIGlmICghaGF5LmluY2x1ZGVzKHEpKSByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0RmlsdGVyZWRIaXN0b3J5KCk6IFNlc3Npb25SZXN1bHRbXSB7XG4gICAgcmV0dXJuIHRoaXMuZGIuZ2V0U2Vzc2lvbnNGb3JQcm9maWxlKCkuZmlsdGVyKChzKSA9PiB7XG4gICAgICBpZiAodGhpcy5oaXN0b3J5TW9kZSAhPT0gJ2FsbCcgJiYgcy5tb2RlICE9PSB0aGlzLmhpc3RvcnlNb2RlKSByZXR1cm4gZmFsc2U7XG4gICAgICBpZiAodGhpcy5oaXN0b3J5TGFuZyAhPT0gJ2FsbCcgJiYgcy5sYW5ndWFnZSAhPT0gdGhpcy5oaXN0b3J5TGFuZykgcmV0dXJuIGZhbHNlO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfSk7XG4gIH1cblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT0gUkVOREVSSU5HID09PT09PT09PT09PT09PT09PT09PVxuICBwcml2YXRlIHJlbmRlcigpOiB2b2lkIHtcbiAgICBjb25zdCBwcm9maWxlID0gdGhpcy5kYi5nZXRBY3RpdmVQcm9maWxlKCk7XG4gICAgY29uc3QgcHJlZnMgPSBwcm9maWxlLnByZWZlcmVuY2VzO1xuICAgIGNvbnN0IHN0YXRzID0gdGhpcy5kYi5nZXRQcm9maWxlU3RhdHMocHJvZmlsZS5pZCk7XG5cbiAgICBjb25zdCBuYXZJdGVtczogeyBpZDogTmF2VmlldzsgaWNvbjogc3RyaW5nOyBsYWJlbDogc3RyaW5nIH1bXSA9IFtcbiAgICAgIHsgaWQ6ICdkYXNoYm9hcmQnLCBpY29uOiAnXHUyMjlFJywgbGFiZWw6ICdEYXNoYm9hcmQnIH0sXG4gICAgICB7IGlkOiAncHJhY3RpY2UnLCBpY29uOiAnXHUyMzI4JywgbGFiZWw6ICdUeXBpbmcgUHJhY3RpY2UnIH0sXG4gICAgICB7IGlkOiAnZXhhbScsIGljb246ICdcdTIzRjEnLCBsYWJlbDogJ1R5cGluZyBFeGFtJyB9LFxuICAgICAgeyBpZDogJ2xlc3NvbnMnLCBpY29uOiAnXHUyNUE0JywgbGFiZWw6ICdMZXNzb25zJyB9LFxuICAgICAgeyBpZDogJ2xpYnJhcnknLCBpY29uOiAnXHUyNUVCJywgbGFiZWw6ICdQYXNzYWdlIExpYnJhcnknIH0sXG4gICAgICB7IGlkOiAnaGlzdG9yeScsIGljb246ICdcdTIxOTcnLCBsYWJlbDogJ1Jlc3VsdHMgJiBIaXN0b3J5JyB9LFxuICAgICAgeyBpZDogJ3Byb2ZpbGVzJywgaWNvbjogJ1x1MjVDOScsIGxhYmVsOiAnVXNlciBQcm9maWxlcycgfSxcbiAgICAgIHsgaWQ6ICdzZXR0aW5ncycsIGljb246ICdcdTI2OTknLCBsYWJlbDogJ1NldHRpbmdzJyB9LFxuICAgIF07XG5cbiAgICB0aGlzLnJvb3QuaW5uZXJIVE1MID0gYFxuICAgICAgPGNhbnZhcyBpZD1cImFtYmllbnQtYmctY2FudmFzXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PC9jYW52YXM+XG5cbiAgICAgICR7XG4gICAgICAgIHRoaXMuc2NyZWVuID09PSAndGl0bGUnXG4gICAgICAgICAgPyB0aGlzLnJlbmRlcldlbGNvbWVPdmVybGF5KClcbiAgICAgICAgICA6IGA8ZGl2IGNsYXNzPVwiYXBwLXNoZWxsXCI+XG4gICAgICAgIDxhc2lkZSBjbGFzcz1cInNpZGViYXIgJHt0aGlzLm1vYmlsZU1lbnVPcGVuID8gJ3NpZGViYXItb3BlbicgOiAnJ31cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2lkZWJhci1icmFuZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJyYW5kLWxvZ29cIj5UTTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJyYW5kLWNvcHlcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJyYW5kLXRpdGxlXCI+VHlwaW5nIE1hc3RlciBQcm88L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJyYW5kLXN1YlwiPkRlc2t0b3AgVHlwaW5nIFR1dG9yPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtb2JpbGUtY2xvc2UtYnRuXCIgaWQ9XCJidG4tY2xvc2UtbmF2XCIgYXJpYS1sYWJlbD1cIkNsb3NlIE1lbnVcIj5cdTI3MTU8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJwcm9maWxlLXBpbGxcIiBpZD1cImJ0bi1zaWRlYmFyLXByb2ZpbGVcIiB0aXRsZT1cIlN3aXRjaCBQcm9maWxlXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImF2YXRhci1iYWRnZVwiIHN0eWxlPVwiYmFja2dyb3VuZDoke3Byb2ZpbGUuYXZhdGFyQ29sb3J9XCI+JHtlc2NhcGVIdG1sKHByb2ZpbGUubmFtZS5zbGljZSgwLCAyKS50b1VwcGVyQ2FzZSgpKX08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInByb2ZpbGUtcGlsbC1pbmZvXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicHJvZmlsZS1waWxsLW5hbWVcIj4ke2VzY2FwZUh0bWwocHJvZmlsZS5uYW1lKX08L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicHJvZmlsZS1waWxsLW1ldGFcIj4ke3N0YXRzLnRvdGFsVGVzdHN9IHRlc3RzIFx1MDBCNyAke3N0YXRzLmJlc3RXcG19IGJlc3QgV1BNPC9zcGFuPlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgIDwvYnV0dG9uPlxuXG4gICAgICAgICAgPG5hdiBjbGFzcz1cInNpZGViYXItbmF2XCIgYXJpYS1sYWJlbD1cIk1haW4gTmF2aWdhdGlvblwiPlxuICAgICAgICAgICAgJHtuYXZJdGVtc1xuICAgICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAgIChpdGVtKSA9PiBgXG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJuYXYtaXRlbSAke3RoaXMuY3VycmVudFZpZXcgPT09IGl0ZW0uaWQgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtbmF2PVwiJHtpdGVtLmlkfVwiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibmF2LWljb25cIj4ke2l0ZW0uaWNvbn08L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJuYXYtbGFiZWxcIj4ke2l0ZW0ubGFiZWx9PC9zcGFuPlxuICAgICAgICAgICAgICA8L2J1dHRvbj5gXG4gICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgLmpvaW4oJycpfVxuICAgICAgICAgIDwvbmF2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNpZGViYXItZm9vdGVyXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaWNvbi10b2dnbGUtYnRuXCIgaWQ9XCJidG4tcXVpY2stdGhlbWVcIiB0aXRsZT1cIlRvZ2dsZSBMaWdodCAvIERhcmsgVGhlbWVcIj5cbiAgICAgICAgICAgICAgJHtwcmVmcy50aGVtZSA9PT0gJ2RhcmsnID8gJ1x1MjYwMCBMaWdodCcgOiAnXHUyNjNFIERhcmsnfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaWNvbi10b2dnbGUtYnRuICR7cHJlZnMuYW1iaWVudE11c2ljRW5hYmxlZCA/ICdhY3RpdmUnIDogJyd9XCIgaWQ9XCJidG4tcXVpY2stYW1iaWVudFwiIHRpdGxlPVwiVG9nZ2xlIEFtYmllbnQgRm9jdXMgTXVzaWNcIj5cbiAgICAgICAgICAgICAgJHtwcmVmcy5hbWJpZW50TXVzaWNFbmFibGVkID8gJ1x1MjY2QiBNdXNpYyBPbicgOiAnXHUyNjZCIE11c2ljIE9mZid9XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9hc2lkZT5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwibWFpbi1jb2x1bW5cIj5cbiAgICAgICAgICA8aGVhZGVyIGNsYXNzPVwibW9iaWxlLXRvcGJhclwiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cIm1vYmlsZS1tZW51LWJ0blwiIGlkPVwiYnRuLW9wZW4tbmF2XCIgYXJpYS1sYWJlbD1cIk9wZW4gTmF2aWdhdGlvblwiPlx1MjYzMDwvYnV0dG9uPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtb2JpbGUtdG9wYmFyLXRpdGxlXCI+VHlwaW5nIE1hc3RlciBQcm88L3NwYW4+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwibW9iaWxlLXRoZW1lLWJ0blwiIGlkPVwiYnRuLW1vYmlsZS10aGVtZVwiPiR7cHJlZnMudGhlbWUgPT09ICdkYXJrJyA/ICdcdTI2MDAnIDogJ1x1MjYzRSd9PC9idXR0b24+XG4gICAgICAgICAgPC9oZWFkZXI+XG5cbiAgICAgICAgICA8bWFpbiBjbGFzcz1cInZpZXctY29udGFpbmVyXCI+XG4gICAgICAgICAgICAke3RoaXMucmVuZGVyQ3VycmVudFZpZXcoKX1cbiAgICAgICAgICA8L21haW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+YFxuICAgICAgfVxuXG4gICAgICAke3RoaXMuc2Vzc2lvblJlc3VsdE1vZGFsID8gdGhpcy5yZW5kZXJTZXNzaW9uTW9kYWwodGhpcy5zZXNzaW9uUmVzdWx0TW9kYWwpIDogJyd9XG4gICAgICAke3RoaXMucmV2aWV3U2Vzc2lvbiA/IHRoaXMucmVuZGVyU2Vzc2lvbk1vZGFsKHRoaXMucmV2aWV3U2Vzc2lvbiwgdHJ1ZSkgOiAnJ31cbiAgICAgICR7dGhpcy5zaG93QWRkUGFzc2FnZU1vZGFsID8gdGhpcy5yZW5kZXJBZGRQYXNzYWdlTW9kYWwoKSA6ICcnfVxuXG4gICAgICA8ZGl2IGlkPVwiYXBwLXRvYXN0XCIgY2xhc3M9XCJ0b2FzdCAke3RoaXMudG9hc3RNZXNzYWdlID8gYHRvYXN0LSR7dGhpcy50b2FzdFR5cGV9IHRvYXN0LXZpc2libGVgIDogJyd9XCI+JHtlc2NhcGVIdG1sKHRoaXMudG9hc3RNZXNzYWdlKX08L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5iZ0NhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhbWJpZW50LWJnLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50IHwgbnVsbDtcbiAgICB0aGlzLnN5bmNBbWJpZW50Q2FudmFzU2l6ZSgpO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMuZHJhd1Zpc2libGVDaGFydHMoKTtcblxuICAgIGlmICh0aGlzLnR5cGluZyAmJiAodGhpcy5jdXJyZW50VmlldyA9PT0gJ3ByYWN0aWNlJyB8fCB0aGlzLmN1cnJlbnRWaWV3ID09PSAnbGVzc29ucycgfHwgKHRoaXMuY3VycmVudFZpZXcgPT09ICdleGFtJyAmJiB0aGlzLmV4YW1TdGFnZSA9PT0gJ2FjdGl2ZScpKSkge1xuICAgICAgdGhpcy51cGRhdGVUeXBpbmdVSSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyV2VsY29tZU92ZXJsYXkoKTogc3RyaW5nIHtcbiAgICBjb25zdCBwcm9maWxlID0gdGhpcy5kYi5nZXRBY3RpdmVQcm9maWxlKCk7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ3ZWxjb21lLW92ZXJsYXlcIiBpZD1cIndlbGNvbWUtb3ZlcmxheVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwid2VsY29tZS1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIndlbGNvbWUtYmFkZ2VcIj5PRkZMSU5FIERFU0tUT1AgRURJVElPTiBcdTAwQjcgRU4gLyBcdTA5MzlcdTA5M0ZcdTA5MjhcdTA5NERcdTA5MjZcdTA5NDAgLyBcdTA5MkVcdTA5MzBcdTA5M0VcdTA5MjBcdTA5NDA8L2Rpdj5cbiAgICAgICAgICA8aDEgY2xhc3M9XCJ3ZWxjb21lLXRpdGxlXCI+VHlwaW5nIE1hc3RlciBQcm88L2gxPlxuICAgICAgICAgIDxwIGNsYXNzPVwid2VsY29tZS1kZXNjXCI+XG4gICAgICAgICAgICBCdWlsZCBlZmZvcnRsZXNzIHNwZWVkIGFuZCBwcmVjaXNpb24gd2l0aCByZWFsLXRpbWUgV1BNIHRlbGVtZXRyeSwgc3RydWN0dXJlZCBmaW5nZXItcGxhY2VtZW50IGxlc3NvbnMsIHRpbWVkIGV4YW1pbmF0aW9ucywgYW5kIGZ1bGwgVW5pY29kZSBEZXZhbmFnYXJpIHN1cHBvcnQuXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3ZWxjb21lLWZlYXR1cmVzXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwid2YtaXRlbVwiPjxzdHJvbmc+NS1DaGFyIFdQTSBFbmdpbmU8L3N0cm9uZz48c3Bhbj5MaXZlIFdQTSwgQ1BNLCBBY2N1cmFjeSAmIENvbnNpc3RlbmN5PC9zcGFuPjwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndmLWl0ZW1cIj48c3Ryb25nPjMgTGFuZ3VhZ2VzPC9zdHJvbmc+PHNwYW4+RW5nbGlzaCAoSU4pLCBIaW5kaSAmIE1hcmF0aGkgSW5TY3JpcHQ8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwid2YtaXRlbVwiPjxzdHJvbmc+NiBFeGFtIE1vZGVzPC9zdHJvbmc+PHNwYW4+NSB0byA2MCBtaW4gYXV0by1zdWJtaXQgZXhhbXM8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIndlbGNvbWUtYWN0aW9uc1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeSBidG4tbGdcIiBpZD1cInN0YXJ0LWFwcC1idG5cIj5TdGFydCBUeXBpbmc8L2J1dHRvbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwid2VsY29tZS1wcm9maWxlLW5vdGVcIj5BY3RpdmUgUHJvZmlsZTogPHN0cm9uZz4ke2VzY2FwZUh0bWwocHJvZmlsZS5uYW1lKX08L3N0cm9uZz48L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ3VycmVudFZpZXcoKTogc3RyaW5nIHtcbiAgICBzd2l0Y2ggKHRoaXMuY3VycmVudFZpZXcpIHtcbiAgICAgIGNhc2UgJ2Rhc2hib2FyZCc6XG4gICAgICAgIHJldHVybiB0aGlzLnJlbmRlckRhc2hib2FyZFZpZXcoKTtcbiAgICAgIGNhc2UgJ3ByYWN0aWNlJzpcbiAgICAgICAgcmV0dXJuIHRoaXMucmVuZGVyUHJhY3RpY2VWaWV3KCk7XG4gICAgICBjYXNlICdleGFtJzpcbiAgICAgICAgcmV0dXJuIHRoaXMucmVuZGVyRXhhbVZpZXcoKTtcbiAgICAgIGNhc2UgJ2xlc3NvbnMnOlxuICAgICAgICByZXR1cm4gdGhpcy5yZW5kZXJMZXNzb25zVmlldygpO1xuICAgICAgY2FzZSAnbGlicmFyeSc6XG4gICAgICAgIHJldHVybiB0aGlzLnJlbmRlckxpYnJhcnlWaWV3KCk7XG4gICAgICBjYXNlICdoaXN0b3J5JzpcbiAgICAgICAgcmV0dXJuIHRoaXMucmVuZGVySGlzdG9yeVZpZXcoKTtcbiAgICAgIGNhc2UgJ3Byb2ZpbGVzJzpcbiAgICAgICAgcmV0dXJuIHRoaXMucmVuZGVyUHJvZmlsZXNWaWV3KCk7XG4gICAgICBjYXNlICdzZXR0aW5ncyc6XG4gICAgICAgIHJldHVybiB0aGlzLnJlbmRlclNldHRpbmdzVmlldygpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGFzaGJvYXJkVmlldygpOiBzdHJpbmcge1xuICAgIGNvbnN0IHByb2ZpbGUgPSB0aGlzLmRiLmdldEFjdGl2ZVByb2ZpbGUoKTtcbiAgICBjb25zdCBzdGF0cyA9IHRoaXMuZGIuZ2V0UHJvZmlsZVN0YXRzKHByb2ZpbGUuaWQpO1xuICAgIGNvbnN0IHJlY2VudCA9IHRoaXMuZGIuZ2V0U2Vzc2lvbnNGb3JQcm9maWxlKHByb2ZpbGUuaWQpLnNsaWNlKDAsIDUpO1xuICAgIGNvbnN0IGNvbXBsZXRlZExlc3NvbnMgPSB0aGlzLmRiLmdldENvbXBsZXRlZExlc3Nvbklkcyhwcm9maWxlLmlkKS5zaXplO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ2aWV3LWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxoMSBjbGFzcz1cInBhZ2UtdGl0bGVcIj5XZWxjb21lIGJhY2ssICR7ZXNjYXBlSHRtbChwcm9maWxlLm5hbWUpfTwvaDE+XG4gICAgICAgICAgPHAgY2xhc3M9XCJwYWdlLXN1YnRpdGxlXCI+VHJhY2sgeW91ciB0eXBpbmcgYWNjdXJhY3ksIHNwZWVkIG1pbGVzdG9uZXMsIGFuZCBkYWlseSBwcmFjdGljZSBzdHJlYWtzLjwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJoZWFkZXItYWN0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBkYXRhLXF1aWNrLW5hdj1cInByYWN0aWNlXCI+XHUyMzI4IFN0YXJ0IFByYWN0aWNlPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tYWNjZW50XCIgZGF0YS1xdWljay1uYXY9XCJleGFtXCI+XHUyM0YxIFRha2UgRXhhbTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8c2VjdGlvbiBjbGFzcz1cImtwaS1ncmlkXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJrcGktY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJrcGktbGFiZWxcIj5UZXN0cyBDb21wbGV0ZWQ8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwia3BpLXZhbHVlXCI+JHtzdGF0cy50b3RhbFRlc3RzfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJrcGktc3ViXCI+JHtzdGF0cy5wcmFjdGljZUNvdW50fSBwcmFjdGljZSBcdTAwQjcgJHtzdGF0cy5leGFtQ291bnR9IGV4YW1zIFx1MDBCNyAke3N0YXRzLmxlc3NvbkNvdW50fSBsZXNzb25zPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwia3BpLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwia3BpLWxhYmVsXCI+QXZlcmFnZSBXUE08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwia3BpLXZhbHVlIGFjY2VudC10ZXh0XCI+JHtzdGF0cy5hdmVyYWdlV3BtfTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJrcGktc3ViXCI+U3RhbmRhcmQgNS1jaGFyIHdvcmQgZm9ybXVsYTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImtwaS1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImtwaS1sYWJlbFwiPkF2ZXJhZ2UgQWNjdXJhY3k8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwia3BpLXZhbHVlIHN1Y2Nlc3MtdGV4dFwiPiR7c3RhdHMuYXZlcmFnZUFjY3VyYWN5fSU8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwia3BpLXN1YlwiPiR7c3RhdHMudG90YWxXb3Jkc1R5cGVkfSB0b3RhbCB3b3JkcyB0eXBlZDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImtwaS1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImtwaS1sYWJlbFwiPkJlc3QgV1BNPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImtwaS12YWx1ZVwiPiR7c3RhdHMuYmVzdFdwbX08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwia3BpLXN1YlwiPiR7Y29tcGxldGVkTGVzc29uc30vJHtCVUlMVElOX0xFU1NPTlMubGVuZ3RofSBsZXNzb25zIHBhc3NlZDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvc2VjdGlvbj5cblxuICAgICAgPGRpdiBjbGFzcz1cImRhc2hib2FyZC1zcGxpdFwiPlxuICAgICAgICA8c2VjdGlvbiBjbGFzcz1cImNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxoMj5Qcm9ncmVzcyBPdmVydmlldzwvaDI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1naG9zdCBidG4tc21cIiBkYXRhLXF1aWNrLW5hdj1cImhpc3RvcnlcIj5GdWxsIEFuYWx5dGljcyBcdTIxOTI8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2hhcnQtd3JhcFwiPlxuICAgICAgICAgICAgPGNhbnZhcyBpZD1cImRhc2hib2FyZC1wcm9ncmVzcy1jaGFydFwiPjwvY2FudmFzPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L3NlY3Rpb24+XG5cbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJjYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtaGVhZGVyXCI+XG4gICAgICAgICAgICA8aDI+UmVjZW50IEFjdGl2aXR5PC9oMj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWdob3N0IGJ0bi1zbVwiIGRhdGEtcXVpY2stbmF2PVwibGVzc29uc1wiPkxlc3NvbnMgXHUyMTkyPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgJHtcbiAgICAgICAgICAgIHJlY2VudC5sZW5ndGggPT09IDBcbiAgICAgICAgICAgICAgPyBgPGRpdiBjbGFzcz1cImVtcHR5LXN0YXRlXCI+XG4gICAgICAgICAgICAgICAgICA8cD5ObyBjb21wbGV0ZWQgc2Vzc2lvbnMgeWV0LjwvcD5cbiAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnkgYnRuLXNtXCIgZGF0YS1xdWljay1uYXY9XCJwcmFjdGljZVwiPlN0YXJ0IFlvdXIgRmlyc3QgU2Vzc2lvbjwvYnV0dG9uPlxuICAgICAgICAgICAgICAgIDwvZGl2PmBcbiAgICAgICAgICAgICAgOiBgPGRpdiBjbGFzcz1cImFjdGl2aXR5LWxpc3RcIj5cbiAgICAgICAgICAgICAgICAgICR7cmVjZW50XG4gICAgICAgICAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgICAgICAgICAgKHMpID0+IGBcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGl2aXR5LXJvd1wiIGRhdGEtcmV2aWV3LXNlc3Npb249XCIke3MuaWR9XCI+XG4gICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGl2aXR5LW1haW5cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYmFkZ2UgYmFkZ2UtJHtzLm1vZGV9XCI+JHtzLm1vZGV9PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImFjdGl2aXR5LXRpdGxlXCI+JHtlc2NhcGVIdG1sKHMudGl0bGUpfTwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aXZpdHktbWV0YVwiPiR7bGFuZ0xhYmVsKHMubGFuZ3VhZ2UpfSBcdTAwQjcgJHtmb3JtYXREYXRlU2hvcnQocy5jb21wbGV0ZWRBdCl9PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aXZpdHktbWV0cmljc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHN0cm9uZz4ke3Mud3BtfSBXUE08L3N0cm9uZz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuPiR7cy5hY2N1cmFjeX0lIGFjYzwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+YFxuICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgICAgICAgICA8L2Rpdj5gXG4gICAgICAgICAgfVxuICAgICAgICA8L3NlY3Rpb24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJQcmFjdGljZVZpZXcoKTogc3RyaW5nIHtcbiAgICBjb25zdCBwcmVmcyA9IHRoaXMuZGIuZ2V0QWN0aXZlUHJvZmlsZSgpLnByZWZlcmVuY2VzO1xuICAgIGNvbnN0IGFsbFBhc3NhZ2VzID0gdGhpcy5nZXRBbGxQYXNzYWdlcygpLmZpbHRlcihcbiAgICAgIChwKSA9PiBwLmxhbmd1YWdlID09PSB0aGlzLnByYWN0aWNlTGFuZ3VhZ2VcbiAgICApO1xuICAgIGNvbnN0IGFjdGl2ZVBhc3NhZ2UgPVxuICAgICAgYWxsUGFzc2FnZXMuZmluZCgocCkgPT4gcC5pZCA9PT0gdGhpcy5wcmFjdGljZVBhc3NhZ2VJZCkgPz8gYWxsUGFzc2FnZXNbMF07XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cInZpZXctaGVhZGVyXCI+XG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwicGFnZS10aXRsZVwiPlR5cGluZyBQcmFjdGljZTwvaDE+XG4gICAgICAgICAgPHAgY2xhc3M9XCJwYWdlLXN1YnRpdGxlXCI+UHJhY3RpY2UgaW4gRW5nbGlzaCwgSGluZGksIG9yIE1hcmF0aGkgd2l0aCBsaXZlIGFjY3VyYWN5IGFuZCBXUE0gdGVsZW1ldHJ5LjwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJoZWFkZXItYWN0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWdob3N0XCIgaWQ9XCJidG4tcGF1c2UtdHlwaW5nXCI+XHUyM0Y4IFBhdXNlPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tc2Vjb25kYXJ5XCIgaWQ9XCJidG4tcmVzdGFydC10eXBpbmdcIj5cdTIxQkIgUmVzdGFydDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBpZD1cImJ0bi1maW5pc2gtdHlwaW5nXCI+XHUyNzEzIEZpbmlzaDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8c2VjdGlvbiBjbGFzcz1cImNhcmQgY29udHJvbHMtYmFyXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWdyb3VwXCI+XG4gICAgICAgICAgPGxhYmVsIGZvcj1cInNlbC1wcmFjdGljZS1sYW5nXCI+TGFuZ3VhZ2U8L2xhYmVsPlxuICAgICAgICAgIDxzZWxlY3QgaWQ9XCJzZWwtcHJhY3RpY2UtbGFuZ1wiPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImVuZ2xpc2hcIiAke3RoaXMucHJhY3RpY2VMYW5ndWFnZSA9PT0gJ2VuZ2xpc2gnID8gJ3NlbGVjdGVkJyA6ICcnfT5FbmdsaXNoIChJbmRpYSk8L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJoaW5kaVwiICR7dGhpcy5wcmFjdGljZUxhbmd1YWdlID09PSAnaGluZGknID8gJ3NlbGVjdGVkJyA6ICcnfT5cdTA5MzlcdTA5M0ZcdTA5MjhcdTA5NERcdTA5MjZcdTA5NDAgKEhpbmRpKTwvb3B0aW9uPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cIm1hcmF0aGlcIiAke3RoaXMucHJhY3RpY2VMYW5ndWFnZSA9PT0gJ21hcmF0aGknID8gJ3NlbGVjdGVkJyA6ICcnfT5cdTA5MkVcdTA5MzBcdTA5M0VcdTA5MjBcdTA5NDAgKE1hcmF0aGkpPC9vcHRpb24+XG4gICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWdyb3VwXCI+XG4gICAgICAgICAgPGxhYmVsIGZvcj1cInNlbC1wcmFjdGljZS1sZXZlbFwiPkxldmVsPC9sYWJlbD5cbiAgICAgICAgICA8c2VsZWN0IGlkPVwic2VsLXByYWN0aWNlLWxldmVsXCI+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiYmVnaW5uZXJcIiAke3RoaXMucHJhY3RpY2VMZXZlbCA9PT0gJ2JlZ2lubmVyJyA/ICdzZWxlY3RlZCcgOiAnJ30+QmVnaW5uZXI8L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJpbnRlcm1lZGlhdGVcIiAke3RoaXMucHJhY3RpY2VMZXZlbCA9PT0gJ2ludGVybWVkaWF0ZScgPyAnc2VsZWN0ZWQnIDogJyd9PkludGVybWVkaWF0ZTwvb3B0aW9uPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImFkdmFuY2VkXCIgJHt0aGlzLnByYWN0aWNlTGV2ZWwgPT09ICdhZHZhbmNlZCcgPyAnc2VsZWN0ZWQnIDogJyd9PkFkdmFuY2VkPC9vcHRpb24+XG4gICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWdyb3VwXCI+XG4gICAgICAgICAgPGxhYmVsIGZvcj1cInNlbC1wcmFjdGljZS1kaWZmXCI+RGlmZmljdWx0eTwvbGFiZWw+XG4gICAgICAgICAgPHNlbGVjdCBpZD1cInNlbC1wcmFjdGljZS1kaWZmXCI+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZWFzeVwiICR7dGhpcy5wcmFjdGljZURpZmZpY3VsdHkgPT09ICdlYXN5JyA/ICdzZWxlY3RlZCcgOiAnJ30+RWFzeTwvb3B0aW9uPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cIm1lZGl1bVwiICR7dGhpcy5wcmFjdGljZURpZmZpY3VsdHkgPT09ICdtZWRpdW0nID8gJ3NlbGVjdGVkJyA6ICcnfT5NZWRpdW08L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJkaWZmaWN1bHRcIiAke3RoaXMucHJhY3RpY2VEaWZmaWN1bHR5ID09PSAnZGlmZmljdWx0JyA/ICdzZWxlY3RlZCcgOiAnJ30+RGlmZmljdWx0PC9vcHRpb24+XG4gICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWdyb3VwIGNvbnRyb2wtZ3Jvd1wiPlxuICAgICAgICAgIDxsYWJlbCBmb3I9XCJzZWwtcHJhY3RpY2UtcGFzc2FnZVwiPlBhc3NhZ2U8L2xhYmVsPlxuICAgICAgICAgIDxzZWxlY3QgaWQ9XCJzZWwtcHJhY3RpY2UtcGFzc2FnZVwiPlxuICAgICAgICAgICAgJHthbGxQYXNzYWdlc1xuICAgICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAgIChwKSA9PlxuICAgICAgICAgICAgICAgICAgYDxvcHRpb24gdmFsdWU9XCIke3AuaWR9XCIgJHtwLmlkID09PSBhY3RpdmVQYXNzYWdlPy5pZCA/ICdzZWxlY3RlZCcgOiAnJ30+JHtlc2NhcGVIdG1sKHAudGl0bGUpfSAoJHtwLmRpZmZpY3VsdHl9KTwvb3B0aW9uPmBcbiAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgICR7XG4gICAgICAgICAgdGhpcy5wcmFjdGljZUxhbmd1YWdlICE9PSAnZW5nbGlzaCdcbiAgICAgICAgICAgID8gYDxsYWJlbCBjbGFzcz1cImlubGluZS1jaGVja1wiPlxuICAgICAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwiY2hlY2tib3hcIiBpZD1cImNoay1kZXZhbmFnYXJpLWhlbHBlclwiICR7cHJlZnMuZGV2YW5hZ2FyaVBob25ldGljSGVscGVyID8gJ2NoZWNrZWQnIDogJyd9IC8+XG4gICAgICAgICAgICAgICAgPHNwYW4+SW5TY3JpcHQgS2V5IEhlbHBlcjwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9sYWJlbD5gXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cbiAgICAgIDwvc2VjdGlvbj5cblxuICAgICAgJHt0aGlzLnJlbmRlclR5cGluZ1dvcmtzcGFjZShwcmVmcy5zaG93VmlzdWFsS2V5Ym9hcmQpfVxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclR5cGluZ1dvcmtzcGFjZShzaG93S2V5Ym9hcmQ6IGJvb2xlYW4sIGlzRXhhbSA9IGZhbHNlKTogc3RyaW5nIHtcbiAgICByZXR1cm4gYFxuICAgICAgPHNlY3Rpb24gY2xhc3M9XCJzdGF0cy1zdHJpcFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1waWxsXCI+PHNwYW4+V1BNPC9zcGFuPjxzdHJvbmcgaWQ9XCJzdGF0LXdwbVwiPjA8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtcGlsbFwiPjxzcGFuPkFjY3VyYWN5PC9zcGFuPjxzdHJvbmcgaWQ9XCJzdGF0LWFjY1wiPjEwMCU8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtcGlsbFwiPjxzcGFuPkNQTTwvc3Bhbj48c3Ryb25nIGlkPVwic3RhdC1jcG1cIj4wPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXBpbGxcIj48c3Bhbj5FcnJvcnM8L3NwYW4+PHN0cm9uZyBpZD1cInN0YXQtZXJyXCI+MDwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1waWxsXCI+PHNwYW4+Q29uc2lzdGVuY3k8L3NwYW4+PHN0cm9uZyBpZD1cInN0YXQtY29uc1wiPjEwMCU8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtcGlsbCAke2lzRXhhbSA/ICdzdGF0LXBpbGwtdGltZXInIDogJyd9XCIgaWQ9XCJleGFtLXRpbWVyLWJhZGdlXCI+XG4gICAgICAgICAgPHNwYW4+JHtpc0V4YW0gPyAnUmVtYWluaW5nJyA6ICdFbGFwc2VkJ308L3NwYW4+XG4gICAgICAgICAgPHN0cm9uZyBpZD1cInN0YXQtdGltZVwiPiR7dGhpcy50eXBpbmc/LnRpbWVyLmZvcm1hdFRpbWUoKSA/PyAnMDA6MDAnfTwvc3Ryb25nPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvc2VjdGlvbj5cblxuICAgICAgPGRpdiBjbGFzcz1cInByb2dyZXNzLXRyYWNrXCI+PGRpdiBjbGFzcz1cInByb2dyZXNzLWZpbGxcIiBpZD1cInR5cGluZy1wcm9ncmVzcy1maWxsXCIgc3R5bGU9XCJ3aWR0aDowJVwiPjwvZGl2PjwvZGl2PlxuXG4gICAgICA8c2VjdGlvbiBjbGFzcz1cImNhcmQgdHlwaW5nLXN0YWdlXCIgaWQ9XCJ0eXBpbmctc3RhZ2UtYm94XCIgdGFiaW5kZXg9XCIwXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0eXBpbmctc3RhZ2UtaGludFwiPlxuICAgICAgICAgIDxzcGFuPkNsaWNrIGFueXdoZXJlIGluIHRoZSB0ZXh0IGJveCBhbmQgc3RhcnQgdHlwaW5nLjwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1vbm8tbWV0YVwiPldvcmRzOiA8c3Ryb25nIGlkPVwic3RhdC13b3Jkc1wiPjA8L3N0cm9uZz48L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwidHlwaW5nLXBhc3NhZ2UgJHt0aGlzLnR5cGluZz8ubGFuZ3VhZ2UgIT09ICdlbmdsaXNoJyA/ICdkZXZhbmFnYXJpLXRleHQnIDogJyd9XCIgaWQ9XCJ0eXBpbmctcGFzc2FnZS1kaXNwbGF5XCI+PC9kaXY+XG4gICAgICAgIDx0ZXh0YXJlYVxuICAgICAgICAgIGlkPVwidHlwaW5nLWhpZGRlbi1pbnB1dFwiXG4gICAgICAgICAgY2xhc3M9XCJ0eXBpbmctaGlkZGVuLWlucHV0XCJcbiAgICAgICAgICBhdXRvY29tcGxldGU9XCJvZmZcIlxuICAgICAgICAgIGF1dG9jb3JyZWN0PVwib2ZmXCJcbiAgICAgICAgICBhdXRvY2FwaXRhbGl6ZT1cIm9mZlwiXG4gICAgICAgICAgc3BlbGxjaGVjaz1cImZhbHNlXCJcbiAgICAgICAgICBhcmlhLWxhYmVsPVwiVHlwaW5nIGlucHV0IGFyZWFcIlxuICAgICAgICA+JHtlc2NhcGVIdG1sKHRoaXMudHlwaW5nPy50eXBlZFRleHQgPz8gJycpfTwvdGV4dGFyZWE+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0eXBpbmctcGF1c2VkLW1hc2sgaGlkZGVuXCIgaWQ9XCJ0eXBpbmctcGF1c2VkLW1hc2tcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGF1c2VkLWJveFwiPlxuICAgICAgICAgICAgPGgzPlNlc3Npb24gUGF1c2VkPC9oMz5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBpZD1cImJ0bi1yZXN1bWUtb3ZlcmxheVwiPlx1MjVCNiBSZXN1bWUgVHlwaW5nPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9zZWN0aW9uPlxuXG4gICAgICAke1xuICAgICAgICBzaG93S2V5Ym9hcmRcbiAgICAgICAgICA/IGA8c2VjdGlvbiBjbGFzcz1cImNhcmQga2V5Ym9hcmQtY2FyZFwiIGlkPVwidmlzdWFsLWtleWJvYXJkLWNvbnRhaW5lclwiPjwvc2VjdGlvbj5gXG4gICAgICAgICAgOiAnJ1xuICAgICAgfVxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckV4YW1WaWV3KCk6IHN0cmluZyB7XG4gICAgaWYgKHRoaXMuZXhhbVN0YWdlID09PSAnYWN0aXZlJyAmJiB0aGlzLnR5cGluZykge1xuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInZpZXctaGVhZGVyXCI+XG4gICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxoMSBjbGFzcz1cInBhZ2UtdGl0bGVcIj4ke2VzY2FwZUh0bWwodGhpcy50eXBpbmcudGl0bGUpfTwvaDE+XG4gICAgICAgICAgICA8cCBjbGFzcz1cInBhZ2Utc3VidGl0bGVcIj5FeGFtaW5hdGlvbiBpbiBwcm9ncmVzcyBcdTIwMTQgdGltZXIgd2lsbCBhdXRvbWF0aWNhbGx5IHN1Ym1pdCB3aGVuIHRpbWUgZXhwaXJlcy48L3A+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhlYWRlci1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1naG9zdFwiIGlkPVwiYnRuLXBhdXNlLXR5cGluZ1wiPlx1MjNGOCBQYXVzZTwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tZGFuZ2VyXCIgaWQ9XCJidG4tc3VibWl0LWV4YW0tbm93XCI+U3VibWl0IEV4YW0gTm93PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICAke3RoaXMucmVuZGVyVHlwaW5nV29ya3NwYWNlKGZhbHNlLCB0cnVlKX1cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuZXhhbVN0YWdlID09PSAncmVzdWx0JyAmJiB0aGlzLmxhc3RFeGFtUmVzdWx0KSB7XG4gICAgICBjb25zdCByID0gdGhpcy5sYXN0RXhhbVJlc3VsdDtcbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ2aWV3LWhlYWRlclwiPlxuICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICA8aDEgY2xhc3M9XCJwYWdlLXRpdGxlXCI+RXhhbWluYXRpb24gUmVzdWx0PC9oMT5cbiAgICAgICAgICAgIDxwIGNsYXNzPVwicGFnZS1zdWJ0aXRsZVwiPiR7ZXNjYXBlSHRtbChyLnRpdGxlKX0gXHUwMEI3IENvbXBsZXRlZCAke2Zvcm1hdERhdGVTaG9ydChyLmNvbXBsZXRlZEF0KX08L3A+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhlYWRlci1hY3Rpb25zXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1zZWNvbmRhcnlcIiBpZD1cImJ0bi1leGFtLW5ld1wiPkNvbmZpZ3VyZSBOZXcgRXhhbTwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGRhdGEtcXVpY2stbmF2PVwiaGlzdG9yeVwiPlZpZXcgSGlzdG9yeTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8c2VjdGlvbiBjbGFzcz1cImNhcmQgZXhhbS1yZXN1bHQtaGVyb1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZXN1bHQtYmFkZ2UgJHtyLnBhc3NlZCA/ICdiYWRnZS1wYXNzJyA6ICdiYWRnZS1yZXZpZXcnfVwiPlxuICAgICAgICAgICAgJHtyLnBhc3NlZCA/ICdcdTI3MTMgUVVBTElGSUVEJyA6ICdLRUVQIFBSQUNUSUNJTkcnfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZXN1bHQtcHJpbWFyeS1tZXRyaWNzXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicnBtLWJveFwiPjxzcGFuPk5ldCBXUE08L3NwYW4+PHN0cm9uZz4ke3Iud3BtfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJwbS1ib3hcIj48c3Bhbj5BY2N1cmFjeTwvc3Bhbj48c3Ryb25nPiR7ci5hY2N1cmFjeX0lPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicnBtLWJveFwiPjxzcGFuPkNQTTwvc3Bhbj48c3Ryb25nPiR7ci5jcG19PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicnBtLWJveFwiPjxzcGFuPkNvbnNpc3RlbmN5PC9zcGFuPjxzdHJvbmc+JHtyLmNvbnNpc3RlbmN5fSU8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicmVzdWx0LWRldGFpbC1ncmlkXCI+XG4gICAgICAgICAgICA8ZGl2PjxzcGFuPkNvcnJlY3QgQ2hhcmFjdGVyczwvc3Bhbj48c3Ryb25nPiR7ci5jb3JyZWN0Q2hhcnN9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2PjxzcGFuPkluY29ycmVjdCBDaGFyYWN0ZXJzPC9zcGFuPjxzdHJvbmc+JHtyLmluY29ycmVjdENoYXJzfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgICAgPGRpdj48c3Bhbj5Ub3RhbCBUeXBlZCBXb3Jkczwvc3Bhbj48c3Ryb25nPiR7ci50b3RhbFR5cGVkV29yZHN9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2PjxzcGFuPlRpbWUgRWxhcHNlZDwvc3Bhbj48c3Ryb25nPiR7TWF0aC5yb3VuZChyLmVsYXBzZWRTZWNvbmRzKX1zPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgJHt0aGlzLnJlbmRlck1pc3Rha2VMaXN0SHRtbChyKX1cbiAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgYDtcbiAgICB9XG5cbiAgICBjb25zdCBkdXJhdGlvbnMgPSBbNSwgMTAsIDE1LCAyMCwgMzAsIDYwXTtcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cInZpZXctaGVhZGVyXCI+XG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwicGFnZS10aXRsZVwiPlR5cGluZyBFeGFtaW5hdGlvbjwvaDE+XG4gICAgICAgICAgPHAgY2xhc3M9XCJwYWdlLXN1YnRpdGxlXCI+VGltZWQgY2VydGlmaWNhdGlvbi1zdHlsZSBleGFtcyB3aXRoIGF1dG9tYXRpYyBzdWJtaXNzaW9uIGFuZCBkZXRhaWxlZCBzY29yaW5nLjwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cImV4YW0tc2V0dXAtZ3JpZFwiPlxuICAgICAgICA8c2VjdGlvbiBjbGFzcz1cImNhcmRcIj5cbiAgICAgICAgICA8aDI+RXhhbSBDb25maWd1cmF0aW9uPC9oMj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZm9ybS1zZWN0aW9uXCI+XG4gICAgICAgICAgICA8bGFiZWwgY2xhc3M9XCJmb3JtLWxhYmVsXCI+U2VsZWN0IER1cmF0aW9uPC9sYWJlbD5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJkdXJhdGlvbi1ncmlkXCI+XG4gICAgICAgICAgICAgICR7ZHVyYXRpb25zXG4gICAgICAgICAgICAgICAgLm1hcChcbiAgICAgICAgICAgICAgICAgIChkKSA9PiBgXG4gICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImR1cmF0aW9uLWJ0biAke3RoaXMuZXhhbUR1cmF0aW9uTWludXRlcyA9PT0gZCA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS1leGFtLWR1cj1cIiR7ZH1cIj5cbiAgICAgICAgICAgICAgICAgIDxzdHJvbmc+JHtkfTwvc3Ryb25nPjxzcGFuPm1pbjwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5gXG4gICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZvcm0tcm93LTJcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWdyb3VwXCI+XG4gICAgICAgICAgICAgIDxsYWJlbCBmb3I9XCJzZWwtZXhhbS1sYW5nXCI+TGFuZ3VhZ2U8L2xhYmVsPlxuICAgICAgICAgICAgICA8c2VsZWN0IGlkPVwic2VsLWV4YW0tbGFuZ1wiPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJlbmdsaXNoXCIgJHt0aGlzLmV4YW1MYW5ndWFnZSA9PT0gJ2VuZ2xpc2gnID8gJ3NlbGVjdGVkJyA6ICcnfT5FbmdsaXNoIChJbmRpYSk8L29wdGlvbj5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiaGluZGlcIiAke3RoaXMuZXhhbUxhbmd1YWdlID09PSAnaGluZGknID8gJ3NlbGVjdGVkJyA6ICcnfT5cdTA5MzlcdTA5M0ZcdTA5MjhcdTA5NERcdTA5MjZcdTA5NDAgKEhpbmRpKTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJtYXJhdGhpXCIgJHt0aGlzLmV4YW1MYW5ndWFnZSA9PT0gJ21hcmF0aGknID8gJ3NlbGVjdGVkJyA6ICcnfT5cdTA5MkVcdTA5MzBcdTA5M0VcdTA5MjBcdTA5NDAgKE1hcmF0aGkpPC9vcHRpb24+XG4gICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1ncm91cFwiPlxuICAgICAgICAgICAgICA8bGFiZWwgZm9yPVwic2VsLWV4YW0tZGlmZlwiPkRpZmZpY3VsdHk8L2xhYmVsPlxuICAgICAgICAgICAgICA8c2VsZWN0IGlkPVwic2VsLWV4YW0tZGlmZlwiPlxuICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJlYXN5XCIgJHt0aGlzLmV4YW1EaWZmaWN1bHR5ID09PSAnZWFzeScgPyAnc2VsZWN0ZWQnIDogJyd9PkVhc3k8L29wdGlvbj5cbiAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwibWVkaXVtXCIgJHt0aGlzLmV4YW1EaWZmaWN1bHR5ID09PSAnbWVkaXVtJyA/ICdzZWxlY3RlZCcgOiAnJ30+TWVkaXVtPC9vcHRpb24+XG4gICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImRpZmZpY3VsdFwiICR7dGhpcy5leGFtRGlmZmljdWx0eSA9PT0gJ2RpZmZpY3VsdCcgPyAnc2VsZWN0ZWQnIDogJyd9PkRpZmZpY3VsdDwvb3B0aW9uPlxuICAgICAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeSBidG4tbGcgZnVsbC13aWR0aFwiIGlkPVwiYnRuLXN0YXJ0LWV4YW1cIj5cbiAgICAgICAgICAgIFN0YXJ0ICR7dGhpcy5leGFtRHVyYXRpb25NaW51dGVzfS1NaW51dGUgRXhhbWluYXRpb25cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9zZWN0aW9uPlxuXG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwiY2FyZCBpbnN0cnVjdGlvbnMtY2FyZFwiPlxuICAgICAgICAgIDxoMj5FeGFtaW5hdGlvbiBJbnN0cnVjdGlvbnM8L2gyPlxuICAgICAgICAgIDx1bCBjbGFzcz1cImluc3RydWN0aW9ucy1saXN0XCI+XG4gICAgICAgICAgICA8bGk+PHN0cm9uZz5TdGFuZGFyZCA1LUNoYXIgV1BNOjwvc3Ryb25nPiBDYWxjdWxhdGVkIGFzIDxjb2RlPihDb3JyZWN0IENoYXJhY3RlcnMgLyA1KSAvIE1pbnV0ZXM8L2NvZGU+LjwvbGk+XG4gICAgICAgICAgICA8bGk+PHN0cm9uZz5BY2N1cmFjeSBGb3JtdWxhOjwvc3Ryb25nPiBDYWxjdWxhdGVkIGFzIDxjb2RlPihDb3JyZWN0IENoYXJhY3RlcnMgLyBUb3RhbCBUeXBlZCBDaGFyYWN0ZXJzKSBcdTAwRDcgMTAwPC9jb2RlPi48L2xpPlxuICAgICAgICAgICAgPGxpPjxzdHJvbmc+QXV0b21hdGljIFN1Ym1pc3Npb246PC9zdHJvbmc+IFlvdXIgZXhhbSBzdWJtaXRzIGF1dG9tYXRpY2FsbHkgd2hlbiB0aGUgY291bnRkb3duIHRpbWVyIHJlYWNoZXMgPGNvZGU+MDA6MDA8L2NvZGU+LjwvbGk+XG4gICAgICAgICAgICA8bGk+PHN0cm9uZz5RdWFsaWZ5aW5nIEJlbmNobWFyazo8L3N0cm9uZz4gQWltIGZvciBhdCBsZWFzdCA8c3Ryb25nPjI1IFdQTTwvc3Ryb25nPiB3aXRoIDxzdHJvbmc+ODUlKyBhY2N1cmFjeTwvc3Ryb25nPi48L2xpPlxuICAgICAgICAgICAgPGxpPjxzdHJvbmc+VW5pY29kZSBTdXBwb3J0Ojwvc3Ryb25nPiBGdWxsIERldmFuYWdhcmkgZ3JhcGhlbWUgaGFuZGxpbmcgZm9yIEhpbmRpIGFuZCBNYXJhdGhpIGV4YW1zLjwvbGk+XG4gICAgICAgICAgPC91bD5cbiAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTGVzc29uc1ZpZXcoKTogc3RyaW5nIHtcbiAgICBjb25zdCBjb21wbGV0ZWRJZHMgPSB0aGlzLmRiLmdldENvbXBsZXRlZExlc3NvbklkcygpO1xuICAgIGNvbnN0IGFjdGl2ZSA9XG4gICAgICBCVUlMVElOX0xFU1NPTlMuZmluZCgobCkgPT4gbC5pZCA9PT0gdGhpcy5hY3RpdmVMZXNzb25JZCkgPz8gQlVJTFRJTl9MRVNTT05TWzBdO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ2aWV3LWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxoMSBjbGFzcz1cInBhZ2UtdGl0bGVcIj5TdHJ1Y3R1cmVkIFR5cGluZyBMZXNzb25zPC9oMT5cbiAgICAgICAgICA8cCBjbGFzcz1cInBhZ2Utc3VidGl0bGVcIj5NYXN0ZXIgaG9tZS1yb3cgcG9zdHVyZSwgZmluZ2VyIHBsYWNlbWVudCwgY29tYmluYXRpb25zLCBudW1iZXJzLCBhbmQgRGV2YW5hZ2FyaS48L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaGVhZGVyLWFjdGlvbnNcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1zZWNvbmRhcnlcIiBpZD1cImJ0bi1yZXN0YXJ0LXR5cGluZ1wiPlx1MjFCQiBSZXN0YXJ0IExlc3NvbjwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwibGVzc29ucy1sYXlvdXRcIj5cbiAgICAgICAgPGFzaWRlIGNsYXNzPVwiY2FyZCBsZXNzb25zLXNpZGViYXJcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxoMj5DdXJyaWN1bHVtICgke2NvbXBsZXRlZElkcy5zaXplfS8ke0JVSUxUSU5fTEVTU09OUy5sZW5ndGh9KTwvaDI+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxlc3Nvbi1saXN0XCI+XG4gICAgICAgICAgICAke0JVSUxUSU5fTEVTU09OUy5tYXAoXG4gICAgICAgICAgICAgIChsKSA9PiBgXG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJsZXNzb24taXRlbSAke2wuaWQgPT09IGFjdGl2ZS5pZCA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS1sZXNzb24taWQ9XCIke2wuaWR9XCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImxlc3Nvbi1udW0gJHtjb21wbGV0ZWRJZHMuaGFzKGwuaWQpID8gJ2RvbmUnIDogJyd9XCI+XG4gICAgICAgICAgICAgICAgICAke2NvbXBsZXRlZElkcy5oYXMobC5pZCkgPyAnXHUyNzEzJyA6IGwub3JkZXJ9XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImxlc3Nvbi1tZXRhXCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVzc29uLWl0ZW0tdGl0bGVcIj4ke2VzY2FwZUh0bWwobC50aXRsZSl9PC9kaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGVzc29uLWl0ZW0tc3ViXCI+JHtlc2NhcGVIdG1sKGwuY2F0ZWdvcnkpfSBcdTAwQjcgR29hbCAke2wudGFyZ2V0V3BtfSBXUE08L2Rpdj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9idXR0b24+YFxuICAgICAgICAgICAgKS5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9hc2lkZT5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwibGVzc29uLW1haW5cIj5cbiAgICAgICAgICA8c2VjdGlvbiBjbGFzcz1cImNhcmQgbGVzc29uLWJhbm5lclwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImxlc3Nvbi1iYW5uZXItY2F0XCI+JHtlc2NhcGVIdG1sKGFjdGl2ZS5jYXRlZ29yeSl9IFx1MDBCNyAke2FjdGl2ZS5kaWZmaWN1bHR5LnRvVXBwZXJDYXNlKCl9PC9kaXY+XG4gICAgICAgICAgICAgIDxoMj5MZXNzb24gJHthY3RpdmUub3JkZXJ9OiAke2VzY2FwZUh0bWwoYWN0aXZlLnRpdGxlKX08L2gyPlxuICAgICAgICAgICAgICA8cCBjbGFzcz1cImZpbmdlci10aXBcIj5cdUQ4M0RcdUREOTAgPHN0cm9uZz5GaW5nZXIgR3VpZGU6PC9zdHJvbmc+ICR7ZXNjYXBlSHRtbChhY3RpdmUuZmluZ2VyVGlwKX08L3A+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJsZXNzb24tZ29hbHNcIj5cbiAgICAgICAgICAgICAgPHNwYW4+VGFyZ2V0OiA8c3Ryb25nPiR7YWN0aXZlLnRhcmdldFdwbX0gV1BNPC9zdHJvbmc+PC9zcGFuPlxuICAgICAgICAgICAgICA8c3Bhbj5BY2N1cmFjeTogPHN0cm9uZz4ke2FjdGl2ZS50YXJnZXRBY2N1cmFjeX0lPC9zdHJvbmc+PC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9zZWN0aW9uPlxuXG4gICAgICAgICAgJHt0aGlzLnJlbmRlclR5cGluZ1dvcmtzcGFjZSh0cnVlKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJMaWJyYXJ5VmlldygpOiBzdHJpbmcge1xuICAgIGNvbnN0IHBhc3NhZ2VzID0gdGhpcy5nZXRGaWx0ZXJlZFBhc3NhZ2VzKCk7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ2aWV3LWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxoMSBjbGFzcz1cInBhZ2UtdGl0bGVcIj5QYXNzYWdlIExpYnJhcnk8L2gxPlxuICAgICAgICAgIDxwIGNsYXNzPVwicGFnZS1zdWJ0aXRsZVwiPkJyb3dzZSBjdXJhdGVkIEVuZ2xpc2gsIEhpbmRpLCBhbmQgTWFyYXRoaSBwYXNzYWdlcyBvciBhZGQgeW91ciBvd24gY3VzdG9tIHRleHQuPC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImhlYWRlci1hY3Rpb25zXCI+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGlkPVwiYnRuLW9wZW4tYWRkLXBhc3NhZ2VcIj4rIEFkZCBDdXN0b20gUGFzc2FnZTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8c2VjdGlvbiBjbGFzcz1cImNhcmQgY29udHJvbHMtYmFyXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjb250cm9sLWdyb3VwIGNvbnRyb2wtZ3Jvd1wiPlxuICAgICAgICAgIDxsYWJlbCBmb3I9XCJpbnAtbGliLXNlYXJjaFwiPlNlYXJjaCBQYXNzYWdlczwvbGFiZWw+XG4gICAgICAgICAgPGlucHV0IHR5cGU9XCJ0ZXh0XCIgaWQ9XCJpbnAtbGliLXNlYXJjaFwiIHBsYWNlaG9sZGVyPVwiU2VhcmNoIGJ5IHRpdGxlLCB0b3BpYywgb3IgdGV4dC4uLlwiIHZhbHVlPVwiJHtlc2NhcGVIdG1sKHRoaXMubGliU2VhcmNoKX1cIiAvPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtZ3JvdXBcIj5cbiAgICAgICAgICA8bGFiZWwgZm9yPVwic2VsLWxpYi1sYW5nXCI+TGFuZ3VhZ2U8L2xhYmVsPlxuICAgICAgICAgIDxzZWxlY3QgaWQ9XCJzZWwtbGliLWxhbmdcIj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJhbGxcIiAke3RoaXMubGliTGFuZyA9PT0gJ2FsbCcgPyAnc2VsZWN0ZWQnIDogJyd9PkFsbCBMYW5ndWFnZXM8L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJlbmdsaXNoXCIgJHt0aGlzLmxpYkxhbmcgPT09ICdlbmdsaXNoJyA/ICdzZWxlY3RlZCcgOiAnJ30+RW5nbGlzaCAoSU4pPC9vcHRpb24+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiaGluZGlcIiAke3RoaXMubGliTGFuZyA9PT0gJ2hpbmRpJyA/ICdzZWxlY3RlZCcgOiAnJ30+XHUwOTM5XHUwOTNGXHUwOTI4XHUwOTREXHUwOTI2XHUwOTQwIChIaW5kaSk8L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJtYXJhdGhpXCIgJHt0aGlzLmxpYkxhbmcgPT09ICdtYXJhdGhpJyA/ICdzZWxlY3RlZCcgOiAnJ30+XHUwOTJFXHUwOTMwXHUwOTNFXHUwOTIwXHUwOTQwIChNYXJhdGhpKTwvb3B0aW9uPlxuICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtZ3JvdXBcIj5cbiAgICAgICAgICA8bGFiZWwgZm9yPVwic2VsLWxpYi1kaWZmXCI+RGlmZmljdWx0eTwvbGFiZWw+XG4gICAgICAgICAgPHNlbGVjdCBpZD1cInNlbC1saWItZGlmZlwiPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImFsbFwiICR7dGhpcy5saWJEaWZmID09PSAnYWxsJyA/ICdzZWxlY3RlZCcgOiAnJ30+QWxsIExldmVsczwvb3B0aW9uPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImVhc3lcIiAke3RoaXMubGliRGlmZiA9PT0gJ2Vhc3knID8gJ3NlbGVjdGVkJyA6ICcnfT5FYXN5PC9vcHRpb24+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwibWVkaXVtXCIgJHt0aGlzLmxpYkRpZmYgPT09ICdtZWRpdW0nID8gJ3NlbGVjdGVkJyA6ICcnfT5NZWRpdW08L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJkaWZmaWN1bHRcIiAke3RoaXMubGliRGlmZiA9PT0gJ2RpZmZpY3VsdCcgPyAnc2VsZWN0ZWQnIDogJyd9PkRpZmZpY3VsdDwvb3B0aW9uPlxuICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtZ3JvdXBcIj5cbiAgICAgICAgICA8bGFiZWwgZm9yPVwic2VsLWxpYi1zcmNcIj5Tb3VyY2U8L2xhYmVsPlxuICAgICAgICAgIDxzZWxlY3QgaWQ9XCJzZWwtbGliLXNyY1wiPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImFsbFwiICR7dGhpcy5saWJTb3VyY2UgPT09ICdhbGwnID8gJ3NlbGVjdGVkJyA6ICcnfT5BbGw8L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJidWlsdGluXCIgJHt0aGlzLmxpYlNvdXJjZSA9PT0gJ2J1aWx0aW4nID8gJ3NlbGVjdGVkJyA6ICcnfT5CdWlsdC1pbjwvb3B0aW9uPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImN1c3RvbVwiICR7dGhpcy5saWJTb3VyY2UgPT09ICdjdXN0b20nID8gJ3NlbGVjdGVkJyA6ICcnfT5DdXN0b208L29wdGlvbj5cbiAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L3NlY3Rpb24+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJwYXNzYWdlLWdyaWRcIj5cbiAgICAgICAgJHtcbiAgICAgICAgICBwYXNzYWdlcy5sZW5ndGggPT09IDBcbiAgICAgICAgICAgID8gYDxkaXYgY2xhc3M9XCJjYXJkIGVtcHR5LXN0YXRlXCI+PHA+Tm8gcGFzc2FnZXMgbWF0Y2ggeW91ciBmaWx0ZXIuPC9wPjwvZGl2PmBcbiAgICAgICAgICAgIDogcGFzc2FnZXNcbiAgICAgICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAgICAgKHApID0+IGBcbiAgICAgICAgICAgICAgPGFydGljbGUgY2xhc3M9XCJjYXJkIHBhc3NhZ2UtY2FyZFwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYXNzYWdlLWNhcmQtdG9wXCI+XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJhZGdlIGJhZGdlLSR7cC5kaWZmaWN1bHR5fVwiPiR7cC5kaWZmaWN1bHR5fTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYmFkZ2UgYmFkZ2UtbGFuZ1wiPiR7bGFuZ0xhYmVsKHAubGFuZ3VhZ2UpfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICR7cC5pc0N1c3RvbSA/ICc8c3BhbiBjbGFzcz1cImJhZGdlIGJhZGdlLWN1c3RvbVwiPkN1c3RvbTwvc3Bhbj4nIDogJyd9XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGgzPiR7ZXNjYXBlSHRtbChwLnRpdGxlKX08L2gzPlxuICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwicGFzc2FnZS1wcmV2aWV3ICR7cC5sYW5ndWFnZSAhPT0gJ2VuZ2xpc2gnID8gJ2RldmFuYWdhcmktdGV4dCcgOiAnJ31cIj4ke2VzY2FwZUh0bWwocC50ZXh0LnNsaWNlKDAsIDE0MCkpfSR7cC50ZXh0Lmxlbmd0aCA+IDE0MCA/ICdcdTIwMjYnIDogJyd9PC9wPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYXNzYWdlLWNhcmQtZm9vdFwiPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtb25vLW1ldGFcIj4ke3NwbGl0R3JhcGhlbWVzKHAudGV4dCkubGVuZ3RofSBjaGFyczwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYXNzYWdlLWNhcmQtYnRuc1wiPlxuICAgICAgICAgICAgICAgICAgICAke3AuaXNDdXN0b20gPyBgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tZ2hvc3QgYnRuLXNtXCIgZGF0YS1kZWxldGUtcGFzc2FnZT1cIiR7cC5pZH1cIj5EZWxldGU8L2J1dHRvbj5gIDogJyd9XG4gICAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnkgYnRuLXNtXCIgZGF0YS1wcmFjdGljZS1wYXNzYWdlPVwiJHtwLmlkfVwiPlByYWN0aWNlIFx1MjE5MjwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvYXJ0aWNsZT5gXG4gICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIC5qb2luKCcnKVxuICAgICAgICB9XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJIaXN0b3J5VmlldygpOiBzdHJpbmcge1xuICAgIGNvbnN0IGZpbHRlcmVkID0gdGhpcy5nZXRGaWx0ZXJlZEhpc3RvcnkoKTtcbiAgICBjb25zdCBzdGF0cyA9IHRoaXMuZGIuZ2V0UHJvZmlsZVN0YXRzKCk7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cInZpZXctaGVhZGVyXCI+XG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwicGFnZS10aXRsZVwiPlJlc3VsdHMgJiBIaXN0b3J5PC9oMT5cbiAgICAgICAgICA8cCBjbGFzcz1cInBhZ2Utc3VidGl0bGVcIj5SZXZpZXcgY29tcGxldGVkIHByYWN0aWNlIHJ1bnMsIGV4YW1zLCBwcm9ncmVzcyBjaGFydHMsIGFuZCBtaXN0YWtlIHBhdHRlcm5zLjwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPHNlY3Rpb24gY2xhc3M9XCJjYXJkXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLWhlYWRlclwiPlxuICAgICAgICAgIDxoMj5TcGVlZCAmIEFjY3VyYWN5IE92ZXIgVGltZTwvaDI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJtb25vLW1ldGFcIj5BdmcgJHtzdGF0cy5hdmVyYWdlV3BtfSBXUE0gXHUwMEI3IEJlc3QgJHtzdGF0cy5iZXN0V3BtfSBXUE0gXHUwMEI3ICR7c3RhdHMuYXZlcmFnZUFjY3VyYWN5fSUgQWNjPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNoYXJ0LXdyYXBcIj5cbiAgICAgICAgICA8Y2FudmFzIGlkPVwiaGlzdG9yeS1wcm9ncmVzcy1jaGFydFwiPjwvY2FudmFzPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvc2VjdGlvbj5cblxuICAgICAgPHNlY3Rpb24gY2xhc3M9XCJjYXJkIGNvbnRyb2xzLWJhclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1ncm91cFwiPlxuICAgICAgICAgIDxsYWJlbCBmb3I9XCJzZWwtaGlzdC1tb2RlXCI+TW9kZTwvbGFiZWw+XG4gICAgICAgICAgPHNlbGVjdCBpZD1cInNlbC1oaXN0LW1vZGVcIj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJhbGxcIiAke3RoaXMuaGlzdG9yeU1vZGUgPT09ICdhbGwnID8gJ3NlbGVjdGVkJyA6ICcnfT5BbGwgTW9kZXM8L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJwcmFjdGljZVwiICR7dGhpcy5oaXN0b3J5TW9kZSA9PT0gJ3ByYWN0aWNlJyA/ICdzZWxlY3RlZCcgOiAnJ30+UHJhY3RpY2U8L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJleGFtXCIgJHt0aGlzLmhpc3RvcnlNb2RlID09PSAnZXhhbScgPyAnc2VsZWN0ZWQnIDogJyd9PkV4YW1pbmF0aW9uPC9vcHRpb24+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwibGVzc29uXCIgJHt0aGlzLmhpc3RvcnlNb2RlID09PSAnbGVzc29uJyA/ICdzZWxlY3RlZCcgOiAnJ30+TGVzc29uPC9vcHRpb24+XG4gICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1ncm91cFwiPlxuICAgICAgICAgIDxsYWJlbCBmb3I9XCJzZWwtaGlzdC1sYW5nXCI+TGFuZ3VhZ2U8L2xhYmVsPlxuICAgICAgICAgIDxzZWxlY3QgaWQ9XCJzZWwtaGlzdC1sYW5nXCI+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiYWxsXCIgJHt0aGlzLmhpc3RvcnlMYW5nID09PSAnYWxsJyA/ICdzZWxlY3RlZCcgOiAnJ30+QWxsIExhbmd1YWdlczwvb3B0aW9uPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImVuZ2xpc2hcIiAke3RoaXMuaGlzdG9yeUxhbmcgPT09ICdlbmdsaXNoJyA/ICdzZWxlY3RlZCcgOiAnJ30+RW5nbGlzaCAoSU4pPC9vcHRpb24+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiaGluZGlcIiAke3RoaXMuaGlzdG9yeUxhbmcgPT09ICdoaW5kaScgPyAnc2VsZWN0ZWQnIDogJyd9Plx1MDkzOVx1MDkzRlx1MDkyOFx1MDk0RFx1MDkyNlx1MDk0MCAoSGluZGkpPC9vcHRpb24+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwibWFyYXRoaVwiICR7dGhpcy5oaXN0b3J5TGFuZyA9PT0gJ21hcmF0aGknID8gJ3NlbGVjdGVkJyA6ICcnfT5cdTA5MkVcdTA5MzBcdTA5M0VcdTA5MjBcdTA5NDAgKE1hcmF0aGkpPC9vcHRpb24+XG4gICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9zZWN0aW9uPlxuXG4gICAgICA8c2VjdGlvbiBjbGFzcz1cImNhcmQgdGFibGUtY2FyZFwiPlxuICAgICAgICAke1xuICAgICAgICAgIGZpbHRlcmVkLmxlbmd0aCA9PT0gMFxuICAgICAgICAgICAgPyBgPGRpdiBjbGFzcz1cImVtcHR5LXN0YXRlXCI+PHA+Tm8gaGlzdG9yeSByZWNvcmRzIGZvdW5kIGZvciB0aGlzIGZpbHRlci48L3A+PC9kaXY+YFxuICAgICAgICAgICAgOiBgPHRhYmxlIGNsYXNzPVwiZGF0YS10YWJsZVwiPlxuICAgICAgICAgICAgICAgIDx0aGVhZD5cbiAgICAgICAgICAgICAgICAgIDx0cj5cbiAgICAgICAgICAgICAgICAgICAgPHRoPkRhdGU8L3RoPlxuICAgICAgICAgICAgICAgICAgICA8dGg+TW9kZTwvdGg+XG4gICAgICAgICAgICAgICAgICAgIDx0aD5UaXRsZTwvdGg+XG4gICAgICAgICAgICAgICAgICAgIDx0aD5MYW5ndWFnZTwvdGg+XG4gICAgICAgICAgICAgICAgICAgIDx0aD5XUE08L3RoPlxuICAgICAgICAgICAgICAgICAgICA8dGg+QWNjdXJhY3k8L3RoPlxuICAgICAgICAgICAgICAgICAgICA8dGg+Q1BNPC90aD5cbiAgICAgICAgICAgICAgICAgICAgPHRoPkVycm9yczwvdGg+XG4gICAgICAgICAgICAgICAgICAgIDx0aD5BY3Rpb248L3RoPlxuICAgICAgICAgICAgICAgICAgPC90cj5cbiAgICAgICAgICAgICAgICA8L3RoZWFkPlxuICAgICAgICAgICAgICAgIDx0Ym9keT5cbiAgICAgICAgICAgICAgICAgICR7ZmlsdGVyZWRcbiAgICAgICAgICAgICAgICAgICAgLm1hcChcbiAgICAgICAgICAgICAgICAgICAgICAocykgPT4gYFxuICAgICAgICAgICAgICAgICAgICA8dHI+XG4gICAgICAgICAgICAgICAgICAgICAgPHRkPiR7Zm9ybWF0RGF0ZVNob3J0KHMuY29tcGxldGVkQXQpfTwvdGQ+XG4gICAgICAgICAgICAgICAgICAgICAgPHRkPjxzcGFuIGNsYXNzPVwiYmFkZ2UgYmFkZ2UtJHtzLm1vZGV9XCI+JHtzLm1vZGV9PC9zcGFuPjwvdGQ+XG4gICAgICAgICAgICAgICAgICAgICAgPHRkPiR7ZXNjYXBlSHRtbChzLnRpdGxlKX08L3RkPlxuICAgICAgICAgICAgICAgICAgICAgIDx0ZD4ke2xhbmdMYWJlbChzLmxhbmd1YWdlKX08L3RkPlxuICAgICAgICAgICAgICAgICAgICAgIDx0ZD48c3Ryb25nPiR7cy53cG19PC9zdHJvbmc+PC90ZD5cbiAgICAgICAgICAgICAgICAgICAgICA8dGQ+JHtzLmFjY3VyYWN5fSU8L3RkPlxuICAgICAgICAgICAgICAgICAgICAgIDx0ZD4ke3MuY3BtfTwvdGQ+XG4gICAgICAgICAgICAgICAgICAgICAgPHRkPiR7cy5pbmNvcnJlY3RDaGFyc308L3RkPlxuICAgICAgICAgICAgICAgICAgICAgIDx0ZD48YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1naG9zdCBidG4tc21cIiBkYXRhLXJldmlldy1zZXNzaW9uPVwiJHtzLmlkfVwiPlJldmlldzwvYnV0dG9uPjwvdGQ+XG4gICAgICAgICAgICAgICAgICAgIDwvdHI+YFxuICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgICAgICAgICA8L3Rib2R5PlxuICAgICAgICAgICAgICA8L3RhYmxlPmBcbiAgICAgICAgfVxuICAgICAgPC9zZWN0aW9uPlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclByb2ZpbGVzVmlldygpOiBzdHJpbmcge1xuICAgIGNvbnN0IHByb2ZpbGVzID0gdGhpcy5kYi5nZXRQcm9maWxlcygpO1xuICAgIGNvbnN0IGFjdGl2ZUlkID0gdGhpcy5kYi5nZXRBY3RpdmVQcm9maWxlKCkuaWQ7XG5cbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cInZpZXctaGVhZGVyXCI+XG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwicGFnZS10aXRsZVwiPlVzZXIgUHJvZmlsZXM8L2gxPlxuICAgICAgICAgIDxwIGNsYXNzPVwicGFnZS1zdWJ0aXRsZVwiPktlZXAgZWFjaCB0eXBpc3QncyBoaXN0b3J5LCBzdGF0aXN0aWNzLCBhbmQgcHJlZmVyZW5jZXMgbmVhdGx5IHNlcGFyYXRlZC48L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxzZWN0aW9uIGNsYXNzPVwiY2FyZCBjcmVhdGUtcHJvZmlsZS1jYXJkXCI+XG4gICAgICAgIDxoMj5DcmVhdGUgTmV3IFByb2ZpbGU8L2gyPlxuICAgICAgICA8Zm9ybSBpZD1cImZvcm0tY3JlYXRlLXByb2ZpbGVcIiBjbGFzcz1cImlubGluZS1mb3JtXCI+XG4gICAgICAgICAgPGlucHV0IHR5cGU9XCJ0ZXh0XCIgaWQ9XCJpbnAtbmV3LXByb2ZpbGUtbmFtZVwiIHBsYWNlaG9sZGVyPVwiRW50ZXIgcHJvZmlsZSBkaXNwbGF5IG5hbWUgKGUuZy4gQWFyYXYsIE9mZmljZSBEZXNrKVwiIG1heGxlbmd0aD1cIjQwXCIgcmVxdWlyZWQgLz5cbiAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJzdWJtaXRcIiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiPisgQ3JlYXRlIFByb2ZpbGU8L2J1dHRvbj5cbiAgICAgICAgPC9mb3JtPlxuICAgICAgPC9zZWN0aW9uPlxuXG4gICAgICA8ZGl2IGNsYXNzPVwicHJvZmlsZXMtZ3JpZFwiPlxuICAgICAgICAke3Byb2ZpbGVzXG4gICAgICAgICAgLm1hcCgocCkgPT4ge1xuICAgICAgICAgICAgY29uc3Qgc3QgPSB0aGlzLmRiLmdldFByb2ZpbGVTdGF0cyhwLmlkKTtcbiAgICAgICAgICAgIGNvbnN0IGlzQWN0aXZlID0gcC5pZCA9PT0gYWN0aXZlSWQ7XG4gICAgICAgICAgICBjb25zdCBpc1JlbmFtaW5nID0gdGhpcy5yZW5hbWluZ1Byb2ZpbGVJZCA9PT0gcC5pZDtcbiAgICAgICAgICAgIHJldHVybiBgXG4gICAgICAgICAgICA8YXJ0aWNsZSBjbGFzcz1cImNhcmQgcHJvZmlsZS1jYXJkICR7aXNBY3RpdmUgPyAncHJvZmlsZS1jYXJkLWFjdGl2ZScgOiAnJ31cIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInByb2ZpbGUtY2FyZC1oZWFkXCI+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJhdmF0YXItYmFkZ2UgYXZhdGFyLWxnXCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiR7cC5hdmF0YXJDb2xvcn1cIj4ke2VzY2FwZUh0bWwocC5uYW1lLnNsaWNlKDAsIDIpLnRvVXBwZXJDYXNlKCkpfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZmlsZS1jYXJkLXRpdGxlXCI+XG4gICAgICAgICAgICAgICAgICAke1xuICAgICAgICAgICAgICAgICAgICBpc1JlbmFtaW5nXG4gICAgICAgICAgICAgICAgICAgICAgPyBgPGZvcm0gY2xhc3M9XCJyZW5hbWUtZm9ybVwiIGRhdGEtcmVuYW1lLXN1Ym1pdD1cIiR7cC5pZH1cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJ0ZXh0XCIgaWQ9XCJpbnAtcmVuYW1lLXByb2ZpbGVcIiB2YWx1ZT1cIiR7ZXNjYXBlSHRtbChwLm5hbWUpfVwiIG1heGxlbmd0aD1cIjQwXCIgcmVxdWlyZWQgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwic3VibWl0XCIgY2xhc3M9XCJidG4gYnRuLXByaW1hcnkgYnRuLXNtXCI+U2F2ZTwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9mb3JtPmBcbiAgICAgICAgICAgICAgICAgICAgICA6IGA8aDM+JHtlc2NhcGVIdG1sKHAubmFtZSl9PC9oMz5gXG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1vbm8tbWV0YVwiPiR7aXNBY3RpdmUgPyAnXHUyNUNGIEFjdGl2ZSBQcm9maWxlJyA6ICdMb2NhbCBQcm9maWxlJ308L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvZmlsZS1jYXJkLXN0YXRzXCI+XG4gICAgICAgICAgICAgICAgPGRpdj48c3Bhbj5UZXN0czwvc3Bhbj48c3Ryb25nPiR7c3QudG90YWxUZXN0c308L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2PjxzcGFuPkF2ZyBXUE08L3NwYW4+PHN0cm9uZz4ke3N0LmF2ZXJhZ2VXcG19PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdj48c3Bhbj5CZXN0IFdQTTwvc3Bhbj48c3Ryb25nPiR7c3QuYmVzdFdwbX08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2PjxzcGFuPkFjY3VyYWN5PC9zcGFuPjxzdHJvbmc+JHtzdC5hdmVyYWdlQWNjdXJhY3l9JTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInByb2ZpbGUtY2FyZC1hY3Rpb25zXCI+XG4gICAgICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgICAgIGlzQWN0aXZlXG4gICAgICAgICAgICAgICAgICAgID8gYDxzcGFuIGNsYXNzPVwiYmFkZ2UgYmFkZ2UtcGFzc1wiPkN1cnJlbnQ8L3NwYW4+YFxuICAgICAgICAgICAgICAgICAgICA6IGA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5IGJ0bi1zbVwiIGRhdGEtc3dpdGNoLXByb2ZpbGU9XCIke3AuaWR9XCI+U3dpdGNoPC9idXR0b24+YFxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1naG9zdCBidG4tc21cIiBkYXRhLXN0YXJ0LXJlbmFtZT1cIiR7cC5pZH1cIj5SZW5hbWU8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAke1xuICAgICAgICAgICAgICAgICAgcHJvZmlsZXMubGVuZ3RoID4gMVxuICAgICAgICAgICAgICAgICAgICA/IGA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1naG9zdCBidG4tc20gZGFuZ2VyLXRleHRcIiBkYXRhLWRlbGV0ZS1wcm9maWxlPVwiJHtwLmlkfVwiPkRlbGV0ZTwvYnV0dG9uPmBcbiAgICAgICAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2FydGljbGU+YDtcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclNldHRpbmdzVmlldygpOiBzdHJpbmcge1xuICAgIGNvbnN0IHByZWZzID0gdGhpcy5kYi5nZXRBY3RpdmVQcm9maWxlKCkucHJlZmVyZW5jZXM7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ2aWV3LWhlYWRlclwiPlxuICAgICAgICA8ZGl2PlxuICAgICAgICAgIDxoMSBjbGFzcz1cInBhZ2UtdGl0bGVcIj5TZXR0aW5nczwvaDE+XG4gICAgICAgICAgPHAgY2xhc3M9XCJwYWdlLXN1YnRpdGxlXCI+UGVyc29uYWxpc2UgdGhlbWUsIHR5cG9ncmFwaHksIGF1ZGlvIGZlZWRiYWNrLCB0eXBpbmcgcnVsZXMsIGFuZCBsb2NhbCBiYWNrdXBzLjwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cInNldHRpbmdzLWdyaWRcIj5cbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJjYXJkXCI+XG4gICAgICAgICAgPGgyPkFwcGVhcmFuY2UgJiBUeXBvZ3JhcGh5PC9oMj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2V0dGluZy1yb3dcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxzdHJvbmc+QXBwbGljYXRpb24gVGhlbWU8L3N0cm9uZz5cbiAgICAgICAgICAgICAgPHA+U3dpdGNoIGJldHdlZW4gY3Jpc3AgTGlnaHQgYW5kIGxvdy1nbGFyZSBEYXJrIHdvcmtzcGFjZS48L3A+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWdtZW50ZWRcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNlZy1idG4gJHtwcmVmcy50aGVtZSA9PT0gJ2xpZ2h0JyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS1zZXQtdGhlbWU9XCJsaWdodFwiPkxpZ2h0PC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJzZWctYnRuICR7cHJlZnMudGhlbWUgPT09ICdkYXJrJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS1zZXQtdGhlbWU9XCJkYXJrXCI+RGFyazwvYnV0dG9uPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2V0dGluZy1yb3dcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxzdHJvbmc+VHlwaW5nIFBhc3NhZ2UgRm9udCBTaXplICg8c3BhbiBpZD1cImxibC1mb250LXNpemVcIj4ke3ByZWZzLmZvbnRTaXplfXB4PC9zcGFuPik8L3N0cm9uZz5cbiAgICAgICAgICAgICAgPHA+QWRqdXN0IHBhc3NhZ2UgdGV4dCBsZWdpYmlsaXR5IGZyb20gMTZweCB0byAzMnB4LjwvcD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJyYW5nZVwiIGlkPVwicm5nLWZvbnQtc2l6ZVwiIG1pbj1cIjE2XCIgbWF4PVwiMzJcIiBzdGVwPVwiMVwiIHZhbHVlPVwiJHtwcmVmcy5mb250U2l6ZX1cIiAvPlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNldHRpbmctcm93XCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8c3Ryb25nPkRlZmF1bHQgVHlwaW5nIExhbmd1YWdlPC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxwPlByZS1zZWxlY3RlZCBsYW5ndWFnZSBmb3IgUHJhY3RpY2UgYW5kIEV4YW1pbmF0aW9ucy48L3A+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxzZWxlY3QgaWQ9XCJzZWwtZGVmYXVsdC1sYW5nXCI+XG4gICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJlbmdsaXNoXCIgJHtwcmVmcy5kZWZhdWx0TGFuZ3VhZ2UgPT09ICdlbmdsaXNoJyA/ICdzZWxlY3RlZCcgOiAnJ30+RW5nbGlzaCAoSW5kaWEpPC9vcHRpb24+XG4gICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJoaW5kaVwiICR7cHJlZnMuZGVmYXVsdExhbmd1YWdlID09PSAnaGluZGknID8gJ3NlbGVjdGVkJyA6ICcnfT5cdTA5MzlcdTA5M0ZcdTA5MjhcdTA5NERcdTA5MjZcdTA5NDAgKEhpbmRpKTwvb3B0aW9uPlxuICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwibWFyYXRoaVwiICR7cHJlZnMuZGVmYXVsdExhbmd1YWdlID09PSAnbWFyYXRoaScgPyAnc2VsZWN0ZWQnIDogJyd9Plx1MDkyRVx1MDkzMFx1MDkzRVx1MDkyMFx1MDk0MCAoTWFyYXRoaSk8L29wdGlvbj5cbiAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L3NlY3Rpb24+XG5cbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJjYXJkXCI+XG4gICAgICAgICAgPGgyPkF1ZGlvICYgVHlwaW5nIFByZWZlcmVuY2VzPC9oMj5cbiAgICAgICAgICA8bGFiZWwgY2xhc3M9XCJzZXR0aW5nLXRvZ2dsZVwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPHN0cm9uZz5LZXlzdHJva2UgJiBDb21wbGV0aW9uIFNvdW5kIEVmZmVjdHM8L3N0cm9uZz5cbiAgICAgICAgICAgICAgPHA+U3VidGxlIG1lY2hhbmljYWwgY2xpY2ssIGVycm9yIGZlZWRiYWNrLCBhbmQgZmluaXNoIGNoaW1lLjwvcD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJjaGVja2JveFwiIGlkPVwiY2hrLXNvdW5kLWVuYWJsZWRcIiAke3ByZWZzLnNvdW5kRW5hYmxlZCA/ICdjaGVja2VkJyA6ICcnfSAvPlxuICAgICAgICAgIDwvbGFiZWw+XG5cbiAgICAgICAgICA8bGFiZWwgY2xhc3M9XCJzZXR0aW5nLXRvZ2dsZVwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPHN0cm9uZz5BbWJpZW50IEZvY3VzIE11c2ljPC9zdHJvbmc+XG4gICAgICAgICAgICAgIDxwPlNvZnQsIGNhbG0gaW5zdHJ1bWVudGFsIGJhY2tncm91bmQgbG9vcCB3aGlsZSBwcmFjdGljaW5nLjwvcD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJjaGVja2JveFwiIGlkPVwiY2hrLWFtYmllbnQtZW5hYmxlZFwiICR7cHJlZnMuYW1iaWVudE11c2ljRW5hYmxlZCA/ICdjaGVja2VkJyA6ICcnfSAvPlxuICAgICAgICAgIDwvbGFiZWw+XG5cbiAgICAgICAgICA8bGFiZWwgY2xhc3M9XCJzZXR0aW5nLXRvZ2dsZVwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPHN0cm9uZz5TaG93IFZpc3VhbCBGaW5nZXIgS2V5Ym9hcmQgaW4gUHJhY3RpY2U8L3N0cm9uZz5cbiAgICAgICAgICAgICAgPHA+RGlzcGxheXMgY29sb3VyLWNvZGVkIGZpbmdlciBwbGFjZW1lbnQgYmVsb3cgdGhlIHR5cGluZyBib3guPC9wPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8aW5wdXQgdHlwZT1cImNoZWNrYm94XCIgaWQ9XCJjaGstc2hvdy12a1wiICR7cHJlZnMuc2hvd1Zpc3VhbEtleWJvYXJkID8gJ2NoZWNrZWQnIDogJyd9IC8+XG4gICAgICAgICAgPC9sYWJlbD5cblxuICAgICAgICAgIDxsYWJlbCBjbGFzcz1cInNldHRpbmctdG9nZ2xlXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8c3Ryb25nPkJ1aWx0LWluIERldmFuYWdhcmkgSW5TY3JpcHQgS2V5IEhlbHBlcjwvc3Ryb25nPlxuICAgICAgICAgICAgICA8cD5NYXAgRW5nbGlzaCBRV0VSVFkga2V5cyB0byBIaW5kaS9NYXJhdGhpIERldmFuYWdhcmkgYXV0b21hdGljYWxseS48L3A+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwiY2hlY2tib3hcIiBpZD1cImNoay1kZXYtaGVscGVyXCIgJHtwcmVmcy5kZXZhbmFnYXJpUGhvbmV0aWNIZWxwZXIgPyAnY2hlY2tlZCcgOiAnJ30gLz5cbiAgICAgICAgICA8L2xhYmVsPlxuXG4gICAgICAgICAgPGxhYmVsIGNsYXNzPVwic2V0dGluZy10b2dnbGVcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxzdHJvbmc+U3RyaWN0IE1vZGUgKERpc2FibGUgQmFja3NwYWNlKTwvc3Ryb25nPlxuICAgICAgICAgICAgICA8cD5UcmFpbiBmb3J3YXJkLW9ubHkgcHJlY2lzaW9uIGJ5IGxvY2tpbmcgYmFja3NwYWNlIGVkaXRzLjwvcD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJjaGVja2JveFwiIGlkPVwiY2hrLXN0cmljdC1ic1wiICR7cHJlZnMuc3RyaWN0QmFja3NwYWNlID8gJ2NoZWNrZWQnIDogJyd9IC8+XG4gICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgPC9zZWN0aW9uPlxuXG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwiY2FyZFwiPlxuICAgICAgICAgIDxoMj5CYWNrdXAgJiBSZXN0b3JlIERhdGE8L2gyPlxuICAgICAgICAgIDxwIGNsYXNzPVwicGFnZS1zdWJ0aXRsZVwiPkV4cG9ydCBhbGwgcHJvZmlsZXMsIGhpc3RvcnksIGN1c3RvbSBwYXNzYWdlcywgYW5kIHNldHRpbmdzIHRvIGEgSlNPTiBmaWxlLCBvciByZXN0b3JlIGEgcHJldmlvdXMgYmFja3VwLjwvcD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYmFja3VwLWFjdGlvbnNcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBpZD1cImJ0bi1leHBvcnQtanNvblwiPlx1MkIwNyBEb3dubG9hZCBKU09OIEJhY2t1cDwvYnV0dG9uPlxuICAgICAgICAgICAgPGxhYmVsIGNsYXNzPVwiYnRuIGJ0bi1zZWNvbmRhcnkgZmlsZS1idG5cIj5cbiAgICAgICAgICAgICAgXHUyQjA2IFJlc3RvcmUgSlNPTiBCYWNrdXBcbiAgICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJmaWxlXCIgaWQ9XCJpbnAtaW1wb3J0LWpzb25cIiBhY2NlcHQ9XCJhcHBsaWNhdGlvbi9qc29uLC5qc29uXCIgaGlkZGVuIC8+XG4gICAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkYW5nZXItem9uZVwiPlxuICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgdGhpcy5wZW5kaW5nQ29uZmlybUNsZWFyXG4gICAgICAgICAgICAgICAgPyBgPGRpdiBjbGFzcz1cImNvbmZpcm0taW5saW5lXCI+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuPkNsZWFyIGFsbCBoaXN0b3J5IGZvciA8c3Ryb25nPiR7ZXNjYXBlSHRtbCh0aGlzLmRiLmdldEFjdGl2ZVByb2ZpbGUoKS5uYW1lKX08L3N0cm9uZz4/PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1kYW5nZXIgYnRuLXNtXCIgaWQ9XCJidG4tY29uZmlybS1jbGVhci1oaXN0b3J5XCI+WWVzLCBDbGVhciBIaXN0b3J5PC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWdob3N0IGJ0bi1zbVwiIGlkPVwiYnRuLWNhbmNlbC1jbGVhci1oaXN0b3J5XCI+Q2FuY2VsPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5gXG4gICAgICAgICAgICAgICAgOiBgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tZ2hvc3QgZGFuZ2VyLXRleHRcIiBpZD1cImJ0bi1jbGVhci1oaXN0b3J5XCI+Q2xlYXIgQWN0aXZlIFByb2ZpbGUgSGlzdG9yeTwvYnV0dG9uPmBcbiAgICAgICAgICAgIH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9zZWN0aW9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTWlzdGFrZUxpc3RIdG1sKHNlc3Npb246IFNlc3Npb25SZXN1bHQpOiBzdHJpbmcge1xuICAgIGlmICghc2Vzc2lvbi5taXN0YWtlcyB8fCBzZXNzaW9uLm1pc3Rha2VzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgcmV0dXJuIGA8ZGl2IGNsYXNzPVwicGVyZmVjdC1iYW5uZXJcIj5cdTI2MDUgWmVybyBtaXN0YWtlcyByZWNvcmRlZCBpbiB0aGlzIHNlc3Npb24hPC9kaXY+YDtcbiAgICB9XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtaXN0YWtlcy1zZWN0aW9uXCI+XG4gICAgICAgIDxoMz5NaXN0YWtlIFJldmlldyAoVG9wIENoYXJhY3RlciBFcnJvcnMpPC9oMz5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1pc3Rha2UtY2hpcHNcIj5cbiAgICAgICAgICAke3Nlc3Npb24ubWlzdGFrZXNcbiAgICAgICAgICAgIC5zbGljZSgwLCAxMilcbiAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgIChtKSA9PiBgXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWlzdGFrZS1jaGlwXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWMtZXhwXCI+JHttLmV4cGVjdGVkID09PSAnICcgPyAnU3BhY2UnIDogZXNjYXBlSHRtbChtLmV4cGVjdGVkKX08L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWMtYXJyb3dcIj5cdTIxOTI8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWMtdHlwXCI+JHttLnR5cGVkID09PSAnICcgPyAnU3BhY2UnIDogZXNjYXBlSHRtbChtLnR5cGVkKX08L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibWMtY250XCI+XHUwMEQ3JHttLmNvdW50fTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PmBcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTZXNzaW9uTW9kYWwoc2Vzc2lvbjogU2Vzc2lvblJlc3VsdCwgaXNIaXN0b3J5UmV2aWV3ID0gZmFsc2UpOiBzdHJpbmcge1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIiBpZD1cIm1vZGFsLXNlc3Npb24tYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZFwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJiYWRnZSBiYWRnZS0ke3Nlc3Npb24ubW9kZX1cIj4ke3Nlc3Npb24ubW9kZX08L3NwYW4+XG4gICAgICAgICAgICAgIDxoMj4ke2VzY2FwZUh0bWwoc2Vzc2lvbi50aXRsZSl9PC9oMj5cbiAgICAgICAgICAgICAgPHAgY2xhc3M9XCJtb25vLW1ldGFcIj4ke2xhbmdMYWJlbChzZXNzaW9uLmxhbmd1YWdlKX0gXHUwMEI3ICR7Zm9ybWF0RGF0ZVNob3J0KHNlc3Npb24uY29tcGxldGVkQXQpfTwvcD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tZ2hvc3RcIiBpZD1cImJ0bi1jbG9zZS1zZXNzaW9uLW1vZGFsXCI+XHUyNzE1PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAke1xuICAgICAgICAgICAgdHlwZW9mIHNlc3Npb24ucGFzc2VkID09PSAnYm9vbGVhbidcbiAgICAgICAgICAgICAgPyBgPGRpdiBjbGFzcz1cInJlc3VsdC1iYWRnZSAke3Nlc3Npb24ucGFzc2VkID8gJ2JhZGdlLXBhc3MnIDogJ2JhZGdlLXJldmlldyd9XCI+XG4gICAgICAgICAgICAgICAgICAke3Nlc3Npb24ucGFzc2VkID8gJ1x1MjcxMyBUQVJHRVQgQUNISUVWRUQnIDogJ1BSQUNUSUNFIEFHQUlOIFRPIEhJVCBUQVJHRVQnfVxuICAgICAgICAgICAgICAgIDwvZGl2PmBcbiAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgIH1cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZXN1bHQtcHJpbWFyeS1tZXRyaWNzXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicnBtLWJveFwiPjxzcGFuPldQTTwvc3Bhbj48c3Ryb25nPiR7c2Vzc2lvbi53cG19PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicnBtLWJveFwiPjxzcGFuPkFjY3VyYWN5PC9zcGFuPjxzdHJvbmc+JHtzZXNzaW9uLmFjY3VyYWN5fSU8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJycG0tYm94XCI+PHNwYW4+Q1BNPC9zcGFuPjxzdHJvbmc+JHtzZXNzaW9uLmNwbX08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJycG0tYm94XCI+PHNwYW4+Q29uc2lzdGVuY3k8L3NwYW4+PHN0cm9uZz4ke3Nlc3Npb24uY29uc2lzdGVuY3l9JTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJlc3VsdC1kZXRhaWwtZ3JpZFwiPlxuICAgICAgICAgICAgPGRpdj48c3Bhbj5Db3JyZWN0IENoYXJzPC9zcGFuPjxzdHJvbmc+JHtzZXNzaW9uLmNvcnJlY3RDaGFyc308L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXY+PHNwYW4+RXJyb3JzPC9zcGFuPjxzdHJvbmc+JHtzZXNzaW9uLmluY29ycmVjdENoYXJzfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgICAgPGRpdj48c3Bhbj5UeXBlZCBXb3Jkczwvc3Bhbj48c3Ryb25nPiR7c2Vzc2lvbi50b3RhbFR5cGVkV29yZHN9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2PjxzcGFuPkR1cmF0aW9uPC9zcGFuPjxzdHJvbmc+JHtzZXNzaW9uLmVsYXBzZWRTZWNvbmRzfXM8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICR7dGhpcy5yZW5kZXJNaXN0YWtlTGlzdEh0bWwoc2Vzc2lvbil9XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtZm9vdFwiPlxuICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgIWlzSGlzdG9yeVJldmlld1xuICAgICAgICAgICAgICAgID8gYDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXNlY29uZGFyeVwiIGlkPVwiYnRuLW1vZGFsLXJldHJ5XCI+XHUyMUJCIFRyeSBBZ2FpbjwvYnV0dG9uPmBcbiAgICAgICAgICAgICAgICA6ICcnXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgaWQ9XCJidG4tbW9kYWwtZG9uZVwiPkNsb3NlPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQWRkUGFzc2FnZU1vZGFsKCk6IHN0cmluZyB7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1iYWNrZHJvcFwiIGlkPVwibW9kYWwtYWRkLXBhc3NhZ2UtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZFwiPlxuICAgICAgICAgICAgPGgyPkFkZCBDdXN0b20gUGFzc2FnZTwvaDI+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1naG9zdFwiIGlkPVwiYnRuLWNsb3NlLWFkZC1wYXNzYWdlXCI+XHUyNzE1PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGZvcm0gaWQ9XCJmb3JtLWFkZC1wYXNzYWdlXCIgY2xhc3M9XCJtb2RhbC1mb3JtXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29udHJvbC1ncm91cFwiPlxuICAgICAgICAgICAgICA8bGFiZWwgZm9yPVwiaW5wLWNwLXRpdGxlXCI+UGFzc2FnZSBUaXRsZTwvbGFiZWw+XG4gICAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwidGV4dFwiIGlkPVwiaW5wLWNwLXRpdGxlXCIgcGxhY2Vob2xkZXI9XCJlLmcuIExlZ2FsIE5vdGljZSBEcmFmdCBvciBIaW5kaSBFc3NheVwiIG1heGxlbmd0aD1cIjgwXCIgcmVxdWlyZWQgLz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZvcm0tcm93LTJcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtZ3JvdXBcIj5cbiAgICAgICAgICAgICAgICA8bGFiZWwgZm9yPVwic2VsLWNwLWxhbmdcIj5MYW5ndWFnZTwvbGFiZWw+XG4gICAgICAgICAgICAgICAgPHNlbGVjdCBpZD1cInNlbC1jcC1sYW5nXCI+XG4gICAgICAgICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZW5nbGlzaFwiPkVuZ2xpc2ggKEluZGlhKTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImhpbmRpXCI+XHUwOTM5XHUwOTNGXHUwOTI4XHUwOTREXHUwOTI2XHUwOTQwIChIaW5kaSk8L29wdGlvbj5cbiAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJtYXJhdGhpXCI+XHUwOTJFXHUwOTMwXHUwOTNFXHUwOTIwXHUwOTQwIChNYXJhdGhpKTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtZ3JvdXBcIj5cbiAgICAgICAgICAgICAgICA8bGFiZWwgZm9yPVwic2VsLWNwLWRpZmZcIj5EaWZmaWN1bHR5PC9sYWJlbD5cbiAgICAgICAgICAgICAgICA8c2VsZWN0IGlkPVwic2VsLWNwLWRpZmZcIj5cbiAgICAgICAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJlYXN5XCI+RWFzeTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cIm1lZGl1bVwiIHNlbGVjdGVkPk1lZGl1bTwvb3B0aW9uPlxuICAgICAgICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImRpZmZpY3VsdFwiPkRpZmZpY3VsdDwvb3B0aW9uPlxuICAgICAgICAgICAgICAgIDwvc2VsZWN0PlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvbnRyb2wtZ3JvdXBcIj5cbiAgICAgICAgICAgICAgPGxhYmVsIGZvcj1cImlucC1jcC10ZXh0XCI+UGFzc2FnZSBUZXh0IChFbmdsaXNoLCBIaW5kaSwgb3IgTWFyYXRoaSk8L2xhYmVsPlxuICAgICAgICAgICAgICA8dGV4dGFyZWEgaWQ9XCJpbnAtY3AtdGV4dFwiIHJvd3M9XCI1XCIgcGxhY2Vob2xkZXI9XCJQYXN0ZSBvciB0eXBlIHlvdXIgcHJhY3RpY2UgcGFzc2FnZSBoZXJlIChtaW5pbXVtIDEwIGNoYXJhY3RlcnMpLi4uXCIgcmVxdWlyZWQ+PC90ZXh0YXJlYT5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWZvb3RcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJidG4gYnRuLWdob3N0XCIgaWQ9XCJidG4tY2FuY2VsLWFkZC1wYXNzYWdlXCI+Q2FuY2VsPC9idXR0b24+XG4gICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cInN1Ym1pdFwiIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCI+U2F2ZSBQYXNzYWdlPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Zvcm0+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIC8vID09PT09PT09PT09PT09PT09PT09PSBFVkVOVCBCSU5ESU5HID09PT09PT09PT09PT09PT09PT09PVxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgLy8gV2VsY29tZSBzdGFydCBDVEFcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhcnQtYXBwLWJ0bicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrKCk7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG5cbiAgICAvLyBTaWRlYmFyIG5hdmlnYXRpb25cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLW5hdl0nKS5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc291bmQudW5sb2NrKCk7XG4gICAgICAgIGNvbnN0IHRhcmdldCA9IGVsLmRhdGFzZXQubmF2IGFzIE5hdlZpZXc7XG4gICAgICAgIGlmICh0YXJnZXQpIHRoaXMubmF2aWdhdGUodGFyZ2V0KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1xdWljay1uYXZdJykuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kLnVubG9jaygpO1xuICAgICAgICBjb25zdCB0YXJnZXQgPSBlbC5kYXRhc2V0LnF1aWNrTmF2IGFzIE5hdlZpZXc7XG4gICAgICAgIGlmICh0YXJnZXQpIHRoaXMubmF2aWdhdGUodGFyZ2V0KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zaWRlYmFyLXByb2ZpbGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLm5hdmlnYXRlKCdwcm9maWxlcycpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1vcGVuLW5hdicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMubW9iaWxlTWVudU9wZW4gPSB0cnVlO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLW5hdicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMubW9iaWxlTWVudU9wZW4gPSBmYWxzZTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG5cbiAgICAvLyBRdWljayB0aGVtZSAmIGFtYmllbnQgdG9nZ2xlc1xuICAgIGNvbnN0IHRvZ2dsZVRoZW1lID0gYXN5bmMgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2soKTtcbiAgICAgIGNvbnN0IGN1ciA9IHRoaXMuZGIuZ2V0QWN0aXZlUHJvZmlsZSgpLnByZWZlcmVuY2VzLnRoZW1lO1xuICAgICAgYXdhaXQgdGhpcy5kYi51cGRhdGVQcmVmZXJlbmNlcyh7IHRoZW1lOiBjdXIgPT09ICdkYXJrJyA/ICdsaWdodCcgOiAnZGFyaycgfSk7XG4gICAgICB0aGlzLmFwcGx5VGhlbWUoKTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXF1aWNrLXRoZW1lJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdm9pZCB0b2dnbGVUaGVtZSgpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1vYmlsZS10aGVtZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHZvaWQgdG9nZ2xlVGhlbWUoKSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXF1aWNrLWFtYmllbnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBhc3luYyAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9jaygpO1xuICAgICAgY29uc3QgY3VyID0gdGhpcy5kYi5nZXRBY3RpdmVQcm9maWxlKCkucHJlZmVyZW5jZXMuYW1iaWVudE11c2ljRW5hYmxlZDtcbiAgICAgIGNvbnN0IG5leHQgPSAhY3VyO1xuICAgICAgYXdhaXQgdGhpcy5kYi51cGRhdGVQcmVmZXJlbmNlcyh7IGFtYmllbnRNdXNpY0VuYWJsZWQ6IG5leHQgfSk7XG4gICAgICB0aGlzLnNvdW5kLnNldEFtYmllbnRFbmFibGVkKG5leHQpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIC8vIFByYWN0aWNlIGNvbnRyb2xzXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlbC1wcmFjdGljZS1sYW5nJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsIChlKSA9PiB7XG4gICAgICB0aGlzLnByYWN0aWNlTGFuZ3VhZ2UgPSAoZS50YXJnZXQgYXMgSFRNTFNlbGVjdEVsZW1lbnQpLnZhbHVlIGFzIExhbmd1YWdlO1xuICAgICAgdGhpcy5zZWxlY3RNYXRjaGluZ1ByYWN0aWNlUGFzc2FnZSgpO1xuICAgICAgdGhpcy5wcmVwYXJlUHJhY3RpY2VTZXNzaW9uKCk7XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWwtcHJhY3RpY2UtbGV2ZWwnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKGUpID0+IHtcbiAgICAgIHRoaXMucHJhY3RpY2VMZXZlbCA9IChlLnRhcmdldCBhcyBIVE1MU2VsZWN0RWxlbWVudCkudmFsdWUgYXMgUHJhY3RpY2VMZXZlbDtcbiAgICAgIHRoaXMucHJhY3RpY2VEaWZmaWN1bHR5ID0gbGV2ZWxUb0RpZmZpY3VsdHkodGhpcy5wcmFjdGljZUxldmVsKTtcbiAgICAgIHRoaXMuc2VsZWN0TWF0Y2hpbmdQcmFjdGljZVBhc3NhZ2UoKTtcbiAgICAgIHRoaXMucHJlcGFyZVByYWN0aWNlU2Vzc2lvbigpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLXByYWN0aWNlLWRpZmYnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKGUpID0+IHtcbiAgICAgIHRoaXMucHJhY3RpY2VEaWZmaWN1bHR5ID0gKGUudGFyZ2V0IGFzIEhUTUxTZWxlY3RFbGVtZW50KS52YWx1ZSBhcyBEaWZmaWN1bHR5O1xuICAgICAgdGhpcy5wcmFjdGljZUxldmVsID0gZGlmZmljdWx0eVRvTGV2ZWwodGhpcy5wcmFjdGljZURpZmZpY3VsdHkpO1xuICAgICAgdGhpcy5zZWxlY3RNYXRjaGluZ1ByYWN0aWNlUGFzc2FnZSgpO1xuICAgICAgdGhpcy5wcmVwYXJlUHJhY3RpY2VTZXNzaW9uKCk7XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWwtcHJhY3RpY2UtcGFzc2FnZScpPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoZSkgPT4ge1xuICAgICAgdGhpcy5wcmFjdGljZVBhc3NhZ2VJZCA9IChlLnRhcmdldCBhcyBIVE1MU2VsZWN0RWxlbWVudCkudmFsdWU7XG4gICAgICB0aGlzLnByZXBhcmVQcmFjdGljZVNlc3Npb24oKTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Noay1kZXZhbmFnYXJpLWhlbHBlcicpPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCBhc3luYyAoZSkgPT4ge1xuICAgICAgY29uc3QgY2hlY2tlZCA9IChlLnRhcmdldCBhcyBIVE1MSW5wdXRFbGVtZW50KS5jaGVja2VkO1xuICAgICAgYXdhaXQgdGhpcy5kYi51cGRhdGVQcmVmZXJlbmNlcyh7IGRldmFuYWdhcmlQaG9uZXRpY0hlbHBlcjogY2hlY2tlZCB9KTtcbiAgICAgIHRoaXMudXBkYXRlVHlwaW5nVUkoKTtcbiAgICB9KTtcblxuICAgIC8vIFR5cGluZyBzdGFnZSBmb2N1cyAmIGlucHV0XG4gICAgY29uc3Qgc3RhZ2VCb3ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHlwaW5nLXN0YWdlLWJveCcpO1xuICAgIGNvbnN0IGhpZGRlbklucHV0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R5cGluZy1oaWRkZW4taW5wdXQnKSBhcyBIVE1MVGV4dEFyZWFFbGVtZW50IHwgbnVsbDtcbiAgICBzdGFnZUJveD8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9jaygpO1xuICAgICAgdGhpcy5mb2N1c1R5cGluZ0lucHV0KCk7XG4gICAgfSk7XG4gICAgaGlkZGVuSW5wdXQ/LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKGUpID0+IHtcbiAgICAgIHRoaXMuaGFuZGxlVHlwaW5nSW5wdXQoKGUudGFyZ2V0IGFzIEhUTUxUZXh0QXJlYUVsZW1lbnQpLnZhbHVlKTtcbiAgICB9KTtcbiAgICBoaWRkZW5JbnB1dD8uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICB0aGlzLmhhbmRsZURldmFuYWdhcmlLZXlkb3duKGUpO1xuICAgIH0pO1xuXG4gICAgLy8gVHlwaW5nIGFjdGlvbnMgKFJlc3RhcnQgLyBQYXVzZSAvIEZpbmlzaCAvIFN1Ym1pdCBFeGFtKVxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydC10eXBpbmcnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5jdXJyZW50VmlldyA9PT0gJ2xlc3NvbnMnKSB7XG4gICAgICAgIHRoaXMucHJlcGFyZUxlc3NvblNlc3Npb24odGhpcy5hY3RpdmVMZXNzb25JZCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnByZXBhcmVQcmFjdGljZVNlc3Npb24oKTtcbiAgICAgIH1cbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB0aGlzLmZvY3VzVHlwaW5nSW5wdXQoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlLXR5cGluZycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICghdGhpcy50eXBpbmcgfHwgIXRoaXMudHlwaW5nLnN0YXJ0ZWQgfHwgdGhpcy50eXBpbmcuZmluaXNoZWQpIHJldHVybjtcbiAgICAgIGlmICh0aGlzLnR5cGluZy50aW1lci5pc1BhdXNlZCkge1xuICAgICAgICB0aGlzLnR5cGluZy50aW1lci5yZXN1bWUoKTtcbiAgICAgICAgdGhpcy5mb2N1c1R5cGluZ0lucHV0KCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnR5cGluZy50aW1lci5wYXVzZSgpO1xuICAgICAgfVxuICAgICAgdGhpcy51cGRhdGVUeXBpbmdVSSgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdW1lLW92ZXJsYXknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMudHlwaW5nKSByZXR1cm47XG4gICAgICB0aGlzLnR5cGluZy50aW1lci5yZXN1bWUoKTtcbiAgICAgIHRoaXMudXBkYXRlVHlwaW5nVUkoKTtcbiAgICAgIHRoaXMuZm9jdXNUeXBpbmdJbnB1dCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZmluaXNoLXR5cGluZycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnR5cGluZyAmJiB0aGlzLnR5cGluZy50eXBlZFRleHQubGVuZ3RoID4gMCkge1xuICAgICAgICB2b2lkIHRoaXMuZmluaXNoQ3VycmVudFR5cGluZ1Nlc3Npb24oZmFsc2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoJ1R5cGUgYXQgbGVhc3QgYSBmZXcgY2hhcmFjdGVycyBiZWZvcmUgZmluaXNoaW5nLicsICdpbmZvJyk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdWJtaXQtZXhhbS1ub3cnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMuZmluaXNoQ3VycmVudFR5cGluZ1Nlc3Npb24oZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgLy8gRXhhbSBzZXR1cCBjb250cm9sc1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtZXhhbS1kdXJdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuZXhhbUR1cmF0aW9uTWludXRlcyA9IE51bWJlcihidG4uZGF0YXNldC5leGFtRHVyKSB8fCA1O1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlbC1leGFtLWxhbmcnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKGUpID0+IHtcbiAgICAgIHRoaXMuZXhhbUxhbmd1YWdlID0gKGUudGFyZ2V0IGFzIEhUTUxTZWxlY3RFbGVtZW50KS52YWx1ZSBhcyBMYW5ndWFnZTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLWV4YW0tZGlmZicpPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoZSkgPT4ge1xuICAgICAgdGhpcy5leGFtRGlmZmljdWx0eSA9IChlLnRhcmdldCBhcyBIVE1MU2VsZWN0RWxlbWVudCkudmFsdWUgYXMgRGlmZmljdWx0eTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LWV4YW0nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9jaygpO1xuICAgICAgdGhpcy5zdGFydEV4YW1TZXNzaW9uKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1leGFtLW5ldycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZXhhbVN0YWdlID0gJ3NldHVwJztcbiAgICAgIHRoaXMubGFzdEV4YW1SZXN1bHQgPSBudWxsO1xuICAgICAgdGhpcy50eXBpbmcgPSBudWxsO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIC8vIExlc3NvbnMgc2VsZWN0aW9uXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1sZXNzb24taWRdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGlkID0gYnRuLmRhdGFzZXQubGVzc29uSWQ7XG4gICAgICAgIGlmIChpZCkge1xuICAgICAgICAgIHRoaXMucHJlcGFyZUxlc3NvblNlc3Npb24oaWQpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgICAgdGhpcy5mb2N1c1R5cGluZ0lucHV0KCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gUGFzc2FnZSBsaWJyYXJ5IGZpbHRlcnMgJiBhY3Rpb25zXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2lucC1saWItc2VhcmNoJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKGUpID0+IHtcbiAgICAgIHRoaXMubGliU2VhcmNoID0gKGUudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2lucC1saWItc2VhcmNoJykgYXMgSFRNTElucHV0RWxlbWVudCB8IG51bGw7XG4gICAgICBlbD8uZm9jdXMoKTtcbiAgICAgIGVsPy5zZXRTZWxlY3Rpb25SYW5nZSh0aGlzLmxpYlNlYXJjaC5sZW5ndGgsIHRoaXMubGliU2VhcmNoLmxlbmd0aCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlbC1saWItbGFuZycpPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoZSkgPT4ge1xuICAgICAgdGhpcy5saWJMYW5nID0gKGUudGFyZ2V0IGFzIEhUTUxTZWxlY3RFbGVtZW50KS52YWx1ZSBhcyBMYW5ndWFnZSB8ICdhbGwnO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLWxpYi1kaWZmJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsIChlKSA9PiB7XG4gICAgICB0aGlzLmxpYkRpZmYgPSAoZS50YXJnZXQgYXMgSFRNTFNlbGVjdEVsZW1lbnQpLnZhbHVlIGFzIERpZmZpY3VsdHkgfCAnYWxsJztcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlbC1saWItc3JjJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsIChlKSA9PiB7XG4gICAgICB0aGlzLmxpYlNvdXJjZSA9IChlLnRhcmdldCBhcyBIVE1MU2VsZWN0RWxlbWVudCkudmFsdWUgYXMgJ2FsbCcgfCAnYnVpbHRpbicgfCAnY3VzdG9tJztcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1vcGVuLWFkZC1wYXNzYWdlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaG93QWRkUGFzc2FnZU1vZGFsID0gdHJ1ZTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1hZGQtcGFzc2FnZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2hvd0FkZFBhc3NhZ2VNb2RhbCA9IGZhbHNlO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNhbmNlbC1hZGQtcGFzc2FnZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2hvd0FkZFBhc3NhZ2VNb2RhbCA9IGZhbHNlO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZm9ybS1hZGQtcGFzc2FnZScpPy5hZGRFdmVudExpc3RlbmVyKCdzdWJtaXQnLCBhc3luYyAoZSkgPT4ge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgY29uc3QgdGl0bGUgPSAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2lucC1jcC10aXRsZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlO1xuICAgICAgY29uc3QgbGFuZ3VhZ2UgPSAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlbC1jcC1sYW5nJykgYXMgSFRNTFNlbGVjdEVsZW1lbnQpLnZhbHVlIGFzIExhbmd1YWdlO1xuICAgICAgY29uc3QgZGlmZmljdWx0eSA9IChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLWNwLWRpZmYnKSBhcyBIVE1MU2VsZWN0RWxlbWVudCkudmFsdWUgYXMgRGlmZmljdWx0eTtcbiAgICAgIGNvbnN0IHRleHQgPSAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2lucC1jcC10ZXh0JykgYXMgSFRNTFRleHRBcmVhRWxlbWVudCkudmFsdWU7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCB0aGlzLmRiLmFkZEN1c3RvbVBhc3NhZ2UoeyB0aXRsZSwgbGFuZ3VhZ2UsIGRpZmZpY3VsdHksIHRleHQgfSk7XG4gICAgICAgIHRoaXMuc2hvd0FkZFBhc3NhZ2VNb2RhbCA9IGZhbHNlO1xuICAgICAgICB0aGlzLnNob3dUb2FzdCgnQ3VzdG9tIHBhc3NhZ2Ugc2F2ZWQgdG8gbGlicmFyeSEnLCAnc3VjY2VzcycpO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIHRoaXMuc2hvd1RvYXN0KChlcnIgYXMgRXJyb3IpLm1lc3NhZ2UsICdlcnJvcicpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1wcmFjdGljZS1wYXNzYWdlXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBpZCA9IGJ0bi5kYXRhc2V0LnByYWN0aWNlUGFzc2FnZTtcbiAgICAgICAgY29uc3QgZm91bmQgPSB0aGlzLmdldEFsbFBhc3NhZ2VzKCkuZmluZCgocCkgPT4gcC5pZCA9PT0gaWQpO1xuICAgICAgICBpZiAoZm91bmQpIHtcbiAgICAgICAgICB0aGlzLmN1cnJlbnRWaWV3ID0gJ3ByYWN0aWNlJztcbiAgICAgICAgICB0aGlzLnByZXBhcmVQcmFjdGljZVNlc3Npb24oZm91bmQpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgICAgdGhpcy5mb2N1c1R5cGluZ0lucHV0KCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtZGVsZXRlLXBhc3NhZ2VdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBhc3luYyAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGlkID0gYnRuLmRhdGFzZXQuZGVsZXRlUGFzc2FnZTtcbiAgICAgICAgaWYgKGlkKSB7XG4gICAgICAgICAgYXdhaXQgdGhpcy5kYi5kZWxldGVDdXN0b21QYXNzYWdlKGlkKTtcbiAgICAgICAgICB0aGlzLnNob3dUb2FzdCgnQ3VzdG9tIHBhc3NhZ2UgcmVtb3ZlZC4nLCAnaW5mbycpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gSGlzdG9yeSBmaWx0ZXJzICYgbWlzdGFrZSByZXZpZXdcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VsLWhpc3QtbW9kZScpPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoZSkgPT4ge1xuICAgICAgdGhpcy5oaXN0b3J5TW9kZSA9IChlLnRhcmdldCBhcyBIVE1MU2VsZWN0RWxlbWVudCkudmFsdWUgYXMgJ2FsbCcgfCAncHJhY3RpY2UnIHwgJ2V4YW0nIHwgJ2xlc3Nvbic7XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWwtaGlzdC1sYW5nJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsIChlKSA9PiB7XG4gICAgICB0aGlzLmhpc3RvcnlMYW5nID0gKGUudGFyZ2V0IGFzIEhUTUxTZWxlY3RFbGVtZW50KS52YWx1ZSBhcyBMYW5ndWFnZSB8ICdhbGwnO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXJldmlldy1zZXNzaW9uXScpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgaWQgPSBlbC5kYXRhc2V0LnJldmlld1Nlc3Npb247XG4gICAgICAgIGNvbnN0IGZvdW5kID0gdGhpcy5kYi5nZXRTZXNzaW9uc0ZvclByb2ZpbGUoKS5maW5kKChzKSA9PiBzLmlkID09PSBpZCk7XG4gICAgICAgIGlmIChmb3VuZCkge1xuICAgICAgICAgIHRoaXMucmV2aWV3U2Vzc2lvbiA9IGZvdW5kO1xuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gU2Vzc2lvbiAmIFJldmlldyBNb2RhbHNcbiAgICBjb25zdCBjbG9zZVNlc3Npb25Nb2RhbCA9ICgpID0+IHtcbiAgICAgIHRoaXMuc2Vzc2lvblJlc3VsdE1vZGFsID0gbnVsbDtcbiAgICAgIHRoaXMucmV2aWV3U2Vzc2lvbiA9IG51bGw7XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgIH07XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1zZXNzaW9uLW1vZGFsJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgY2xvc2VTZXNzaW9uTW9kYWwpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbW9kYWwtZG9uZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGNsb3NlU2Vzc2lvbk1vZGFsKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1vZGFsLXJldHJ5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zZXNzaW9uUmVzdWx0TW9kYWwgPSBudWxsO1xuICAgICAgaWYgKHRoaXMuY3VycmVudFZpZXcgPT09ICdsZXNzb25zJykgdGhpcy5wcmVwYXJlTGVzc29uU2Vzc2lvbih0aGlzLmFjdGl2ZUxlc3NvbklkKTtcbiAgICAgIGVsc2UgdGhpcy5wcmVwYXJlUHJhY3RpY2VTZXNzaW9uKCk7XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgdGhpcy5mb2N1c1R5cGluZ0lucHV0KCk7XG4gICAgfSk7XG5cbiAgICAvLyBQcm9maWxlc1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmb3JtLWNyZWF0ZS1wcm9maWxlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ3N1Ym1pdCcsIGFzeW5jIChlKSA9PiB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBjb25zdCBpbnAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5wLW5ldy1wcm9maWxlLW5hbWUnKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgY3JlYXRlZCA9IGF3YWl0IHRoaXMuZGIuY3JlYXRlUHJvZmlsZShpbnAudmFsdWUpO1xuICAgICAgICB0aGlzLmFwcGx5VGhlbWUoKTtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoYFN3aXRjaGVkIHRvIG5ldyBwcm9maWxlIFwiJHtjcmVhdGVkLm5hbWV9XCIuYCwgJ3N1Y2Nlc3MnKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICB0aGlzLnNob3dUb2FzdCgoZXJyIGFzIEVycm9yKS5tZXNzYWdlLCAnZXJyb3InKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXN3aXRjaC1wcm9maWxlXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgYXN5bmMgKCkgPT4ge1xuICAgICAgICBjb25zdCBpZCA9IGJ0bi5kYXRhc2V0LnN3aXRjaFByb2ZpbGU7XG4gICAgICAgIGlmICghaWQpIHJldHVybjtcbiAgICAgICAgY29uc3QgcCA9IGF3YWl0IHRoaXMuZGIuc3dpdGNoUHJvZmlsZShpZCk7XG4gICAgICAgIHRoaXMuYXBwbHlUaGVtZSgpO1xuICAgICAgICB0aGlzLnNvdW5kLnNldFNmeEVuYWJsZWQocC5wcmVmZXJlbmNlcy5zb3VuZEVuYWJsZWQpO1xuICAgICAgICB0aGlzLnNvdW5kLnNldEFtYmllbnRFbmFibGVkKHAucHJlZmVyZW5jZXMuYW1iaWVudE11c2ljRW5hYmxlZCk7XG4gICAgICAgIHRoaXMuc2hvd1RvYXN0KGBBY3RpdmUgcHJvZmlsZTogJHtwLm5hbWV9YCwgJ3N1Y2Nlc3MnKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtc3RhcnQtcmVuYW1lXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnJlbmFtaW5nUHJvZmlsZUlkID0gYnRuLmRhdGFzZXQuc3RhcnRSZW5hbWUgPz8gbnVsbDtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxGb3JtRWxlbWVudD4oJ1tkYXRhLXJlbmFtZS1zdWJtaXRdJykuZm9yRWFjaCgoZm9ybSkgPT4ge1xuICAgICAgZm9ybS5hZGRFdmVudExpc3RlbmVyKCdzdWJtaXQnLCBhc3luYyAoZSkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGNvbnN0IGlkID0gZm9ybS5kYXRhc2V0LnJlbmFtZVN1Ym1pdDtcbiAgICAgICAgY29uc3QgaW5wID0gZm9ybS5xdWVyeVNlbGVjdG9yKCdpbnB1dCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQgfCBudWxsO1xuICAgICAgICBpZiAoaWQgJiYgaW5wKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIGF3YWl0IHRoaXMuZGIucmVuYW1lUHJvZmlsZShpZCwgaW5wLnZhbHVlKTtcbiAgICAgICAgICAgIHRoaXMucmVuYW1pbmdQcm9maWxlSWQgPSBudWxsO1xuICAgICAgICAgICAgdGhpcy5zaG93VG9hc3QoJ1Byb2ZpbGUgcmVuYW1lZC4nLCAnc3VjY2VzcycpO1xuICAgICAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KChlcnIgYXMgRXJyb3IpLm1lc3NhZ2UsICdlcnJvcicpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1kZWxldGUtcHJvZmlsZV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGFzeW5jICgpID0+IHtcbiAgICAgICAgY29uc3QgaWQgPSBidG4uZGF0YXNldC5kZWxldGVQcm9maWxlO1xuICAgICAgICBpZiAoIWlkKSByZXR1cm47XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgYXdhaXQgdGhpcy5kYi5kZWxldGVQcm9maWxlKGlkKTtcbiAgICAgICAgICB0aGlzLmFwcGx5VGhlbWUoKTtcbiAgICAgICAgICB0aGlzLnNob3dUb2FzdCgnUHJvZmlsZSBkZWxldGVkLicsICdpbmZvJyk7XG4gICAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgdGhpcy5zaG93VG9hc3QoKGVyciBhcyBFcnJvcikubWVzc2FnZSwgJ2Vycm9yJyk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gU2V0dGluZ3NcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXNldC10aGVtZV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGFzeW5jICgpID0+IHtcbiAgICAgICAgY29uc3QgdGhlbWUgPSBidG4uZGF0YXNldC5zZXRUaGVtZSA9PT0gJ2RhcmsnID8gJ2RhcmsnIDogJ2xpZ2h0JztcbiAgICAgICAgYXdhaXQgdGhpcy5kYi51cGRhdGVQcmVmZXJlbmNlcyh7IHRoZW1lIH0pO1xuICAgICAgICB0aGlzLmFwcGx5VGhlbWUoKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdybmctZm9udC1zaXplJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgYXN5bmMgKGUpID0+IHtcbiAgICAgIGNvbnN0IHNpemUgPSBOdW1iZXIoKGUudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlKTtcbiAgICAgIGNvbnN0IGxibCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYmwtZm9udC1zaXplJyk7XG4gICAgICBpZiAobGJsKSBsYmwudGV4dENvbnRlbnQgPSBgJHtzaXplfXB4YDtcbiAgICAgIGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5zdHlsZS5zZXRQcm9wZXJ0eSgnLS10eXBpbmctZm9udC1zaXplJywgYCR7c2l6ZX1weGApO1xuICAgICAgYXdhaXQgdGhpcy5kYi51cGRhdGVQcmVmZXJlbmNlcyh7IGZvbnRTaXplOiBzaXplIH0pO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWwtZGVmYXVsdC1sYW5nJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsIGFzeW5jIChlKSA9PiB7XG4gICAgICBjb25zdCBsYW5nID0gKGUudGFyZ2V0IGFzIEhUTUxTZWxlY3RFbGVtZW50KS52YWx1ZSBhcyBMYW5ndWFnZTtcbiAgICAgIGF3YWl0IHRoaXMuZGIudXBkYXRlUHJlZmVyZW5jZXMoeyBkZWZhdWx0TGFuZ3VhZ2U6IGxhbmcgfSk7XG4gICAgICB0aGlzLnByYWN0aWNlTGFuZ3VhZ2UgPSBsYW5nO1xuICAgICAgdGhpcy5leGFtTGFuZ3VhZ2UgPSBsYW5nO1xuICAgICAgdGhpcy5zaG93VG9hc3QoJ0RlZmF1bHQgbGFuZ3VhZ2UgdXBkYXRlZC4nLCAnc3VjY2VzcycpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGstc291bmQtZW5hYmxlZCcpPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCBhc3luYyAoZSkgPT4ge1xuICAgICAgY29uc3QgdmFsID0gKGUudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLmNoZWNrZWQ7XG4gICAgICBhd2FpdCB0aGlzLmRiLnVwZGF0ZVByZWZlcmVuY2VzKHsgc291bmRFbmFibGVkOiB2YWwgfSk7XG4gICAgICB0aGlzLnNvdW5kLnNldFNmeEVuYWJsZWQodmFsKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hrLWFtYmllbnQtZW5hYmxlZCcpPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCBhc3luYyAoZSkgPT4ge1xuICAgICAgY29uc3QgdmFsID0gKGUudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLmNoZWNrZWQ7XG4gICAgICBhd2FpdCB0aGlzLmRiLnVwZGF0ZVByZWZlcmVuY2VzKHsgYW1iaWVudE11c2ljRW5hYmxlZDogdmFsIH0pO1xuICAgICAgdGhpcy5zb3VuZC5zZXRBbWJpZW50RW5hYmxlZCh2YWwpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGstc2hvdy12aycpPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCBhc3luYyAoZSkgPT4ge1xuICAgICAgYXdhaXQgdGhpcy5kYi51cGRhdGVQcmVmZXJlbmNlcyh7IHNob3dWaXN1YWxLZXlib2FyZDogKGUudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLmNoZWNrZWQgfSk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Noay1kZXYtaGVscGVyJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsIGFzeW5jIChlKSA9PiB7XG4gICAgICBhd2FpdCB0aGlzLmRiLnVwZGF0ZVByZWZlcmVuY2VzKHtcbiAgICAgICAgZGV2YW5hZ2FyaVBob25ldGljSGVscGVyOiAoZS50YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudCkuY2hlY2tlZCxcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGstc3RyaWN0LWJzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsIGFzeW5jIChlKSA9PiB7XG4gICAgICBhd2FpdCB0aGlzLmRiLnVwZGF0ZVByZWZlcmVuY2VzKHsgc3RyaWN0QmFja3NwYWNlOiAoZS50YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudCkuY2hlY2tlZCB9KTtcbiAgICB9KTtcblxuICAgIC8vIEJhY2t1cCAmIFJlc3RvcmVcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWV4cG9ydC1qc29uJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QganNvbiA9IHRoaXMuZGIuZXhwb3J0QmFja3VwSnNvbigpO1xuICAgICAgY29uc3QgYmxvYiA9IG5ldyBCbG9iKFtqc29uXSwgeyB0eXBlOiAnYXBwbGljYXRpb24vanNvbicgfSk7XG4gICAgICBjb25zdCB1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGJsb2IpO1xuICAgICAgY29uc3QgYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2EnKTtcbiAgICAgIGEuaHJlZiA9IHVybDtcbiAgICAgIGEuZG93bmxvYWQgPSBgdHlwaW5nLW1hc3Rlci1wcm8tYmFja3VwLSR7bmV3IERhdGUoKS50b0lTT1N0cmluZygpLnNsaWNlKDAsIDEwKX0uanNvbmA7XG4gICAgICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGEpO1xuICAgICAgYS5jbGljaygpO1xuICAgICAgYS5yZW1vdmUoKTtcbiAgICAgIFVSTC5yZXZva2VPYmplY3RVUkwodXJsKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KCdCYWNrdXAgSlNPTiBkb3dubG9hZGVkLicsICdzdWNjZXNzJyk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2lucC1pbXBvcnQtanNvbicpPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCBhc3luYyAoZSkgPT4ge1xuICAgICAgY29uc3QgZmlsZSA9IChlLnRhcmdldCBhcyBIVE1MSW5wdXRFbGVtZW50KS5maWxlcz8uWzBdO1xuICAgICAgaWYgKCFmaWxlKSByZXR1cm47XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCB0ZXh0ID0gYXdhaXQgZmlsZS50ZXh0KCk7XG4gICAgICAgIGF3YWl0IHRoaXMuZGIuaW1wb3J0QmFja3VwSnNvbih0ZXh0KTtcbiAgICAgICAgdGhpcy5hcHBseVRoZW1lKCk7XG4gICAgICAgIHRoaXMuc2hvd1RvYXN0KCdCYWNrdXAgcmVzdG9yZWQgc3VjY2Vzc2Z1bGx5IScsICdzdWNjZXNzJyk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoKGVyciBhcyBFcnJvcikubWVzc2FnZSwgJ2Vycm9yJyk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbGVhci1oaXN0b3J5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5wZW5kaW5nQ29uZmlybUNsZWFyID0gdHJ1ZTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jYW5jZWwtY2xlYXItaGlzdG9yeScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMucGVuZGluZ0NvbmZpcm1DbGVhciA9IGZhbHNlO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbmZpcm0tY2xlYXItaGlzdG9yeScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGFzeW5jICgpID0+IHtcbiAgICAgIGF3YWl0IHRoaXMuZGIuY2xlYXJQcm9maWxlSGlzdG9yeSgpO1xuICAgICAgdGhpcy5wZW5kaW5nQ29uZmlybUNsZWFyID0gZmFsc2U7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnQWN0aXZlIHByb2ZpbGUgaGlzdG9yeSBjbGVhcmVkLicsICdpbmZvJyk7XG4gICAgICB0aGlzLnJlbmRlcigpO1xuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgVHlwaW5nTWFzdGVyQXBwIH0gZnJvbSAnLi9hcHAnO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIENvbnRpbnVlIHdpdGggZmFsbGJhY2sgZm9udHMgaWYgZm9udCBsb2FkaW5nIGZhaWxzXG4gICAgfVxuICB9XG5cbiAgY29uc3Qgcm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhcHAnKTtcbiAgaWYgKCFyb290KSByZXR1cm47XG5cbiAgY29uc3QgYXBwID0gbmV3IFR5cGluZ01hc3RlckFwcChyb290KTtcbiAgYXdhaXQgYXBwLmluaXQoKTtcbn1cblxuaWYgKGRvY3VtZW50LnJlYWR5U3RhdGUgPT09ICdsb2FkaW5nJykge1xuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCdET01Db250ZW50TG9hZGVkJywgKCkgPT4ge1xuICAgIHZvaWQgYm9vdHN0cmFwKCk7XG4gIH0pO1xufSBlbHNlIHtcbiAgdm9pZCBib290c3RyYXAoKTtcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7O0FBRU8sTUFBTSxtQkFBOEI7QUFBQTtBQUFBLElBRXpDO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsSUFDUjtBQUFBO0FBQUEsSUFHQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLElBQ1I7QUFBQTtBQUFBLElBR0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxJQUNSO0FBQUE7QUFBQSxJQUdBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLElBQ1I7QUFBQTtBQUFBLElBR0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FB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SUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFFTCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFFTCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxHQUFHO0FBQUEsSUFDSCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUEsSUFDTCxLQUFLO0FBQUE7QUFBQSxJQUdMLEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUVMLEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEtBQUs7QUFBQSxJQUNMLEtBQUs7QUFBQSxJQUVMLEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7QUFBQSxJQUNILEdBQUc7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QUFNLFdBQXdCO0FBQUEsSUFDNUI7QUFBQSxNQUNFLEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDbEQsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFBQSxNQUNsRCxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSztBQUFBLE1BQ2xELEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDbEQsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFBQSxNQUNsRCxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSztBQUFBLE1BQ2xELEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDbEQsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFBQSxNQUNsRCxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSztBQUFBLE1BQ2xELEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDbEQsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFBQSxNQUNsRCxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSztBQUFBLElBQ3BEO0FBQUEsSUFDQTtBQUFBLE1BQ0UsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSztBQUFBLE1BQ3RDLEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFBQSxNQUN0QyxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDdEMsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSztBQUFBLE1BQ3RDLEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFBQSxNQUN0QyxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDdEMsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSztBQUFBLE1BQ3RDLEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFBQSxNQUN0QyxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDdEMsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSztBQUFBLE1BQ3RDLEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDbEQsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFBQSxJQUNwRDtBQUFBLElBQ0E7QUFBQSxNQUNFLEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFBQSxNQUN0QyxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDdEMsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSztBQUFBLE1BQ3RDLEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFBQSxNQUN0QyxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDdEMsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSztBQUFBLE1BQ3RDLEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxRQUFRLEtBQUs7QUFBQSxNQUN0QyxFQUFFLE1BQU0sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDdEMsRUFBRSxNQUFNLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSztBQUFBLE1BQ3RDLEVBQUUsTUFBTSxLQUFLLE9BQU8sS0FBSyxPQUFPLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDbEQsRUFBRSxNQUFNLEtBQUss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
