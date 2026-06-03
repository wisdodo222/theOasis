import { Article } from '../types';

export const familyArticles: Article[] = [
  {
    id: 'art-family-1',
    categorySlug: 'family',
    title: 'The Emotion-Focused Home: Cultivating Emotional Intelligence in Children',
    subtitle: 'Before we can teach children how to behave, we must teach them how to identify and host their complex emotions.',
    date: 'May 16, 2026',
    author: 'the_Oasis Editorial Team',
    readingTime: '6 min read',
    summary: 'A guides on raising emotionally intelligent children by modeling self-regulation, validating feelings, and teaching healthy expression.',
    imageUrl: 'https://images.unsplash.com/photo-1484981138541-370740162167?auto=format&fit=crop&q=80&w=1200',
    keyTakeaways: [
      'Emotional intelligence is built when feelings are validated before behavior is corrected.',
      'Children learn emotional self-regulation primarily by observing their parents’ reactions to stress.',
      'Providing a concrete vocabulary of emotions allows children to express needs without acting out.'
    ],
    tags: ['Emotional Intelligence', 'Parenting', 'Communication'],
    sections: [
      {
        id: 'validation-first',
        heading: '1. Validation Before Correction',
        text: [
          'When a child throws a temper tantrum or breaks down in tears over a minor event, our biological reaction as parents is to shut down the disruption. We might say: "It is not a big deal" or "Stop crying." This teaches the child that their internal feelings are wrong or dangerous.',
          'Instead, practicing emotional validation means acknowledging the feeling first: "I see you are feeling deeply frustrated that your tower fell over. It is hard when things do not go planned." Acknowledging the feeling does not mean you accept destructive behavior; it separates holding the boundary from emotional rejection.'
        ]
      },
      {
        id: 'regulation-modeling',
        heading: '2. The Parental Mirror: Co-Regulation',
        text: [
          'Children do not possess fully developed nervous systems capable of independent emotional regulation. They co-regulate with their caregivers. If a parent meets a child\'s anxiety or anger with their own frustration or shouting, the child\'s distress escalation continues.',
          'Model self-regulation by taking a slow breath, relaxing your muscle posture, and speaking in a calm, lowered voice. This physical state is infectious. Your calm nervous system helps soothe theirs, setting a blueprint for how they will manage stress in the future.'
        ]
      },
      {
        id: 'vocabulary',
        heading: '3. Building a Rich Emotional Dictionary',
        text: [
          'Behavior is the primitive voice of an unexpressed feeling. When a child throws a toy, they are often saying: "I am overwhelmed, tired, or feeling ignored." Providing them with a distinct vocabulary of emotions is essential.',
          'Teach children labels like: frustrated, disappointed, embarrassed, overwhelmed, or energetic. When they can say, "I feel frustrated because my game is too hard," the biological urge to act out behaviorally drops dramatically.'
        ]
      }
    ],
    isFeatured: true
  },
  {
    id: 'art-family-2',
    categorySlug: 'family',
    title: 'An Actionable Guide to Active Listening in Relationships',
    subtitle: 'True communication does not wait for your turn to speak; it is the active discipline of hospitality to another’s perspective.',
    date: 'May 22, 2026',
    author: 'the_Oasis Editorial Team',
    readingTime: '5 min read',
    summary: 'Master active listening techniques that build trust, clear up misunderstandings, and deepen intimacy in your primary relationships.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200',
    keyTakeaways: [
      'Active listening demands silencing your internal rebuttal system.',
      'Paraphrasing your partner’s words confirms you have truly processed their message.',
      'Non-verbal cues like steady eye contact and open posture convey psychological presence.'
    ],
    tags: ['Communication', 'Relationships'],
    sections: [
      {
        id: 'no-rebuttals',
        heading: '1. Silencing the Internal Lawyer',
        text: [
          'When our partner is sharing a frustration, we often listen with defense in mind. We are building a list of counter-arguments, waiting for them to pause so we can present our "evidence."',
          'Active listening requires turning off this internal lawyer. Your goal is not to win an argument; it is to deeply comprehend the subjective experience of the person you love. Set aside the search for factual accuracy and listen to the emotional undertone.'
        ]
      },
      {
        id: 'mirroring',
        heading: '2. The Discipline of Empathetic Reflection',
        text: [
          'One of the most powerful communication tools is mirroring. After your partner speaks, paraphrase their message before responding: "What I hear you saying is that when I don\'t call when I am running late, you feel uncared for and anxious. Is that right?"',
          'This action is magical. It shows your partner that they are not screaming into a void. It defuses tension instantly because they no longer need to raise their voice to feel acknowledged.'
        ]
      }
    ]
  },
  {
    id: 'art-family-3',
    categorySlug: 'family',
    title: 'The Work-Life Harmony Fallacy: Finding Integration over Balance',
    subtitle: 'The perfect 50/50 balance of work and family is an illusion that breeds constant guilt. Seek integration instead.',
    date: 'May 28, 2026',
    author: 'the_Oasis Editorial Team',
    readingTime: '6 min read',
    summary: 'A look at moving away from strict, mechanical balance to build a fluid, integrated life where professional and home roles nurture each other.',
    imageUrl: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=1200',
    keyTakeaways: [
      'Perfect daily balance is impossible; seek equilibrium over seasons instead.',
      'Establish firm, uncompromised transition blocks between professional and home life.',
      'Focus on deep psychological presence when you are with your family, block notifications.'
    ],
    tags: ['Work-Life Balance', 'Relationships', 'Home Organization'],
    sections: [
      {
        id: 'seasonal-thinking',
        heading: '1. Thinking in Seasons, Not Days',
        text: [
          'If you try to divide every twenty-four hours into a neat, equal pie chart of career, child rearing, self-care, and sleep, you will feel like a failure. Some days will demand massive professional input. Other seasons require you to focus completely on home life.',
          'Instead of daily accounting, think in seasons. Evaluate your output over a week or a month. Have you spent quality, slow time with your children? Have your career targets been met without sacrificing your physical health?'
        ]
      },
      {
        id: 'shutdown-rituals',
        heading: '2. The Power of a Professional Shutdown Ritual',
        text: [
          'With remote work and continuous digital connectivity, our professional duties regularly leak into our family dinners. Build a physical boundary.',
          'At the end of your workday, establish a "shutdown ritual." Close your work computer, write a brief transfer list of outstanding tasks for tomorrow, and step outside for a brief transition walk. Let this action signal to your mind that the worker role is closed, and the parent or partner role is open.'
        ]
      }
    ]
  },
  {
    id: 'art-family-4',
    categorySlug: 'family',
    title: 'The Power of Play: Nurturing Playful Parenting',
    subtitle: 'Play is not just a recreation activity; it is the biological language through which children connect and learn.',
    date: 'June 03, 2026',
    author: 'the_Oasis Editorial Team',
    readingTime: '5 min read',
    summary: 'A guides to connecting with children on their level, using lightheartedness and play to defuse household tension.',
    imageUrl: 'https://images.unsplash.com/photo-1481841580057-e2b9927a05c6?auto=format&fit=crop&q=80&w=1200',
    keyTakeaways: [
      'Child-led play builds deep feelings of safety, worth, and emotional bonds.',
      'Injecting humor and playfulness defuses standard daily chores and transition friction.',
      'Put away screens during playtime to convey complete, attentive holding of space.'
    ],
    tags: ['Parenting', 'Relationships', 'Emotional Intelligence'],
    sections: [
      {
        id: 'child-led-play',
        heading: '1. The Importance of Child-Led Play',
        text: [
          'Often, when we play with our children, we take control. We try to teach them how to build the train tracks "correctly" or correct their imaginary scenarios. This limits their creative expression.',
          'Child-led play requires you to follow their lead completely. If they want the cow to fly the spaceship, let the cow fly the spaceship. Simply describe what they are doing with interest and joy. Fifteen minutes of child-led play builds deep feelings of worth in their hearts.'
        ]
      },
      {
        id: 'defusing-power-struggles',
        heading: '2. defusing Power Struggles with Humorous Play',
        text: [
          'Getting children dressed, brushing teeth, or leaving the playground can turn into a difficult battle of wills. When you feel a power struggle coming on, default to a playful persona.',
          'Instead of demanding: "Put on your shoes right now," try speaking to the shoe: "Oh dear shoe, will you fit on my head? No? What about on my nose?" Using humor and silliness shifts the nervous system from a threat state into a collaborative, playful state.'
        ]
      }
    ]
  },
  {
    id: 'art-family-5',
    categorySlug: 'family',
    title: 'Designing Meaningful Family Traditions',
    subtitle: 'Traditions are the emotional glue of our childhood memories, giving our families a unique sense of identity and safety.',
    date: 'June 09, 2026',
    author: 'the_Oasis Editorial Team',
    readingTime: '5 min read',
    summary: 'How to craft small, sustainable family traditions that anchor children and build a rich library of shared memories.',
    imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=1200',
    keyTakeaways: [
      'Traditions provide structure and continuous safety in an unstable world.',
      'Small, repetitive routines are often remembered more than massive holiday events.',
      'Involve child participation in crafting and adapting family rituals.'
    ],
    tags: ['Family Traditions', 'Parenting', 'Relationships'],
    sections: [
      {
        id: 'predictability-safety',
        heading: '1. The Security of Predictable Rituals',
        text: [
          'Children thrive when their world feels structured and predictable. In a modern society where schedules constantly change, having fixed, predictable family rituals acts as an emotional anchor.',
          'These traditions do not need to be expensive or elaborate. It can be a fixed "Friday Pizza and Movie Night" or a special "Sunday Morning Pancake Run." The value is in the absolute predictability.'
        ]
      },
      {
        id: 'sensory-memories',
        heading: '2. Crafting Sensory Memories',
        text: [
          'Our strongest childhood memories are often tied to distinct senses: the smell of pine during autumn, the sound of a certain music record played during Saturday morning cleaning, or the taste of a specific family cake recipe.',
          'Intentionally incorporate sensory elements into your family traditions. Play the same quiet jazz record during Sunday dinner, use a specific candle during holiday stories, and let children participate in preparation.'
        ]
      }
    ]
  },
  {
    id: 'art-family-6',
    categorySlug: 'family',
    title: 'The Calm Resolution: Navigating Conflict in Partnerships',
    subtitle: 'Healthy partnerships do not avoid conflict; they learn how to resolve disputes with empathy and structural respect.',
    date: 'June 15, 2026',
    author: 'the_Oasis Editorial Team',
    readingTime: '6 min read',
    summary: 'Unpack effective frameworks to address heavy topics with your partner without triggering defensiveness or emotional shutdowns.',
    imageUrl: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=1200',
    keyTakeaways: [
      'Use "I" statements to convey subjective feelings without assigning defensive blame.',
      'Establish a "time-out" trigger when physiological arousal blocks rational empathy.',
      'Focus strictly on the single, current topic rather than listing historic mistakes.'
    ],
    tags: ['Conflict Resolution', 'Relationships', 'Communication'],
    sections: [
      {
        id: 'no-blame',
        heading: '1. Framing with "I-Statements"',
        text: [
          'When we are angry, our sentences instinctively begin with "You": "You always ignore the house," or "You never listen to me." SENTENCES starting with "You" immediately trigger defense, and the conversation details devolve into a debate about specific counter-examples.',
          'Instead, focus on how the action lands on you: "I feel overwhelmed and unsupported when the dinner dishes are left on the counter overnight." This frame shares your internal landscape, which is not debatable, rather than accusing their character.'
        ]
      },
      {
        id: 'flooding-reset',
        heading: '2. Recognizing Physiological Flooding',
        text: [
          'When a discussion gets heated, our heart rates spike. If your heart rate exceeds one hundred beats per minute, you enter a state called physiological flooding. Rational processing stops, and your primal biological defenses take over.',
          'If either partner feels flooded, call for a break. Agree to step away for twenty minutes to read or walk, with the explicit agreement to return and resolve the issue once your bodies have returned to a calm baseline.'
        ]
      }
    ]
  },
  {
    id: 'art-family-7',
    categorySlug: 'family',
    title: 'Decluttering the Nest: Home Organization as Mental Hygiene',
    subtitle: 'Physical clutter represents visual static that tires your mind. Streamline your home environment to support calm family living.',
    date: 'June 21, 2026',
    author: 'the_Oasis Editorial Team',
    readingTime: '5 min read',
    summary: 'Explore practical methods to manage physical possessions and design shared rooms that make household routines simple.',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
    keyTakeaways: [
      'Visual clutter activates cortisol paths inside our brains.',
      'Implement shared organizational baskets that children can easily navigate alone.',
      'Store less and prioritize visible, high-quality open negative spaces.'
    ],
    tags: ['Home Organization', 'Work-Life Balance', 'Parenting'],
    sections: [
      {
        id: 'visual-friction',
        heading: '1. The Cognitive Cost of Clutter',
        text: [
          'Every physical object in our home demands a tiny fraction of our attention. It whispers a reminder: wash me, organize me, fold me, or put me back. When our surfaces are overcrowded with objects, our sensory system faces constant visual static.',
          'By curating your belongings and maintaining clean, open surfaces, you change the energy of your home. It transitions from a hectic warehouse into a restful sanctuary.'
        ]
      },
      {
        id: 'child-accessible',
        heading: '2. Designing Accessible Systems for Kids',
        text: [
          'If your child\'s toy bin requires complex categorization, clean-up will always fall to you. Build simple, low-friction organizational systems.',
          'Use open, low wooden baskets with simple labels or drawings (e.g., a drawing of a wooden block). This allows young children to categorize independently, building confidence and taking physical responsibility for their own belongings.'
        ]
      }
    ]
  },
  {
    id: 'art-family-8',
    categorySlug: 'family',
    title: 'The Empathetic Partner: Nurturing Friendship in Your Relationship',
    subtitle: 'Behind every durable partnership is a deep, continuous, and well-maintained romantic friendship.',
    date: 'June 27, 2026',
    author: 'the_Oasis Editorial Team',
    readingTime: '5 min read',
    summary: 'A guides to checking in with your partner, celebrating small moments, and preserving your private landscape and friendship.',
    imageUrl: 'https://images.unsplash.com/photo-1464998857633-50e59fbf2fe6?auto=format&fit=crop&q=80&w=1200',
    keyTakeaways: [
      'Maintain an updated map of your partner\'s current internal state and stresses.',
      'Small, bids for attention are the building blocks of daily intimacy.',
      'Commit to a recurring, slow checking-in that is completely screen-free.'
    ],
    tags: ['Relationships', 'Communication'],
    sections: [
      {
        id: 'love-maps',
        heading: '1. Up-keeping Your Personal Love Maps',
        text: [
          'Relationships can easily fall into administrative partnerships: who is buying groceries, who is picking up the kids, or when will the plumber arrive. Over time, we lose contact with who our partner is actually becoming.',
          'Develop custom "Love Maps"—a deep, continuous knowledge of your partner\'s current goals, worries, favorite foods, and dreams. Check in regularly about things that do not have any dry logistical relevance.'
        ]
      },
      {
        id: 'bids-for-attention',
        heading: '2. Responding Warmly to Turning Bids',
        text: [
          'Throughout the day, our partners make subtle, low-key bids for connection. They might point out a bird outside, share an article headline, or sigh gently. These are invitations to connect.',
          'You can respond in two ways: turn away (ignore, check phone) or turn toward (look up, respond with interest). Consistently turning toward these bids build a reservoir of safety and goodwill that protects you during conflicts.'
        ]
      }
    ]
  },
  {
    id: 'art-family-9',
    categorySlug: 'family',
    title: 'Sustaining Family Legacies: Sharing History over Tech',
    subtitle: 'In an era of individual screens, sharing ancestral stories and family history grounds children in a durable narrative of resilience.',
    date: 'July 03, 2026',
    author: 'the_Oasis Editorial Team',
    readingTime: '6 min read',
    summary: 'Discover the power of sharing family narratives to foster confidence, emotional strength, and continuity in children.',
    imageUrl: 'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=1200',
    keyTakeaways: [
      'Sharing family history shapes a strong, intergenerational sense of identity and grounding.',
      'The "Do You Know" scale correlates with childhood psychological strength and confidence.',
      'Preserve oral histories through written journals or recorded conversations.'
    ],
    tags: ['Family Traditions', 'Parenting', 'Emotional Intelligence'],
    sections: [
      {
        id: 'do-you-know',
        heading: '1. The Power of Family Narratives',
        text: [
          'Psychologists have found that children who have a rich knowledge of their family history display higher self-esteem and general resilience. Knowing what their grandparents struggled with, how their parents met, and how the family survived hard times provides a broad background framework.',
          'It teaches them: "Our family is resilient, we solve problems, we support each other, and you belong to this strong chain of survivors."'
        ]
      },
      {
        id: 'journaling',
        heading: '2. Preserving Family Stories Strategically',
        text: [
          'Oral histories are fragile, naturally evaporating over two generations. Take active steps to secure your family\'s stories. Use a dedicated paper journal to write down family milestones, or record informal audio interviews with aged grandparents.',
          'By curating these shared stories, you provide your children and future descendants with a timeless compass to guide them through their own journeys.'
        ]
      }
    ]
  }
];
