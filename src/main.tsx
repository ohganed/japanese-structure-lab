import React,{useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {copy,examples,paths,locales} from './data';
import './style.css';
import FormAtlas from './FormAtlas';
import ConnectionLab from './ConnectionLab';
import SentenceFrames from './SentenceFrames';
import ParticleAtlas from './ParticleAtlas';
import StructureNetwork from './StructureNetwork';
import DeepStructure from './DeepStructure';
import ReverseLab from './ReverseLab';
import ContrastAtlas from './ContrastAtlas';
import PackageLab from './PackageLab';
import MultiPackage from './MultiPackage';
import AmbiguityLab from './AmbiguityLab';
import PredicateAtlas from './PredicateAtlas';
import Course from './Course';
import ReconstructionLab from './ReconstructionLab';
import SoundLab from './SoundLab';
type Lang=typeof locales[number];
function App(){
const [lang,setLang]=useState<Lang>(()=>{try{const x=localStorage.getItem('jsl-lang');return locales.includes(x as Lang)?x as Lang:'ja'}catch{return 'ja'}});
const [tab,setTab]=useState(11),[form,setForm]=useState(0),[path,setPath]=useState(0),[part,setPart]=useState(0),[clause,setClause]=useState('彼が来た'),[nom,setNom]=useState(false),[topic,setTopic]=useState(0);
const t=copy[lang];const tabs=[...t.tabs,({ja:'構造ネットワーク',en:'Structure network',fr:'Réseau des structures',ru:'Сеть структур'})[lang],({ja:'構造探究教本',en:'Structural discovery',fr:'Découverte structurale',ru:'Исследование структуры'})[lang],({ja:'逆方向分析',en:'Reverse analysis',fr:'Analyse inverse',ru:'Обратный анализ'})[lang],({ja:'構造比較',en:'Structural contrasts',fr:'Contrastes structuraux',ru:'Структурные контрасты'})[lang],({ja:'構造パッケージ',en:'Structure packages',fr:'Unités structurales',ru:'Структурные блоки'})[lang],({ja:'構造の曖昧性',en:'Structural ambiguity',fr:'Ambiguïté structurale',ru:'Неоднозначность структуры'})[lang],({ja:'述語構造',en:'Predicate structures',fr:'Structures prédicatives',ru:'Структуры предикатов'})[lang],({ja:'日本語講座',en:'Japanese course',fr:'Cours de japonais',ru:'Курс японского'})[lang],({ja:'構造復元',en:'Reconstruction',fr:'Reconstruction',ru:'Восстановление структуры'})[lang],({ja:'文字と音',en:'Scripts and sounds',fr:'Écriture et sons',ru:'Письмо и звуки'})[lang]];useEffect(()=>{document.documentElement.lang=lang;try{localStorage.setItem('jsl-lang',lang)}catch{}},[lang]);
const topics=[['象は','鼻が','長い'],['日本は','山が','多い'],['今日は','風が','強い']];
return <main><header><div className="row" aria-label="Language">{locales.map((l,i)=><button key={l} aria-pressed={lang===l} onClick={()=>setLang(l)}>{['日本語','English','Français','Русский'][i]}</button>)}</div><h1>{t.title}</h1><p>{t.sub}</p><p>{t.intro}</p><small>v0.18 · {t.status}</small></header><nav>{[11,...tabs.map((_,i)=>i).filter(i=>i!==11)].map(i=><button key={i} aria-pressed={tab===i} onClick={()=>setTab(i)}>{tabs[i]}</button>)}</nav>
<section><h2>{tabs[tab]}</h2>
{tab===0&&<><p>{t.formNote}</p><div className="row">{t.forms.map((s,i)=><button key={i} aria-pressed={form===i} onClick={()=>setForm(i)}>{s}</button>)}</div><div className="scroll"><table><thead><tr><th>Base</th>{t.forms.map((s,i)=><th key={i}>{s}</th>)}</tr></thead><tbody>{examples.map(e=><tr key={e.word}><td>{e.base}</td>{e.forms.map((s,i)=><td key={i} style={{background:form===i?'#e1f1e6':undefined}}>{e.base}<strong>{s.slice(e.base.length)}</strong></td>)}</tr>)}</tbody></table></div><FormAtlas lang={lang}/></>}
{tab===1&&<><p>{t.chainNote}</p><div className="row">{paths.map((p,i)=><button key={i} aria-pressed={path===i} onClick={()=>{setPath(i);setPart(0)}}>{p.parts.join('')}</button>)}</div><p>{t.choose}</p><div className="row">{paths[path].parts.map((s,i)=><button className="tile" key={i} aria-pressed={part===i} onClick={()=>setPart(i)}>{s}</button>)}</div><p className="result">{paths[path].parts[part]} ← {paths[path].source[part]}</p><small>{t.counter}</small><ConnectionLab lang={lang}/></>}
{tab===2&&<><p>{t.sentenceNote}</p><select value={clause} onChange={e=>setClause(e.target.value)}>{['彼が来た','彼が本を読んだ','先生が日本語を教えている'].map(s=><option key={s}>{s}</option>)}</select><div className="row"><button aria-pressed={nom} onClick={()=>setNom(!nom)}>＋ こと</button></div><p className="result">{nom?<>私は［<span className="tile">{clause}こと</span>］を知っている。</>:clause+'。'}</p>{nom&&clause==='彼が来た'&&<small>{t.compare}: {t.translation[1]}</small>}<SentenceFrames lang={lang}/></>}
{tab===3&&<><p>{t.topicNote}</p><div className="row">{topics.map((s,i)=><button key={i} aria-pressed={topic===i} onClick={()=>setTopic(i)}>{s.join('')}</button>)}</div><div className="row" style={{marginTop:20}}>{topics[topic].map((s,i)=><div key={i}><div className="tile">{s}</div><small>{t.topic[i]}</small></div>)}</div>{topic===0&&<p>{t.compare}: {t.translation[0]}</p>}<ParticleAtlas lang={lang}/></>}
{tab===4&&<StructureNetwork lang={lang}/>}
{tab===5&&<DeepStructure lang={lang}/>}
{tab===6&&<ReverseLab lang={lang}/>}
{tab===7&&<ContrastAtlas lang={lang}/>}
{tab===8&&<><PackageLab lang={lang}/><hr/><MultiPackage lang={lang}/></>}
{tab===9&&<AmbiguityLab lang={lang}/>}
{tab===10&&<PredicateAtlas lang={lang}/>}
{tab===11&&<Course lang={lang} onOpen={setTab}/>}
{tab===12&&<ReconstructionLab lang={lang}/>}
{tab===13&&<SoundLab lang={lang}/>}
</section><footer>Japanese Structure Lab · {t.status}</footer></main>}
createRoot(document.getElementById('root')!).render(<App/>);