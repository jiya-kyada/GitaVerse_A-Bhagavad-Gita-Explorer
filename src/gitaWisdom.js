// Client-side Bhagavad Gita wisdom engine for GitaGPT.
// Handles:
// 1. Direct verse & chapter references (resolved live via src/api.js in GitaAi.jsx).
// 2. Scored multi-topic matching across 30+ life & Gita themes with word-boundary
//    awareness so short keywords never falsely trigger inside unrelated words.
// 3. Helpful Gita-grounded fallback reflections instead of a dead-end refusal.

const CHAPTER_VERSE_COUNTS = {
  1: 47,
  2: 72,
  3: 43,
  4: 42,
  5: 29,
  6: 47,
  7: 30,
  8: 28,
  9: 34,
  10: 42,
  11: 55,
  12: 20,
  13: 35,
  14: 27,
  15: 20,
  16: 24,
  17: 28,
  18: 78,
};

export const SUGGESTED_QUESTIONS = [
  "What is karma yoga?",
  "How to find inner peace?",
  "कर्म योग क्या है?",
  "मन की शांति कैसे पाएं?",
];

const topics = [
  {
    keywords: ["hi", "hello", "hey", "namaste", "radhe", "radhey", "hare krishna", "jai shri krishna", "good morning", "good evening", "good afternoon"],
    verse: null,
    route: null,
    reply:
      "Radhey Radhey! I am GitaGPT, your companion for exploring the Bhagavad Gita. Ask me about any life topic — anger, fear, stress, karma, dharma, failure, love, purpose, peace, relationships — or ask for a specific verse or chapter (for example: \"2.47\" or \"chapter 6\").",
  },
  {
    keywords: ["thank", "thanks", "grateful", "appreciate", "helpful"],
    verse: "Bhagavad Gita 18.78",
    route: "/chapter/18/verse/78",
    reply:
      "You're very welcome! \"Wherever there is Krishna, the Lord of yoga, and wherever there is Arjuna, the archer, there will certainly be opulence, victory, extraordinary power, and morality.\" Feel free to ask another question whenever you need reflection.",
  },
  {
    keywords: ["what is bhagavad gita", "about gita", "who wrote", "author", "vyasa", "how many chapters", "how many verses", "mahabharata", "kurukshetra"],
    verse: "Bhagavad Gita 18.63",
    route: "/chapter/18/verse/63",
    reply:
      "The Bhagavad Gita is a 700-verse dialogue across 18 chapters between Lord Krishna and Arjuna on the battlefield of Kurukshetra, traditionally attributed to sage Ved Vyasa as part of the Mahabharata. Krishna closes His counsel by telling Arjuna: \"Reflect upon this knowledge fully, and then do as you wish.\"",
  },
  {
    keywords: ["anger", "angry", "क्रोध", "गुस्सा", "rage", "furious", "frustrated", "frustration", "irritated", "temper", "mad"],
    verse: "Bhagavad Gita 2.63",
    route: "/chapter/2/verse/63",
    reply:
      "Krishna warns Arjuna that anger clouds judgment: \"From anger comes delusion; from delusion, the loss of memory; from the loss of memory, the ruin of discrimination; and from the ruin of discrimination, one perishes.\" Pause, breathe, and observe the surge before speaking or acting — self-mastery begins in that brief gap.",
  },
  {
    keywords: ["fear", "afraid", "डर", "भय", "scared", "anxious", "anxiety", "worry", "worried", "panic", "nervous", "terrified"],
    verse: "Bhagavad Gita 2.20",
    route: "/chapter/2/verse/20",
    reply:
      "Krishna reminds Arjuna: \"The soul is neither born, nor does it ever die; it is unborn, eternal, ever-existing, and primeval.\" Fear grows when we cling tightly to temporary outcomes. Anchor your attention in your steady effort today rather than every imagined tomorrow.",
  },
  {
    keywords: ["death", "die", "dying", "grief", "loss", "mourn", "mourning", "passed away", "funeral"],
    verse: "Bhagavad Gita 2.22",
    route: "/chapter/2/verse/22",
    reply:
      "\"As a person puts on new garments, giving up old ones, the soul similarly accepts new material bodies, giving up the old and useless ones.\" The Gita does not ask you to suppress grief — Arjuna weeps openly — but reminds us that the essence of the one we love is never destroyed.",
  },
  {
    keywords: ["purpose", "meaning", "lost", "direction", "confused", "confusion", "calling", "aim", "goal"],
    verse: "Bhagavad Gita 3.35",
    route: "/chapter/3/verse/35",
    reply:
      "\"It is better to perform one's own dharma, even imperfectly, than to perform another's dharma well.\" When you feel lost, focus on the sincere duty right in front of you instead of comparing paths with everyone else.",
  },
  {
    keywords: ["karma", "karma yoga", "कर्म", "कर्म योग", "action", "duty", "work", "job", "career", "office", "effort", "result", "fruit"],
    verse: "Bhagavad Gita 2.47",
    route: "/chapter/2/verse/47",
    reply:
      "\"You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.\" Pour your whole heart into the work while loosening your grip on controlling every outcome. That is the secret of fearless, focused action.",
  },
  {
    keywords: ["dharma", "धर्म", "righteous", "righteousness", "moral", "morals", "ethics", "right thing", "responsibility"],
    verse: "Bhagavad Gita 4.7",
    route: "/chapter/4/verse/7",
    reply:
      "Dharma means acting with integrity, fairness, and fidelity to your responsibilities. Krishna declares: \"Whenever and wherever there is a decline in righteousness and a predominant rise of unrighteousness, at that time I descend Myself.\" Living by dharma keeps both the self and society steady.",
  },
  {
    keywords: ["success", "failure", "fail", "failed", "lose", "losing", "defeat", "win", "victory", "exam", "study", "student", "test", "grade"],
    verse: "Bhagavad Gita 2.48",
    route: "/chapter/2/verse/48",
    reply:
      "Krishna defines yoga as equanimity: \"Perform your duty with an even mind, abandoning attachment to success and failure. Such equanimity is called yoga.\" Prepare deeply for the exam or challenge ahead, and let your worth rest in your sincerity rather than a single result.",
  },
  {
    keywords: ["attachment", "attached", "let go", "letting go", "desire", "craving", "cling", "obsessed"],
    verse: "Bhagavad Gita 2.71",
    route: "/chapter/2/verse/71",
    reply:
      "\"A person who has given up all desires for sense gratification, who lives free from desires, who has given up all sense of proprietorship and is devoid of false ego — he alone can attain real peace.\" Letting go doesn't mean caring less; it means acting fully without demanding that life stay frozen one way.",
  },
  {
    keywords: ["peace", "calm", "शांति", "मन की शांति", "stress", "stressed", "overwhelmed", "burnout", "tension", "restless", "serene"],
    verse: "Bhagavad Gita 2.66",
    route: "/chapter/2/verse/66",
    reply:
      "\"There is neither wisdom nor steadiness for one whose mind is unrestrained; without steadiness there is no peace, and without peace how can there be happiness?\" Inner peace is cultivated one calm breath, one deliberate pause, and one uncluttered priority at a time.",
  },
  {
    keywords: ["mind", "control mind", "meditate", "meditation", "focus", "concentrate", "concentration", "distract", "distracted", "overthink", "overthinking", "thoughts"],
    verse: "Bhagavad Gita 6.35",
    route: "/chapter/6/verse/35",
    reply:
      "When Arjuna calls the mind as hard to restrain as the wind, Krishna agrees and gives two practical tools: \"Undoubtedly, the mind is restless and hard to curb, yet it can be subdued by consistent practice (abhyasa) and detachment (vairagya).\" Gentle, daily repetition works far better than force.",
  },
  {
    keywords: ["love", "krishna", "devotion", "bhakti", "worship", "pray", "prayer", "temple", "offer"],
    verse: "Bhagavad Gita 9.26",
    route: "/chapter/9/verse/26",
    reply:
      "\"If one offers Me with love and devotion a leaf, a flower, a fruit, or water, I will accept it.\" Devotion in the Gita is never about extravagance — it is the sincerity and love behind whatever you offer.",
  },
  {
    keywords: ["god", "divine", "faith", "trust", "surrender", "believe", "hope", "grace", "blessing"],
    verse: "Bhagavad Gita 18.66",
    route: "/chapter/18/verse/66",
    reply:
      "\"Abandon all varieties of dharma and simply surrender unto Me. I shall deliver you from all sinful reactions; do not fear.\" Surrender doesn't mean giving up effort — it means doing your best and trusting the larger wisdom guiding the outcome.",
  },
  {
    keywords: ["sad", "sadness", "depressed", "depression", "unhappy", "hopeless", "crying", "cry", "empty", "down", "blue"],
    verse: "Bhagavad Gita 6.5",
    route: "/chapter/6/verse/5",
    reply:
      "\"Elevate yourself through the power of your mind, and never degrade yourself. For the mind can be the friend and also the enemy of the self.\" Heavy seasons pass, and you are not alone — take one small, kind step today, and reach out to someone you trust if the weight feels too heavy.",
  },
  {
    keywords: ["happy", "happiness", "joy", "content", "contentment", "fulfilled", "satisfaction"],
    verse: "Bhagavad Gita 2.70",
    route: "/chapter/2/verse/70",
    reply:
      "\"Just as the ocean remains undisturbed though rivers constantly flow into it, so one who is undisturbed by desires attains true peace — not one who strives to satisfy endless cravings.\" Lasting joy comes from inner fullness, not endlessly chasing the next thing.",
  },
  {
    keywords: ["life", "battle", "struggle", "difficult", "hard", "tough", "suffer", "suffering", "pain", "problem", "problems", "crisis"],
    verse: "Bhagavad Gita 2.14",
    route: "/chapter/2/verse/14",
    reply:
      "\"The contact between the senses and sense objects gives rise to fleeting perceptions of happiness and distress. They come and go like winter and summer — learn to tolerate them without being disturbed.\" Remember, the Gita was spoken right in the middle of life's hardest battle.",
  },
  {
    keywords: ["confidence", "courage", "brave", "self doubt", "doubt", "insecure", "insecurity", "weak", "strength", "strong"],
    verse: "Bhagavad Gita 17.3",
    route: "/chapter/17/verse/3",
    reply:
      "\"Each person's faith corresponds to their inner nature; one is essentially made of one's faith.\" Strength grows when you trust the steady light within you and choose right action even when doubt whispers.",
  },
  {
    keywords: ["lazy", "laziness", "procrastinate", "procrastination", "discipline", "habit", "motivation", "unmotivated", "idle"],
    verse: "Bhagavad Gita 3.8",
    route: "/chapter/3/verse/8",
    reply:
      "\"Perform your prescribed duty, for action is better than inaction. Even maintaining your own body is not possible without work.\" Start with one small, concrete action right now — momentum follows movement, not waiting for the perfect mood.",
  },
  {
    keywords: ["ego", "pride", "proud", "arrogant", "arrogance", "humble", "humility", "selfish"],
    verse: "Bhagavad Gita 13.8",
    route: "/chapter/13/verse/8",
    reply:
      "Krishna lists true wisdom as beginning with \"humility, freedom from pride, non-violence, forgiveness, and simplicity.\" When ego softens, listening gets easier, relationships heal, and clarity naturally arrives.",
  },
  {
    keywords: ["greed", "greedy", "money", "wealth", "rich", "poor", "material", "lust", "temptation", "addiction", "addicted"],
    verse: "Bhagavad Gita 16.21",
    route: "/chapter/16/verse/21",
    reply:
      "\"There are three gates leading to self-destruction: lust, anger, and greed. Every wise person should give these up.\" Notice when a craving asks you to sacrifice your peace or character — stepping back restores your freedom.",
  },
  {
    keywords: ["jealous", "jealousy", "envy", "envious", "compare", "comparison"],
    verse: "Bhagavad Gita 12.13",
    route: "/chapter/12/verse/13",
    reply:
      "Krishna praises the devotee \"who is free from envy, is a kind friend to all beings, free from possessiveness and false ego, and steady in happiness and distress.\" Comparison steals joy from your own path; wish others well and tend faithfully to your own growth.",
  },
  {
    keywords: ["guilt", "guilty", "regret", "shame", "mistake", "mistakes", "forgive", "forgiveness", "past", "sorry"],
    verse: "Bhagavad Gita 4.38",
    route: "/chapter/4/verse/38",
    reply:
      "\"In this world, there is nothing as purifying as transcendental knowledge.\" A mistake is a teacher, not a life sentence. Forgive sincerely — both others and yourself — learn the lesson, and step forward lighter.",
  },
  {
    keywords: ["relationship", "relationships", "family", "parent", "parents", "mother", "father", "friend", "friends", "friendship", "marriage", "partner", "lonely", "alone", "heartbreak", "breakup"],
    verse: "Bhagavad Gita 9.29",
    route: "/chapter/9/verse/29",
    reply:
      "\"I am equal to all beings; none is hateful or dear to Me. Yet those who serve Me with devotion dwell in Me, and I in them.\" Healthy relationships are built on kindness, patience, and freedom from possessiveness — love deeply without losing your inner center.",
  },
  {
    keywords: ["hate", "hatred", "enemy", "enemies", "revenge", "betray", "betrayed", "hurt", "kind", "kindness", "compassion"],
    verse: "Bhagavad Gita 12.14",
    route: "/chapter/12/verse/14",
    reply:
      "Krishna describes the dear soul as \"always content, self-controlled, steady in resolve, and free from ill-will.\" Holding onto hatred harms the one carrying it far more than anyone else; firmness with boundaries and a heart free of malice is true strength.",
  },
  {
    keywords: ["sleep", "health", "healthy", "balance", "balanced", "moderation", "food", "diet", "tired", "exhausted", "rest"],
    verse: "Bhagavad Gita 6.17",
    route: "/chapter/6/verse/17",
    reply:
      "\"One who is regulated in eating, sleeping, recreation, and work can mitigate all material pains through the practice of yoga.\" Balance isn't laziness — caring for rest, food, and rhythm keeps your mind clear and resilient.",
  },
  {
    keywords: ["decision", "choice", "choose", "dilemma", "advice", "help", "what should i do", "stuck"],
    verse: "Bhagavad Gita 2.38",
    route: "/chapter/2/verse/38",
    reply:
      "\"Treating happiness and distress, gain and loss, victory and defeat as equal, engage in your duty — in this way you will never incur sin.\" When facing a tough choice, ask: which option reflects integrity, courage, and care rather than fear or ego?",
  },
  {
    keywords: ["patience", "patient", "wait", "waiting", "time", "change", "future", "uncertain", "uncertainty"],
    verse: "Bhagavad Gita 5.10",
    route: "/chapter/5/verse/10",
    reply:
      "\"One who performs duty without attachment, dedicating actions to the Supreme, remains untouched by sin — just as a lotus leaf stays untouched by water.\" Stay grounded in the present moment while change unfolds in its own time.",
  },
  {
    keywords: ["truth", "honest", "honesty", "lie", "lies", "integrity", "cheat", "leader", "leadership"],
    verse: "Bhagavad Gita 3.21",
    route: "/chapter/3/verse/21",
    reply:
      "\"Whatever action a great person performs, common people follow; whatever standard they set by exemplary acts, the world pursues.\" Truthfulness and quiet consistency speak louder than any argument.",
  },
  {
    keywords: ["soul", "atman", "rebirth", "reincarnation", "moksha", "liberation", "eternal", "jnana", "yoga"],
    verse: "Bhagavad Gita 9.22",
    route: "/chapter/9/verse/22",
    reply:
      "The Gita teaches several harmonious paths to liberation (moksha): Karma Yoga (selfless action), Bhakti Yoga (devotion), Jnana Yoga (knowledge), and Dhyana Yoga (meditation). As Krishna promises: \"To those constantly devoted and worshipping Me with love, I provide what they lack and preserve what they have.\"",
  },
];

const fallbackReplies = [
  {
    verse: "Bhagavad Gita 2.47",
    route: "/chapter/2/verse/47",
    reply:
      "The Bhagavad Gita invites us to focus fully on sincere action while releasing anxiety over the outcome: \"You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.\"\n\nAsk me about a specific life topic (like stress, anger, karma, failure, love, or peace) or type a verse number like \"2.47\" or \"chapter 6\" for a direct teaching.",
  },
  {
    verse: "Bhagavad Gita 6.5",
    route: "/chapter/6/verse/5",
    reply:
      "\"Elevate yourself through the power of your own mind, and never degrade yourself.\" Whatever question you are carrying right now, begin with calm reflection and honest action.\n\nYou can also ask me about anger, fear, purpose, relationships, confidence, or a specific verse (e.g. \"BG 18.66\").",
  },
  {
    verse: "Bhagavad Gita 18.46",
    route: "/chapter/18/verse/46",
    reply:
      "\"By worshipping the Supreme through the faithful performance of one's own duty, a person attains perfection.\" Every sincere question and daily responsibility can become part of your spiritual growth.\n\nTry asking about karma, dharma, peace, meditation, or any verse like \"4.7\".",
  },
];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function keywordScore(rawLowerText, normalizedText, keyword) {
  const kw = keyword.toLowerCase();
  const isAscii = /^[a-z0-9\s]+$/.test(kw);
  const isPhrase = kw.includes(" ");

  if (!isAscii) {
    if (rawLowerText.includes(kw)) return isPhrase ? 4 : 2;
    return 0;
  }

  const pattern = new RegExp(`\\b${escapeRegex(kw)}\\b`, "i");
  if (pattern.test(normalizedText)) {
    return isPhrase ? 4 : 2;
  }
  // Allow longer single words to match word stems (e.g. "meditat..." / "forgiv...")
  if (!isPhrase && kw.length >= 5) {
    const stemPattern = new RegExp(`\\b${escapeRegex(kw)}`, "i");
    if (stemPattern.test(normalizedText)) return 1.5;
  }
  return 0;
}

export function parseGitaReference(message) {
  const text = message.trim();

  // Matches "2.47", "BG 2.47", "verse 2:47", "chapter 2 verse 47", "shloka 18.66"
  const verseMatch = text.match(
    /(?:(?:bhagavad\s*gita|bg|gita|chapter|ch|verse|shloka)\s*)?(\d{1,2})\s*(?:[.:]|\bverse\s*)\s*(\d{1,2})\b/i
  );
  if (verseMatch) {
    const chapter = Number(verseMatch[1]);
    const verse = Number(verseMatch[2]);
    const maxVerse = CHAPTER_VERSE_COUNTS[chapter];
    if (maxVerse) {
      if (verse >= 1 && verse <= maxVerse) {
        return { type: "verse", chapter, verse };
      }
      return { type: "invalid_verse", chapter, verse, maxVerse };
    }
    return { type: "invalid_chapter", chapter };
  }

  // Matches "chapter 2", "ch 12", "summary of chapter 6"
  const chapterMatch = text.match(/\b(?:chapter|ch|adhyaya)\s*(\d{1,2})\b/i);
  if (chapterMatch) {
    const chapter = Number(chapterMatch[1]);
    if (CHAPTER_VERSE_COUNTS[chapter]) {
      return { type: "chapter", chapter };
    }
    return { type: "invalid_chapter", chapter };
  }

  return null;
}

export function getGitaReply(message) {
  const rawLower = message.toLowerCase().trim();
  const text = rawLower.replace(/[^\w\s]/g, " ");

  let bestTopic = null;
  let bestScore = 0;

  for (const topic of topics) {
    let score = 0;
    for (const kw of topic.keywords) {
      score += keywordScore(rawLower, text, kw);
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  if (bestTopic && bestScore > 0) {
    return {
      verse: bestTopic.verse,
      route: bestTopic.route,
      reply: bestTopic.reply,
    };
  }

  const fallback = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
  return {
    verse: fallback.verse,
    route: fallback.route,
    reply: fallback.reply,
  };
}
