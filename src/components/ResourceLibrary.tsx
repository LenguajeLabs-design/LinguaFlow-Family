import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, BookOpen, Headphones, MessageCircle, PencilLine, SpellCheck, Languages, Gamepad2, Globe2, Search, RotateCcw, ShieldCheck } from 'lucide-react'
import type { Language, LocalText } from '../data/content'
import { resources, resourceTitle, skillLabels, stageLabels, type ResourceSkill, type Stage } from '../data/resources'
import familyReading from '../assets/family/family-reading.jpg'
import { Card, Chip } from './ui'

const l = (en: string, zh: string, es: string, ko: string): LocalText => ({ en, zh, es, ko })
const copy = {
  back:l('Back to family home','返回家庭首页','Volver al inicio familiar','가족 홈으로 돌아가기'),
  subtitle:l('Find a good book, a short listening activity or a playful way to practise English. You don’t have to be an English expert to help.','找一本好书、一项简短的听力活动，或一种有趣的英语练习方式。即使您不是英语专家，也能帮助孩子。','Encuentre un buen libro, una actividad breve de escucha o una forma divertida de practicar inglés. No necesita ser experto en inglés para ayudar.','좋은 책, 짧은 듣기 활동, 재미있는 영어 연습을 찾아보세요. 영어 전문가가 아니어도 아이를 도울 수 있어요.'),
  alt:l('A family enjoying reading together','一家人一起阅读','Una familia leyendo junta','함께 책을 읽는 가족'),
  how:l('Make it a small daily habit','养成每天的小习惯','Un pequeño hábito diario','매일 작은 습관으로 만들어 보세요'),
  habit:l('Let your child choose. Try one activity for 5–15 minutes, then talk about it together in your home language or English. Enjoyment matters more than getting everything right.','让孩子选择。花5–15分钟做一项活动，再用家庭语言或英语一起聊一聊。享受过程比全部答对更重要。','Deje que su hijo elija. Prueben una actividad durante 5–15 minutos y después conversen en la lengua familiar o en inglés. Disfrutar importa más que acertarlo todo.','아이가 고르게 해 주세요. 5–15분 동안 활동 하나를 하고 집에서 쓰는 언어나 영어로 이야기를 나눠 보세요. 모두 맞히는 것보다 즐기는 것이 중요해요.'),
  browse:l('Find a resource','查找学习资源','Buscar un recurso','자료 찾아보기'),
  skill:l('What would you like to practise?','想练习哪方面？','¿Qué quieren practicar?','무엇을 연습하고 싶나요?'),
  all:l('All skills','全部技能','Todas las habilidades','모든 영역'),
  allAges:l('All ages','所有年龄','Todas las edades','모든 나이'),
  allStages:l('All English stages','所有英语阶段','Todas las etapas de inglés','모든 영어 단계'),
  age:l('Suggested age','建议年龄','Edad sugerida','권장 나이'),
  stage:l('English comfort level','英语熟练程度','Nivel de comodidad con el inglés','영어에 익숙한 정도'),
  query:l('Search websites or topics','搜索网站或主题','Buscar sitios o temas','웹사이트나 주제 검색'),
  clear:l('Reset filters','重置筛选','Restablecer filtros','필터 초기화'),
  noResults:l('No resources match yet. Try another age, skill or English stage.','没有匹配的资源。试试其他年龄、技能或英语阶段。','No hay recursos que coincidan. Pruebe otra edad, habilidad o etapa de inglés.','맞는 자료가 없어요. 다른 나이, 영역, 영어 수준을 선택해 보세요.'),
  tryIt:l('Try this together','试着一起做','Pruébenlo juntos','함께 해 보세요'),
  visit:l('Open website','打开网站','Abrir sitio web','웹사이트 열기'),
  agePrefix:l('Ages','年龄','Edades','나이'),
  safety:l('Before visiting a website','访问网站之前','Antes de visitar un sitio','웹사이트를 열기 전에'),
  safetyText:l('These are independent websites, not part of LinguaFlow Family. Check them together before use. Free content, accounts, advertisements and video access may change; availability in mainland China has not been verified. Avoid entering a child’s real name, personal details or posting publicly. The age and English-stage suggestions here are guides, not WIDA or CEFR assessments.','这些是独立网站，并非 LinguaFlow Family 的一部分。请先和孩子一起查看。免费内容、账户、广告和视频访问情况可能变化；尚未验证在中国大陆的可用性。请勿填写孩子的真实姓名、个人信息或公开发帖。此处的年龄和英语阶段仅供参考，并非 WIDA 或 CEFR 测评。','Estos sitios son independientes de LinguaFlow Family. Revísenlos juntos antes de usarlos. El contenido gratuito, las cuentas, los anuncios y los videos pueden cambiar; no se ha comprobado la disponibilidad en China continental. Eviten introducir el nombre real de su hijo, datos personales o publicar en público. Las edades y etapas son orientativas, no evaluaciones WIDA ni MCER.','이 사이트들은 LinguaFlow Family와 별개의 외부 사이트예요. 사용 전에 보호자와 함께 확인해 주세요. 무료 콘텐츠, 계정, 광고, 영상 접근은 바뀔 수 있고 중국 본토에서의 이용 가능 여부는 확인되지 않았어요. 아이의 실명이나 개인 정보를 입력하거나 공개 게시물을 올리지 마세요. 나이와 영어 단계는 참고용이며 WIDA나 CEFR 평가가 아니에요.'),
  review:l('Resource information checked against provider materials · January 2027','参考各网站官方资料核查 · 2027年1月','Información contrastada con los proveedores · enero de 2027','제공 기관의 자료를 참고해 확인 · 2027년 1월'),
  offline:l('If a website doesn’t load, try a screen-free family activity instead.','如果网站无法打开，可以试试不需要屏幕的亲子活动。','Si un sitio no carga, prueben una actividad familiar sin pantallas.','사이트가 열리지 않으면 화면 없이 즐길 수 있는 가족 활동을 해 보세요.'),
  activities:l('Explore family activities','浏览亲子活动','Explorar actividades familiares','가족 활동 살펴보기'),
}
const skills = Object.keys(skillLabels) as ResourceSkill[]
const stages = Object.keys(stageLabels) as Stage[]
const icons = { reading:BookOpen, listening:Headphones, speaking:MessageCircle, writing:PencilLine, phonics:SpellCheck, vocabulary:Languages, games:Gamepad2 }
const colors: Record<ResourceSkill, string> = {
  reading:'bg-teal-50 text-teal-800', listening:'bg-violet-50 text-violet-700', speaking:'bg-amber-50 text-amber-900', writing:'bg-violet-50 text-violet-700', phonics:'bg-teal-50 text-teal-800', vocabulary:'bg-amber-50 text-amber-900', games:'bg-violet-50 text-violet-700'
}
export function ResourceLibrary({lang, preferredAge}:{lang:Language; preferredAge:string}) {
  const [skill,setSkill] = useState<ResourceSkill|'all'>('all')
  const [age,setAge] = useState(['6–8','9–11','12–14'].includes(preferredAge) ? preferredAge : 'all')
  const [stage,setStage] = useState<Stage|'all'>('all')
  const [query,setQuery] = useState('')
  const filtered = resources.filter(r =>
    (skill === 'all' || r.skills.includes(skill)) &&
    (age === 'all' || r.ages.includes(age)) &&
    (stage === 'all' || r.stages.includes(stage)) &&
    (!query.trim() || [r.name,r.provider,r.description[lang],r.description.en,...r.skills.map(s=>skillLabels[s][lang])].join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
  )
  const reset = () => {setSkill('all');setAge('all');setStage('all');setQuery('')}
  const results = lang === 'zh' ? `${filtered.length} 项资源` : lang === 'es' ? `${filtered.length} ${filtered.length === 1 ? 'recurso' : 'recursos'}` : lang === 'ko' ? `자료 ${filtered.length}개` : `${filtered.length} ${filtered.length === 1 ? 'resource' : 'resources'}`
  return (
    <div className="px-4 pb-14 pt-7 md:px-8 md:pt-10">
      <div className="mx-auto max-w-6xl">
        <a href="#/today" className="mb-6 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold text-teal-700"><ArrowLeft size={17} aria-hidden="true"/>{copy.back[lang]}</a>
        <section className="grid items-stretch overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm md:grid-cols-[1.13fr_.87fr]">
          <div className="flex flex-col justify-center bg-gradient-to-br from-teal-50 via-white to-violet-50 p-7 md:p-11">
            <Globe2 size={29} className="mb-5 text-teal-700" aria-hidden="true"/>
            <h1 className="font-display max-w-[14ch] text-balance text-4xl font-bold leading-[1.05] tracking-[-.035em] text-stone-800 md:text-6xl">{resourceTitle[lang]}</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-stone-600 md:text-lg">{copy.subtitle[lang]}</p>
            <a href="#resource-filters" onClick={e=>{e.preventDefault();document.getElementById('resource-filters')?.scrollIntoView({block:'start',behavior:'instant'});document.getElementById('resource-heading')?.focus({preventScroll:true})}} className="lf-gradient mt-6 inline-flex min-h-12 w-fit items-center gap-2 rounded-full px-5 py-2 font-bold shadow-sm">{copy.browse[lang]}<ArrowUpRight size={18} aria-hidden="true"/></a>
          </div>
          <div className="relative min-h-56 md:min-h-[25rem]"><img src={familyReading} alt={copy.alt[lang]} className="absolute inset-0 h-full w-full object-cover object-[center_59%]" /></div>
        </section>
        <aside className="mt-5 flex items-start gap-4 rounded-2xl border border-teal-100 bg-teal-50/70 p-5 md:p-6">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-teal-700"><MessageCircle size={23} aria-hidden="true"/></span>
          <div><h2 className="font-bold text-stone-800">{copy.how[lang]}</h2><p className="mt-1 max-w-4xl text-sm leading-6 text-stone-600 md:text-base">{copy.habit[lang]}</p></div>
        </aside>
        <section id="resource-filters" className="mt-10 scroll-mt-24 md:mt-14">
          <h2 id="resource-heading" tabIndex={-1} className="font-display text-3xl font-bold tracking-tight text-stone-800 md:text-4xl">{copy.browse[lang]}</h2>
          <fieldset className="mt-5">
            <legend className="mb-3 text-sm font-bold text-stone-600">{copy.skill[lang]}</legend>
            <div className="flex flex-wrap gap-2">
              <button onClick={()=>setSkill('all')} aria-pressed={skill==='all'} className={`min-h-11 rounded-full border px-4 text-sm font-bold transition ${skill==='all'?'border-teal-700 bg-teal-700 text-white':'border-stone-200 bg-white text-stone-700 hover:border-teal-300'}`}>{copy.all[lang]}</button>
              {skills.map(s=>{const Icon=icons[s];return <button key={s} onClick={()=>setSkill(s)} aria-pressed={skill===s} className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-bold transition ${skill===s?'border-teal-700 bg-teal-700 text-white':'border-stone-200 bg-white text-stone-700 hover:border-teal-300'}`}><Icon size={17} aria-hidden="true"/>{skillLabels[s][lang]}</button>})}
            </div>
          </fieldset>
          <div className="mt-5 grid gap-3 md:grid-cols-[.8fr_1fr_1.3fr]">
            <label className="min-w-0"><span className="mb-1.5 block text-sm font-bold text-stone-600">{copy.age[lang]}</span><select value={age} onChange={e=>setAge(e.target.value)} className="min-h-12 w-full rounded-xl border border-stone-200 bg-white px-3 font-bold text-stone-700"><option value="all">{copy.allAges[lang]}</option>{['6–8','9–11','12–14'].map(a=><option key={a}>{a}</option>)}</select></label>
            <label className="min-w-0"><span className="mb-1.5 block text-sm font-bold text-stone-600">{copy.stage[lang]}</span><select value={stage} onChange={e=>setStage(e.target.value as Stage|'all')} className="min-h-12 w-full rounded-xl border border-stone-200 bg-white px-3 font-bold text-stone-700"><option value="all">{copy.allStages[lang]}</option>{stages.map(s=><option value={s} key={s}>{stageLabels[s][lang]}</option>)}</select></label>
            <label className="min-w-0"><span className="mb-1.5 block text-sm font-bold text-stone-600">{copy.query[lang]}</span><span className="flex min-h-12 items-center gap-2 rounded-xl border border-stone-200 bg-white px-3"><Search size={18} className="shrink-0 text-stone-500" aria-hidden="true"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={copy.query[lang]} className="min-w-0 flex-1 bg-transparent py-2 text-base text-stone-800 outline-none"/></span></label>
          </div>
          <div className="my-5 flex flex-wrap items-center justify-between gap-2"><p aria-live="polite" className="font-bold text-stone-600">{results}</p><button onClick={reset} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-bold text-teal-700"><RotateCcw size={15} aria-hidden="true"/>{copy.clear[lang]}</button></div>
          {filtered.length ? <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(r=>{const Icon=icons[r.skills[0]];return <Card key={r.id} className="flex min-w-0 flex-col p-5 md:p-6">
              <div className="mb-3 flex items-center justify-between gap-2"><span className={`grid size-11 shrink-0 place-items-center rounded-xl ${colors[r.skills[0]]}`}><Icon size={23} aria-hidden="true"/></span><span className="rounded-full bg-stone-50 px-3 py-1.5 text-xs font-bold text-stone-600">{copy.agePrefix[lang]} {r.ages.length > 1 ? `${r.ages[0].split('–')[0]}–${r.ages[r.ages.length-1].split('–')[1]}` : r.ages[0]}</span></div>
              <h3 className="text-xl font-black leading-tight text-stone-800">{r.name}</h3>
              <p className="mt-1 text-xs font-semibold leading-5 text-stone-500">{r.provider}</p>
              <p className="mt-3 text-sm leading-6 text-stone-600">{r.description[lang]}</p>
              <p className="mt-3 text-xs font-semibold leading-5 text-stone-500">{r.stages.map(s=>stageLabels[s][lang]).join(" · ")}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">{r.skills.map(s=><Chip key={s} className="bg-stone-50 px-2.5 text-stone-700">{skillLabels[s][lang]}</Chip>)}</div>
              <div className="my-4 flex-1 rounded-xl bg-stone-50 p-3.5"><p className="text-xs font-black text-teal-700">{copy.tryIt[lang]}</p><p className="mt-1.5 text-sm leading-6 text-stone-700">{r.tryIt[lang]}</p></div>
              <p className="text-sm font-bold text-stone-700">{r.access[lang]}</p>
              {r.note&&<p className="mt-1 text-xs leading-5 text-stone-500">{r.note[lang]}</p>}
              <a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`${copy.visit[lang]}: ${r.name}`} className="mt-4 inline-flex min-h-12 items-center justify-between gap-2 rounded-xl border border-teal-100 bg-teal-50 px-4 text-sm font-black text-teal-800 transition hover:border-teal-300 hover:bg-teal-100">{copy.visit[lang]}<ArrowUpRight size={18} aria-hidden="true"/></a>
            </Card>})}
          </div>:<Card className="p-7 text-stone-600">{copy.noResults[lang]} <button onClick={reset} className="ml-1 font-bold text-teal-700 underline">{copy.clear[lang]}</button></Card>}
        </section>
        <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-5 md:p-7">
          <div className="flex items-center gap-3"><ShieldCheck size={23} className="shrink-0 text-teal-700" aria-hidden="true"/><h2 className="text-lg font-black text-stone-800">{copy.safety[lang]}</h2></div>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-stone-600">{copy.safetyText[lang]}</p><p className="mt-4 text-xs text-stone-500">{copy.review[lang]}</p>
          <p className="mt-4 text-sm leading-6 text-stone-600">{copy.offline[lang]}</p><a href="#/activities" className="mt-2 inline-flex min-h-11 items-center gap-2 font-bold text-teal-700">{copy.activities[lang]}<ArrowUpRight size={17} aria-hidden="true"/></a>
        </section>
      </div>
    </div>
  )
}
