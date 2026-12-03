import {
  AchievementBadge,
  BiasOfTheDayItem,
  EqualizeQuest,
  FlipScriptPrompt,
  HerstoryFigure,
  HotTakePoll,
  MovementIdea,
  NonGenderedAvatarId,
  QuizQuestion,
  SimulatorDecision,
  VisualNovelScenario,
} from '../types';
import { QUIZ_QUESTIONS } from './sdg5Data';

export const EXTRA_BIAS_LAB_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q13',
    type: 'scenario',
    prompt: 'A school festival poster says: “Need strong boys to carry chairs and creative girls to paint banners.”',
    context: 'Why does this phrasing reinforce bias?',
    options: [
      'It distributes jobs efficiently',
      'It assumes strength belongs only to boys and creativity belongs only to girls',
      'Banner painting is always harder than moving chairs',
    ],
    correctIndex: 1,
    explanation:
      'Anyone can help carry equipment and anyone can design artwork. Labeling tasks by gender excludes capable volunteers from both sides.',
    takeaway: 'Ask for volunteers based on willingness and skill, not gender.',
  },
  {
    id: 'q14',
    type: 'stereotype-check',
    prompt: '“Women make up less than a third of global parliamentary seats mainly because women do not care about politics.”',
    options: ['Verified fact', 'Misleading myth'],
    correctIndex: 1,
    explanation:
      'Survey and civic data show strong political interest among women, yet structural barriers—including campaign financing, caregiving burdens, and online harassment—restrict equal representation.',
    takeaway: 'Low numbers often reflect systemic barriers, not lack of ambition.',
  },
  {
    id: 'q15',
    type: 'true-false',
    prompt: 'True or False: In Indonesia, girls and boys have nearly identical primary school enrollment rates (above 99%).',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation:
      'True. According to BPS Indonesia education statistics, primary enrollment parity is nearly equal—showing that gaps appear later in career tracking, leadership, and labor participation.',
    takeaway: 'Early school access is strong; keeping opportunities equal afterward is the challenge.',
  },
  {
    id: 'q16',
    type: 'stereotype-check',
    prompt: '“Digital safety and anti-harassment rules online only matter for girls.”',
    options: ['True', 'Gender stereotype'],
    correctIndex: 1,
    explanation:
      'Safe, respectful digital spaces benefit everyone. While young women face disproportionate targeted harassment, boys also experience cyberbullying and shaming when they step outside stereotypes.',
    takeaway: 'Respectful digital communities protect every student.',
  },
];

export const BIAS_LAB_QUESTIONS: QuizQuestion[] = [
  ...QUIZ_QUESTIONS,
  ...EXTRA_BIAS_LAB_QUESTIONS,
];

export const BIAS_OF_THE_DAY_LIST: BiasOfTheDayItem[] = [
  {
    id: 'botd-1',
    myth: '“Boys are naturally better at coding and robotics.”',
    reality: 'Early computer programming pioneers—including Ada Lovelace and NASA’s human computers—were women. Confidence follows access and encouragement.',
    source: 'UNESCO Cracking the Code',
  },
  {
    id: 'botd-2',
    myth: '“Assertive girls are bossy, while assertive boys are born leaders.”',
    reality: 'That is a classic language double standard. Clear communication and accountability are leadership qualities regardless of gender.',
    source: 'UN Women Youth Guide',
  },
  {
    id: 'botd-3',
    myth: '“Chores and caregiving are secondary to school or work.”',
    reality: 'Women globally perform 2.5× more unpaid care work—around 16.4 billion hours daily—making shared household duties essential for equal opportunity.',
    source: 'UN Women & ILO, 2024',
  },
  {
    id: 'botd-4',
    myth: '“Gender equality means one group wins and another loses.”',
    reality: 'Equality removes restrictive boxes for everyone—allowing boys to express emotion or pursue care arts, and girls to lead in STEM and politics.',
    source: 'UN SDG 5 Framework',
  },
];

export const VISUAL_NOVEL_SCENARIOS: VisualNovelScenario[] = [
  {
    id: 'vn-osis',
    number: '01',
    title: 'The OSIS Spotlight',
    setting: 'Student Lounge · Election Week',
    teaser: 'Two candidates have identical platforms, yet rumors say “a guy commands more respect.”',
    startNodeId: 'start',
    nodes: {
      start: {
        id: 'start',
        speaker: 'Raka',
        speakerRole: 'Class 11 Rep',
        avatarColor: '#6C4AB6',
        emotion: 'tense',
        narration: 'Lunch break at the student lounge. Posters for Nadia and Arif hang side by side.',
        dialogue:
          'Be honest—Nadia’s campaign plan is sharp, but do you think teachers and athletes will listen to a girl president? Maybe Arif is the safer pick.',
        choices: [
          {
            id: 'c1',
            label: '“Respect comes from follow-through, not gender. Let’s compare both manifestos.”',
            nextNodeId: 'ally-debate',
            toneTag: 'bold-ally',
          },
          {
            id: 'c2',
            label: '“Wait, why wouldn’t they listen to Nadia? Look at how well she ran last semester’s science fair.”',
            nextNodeId: 'bridge-conv',
            toneTag: 'empathetic',
          },
          {
            id: 'c3',
            label: 'Shrug it off: “Maybe let’s just keep Nadia as Vice President or Secretary so everyone’s chill.”',
            nextNodeId: 'habit-end',
            toneTag: 'habit',
          },
        ],
      },
      'ally-debate': {
        id: 'ally-debate',
        speaker: 'Nadia',
        speakerRole: 'Candidate',
        avatarColor: '#FF9F91',
        emotion: 'inspired',
        narration: 'You pull up both candidates’ slides on your tablet. Other students gather around.',
        dialogue:
          'Thanks for bringing up the actual plans! My first proposal is transparent club budgeting—Arif and I actually want to debate the details live.',
        choices: [
          {
            id: 'c4',
            label: 'Offer to moderate a fair 10-minute Q&A so voters judge both candidates equally.',
            nextNodeId: 'ending-culture-shift',
            toneTag: 'bold-ally',
          },
          {
            id: 'c5',
            label: 'Vote fairly yourself and encourage friends to read the slides.',
            nextNodeId: 'ending-quiet-ally',
            toneTag: 'cautious',
          },
        ],
      },
      'bridge-conv': {
        id: 'bridge-conv',
        speaker: 'Raka',
        speakerRole: 'Class 11 Rep',
        avatarColor: '#6C4AB6',
        emotion: 'thoughtful',
        narration: 'Raka pauses, remembering how smoothly the science fair ran under Nadia’s team.',
        dialogue:
          'Okay, fair point—she did organize 18 booths without drama. I guess I just repeated what older alumni used to say.',
        choices: [
          {
            id: 'c6',
            label: 'Invite Raka to co-host an unbiased candidate scorecard for your class chat.',
            nextNodeId: 'ending-culture-shift',
            toneTag: 'bold-ally',
          },
        ],
      },
      'habit-end': {
        id: 'habit-end',
        speaker: 'Narrator',
        speakerRole: 'Reflection',
        avatarColor: '#25212E',
        emotion: 'thoughtful',
        dialogue:
          'The group nods and moves on. Nadia ends up pressured to step down from the top ticket before voting even begins.',
        ending: {
          id: 'vn-osis-habit',
          title: 'The Quiet Detour Ending',
          badgeLabel: 'Pattern: Comfort Over Fairness',
          xpReward: 25,
          consequenceSummary:
            'Keeping the peace in the short term unintentionally steered a qualified female leader into a supporting role.',
          biasTakeaway:
            'Global and Indonesian data show leadership gaps start early when capable girls are nudged into "support" roles.',
        },
      },
      'ending-culture-shift': {
        id: 'ending-culture-shift',
        speaker: 'Sinta',
        speakerRole: 'Election Committee',
        avatarColor: '#CBB8F5',
        emotion: 'inspired',
        dialogue:
          'That Q&A completely changed the vibe! Students are debating real budgets and mental health spaces instead of stereotypes.',
        ending: {
          id: 'vn-osis-shift',
          title: 'Culture Shift Ending',
          badgeLabel: 'Pattern: Merit & Fair Platform',
          xpReward: 50,
          consequenceSummary:
            'Your class evaluated both candidates on vision, preparation, and accountability—raising voter turnout across grades.',
          biasTakeaway:
            'Structured, transparent comparisons are one of the fastest ways to neutralize unconscious leadership bias.',
        },
      },
      'ending-quiet-ally': {
        id: 'ending-quiet-ally',
        speaker: 'Nadia',
        speakerRole: 'Candidate',
        avatarColor: '#FF9F91',
        emotion: 'confident',
        dialogue:
          'Having someone back up policy talk really helped. Even a couple of undecided students asked real questions afterward.',
        ending: {
          id: 'vn-osis-quiet',
          title: 'Steady Spark Ending',
          badgeLabel: 'Pattern: Personal Integrity',
          xpReward: 35,
          consequenceSummary:
            'You challenged the initial comment and kept your circle focused on real ideas.',
          biasTakeaway:
            'Every fair conversation plants seeds, and pairing it with group action multiplies the ripple effect.',
        },
      },
    },
  },
  {
    id: 'vn-robotics',
    number: '02',
    title: 'Code vs. Canva',
    setting: 'Informatics Lab · Robotics Sprint',
    teaser: 'Teammates automatically hand hardware and Python to the boys while assigning slide formatting to Sinta.',
    startNodeId: 'start',
    nodes: {
      start: {
        id: 'start',
        speaker: 'Bima',
        speakerRole: 'Lab Teammate',
        avatarColor: '#6C4AB6',
        emotion: 'confident',
        narration: 'Microcontrollers and jumper wires sit on the workbench with 45 minutes left.',
        dialogue:
          'Alright, me and Dimas will wire the Arduino and write the Python script. Sinta, you’re super good at aesthetics—can you make the Canva slides look pretty?',
        choices: [
          {
            id: 'r1',
            label: '“Wait—let’s ask Sinta which part she wants first. Everyone should touch the code.”',
            nextNodeId: 'sinta-speaks',
            toneTag: 'bold-ally',
          },
          {
            id: 'r2',
            label: '“Let’s pair up: two build sensor A + slides, two build sensor B + docs.”',
            nextNodeId: 'pair-plan',
            toneTag: 'empathetic',
          },
          {
            id: 'r3',
            label: 'Stay quiet and start coding so the group finishes faster.',
            nextNodeId: 'rush-ending',
            toneTag: 'habit',
          },
        ],
      },
      'sinta-speaks': {
        id: 'sinta-speaks',
        speaker: 'Sinta',
        speakerRole: 'Teammate',
        avatarColor: '#FF9F91',
        emotion: 'inspired',
        narration: 'Sinta looks relieved and pulls out her notebook filled with state-machine diagrams.',
        dialogue:
          'Actually, I’ve been practicing sensor calibration logic all week! Let’s split the code modules so we all learn.',
        choices: [
          {
            id: 'r4',
            label: 'Hand over the main board and debug the threshold loop side-by-side.',
            nextNodeId: 'ending-full-stack',
            toneTag: 'bold-ally',
          },
        ],
      },
      'pair-plan': {
        id: 'pair-plan',
        speaker: 'Bima',
        speakerRole: 'Lab Teammate',
        avatarColor: '#6C4AB6',
        emotion: 'thoughtful',
        dialogue:
          'Oh, pairing actually makes sense—that way if the teacher quizzes any of us during demo day, nobody gets stuck.',
        choices: [
          {
            id: 'r5',
            label: 'Set a 20-minute timer and rotate roles halfway.',
            nextNodeId: 'ending-full-stack',
            toneTag: 'bold-ally',
          },
        ],
      },
      'rush-ending': {
        id: 'rush-ending',
        speaker: 'Narrator',
        speakerRole: 'Reflection',
        avatarColor: '#25212E',
        emotion: 'tense',
        dialogue:
          'The prototype compiles, but during Q&A the teacher asks Sinta how the sensor loop works—and she never got a chance to see the code.',
        ending: {
          id: 'vn-robotics-rush',
          title: 'The Shortcut Trap Ending',
          badgeLabel: 'Pattern: Speed Over Inclusion',
          xpReward: 25,
          consequenceSummary:
            'Defaulting to stereotypical roles felt faster, yet blocked a teammate from hands-on STEM experience.',
          biasTakeaway:
            'Women represent 31.7% of global researchers—closing the gap starts with equal hands-on lab opportunities in school.',
        },
      },
      'ending-full-stack': {
        id: 'ending-full-stack',
        speaker: 'Sinta',
        speakerRole: 'Teammate',
        avatarColor: '#FF9F91',
        emotion: 'inspired',
        dialogue:
          'Best demo yet! We caught a wiring bug together and all four of us nailed the technical Q&A.',
        ending: {
          id: 'vn-robotics-win',
          title: 'Shared Codebase Ending',
          badgeLabel: 'Pattern: Inclusive STEM Team',
          xpReward: 50,
          consequenceSummary:
            'Rotating technical and design ownership built confidence across the whole group and produced a stronger prototype.',
          biasTakeaway:
            'Asking teammates what skills they want to build dismantles silent STEM gatekeeping.',
        },
      },
    },
  },
  {
    id: 'vn-groupchat',
    number: '03',
    title: 'Read Receipt Drama',
    setting: 'Class Group Chat · 8:15 PM',
    teaser: 'Someone drops a sexist meme mocking a classmate’s physics question. Everyone watches who types next.',
    startNodeId: 'start',
    nodes: {
      start: {
        id: 'start',
        speaker: 'Class Chat',
        speakerRole: '42 Members Online',
        avatarColor: '#6C4AB6',
        emotion: 'tense',
        narration: 'Maya asks how to solve Problem 4. A classmate replies with a meme: “Girls’ brains aren’t built for physics.” Three laughing reactions pop up.',
        dialogue:
          'Haha chill Maya, just copy the notes tomorrow lol.',
        choices: [
          {
            id: 'g1',
            label: 'Reply publicly with the Problem 4 breakdown + “Drop the jokes, anyone can crush physics.”',
            nextNodeId: 'public-reset',
            toneTag: 'bold-ally',
          },
          {
            id: 'g2',
            label: 'DM Maya the solution privately and cheer her on, leaving the main chat alone.',
            nextNodeId: 'dm-only',
            toneTag: 'empathetic',
          },
          {
            id: 'g3',
            label: 'Ignore the thread completely—it’s just harmless banter.',
            nextNodeId: 'silence-ending',
            toneTag: 'habit',
          },
        ],
      },
      'public-reset': {
        id: 'public-reset',
        speaker: 'Maya',
        speakerRole: 'Classmate',
        avatarColor: '#FF9F91',
        emotion: 'inspired',
        narration: 'Two other quiet students immediately react with thumbs-up and post their own questions.',
        dialogue:
          'Thank you! That diagram finally made the vector direction click. Does anyone want to review Question 5 too?',
        choices: [
          {
            id: 'g4',
            label: 'Start a mini study thread so everyone feels safe asking questions.',
            nextNodeId: 'ending-safe-chat',
            toneTag: 'bold-ally',
          },
        ],
      },
      'dm-only': {
        id: 'dm-only',
        speaker: 'Maya',
        speakerRole: 'Classmate',
        avatarColor: '#FF9F91',
        emotion: 'thoughtful',
        dialogue:
          'Hey, thanks for messaging me privately. Honestly I felt pretty embarrassed—I don’t think I’ll post in the main group again though.',
        ending: {
          id: 'vn-chat-dm',
          title: 'Private Kindness Ending',
          badgeLabel: 'Pattern: Quiet Support',
          xpReward: 35,
          consequenceSummary:
            'Your DM helped Maya personally, yet the public chat remained uncomfortable for other students.',
          biasTakeaway:
            'Plan International found 58% of young women face online harassment—visible peer support in public spaces helps everyone stay vocal.',
        },
      },
      'silence-ending': {
        id: 'silence-ending',
        speaker: 'Narrator',
        speakerRole: 'Reflection',
        avatarColor: '#25212E',
        emotion: 'tense',
        dialogue:
          'Silence reads as approval in group chats. Over the semester, fewer classmates dare to ask academic questions in the group.',
        ending: {
          id: 'vn-chat-mute',
          title: 'The Muted Mic Ending',
          badgeLabel: 'Pattern: Bystander Hesitation',
          xpReward: 25,
          consequenceSummary:
            'Unchecked "jokes" gradually shrink who feels safe speaking up online.',
          biasTakeaway:
            'Calm, brief boundaries in group chats reset norms fast without starting drama.',
        },
      },
      'ending-safe-chat': {
        id: 'ending-safe-chat',
        speaker: 'Narrator',
        speakerRole: 'Outcome',
        avatarColor: '#6C4AB6',
        emotion: 'inspired',
        dialogue:
          'By answering the question directly and shutting down the stereotype without lecturing, you transformed the chat back into a supportive study space.',
        ending: {
          id: 'vn-chat-safe',
          title: 'Respect Reset Ending',
          badgeLabel: 'Pattern: Digital Allyship',
          xpReward: 50,
          consequenceSummary:
            'Study participation jumped and students started moderating teasing before it escalated.',
          biasTakeaway:
            'Digital safety is a shared responsibility—one calm message breaks the bystander effect.',
        },
      },
    },
  },
  {
    id: 'vn-arts',
    number: '04',
    title: 'Breaking the Box',
    setting: 'Extracurricular Fair · Courtyard',
    teaser: 'Arif wants to join the culinary & care club while Tari wants to join futsal—classmates start teasing both.',
    startNodeId: 'start',
    nodes: {
      start: {
        id: 'start',
        speaker: 'Arif',
        speakerRole: 'Friend',
        avatarColor: '#6C4AB6',
        emotion: 'tense',
        narration: 'Sign-up booths line the courtyard under string lights.',
        dialogue:
          'Look at Tari—she really wants to sign up for futsal, and I want to join culinary arts. Everyone’s making weird comments that we picked the "wrong" tables.',
        choices: [
          {
            id: 'a1',
            label: 'Walk with both of them to sign up and joke back: “Good food and good goals have no gender.”',
            nextNodeId: 'crowd-reacts',
            toneTag: 'bold-ally',
          },
          {
            id: 'a2',
            label: 'Ask Tari and Arif what excited them most about those clubs so they focus on their passion.',
            nextNodeId: 'passion-focus',
            toneTag: 'empathetic',
          },
          {
            id: 'a3',
            label: 'Tell them to pick safer clubs this semester so people stop talking.',
            nextNodeId: 'box-ending',
            toneTag: 'habit',
          },
        ],
      },
      'crowd-reacts': {
        id: 'crowd-reacts',
        speaker: 'Tari',
        speakerRole: 'Friend',
        avatarColor: '#FF9F91',
        emotion: 'inspired',
        dialogue:
          'Honestly having you walk up with us made it way less awkward. Two sophomore girls just asked to sign up for futsal right behind me!',
        ending: {
          id: 'vn-arts-trailblazer',
          title: 'Trailblazer Ripple Ending',
          badgeLabel: 'Pattern: Solidarity in Public',
          xpReward: 50,
          consequenceSummary:
            'Visible friendship gave both students courage—and immediately encouraged younger peers to follow.',
          biasTakeaway:
            'Gender equality frees boys and girls alike to pursue sports, arts, care, and science without shame.',
        },
      },
      'passion-focus': {
        id: 'passion-focus',
        speaker: 'Arif',
        speakerRole: 'Friend',
        avatarColor: '#6C4AB6',
        emotion: 'inspired',
        dialogue:
          'I actually want to learn nutrition and run a cafe someday! You’re right—why let random comments decide my skills?',
        ending: {
          id: 'vn-arts-courage',
          title: 'Own Your Lane Ending',
          badgeLabel: 'Pattern: Supportive Coach',
          xpReward: 40,
          consequenceSummary:
            'Both friends signed up and later teamed up to organize the school sports-day snack booth.',
          biasTakeaway:
            'Reminding peers why they love a skill builds lasting resilience against stereotypes.',
        },
      },
      'box-ending': {
        id: 'box-ending',
        speaker: 'Narrator',
        speakerRole: 'Reflection',
        avatarColor: '#25212E',
        emotion: 'thoughtful',
        dialogue:
          'Both friends walk away from the tables they were excited about, joining clubs they care nothing about just to avoid teasing.',
        ending: {
          id: 'vn-arts-box',
          title: 'Inside the Box Ending',
          badgeLabel: 'Pattern: Peer Pressure',
          xpReward: 25,
          consequenceSummary:
            'Fitting into rigid boxes cost two students a year of discovering genuine talents.',
          biasTakeaway:
            'Every talent—from culinary design to football—belongs to whoever practices it.',
        },
      },
    },
  },
  {
    id: 'vn-home',
    number: '05',
    title: 'Exam Week Balance',
    setting: 'Family Kitchen · Finals Week',
    teaser: 'Two siblings have identical final exams tomorrow, yet chores fall unevenly on one sibling.',
    startNodeId: 'start',
    nodes: {
      start: {
        id: 'start',
        speaker: 'Dina',
        speakerRole: 'Sister',
        avatarColor: '#FF9F91',
        emotion: 'tense',
        narration: 'Physics textbooks sit next to unwashed dishes at 7:00 PM.',
        dialogue:
          'We literally have the exact same math exam at 7 AM, yet Mom told you to go study while I still have to cook dinner and clean up.',
        choices: [
          {
            id: 'h1',
            label: 'Close your notebook for 20 minutes: “Let’s split cooking and dishes right now so we both hit the books by 7:30.”',
            nextNodeId: 'shared-kitchen',
            toneTag: 'bold-ally',
          },
          {
            id: 'h2',
            label: 'Talk kindly with Mom about rotating chore schedules during exam weeks for both kids.',
            nextNodeId: 'family-talk',
            toneTag: 'empathetic',
          },
          {
            id: 'h3',
            label: 'Say “I didn’t make the house rules” and head back to your desk.',
            nextNodeId: 'time-poverty-ending',
            toneTag: 'habit',
          },
        ],
      },
      'shared-kitchen': {
        id: 'shared-kitchen',
        speaker: 'Dina',
        speakerRole: 'Sister',
        avatarColor: '#FF9F91',
        emotion: 'inspired',
        dialogue:
          'Wait—really? Splitting it cut the cleanup time in half. Thanks for not pretending not to notice.',
        ending: {
          id: 'vn-home-equal',
          title: 'Shared Care Ending',
          badgeLabel: 'Pattern: Everyday Fairness',
          xpReward: 50,
          consequenceSummary:
            'Both siblings studied on equal footing, and sharing tasks became a lasting weekly habit.',
          biasTakeaway:
            'UN Women reports women spend 2.5× more hours on unpaid care—fairness at home directly unlocks equal time for study and growth.',
        },
      },
      'family-talk': {
        id: 'family-talk',
        speaker: 'Mom',
        speakerRole: 'Parent',
        avatarColor: '#6C4AB6',
        emotion: 'thoughtful',
        dialogue:
          'Honestly, I didn’t realize how much study time it was taking from Dina. Let’s put a rotating schedule on the fridge.',
        ending: {
          id: 'vn-home-dialogue',
          title: 'New Family Rule Ending',
          badgeLabel: 'Pattern: Respectful Advocacy',
          xpReward: 50,
          consequenceSummary:
            'Constructive family conversation turned an unspoken habit into an explicit fair schedule.',
          biasTakeaway:
            'Many household norms continue simply out of habit until someone gently points out the imbalance.',
        },
      },
      'time-poverty-ending': {
        id: 'time-poverty-ending',
        speaker: 'Narrator',
        speakerRole: 'Reflection',
        avatarColor: '#25212E',
        emotion: 'tense',
        dialogue:
          'You gain an extra hour of sleep while Dina stays up past midnight finishing her math review after chores.',
        ending: {
          id: 'vn-home-gap',
          title: 'The Invisible Load Ending',
          badgeLabel: 'Pattern: Unchecked Privilege',
          xpReward: 25,
          consequenceSummary:
            'Unequal domestic expectations quietly created unequal rest and exam readiness.',
          biasTakeaway:
            'Recognizing "time poverty" helps us share everyday responsibilities fairly.',
        },
      },
    },
  },
];

export const HOT_TAKE_POLLS: HotTakePoll[] = [
  {
    id: 'poll-1',
    statement: '“Boys are judged more harshly than girls when they show vulnerability or cry in public.”',
    topicTag: 'Masculinity & Emotion',
    demoBaselineVotes: { agree: 142, disagree: 38, unsure: 29 },
    verifiedFact:
      'Psychological and youth studies consistently show rigid masculinity norms penalize boys for expressing sadness or seeking help, harming mental health for young men too.',
    factSource: 'UNESCO & UNICEF Youth Mental Health Briefs',
    discussionPrompt: 'How can friend groups make it normal for every student to talk honestly about stress?',
  },
  {
    id: 'poll-2',
    statement: '“Girls in school STEM clubs often feel they have to prove themselves twice as hard to be taken seriously.”',
    topicTag: 'STEM & Confidence',
    demoBaselineVotes: { agree: 168, disagree: 27, unsure: 34 },
    verifiedFact:
      'UNESCO data shows women make up only 31.7% of researchers globally and ~22% of AI professionals, often citing "prove-it-again" bias and lack of peer belonging.',
    factSource: 'UNESCO Science Report & WEF, 2023',
    discussionPrompt: 'What small habit in your science or coding class helps everyone feel equally welcome?',
  },
  {
    id: 'poll-3',
    statement: '“Calling an assertive girl ‘bossy’ while praising an assertive boy as a ‘natural leader’ still happens at school.”',
    topicTag: 'Language Double Standards',
    demoBaselineVotes: { agree: 184, disagree: 19, unsure: 22 },
    verifiedFact:
      'Language bias research shows identical leadership behaviors receive different adjectives based on gender—a pattern starting as early as primary school.',
    factSource: 'UN Women Stereotype Research',
    discussionPrompt: 'Notice the next time someone describes a classmate’s leadership style—would the same word be used for another gender?',
  },
  {
    id: 'poll-4',
    statement: '“Teen social media feeds still push narrow beauty and gender roles more than real diversity.”',
    topicTag: 'Media & Algorithms',
    demoBaselineVotes: { agree: 196, disagree: 14, unsure: 18 },
    verifiedFact:
      'Global Media Monitoring Project (2020) found women represented only ~25% of news subjects, while Plan International (2020) documented widespread appearance-based online harassment.',
    factSource: 'GMMP & Plan International, 2020',
    discussionPrompt: 'Which creators or accounts in your feed challenge stereotypes in a positive way?',
  },
  {
    id: 'poll-5',
    statement: '“Quota policies like Indonesia’s 30% female legislative candidate rule are still necessary to speed up equal representation.”',
    topicTag: 'Indonesia & Policy',
    demoBaselineVotes: { agree: 128, disagree: 44, unsure: 57 },
    verifiedFact:
      'In Indonesia’s 2024–2029 DPR RI election, women won 21.9% of seats (127 of 580), up from 20.8%, showing steady progress yet still short of 30%.',
    factSource: 'KPU RI & BPS Statistik Politik, 2024',
    discussionPrompt: 'What helps qualified young women run for leadership in student councils and civic forums?',
  },
];

export const FLIP_SCRIPT_PROMPTS: FlipScriptPrompt[] = [
  {
    id: 'flip-1',
    category: 'Leadership',
    biasedStatement: '“She’s way too emotional to be Student Council President.”',
    hint: 'Focus on empathy, preparation, and leadership skills belonging to any gender.',
    sampleRewrite: '“Caring deeply about students and listening well make someone a thoughtful leader—anyone can lead effectively.”',
    avoidTerms: ['too emotional', 'girls are emotional', 'cant lead', "can't lead", 'weak'],
    recommendedConcepts: ['anyone', 'everyone', 'skill', 'empathy', 'fair', 'capable', 'leader', 'all'],
  },
  {
    id: 'flip-2',
    category: 'STEM & Tech',
    biasedStatement: '“Girls only join robotics to make the slides look pretty.”',
    hint: 'Highlight equal curiosity, technical ability, and shared team roles.',
    sampleRewrite: '“Everyone on the robotics team can code, build hardware, and design great presentations.”',
    avoidTerms: ['only girls', 'only boys', 'just slides', 'bad at coding'],
    recommendedConcepts: ['everyone', 'anyone', 'all', 'code', 'build', 'skill', 'equal', 'learn'],
  },
  {
    id: 'flip-3',
    category: 'Career & Interests',
    biasedStatement: '“Boys shouldn’t study nursing, fashion, or culinary arts—that’s women’s work.”',
    hint: 'Affirm that care, creativity, and craftsmanship belong to anyone with passion.',
    sampleRewrite: '“Caregiving, design, and culinary arts take dedication and talent—anyone can thrive in these fields.”',
    avoidTerms: ["women's work", 'womens work', "shouldn't", 'weird for boys'],
    recommendedConcepts: ['anyone', 'everyone', 'talent', 'passion', 'skill', 'respect', 'all'],
  },
  {
    id: 'flip-4',
    category: 'Emotions & Mental Health',
    biasedStatement: '“Man up! Real boys don’t cry or ask for help.”',
    hint: 'Normalize emotional honesty and mutual support for every person.',
    sampleRewrite: '“Expressing how you feel and asking for support takes real courage for anyone.”',
    avoidTerms: ['man up', "don't cry", 'weak', 'not a real boy'],
    recommendedConcepts: ['anyone', 'everyone', 'human', 'courage', 'healthy', 'support', 'okay', 'normal'],
  },
  {
    id: 'flip-5',
    category: 'Home & Chores',
    biasedStatement: '“Cooking and cleaning up after dinner are a daughter’s responsibility.”',
    hint: 'Frame life skills and household care as shared responsibilities for everyone.',
    sampleRewrite: '“Cooking and keeping a home tidy are essential life skills shared fairly by everyone in the family.”',
    avoidTerms: ['daughter only', "girl's job", 'girls job', "women's duty"],
    recommendedConcepts: ['everyone', 'shared', 'fair', 'life skill', 'family', 'all', 'together'],
  },
  {
    id: 'flip-6',
    category: 'Sports & Athletics',
    biasedStatement: '“Nobody watches girls’ futsal anyway, so they don’t need equal field time.”',
    hint: 'Emphasize equal visibility, fair investment, and respect for all athletes.',
    sampleRewrite: '“Every athlete deserves equal field time, coaching, and promotion so fans can cheer for all teams.”',
    avoidTerms: ['nobody watches', 'not real sports', 'less important'],
    recommendedConcepts: ['equal', 'every', 'all', 'athlete', 'fair', 'deserve', 'support'],
  },
];

export const HERSTORY_FIGURES: HerstoryFigure[] = [
  {
    id: 'hs-kartini',
    name: 'R.A. Kartini',
    era: '1879–1904',
    yearSort: 1879,
    country: 'Indonesia',
    category: 'Education',
    headline: 'Pioneer of girls’ education and intellectual freedom in Indonesia',
    quote: '“Through darkness comes light.” (Habis Gelap Terbitlah Terang)',
    biography:
      'Born in Jepara, Raden Adjeng Kartini advocated passionately through letters and essays for Javanese girls’ right to schooling, literacy, and self-determination at a time when young women were expected to stay secluded at home.',
    impactHighlight: 'Founded a school for girls in 1903 and inspired Indonesia’s national Kartini Day education movement.',
    source: 'National Library of Indonesia & UNESCO Memory of the World',
    cardColor: 'cream',
    portraitUrl: '/src/assets/images/herstory_civic_leader_1796280338374.jpg',
  },
  {
    id: 'hs-katherine',
    name: 'Katherine Johnson',
    era: '1918–2020',
    yearSort: 1918,
    country: 'United States',
    category: 'STEM',
    headline: 'NASA mathematician whose orbital calculations sent Apollo 11 to the Moon',
    quote: '“Girls are capable of doing everything men are capable of doing.”',
    biography:
      'Working as a human computer at NASA during segregation, Katherine Johnson calculated critical launch trajectories for Project Mercury and the Apollo 11 Moon landing—with John Glenn famously insisting she personally verify the electronic computer’s numbers.',
    impactHighlight: 'Awarded the Presidential Medal of Freedom for foundational spaceflight mathematics.',
    source: 'NASA History Division',
    cardColor: 'violet',
    portraitUrl: '/src/assets/images/herstory_stem_pioneer_1796280338412.jpg',
  },
  {
    id: 'hs-utarini',
    name: 'Prof. Adi Utarini',
    era: '1965–Present',
    yearSort: 1965,
    country: 'Indonesia',
    category: 'STEM',
    headline: 'Indonesian public health scientist named among Nature’s 10 people who shaped science',
    quote: '“Good science directly protects the everyday lives of communities.”',
    biography:
      'Professor of Public Health at Universitas Gadjah Mada (UGM), Adi Utarini led pioneering Wolbachia mosquito research trials in Yogyakarta that dramatically lowered dengue fever transmission.',
    impactHighlight: 'Reduced dengue incidence by 77% in randomized Yogyakarta trial zones (NEJM, 2021).',
    source: 'Nature Top 10 (2020) & New England Journal of Medicine (2021)',
    cardColor: 'lilac',
  },
  {
    id: 'hs-greysia',
    name: 'Greysia Polii',
    era: '1987–Present',
    yearSort: 1987,
    country: 'Indonesia',
    category: 'Sports',
    headline: 'Olympic Gold Medalist & Chair of the BWF Athletes’ Commission',
    quote: '“Never give up on your dream—even when others think your time has passed.”',
    biography:
      'Alongside partner Apriyani Rahayu, Greysia Polii won historic Olympic gold in women’s doubles badminton at Tokyo 2020, becoming a symbol of resilience and mentorship for young Indonesian athletes.',
    impactHighlight: 'First Indonesian women’s doubles pair to win Olympic gold; active advocate for athlete welfare.',
    source: 'International Olympic Committee & BWF',
    cardColor: 'coral',
  },
  {
    id: 'hs-srimulyani',
    name: 'Sri Mulyani Indrawati',
    era: '1962–Present',
    yearSort: 1962,
    country: 'Indonesia',
    category: 'Business',
    headline: 'Economist, World Bank Managing Director & Minister of Finance',
    quote: '“Investing in education and equal opportunity is the smartest economic policy.”',
    biography:
      'Serving as Managing Director of the World Bank and Indonesia’s Minister of Finance across multiple administrations, Sri Mulyani championed fiscal transparency, MSME resilience, and gender-responsive public budgeting.',
    impactHighlight: 'Named Best Minister in the World (World Government Summit) and advocate for women entrepreneurs.',
    source: 'World Bank & Ministry of Finance RI',
    cardColor: 'cream',
  },
  {
    id: 'hs-ada',
    name: 'Ada Lovelace',
    era: '1815–1852',
    yearSort: 1815,
    country: 'United Kingdom',
    category: 'STEM',
    headline: 'Wrote the first published algorithm for a computing machine',
    quote: '“Imagination is the discovering faculty, pre-eminently.”',
    biography:
      'Collaborating with Charles Babbage on the Analytical Engine, Ada Lovelace envisioned that computers could manipulate symbols, music, and logic—not just arithmetic—authoring the earliest computer program in 1843.',
    impactHighlight: 'Recognized globally as a foundational pioneer of computer science.',
    source: 'Science Museum UK & IEEE',
    cardColor: 'lilac',
  },
  {
    id: 'hs-malala',
    name: 'Malala Yousafzai',
    era: '1997–Present',
    yearSort: 1997,
    country: 'Pakistan / Global',
    category: 'Politics',
    headline: 'Youngest Nobel Peace Prize laureate fighting for every girl’s right to school',
    quote: '“One child, one teacher, one book, one pen can change the world.”',
    biography:
      'Starting as a teenage blogger advocating for girls’ secondary education in Swat Valley, Malala co-founded the Malala Fund to support local education champions worldwide.',
    impactHighlight: 'Awarded the 2014 Nobel Peace Prize at age 17; UN Messenger of Peace.',
    source: 'NobelPrize.org & UN Messenger of Peace',
    cardColor: 'coral',
  },
  {
    id: 'hs-frida',
    name: 'Frida Kahlo',
    era: '1907–1954',
    yearSort: 1907,
    country: 'Mexico',
    category: 'Arts',
    headline: 'Iconic painter turning personal truth, heritage, and disability into bold art',
    quote: '“Feet, what do I need you for when I have wings to fly?”',
    biography:
      'Surviving polio and a severe bus accident, Frida Kahlo forged an uncompromising artistic voice celebrating Mexican folk culture, honesty about pain, and female creative autonomy.',
    impactHighlight: 'Became the first 20th-century Mexican artist acquired by the Louvre.',
    source: 'Museo Frida Kahlo & Tate Modern',
    cardColor: 'cream',
  },
  {
    id: 'hs-tri',
    name: 'Tri Rismaharini',
    era: '1961–Present',
    yearSort: 1961,
    country: 'Indonesia',
    category: 'Politics',
    headline: 'Urban planner and two-term Mayor transforming public parks & civic spaces',
    quote: '“Public spaces belong to every citizen safely and equally.”',
    biography:
      'Trained in architecture and urban development at ITS, Tri Rismaharini served as Mayor of Surabaya and later Minister of Social Affairs, prioritizing green public parks, youth libraries, and inclusive urban access.',
    impactHighlight: 'Awarded UN-Habitat Scroll of Honour recognition for Surabaya civic transformation.',
    source: 'World Mayor / UN-Habitat',
    cardColor: 'violet',
  },
  {
    id: 'hs-whitney',
    name: 'Melati & Isabel Wijsen',
    era: 'Youth Leaders',
    yearSort: 2000,
    country: 'Indonesia',
    category: 'Business',
    headline: 'Bali-raised teen founders of Bye Bye Plastic Bags & YOUTHTOPIA',
    quote: '“Kids are only 25% of the population, yet we are 100% of the future.”',
    biography:
      'Starting at ages 10 and 12 in Bali, Melati and Isabel mobilized thousands of students, built youth leadership ecosystems through YOUTHTOPIA, and helped inspire Bali’s single-use plastic ban.',
    impactHighlight: 'Spoke at the UN and empowered young changemakers across 100+ countries.',
    source: 'UN Environment & YOUTHTOPIA',
    cardColor: 'lilac',
  },
];

export const EQUALIZE_QUESTS: EqualizeQuest[] = [
  {
    id: 'quest-daily-quiz',
    cadence: 'Daily',
    title: 'Complete today’s 5-question Bias Lab sprint',
    description: 'Run the Daily Challenge mode inside The Bias Lab to sharpen your stereotype radar.',
    xpReward: 40,
    targetPage: 'bias-lab',
    category: 'Quiz',
  },
  {
    id: 'quest-daily-hottake',
    cadence: 'Daily',
    title: 'Vote on 2 polls in the Hot Take Wall',
    description: 'Share your honest stance on two debates and read the verified evidence card.',
    xpReward: 25,
    targetPage: 'hot-takes',
    category: 'Community',
  },
  {
    id: 'quest-daily-flip',
    cadence: 'Daily',
    title: 'Rewrite 1 biased statement in Flip the Script',
    description: 'Transform an everyday stereotype into empowering, inclusive language.',
    xpReward: 30,
    targetPage: 'flip-script',
    category: 'Action',
  },
  {
    id: 'quest-weekly-vn',
    cadence: 'Weekly',
    title: 'Unlock 3 endings in Reality.exe',
    description: 'Explore branching choices in the visual novel and discover different outcomes.',
    xpReward: 75,
    targetPage: 'reality-exe',
    category: 'Story',
  },
  {
    id: 'quest-weekly-herstory',
    cadence: 'Weekly',
    title: 'Save 3 icons in the Herstory Archive',
    description: 'Read biographies across STEM, Sports, Politics, or Arts and bookmark your favorites.',
    xpReward: 45,
    targetPage: 'herstory',
    category: 'Archive',
  },
  {
    id: 'quest-weekly-simulator',
    cadence: 'Weekly',
    title: 'Run a full Equality Simulator build',
    description: 'Make all 6 school & policy decisions and review your final simulation score.',
    xpReward: 60,
    targetPage: 'simulator',
    category: 'Action',
  },
  {
    id: 'quest-weekly-movement',
    cadence: 'Weekly',
    title: 'Post a campaign idea on The Movement Board',
    description: 'Contribute one practical suggestion for making your school fairer and more inclusive.',
    xpReward: 50,
    targetPage: 'movement',
    category: 'Community',
  },
  {
    id: 'quest-weekly-realworld',
    cadence: 'Weekly',
    title: 'Real-world mission: Rotate roles in a school group project',
    description: 'In class this week, make sure teammates choose roles by curiosity rather than gender.',
    xpReward: 65,
    category: 'Action',
  },
];

export const SIMULATOR_DECISIONS: SimulatorDecision[] = [
  {
    id: 'sim-1',
    domain: 'Education',
    title: '01. STEM & Coding Lab Policy',
    scenario: 'Your high school is redesigning its Informatics and Robotics elective.',
    options: [
      {
        id: 'sim-1a',
        label: 'Make beginner coding mandatory for all 10th graders + run peer mentorship pairs.',
        delta: { inclusion: 14, leadershipParity: 6, stemOpportunity: 22, wellbeing: 8 },
        outcomeNote: 'Simulated effect: Removing intimidation at entry unlocks broad STEM participation.',
        sdgConnection: 'SDG 5.b — Enhancing use of enabling technology for empowerment',
      },
      {
        id: 'sim-1b',
        label: 'Keep robotics an optional competition-only club for experienced coders.',
        delta: { inclusion: -4, leadershipParity: 0, stemOpportunity: -8, wellbeing: 0 },
        outcomeNote: 'Simulated effect: Prior experience gaps persist and fewer newcomers try coding.',
        sdgConnection: 'Highlight: Equal access requires welcoming beginner pathways.',
      },
    ],
  },
  {
    id: 'sim-2',
    domain: 'Leadership',
    title: '02. OSIS & Club Leadership Structure',
    scenario: 'Historically, boys always run for President while girls take Secretary roles.',
    options: [
      {
        id: 'sim-2a',
        label: 'Introduce blind manifesto reviews, leadership workshops for all genders, and co-chair models.',
        delta: { inclusion: 12, leadershipParity: 24, stemOpportunity: 4, wellbeing: 10 },
        outcomeNote: 'Simulated effect: Diverse candidates step forward and voters focus on policy.',
        sdgConnection: 'SDG 5.5 — Equal opportunities for leadership at all levels',
      },
      {
        id: 'sim-2b',
        label: 'Leave traditions untouched and rely only on informal alumni endorsements.',
        delta: { inclusion: -6, leadershipParity: -12, stemOpportunity: 0, wellbeing: -4 },
        outcomeNote: 'Simulated effect: Old cliques keep repeating the same narrow leadership pattern.',
        sdgConnection: 'Highlight: Informal norms often gatekeep leadership.',
      },
    ],
  },
  {
    id: 'sim-3',
    domain: 'Opportunities',
    title: '03. Athletics & Extracurricular Budget',
    scenario: 'The school annual festival budget needs allocation across divisions.',
    options: [
      {
        id: 'sim-3a',
        label: 'Guarantee equal prime-time slots, coaching support, and media coverage across all divisions.',
        delta: { inclusion: 15, leadershipParity: 10, stemOpportunity: 2, wellbeing: 16 },
        outcomeNote: 'Simulated effect: Audience turnout rises evenly when every division is promoted.',
        sdgConnection: 'SDG 5.1 — Ending discrimination in public and school opportunities',
      },
      {
        id: 'sim-3b',
        label: 'Allocate 80% to last year’s highest-attendance boys’ tournament.',
        delta: { inclusion: -10, leadershipParity: -6, stemOpportunity: 0, wellbeing: -8 },
        outcomeNote: 'Simulated effect: Under-funded teams lose visibility and feel sidelined.',
        sdgConnection: 'Highlight: Unequal investment reinforces unequal turnout.',
      },
    ],
  },
  {
    id: 'sim-4',
    domain: 'Inclusion',
    title: '04. Digital Safety & Anti-Bullying Protocol',
    scenario: 'Students report mean memes and appearance shaming in class group chats.',
    options: [
      {
        id: 'sim-4a',
        label: 'Adopt a clear student-led digital respect charter + confidential reporting via TPPK.',
        delta: { inclusion: 18, leadershipParity: 8, stemOpportunity: 4, wellbeing: 20 },
        outcomeNote: 'Simulated effect: Students feel safer speaking up in class discussions and online.',
        sdgConnection: 'SDG 5.2 — Eliminating harassment and violence in physical and digital spaces',
      },
      {
        id: 'sim-4b',
        label: 'Dismiss comments as normal teenage teasing unless someone complains formally.',
        delta: { inclusion: -12, leadershipParity: -4, stemOpportunity: -4, wellbeing: -16 },
        outcomeNote: 'Simulated effect: Quiet students withdraw from class chats and clubs.',
        sdgConnection: 'Highlight: Clear prevention protects student confidence.',
      },
    ],
  },
  {
    id: 'sim-5',
    domain: 'Education',
    title: '05. Practical Life Skills Curriculum',
    scenario: 'School updates its homeroom and practical skills workshops.',
    options: [
      {
        id: 'sim-5a',
        label: 'Teach cooking, budgeting, first aid, and basic electronics repair to all students together.',
        delta: { inclusion: 14, leadershipParity: 8, stemOpportunity: 10, wellbeing: 14 },
        outcomeNote: 'Simulated effect: All students graduate ready for independent adulthood and shared care.',
        sdgConnection: 'SDG 5.4 — Valuing and sharing unpaid care and domestic responsibilities',
      },
      {
        id: 'sim-5b',
        label: 'Split workshops into "boys’ workshop" and "girls’ home economics."',
        delta: { inclusion: -8, leadershipParity: -6, stemOpportunity: -8, wellbeing: -4 },
        outcomeNote: 'Simulated effect: Outdated gendered tracking limits curiosity on both sides.',
        sdgConnection: 'Highlight: Every student deserves full practical life skills.',
      },
    ],
  },
  {
    id: 'sim-6',
    domain: 'Inclusion',
    title: '06. Career Day Speaker Lineup',
    scenario: 'Counselors are inviting alumni back for Career Day.',
    options: [
      {
        id: 'sim-6a',
        label: 'Showcase women engineers, male nurses/educators, and diverse creative founders.',
        delta: { inclusion: 16, leadershipParity: 14, stemOpportunity: 16, wellbeing: 12 },
        outcomeNote: 'Simulated effect: Students see role models breaking stereotypes in every direction.',
        sdgConnection: 'SDG 5.c — Policies and cultural shifts for broad gender equality',
      },
      {
        id: 'sim-6b',
        label: 'Invite only the same traditional corporate alumni panel as prior years.',
        delta: { inclusion: -4, leadershipParity: -6, stemOpportunity: -4, wellbeing: 0 },
        outcomeNote: 'Simulated effect: Students struggle to picture themselves outside narrow norms.',
        sdgConnection: 'Highlight: Representation broadens student ambition.',
      },
    ],
  },
];

export const UPGRADED_BADGES: AchievementBadge[] = [
  {
    id: 'badge-bias-buster',
    title: 'Bias Buster',
    description: 'Score 80%+ on a Bias Lab run.',
    criteriaText: '80%+ quiz score',
    iconName: 'brain',
  },
  {
    id: 'badge-streak-hero',
    title: 'Combo Striker',
    description: 'Hit a 5+ correct answer combo streak in The Bias Lab.',
    criteriaText: '5+ answer combo',
    iconName: 'flame',
  },
  {
    id: 'badge-story-weaver',
    title: 'Story Weaver',
    description: 'Unlock 3 different endings in Reality.exe.',
    criteriaText: '3+ visual novel endings',
    iconName: 'scale',
  },
  {
    id: 'badge-script-flipper',
    title: 'Script Flipper',
    description: 'Rewrite at least 3 stereotypes in Flip the Script.',
    criteriaText: '3+ rewrites',
    iconName: 'sparkles',
  },
  {
    id: 'badge-herstory-curator',
    title: 'Archive Curator',
    description: 'Bookmark 3 inspiring figures in Herstory Archive.',
    criteriaText: '3+ saved cards',
    iconName: 'compass',
  },
  {
    id: 'badge-movement-voice',
    title: 'Movement Maker',
    description: 'Share a campaign idea on The Movement Board.',
    criteriaText: '1+ idea posted',
    iconName: 'megaphone',
  },
  {
    id: 'badge-sim-architect',
    title: 'Campus Architect',
    description: 'Complete a full Equality Simulator run.',
    criteriaText: '6/6 sim decisions',
    iconName: 'award',
  },
  {
    id: 'badge-easter-egg',
    title: 'Secret Spark',
    description: 'Discovered the hidden EQUALIZE Easter egg!',
    criteriaText: 'Hidden secret found',
    iconName: 'star',
  },
];

export const MOVEMENT_CAMPAIGN_TEMPLATES: {
  title: string;
  category: MovementIdea['category'];
  idea: string;
}[] = [
  {
    title: 'Role-Swap Project Charter',
    category: 'Classroom & Learning',
    idea: 'Start every group project with a 2-minute role rotation check so all members build both coding/technical and presentation skills.',
  },
  {
    title: 'Equal Sports & Arts Board',
    category: 'Awareness Campaigns',
    idea: 'Dedicate equal bulletin board space and Instagram carousel posts to girls’ and boys’ sports, debate, and STEM teams.',
  },
  {
    title: 'Respectful Group Chat Pact',
    category: 'Respect & Anti-Bullying',
    idea: 'Adopt a class-wide agreement against gendered memes and teasing in study chats so every classmate feels safe asking questions.',
  },
];

export const SAMPLE_MOVEMENT_IDEAS: MovementIdea[] = [
  {
    id: 'mov-sample-1',
    title: 'Rotating Group Roles Rule',
    displayName: 'Grade 11 Rep (Demo Sample)',
    category: 'Classroom & Learning',
    idea: 'Make it a class norm that everyone takes turns coding, prototyping, and presenting—never defaulting tasks by gender.',
    createdAt: '2026-02-11T09:00:00.000Z',
    demoUpvotes: 24,
    isSample: true,
  },
  {
    id: 'mov-sample-2',
    title: 'OSIS Blind Manifesto Showcase',
    displayName: 'Student Council Crew (Demo Sample)',
    category: 'School Clubs & Leadership',
    idea: 'Display candidate action plans anonymously during week one of elections so students judge ideas before identities.',
    createdAt: '2026-02-14T13:20:00.000Z',
    demoUpvotes: 31,
    isSample: true,
  },
  {
    id: 'mov-sample-3',
    title: 'Herstory Hallway Zine',
    displayName: 'Art & Media Club (Demo Sample)',
    category: 'Awareness Campaigns',
    idea: 'Print monthly mini-zines profiling Indonesian women scientists, athletes, and educators to display near the library.',
    createdAt: '2026-02-18T15:45:00.000Z',
    demoUpvotes: 19,
    isSample: true,
  },
];

export const AVATAR_OPTIONS: {
  id: NonGenderedAvatarId;
  label: string;
  bg: string;
  accent: string;
}[] = [
  { id: 'prism', label: 'Prism', bg: '#6C4AB6', accent: '#FFF4D6' },
  { id: 'sunburst', label: 'Sunburst', bg: '#FF9F91', accent: '#25212E' },
  { id: 'orbit', label: 'Orbit', bg: '#CBB8F5', accent: '#25212E' },
  { id: 'sprout', label: 'Sprout', bg: '#25212E', accent: '#CBB8F5' },
  { id: 'wave', label: 'Wave', bg: '#F2B85B', accent: '#25212E' },
  { id: 'spark', label: 'Spark', bg: '#6C4AB6', accent: '#FF9F91' },
];

export const ONBOARDING_INTERESTS = [
  'STEM & Tech',
  'School Leadership',
  'Pop Culture & Media',
  'Indonesia & Policy',
  'Sports & Clubs',
  'Creative Activism',
];
