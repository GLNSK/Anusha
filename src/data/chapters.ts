export type Theme = 'dawn' | 'ice' | 'lilac' | 'blush' | 'sage' | 'dusk' | 'pearl'
export type Chapter = { id: string; title: string; sub: string; world: string; theme: Theme; icon: string; hidden?: boolean }
export const WORLDS = [
  { id: 'begin', name: 'The Beginning', line: 'Where a small hello became a big deal.' },
  { id: 'lens', name: 'Through the Lens', line: 'Photographs, scraps and little notes.' },
  { id: 'hundred', name: 'A Hundred Reasons', line: 'Every side of Anusha, one by one.' },
  { id: 'us', name: 'Just Us', line: 'Calls, rules, quizzes and weather reports.' },
  { id: 'comfort', name: 'Open When…', line: 'Letters and messages for every kind of day.' },
  { id: 'garden', name: 'Gardens & Sweets', line: 'Butterflies, lilies, wishes and ice cream.' },
  { id: 'party', name: 'The Celebration', line: 'Awards, a grand cake and one last letter.' },
]
export const CHAPTERS: Chapter[] = [
  { id: 'secret', title: 'The Secret World', sub: 'a little universe, just for you', world: 'begin', theme: 'dawn', icon: 'Sparkles' },
  { id: 'letter', title: 'A Letter Before Everything', sub: 'tap the envelope', world: 'begin', theme: 'pearl', icon: 'Mail' },
  { id: 'meet', title: 'Meet the Girl Called Anusha', sub: 'a portrait in contradictions', world: 'begin', theme: 'ice', icon: 'Feather' },
  { id: 'sides', title: 'Her Many Sides', sub: 'an editorial in nine parts', world: 'begin', theme: 'lilac', icon: 'Layers' },
  { id: 'gallery', title: 'The Girl Behind the Camera', sub: 'a wall of memories to develop', world: 'lens', theme: 'dawn', icon: 'Camera' },
  { id: 'scrapbook', title: 'The Scrapbook Table', sub: 'drag, tilt and discover', world: 'lens', theme: 'pearl', icon: 'Paperclip' },
  { id: 'little50', title: '50 Little Reasons', sub: 'small notes, big smiles', world: 'lens', theme: 'blush', icon: 'StickyNote' },
  { id: 'reasons', title: '100 Reasons You Are Special', sub: 'ten collections, ten cards each', world: 'hundred', theme: 'ice', icon: 'Gem' },
  { id: 'admire', title: 'Things I Admire About You', sub: 'long-form, sincere, and true', world: 'hundred', theme: 'pearl', icon: 'BookOpen' },
  { id: 'smart', title: 'A Little Too Smart', sub: 'the brain behind the attitude', world: 'hundred', theme: 'dawn', icon: 'Brain' },
  { id: 'trouble', title: 'The Cutest Troublemaker', sub: 'case files on a silly suspect', world: 'hundred', theme: 'lilac', icon: 'Smile' },
  { id: 'softer', title: 'The Softer Side', sub: 'sweet, with excellent boundaries', world: 'hundred', theme: 'blush', icon: 'Flower2' },
  { id: 'listener', title: 'The Girl Who Listens', sub: 'comfort has a voice', world: 'hundred', theme: 'sage', icon: 'Ear' },
  { id: 'convo', title: 'Our Endless Conversations', sub: 'five minutes, they said', world: 'us', theme: 'dusk', icon: 'MessageCircle' },
  { id: 'rules', title: "PAPA's Rulebook", sub: 'twenty-five rules. officially.', world: 'us', theme: 'pearl', icon: 'Gavel' },
  { id: 'timeline', title: 'How It Happened', sub: 'a short friendship, a long timeline', world: 'us', theme: 'dawn', icon: 'Milestone' },
  { id: 'quiz', title: 'Which PICHI PILLA Are You Today?', sub: 'a very scientific quiz', world: 'us', theme: 'lilac', icon: 'HelpCircle' },
  { id: 'forecast', title: 'The Mood Forecast', sub: 'live from the Anusha weather desk', world: 'us', theme: 'ice', icon: 'CloudSun' },
  { id: 'openwhen', title: 'Open When…', sub: 'twenty-five envelopes for twenty-five moods', world: 'comfort', theme: 'blush', icon: 'MailOpen' },
  { id: 'letters', title: 'Letters From My Side', sub: 'fifteen letters, fifteen papers', world: 'comfort', theme: 'pearl', icon: 'ScrollText' },
  { id: 'remember', title: 'Things I Want You to Remember', sub: 'thirty messages for the heavy days', world: 'comfort', theme: 'sage', icon: 'Quote' },
  { id: 'compliments', title: 'The Compliment Library', sub: 'forty-five and counting', world: 'comfort', theme: 'ice', icon: 'Library' },
  { id: 'wishjar', title: 'The Wish Jar', sub: 'pull one out. make one up.', world: 'comfort', theme: 'lilac', icon: 'FlaskConical' },
  { id: 'icecream', title: 'Ice Cream Paradise', sub: 'a shop that only serves Anusha', world: 'garden', theme: 'ice', icon: 'IceCreamCone' },
  { id: 'garden', title: 'The Butterfly Garden', sub: 'follow the wings', world: 'garden', theme: 'sage', icon: 'Flower' },
  { id: 'lilies', title: 'The Lily Conservatory', sub: 'every bud has something to say', world: 'garden', theme: 'blush', icon: 'Leaf' },
  { id: 'sky', title: 'The Wishing Sky', sub: 'connect the stars', world: 'garden', theme: 'dusk', icon: 'Star' },
  { id: 'awards', title: 'The Little Awards Ceremony', sub: 'and the award goes to…', world: 'party', theme: 'pearl', icon: 'Trophy' },
  { id: 'cake', title: 'The Grand Birthday Cake', sub: 'light it. wish. blow.', world: 'party', theme: 'dawn', icon: 'Cake' },
  { id: 'final', title: 'One Last Letter', sub: 'for the end of the book', world: 'party', theme: 'lilac', icon: 'Feather' },
  { id: 'surprise', title: 'The Secret Final Surprise', sub: 'you found it', world: 'party', theme: 'dusk', icon: 'Wand2', hidden: true },
]
export const VISIBLE = CHAPTERS.filter(c => !c.hidden)
export const chapterById = (id: string) => CHAPTERS.find(c => c.id === id)
export const nextOf = (id: string) => { const i = VISIBLE.findIndex(c => c.id === id); return i >= 0 ? VISIBLE[i + 1] : undefined }
export const prevOf = (id: string) => { const i = VISIBLE.findIndex(c => c.id === id); return i > 0 ? VISIBLE[i - 1] : undefined }
export const BG: Record<Theme, string> = {
  dawn: 'linear-gradient(180deg,#d3e3f8 0%,#e8f0fb 45%,#f9f4f1 100%)',
  ice: 'linear-gradient(180deg,#c9ddf6 0%,#e4effc 50%,#f5f9ff 100%)',
  lilac: 'linear-gradient(180deg,#d5d3f4 0%,#e6e5fa 50%,#f8f2f8 100%)',
  blush: 'linear-gradient(180deg,#dfe3f6 0%,#f2e4ee 55%,#fcf4f4 100%)',
  sage: 'linear-gradient(180deg,#cfe2ee 0%,#e1eeeb 55%,#f4f7ef 100%)',
  dusk: 'radial-gradient(ellipse at 50% 0%,#2f4f95 0%,#1a3470 45%,#0d2048 100%)',
  pearl: 'linear-gradient(180deg,#e6eefa 0%,#f8f7f5 60%,#fbf9f4 100%)',
}
