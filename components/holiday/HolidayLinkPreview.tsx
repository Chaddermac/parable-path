import type { Pattern } from "@/lib/holiday/scoring";
import { holidayResults } from "@/lib/holiday/results";
import artwork from "@/lib/holiday/card-artwork.json";

// Link unfurls are viewed at message-bubble size: let the globes carry the image.
export function HolidayLinkPreview({ leaders, globes, tentative }: { leaders: Pattern[]; globes: Partial<Record<Pattern,string>>; tentative: boolean }) {
  const many = leaders.length > 4;
  const size = many ? 205 : leaders.length > 2 ? 310 : 440;
  return <div style={{display:"flex",width:"100%",height:"100%",position:"relative",overflow:"hidden",flexDirection:"column",alignItems:"center",fontFamily:"HolidaySans",textAlign:"center",color:"#132659",background:"linear-gradient(145deg,#edf5ff,#e3e7fb 65%,#dcecf7)",padding:"26px 40px"}}>
    {Array.from({length:36},(_,i)=><div key={i} style={{display:"flex",position:"absolute",left:(i*137+27)%1200,top:(i*211+53)%630,width:i%5===0?5:3,height:i%5===0?5:3,borderRadius:"50%",background:i%4===0?"#e8c273":"#ffffff"}}/>)}
    <div style={{display:"flex",width:"100%",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
      <img src={artwork._brandLogo} width={218} height={58} alt="ParablePath"/>
      <div style={{display:"flex",fontSize:19,letterSpacing:3,color:"#326f75"}}>HOLIDAY EDITION</div>
    </div>
    <div style={{display:"flex",flex:1,width:"100%",alignItems:"center",justifyContent:"center",flexWrap:"wrap",gap:many?"0px 20px":"0px 24px"}}>
      {leaders.length ? leaders.map(pattern=><div key={pattern} style={{display:"flex",flexDirection:"column",alignItems:"center",width:many?250:leaders.length>2?340:510}}>
        <img src={globes[pattern]!} width={size} height={size} alt=""/>
        <div style={{display:"flex",justifyContent:"center",fontWeight:700,fontSize:many?20:leaders.length>2?26:32,lineHeight:1.1,marginTop:-8}}>{holidayResults[pattern].name}</div>
      </div>) : <div style={{display:"flex",fontSize:68,fontWeight:700}}>What’s Your Holiday Story?</div>}
    </div>
    <div style={{display:"flex",flexShrink:0,fontSize:22,color:"#326f75",marginTop:10}}>{tentative?"A holiday story to explore" : leaders.length>1?"Unwrap these holiday stories" : "Unwrap your holiday story"} →</div>
  </div>;
}
