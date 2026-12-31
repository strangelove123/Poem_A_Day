/* How to say each word in the languages written in our alphabet, by language and then by the word as printed (small letters, no punctuation).
   Capitals mark the stressed part. (n) is a nasal vowel, not a full n. kh is the sound in "loch". Other languages have their sound in poems.js.
   Latin is in the classical pronunciation, Spanish and Portuguese as in Spain and Portugal. Old Norse and medieval French and German are reconstructions, so approximate. */
const SOUNDS = {
la: {
  'odi': 'OH-dee', 'et': 'et', 'amo': 'AH-moh', 'quare': 'KWAH-ray', 'id': 'id', 'faciam': 'FAH-kee-ahm', 'fortasse': 'for-TAHSS-eh', 'requiris': 'reh-KWEE-riss',
  'nescio': 'NESS-kee-oh', 'sed': 'sed', 'fieri': 'FEE-eh-ree', 'sentio': 'SEN-tee-oh', 'excrucior': 'ex-KROO-kee-or',
  'animula': 'ah-NIM-oo-lah', 'vagula': 'WAH-goo-lah', 'blandula': 'BLAHN-doo-lah', 'hospes': 'HOSS-pess', 'comesque': 'koh-MESS-kweh', 'corporis': 'KOR-por-iss',
  'quae': 'kwye', 'nunc': 'noonk', 'abibis': 'ah-BEE-biss', 'in': 'in', 'loca': 'LOK-ah', 'pallidula': 'pahl-LID-oo-lah', 'rigida': 'RIG-id-ah', 'nudula': 'NOO-doo-lah',
  'nec': 'nek', 'ut': 'oot', 'soles': 'SOL-ayss', 'dabis': 'DAH-biss', 'iocos': 'YOK-ohss',
  'vivamus': 'wee-WAH-mooss', 'mea': 'MEH-ah', 'lesbia': 'LESS-bee-ah', 'atque': 'AHT-kweh', 'amemus': 'ah-MAY-mooss', 'rumoresque': 'roo-moh-RAYSS-kweh', 'senum': 'SEN-oom',
  'severiorum': 'seh-weh-ree-OH-room', 'omnes': 'OM-nayss', 'unius': 'OO-nee-ooss', 'aestimemus': 'eye-stee-MAY-mooss', 'assis': 'AHSS-iss',
},
it: {
  'nel': 'nel', 'mezzo': 'MED-dzoh', 'del': 'del', 'cammin': 'kahm-MEEN', 'di': 'dee', 'nostra': 'NOSS-trah', 'vita': 'VEE-tah', 'mi': 'mee', 'ritrovai': 'ree-troh-VYE',
  'per': 'pair', 'una': 'OO-nah', 'selva': 'SEL-vah', 'oscura': 'oss-KOO-rah', 'ché': 'kay', 'la': 'lah', 'diritta': 'dee-REET-tah', 'via': 'VEE-ah', 'era': 'EH-rah', 'smarrita': 'zmahr-REE-tah',
  'sempre': 'SEM-preh', 'caro': 'KAH-roh', 'fu': 'foo', 'quest’ermo': 'kwess-TAIR-moh', 'colle': 'KOL-leh', 'e': 'ay', 'questa': 'KWESS-tah', 'siepe': 'SYEH-peh', 'che': 'kay', 'da': 'dah',
  'tanta': 'TAHN-tah', 'parte': 'PAR-teh', 'dell’ultimo': 'del-LOOL-tee-moh', 'orizzonte': 'oh-reed-DZOHN-teh', 'il': 'eel', 'guardo': 'GWAR-doh', 'esclude': 'ess-KLOO-deh',
},
de: {
  'über': 'EW-ber', 'allen': 'AH-len', 'gipfeln': 'GIP-feln', 'ist': 'ist', 'ruh': 'roo', 'in': 'in', 'wipfeln': 'VIP-feln', 'spürest': 'SHPEW-rest', 'du': 'doo', 'kaum': 'kowm', 'einen': 'EYE-nen', 'hauch': 'howkh',
  'bist': 'bist', 'wie': 'vee', 'eine': 'EYE-nuh', 'blume': 'BLOO-muh', 'so': 'zoh', 'hold': 'holt', 'und': 'oont', 'schön': 'shurn (silent r)', 'rein': 'rine', 'ich': 'ikh', 'schau’': 'show (rhymes with now)', 'dich': 'dikh', 'an': 'ahn',
  'wehmut': 'VAY-moot', 'schleicht': 'shlykht', 'mir': 'meer', 'ins': 'inss', 'herz': 'hairts', 'hinein': 'hin-INE',
  'herr': 'hair', 'es': 'ess', 'zeit': 'tsite', 'der': 'dair', 'sommer': 'ZOM-er', 'war': 'var', 'sehr': 'zair', 'groß': 'grohss', 'leg': 'layk', 'deinen': 'DYE-nen', 'schatten': 'SHAHT-en', 'auf': 'owf', 'die': 'dee',
  'sonnenuhren': 'ZON-en-oo-ren', 'den': 'dayn', 'fluren': 'FLOO-ren', 'laß': 'lahss', 'winde': 'VIN-duh', 'los': 'lohss',
},
fr: {
  'il': 'eel', 'pleure': 'plur', 'dans': 'dah(n)', 'mon': 'moh(n)', 'cœur': 'kur', 'comme': 'kum', 'pleut': 'pluh', 'sur': 'sewr', 'la': 'lah', 'ville': 'veel', 'quelle': 'kel', 'est': 'eh', 'cette': 'set',
  'langueur': 'lah(n)-GUR', 'qui': 'kee', 'pénètre': 'pay-NET-ruh', 'sous': 'soo', 'le': 'luh', 'pont': 'poh(n)', 'mirabeau': 'mee-rah-BOH', 'coule': 'kool', 'seine': 'sen', 'et': 'ay', 'nos': 'noh', 'amours': 'ah-MOOR',
  'faut-il': 'foh-TEEL', 'qu’il': 'keel', 'm’en': 'mah(n)', 'souvienne': 'soo-VYEN', 'joie': 'zhwah', 'venait': 'vuh-NEH', 'toujours': 'too-ZHOOR', 'après': 'ah-PREH', 'peine': 'pen',
},
es: {
  'en': 'en', 'una': 'OO-nah', 'noche': 'NOH-cheh', 'oscura': 'oss-KOO-rah', 'con': 'kon', 'ansias': 'AHN-syahss', 'amores': 'ah-MOH-ress', 'inflamada': 'een-flah-MAH-dah', 'oh': 'oh', 'dichosa': 'dee-CHOH-sah', 'ventura': 'ben-TOO-rah',
  'salí': 'sah-LEE', 'sin': 'seen', 'ser': 'sair', 'notada': 'noh-TAH-dah', 'estando': 'ess-TAHN-doh', 'ya': 'yah', 'mi': 'mee', 'casa': 'KAH-sah', 'sosegada': 'soh-seh-GAH-dah',
  'qué': 'keh', 'es': 'ess', 'poesía': 'poh-eh-SEE-ah', 'dices': 'DEE-thess', 'mientras': 'MYEN-trahss', 'clavas': 'KLAH-bahss', 'pupila': 'poo-PEE-lah', 'tu': 'too', 'azul': 'ah-THOOL', 'y': 'ee', 'tú': 'too', 'me': 'meh', 'lo': 'loh',
  'preguntas': 'preh-GOON-tahss', 'eres': 'EH-ress',
  'caminante': 'kah-mee-NAHN-teh', 'son': 'sohn', 'tus': 'tooss', 'huellas': 'WEH-yahss', 'el': 'el', 'camino': 'kah-MEE-noh', 'nada': 'NAH-dah', 'más': 'mahss', 'no': 'noh', 'hay': 'eye', 'se': 'seh', 'hace': 'AH-theh', 'al': 'ahl', 'andar': 'ahn-DAR',
},
pt: {
  'amor': 'uh-MOR', 'é': 'eh', 'um': 'oo(n)', 'fogo': 'FOH-goo', 'que': 'kuh', 'arde': 'AR-duh', 'sem': 'say(n)', 'se': 'suh', 'ver': 'vair', 'ferida': 'fuh-REE-duh', 'dói': 'doy', 'e': 'ee', 'não': 'now(n)', 'sente': 'SEN-tuh',
  'contentamento': 'kon-ten-tuh-MEN-too', 'descontente': 'desh-kon-TEN-tuh', 'dor': 'dor', 'desatina': 'duh-zuh-TEE-nuh', 'doer': 'doo-AIR',
},
non: {
  'deyr': 'dayr', 'fé': 'fay', 'deyja': 'DAY-yah', 'frændr': 'FRAN-dr', 'sjalfr': 'SYAHLV-r', 'it': 'it', 'sama': 'SAH-mah', 'en': 'en', 'orðstírr': 'ORTH-steer', 'aldregi': 'AHL-dreh-ghee', 'hveim': 'hwaym', 'er': 'air', 'sér': 'sair', 'góðan': 'GOH-thahn', 'getr': 'GET-r',
},
frm: {
  'prince': 'PRA(n)-suh', 'n’enquerez': 'nah(n)-kuh-RAY', 'de': 'duh', 'sepmaine': 'suh-MEH-nuh', 'où': 'oo', 'elles': 'EL-luh', 'sont': 'soh(n)', 'ne': 'nuh', 'cest': 'set', 'an': 'ah(n)', 'qu’à': 'kah', 'ce': 'suh', 'refrain': 'ruh-FRA(n)',
  'vous': 'voo', 'remaine': 'ruh-MEH-nuh', 'mais': 'meh', 'les': 'lay', 'neiges': 'NEH-zhuh', 'd’antan': 'dah(n)-TAH(n)',
},
gmh: {
  'dû': 'doo', 'bist': 'bist', 'mîn': 'meen', 'ich': 'ikh', 'bin': 'bin', 'dîn': 'deen', 'des': 'dess', 'solt': 'solt', 'gewis': 'geh-WISS', 'sîn': 'seen', 'beslozzen': 'beh-SLOSS-en', 'in': 'in', 'mînem': 'MEE-nem', 'herzen': 'HAIR-tsen',
  'verlorn': 'fer-LORN', 'ist': 'ist', 'das': 'dahss', 'slüzzelîn': 'SLEWSS-eh-leen',
},
};
