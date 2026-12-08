import {dimensions} from './questions.mjs';
export const questionIds=dimensions.flatMap(d=>d.questions.map(q=>q.id));
export function assess(answers={}) {
 if(!answers||typeof answers!=='object'||Array.isArray(answers)) throw new TypeError('Expected answer object');
 for(const [id,value] of Object.entries(answers)) if(!questionIds.includes(id)||!(value===null||Number.isInteger(value)&&value>=0&&value<=4)) throw new RangeError('Invalid answer: '+id);
 const scores=dimensions.map(d=>{const values=d.questions.map(q=>answers[q.id]).filter(v=>v!==undefined&&v!==null);return {id:d.id,answered:values.length,score:values.length?25*values.reduce((a,b)=>a+b,0)/values.length:null,complete:values.length===4};});
 const answered=scores.reduce((a,b)=>a+b.answered,0), complete=answered===32;
 const global=complete?scores.reduce((a,b)=>a+b.score,0)/8:null;
 const observed=scores.filter(d=>d.score!==null);
 const provisional=observed.length?observed.reduce((a,b)=>a+b.score,0)/observed.length:null;
 const priority=[...scores].filter(d=>d.score!==null&&d.score<75).sort((a,b)=>a.score-b.score);
 const flags=['data','governance','security'].flatMap(id=>{const d=dimensions.find(x=>x.id===id);return d.questions.filter(q=>answers[q.id]===0||answers[q.id]===1).map(q=>q.id);});
 return {version:'0.1.0',answered,total:32,coverage:answered/32*100,complete,global,provisional,scores,priority,flags,level:global===null?null:Math.min(4,Math.floor(global/25))};
}
