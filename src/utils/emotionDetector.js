/**
 * Enhanced text-based emotion detector.
 * Maps keywords and sentiment to specific emotions with weighted scoring.
 */

const emotionMap = {
  happy: [
    'happy', 'joy', 'excited', 'great', 'awesome', 'amazing', 'good', 'wonderful', 
    'excellent', 'love', 'perfect', 'glad', 'delighted', 'content', 'cheerful',
    'fantastic', 'brilliant', 'superb', 'thrilled', 'blessed', 'optimistic'
  ],
  sad: [
    'sad', 'unhappy', 'depressed', 'crying', 'misery', 'bad', 'terrible', 'awful', 
    'horrible', 'gloomy', 'lonely', 'heartbroken', 'hopeless', 'sorrow', 'grief',
    'miserable', 'unfortunate', 'regret', 'pity', 'discouraged'
  ],
  angry: [
    'angry', 'mad', 'furious', 'hate', 'annoyed', 'pissed', 'frustrated', 'rage', 
    'outrage', 'hostile', 'irritable', 'resentful', 'bitter', 'offended', 'agitated',
    'enraged', 'wrath', 'destructive', 'aggressive'
  ],
  surprised: [
    'wow', 'whoa', 'unbelievable', 'surprised', 'shocked', 'amazing', 'omg', 
    'unexpected', 'stunning', 'astounding', 'incredible', 'startled', 'bewildered',
    'amazing', 'unforeseen'
  ],
  fear: [
    'scared', 'afraid', 'terrified', 'anxious', 'worried', 'nervous', 'panic',
    'frightened', 'dread', 'horror', 'apprehensive', 'uneasy', 'threatened',
    'alarmed', 'cowardly'
  ],
  disgust: [
    'disgust', 'gross', 'nasty', 'awful', 'revolting', 'repulsive', 'yuck',
    'vile', 'sickening', 'objectionable', 'distasteful', 'loathe', 'detest'
  ],
  neutral: [
    'ok', 'fine', 'maybe', 'possibly', 'thinking', 'standard', 'average', 
    'medium', 'normal', 'regular', 'plain', 'usual', 'basic'
  ]
};

const emotionStyles = {
  happy: { color: 'text-amber-600', bg: 'bg-amber-50', icon: '😊', label: 'Happy' },
  sad: { color: 'text-blue-700', bg: 'bg-blue-50', icon: '😢', label: 'Sad' },
  angry: { color: 'text-rose-600', bg: 'bg-rose-50', icon: '😠', label: 'Angry' },
  surprised: { color: 'text-indigo-600', bg: 'bg-indigo-50', icon: '😲', label: 'Surprised' },
  fear: { color: 'text-emerald-700', bg: 'bg-emerald-50', icon: '😨', label: 'Fear' },
  disgust: { color: 'text-orange-700', bg: 'bg-orange-50', icon: '🤢', label: 'Disgust' },
  neutral: { color: 'text-[#0145F2]', bg: 'bg-[#0145F205]', icon: '😐', label: 'Neutral' }
};

export const detectEmotion = (text) => {
  if (!text) return emotionStyles.neutral;

  const lowerText = text.toLowerCase();
  
  // Calculate scores
  const scores = {};
  Object.keys(emotionMap).forEach(e => scores[e] = 0);

  Object.entries(emotionMap).forEach(([emotion, keywords]) => {
    keywords.forEach(keyword => {
      // Basic weighted scoring: longer words might mean more
      const regex = new RegExp(`\\b${keyword}\\b`, 'g');
      const matches = lowerText.match(regex);
      if (matches) {
        scores[emotion] += matches.length * (keyword.length > 6 ? 1.5 : 1);
      }
    });
  });

  // Get dominant emotion
  let dominant = 'neutral';
  let maxScore = 0;
  Object.entries(scores).forEach(([emotion, score]) => {
    if (score > maxScore) {
      maxScore = score;
      dominant = emotion;
    }
  });

  // Calculate percentages (confidence)
  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0) || 1;
  const confidence = Object.entries(scores).map(([emotion, score]) => ({
    emotion,
    percent: Math.round((score / totalScore) * 100),
    ...emotionStyles[emotion]
  })).sort((a, b) => b.percent - a.percent);

  return { 
    ...emotionStyles[dominant], 
    score: maxScore,
    confidence: confidence.filter(c => c.percent > 0)
  };
};
