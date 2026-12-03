import {
  KnowledgeCategory,
  KnowledgeTopic,
  QuizQuestion,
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
