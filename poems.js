/* The deck. One poem a day, in this order, starting on START in index.html; after the last it begins again.
   Each line is a list of words, and each word is a short list:
     [ word as printed, short gloss, dictionary form, grammar here, sound (for non-Latin scripts), note ]
   Leave the dictionary form '' when it is the same as the word. Words with a note are dotted on the page.
   join: ''  for scripts written without spaces.   cjk: true  for Chinese and Japanese.
   versions: earlier translations, one string for each line of the poem ('' where a version skips a line).
   To add a poem, copy a block, give it a new key, and put it at the END so earlier days keep their poems. */

const BYNNER = 'The Jade Mountain, with Kiang Kang-hu';

const POEMS = [
{ key: 'sappho-moon', title: 'The moon has set', by: 'Sappho (attributed)', lang: 'grc', tongue: 'Ancient Greek', where: 'fragment 168B, complete',
  intro: 'The attribution to Sappho is ancient but now doubted.',
  lines: [
    [['Δέδυκε', 'has set', 'δύω', 'verb, perfect, third person singular', 'déduke'], ['μὲν', '(first…)', 'μέν', 'particle that looks ahead to a δέ; usually left out in English', 'men'], ['ἀ', 'the', 'ὁ', 'article, nominative singular feminine; Aeolic for ἡ', 'ha'], ['σελάννα', 'moon', 'σελήνη', 'noun, nominative singular; the Aeolic form of σελήνη', 'selánna']],
    [['καὶ', 'and', 'καί', 'conjunction', 'kai'], ['Πληΐαδες,', 'Pleiades', 'Πλειάδες', 'noun, nominative plural, a second subject of δέδυκε', 'Plēḯades', 'The star cluster. Its setting dates the scene to deep night, and for some readers to a season.'], ['μέσαι', 'middle', 'μέσος', 'adjective, nominative plural feminine, with νύκτες', 'mésai'], ['δὲ', 'and', 'δέ', 'particle answering μέν', 'de']],
    [['νύκτες,', 'nights', 'νύξ', 'noun, nominative plural: “the nights are at their middle”, that is, midnight', 'núktes'], ['πάρα', 'by', 'παρά', 'prefix split off from ἔρχεται: together “goes by”', 'pára'], ['δ᾽', 'and', 'δέ', 'particle, with its vowel dropped', 'd’'], ['ἔρχετ᾽', 'goes', 'ἔρχομαι', 'verb, present, third person singular', 'érkhet’'], ['ὤρα,', 'hour', 'ὥρα', 'noun, nominative singular', 'ṓra', 'The word means the hour, time in general, the right season, and the bloom of youth. English has to choose.']],
    [['ἔγω', 'I', 'ἐγώ', 'pronoun, nominative; stated for emphasis', 'égō'], ['δὲ', 'but', 'δέ', 'particle', 'de'], ['μόνα', 'alone', 'μόνος', 'adjective, nominative singular feminine: the speaker is a woman', 'móna'], ['κατεύδω.', 'sleep', 'καθεύδω', 'verb, present, first person singular', 'kateúdō', '“Lie down to sleep” as much as “sleep”. She is plainly awake.']],
  ],
  versions: [
    { id: 'symonds', who: 'John Addington Symonds', short: 'Symonds', year: 1883, lines: ['The Moon has left the sky,', 'Lost is the Pleiads’ light; It is midnight,', 'And time slips by,', 'But on my couch alone I lie.'] },
    { id: 'wharton', who: 'Henry Thornton Wharton', short: 'Wharton', year: 1887, src: 'Sappho: Memoir, Text, Selected Renderings', lines: ['The moon has set', 'And the Pleiades; It is midnight,', 'The time is going by,', 'And I sleep alone.'] },
  ] },

{ key: 'libai-night', title: 'Quiet Night Thought', by: 'Li Bai', lang: 'lzh', tongue: 'Classical Chinese', where: '靜夜思, complete', cjk: true, join: '',
  intro: '',
  lines: [
    [['床', 'bed', '', 'noun', 'chuáng'], ['前', 'before', '', 'place word: “in front of the bed”', 'qián'], ['明', 'bright', '', 'adjective', 'míng'], ['月', 'moon', '', 'noun', 'yuè'], ['光', 'light', '', 'noun: “bright moon’s light”', 'guāng']],
    [['疑', 'suspect', '', 'verb, with no stated subject', 'yí', 'To half-believe, to take one thing for another.'], ['是', 'is', '', 'verb: “that it is”', 'shì'], ['地', 'ground', '', 'noun', 'dì'], ['上', 'on', '', 'place word, after its noun', 'shàng'], ['霜', 'frost', '', 'noun', 'shuāng']],
    [['舉', 'raise', '', 'verb', 'jǔ'], ['頭', 'head', '', 'noun', 'tóu'], ['望', 'gaze at', '', 'verb', 'wàng', 'To look at something far away, often with longing.'], ['明', 'bright', '', 'adjective', 'míng'], ['月', 'moon', '', 'noun', 'yuè']],
    [['低', 'lower', '', 'verb, set against 舉 in the line above', 'dī'], ['頭', 'head', '', 'noun', 'tóu'], ['思', 'think of', '', 'verb', 'sī', 'To think of and to long for. It is the last word of the title.'], ['故', 'old', '', 'adjective: former, of long standing', 'gù'], ['鄉', 'home village', '', 'noun: 故鄉 is one’s native place', 'xiāng']],
  ],
  versions: [
    { id: 'giles', who: 'Herbert A. Giles', short: 'Giles', year: 1898, src: 'Chinese Poetry in English Verse', lines: ['I wake, and moonbeams play around my bed,', 'Glittering like hoar-frost to my wandering eyes;', 'Up towards the glorious moon I raise my head,', 'Then lay me down — and thoughts of home arise.'] },
    { id: 'bynner', who: 'Witter Bynner', short: 'Bynner', year: 1929, src: BYNNER, lines: ['So bright a gleam on the foot of my bed —', 'Could there have been a frost already?', 'Lifting myself to look, I found that it was moonlight.', 'Sinking back again, I thought suddenly of home.'] },
  ] },

{ key: 'catullus-85', title: 'Odi et amo', by: 'Catullus', lang: 'la', tongue: 'Latin', where: 'poem 85, complete',
  intro: '',
  lines: [
    [['Odi', 'I hate', 'odi', 'verb, perfect in form but present in meaning'], ['et', 'and', 'et', 'conjunction'], ['amo.', 'I love', 'amo', 'verb, present, first person singular'], ['quare', 'why', 'quare', 'adverb opening an indirect question'], ['id', 'this', 'is', 'pronoun, accusative singular neuter, object of faciam'], ['faciam,', 'I do', 'facio', 'verb, present subjunctive, first person singular', '', 'An active verb: something he does. Line 2 answers it with the passive of the same verb.'], ['fortasse', 'perhaps', 'fortasse', 'adverb'], ['requiris.', 'you ask', 'requiro', 'verb, present, second person singular']],
    [['nescio,', 'I don’t know', 'nescio', 'verb, present, first person singular'], ['sed', 'but', 'sed', 'conjunction'], ['fieri', 'to be done', 'fio', 'infinitive, serving as the passive of facio', '', '“To happen” or “to be done”. It is done to him.'], ['sentio', 'I feel', 'sentio', 'verb, present, first person singular'], ['et', 'and', 'et', 'conjunction'], ['excrucior.', 'I am tortured', 'excrucio', 'verb, present passive, first person singular', '', 'The word has crux, “cross”, inside it: the torture is a slave’s punishment.']],
  ],
  versions: [
    { id: 'cornish', who: 'F. W. Cornish', short: 'Cornish', year: 1912, src: 'Loeb Classical Library, in prose', lines: ['I hate and love. Why I do so, perhaps you ask.', 'I know not, but I feel it, and I am in torment.'] },
  ] },

{ key: 'basho-journey', title: 'Ill on a journey', by: 'Matsuo Bashō', lang: 'ja', tongue: 'Japanese', where: 'hokku of 1694, his last', cjk: true, join: '',
  intro: 'Bashō gave this to his pupils in Osaka, where he had fallen ill, a few days before he died.',
  lines: [
    [['旅', 'journey', '旅', 'noun', 'tabi', 'Bashō spent much of his last ten years on the road.'], ['に', 'on', 'に', 'particle of place or time', 'ni'], ['病んで', 'falling ill', '病む', 'verb, the linking form: “falls ill, and…”', 'yande']],
    [['夢', 'dream', '夢', 'noun, with no mark for one or many', 'yume', 'One dream or several: Japanese does not say. Nor does it say whose.'], ['は', '(as for)', 'は', 'particle marking the topic', 'wa'], ['枯野', 'withered fields', '枯野', 'noun: 枯 “withered” and 野 “field, moor”', 'kareno', 'Grassland gone dry and brown. A winter word in haiku.'], ['を', '(through)', 'を', 'particle marking the space moved through', 'o']],
    [['かけ廻る', 'run around', '駆け巡る', 'verb, present: かけ “run” and 廻る “go round”', 'kakemeguru', 'Some read it kakemawaru. The sense is the same.']],
  ],
  versions: [
    { id: 'chamberlain', who: 'Basil Hall Chamberlain', short: 'Chamberlain', year: 1911, src: 'Japanese Poetry; two lines, fitted here to three', lines: ['Ta’en ill while journeying,', 'I dreamt I wandered', 'o’er a withered moor.'] },
    { id: 'noguchi', who: 'Yone Noguchi', short: 'Noguchi', year: 1920, src: 'Japanese Hokkus', lines: ['Lying ill on journey,', 'Ah, my dream', 'Run about the ruin of fields.'] },
  ] },

{ key: 'dante-selva', title: 'Nel mezzo del cammin', by: 'Dante Alighieri', lang: 'it', tongue: 'Italian', where: 'Inferno, canto 1, lines 1–3',
  intro: 'The poem is set in 1300, when Dante was thirty-five.',
  lines: [
    [['Nel', 'in the', 'in', 'preposition in joined to the article il'], ['mezzo', 'middle', 'mezzo', 'noun, masculine singular'], ['del', 'of the', 'di', 'preposition di joined to il'], ['cammin', 'journey', 'cammino', 'noun, shortened from cammino', '', 'A road, and the walking of it.'], ['di', 'of', 'di', 'preposition'], ['nostra', 'our', 'nostro', 'possessive, feminine singular', '', '“Our” life, not “my”: the next line turns to “I”.'], ['vita', 'life', 'vita', 'noun, feminine singular']],
    [['mi', 'myself', 'mi', 'reflexive pronoun, first person'], ['ritrovai', 'found', 'ritrovare', 'verb, past historic, first person singular', '', 'Ri- can mean “again”. “I found myself” can also be “I came to myself”.'], ['per', 'in', 'per', 'preposition: in, through, throughout'], ['una', 'a', 'uno', 'article, feminine'], ['selva', 'wood', 'selva', 'noun, feminine singular; a wild forest'], ['oscura,', 'dark', 'oscuro', 'adjective, feminine singular']],
    [['ché', 'for', 'ché', 'conjunction: because', '', 'Some editors read che without the accent, which loosens it to “where” or “so that”.'], ['la', 'the', 'il', 'article, feminine singular'], ['diritta', 'straight', 'diritto', 'adjective, feminine singular: straight, and morally right'], ['via', 'way', 'via', 'noun, feminine singular'], ['era', 'was', 'essere', 'verb, imperfect, third person singular'], ['smarrita.', 'lost', 'smarrire', 'past participle, feminine singular', '', 'Mislaid or strayed from, not destroyed.']],
  ],
  versions: [
    { id: 'cary', who: 'Henry Francis Cary', short: 'Cary', year: 1814, src: 'The Vision of Dante', lines: ['In the midway of this our mortal life,', 'I found me in a gloomy wood, astray', 'Gone from the path direct:'] },
    { id: 'longfellow', who: 'Henry Wadsworth Longfellow', short: 'Longfellow', year: 1867, src: 'The Divine Comedy of Dante Alighieri', lines: ['Midway upon the journey of our life', 'I found myself within a forest dark,', 'For the straightforward pathway had been lost.'] },
  ] },

{ key: 'goethe-gipfeln', title: 'Über allen Gipfeln', by: 'Johann Wolfgang von Goethe', lang: 'de', tongue: 'German', where: 'Wandrers Nachtlied II, first five of eight lines',
  intro: 'Goethe wrote this on the wall of a hunting hut on the Kickelhahn, near Ilmenau, probably on 6 September 1780.',
  lines: [
    [['Über', 'over', 'über', 'preposition, with the dative'], ['allen', 'all', 'all', 'dative plural'], ['Gipfeln', 'peaks', 'Gipfel', 'noun, dative plural']],
    [['Ist', 'is', 'sein', 'verb, present, third person singular'], ['Ruh,', 'rest', 'Ruhe', 'noun, shortened from Ruhe', '', 'Rest, calm, quiet and peace are all in the word.']],
    [['In', 'in', 'in', 'preposition, with the dative'], ['allen', 'all', 'all', 'dative plural'], ['Wipfeln', 'treetops', 'Wipfel', 'noun, dative plural', '', 'It rhymes with Gipfeln and comes one step lower down the mountain.']],
    [['Spürest', 'feel', 'spüren', 'verb, present, second person singular', '', 'To sense or detect, by any sense. Longfellow chose “hearest”.'], ['du', 'you', 'du', 'pronoun, the familiar singular']],
    [['Kaum', 'hardly', 'kaum', 'adverb'], ['einen', 'a', 'ein', 'article, accusative masculine'], ['Hauch;', 'breath', 'Hauch', 'noun, accusative singular: a breath, a faint stir of air']],
  ],
  versions: [
    { id: 'longfellow', who: 'Henry Wadsworth Longfellow', short: 'Longfellow', year: 1871, src: 'Wanderer’s Night-Songs', lines: ['O’er all the hill-tops', 'Is quiet now,', 'In all the tree-tops', 'Hearest thou', 'Hardly a breath;'] },
  ] },

{ key: 'verlaine-pleure', title: 'Il pleure dans mon cœur', by: 'Paul Verlaine', lang: 'fr', tongue: 'French', where: 'Romances sans paroles (1874), first stanza',
  intro: 'The poem carries an epigraph attributed to Rimbaud.',
  lines: [
    [['Il', 'it', 'il', 'pronoun, impersonal, as in “it rains”'], ['pleure', 'weeps', 'pleurer', 'verb, present, third person singular', '', 'French says il pleut, “it rains”, but not il pleure. Nobody is weeping: weeping is the weather.'], ['dans', 'in', 'dans', 'preposition'], ['mon', 'my', 'mon', 'possessive'], ['cœur', 'heart', 'cœur', 'noun, masculine singular']],
    [['Comme', 'as', 'comme', 'conjunction'], ['il', 'it', 'il', 'pronoun, impersonal'], ['pleut', 'rains', 'pleuvoir', 'verb, present, third person singular'], ['sur', 'on', 'sur', 'preposition'], ['la', 'the', 'le', 'article, feminine'], ['ville ;', 'town', 'ville', 'noun, feminine singular']],
    [['Quelle', 'what', 'quel', 'question word, feminine singular'], ['est', 'is', 'être', 'verb, present, third person singular'], ['cette', 'this', 'ce', 'demonstrative, feminine'], ['langueur', 'languor', 'langueur', 'noun, feminine singular', '', 'Weakness, listlessness, a pleasant or unpleasant drooping.']],
    [['Qui', 'that', 'qui', 'relative pronoun, subject'], ['pénètre', 'soaks into', 'pénétrer', 'verb, present, third person singular: pierces, seeps into'], ['mon', 'my', 'mon', 'possessive'], ['cœur ?', 'heart', 'cœur', 'noun; the stanza rhymes cœur with itself']],
  ],
  versions: [
    { id: 'dowson', who: 'Ernest Dowson', short: 'Dowson', year: 1899, src: 'Decorations: in Verse and Prose', lines: ['Tears fall within mine heart,', 'As rain upon the town:', 'Whence does this languor start,', 'Possessing all mine heart?'] },
  ] },

{ key: 'wangwei-deer', title: 'Deer Enclosure', by: 'Wang Wei', lang: 'lzh', tongue: 'Classical Chinese', where: '鹿柴, complete', cjk: true, join: '',
  intro: 'This is one of twenty poems on places at Wang Wei’s estate on the Wang River.',
  lines: [
    [['空', 'empty', '', 'adjective', 'kōng', 'Also the Buddhist word for emptiness. Wang Wei was a devout Buddhist.'], ['山', 'mountain', '', 'noun', 'shān'], ['不', 'not', '', 'negative', 'bù'], ['見', 'see', '', 'verb, with no stated subject', 'jiàn'], ['人', 'person', '', 'noun: one person, or people', 'rén']],
    [['但', 'only', '', 'adverb: only, but', 'dàn'], ['聞', 'hear', '', 'verb', 'wén'], ['人', 'person', '', 'noun', 'rén'], ['語', 'talk', '', 'noun: speech, words', 'yǔ'], ['響', 'sound', '', 'noun: a sound, an echo', 'xiǎng']],
    [['返', 'returning', '', 'verb used as a describing word', 'fǎn'], ['景', 'light', '', 'noun', 'jǐng', 'Brightness, sunlight; the character can also mean shadow.'], ['入', 'enters', '', 'verb', 'rù'], ['深', 'deep', '', 'adjective', 'shēn'], ['林', 'forest', '', 'noun', 'lín']],
    [['復', 'again', '', 'adverb', 'fù'], ['照', 'shines', '', 'verb: shines on, lights up', 'zhào'], ['青', 'green', '', 'adjective', 'qīng', 'The colour of nature: green, blue, or blue-black.'], ['苔', 'moss', '', 'noun', 'tái'], ['上', 'on', '', 'place word, after its noun', 'shàng']],
  ],
  versions: [
    { id: 'fletcher', who: 'W. J. B. Fletcher', short: 'Fletcher', year: 1919, src: '“The Form of the Deer”', lines: ['So lone seem the hills; there is no one in sight there.', 'But whence is the echo of voices I hear?', 'The rays of the sunset pierce slanting the forest,', 'And in their reflection green mosses appear.'] },
    { id: 'bynner', who: 'Witter Bynner', short: 'Bynner', year: 1929, src: BYNNER, lines: ['There seems to be no one on the empty mountain…', 'And yet I think I hear a voice,', 'Where sunlight, entering a grove,', 'Shines back to me from the green moss.'] },
  ] },

{ key: 'juan-noche', title: 'En una noche oscura', by: 'San Juan de la Cruz', lang: 'es', tongue: 'Spanish', where: 'Noche oscura (c. 1578), first stanza',
  intro: 'In his own commentary the speaker is the soul.',
  lines: [
    [['En', 'on', 'en', 'preposition'], ['una', 'a', 'uno', 'article, feminine'], ['noche', 'night', 'noche', 'noun, feminine singular'], ['oscura,', 'dark', 'oscuro', 'adjective, feminine singular']],
    [['con', 'with', 'con', 'preposition'], ['ansias,', 'yearnings', 'ansia', 'noun, feminine plural', '', 'Longing and anguish at once.'], ['en', 'in', 'en', 'preposition'], ['amores', 'loves', 'amor', 'noun, plural: in Spanish verse the plural means a love affair'], ['inflamada,', 'set on fire', 'inflamar', 'past participle, feminine singular: it shows that the speaker is a woman']],
    [['¡oh', 'oh', 'oh', 'exclamation'], ['dichosa', 'happy', 'dichoso', 'adjective, feminine singular: lucky, blessed'], ['ventura!,', 'chance', 'ventura', 'noun, feminine singular: luck, fortune, venture']],
    [['salí', 'I went out', 'salir', 'verb, preterite, first person singular'], ['sin', 'without', 'sin', 'preposition'], ['ser', 'being', 'ser', 'infinitive'], ['notada,', 'noticed', 'notar', 'past participle, feminine singular']],
    [['estando', 'being', 'estar', 'gerund'], ['ya', 'now', 'ya', 'adverb: already, by now'], ['mi', 'my', 'mi', 'possessive'], ['casa', 'house', 'casa', 'noun, feminine singular'], ['sosegada.', 'stilled', 'sosegar', 'past participle, feminine singular', '', 'Quieted, put to rest. The house is the household asleep, and in his reading the body.']],
  ],
  versions: [
    { id: 'lewis', who: 'David Lewis', short: 'Lewis', year: 1908, src: 'The Dark Night of the Soul (London: Thomas Baker)', lines: ['In a dark night,', 'With anxious love inflamed,', 'O, happy lot!', 'Forth unobserved I went,', 'My house being now at rest.'] },
  ] },

{ key: 'pushkin-loved', title: 'Я вас любил', by: 'Alexander Pushkin', lang: 'ru', tongue: 'Russian', where: 'poem of 1829, first four of eight lines',
  intro: '',
  lines: [
    [['Я', 'I', 'я', 'pronoun, nominative', 'ya'], ['вас', 'you', 'вы', 'pronoun, accusative of the formal or plural “you”', 'vas', 'Not the intimate ты. English lost this distinction with “thou”.'], ['любил:', 'loved', 'любить', 'verb, past, masculine singular, imperfective: “loved” or “was in love with”', 'lyubíl'], ['любовь', 'love', 'любовь', 'noun, nominative singular, feminine', 'lyubóv’'], ['ещё,', 'still', 'ещё', 'adverb', 'yeshchyó'], ['быть', 'be', 'быть', 'infinitive; with может, “perhaps”', 'byt’'], ['может,', 'may', 'мочь', 'verb, present, third person singular: “may be”', 'mózhet']],
    [['В', 'in', 'в', 'preposition', 'v'], ['душе', 'soul', 'душа', 'noun, prepositional singular', 'dushé'], ['моей', 'my', 'мой', 'possessive, prepositional feminine', 'moyéy'], ['угасла', 'gone out', 'угаснуть', 'verb, past, feminine singular, perfective', 'ugásla', 'Said of a fire or a light dying down.'], ['не', 'not', 'не', 'negative', 'ne'], ['совсем;', 'entirely', 'совсем', 'adverb', 'sovsém']],
    [['Но', 'but', 'но', 'conjunction', 'no'], ['пусть', 'let', 'пусть', 'particle forming a wish or command', 'pust’'], ['она', 'it', 'она', 'pronoun, feminine, standing for любовь', 'oná'], ['вас', 'you', 'вы', 'pronoun, accusative', 'vas'], ['больше', 'any more', 'больше', 'adverb, with не', 'ból’she'], ['не', 'not', 'не', 'negative', 'ne'], ['тревожит;', 'trouble', 'тревожить', 'verb, present, third person singular', 'trevózhit']],
    [['Я', 'I', 'я', 'pronoun', 'ya'], ['не', 'not', 'не', 'negative', 'ne'], ['хочу', 'want', 'хотеть', 'verb, present, first person singular', 'khochú'], ['печалить', 'to sadden', 'печалить', 'infinitive', 'pechálit’'], ['вас', 'you', 'вы', 'pronoun, accusative', 'vas'], ['ничем.', 'with anything', 'ничто', 'pronoun, instrumental: “by any means”', 'nichém']],
  ],
  versions: [
  ] },

{ key: 'hadrian-animula', title: 'Animula vagula blandula', by: 'Hadrian', lang: 'la', tongue: 'Latin', where: 'complete; said to be the emperor’s deathbed verses, AD 138',
  intro: 'The source is the Historia Augusta.',
  lines: [
    [['Animula', 'little soul', 'anima', 'noun, vocative singular; diminutive of anima'], ['vagula', 'little wanderer', 'vagus', 'adjective, vocative feminine; diminutive of vaga, “roaming”'], ['blandula,', 'little charmer', 'blandus', 'adjective, vocative feminine; diminutive of blanda', '', 'Blandus is coaxing, flattering, pleasant: the root of “bland” and “blandishment”.']],
    [['hospes', 'guest', 'hospes', 'noun, vocative singular: guest, or host'], ['comesque', 'and companion', 'comes', 'noun, vocative singular, with -que, “and”'], ['corporis,', 'of the body', 'corpus', 'noun, genitive singular']],
    [['quae', 'you who', 'qui', 'relative pronoun, nominative feminine singular'], ['nunc', 'now', 'nunc', 'adverb'], ['abibis', 'will go away', 'abeo', 'verb, future, second person singular'], ['in', 'into', 'in', 'preposition, with the accusative'], ['loca', 'places', 'locus', 'noun, accusative plural neuter']],
    [['pallidula', 'pale', 'pallidus', 'adjective, diminutive'], ['rigida', 'stiff', 'rigidus', 'adjective: stiff, cold, hard'], ['nudula,', 'bare', 'nudus', 'adjective, diminutive', '', 'These three words can describe the places (neuter plural) or the soul (feminine singular). The endings are the same and the grammar allows both.']],
    [['nec', 'and not', 'nec', 'conjunction'], ['ut', 'as', 'ut', 'conjunction'], ['soles', 'you are used to', 'soleo', 'verb, present, second person singular'], ['dabis', 'will make', 'do', 'verb, future, second person singular: literally “will give”'], ['iocos.', 'jokes', 'iocus', 'noun, accusative plural']],
  ],
  versions: [
    { id: 'byron', who: 'Lord Byron', short: 'Byron', year: 1806, src: 'Fugitive Pieces; six lines, fitted here to five', lines: ['Ah! gentle, fleeting, wav’ring sprite,', 'Friend and associate of this clay!', 'To what unknown region borne, / Wilt thou now wing thy distant flight?', 'No more with wonted humour gay,', 'But pallid, cheerless, and forlorn.'] },
  ] },

{ key: 'havamal-77', title: 'Deyr fé', by: 'Anonymous', lang: 'non', tongue: 'Old Norse', where: 'Hávamál, stanza 76 (77 in Bellows’s numbering), set here in four lines',
  intro: 'The speaker is Odin.',
  lines: [
    [['Deyr', 'dies', 'deyja', 'verb, present, third person singular'], ['fé,', 'cattle', 'fé', 'noun, nominative singular neuter', '', 'Livestock, and so wealth. The same word became English “fee”.'], ['deyja', 'die', 'deyja', 'verb, present, third person plural'], ['frændr,', 'kinsmen', 'frændi', 'noun, nominative plural', '', 'Kin, not friends, although it is the same word as English “friend”.']],
    [['deyr', 'dies', 'deyja', 'verb, present, third person singular'], ['sjalfr', 'oneself', 'sjalfr', 'pronoun, nominative masculine singular'], ['it', 'the', 'inn', 'article, neuter'], ['sama,', 'same', 'samr', 'adjective: “the same way”, likewise']],
    [['en', 'but', 'en', 'conjunction'], ['orðstírr', 'fame', 'orðstírr', 'noun, nominative singular', '', 'A compound: orð, “word”, and tírr, “glory”. What is said of you.'], ['deyr', 'dies', 'deyja', 'verb, present, third person singular'], ['aldregi', 'never', 'aldregi', 'adverb']],
    [['hveim', 'for anyone', 'hverr', 'pronoun, dative singular'], ['er', 'who', 'er', 'relative particle'], ['sér', 'for himself', 'sik', 'reflexive pronoun, dative'], ['góðan', 'a good one', 'góðr', 'adjective, accusative masculine singular, standing for orðstír'], ['getr.', 'gets', 'geta', 'verb, present, third person singular']],
  ],
  versions: [
    { id: 'bellows', who: 'Henry Adams Bellows', short: 'Bellows', year: 1923, src: 'The Poetic Edda', lines: ['Cattle die, and kinsmen die,', 'And so one dies one’s self;', 'But a noble name will never die,', 'If good renown one gets.'] },
  ] },

{ key: 'heine-blume', title: 'Du bist wie eine Blume', by: 'Heinrich Heine', lang: 'de', tongue: 'German', where: 'Die Heimkehr, no. 47, in the Buch der Lieder; first published 1825; first of two stanzas',
  intro: 'Schumann and Liszt, among many others, set this poem to music.',
  lines: [
    [['Du', 'you', 'du', 'pronoun, the familiar singular'], ['bist', 'are', 'sein', 'verb, present, second person singular'], ['wie', 'like', 'wie', 'conjunction'], ['eine', 'a', 'ein', 'article, feminine'], ['Blume,', 'flower', 'Blume', 'noun, feminine singular']],
    [['So', 'so', 'so', 'adverb'], ['hold', 'lovely', 'hold', 'adjective', '', 'An old poetic word: gracious, sweet, well-disposed.'], ['und', 'and', 'und', 'conjunction'], ['schön', 'beautiful', 'schön', 'adjective'], ['und', 'and', 'und', 'conjunction'], ['rein;', 'pure', 'rein', 'adjective: pure, clean']],
    [['Ich', 'I', 'ich', 'pronoun'], ['schau’', 'look', 'anschauen', 'verb, present, first person singular; its prefix an follows'], ['dich', 'you', 'du', 'pronoun, accusative'], ['an,', 'at', 'an', 'separable prefix of anschauen'], ['und', 'and', 'und', 'conjunction'], ['Wehmut', 'sadness', 'Wehmut', 'noun, nominative singular, the subject of schleicht', '', 'Weh, “woe”, and Mut, “mood”: a gentle, wistful sadness. There is no single English word.']],
    [['Schleicht', 'creeps', 'schleichen', 'verb, present, third person singular: creeps, steals'], ['mir', 'to me', 'ich', 'pronoun, dative: “into my heart”'], ['ins', 'into the', 'in', 'preposition in joined to das'], ['Herz', 'heart', 'Herz', 'noun, accusative singular'], ['hinein.', 'in', 'hinein', 'adverb of direction, completing ins']],
  ],
  versions: [
  ] },

{ key: 'meng-spring', title: 'Spring Dawn', by: 'Meng Haoran', lang: 'lzh', tongue: 'Classical Chinese', where: '春曉, complete', cjk: true, join: '',
  intro: '',
  lines: [
    [['春', 'spring', '', 'noun', 'chūn'], ['眠', 'sleep', '', 'noun or verb', 'mián'], ['不', 'not', '', 'negative', 'bù'], ['覺', 'notice', '', 'verb: be aware of, wake to', 'jué'], ['曉', 'dawn', '', 'noun', 'xiǎo']],
    [['處', 'place', '', 'noun, doubled', 'chù'], ['處', 'place', '', 'doubled: 處處 is “everywhere”', 'chù'], ['聞', 'hear', '', 'verb, with no stated subject', 'wén'], ['啼', 'crying', '', 'verb describing the birds', 'tí', 'The cry of a bird or animal, and also human weeping.'], ['鳥', 'birds', '', 'noun', 'niǎo']],
    [['夜', 'night', '', 'noun', 'yè'], ['來', 'come', '', 'verb: 夜來 is “in the night”, “since last night”', 'lái'], ['風', 'wind', '', 'noun', 'fēng'], ['雨', 'rain', '', 'noun', 'yǔ'], ['聲', 'sound', '', 'noun', 'shēng']],
    [['花', 'flowers', '', 'noun', 'huā'], ['落', 'fall', '', 'verb', 'luò'], ['知', 'know', '', 'verb', 'zhī', 'With no subject and no question mark: “I know how many”, “I wonder how many”, or “who knows how many”.'], ['多', 'many', '', 'adjective', 'duō'], ['少', 'few', '', 'adjective: 多少, “many-few”, is “how many”', 'shǎo']],
  ],
  versions: [
    { id: 'bynner', who: 'Witter Bynner', short: 'Bynner', year: 1929, src: BYNNER, lines: ['I awake light-hearted this morning of spring,', 'Everywhere round me the singing of birds —', 'But now I remember the night, the storm,', 'And I wonder how many blossoms were broken.'] },
  ] },

{ key: 'villon-neiges', title: 'Ballade des dames du temps jadis', by: 'François Villon', lang: 'frm', tongue: 'Middle French', where: 'Le Testament (1461), envoi; text of Marot’s edition of 1533',
  intro: '',
  lines: [
    [['Prince,', 'Prince', 'prince', 'noun, address', '', 'A ballade’s last stanza is by custom addressed to a prince, the judge of a poetry contest.'], ['n’enquerez', 'do not ask', 'enquerir', 'verb, imperative plural, with ne, “not”'], ['de', 'in', 'de', 'preposition: “within”, “for”'], ['sepmaine', 'week', 'semaine', 'noun; an old spelling of semaine']],
    [['Où', 'where', 'où', 'question word'], ['elles', 'they', 'elle', 'pronoun, feminine plural: the women of the ballade'], ['sont,', 'are', 'être', 'verb, present, third person plural'], ['ne', 'nor', 'ne', 'conjunction; modern French ni'], ['de', 'in', 'de', 'preposition'], ['cest', 'this', 'cest', 'demonstrative; modern French cet'], ['an,', 'year', 'an', 'noun']],
    [['Qu’à', 'but to', 'que', 'que joined to à: “without … to”, “lest … to”'], ['ce', 'this', 'ce', 'demonstrative'], ['refrain', 'refrain', 'refrain', 'noun'], ['ne', '(not)', 'ne', 'particle with no negative force after que'], ['vous', 'you', 'vous', 'pronoun, object'], ['remaine:', 'bring back', 'remener', 'verb, present subjunctive', '', 'Usually read: “lest I bring you back to this refrain”.']],
    [['Mais', 'but', 'mais', 'conjunction'], ['où', 'where', 'où', 'question word'], ['sont', 'are', 'être', 'verb, present, third person plural'], ['les', 'the', 'le', 'article, plural'], ['neiges', 'snows', 'neige', 'noun, feminine plural'], ['d’antan !', 'of last year', 'antan', 'de joined to antan', '', 'From Latin ante annum, “the year before”. Rossetti rendered it “yester-year”.']],
  ],
  versions: [
    { id: 'rossetti', who: 'Dante Gabriel Rossetti', short: 'Rossetti', year: 1870, src: 'The Ballad of Dead Ladies; text of the collected edition of 1887', lines: ['Nay, never ask this week, fair lord,', 'Where they are gone, nor yet this year,', 'Except with this for an overword, —', 'But where are the snows of yester-year?'] },
  ] },

{ key: 'simonides-spartans', title: 'Epitaph at Thermopylae', by: 'Simonides (attributed)', lang: 'grc', tongue: 'Ancient Greek', where: 'complete, as quoted by Herodotus, 7.228',
  intro: 'The lines were inscribed at Thermopylae over the Spartans who fell there in 480 BC.',
  lines: [
    [['Ὦ', 'O', 'ὦ', 'particle of address', 'Ō'], ['ξεῖν᾽,', 'stranger', 'ξένος', 'noun, vocative singular; Ionic ξεῖνος', 'xeîn’', 'A stranger, foreigner or guest. Here, whoever walks past.'], ['ἀγγέλλειν', 'tell', 'ἀγγέλλω', 'infinitive used as a command', 'angéllein', 'To carry a message. An ἄγγελος is a messenger.'], ['Λακεδαιμονίοις', 'the Spartans', 'Λακεδαιμόνιος', 'dative plural: “to the Lacedaemonians”', 'Lakedaimoníois'], ['ὅτι', 'that', 'ὅτι', 'conjunction', 'hóti'], ['τῇδε', 'here', 'ὅδε', 'adverb: in this place', 'têide']],
    [['κείμεθα,', 'we lie', 'κεῖμαι', 'verb, present, first person plural', 'keímetha'], ['τοῖς', 'the', 'ὁ', 'article, dative plural, with ῥήμασι', 'toîs'], ['κείνων', 'their', 'ἐκεῖνος', 'pronoun, genitive plural: “of those men”', 'keínōn'], ['ῥήμασι', 'words', 'ῥῆμα', 'noun, dative plural after πειθόμενοι', 'rhḗmasi', 'Words, sayings, orders. A later ancient version has νομίμοις, “laws”, and many English versions follow that.'], ['πειθόμενοι.', 'obeying', 'πείθω', 'present participle, middle, nominative plural masculine', 'peithómenoi', 'Present tense: still obeying.']],
  ],
  versions: [
    { id: 'bowles', who: 'William Lisle Bowles', short: 'Bowles', year: 1849, src: 'in Wellesley, Anthologia Polyglotta; follows the reading “laws”', lines: ['Go, tell the Spartans, thou who passest by,', 'That here, obedient to their laws, we lie.'] },
  ] },

{ key: 'becquer-21', title: '¿Qué es poesía?', by: 'Gustavo Adolfo Bécquer', lang: 'es', tongue: 'Spanish', where: 'Rimas (1871), XXI, complete',
  intro: 'The Rimas appeared a year after Bécquer died.',
  lines: [
    [['¿Qué', 'what', 'qué', 'question word'], ['es', 'is', 'ser', 'verb, present, third person singular'], ['poesía?,', 'poetry', 'poesía', 'noun, feminine singular'], ['dices', 'you say', 'decir', 'verb, present, second person singular, the familiar form'], ['mientras', 'while', 'mientras', 'conjunction'], ['clavas', 'you fix', 'clavar', 'verb, present, second person singular', '', 'From clavo, “nail”: to nail, to drive in.']],
    [['en', 'in', 'en', 'preposition'], ['mi', 'my', 'mi', 'possessive'], ['pupila', 'pupil', 'pupila', 'noun, feminine singular: the pupil of the eye'], ['tu', 'your', 'tu', 'possessive'], ['pupila', 'pupil', 'pupila', 'noun, object of clavas'], ['azul.', 'blue', 'azul', 'adjective']],
    [['¡Qué', 'what', 'qué', 'here an exclamation: her question thrown back'], ['es', 'is', 'ser', 'verb'], ['poesía!', 'poetry', 'poesía', 'noun'], ['¿Y', 'and', 'y', 'conjunction'], ['tú', 'you', 'tú', 'pronoun, subject, stated for emphasis: “you, of all people”'], ['me', 'me', 'me', 'pronoun, indirect object'], ['lo', 'it', 'lo', 'pronoun, direct object'], ['preguntas?', 'ask', 'preguntar', 'verb, present, second person singular']],
    [['Poesía…', 'poetry', 'poesía', 'noun'], ['eres', 'are', 'ser', 'verb, present, second person singular'], ['tú.', 'you', 'tú', 'pronoun: “poetry is you”, with the verb agreeing with “you”']],
  ],
  versions: [
  ] },

{ key: 'issa-dew', title: 'The world of dew', by: 'Kobayashi Issa', lang: 'ja', tongue: 'Japanese', where: 'hokku of 1819, complete', cjk: true, join: '',
  intro: 'Issa wrote this after the death of his daughter Sato.',
  lines: [
    [['露', 'dew', '露', 'noun', 'tsuyu'], ['の', 'of', 'の', 'particle joining two nouns', 'no'], ['世', 'world', '世', 'noun: the world, this life, an age', 'yo'], ['は', '(as for)', 'は', 'particle marking the topic', 'wa']],
    [['露', 'dew', '露', 'noun', 'tsuyu'], ['の', 'of', 'の', 'particle', 'no'], ['世', 'world', '世', 'noun', 'yo'], ['ながら', 'while it is', 'ながら', 'particle: “while being”, “although”', 'nagara']],
    [['さり', 'it is so', 'さり', 'verb, from さ “so” and あり “is”', 'sari'], ['ながら', 'and yet', 'ながら', 'particle; the poem stops here', 'nagara', 'さりながら is a set phrase: “that is so, but”. What follows the “but” is left unsaid.']],
  ],
  versions: [
  ] },

{ key: 'catullus-5', title: 'Vivamus, mea Lesbia', by: 'Catullus', lang: 'la', tongue: 'Latin', where: 'poem 5, lines 1–3',
  intro: '',
  lines: [
    [['Vivamus,', 'let us live', 'vivo', 'verb, present subjunctive, first person plural'], ['mea', 'my', 'meus', 'possessive, vocative feminine'], ['Lesbia,', 'Lesbia', 'Lesbia', 'name, vocative', '', 'His name for the woman of the poems, after Sappho’s island of Lesbos.'], ['atque', 'and', 'atque', 'conjunction'], ['amemus,', 'let us love', 'amo', 'verb, present subjunctive, first person plural']],
    [['rumoresque', 'and the talk', 'rumor', 'noun, accusative plural, with -que, “and”: gossip, muttering'], ['senum', 'of old men', 'senex', 'noun, genitive plural'], ['severiorum', 'too strict', 'severus', 'adjective, comparative, genitive plural: “rather stern”, “over-strict”']],
    [['omnes', 'all', 'omnis', 'adjective, accusative plural, with rumores'], ['unius', 'of one', 'unus', 'numeral, genitive singular'], ['aestimemus', 'let us value', 'aestimo', 'verb, present subjunctive, first person plural', '', 'A bookkeeping word: to assess, to put a price on.'], ['assis!', 'penny', 'as', 'noun, genitive singular: the genitive of price', '', 'The as was the smallest copper coin in common use.']],
  ],
  versions: [
    { id: 'campion', who: 'Thomas Campion', short: 'Campion', year: 1601, src: 'A Booke of Ayres', lines: ['My sweetest Lesbia, let us live and love,', 'And though the sager sort our deeds reprove,', 'Let us not weigh them.'] },
  ] },

{ key: 'camoes-amor', title: 'Amor é um fogo que arde sem se ver', by: 'Luís de Camões', lang: 'pt', tongue: 'Portuguese', where: 'sonnet, first printed in the Rimas of 1598; first four lines',
  intro: 'The sonnet appeared eighteen years after Camões died.',
  lines: [
    [['Amor', 'love', 'amor', 'noun, masculine singular'], ['é', 'is', 'ser', 'verb, present, third person singular'], ['um', 'a', 'um', 'article'], ['fogo', 'fire', 'fogo', 'noun, masculine singular'], ['que', 'that', 'que', 'relative pronoun'], ['arde', 'burns', 'arder', 'verb, present, third person singular'], ['sem', 'without', 'sem', 'preposition'], ['se', '(itself)', 'se', 'reflexive pronoun making the verb passive'], ['ver,', 'see', 'ver', 'infinitive: sem se ver, “without being seen”']],
    [['é', 'is', 'ser', 'verb: “it is”'], ['ferida', 'wound', 'ferida', 'noun, feminine singular'], ['que', 'that', 'que', 'relative pronoun'], ['dói,', 'hurts', 'doer', 'verb, present, third person singular'], ['e', 'and', 'e', 'conjunction'], ['não', 'not', 'não', 'negative'], ['se', '(itself)', 'se', 'reflexive pronoun'], ['sente;', 'feel', 'sentir', 'verb, present, third person singular: não se sente, “is not felt”']],
    [['é', 'is', 'ser', 'verb'], ['um', 'a', 'um', 'article'], ['contentamento', 'contentment', 'contentamento', 'noun, masculine singular'], ['descontente,', 'discontented', 'descontente', 'adjective']],
    [['é', 'is', 'ser', 'verb'], ['dor', 'pain', 'dor', 'noun, feminine singular'], ['que', 'that', 'que', 'relative pronoun'], ['desatina', 'raves', 'desatinar', 'verb, present, third person singular', '', 'To lose one’s tino, one’s good sense: to go wild, to drive mad.'], ['sem', 'without', 'sem', 'preposition'], ['doer.', 'hurting', 'doer', 'infinitive; the same verb as dói in line 2']],
  ],
  versions: [
  ] },

{ key: 'liu-snow', title: 'River Snow', by: 'Liu Zongyuan', lang: 'lzh', tongue: 'Classical Chinese', where: '江雪, complete', cjk: true, join: '',
  intro: 'Liu wrote this in exile in Yongzhou.',
  lines: [
    [['千', 'thousand', '', 'numeral', 'qiān'], ['山', 'mountains', '', 'noun', 'shān'], ['鳥', 'birds', '', 'noun', 'niǎo'], ['飛', 'flying', '', 'verb or noun: flight', 'fēi'], ['絕', 'cut off', '', 'verb: ended, extinct', 'jué']],
    [['萬', 'ten thousand', '', 'numeral', 'wàn'], ['徑', 'paths', '', 'noun', 'jìng'], ['人', 'people', '', 'noun', 'rén'], ['蹤', 'tracks', '', 'noun: footprints, traces', 'zōng'], ['滅', 'wiped out', '', 'verb: extinguished, gone', 'miè']],
    [['孤', 'lone', '', 'adjective', 'gū', 'Solitary, and also orphaned.'], ['舟', 'boat', '', 'noun', 'zhōu'], ['蓑', 'straw cape', '', 'noun: a rain-cape of straw or rushes', 'suō'], ['笠', 'bamboo hat', '', 'noun: a wide rain-hat', 'lì'], ['翁', 'old man', '', 'noun', 'wēng']],
    [['獨', 'alone', '', 'adverb', 'dú'], ['釣', 'fishing', '', 'verb: to fish with hook and line', 'diào'], ['寒', 'cold', '', 'adjective', 'hán'], ['江', 'river', '', 'noun', 'jiāng'], ['雪', 'snow', '', 'noun; the last word, and the title’s', 'xuě', 'The grammar leaves it open: he fishes in the cold river’s snow, or he fishes for snow.']],
  ],
  versions: [
    { id: 'bynner', who: 'Witter Bynner', short: 'Bynner', year: 1929, src: BYNNER, lines: ['A hundred mountains and no bird,', 'A thousand paths without a footprint;', 'A little boat, a bamboo cloak,', 'An old man fishing in the cold river-snow.'] },
  ] },

{ key: 'rilke-herbsttag', title: 'Herbsttag', by: 'Rainer Maria Rilke', lang: 'de', tongue: 'German', where: 'written 1902; Das Buch der Bilder, second edition (1906); first stanza',
  intro: 'Rilke wrote this in Paris.',
  lines: [
    [['Herr:', 'Lord', 'Herr', 'noun, address'], ['es', 'it', 'es', 'pronoun'], ['ist', 'is', 'sein', 'verb, present, third person singular'], ['Zeit.', 'time', 'Zeit', 'noun, with no article: “it is time”'], ['Der', 'the', 'der', 'article, nominative masculine'], ['Sommer', 'summer', 'Sommer', 'noun, nominative singular'], ['war', 'was', 'sein', 'verb, past, third person singular'], ['sehr', 'very', 'sehr', 'adverb'], ['groß.', 'great', 'groß', 'adjective', '', 'Big, large, great, grand. A plain word, and translators disagree about how plain to keep it.']],
    [['Leg', 'lay', 'legen', 'verb, imperative singular'], ['deinen', 'your', 'dein', 'possessive, accusative masculine'], ['Schatten', 'shadow', 'Schatten', 'noun, accusative singular'], ['auf', 'on', 'auf', 'preposition, with the accusative'], ['die', 'the', 'der', 'article, accusative plural'], ['Sonnenuhren,', 'sundials', 'Sonnenuhr', 'noun, accusative plural: Sonne, “sun”, and Uhr, “clock”']],
    [['und', 'and', 'und', 'conjunction'], ['auf', 'on', 'auf', 'preposition, with the dative here'], ['den', 'the', 'der', 'article, dative plural'], ['Fluren', 'fields', 'Flur', 'noun, dative plural: open farmland, meadows'], ['laß', 'let', 'loslassen', 'verb, imperative singular; its prefix los ends the line'], ['die', 'the', 'der', 'article, accusative plural'], ['Winde', 'winds', 'Wind', 'noun, accusative plural'], ['los.', 'loose', 'los', 'separable prefix of loslassen, “let loose”']],
  ],
  versions: [
  ] },

{ key: 'lermontov-parus', title: 'Парус', by: 'Mikhail Lermontov', lang: 'ru', tongue: 'Russian', where: '“The Sail”, written 1832; first of three stanzas',
  intro: 'Lermontov was seventeen.',
  lines: [
    [['Белеет', 'shows white', 'белеть', 'verb, present, third person singular', 'beléyet', 'A verb made from “white”: to be a white patch, to gleam white. English has no such verb.'], ['парус', 'sail', 'парус', 'noun, nominative singular', 'párus'], ['одинокой', 'lonely', 'одинокий', 'adjective, nominative masculine; an older ending kept for the rhyme', 'odinókoy']],
    [['В', 'in', 'в', 'preposition', 'v'], ['тумане', 'mist', 'туман', 'noun, prepositional singular', 'tumáne'], ['моря', 'of the sea', 'море', 'noun, genitive singular', 'mórya'], ['голубом!..', 'pale blue', 'голубой', 'adjective, prepositional masculine, with тумане: the mist is blue', 'golubóm', 'Russian has two basic blues. This is the light one, sky blue.']],
    [['Что', 'what', 'что', 'question word, accusative', 'chto'], ['ищет', 'seeks', 'искать', 'verb, present, third person singular', 'íshchet'], ['он', 'it', 'он', 'pronoun, masculine, standing for парус: “it”, or “he”', 'on'], ['в', 'in', 'в', 'preposition', 'v'], ['стране', 'land', 'страна', 'noun, prepositional singular', 'strané'], ['далёкой?', 'far', 'далёкий', 'adjective, prepositional feminine', 'dalyókoy']],
    [['Что', 'what', 'что', 'question word', 'chto'], ['кинул', 'left behind', 'кинуть', 'verb, past, masculine singular, perfective: threw, cast off, abandoned', 'kínul'], ['он', 'it', 'он', 'pronoun', 'on'], ['в', 'in', 'в', 'preposition', 'v'], ['краю', 'country', 'край', 'noun, locative singular: region, land', 'krayú'], ['родном?..', 'native', 'родной', 'adjective, prepositional masculine: one’s own, native, dear', 'rodnóm']],
  ],
  versions: [
  ] },

{ key: 'leopardi-infinito', title: 'L’infinito', by: 'Giacomo Leopardi', lang: 'it', tongue: 'Italian', where: 'Canti (written 1819), lines 1–3 of 15',
  intro: 'Leopardi wrote this at Recanati.',
  lines: [
    [['Sempre', 'always', 'sempre', 'adverb'], ['caro', 'dear', 'caro', 'adjective, masculine singular, with colle'], ['mi', 'to me', 'mi', 'pronoun, indirect object'], ['fu', 'was', 'essere', 'verb, past historic, third person singular'], ['quest’ermo', 'this lonely', 'ermo', 'questo joined to ermo', '', 'Ermo is a rare literary word for solitary, from the same root as “hermit”.'], ['colle,', 'hill', 'colle', 'noun, masculine singular']],
    [['e', 'and', 'e', 'conjunction'], ['questa', 'this', 'questo', 'demonstrative, feminine'], ['siepe,', 'hedge', 'siepe', 'noun, feminine singular'], ['che', 'which', 'che', 'relative pronoun, subject of esclude'], ['da', 'from', 'da', 'preposition'], ['tanta', 'so great', 'tanto', 'adjective, feminine singular'], ['parte', 'a part', 'parte', 'noun, feminine singular']],
    [['dell’ultimo', 'of the farthest', 'ultimo', 'di joined to the article and ultimo: last, outermost'], ['orizzonte', 'horizon', 'orizzonte', 'noun, masculine singular'], ['il', 'the', 'il', 'article'], ['guardo', 'gaze', 'guardo', 'noun, masculine singular; a poetic form of sguardo'], ['esclude.', 'shuts out', 'escludere', 'verb, present, third person singular', '', 'The hedge shuts the gaze out from the horizon. The Italian word order is hard to keep.']],
  ],
  versions: [
  ] },

{ key: 'du-bist-min', title: 'Dû bist mîn', by: 'Anonymous', lang: 'gmh', tongue: 'Middle High German', where: 'late twelfth century, Tegernsee manuscript; five of six lines',
  intro: 'The lines close a Latin letter from a woman to her teacher.',
  lines: [
    [['Dû', 'you', 'dû', 'pronoun, familiar singular'], ['bist', 'are', 'sîn', 'verb, present, second person singular'], ['mîn,', 'mine', 'mîn', 'possessive'], ['ich', 'I', 'ich', 'pronoun'], ['bin', 'am', 'sîn', 'verb, present, first person singular'], ['dîn:', 'yours', 'dîn', 'possessive']],
    [['des', 'of that', 'der', 'pronoun, genitive singular'], ['solt', 'shall', 'suln', 'verb, present, second person singular'], ['dû', 'you', 'dû', 'pronoun'], ['gewis', 'sure', 'gewis', 'adjective'], ['sîn.', 'be', 'sîn', 'infinitive; it rhymes with the possessives above']],
    [['dû', 'you', 'dû', 'pronoun'], ['bist', 'are', 'sîn', 'verb'], ['beslozzen', 'locked', 'besliezen', 'past participle: shut in, locked up']],
    [['in', 'in', 'in', 'preposition, with the dative'], ['mînem', 'my', 'mîn', 'possessive, dative'], ['herzen:', 'heart', 'herze', 'noun, dative singular']],
    [['verlorn', 'lost', 'verliesen', 'past participle'], ['ist', 'is', 'sîn', 'verb, present, third person singular'], ['das', 'the', 'der', 'article, neuter'], ['slüzzelîn:', 'little key', 'slüzzel', 'noun with the diminutive ending -lîn', '', 'Modern German Schlüsselein. The diminutive is affectionate.']],
  ],
  versions: [
  ] },

{ key: 'basho-grass', title: 'Summer grasses', by: 'Matsuo Bashō', lang: 'ja', tongue: 'Japanese', where: 'hokku of 1689, from The Narrow Road to the Deep North', cjk: true, join: '',
  intro: 'Bashō wrote this at Hiraizumi, where Minamoto no Yoshitsune and his men had died five centuries earlier.',
  lines: [
    [['夏草', 'summer grass', '夏草', 'noun: 夏 “summer” and 草 “grass”', 'natsukusa'], ['や', '(pause)', 'や', 'cutting word', 'ya']],
    [['兵', 'warriors', '兵', 'noun', 'tsuwamono', 'An old word for a soldier, a fighting man.'], ['ども', '(plural)', 'ども', 'plural ending, looking down a little on those it names', 'domo'], ['が', 'of', 'が', 'particle, here in its old possessive use', 'ga']],
    [['夢', 'dream', '夢', 'noun: one dream or many', 'yume', 'The dreams the warriors had, of glory, or the dream that their lives now seem.'], ['の', 'of', 'の', 'particle joining two nouns', 'no'], ['跡', 'trace', '跡', 'noun: a track, a mark left behind, a ruin, the site of something', 'ato']],
  ],
  versions: [
  ] },

{ key: 'apollinaire-mirabeau', title: 'Le Pont Mirabeau', by: 'Guillaume Apollinaire', lang: 'fr', tongue: 'French', where: 'Alcools (1913), first stanza',
  intro: 'Apollinaire removed all punctuation from Alcools in proof.',
  lines: [
    [['Sous', 'under', 'sous', 'preposition'], ['le', 'the', 'le', 'article'], ['pont', 'bridge', 'pont', 'noun, masculine singular'], ['Mirabeau', 'Mirabeau', 'Mirabeau', 'name of a bridge in western Paris'], ['coule', 'flows', 'couler', 'verb, present, third person singular; the subject follows it'], ['la', 'the', 'le', 'article, feminine'], ['Seine', 'Seine', 'Seine', 'name, the subject of coule']],
    [['Et', 'and', 'et', 'conjunction'], ['nos', 'our', 'notre', 'possessive, plural'], ['amours', 'loves', 'amour', 'noun, plural', '', 'With no punctuation, the loves either flow under the bridge with the river or are what he must remember.']],
    [['Faut-il', 'must it be', 'falloir', 'verb, present, impersonal, turned round as a question'], ['qu’il', 'that it', 'que', 'que joined to impersonal il'], ['m’en', 'me of it', 'en', 'me, “to me”, joined to en, “of it, of them”'], ['souvienne', 'be remembered', 'souvenir', 'verb, present subjunctive, impersonal', '', 'Il m’en souvient is an old, literary way to say “I remember it”: “it comes back to me”.']],
    [['La', 'the', 'le', 'article, feminine'], ['joie', 'joy', 'joie', 'noun, feminine singular'], ['venait', 'came', 'venir', 'verb, imperfect, third person singular: “used to come”'], ['toujours', 'always', 'toujours', 'adverb'], ['après', 'after', 'après', 'preposition'], ['la', 'the', 'le', 'article, feminine'], ['peine', 'pain', 'peine', 'noun, feminine singular: sorrow, trouble, pain']],
  ],
  versions: [
  ] },

{ key: 'dufu-spring', title: 'Spring View', by: 'Du Fu', lang: 'lzh', tongue: 'Classical Chinese', where: '春望, first four of eight lines', cjk: true, join: '',
  intro: 'Du Fu wrote this in 757 in Chang’an, then held by An Lushan’s rebels.',
  lines: [
    [['國', 'state', '', 'noun: the country, or its capital', 'guó'], ['破', 'broken', '', 'verb', 'pò'], ['山', 'mountains', '', 'noun', 'shān'], ['河', 'rivers', '', 'noun', 'hé'], ['在', 'remain', '', 'verb: exist, are there', 'zài']],
    [['城', 'city', '', 'noun: a walled city, or its wall', 'chéng'], ['春', 'spring', '', 'noun: “the city in spring”, “spring in the city”', 'chūn'], ['草', 'grass', '', 'noun', 'cǎo'], ['木', 'trees', '', 'noun', 'mù'], ['深', 'deep', '', 'adjective: thick, overgrown', 'shēn', 'Deep grass means that nobody is there to cut it.']],
    [['感', 'moved by', '', 'verb: to feel, be stirred by', 'gǎn'], ['時', 'the times', '', 'noun: the season, or the state of the age', 'shí'], ['花', 'flowers', '', 'noun', 'huā'], ['濺', 'splash', '', 'verb', 'jiàn'], ['淚', 'tears', '', 'noun', 'lèi', 'The flowers shed tears, or the flowers make him shed them. The line does not say who weeps.']],
    [['恨', 'grieving at', '', 'verb: to regret, resent, grieve over', 'hèn'], ['別', 'parting', '', 'noun: separation', 'bié'], ['鳥', 'birds', '', 'noun', 'niǎo'], ['驚', 'startle', '', 'verb', 'jīng'], ['心', 'heart', '', 'noun', 'xīn']],
  ],
  versions: [
    { id: 'bynner', who: 'Witter Bynner', short: 'Bynner', year: 1929, src: BYNNER, lines: ['Though a country be sundered, hills and rivers endure;', 'And spring comes green again to trees and grasses', 'Where petals have been shed like tears', 'And lonely birds have sung their grief.'] },
  ] },

{ key: 'machado-caminante', title: 'Caminante, no hay camino', by: 'Antonio Machado', lang: 'es', tongue: 'Spanish', where: 'Campos de Castilla (1912), Proverbios y cantares XXIX, lines 1–4',
  intro: '',
  lines: [
    [['Caminante,', 'walker', 'caminante', 'noun, address: one who walks, a wayfarer'], ['son', 'are', 'ser', 'verb, present, third person plural'], ['tus', 'your', 'tu', 'possessive, plural'], ['huellas', 'footprints', 'huella', 'noun, feminine plural: tracks, traces']],
    [['el', 'the', 'el', 'article'], ['camino', 'road', 'camino', 'noun, masculine singular: road, path, way'], ['y', 'and', 'y', 'conjunction'], ['nada', 'nothing', 'nada', 'pronoun'], ['más;', 'more', 'más', 'adverb: nada más, “nothing else”']],
    [['caminante,', 'walker', 'caminante', 'noun, address'], ['no', 'not', 'no', 'negative'], ['hay', 'there is', 'haber', 'verb, impersonal present'], ['camino,', 'road', 'camino', 'noun']],
    [['se', '(itself)', 'se', 'pronoun making the verb impersonal'], ['hace', 'makes', 'hacer', 'verb, present, third person singular: se hace, “is made”'], ['camino', 'road', 'camino', 'noun, with no article: “road”, “a road”'], ['al', 'on', 'a', 'a joined to el, before an infinitive: “on”, “in the act of”'], ['andar.', 'walking', 'andar', 'infinitive: to walk, to go']],
  ],
  versions: [
  ] },

{ key: 'tyutchev-russia', title: 'Умом Россию не понять', by: 'Fyodor Tyutchev', lang: 'ru', tongue: 'Russian', where: 'poem of 1866, complete',
  intro: '',
  lines: [
    [['Умом', 'with the mind', 'ум', 'noun, instrumental singular: mind, reason, intellect', 'umóm'], ['Россию', 'Russia', 'Россия', 'noun, accusative singular', 'Rossíyu'], ['не', 'not', 'не', 'negative', 'ne'], ['понять,', 'understand', 'понять', 'infinitive: with не, “cannot be understood”', 'ponyát’']],
    [['Аршином', 'by the yardstick', 'аршин', 'noun, instrumental singular', 'arshínom', 'The arshin was the standard Russian measure of length, about 71 centimetres.'], ['общим', 'common', 'общий', 'adjective, instrumental masculine: shared, general, the same for all', 'óbshchim'], ['не', 'not', 'не', 'negative', 'ne'], ['измерить:', 'measure', 'измерить', 'infinitive: “cannot be measured”', 'izmérit’']],
    [['У', 'with', 'у', 'preposition: у ней, “she has”', 'u'], ['ней', 'her', 'она', 'pronoun, genitive: Russia is feminine', 'ney'], ['особенная', 'particular', 'особенный', 'adjective, nominative feminine: special, of its own kind', 'osóbennaya'], ['стать —', 'build', 'стать', 'noun, nominative singular', 'stat’', 'The build or bearing of a body, said of people and of horses; by extension, character.']],
    [['В', 'in', 'в', 'preposition, with the accusative', 'v'], ['Россию', 'Russia', 'Россия', 'noun, accusative singular', 'Rossíyu'], ['можно', 'one can', 'можно', 'impersonal: “it is possible”', 'mózhno'], ['только', 'only', 'только', 'adverb', 'tól’ko'], ['верить.', 'believe', 'верить', 'infinitive: верить в, “to believe in”, as one believes in God', 'vérit’']],
  ],
  versions: [
  ] },
];
