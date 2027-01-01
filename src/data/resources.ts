import type { LocalText } from './content'

const l = (en: string, zh: string, es: string, ko: string): LocalText => ({ en, zh, es, ko })
export type ResourceSkill = 'reading' | 'listening' | 'speaking' | 'writing' | 'phonics' | 'vocabulary' | 'games'
export type Stage = 'starting' | 'developing' | 'confident'
export type Resource = {
  id: string; name: string; provider: string; url: string; source: string; skills: ResourceSkill[];
  ages: string[]; stages: Stage[]; description: LocalText; tryIt: LocalText; access: LocalText; note?: LocalText
}
export const resourceTitle = l('Practise English at home', '在家练习英语', 'Practicar inglés en casa', '집에서 영어 연습하기')
export const resourceLinkDetail = l('Find books, games and useful websites for your child.', '查找适合孩子的图书、游戏和实用网站。', 'Encuentre libros, juegos y sitios web útiles para su hijo.', '아이에게 맞는 책, 게임, 유용한 웹사이트를 찾아보세요.')
export const skillLabels: Record<ResourceSkill, LocalText> = {
  reading: l('Reading','阅读','Lectura','읽기'),
  listening: l('Listening','听力','Comprensión oral','듣기'),
  speaking: l('Speaking','口语','Expresión oral','말하기'),
  writing: l('Writing','写作','Escritura','쓰기'),
  phonics: l('Phonics & spelling','自然拼读与拼写','Fonética y ortografía','파닉스와 철자'),
  vocabulary: l('Vocabulary','词汇','Vocabulario','어휘'),
  games: l('Games','游戏','Juegos','게임'),
}
export const stageLabels: Record<Stage, LocalText> = {
  starting: l('Just starting English','英语入门','Primeros pasos en inglés','영어를 막 시작한 아이'),
  developing: l('Building English','英语发展中','Desarrollando el inglés','영어를 익혀 가는 아이'),
  confident: l('More independent','较独立地使用英语','Mayor autonomía','좀 더 독립적으로 하는 아이'),
}
const free = l('Free activities','免费活动','Actividades gratuitas','무료 활동')
const freeBooks = l('Free books · no account needed','免费图书 · 无需账户','Libros gratis · sin cuenta','무료 도서 · 계정 불필요')
export const resources: Resource[] = [
  {
    id:'unite', name:'Unite for Literacy', provider:'Unite Books', url:'https://www.uniteforliteracy.com/', source:'https://www.unitebooks.com/read/unite-for-literacy-online-library', skills:['reading','listening','vocabulary'], ages:['6–8','9–11'], stages:['starting','developing'],
    description:l('Short picture books with real photographs and narration in many languages. A particularly welcoming place for children new to English.','带有真实照片和多语言朗读的简短图画书，特别适合刚开始学习英语的孩子。','Libros ilustrados breves con fotografías reales y narración en muchos idiomas. Ideal para comenzar con el inglés.','실제 사진과 여러 언어의 낭독이 있는 짧은 그림책이에요. 영어를 처음 배우는 아이에게 특히 좋아요.'),
    tryIt:l('Listen in your home language, then in English. Ask your child to tell you one thing they learned.','先听家庭语言，再听英语。请孩子说说学到的一件事。','Escuchen primero en su idioma familiar y después en inglés. Pida a su hijo que cuente algo que aprendió.','가정의 언어로 먼저 듣고 영어로 다시 들어 보세요. 새로 알게 된 것 하나를 이야기해 보세요.'),
    access:freeBooks
  },
  {
    id:'british-kids', name:'LearnEnglish Kids', provider:'British Council', url:'https://learnenglishkids.britishcouncil.org/', source:'https://learnenglishkids.britishcouncil.org/', skills:['reading','listening','speaking','writing','vocabulary','games'], ages:['6–8','9–11'], stages:['starting','developing'],
    description:l('Stories, word games, songs, printable activities and language practice for primary-age learners.','适合小学年龄孩子的故事、单词游戏、歌曲、可打印活动和语言练习。','Cuentos, juegos de palabras, canciones, fichas imprimibles y práctica para niños de primaria.','초등학생을 위한 이야기, 단어 게임, 노래, 인쇄 활동지와 영어 연습이 있어요.'),
    tryIt:l('Choose one topic your child enjoys. Learn three new words and use them in a conversation.','选择孩子喜欢的主题。学习三个新词，并在对话中使用。','Elijan un tema que le guste. Aprendan tres palabras nuevas y úsenlas en una conversación.','아이가 좋아하는 주제를 골라 새 단어 세 개를 배우고 대화에서 사용해 보세요.'),
    access:free
  },
  {
    id:'lets-read',name:'Let’s Read',provider:'The Asia Foundation',url:'https://www.letsreadasia.org/',source:'https://asiafoundation.org/program/lets-read/',skills:['reading','vocabulary'],ages:['6–8','9–11'],stages:['starting','developing'],
    description:l('An open digital library of illustrated stories from Asia and beyond, with books in English and many home languages.','汇集亚洲及其他地区图画故事的免费数字图书馆，包含英语和多种家庭语言。','Biblioteca digital abierta de cuentos ilustrados de Asia y otros lugares, en inglés y muchos idiomas familiares.','아시아와 여러 지역의 그림책을 영어 및 다양한 가정 언어로 읽을 수 있는 열린 디지털 도서관이에요.'),
    tryIt:l('Find a familiar story in two languages when available. Compare the pictures and retell it together.','如果有双语版本，找一个熟悉的故事。看看图画，一起复述故事。','Busquen un cuento familiar en dos idiomas, si está disponible. Comparen las imágenes y cuéntenlo juntos.','같은 이야기를 두 언어로 찾을 수 있다면 그림을 비교하고 함께 다시 이야기해 보세요.'),
    access:freeBooks
  },
  {
    id:'monster',name:'Teach Your Monster to Read',provider:'Teach Your Monster',url:'https://www.teachyourmonster.org/teach-your-monster-to-read/',source:'https://www.teachyourmonster.org/teach-your-monster-to-read/',skills:['phonics','reading','games'],ages:['6–8','9–11'],stages:['starting'],
    description:l('A playful phonics adventure for children learning letter sounds, blending and early reading.','通过趣味冒险学习字母发音、拼读和早期阅读。','Una aventura de fonética para aprender sonidos de letras, unir sonidos y empezar a leer.','글자 소리, 소리를 합쳐 읽기, 기초 읽기를 배우는 파닉스 모험 게임이에요.'),
    tryIt:l('Ask the teacher which sounds your child is learning. Play for ten minutes on a computer.','问老师孩子正在学习哪些发音。在电脑上玩十分钟。','Pregunte al docente qué sonidos está aprendiendo su hijo. Jueguen diez minutos en una computadora.','선생님에게 배우고 있는 소리를 물어보고 컴퓨터로 10분 연습해 보세요.'),
    access:l('Free on computer · account required','电脑网页版免费 · 需注册','Gratis en computadora · requiere cuenta','컴퓨터 웹 무료 · 계정 필요'),
    note:l('Mobile apps may require payment.','手机应用可能收费。','Las aplicaciones móviles pueden ser de pago.','모바일 앱은 유료일 수 있어요.')
  },
  {
    id:'oxford',name:'Oxford Owl',provider:'Oxford University Press',url:'https://www.oxfordowl.co.uk/pages/library-page',source:'https://www.oxfordowl.co.uk/pages/library-page',skills:['reading','phonics'],ages:['6–8','9–11'],stages:['starting','developing'],
    description:l('Free eBooks for ages 3–11, including levelled and phonics readers. Choose a book that feels comfortably readable.','为3–11岁儿童提供免费电子书，包括分级读物和自然拼读读物。选择孩子读起来较轻松的书。','Libros digitales gratuitos para edades de 3 a 11 años, incluidos lectores por niveles y de fonética. Elijan uno que resulte cómodo.','3–11세를 위한 무료 전자책으로, 수준별 리더와 파닉스 책이 있어요. 부담 없이 읽을 책을 골라 주세요.'),
    tryIt:l('Read the same short book twice. Talk about the meaning rather than trying to correct every sound.','同一本短书读两遍，聊聊内容，不必纠正每个发音。','Lean dos veces el mismo libro corto. Hablen del significado, sin corregir cada sonido.','짧은 책을 두 번 읽고 모든 소리를 고치기보다 내용에 대해 이야기해 보세요.'),
    access:l('Free eBooks · adult registration','免费电子书 · 家长注册','Libros gratis · registro de un adulto','무료 전자책 · 보호자 가입')
  },
  {
    id:'storyline',name:'Storyline Online',provider:'SAG-AFTRA Foundation',url:'https://storylineonline.net/',source:'https://storylineonline.net/',skills:['listening','reading'],ages:['6–8','9–11'],stages:['developing','confident'],
    description:l('Illustrated picture books read aloud by actors. Good for hearing expressive English and enjoying stories together.','由演员朗读的图画书，帮助孩子感受生动的英语，一起享受故事。','Álbumes ilustrados leídos por actores. Útiles para escuchar inglés expresivo y disfrutar historias juntos.','배우들이 읽어 주는 그림책이에요. 표현이 풍부한 영어를 듣고 함께 이야기를 즐겨 보세요.'),
    tryIt:l('Pause before the ending and guess what will happen. Discuss in any language.','结尾前暂停，猜猜接下来会发生什么。可以用任何语言讨论。','Hagan una pausa antes del final y predigan qué pasará. Conversen en cualquier idioma.','결말 전에 멈추고 다음에 무슨 일이 일어날지 예상해 보세요. 어떤 언어든 좋아요.'),
    access:l('Free read-aloud videos','免费朗读视频','Videos gratuitos de lectura','무료 낭독 영상'),
    note:l('Video playback may vary by country or network.','视频播放可能因国家或网络而异。','La reproducción puede variar según el país o la red.','국가나 네트워크에 따라 영상 재생이 다를 수 있어요.')
  },
  {
    id:'ufli',name:'UFLI Home Support',provider:'University of Florida Literacy Institute',url:'https://ufli.education.ufl.edu/foundations/home/',source:'https://ufli.education.ufl.edu/foundations/home/',skills:['phonics','reading'],ages:['6–8','9–11','12–14'],stages:['starting'],
    description:l('Home practice guidance and printable alphabet tiles for families whose children are learning phonics, especially with UFLI Foundations.','为学习自然拼读的孩子家庭提供居家练习指导和可打印字母卡，尤其适合使用 UFLI Foundations 的孩子。','Guía de práctica en casa y letras imprimibles para familias cuyos hijos aprenden fonética, especialmente con UFLI Foundations.','파닉스를 배우는 아이, 특히 UFLI Foundations를 사용하는 가정을 위한 연습 안내와 인쇄용 알파벳 타일이에요.'),
    tryIt:l('Ask your child’s teacher for the matching lesson. Build a word with letter tiles, change one sound, and read the new word.','问老师对应的课程。用字母卡拼一个词，换一个音，再读新词。','Pida al docente la lección correspondiente. Formen una palabra con letras, cambien un sonido y lean la nueva palabra.','선생님에게 맞는 차시를 확인하세요. 글자 타일로 단어를 만든 뒤 소리 하나를 바꾸고 새 단어를 읽어 보세요.'),
    access:l('Free printable materials','免费打印材料','Material imprimible gratuito','무료 인쇄 자료')
  },
  {
    id:'english-activities',name:'English Activities',provider:'English Activities',url:'https://www.englishactivities.net/',source:'https://www.englishactivities.net/forparents',skills:['listening','vocabulary','games'],ages:['6–8','9–11','12–14'],stages:['starting','developing'],
    description:l('Topic-based picture and audio lessons with short practice games and quizzes. Useful for everyday English vocabulary.','以主题为中心的图片和音频课程，配有小游戏和测验，适合学习日常英语词汇。','Lecciones por temas con imágenes y audio, juegos breves y cuestionarios. Útil para vocabulario cotidiano.','주제별 그림과 오디오 수업, 짧은 게임과 퀴즈가 있어요. 일상 영어 어휘에 도움이 돼요.'),
    tryIt:l('Choose a topic such as food or animals. Complete the lesson before playing a game.','选择食物、动物等主题，先完成课程，再玩游戏。','Elijan un tema como alimentos o animales. Completen la lección antes de jugar.','음식이나 동물 같은 주제를 골라 수업을 먼저 하고 게임을 해 보세요.'),
    access:free,
    note:l('The site has public scoreboards; avoid real names.','网站有公开排行榜，请勿使用真实姓名。','Hay marcadores públicos; eviten los nombres reales.','공개 순위표가 있으니 실명은 사용하지 마세요.')
  },
  {
    id:'kids-writing',name:'Writing Practice',provider:'British Council · LearnEnglish Kids',url:'https://learnenglishkids.britishcouncil.org/read-write/writing-practice',source:'https://learnenglishkids.britishcouncil.org/read-write/writing-practice',skills:['writing','reading'],ages:['6–8','9–11'],stages:['starting','developing'],
    description:l('Short examples and printable writing exercises across three levels. Useful for children who need to see what a text can look like.','三级短文范例和可打印写作练习，帮助孩子了解不同文章的写法。','Modelos breves y ejercicios imprimibles de escritura en tres niveles. Ayudan a ver cómo se organiza un texto.','세 가지 수준의 짧은 예문과 인쇄용 쓰기 활동이 있어 글의 형태를 익히기 좋아요.'),
    tryIt:l('Read a model together. Talk about your child’s own idea, then write a similar text on paper.','一起读范文，谈谈孩子自己的想法，再在纸上写一篇类似的文章。','Lean un modelo juntos. Conversen sobre la idea de su hijo y escriban un texto parecido en papel.','예문을 같이 읽고 아이의 생각을 이야기한 뒤 종이에 비슷한 글을 써 보세요.'),
    access:free
  },
  {
    id:'speak-spell',name:'Speak and Spell',provider:'British Council · LearnEnglish Kids',url:'https://learnenglishkids.britishcouncil.org/speak-spell',source:'https://learnenglishkids.britishcouncil.org/speak-spell',skills:['speaking','listening','phonics','games'],ages:['6–8','9–11'],stages:['starting','developing'],
    description:l('Short stories, sound activities and games for practising English sounds and spelling.','通过短故事、声音活动和游戏练习英语发音与拼写。','Cuentos breves, actividades de sonidos y juegos para practicar la pronunciación y la ortografía.','짧은 이야기와 소리 활동, 게임으로 영어 소리와 철자를 연습해요.'),
    tryIt:l('Listen, repeat a few words together, then find something at home with the same sound.','听一听，一起重复几个单词，再在家里找找含有同样发音的物品。','Escuchen, repitan unas palabras y busquen algo en casa con el mismo sonido.','듣고 몇 단어를 함께 따라 한 뒤 같은 소리가 들어간 물건을 집에서 찾아보세요.'),
    access:free
  },
  {
    id:'teens',name:'LearnEnglish Teens',provider:'British Council',url:'https://learnenglishteens.britishcouncil.org/skills',source:'https://learnenglishteens.britishcouncil.org/skills',skills:['reading','listening','speaking','writing','vocabulary'],ages:['12–14'],stages:['starting','developing','confident'],
    description:l('Age-appropriate reading, listening, speaking and writing activities organised by English proficiency.','适合青少年的阅读、听力、口语和写作活动，按英语水平分类。','Actividades de lectura, comprensión oral, expresión oral y escritura para adolescentes, organizadas por nivel.','청소년을 위한 읽기, 듣기, 말하기, 쓰기 활동이 영어 수준별로 정리되어 있어요.'),
    tryIt:l('Choose a skill and a manageable level. Discuss the topic afterwards in any language.','选择一项技能和合适的水平，之后用任意语言聊聊这个主题。','Elijan una habilidad y un nivel manejable. Después conversen sobre el tema en cualquier idioma.','한 가지 영역과 무리 없는 수준을 골라 연습하고 어떤 언어로든 주제에 대해 이야기해 보세요.'),
    access:free
  },
  {
    id:'elllo',name:'ELLLO',provider:'English Listening Lesson Library Online',url:'https://www.elllo.org/',source:'https://www.elllo.org/',skills:['listening','speaking','vocabulary'],ages:['12–14'],stages:['starting','developing','confident'],
    description:l('Short listening lessons with different English speakers; many include transcripts, vocabulary and a quiz.','不同英语使用者的简短听力课程，许多附有文本、词汇和测验。','Lecciones breves de escucha con distintos hablantes de inglés; muchas incluyen transcripción, vocabulario y un cuestionario.','다양한 영어 화자의 짧은 듣기 수업이에요. 많은 수업에 대본, 어휘, 퀴즈가 있어요.'),
    tryIt:l('Start with a familiar topic. Listen once for meaning and again with the transcript.','从熟悉的主题开始。第一次听大意，第二次结合文本听。','Empiecen con un tema conocido. Escuchen una vez para entender y otra con la transcripción.','익숙한 주제로 시작해서 먼저 의미를 듣고, 다음에는 대본을 보며 들어 보세요.'),
    access:free,
    note:l('An adult should choose age-appropriate topics.','请家长选择适龄主题。','Un adulto debe elegir temas adecuados para la edad.','보호자가 나이에 맞는 주제를 골라 주세요.')
  },
  {
    id:'cambridge',name:'Cambridge English Activities',provider:'Cambridge English',url:'https://www.cambridgeenglish.org/learning-english/activities-for-learners/?level=basic',source:'https://www.cambridgeenglish.org/learning-english/activities-for-learners/?level=basic&skill=grammar%2Creading%2Cspeaking',skills:['reading','listening','speaking','writing','vocabulary'],ages:['9–11','12–14'],stages:['starting','developing','confident'],
    description:l('Short skill-based practice tasks. Begin with the Basic A1–A2 filter, then choose a harder level if it feels too easy.','简短的分技能练习。先选基础 A1–A2，太简单时再提高难度。','Actividades breves por habilidad. Empiecen con el nivel básico A1–A2 y suban de nivel si resulta fácil.','영어 영역별 짧은 연습이에요. 기초 A1–A2부터 시작해 너무 쉽다면 수준을 올려 보세요.'),
    tryIt:l('Choose a five-minute task. Ask your child to explain one answer or use a new word in a sentence.','选一个五分钟活动。请孩子解释一个答案或用新词造句。','Elijan una actividad de cinco minutos. Pida a su hijo que explique una respuesta o use una palabra nueva en una oración.','5분짜리 활동을 고르고 답 하나를 설명하거나 새 단어로 문장을 만들어 보세요.'),
    access:free,
    note:l('Some topics are for adults; choose together.','部分主题面向成人，请一起选择。','Algunos temas son para adultos; elijan juntos.','일부 주제는 성인용이므로 함께 골라 주세요.')
  }
]
