import React, {useEffect, useState} from 'react';

export default function FestivalsPage(){
  const [list, setList] = useState([]);

  useEffect(()=>{
    fetch('/api/festivals').then(r=>r.json()).then(setList);
  },[]);

  return (
    <div style={{marginTop:30}}>
      <h2>Gestion Festivals</h2>
      {list.map(f=>(
        <div key={f.id} style={{border:"1px solid #444", padding:10, margin:5}}>
          <strong>{f.title}</strong> – {f.date} – {f.machine}
        </div>
      ))}
    </div>
  );
}
