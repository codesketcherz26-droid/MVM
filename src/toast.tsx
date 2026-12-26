import {createContext,useContext,useState,ReactNode} from 'react';
const Ctx=createContext<(m:string)=>void>(()=>{});export const useToast=()=>useContext(Ctx);
export function ToastProvider({children}:{children:ReactNode}){
  const [l,setL]=useState<{id:number;m:string}[]>([]);
  const add=(m:string)=>{const id=Math.random();setL(x=>[...x,{id,m}]);setTimeout(()=>setL(x=>x.filter(t=>t.id!==id)),2400)};
  return <Ctx.Provider value={add}>{children}<div id="toast">{l.map(t=><div key={t.id} className="t">{t.m}</div>)}</div></Ctx.Provider>;
}
