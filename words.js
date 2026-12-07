/* words_phonics.js - game "Hiệp sĩ diệt quái" – Ngữ âm: Ii /ɪ/, Ee /e/, Gg /g/, Hh /h/ + từ vựng.
   words: w = từ, e = emoji, vi = nghĩa. fills: câu chọn đáp án (p = nhóm từ gây nhiễu, ops = đáp án cố định).
   tfills: câu gõ từ. mist: câu có lỗi sai (i = vị trí từ sai, bắt đầu từ 0; fix = từ đúng). */
const GR = {
  I: { l: 'Ii', snd: '/ɪ/', ws: [['fish', '🐟', 'con cá'], ['chips', '🍟', 'khoai tây chiên'], ['milk', '🥛', 'sữa'], ['chicken', '🐔', 'con gà'], ['ink', '🖋️', 'mực'], ['insect', '🐞', 'côn trùng']] },
  E: { l: 'Ee', snd: '/e/', ws: [['red', '🔴', 'màu đỏ'], ['pencil', '✏️', 'bút chì'], ['bell', '🔔', 'cái chuông'], ['elephant', '🐘', 'con voi'], ['pen', '🖊️', 'cây bút'], ['egg', '🥚', 'quả trứng']] },
  G: { l: 'Gg', snd: '/g/', ws: [['girl', '👧', 'cô gái'], ['garden', '🌻', 'khu vườn'], ['goat', '🐐', 'con dê'], ['gate', '🚪', 'cái cổng'], ['gorilla', '🦍', 'con khỉ đột'], ['gift', '🎁', 'món quà'], ['game', '🎮', 'trò chơi']] },
  H: { l: 'Hh', snd: '/h/', ws: [['head', '👤', 'cái đầu'], ['hand', '✋', 'bàn tay'], ['horse', '🐴', 'con ngựa'], ['hair', '💇', 'mái tóc'], ['hotdog', '🌭', 'bánh mì kẹp xúc xích'], ['house', '🏠', 'ngôi nhà']] }
};
const ALL = [], KEYS = Object.keys(GR), pools = {}, fills = [];
KEYS.forEach(k => GR[k].ws.forEach(([w, e, vi]) => ALL.push({ w, e, vi, k })));
KEYS.forEach(k => pools['not' + k] = ALL.filter(o => o.k != k).map(o => o.w));
const LET = KEYS.map(k => GR[k].l);
ALL.forEach(o => {
  const G = GR[o.k];
  fills.push({ s: `Which word has the sound ${G.snd} (${G.l})? ___`, a: o.w, p: 'not' + o.k });
  fills.push({ s: `“${o.w}” has the sound of the letter ___`, a: G.l, ops: LET });
});
KEYS.forEach(k => fills.push({ s: `${GR[k].l} makes the sound ___.`, a: GR[k].snd, ops: KEYS.map(x => GR[x].snd) }));
fills.push(
  { s: 'We ring the ___.', a: 'bell', ops: ['bell', 'gate', 'house', 'goat'] }, { s: 'There are flowers in the ___.', a: 'garden', ops: ['garden', 'milk', 'pencil', 'egg'] },
  { s: 'An ___ has a long trunk.', a: 'elephant', ops: ['elephant', 'insect', 'gorilla', 'goat'] }, { s: 'A ___ gives us an egg.', a: 'chicken', ops: ['chicken', 'horse', 'fish', 'girl'] },
  { s: 'I live in a ___.', a: 'house', ops: ['house', 'hand', 'hair', 'head'] }, { s: 'She has long ___.', a: 'hair', ops: ['hair', 'hand', 'house', 'horse'] },
  { s: 'I got a ___ on my birthday.', a: 'gift', ops: ['gift', 'fish', 'ink', 'bell'] }, { s: 'I like ___ and chips.', a: 'fish', ops: ['fish', 'milk', 'gate', 'game'] }
);
const DATA = {
  title: 'Hiệp sĩ diệt quái – Ngữ âm Ii Ee Gg Hh',
  hint: 'Âm: Ii /ɪ/ · Ee /e/ · Gg /g/ · Hh /h/',
  scramble: true,
  words: ALL.map(({ w, e, vi }) => ({ w, e, vi })),
  pools,
  fills,
  tfills: [
    { s: 'We ring the ___.', a: ['bell'], h: '(cái chuông)' }, { s: 'There are flowers in the ___.', a: ['garden'], h: '(khu vườn)' },
    { s: 'I live in a ___.', a: ['house'], h: '(ngôi nhà)' }, { s: 'An ___ has a long trunk.', a: ['elephant'], h: '(con voi)' },
    { s: 'A ___ gives us an egg.', a: ['chicken'], h: '(con gà)' }, { s: 'Open the ___!', a: ['gate'], h: '(cái cổng)' },
    { s: 'I write with a ___.', a: ['pen', 'pencil'], h: '(cái bút)' }, { s: 'I like ___ and chips.', a: ['fish'], h: '(con cá)' },
    { s: 'I got a ___ on my birthday.', a: ['gift'], h: '(món quà)' }, { s: 'She has long ___.', a: ['hair'], h: '(mái tóc)' },
    { s: 'Ee makes the sound /___/.', a: ['e'], h: '(gõ 1 chữ cái)' }, { s: 'Gg makes the sound /___/.', a: ['g'], h: '(gõ 1 chữ cái)' },
    { s: 'Hh makes the sound /___/.', a: ['h'], h: '(gõ 1 chữ cái)' }
  ],
  mist: [
    { s: 'I has a pen.', i: 1, fix: 'have' }, { s: 'He have a horse.', i: 1, fix: 'has' }, { s: 'She have long hair.', i: 1, fix: 'has' },
    { s: 'It are a goat.', i: 1, fix: 'is' }, { s: 'An fish is in the garden.', i: 0, fix: 'A' }, { s: 'A elephant is big.', i: 0, fix: 'An' },
    { s: 'A egg is white.', i: 0, fix: 'An' }, { s: 'I like chips and fishs.', i: 4, fix: 'fish' }, { s: 'Two goat are in the garden.', i: 1, fix: 'goats' },
    { s: 'The bell are red.', i: 2, fix: 'is' }, { s: 'I have a insect.', i: 3, fix: 'an' }, { s: 'There is two eggs.', i: 1, fix: 'are' }, { s: 'I am a girls.', i: 3, fix: 'girl' }
  ]
};
