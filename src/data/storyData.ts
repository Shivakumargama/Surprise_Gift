export type PageId =
  | 'opening'
  | 'quiz'
  | 'welcome'
  | 'story'
  | 'memories'
  | 'konaje'
  | 'koragajja'
  | 'videos'
  | 'favourites'
  | 'jokes'
  | 'surprise'
  | 'letter'
  | 'promise';

export interface PageMeta {
  id: PageId;
  title: string;
  navLabel: string;
  chapterLabel: string;
}

export const STORY_PAGES: PageMeta[] = [
  { id: 'welcome', title: 'Welcome to Our Universe', navLabel: 'Home', chapterLabel: 'Chapter 01' },
  { id: 'story', title: 'How It All Started', navLabel: 'Story', chapterLabel: 'Chapter 02' },
  { id: 'memories', title: 'Our Little Memories', navLabel: 'Memories', chapterLabel: 'Chapter 03' },
  { id: 'konaje', title: "Operation: Gundamma's Balance", navLabel: 'Konaje', chapterLabel: 'Chapter 04' },
  { id: 'koragajja', title: 'Koragajja Temple Memory', navLabel: 'Temple', chapterLabel: 'Chapter 05' },
  { id: 'videos', title: 'Moments in Motion', navLabel: 'Videos', chapterLabel: 'Chapter 06' },
  { id: 'favourites', title: 'Things That Make You, You', navLabel: 'About You', chapterLabel: 'Chapter 07' },
  { id: 'jokes', title: 'Our Little Inside Jokes', navLabel: 'Jokes', chapterLabel: 'Chapter 08' },
  { id: 'surprise', title: 'A Little Surprise For You', navLabel: 'Surprise', chapterLabel: 'Chapter 09' },
  { id: 'letter', title: 'A Letter From Me', navLabel: 'Letter', chapterLabel: 'Chapter 10' },
  { id: 'promise', title: 'A Promise For The Future', navLabel: 'Promise', chapterLabel: 'Chapter 11' },
];

export interface QuizOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export const QUIZ_DATA = {
  heading: "Let's see how well you remember our story! 🥹",
  subtitle: 'Every beautiful friendship has a beginning. Do you remember ours?',
  question: 'Where did we first meet and talk?',
  correctOption: 'A' as const,
  options: [
    { id: 'A', text: 'During our first-semester examination.' },
    { id: 'B', text: 'During a college trip.' },
    { id: 'C', text: 'While asking for class notes.' },
    { id: 'D', text: 'At a college event.' },
  ] satisfies QuizOption[],
  storyReveal:
    'I forgot to bring an eraser during our first-semester examination. So I asked you for an eraser. That small moment became the first time we met and talked!',
  funnyWrongResponses: {
    B: "Haha nice guess, Gundamma! Not a trip — though we definitely made up for it later! Let's jog your memory...",
    C: "Close! Notes came right after, actually! The real beginning was even simpler and funnier...",
    D: "Nope! No stage lights or event — just an exam hall and one tiny missing stationery item!",
  } as Record<'B' | 'C' | 'D', string>,
};

export interface TimelineStep {
  stepNumber: string;
  title: string;
  description: string;
  preferredFilename?: string;
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    stepNumber: '01',
    title: 'The First Semester',
    description: 'I forgot to bring an eraser during our first-semester examination.',
    preferredFilename: 'IMG_20261106_114725.jpg',
  },
  {
    stepNumber: '02',
    title: 'The Little Beginning',
    description:
      'I asked you for an eraser. A tiny moment, but it became the beginning of our friendship.',
    preferredFilename: 'IMG_20261106_115107.jpg',
  },
  {
    stepNumber: '03',
    title: 'The Growing Friendship',
    description:
      'Then came notes, doubts, conversations, laughter, and countless little moments.',
    preferredFilename: 'IMG-20260402-WA0005.jpg',
  },
  {
    stepNumber: '04',
    title: 'Our Journey',
    description:
      'Without even realizing it, we started creating memories that became special parts of our college life.',
    preferredFilename: 'file_0000000041a071fabe65d493c4703667.png',
  },
];

export interface FavouriteItem {
  category: string;
  title: string;
  items: string[];
  note: string;
  iconName: 'palette' | 'flower' | 'music' | 'utensils' | 'candy' | 'compass' | 'film' | 'sparkles';
}

export const FAVOURITE_THINGS: FavouriteItem[] = [
  {
    category: 'Colour',
    title: 'Blue',
    items: ['Blue'],
    note: 'Calm, dreamy, and luminous — which is why this entire little universe is painted in shades of blue.',
    iconName: 'palette',
  },
  {
    category: 'Flower',
    title: 'Mallige',
    items: ['Mallige'],
    note: 'Graceful, fragrant, and timeless — pure beauty just like the memories we share.',
    iconName: 'flower',
  },
  {
    category: 'Music',
    title: 'Kannada & Melody Songs',
    items: ['Kannada songs', 'Melody songs'],
    note: 'The kind of soothing tunes that feel just right on quiet evenings and long journeys.',
    iconName: 'music',
  },
  {
    category: 'Food',
    title: 'Comfort Favourites',
    items: ['Roti', 'Dosa'],
    note: 'Simple, warm, and always undefeated when it comes to making you smile.',
    iconName: 'utensils',
  },
  {
    category: 'Chocolate',
    title: 'Five Star',
    items: ['Five Star'],
    note: 'Sweet, classic, and guaranteed to brighten an ordinary day in seconds.',
    iconName: 'candy',
  },
  {
    category: 'Hobbies',
    title: 'Things You Love Doing',
    items: ['Travelling', 'Photography', 'Dancing', 'Singing'],
    note: 'Always exploring, capturing moments, moving to rhythm, and humming your favourite songs.',
    iconName: 'compass',
  },
  {
    category: 'Movies',
    title: 'Cinema Close to Heart',
    items: ['Milana', 'Mr. and Mrs. Ramachari'],
    note: 'Timeless Kannada favourites full of emotion, charm, and unforgettable music.',
    iconName: 'film',
  },
  {
    category: 'Personality',
    title: 'Who You Are',
    items: ['Cute', 'Caring', 'Funny', 'Mature'],
    note: 'A rare blend of laughter, warmth, silliness, and quiet strength all in one person.',
    iconName: 'sparkles',
  },
];

export interface InsideJokeCard {
  id: string;
  title: string;
  tag: string;
  revealTitle: string;
  message: string;
}

export const INSIDE_JOKES: InsideJokeCard[] = [
  {
    id: 'gundamma',
    title: 'Gundamma',
    tag: 'Signature Nickname',
    revealTitle: 'The One & Only Gundamma ❤️',
    message:
      'A name that carries years of teasing, affection, and smiles — nobody else could ever wear it quite like you.',
  },
  {
    id: 'jagalganti',
    title: 'Jagalganti',
    tag: 'Playful Mode',
    revealTitle: 'Drama Queen Certified 😂',
    message:
      'For all those playful arguments, dramatic reactions, and endless banter where you somehow still win the conversation!',
  },
  {
    id: 'bakasuri',
    title: 'Bakasuri',
    tag: 'Foodie Alert',
    revealTitle: 'Forever Hungry Energy 🍽️',
    message:
      'Because whenever food enters the chat, everything else pauses until Bakasuri is happily fed!',
  },
  {
    id: 'kempya-jagalaganta',
    title: 'Kempya & Jagalaganta',
    tag: 'What You Call Me',
    revealTitle: 'Your Kempya & Jagalaganta 😄',
    message:
      'If you are Gundamma & Jagalganti, then I will happily stay your Kempya & Jagalaganta forever!',
  },
  {
    id: 'sleep',
    title: 'Her Sleeping Habits',
    tag: 'Cozy Mystery',
    revealTitle: 'World Champion Napper 😴',
    message:
      'Turning sleepy eyes into an art form — whether it is catching up on rest anytime, anywhere, or refusing to wake up on time!',
  },
  {
    id: 'food-jokes',
    title: 'Our Food Jokes',
    tag: 'Shared Laughs',
    revealTitle: 'Roti, Dosa & Five Star Chronicles 😄',
    message:
      'Half of our funniest conversations somehow end up circling back to food, snacks, and who gets the bigger share!',
  },
];

export const PERSONAL_LETTER_PARAGRAPHS: string[] = [
  'Dear Gundamma,',
  "I don't know if I tell you this enough, but you are the most special person in my life.",
  'Sometimes I think about how our friendship started. Just one forgotten eraser during our first-semester examination, one small conversation, and slowly a beautiful friendship began.',
  'From asking for notes and clearing doubts to our silly conversations, funny moments, trips, and unforgettable memories, every little thing has become special to me.',
  'Your smile, the way you talk, your caring nature, your craziness, and the way you make everyone around you happy are things I genuinely admire about you.',
  "I know I once shared my feelings with you, and things did not turn out the way I had hoped. I don't regret being honest about my feelings. They were genuine, and you deserved that honesty.",
  'I still have feelings, but I respect you, your choices, and your happiness. I never want you to feel pressured or obligated to feel the same way.',
  'More than anything, I want us to complete our final year, achieve our dreams, and create many more beautiful memories together.',
  'And after graduation, wherever life takes us, I want you to remember that you will always have a friend in me.',
  'Whenever you are happy, I will be happy for you. Whenever life gets difficult, I will listen, support you, and remind you that you are not alone.',
  'You can talk to me without hesitation or fear of being judged.',
  "I don't know what tomorrow holds, but I genuinely hope our friendship remains beautiful.",
  'One promise I want to make:',
  "Whenever you need your Kempya (your Jagalaganta), whether tomorrow, after our final year, or years from now, I'll be there.",
  'Follow your dreams, keep smiling, stay happy, and never lose the beautiful person you are.',
  'Thank you for being part of my life.',
  'With lots of care,',
  'From your Kempya & Jagalaganta ❤️',
];

export const FINAL_PROMISES: string[] = [
  "I'll always be happy to see you smile.",
  "I'll always be there to listen.",
  "I'll support your dreams.",
  "I'll cherish the memories we've created.",
  "I'll always value our friendship.",
];
