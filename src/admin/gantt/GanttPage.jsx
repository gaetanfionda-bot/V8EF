import React, {useEffect, useState} from 'react';

export default function GanttPage(){
  const [data, setData] = useState([]);

  useEffect(()=>{
    fetch('/api/festivals').then(r=>r.json()).then(setData);
  },[]);

  return (
    <div style={{marginTop:30}}>
      <h2>Timeline Gantt (Simplifiée)</h2>
      <div>
        {data.map(f=>(
          <div key={f.id} style={{
            margin:'10px 0',
            padding:'10px',
            background: f.machine==="Machine 1"?"#f33":"#33f"
          }}>
            {f.title} – {f.date} – {f.machine}
          </div>
        ))}
      </div>
    </div>
  );
}
