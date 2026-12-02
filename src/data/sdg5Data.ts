import {
  ActionChallenge,
  AchievementBadge,
  KnowledgeCategory,
  KnowledgeTopic,
  QuizQuestion,
  RealityScenario,
  StudentVoiceSubmission,
  VerifiedStat,
} from '../types';

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  'Education & Opportunities',
  'Women Empowerment',
  'Gender-Based Discrimination',
  'Leadership & Representation',
  'Gender Equality in Indonesia',
];

export const VERIFIED_STATS: VerifiedStat[] = [
  {
    id: 'global-parliament',
    value: '26.9%',
    numericValue: 26.9,
    label: 'Women in national parliaments worldwide',
    context: 'Nearly 3 out of 4 parliamentary seats globally are still held by men.',
    source: 'UN Women & IPU (SDG Report)',
    year: '2024',
    region: 'Global',
  },
  {
    id: 'unpaid-care',
    value: '2.5×',
    numericValue: 2.5,
    label: 'More unpaid care & domestic work done by women',
    context: 'Globally, women spend roughly 2.5 times as many hours on unpaid care work as men.',
    source: 'UN Women Gender Snapshot',
    year: '2024',
    region: 'Global',
  },
  {
    id: 'stem-researchers',
    value: '31.7%',
    numericValue: 31.7,
    label: 'Share of scientific researchers who are women',
    context: 'Gender gaps remain wide in engineering, computer science, and AI fields.',
    source: 'UNESCO Science Report / WEF',
    year: '2023',
    region: 'Global',
  },
  {
    id: 'indonesia-dpr',
    value: '21.9%',
    numericValue: 21.9,
    label: 'Women elected to Indonesia DPR RI (2024–2029)',
    context: '127 out of 580 seats — progressing upward, yet still short of the 30% affirmative goal.',
    source: 'KPU RI & BPS Statistik Politik',
    year: '2024',
    region: 'Indonesia',
  },
];

export const COMPARISON_CHART_DATA = [
  {
    metric: 'National Parliament (Global)',
    women: 26.9,
    men: 73.1,
    source: 'UN Women / IPU, 2024',
  },
  {
    metric: 'DPR RI Seats (Indonesia)',
    women: 21.9,
    men: 78.1,
    source: 'KPU RI / BPS, 2024',
  },
  {
    metric: 'Scientific Researchers (Global)',
    women: 31.7,
    men: 68.3,
    source: 'UNESCO, 2023',
  },
  {
    metric: 'Labor Participation (Indonesia)',
    women: 54.5,
    men: 84.3,
    source: 'BPS Sakernas, 2024',
  },
];

export const FEATURED_TOPICS_PREVIEW = [
  {
    id: 'topic-edu-stereotypes',
    number: '01',
    title: 'Gender stereotypes in education',
    summary: 'How subtle classroom expectations steer students toward or away from subjects before they even choose.',
    category: 'Education & Opportunities' as KnowledgeCategory,
  },
  {
    id: 'topic-leadership-student',
    number: '02',
    title: 'Women in leadership',
    summary: 'Why representation in school councils, communities, and parliaments changes which problems get solved.',
    category: 'Leadership & Representation' as KnowledgeCategory,
  },
  {
    id: 'topic-stem-gap',
    number: '03',
    title: 'Gender equality in STEM',
    summary: 'Talent in science, coding, and math has no gender—yet confidence and mentorship gaps persist.',
    category: 'Education & Opportunities' as KnowledgeCategory,
  },
  {
    id: 'topic-unpaid-care',
    number: '04',
    title: 'Unequal household responsibilities',
    summary: 'Unpaid chores and caregiving shape who gets time for study, rest, and leadership.',
    category: 'Women Empowerment' as KnowledgeCategory,
  },
  {
    id: 'topic-discrimination',
    number: '05',
    title: 'Gender-based discrimination',
    summary: 'Recognizing how everyday jokes, double standards, and exclusion affect all students.',
    category: 'Gender-Based Discrimination' as KnowledgeCategory,
  },
];

export const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: 'topic-edu-stereotypes',
    title: 'Gender Stereotypes in Education',
    category: 'Education & Opportunities',
    readTime: '3 min read',
    shortIntro:
      'Gender stereotypes in school often appear as harmless comments—like assuming girls are naturally neat note-takers while boys are natural tinkerers. Over time, these expectations shape confidence and career choices.',
    keyExplanations: [
      'Research in cognitive science consistently shows no innate gender gap in mathematical or reading potential. Differences in test outcomes appear when cultural expectations, encouragement, or access differ.',
      'Stereotype threat happens when students worry about confirming a negative stereotype about their group, which can temporarily hurt performance even when they know the material well.',
      'Fair classrooms ensure all students get equal turns answering complex questions, leading lab experiments, and joining robotics or literature clubs without judgment.',
    ],
    factsAndStats: [
      {
        stat: '129 million girls',
        detail: 'Worldwide, 129 million girls are still out of primary and secondary school due to poverty, safety, and discriminatory norms.',
        source: 'UNICEF Girls’ Education',
        year: '2023',
      },
      {
        stat: '99.7% vs 99.6%',
        detail: 'In Indonesia, net enrollment at primary level is virtually equal, showing strong early access before career-tracking biases appear later.',
        source: 'BPS Statistik Pendidikan Indonesia',
        year: '2023',
      },
    ],
    realWorldExample: {
      title: 'Classroom Task Assignment',
      description:
        'Illustrative example: During a high-school science fair, teachers and peers automatically hand the lab equipment setup to boys and poster design to girls. Switching to rotating roles ensures every student builds both technical and communication skills.',
      isIllustrative: true,
    },
    sources: [
      'UNICEF — Girls’ Education Overview (2023)',
      'UNESCO — Global Education Monitoring Report on Gender (2024)',
      'BPS Indonesia — Statistik Pendidikan (2023)',
    ],
  },
  {
    id: 'topic-stem-gap',
    title: 'Closing the Gender Gap in STEM',
    category: 'Education & Opportunities',
    readTime: '4 min read',
    shortIntro:
      'Science, Technology, Engineering, and Mathematics (STEM) jobs are shaping the future economy—yet women remain underrepresented in engineering, computer science, and research leadership.',
    keyExplanations: [
      'Girls often perform just as strongly as boys in secondary school math and science, yet fewer choose engineering or computer science at university because of missing role models and peer stereotypes.',
      'When tech teams lack diverse perspectives, products—from voice assistants to health apps—can overlook the needs of half the population.',
      'Schools can widen STEM participation by highlighting diverse scientists, creating welcoming coding clubs, and encouraging experimentation without fear of failure.',
    ],
    factsAndStats: [
      {
        stat: '31.7% researchers',
        detail: 'Women represent 31.7% of scientific researchers globally across all disciplines.',
        source: 'UNESCO Science Report',
        year: '2023',
      },
      {
        stat: '22% in AI',
        detail: 'Only around 22% of professionals working in artificial intelligence globally are women.',
        source: 'World Economic Forum Global Gender Gap Report',
        year: '2023',
      },
    ],
    realWorldExample: {
      title: 'Mentorship & Inclusive Coding Clubs',
      description:
        'Programs such as Girls Who Code and Indonesian university outreach initiatives demonstrate that when beginners learn in collaborative, stereotype-free environments, female retention in computer science rises sharply.',
      isIllustrative: false,
    },
    sources: [
      'UNESCO — Cracking the Code & Science Report (2023)',
      'World Economic Forum — Global Gender Gap Report (2023/2024)',
    ],
  },
  {
    id: 'topic-unpaid-care',
    title: 'Unequal Household Responsibilities & Time Poverty',
    category: 'Women Empowerment',
    readTime: '3 min read',
    shortIntro:
      'Equality does not stop at the school gate or office door. Who cooks, cleans, and cares for younger siblings at home directly affects who has time to study, rest, and pursue leadership.',
    keyExplanations: [
      'Unpaid care and domestic work keeps households and communities running, yet it is often treated as "women’s natural duty" rather than shared family responsibility.',
      'For teenage girls in many regions, heavier chore loads can cut into homework time, extracurricular clubs, and sleep compared to male siblings.',
      'Sharing household skills—cooking, laundry, budgeting, and caregiving—equally equips all young people for independent adulthood.',
    ],
    factsAndStats: [
      {
        stat: '2.5× more hours',
        detail: 'Globally, women and girls perform about 2.5 times as much unpaid care and domestic work as men and boys.',
        source: 'UN Women Gender Snapshot',
        year: '2024',
      },
      {
        stat: '16.4 billion hours/day',
        detail: 'Worldwide, 16.4 billion hours are spent on unpaid care work every single day—mostly by women.',
        source: 'International Labour Organization (ILO)',
        year: '2023',
      },
    ],
    realWorldExample: {
      title: 'Exam Week at Home',
      description:
        'Illustrative example: Two siblings both have final exams tomorrow, yet one is expected to prepare dinner and tidy up while the other studies uninterrupted. Creating a rotating family chore schedule protects equal study time.',
      isIllustrative: true,
    },
    sources: [
      'UN Women — Progress on the Sustainable Development Goals: The Gender Snapshot (2024)',
      'ILO — Care Work and Care Jobs for the Future of Decent Work',
    ],
  },
  {
    id: 'topic-economic-empowerment',
    title: 'Economic Opportunity & Equal Pay',
    category: 'Women Empowerment',
    readTime: '4 min read',
    shortIntro:
      'Economic empowerment means having fair access to jobs, equal pay for equal work, financial literacy, and safe working conditions regardless of gender.',
    keyExplanations: [
      'The gender pay gap is driven not only by unequal pay for identical roles, but also by career interruptions for caregiving and undervaluation of female-dominated sectors.',
      'Access to digital banking, entrepreneurship training, and land or property rights dramatically improves economic security for families and communities.',
      'SDG 5 Target 5.a and 5.4 specifically call for recognizing unpaid care and guaranteeing equal rights to economic resources.',
    ],
    factsAndStats: [
      {
        stat: '~20% global pay gap',
        detail: 'On average globally, women earn roughly 20% less than men in formal labor markets.',
        source: 'ILO & UN Women',
        year: '2023',
      },
      {
        stat: '134 years',
        detail: 'At the current rate of change, closing the overall global gender gap is estimated to take 134 years.',
        source: 'World Economic Forum Global Gender Gap Report',
        year: '2024',
      },
    ],
    realWorldExample: {
      title: 'Women-Led MSMEs (UMKM)',
      description:
        'In Indonesia, women own and manage a large share of micro and small enterprises, yet frequently face tighter barriers to formal business credit and digital marketing tools compared to male business owners.',
      isIllustrative: false,
    },
    sources: [
      'World Economic Forum — Global Gender Gap Report (2024)',
      'International Labour Organization — Global Wage Report',
      'Ministry of Women Empowerment and Child Protection (KemenPPPA)',
    ],
  },
  {
    id: 'topic-discrimination',
    title: 'Recognizing Everyday Gender Discrimination',
    category: 'Gender-Based Discrimination',
    readTime: '3 min read',
    shortIntro:
      'Discrimination is not always a written rule. It often shows up as double standards, dismissive jokes, or policing how someone is "supposed" to act based on gender.',
    keyExplanations: [
      'Double standards label identical behavior differently: an assertive boy may be called "decisive," while an assertive girl is called "bossy."',
      'Harmful gender stereotypes also restrict boys—for example, shaming boys who show vulnerability, choose caregiving careers, or enjoy arts and dance.',
      'Recognizing micro-level bias helps students speak up respectfully before exclusion becomes normalized school culture.',
    ],
    factsAndStats: [
      {
        stat: 'Nearly 1 in 3',
        detail: 'Globally, nearly 1 in 3 women have experienced physical or sexual violence in their lifetime, underscoring why prevention and respectful culture must begin early.',
        source: 'World Health Organization (WHO) / UN Women',
        year: '2023',
      },
      {
        stat: '85% online witness',
        detail: 'A global survey of girls and young women across 31 countries found harassment on social media routinely discourages young women from sharing opinions online.',
        source: 'Plan International',
        year: '2020',
      },
    ],
    realWorldExample: {
      title: 'Class Group Chat Teasing',
      description:
        'Illustrative example: A student shares an ambitious opinion in a class chat and is mocked with gendered memes instead of real feedback. Calling out the behavior calmly shifts focus back to ideas rather than identity.',
      isIllustrative: true,
    },
    sources: [
      'WHO & UN Women — Violence Against Women Prevalence Estimates',
      'Plan International — Free to Be Online? (2020)',
    ],
  },
  {
    id: 'topic-safe-digital',
    title: 'Digital Safety & Inclusive Online Spaces',
    category: 'Gender-Based Discrimination',
    readTime: '3 min read',
    shortIntro:
      'High school students spend hours learning and socializing online. Making digital platforms safe and respectful for every student is an essential part of SDG 5 Target 5.b.',
    keyExplanations: [
      'Online gender-based harassment—including non-consensual photo sharing, body-shaming comments, and exclusionary gaming voice chats—pushes many young people to mute their mics or leave spaces.',
      'Bystander action matters online just as much as in hallways: reporting abusive posts, refusing to forward rumors, and backing up targeted peers reduces harm.',
      'Equal digital literacy also means ensuring everyone has safe internet access and confidence in digital creation, not only consumption.',
    ],
    factsAndStats: [
      {
        stat: '58% of young women',
        detail: 'In Plan International’s multi-country youth study, 58% of surveyed girls and young women reported experiencing online harassment on major social platforms.',
        source: 'Plan International',
        year: '2020',
      },
    ],
    realWorldExample: {
      title: 'Gaming & Study Discord Etiquette',
      description:
        'Illustrative example: Establishing clear community rules in school esports or study Discord servers—banning gendered insults and enforcing respectful voice channels—keeps participation open to all students.',
      isIllustrative: true,
    },
    sources: [
      'UN SDG 5 Target 5.b — Technology & Empowerment',
      'Plan International — State of the World’s Girls (2020)',
    ],
  },
  {
    id: 'topic-leadership-student',
    title: 'Women in Leadership & Decision-Making',
    category: 'Leadership & Representation',
    readTime: '4 min read',
    shortIntro:
      'When leadership rooms only reflect half the population, policies and priorities overlook real needs. Representation in student councils, boardrooms, and parliaments leads to fairer decisions.',
    keyExplanations: [
      'Leadership styles vary across individuals, not genders. Collaborative listening and decisive problem-solving are human skills anyone can practice.',
      'At school, girls are frequently steered toward secretary or treasurer roles while boys run for president or chair—creating an early leadership pipeline gap.',
      'SDG 5 Target 5.5 aims to ensure full and effective participation and equal opportunities for leadership at all levels of decision-making.',
    ],
    factsAndStats: [
      {
        stat: '26.9% globally',
        detail: 'Women hold 26.9% of seats in national parliaments worldwide, up slowly from 22.3% in 2015.',
        source: 'UN Women & IPU',
        year: '2024',
      },
      {
        stat: '28.3% management',
        detail: 'Women occupy only 28.3% of managerial positions globally, despite making up nearly 40% of total employment.',
        source: 'United Nations SDG Report',
        year: '2024',
      },
    ],
    realWorldExample: {
      title: 'Rotating Committee Chairs',
      description:
        'Illustrative example: A student organization notices that all committee heads for events and athletics are male while documentation leads are female. Opening transparent applications based on skills creates balanced leadership.',
      isIllustrative: true,
    },
    sources: [
      'United Nations — The Sustainable Development Goals Report (2024)',
      'UN Women — Facts and Figures: Leadership and Political Participation (2024)',
    ],
  },
  {
    id: 'topic-media-representation',
    title: 'Media Stereotypes & Representation',
    category: 'Leadership & Representation',
    readTime: '3 min read',
    shortIntro:
      'Movies, advertisements, textbooks, and social media feeds quietly teach young people who gets to be the hero, the expert, or the caretaker.',
    keyExplanations: [
      'Studies of children’s books, films, and news coverage show men are still quoted more frequently as technical experts while women are disproportionately judged on appearance.',
      'Media literacy allows students to question unbalanced portrayals instead of accepting them as "just how the world works."',
      'Student journalists, school newsletters, and content creators can model balanced representation by interviewing diverse student experts across arts, sports, and sciences.',
    ],
    factsAndStats: [
      {
        stat: '25% news sources',
        detail: 'Global monitoring of news media found women accounted for only about 25% of people seen, heard, or read about in traditional news stories.',
        source: 'Global Media Monitoring Project (GMMP)',
        year: '2020',
      },
    ],
    realWorldExample: {
      title: 'School Magazine Spotlight',
      description:
        'Illustrative example: A high school journalism club audits its past four issues and realizes 80% of featured athletes were boys’ teams. They update editorial guidelines to cover girls’ and boys’ tournaments equally.',
      isIllustrative: true,
    },
    sources: [
      'Global Media Monitoring Project (GMMP) — Who Makes the News? (2020)',
      'UNESCO — Gender Equality in Media Guidelines',
    ],
  },
  {
    id: 'topic-indonesia-progress',
    title: 'Gender Equality Progress & Challenges in Indonesia',
    category: 'Gender Equality in Indonesia',
    readTime: '4 min read',
    shortIntro:
      'Indonesia has made meaningful strides in education parity and women’s public leadership—from historical pioneers like R.A. Kartini to modern leaders—yet workplace and representation gaps remain.',
    keyExplanations: [
      'In education, girls and boys in Indonesia attend school at nearly identical rates, and women make up over half of university enrollments in several fields.',
      'However, female labor force participation remains roughly 30 percentage points lower than male participation, partly due to unpaid family care expectations and formal sector barriers.',
      'Indonesia’s Election Law sets a 30% minimum quota for female legislative candidates to strengthen inclusive governance.',
    ],
    factsAndStats: [
      {
        stat: '21.9% DPR RI seats',
        detail: 'In the 2024–2029 national parliament, women won 127 of 580 seats (21.9%), the highest share in Indonesian legislative history, though still under 30%.',
        source: 'KPU RI & BPS',
        year: '2024',
      },
      {
        stat: '54.5% vs 84.3%',
        detail: 'Indonesia’s female labor force participation rate (TPAK) stood at roughly 54.5%, compared to 84.3% for men.',
        source: 'Badan Pusat Statistik (BPS) Sakernas',
        year: '2024',
      },
      {
        stat: 'Rank 100 / 146',
        detail: 'Indonesia ranked 100th out of 146 countries in the 2024 Global Gender Gap Index, scoring strongly in educational attainment while lagging in political empowerment.',
        source: 'World Economic Forum Global Gender Gap Report',
        year: '2024',
      },
    ],
    realWorldExample: {
      title: 'Youth Voices in OSIS & Regional Forums',
      description:
        'Across Indonesian high schools, student councils (OSIS), Forum Anak Daerah, and community literacy clubs serve as training grounds where young women and men practice shared civic leadership.',
      isIllustrative: false,
    },
    sources: [
      'Badan Pusat Statistik (BPS) — Keadaan Ketenagakerjaan Indonesia (2024)',
      'Komisi Pemilihan Umum (KPU) RI — Rekapitulasi Anggota DPR RI (2024)',
      'World Economic Forum — Global Gender Gap Report (2024)',
    ],
  },
  {
    id: 'topic-indonesia-law',
    title: 'Policies Protecting Youth & Women in Indonesia',
    category: 'Gender Equality in Indonesia',
    readTime: '3 min read',
    shortIntro:
      'Understanding national laws and school policies helps students know their rights and contribute to safer, fairer campuses.',
    keyExplanations: [
      'Indonesia raised the minimum legal age of marriage for both women and men to 19 years old under Law No. 16 of 2019 to help prevent child marriage and protect girls’ schooling.',
      'Law No. 12 of 2022 on Sexual Violence Crimes (UU TPKS) strengthens legal protection, victim support, and accountability.',
      'Indonesia’s Ministry of Education (Kemendikbudristek) Regulation No. 46 of 2023 establishes School Violence Prevention and Handling Teams (TPPK) in every school to keep learning spaces safe.',
    ],
    factsAndStats: [
      {
        stat: 'Age 19 minimum',
        detail: 'Revision of Indonesia’s Marriage Law set the equal minimum marriage age at 19 for both women and men.',
        source: 'UU No. 16 Tahun 2019 (Government of Indonesia)',
        year: '2019',
      },
      {
        stat: '6.92% child marriage',
        detail: 'Indonesia’s child marriage rate (women married before 18) declined to 6.92% in 2023, though regional disparities still require youth awareness.',
        source: 'BPS & KemenPPPA',
        year: '2023',
      },
    ],
    realWorldExample: {
      title: 'School Anti-Violence Teams (TPPK)',
      description:
        'High schools across Indonesia are mandated to maintain clear reporting channels and student awareness programs against bullying, discrimination, and harassment under Permendikbudristek No. 46/2023.',
      isIllustrative: false,
    },
    sources: [
      'BPS & KemenPPPA — Profil Anak Indonesia (2023)',
      'Kemendikbudristek — Permendikbudristek No. 46 Tahun 2023 (PPKSP)',
      'Law No. 12 of 2022 (UU TPKS)',
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'stereotype-check',
    prompt: '“Girls are naturally worse at mathematics than boys.”',
    options: ['Fact', 'Gender stereotype'],
    correctIndex: 1,
    explanation:
      'Mathematical ability is not determined by gender. Large-scale international education studies show girls and boys have equal cognitive potential in math—gaps only emerge where confidence or encouragement differs.',
    takeaway: 'Ability in math grows through practice and support, not gender.',
  },
  {
    id: 'q2',
    type: 'stereotype-check',
    prompt: '“Boys should not cry or talk openly about feeling stressed because it looks weak.”',
    options: ['Fact', 'Gender stereotype'],
    correctIndex: 1,
    explanation:
      'This is a harmful gender stereotype. Emotional expression and asking for help are healthy human skills for everyone, regardless of gender.',
    takeaway: 'Gender equality frees everyone from restrictive expectations.',
  },
  {
    id: 'q3',
    type: 'true-false',
    prompt: 'True or False: Globally, women still spend more than twice as many hours per day on unpaid care and domestic work as men.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation:
      'True. According to UN Women (2024), women perform roughly 2.5 times as much unpaid care and domestic work as men worldwide, reducing time available for education and paid careers.',
    takeaway: 'Sharing chores fairly at home supports equal opportunities outside.',
  },
  {
    id: 'q4',
    type: 'scenario',
    prompt: 'During a robotics club project, everyone automatically hands the coding to the boys and asks the only girl in the group to make the presentation slides.',
    context: 'How would you classify this situation?',
    options: [
      'Fair division of natural strengths',
      'Unconscious gender bias in role assignment',
      'Standard club procedure',
    ],
    correctIndex: 1,
    explanation:
      'Assigning technical vs. design roles based on gender rather than asking individuals what skills they want to practice is unconscious bias. Everyone benefits from rotating technical and communication tasks.',
    takeaway: 'Ask teammates what skills they want to build rather than assuming.',
  },
  {
    id: 'q5',
    type: 'true-false',
    prompt: 'True or False: Women already hold more than 50% of seats in national parliaments worldwide.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation:
      'False. As of 2024, women hold 26.9% of national parliamentary seats globally (UN Women / IPU) and 21.9% in Indonesia’s DPR RI (KPU / BPS, 2024).',
    takeaway: 'Equal political representation remains an unfinished global goal.',
  },
  {
    id: 'q6',
    type: 'stereotype-check',
    prompt: '“Nursing, early childhood education, and culinary arts are careers meant mainly for women.”',
    options: ['Fact', 'Gender stereotype'],
    correctIndex: 1,
    explanation:
      'Care, teaching, and culinary expertise depend on training, empathy, and skill—not gender. Encouraging boys and men into caregiving and creative fields builds a fairer society too.',
    takeaway: 'Every career field belongs to anyone with the interest and dedication.',
  },
  {
    id: 'q7',
    type: 'scenario',
    prompt: 'Two student candidates have identical leadership experience. One student comments, “A boy will command more respect as Student Council President.”',
    context: 'What does this statement reflect?',
    options: [
      'Objective evaluation of leadership',
      'A stereotype equating authority with masculinity',
      'Official election criteria',
    ],
    correctIndex: 1,
    explanation:
      'Effective leadership relies on integrity, listening, vision, and accountability—traits not tied to any gender. Evaluating candidates by gender rather than platform and capability reflects leadership bias.',
    takeaway: 'Judge leaders by their ideas, integrity, and actions.',
  },
  {
    id: 'q8',
    type: 'true-false',
    prompt: 'True or False: Under Indonesian Law No. 16 of 2019, the minimum legal age for marriage is now 19 for both women and men.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation:
      'True. Indonesia amended the Marriage Law in 2019 to raise the minimum marriage age for women from 16 to 19, matching men, to protect adolescents’ education and health.',
    takeaway: 'Legal equality protects young people’s right to finish school.',
  },
  {
    id: 'q9',
    type: 'stereotype-check',
    prompt: '“When a girl speaks firmly in a debate, she is being bossy; when a boy does the same, he is showing leadership.”',
    options: ['Fair observation', 'Gender double standard'],
    correctIndex: 1,
    explanation:
      'This is a classic gender double standard. Judging the exact same assertive communication differently based on a speaker’s gender discourages girls from speaking up.',
    takeaway: 'Evaluate communication by clarity and respect, not the speaker’s gender.',
  },
  {
    id: 'q10',
    type: 'true-false',
    prompt: 'True or False: Globally, women make up nearly half of all scientific researchers.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation:
      'False. According to UNESCO, women account for about 31.7% of scientific researchers globally, with even lower representation in engineering and computer science.',
    takeaway: 'Mentorship and welcoming STEM classrooms help close the research gap.',
  },
  {
    id: 'q11',
    type: 'scenario',
    prompt: 'A male classmate wants to join the school’s traditional dance or theater club, and friends tease him for choosing something “too feminine.”',
    context: 'What is the most accurate perspective?',
    options: [
      'Teasing is harmless because arts clubs are usually for girls',
      'Artistic expression has no gender, and mocking him reinforces rigid stereotypes',
      'He should switch sports to avoid comments',
    ],
    correctIndex: 1,
    explanation:
      'Gender equality protects everyone’s freedom to pursue talents without ridicule. Policing boys out of arts or girls out of sports limits everyone’s potential.',
    takeaway: 'Inclusion means respecting every student’s genuine interests.',
  },
  {
    id: 'q12',
    type: 'true-false',
    prompt: 'True or False: UN Sustainable Development Goal 5 focuses solely on adult workplace laws and does not apply to schools or youth.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation:
      'False. SDG 5 explicitly includes equal access to education, ending discrimination and harmful practices against girls, safe spaces, digital empowerment, and shared domestic responsibilities starting in youth.',
    takeaway: 'Students play a direct role in shaping equal norms every day at school.',
  },
];

export const REALITY_SCENARIOS: RealityScenario[] = [
  {
    id: 'scenario-council',
    number: '01',
    title: 'Student Council Leadership',
    setting: 'High School OSIS / Student Council Election',
    situation:
      'Your school is choosing a new student council president. Two candidates—Nadia and Arif—have equal qualifications and strong campaign plans, but some students in your class say that boys are naturally better leaders and will be taken more seriously by teachers.',
    choices: [
      {
        id: 'sc1-a',
        label: 'Speak up in class and suggest comparing both candidates’ actual campaign plans and track records instead of their gender.',
        pattern: 'active-ally',
        patternLabel: 'Active Ally',
        explanation:
          'You directly redirect the conversation back to merit and qualifications without attacking your classmates personally.',
        consequences:
          'Peers pause to look at the candidates’ proposals. Even students who repeated the stereotype begin discussing real policies like mental health spaces and club funding.',
        biasReflection:
          'Leadership bias often survives simply because no one questions it aloud. Naming fair criteria interrupts automatic assumptions.',
        fairerApproach:
          'Encourage your class to host a short Q&A or read both candidates’ action plans side by side before voting.',
      },
      {
        id: 'sc1-b',
        label: 'Stay quiet during the group conversation, but privately vote for whoever you think has the stronger plan.',
        pattern: 'cautious-observer',
        patternLabel: 'Cautious Observer',
        explanation:
          'Your personal vote remains fair, which protects your own integrity, even though the group comment goes unchallenged.',
        consequences:
          'While your ballot counts equally, undecided classmates who heard the stereotype uncontested might internalize it as the majority view.',
        biasReflection:
          'Choosing silence in group settings is common when we want to avoid awkwardness, yet silence can unintentionally validate biased norms.',
        fairerApproach:
          'If speaking to the whole room feels intimidating, ask a simple curiosity question like, “What specific part of their program makes you say that?”',
      },
      {
        id: 'sc1-c',
        label: 'Suggest a compromise where the boy runs as President and the girl automatically takes the Secretary role.',
        pattern: 'unexamined-habit',
        patternLabel: 'Unexamined Habit',
        explanation:
          'This sounds harmonious on the surface, yet it quietly locks students into traditional gendered roles—authority for boys, administrative support for girls.',
        consequences:
          'Qualified female candidates get steered out of top leadership early, reinforcing the exact pipeline gap seen in adult institutions.',
        biasReflection:
          'Well-meaning “compromises” can still preserve inequality if they assume certain roles fit one gender better than another.',
        fairerApproach:
          'Let every candidate run openly for whichever role matches their vision and let voters decide based on capability.',
      },
      {
        id: 'sc1-d',
        label: 'Talk privately with hesitant friends afterward and share concrete examples of female student leaders who led successful school events.',
        pattern: 'empathetic-mediator',
        patternLabel: 'Empathetic Mediator',
        explanation:
          'One-on-one conversation lowers defensiveness and invites friends to reflect on real evidence from their own school.',
        consequences:
          'Two friends reconsider their assumptions and decide to attend the candidate debate with an open mind.',
        biasReflection:
          'Private dialogue can be a powerful bridge when public confrontation feels risky, especially with close peers.',
        fairerApproach:
          'Pair private conversations with public fairness—such as asking fair questions to all candidates during the school assembly.',
      },
    ],
  },
  {
    id: 'scenario-stem',
    number: '02',
    title: 'Robotics & Coding Group Project',
    setting: 'Grade 11 Informatics / STEM Lab',
    situation:
      'Your four-person group needs to build a working sensor prototype and present it. Without asking, two boys immediately grab the microcontroller and laptops while telling the only girl in the group, “Can you make the Canva slides look pretty and write the report?”',
    choices: [
      {
        id: 'sc2-a',
        label: 'Propose splitting into pairs where everyone writes code for one sensor and contributes equally to documentation.',
        pattern: 'active-ally',
        patternLabel: 'Active Ally',
        explanation:
          'You establish a structured, skill-sharing workflow so no teammate is boxed into stereotypes or excluded from core technical learning.',
        consequences:
          'Everyone learns how the code and hardware actually work, and the final presentation is stronger because the whole team understands the prototype.',
        biasReflection:
          'In STEM classrooms, "efficiency" is often used as an excuse to keep certain students away from tools. Shared practice builds real competence.',
        fairerApproach:
          'Begin every group project with a 2-minute role check: ask each person what skill they want to learn, not just what they already know.',
      },
      {
        id: 'sc2-b',
        label: 'Let it happen because you want the team to finish quickly before the deadline.',
        pattern: 'unexamined-habit',
        patternLabel: 'Unexamined Habit',
        explanation:
          'Prioritizing speed over fairness feels practical in the moment, but it costs a teammate hands-on STEM experience.',
        consequences:
          'Your teammate misses out on debugging practice and may feel less welcome in future engineering or coding electives.',
        biasReflection:
          'Exclusion rarely happens with dramatic speeches; it usually happens quietly when groups default to familiar habits under time pressure.',
        fairerApproach:
          'Even on tight deadlines, assign each person one technical module and one documentation task so learning stays balanced.',
      },
      {
        id: 'sc2-c',
        label: 'Ask your teammate directly in front of the group, “Which part of the prototype or code do you want to build?”',
        pattern: 'empathetic-mediator',
        patternLabel: 'Empathetic Mediator',
        explanation:
          'Handing decision power back to your teammate ensures her voice—not assumptions—decides her role.',
        consequences:
          'She chooses to program the calibration logic while partnering on UI design, shifting the group dynamic respectfully.',
        biasReflection:
          'Asking open questions is one of the simplest ways to interrupt unspoken role assumptions.',
        fairerApproach:
          'Follow up by backing up her choice if anyone tries to override it later in the project.',
      },
    ],
  },
  {
    id: 'scenario-chat',
    number: '03',
    title: 'Jokes in the Class Group Chat',
    setting: 'Class WhatsApp / Messaging Group',
    situation:
      'After a girl in your class raises a thoughtful question about physics homework, someone replies with a meme saying, “Girls’ brains aren’t wired for physics anyway,” followed by laughing emojis from a few others.',
    choices: [
      {
        id: 'sc3-a',
        label: 'Reply calmly with the homework solution and add, “Let’s keep the chat focused on helping each other—anyone can master physics.”',
        pattern: 'active-ally',
        patternLabel: 'Active Ally',
        explanation:
          'You model respectful boundaries without escalating into a flame war, signaling that belittling jokes are not welcome.',
        consequences:
          'The chat shifts back to study questions, and the student who asked feels supported rather than embarrassed to ask again.',
        biasReflection:
          '“It was just a joke” is one of the most common ways stereotypes stay normalized. Calm boundary-setting resets the tone.',
        fairerApproach:
          'Keep your response brief, matter-of-fact, and supportive of the person who spoke up.',
      },
      {
        id: 'sc3-b',
        label: 'Ignore the meme in the main chat, but send a supportive direct message to your classmate privately.',
        pattern: 'empathetic-mediator',
        patternLabel: 'Empathetic Mediator',
        explanation:
          'Private support helps your classmate feel less isolated, even though the group norm in the chat remains unchanged.',
        consequences:
          'Your classmate appreciates knowing someone cares, though she may still hesitate before posting in the main group next time.',
        biasReflection:
          'Private kindness matters deeply, and pairing it with a brief public cue creates an even safer learning space.',
        fairerApproach:
          'Even reacting thoughtfully or answering her physics question publicly shows the group that her question deserves respect.',
      },
      {
        id: 'sc3-c',
        label: 'Send a laughing emoji too so you don’t seem overly serious to your friends.',
        pattern: 'unexamined-habit',
        patternLabel: 'Unexamined Habit',
        explanation:
          'Going along with the crowd avoids social friction for you, yet amplifies the sting for the student targeted by the joke.',
        consequences:
          'Over time, fewer students feel safe asking questions in the chat, hurting everyone’s collaborative learning.',
        biasReflection:
          'Peer approval often pressures bystanders into joining in. Recognizing that pressure is the first step to resisting it.',
        fairerApproach:
          'When you don’t find a stereotype funny, simply withholding laughter or changing the topic breaks the momentum.',
      },
    ],
  },
  {
    id: 'scenario-chores',
    number: '04',
    title: 'Unequal Responsibilities During Exam Week',
    setting: 'Home & Family Life',
    situation:
      'You and your sibling both have major high-school exams this week. However, your family expects your sister to handle cooking dinner and clearing dishes every evening while your brother is told to “just focus on studying.”',
    choices: [
      {
        id: 'sc4-a',
        label: 'Offer to split kitchen and cleanup duties 50/50 on alternating nights so both siblings get equal uninterrupted study time.',
        pattern: 'active-ally',
        patternLabel: 'Active Ally',
        explanation:
          'Taking initiative turns an abstract concept like “unpaid care equality” into tangible daily fairness.',
        consequences:
          'Both siblings protect evening study hours, and parents see that everyone in the household is capable of managing domestic tasks.',
        biasReflection:
          'Household habits are often inherited without question. Modeling shared care at home challenges time poverty directly.',
        fairerApproach:
          'Create a simple rotating chore calendar for exam weeks and regular school weeks alike.',
      },
      {
        id: 'sc4-b',
        label: 'Mention gently to your parents that both students have the same exam schedule and suggest simpler shared meals this week.',
        pattern: 'empathetic-mediator',
        patternLabel: 'Empathetic Mediator',
        explanation:
          'Framing the issue around shared academic fairness helps family members hear the concern without feeling blamed.',
        consequences:
          'Your parents agree to divide tasks more evenly during exam week, opening a broader conversation about fairness.',
        biasReflection:
          'Cultural traditions around family roles can feel sensitive; constructive framing builds cooperation across generations.',
        fairerApproach:
          'Follow up by volunteering to learn or take on specific regular chores beyond exam week.',
      },
      {
        id: 'sc4-c',
        label: 'Accept it as normal family routine since it has always been done that way.',
        pattern: 'unexamined-habit',
        patternLabel: 'Unexamined Habit',
        explanation:
          'Leaving tradition unexamined preserves unequal free time and reinforces the idea that caregiving is one gender’s responsibility.',
        consequences:
          'One sibling consistently loses rest and study hours while the other misses essential life skills.',
        biasReflection:
          'Global data shows women spend 2.5× more time on unpaid care—patterns that often begin right in teenage households.',
        fairerApproach:
          'Start small by taking over one daily task consistently so fairness becomes the new normal.',
      },
    ],
  },
  {
    id: 'scenario-career',
    number: '05',
    title: 'Breaking Career & Club Stereotypes',
    setting: 'School Extracurricular & Career Day',
    situation:
      'During club sign-ups, a male friend says he really wants to join the school’s culinary and community-care club, while a female friend wants to try competitive debate and futsal—but both hesitate because classmates say those clubs “don’t match their gender.”',
    choices: [
      {
        id: 'sc5-a',
        label: 'Encourage both friends to sign up and offer to attend the first club meeting together for support.',
        pattern: 'active-ally',
        patternLabel: 'Active Ally',
        explanation:
          'Walking through the door with a friend lowers social anxiety and shows peers that interests belong to everyone.',
        consequences:
          'Both friends join the clubs they genuinely care about, and younger students see broader role models.',
        biasReflection:
          'Gender equality benefits boys and girls alike when everyone is free to explore skills without mocking labels.',
        fairerApproach:
          'Celebrate achievements across all clubs equally in school assemblies and social feeds.',
      },
      {
        id: 'sc5-b',
        label: 'Tell them privately that you support them, even if you think people might still make jokes at first.',
        pattern: 'cautious-observer',
        patternLabel: 'Cautious Observer',
        explanation:
          'Emotional encouragement helps, though warning them about jokes without offering backup might make them second-guess.',
        consequences:
          'One friend signs up while the other decides to wait until next semester to avoid standing out.',
        biasReflection:
          'Belonging grows fastest when encouragement turns into visible solidarity.',
        fairerApproach:
          'Pair honest encouragement with practical backing—like inviting others to join or speaking warmly about the clubs.',
      },
      {
        id: 'sc5-c',
        label: 'Advise them to stick to more "conventional" clubs for now so they fit in easily.',
        pattern: 'unexamined-habit',
        patternLabel: 'Unexamined Habit',
        explanation:
          'Playing it safe protects short-term comfort, yet forces students to hide genuine talents to satisfy outdated stereotypes.',
        consequences:
          'Clubs stay segregated by gender, passing the same stereotypes down to the next incoming class.',
        biasReflection:
          'Real school culture shifts only when students feel safe crossing arbitrary boundaries.',
        fairerApproach:
          'Remind peers that culinary arts, caregiving, athletics, and public speaking are valuable life skills for every student.',
      },
    ],
  },
  {
    id: 'scenario-assembly',
    number: '06',
    title: 'School Event Stage & Budget Priorities',
    setting: 'Annual School Festival Committee',
    situation:
      'The festival committee is planning the annual school showcase. Some members propose spending 80% of the sports budget on the boys’ tournament while suggesting the girls’ teams only hold a short exhibition match because “fewer people watch.”',
    choices: [
      {
        id: 'sc6-a',
        label: 'Propose equal tournament slots, shared prime-time scheduling, and equal promotion on the school’s announcement channels.',
        pattern: 'active-ally',
        patternLabel: 'Active Ally',
        explanation:
          'Often "low attendance" happens because an event was poorly promoted or scheduled at inconvenient times, not because people don’t care.',
        consequences:
          'Both tournaments draw enthusiastic student crowds, setting a fairer precedent for school athletics funding.',
        biasReflection:
          'Unequal investment creates a self-fulfilling prophecy: under-funded programs struggle, and then get blamed for lower visibility.',
        fairerApproach:
          'Audit school budgets and prime-time schedules so every student athlete gets equal opportunity and visibility.',
      },
      {
        id: 'sc6-b',
        label: 'Suggest splitting the budget proportionally based on how many teams sign up, and promote sign-ups actively to all classes.',
        pattern: 'empathetic-mediator',
        patternLabel: 'Empathetic Mediator',
        explanation:
          'Combining fair funding criteria with active outreach addresses both fairness and practical participation.',
        consequences:
          'More girls’ teams register once they see equal support and clear scheduling, leading to a balanced festival.',
        biasReflection:
          'Fair systems don’t just react to current turnout—they actively remove barriers to participation.',
        fairerApproach:
          'Make sure promotional posters and announcement announcements explicitly invite every division equally.',
      },
      {
        id: 'sc6-c',
        label: 'Approve the 80/20 split because that is how last year’s committee organized it.',
        pattern: 'unexamined-habit',
        patternLabel: 'Unexamined Habit',
        explanation:
          'Repeating last year’s budget without questioning fairness institutionalizes unequal opportunity.',
        consequences:
          'Student athletes in under-funded divisions receive a clear message that their effort matters less.',
        biasReflection:
          'Institutional bias often persists simply as "how we did it last year." Questioning precedent is key to progress.',
        fairerApproach:
          'Review each year’s budget through a simple equality check: does every student have fair access to resources?',
      },
    ],
  },
];

export const ACTION_CHALLENGES: ActionChallenge[] = [
  {
    id: 'ch-1',
    title: 'Spot 3 everyday gender stereotypes',
    description:
      'Pay attention to ads, social media posts, or everyday conversations for one day and write down three subtle gender stereotypes you notice.',
    category: 'Awareness',
    estimatedTime: '15 min',
    impactTip: 'Noticing bias in daily language is the first step toward questioning it.',
  },
  {
    id: 'ch-2',
    title: 'Research a pioneer in STEM or leadership',
    description:
      'Learn about one woman who shaped science, technology, or civic leadership—such as Marie Curie, Katherine Johnson, Prof. Adi Utarini, or B.J. Habibie’s peer innovators.',
    category: 'Reflection',
    estimatedTime: '20 min',
    impactTip: 'Sharing diverse role models expands what younger students believe is possible.',
  },
  {
    id: 'ch-3',
    title: 'Practice equal participation in group work',
    description:
      'In your next school group project, make sure every member speaks during planning and avoids defaulting into gendered roles.',
    category: 'Classroom',
    estimatedTime: '1 class session',
    impactTip: 'Rotating tasks lets everyone build both technical and presentation confidence.',
  },
  {
    id: 'ch-4',
    title: 'Challenge an unfair stereotype respectfully',
    description:
      'When you hear a "boys shouldn’t..." or "girls can’t..." remark, calmly ask a curious question or offer a fair counterpoint.',
    category: 'Community',
    estimatedTime: 'In the moment',
    impactTip: 'Calm, respectful questions invite reflection instead of defensiveness.',
  },
  {
    id: 'ch-5',
    title: 'Share one verified SDG 5 fact with peers',
    description:
      'Share an accurate statistic from UN Women, UNESCO, or BPS with a friend, study group, or school bulletin to spark informed conversation.',
    category: 'Awareness',
    estimatedTime: '10 min',
    impactTip: 'Ground discussions in verified evidence rather than assumptions.',
  },
  {
    id: 'ch-6',
    title: 'Balance one household chore at home',
    description:
      'Take initiative to share cooking, cleaning, or organizing duties fairly at home regardless of traditional expectations.',
    category: 'Community',
    estimatedTime: '30 min',
    impactTip: 'Equal opportunity outside the home starts with shared care inside it.',
  },
  {
    id: 'ch-7',
    title: 'Audit representation in your media feed',
    description:
      'Check the creators, authors, or experts you follow and add at least two voices bringing diverse perspectives in science, arts, or journalism.',
    category: 'Reflection',
    estimatedTime: '10 min',
    impactTip: 'Balanced feeds broaden how we picture expertise and leadership.',
  },
  {
    id: 'ch-8',
    title: 'Submit an inclusion idea to Student Voices',
    description:
      'Contribute one practical suggestion for making your classroom, school clubs, or student council more inclusive.',
    category: 'Classroom',
    estimatedTime: '5 min',
    impactTip: 'Student-led ideas turn awareness into real school culture.',
  },
];

export const ACHIEVEMENT_BADGES: AchievementBadge[] = [
  {
    id: 'badge-explorer',
    title: 'Knowledge Explorer',
    description: 'Read at least 3 articles in Knowledge Corner.',
    criteriaText: '3+ topics explored',
    iconName: 'compass',
  },
  {
    id: 'badge-bias-buster',
    title: 'Bias Buster',
    description: 'Score 80% or higher on the Bias Buster quiz.',
    criteriaText: 'Quiz score ≥ 80%',
    iconName: 'brain',
  },
  {
    id: 'badge-fair-strategist',
    title: 'Fair Decision Maker',
    description: 'Complete all 6 Reality Check decision scenarios.',
    criteriaText: '6/6 scenarios completed',
    iconName: 'scale',
  },
  {
    id: 'badge-action-starter',
    title: 'Action Catalyst',
    description: 'Complete at least 3 real-world equality challenges.',
    criteriaText: '3+ challenges done',
    iconName: 'sparkles',
  },
  {
    id: 'badge-voice',
    title: 'Campus Voice',
    description: 'Share an equality or inclusion idea in Student Voices.',
    criteriaText: '1+ idea submitted',
    iconName: 'megaphone',
  },
  {
    id: 'badge-champion',
    title: 'SDG 5 Advocate',
    description: 'Complete the quiz, all scenarios, and at least 5 challenges.',
    criteriaText: 'Full platform milestone',
    iconName: 'award',
  },
];

export const SAMPLE_STUDENT_IDEAS: StudentVoiceSubmission[] = [
  {
    id: 'sample-1',
    displayName: 'Grade 11 Student (Illustrative Sample)',
    category: 'School Clubs & Leadership',
    idea: 'Rotate technical, logistics, and presentation lead roles in every school project so no student gets stereotyped into one job.',
    createdAt: '2026-02-10T09:00:00.000Z',
    isSample: true,
  },
  {
    id: 'sample-2',
    displayName: 'OSIS Media Team (Illustrative Sample)',
    category: 'Awareness Campaigns',
    idea: 'Feature both girls’ and boys’ sports, debate, and STEM achievements equally on the school hallway board and newsletter.',
    createdAt: '2026-02-12T14:30:00.000Z',
    isSample: true,
  },
  {
    id: 'sample-3',
    displayName: 'Anonymous (Illustrative Sample)',
    category: 'Classroom & Learning',
    idea: 'Host a monthly 20-minute homeroom discussion using real-life case studies about respectful communication online and in class.',
    createdAt: '2026-02-15T11:15:00.000Z',
    isSample: true,
  },
];
