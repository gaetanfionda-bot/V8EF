import React, {useState, useEffect} from 'react';

export default function PlanningPage(){
  const [data, setData] = useState([]);

  useEffect(()=>{
    fetch('/api/festivals')
      .then(r=>r.json())
      .then(setData);
  },[]);

  return (
    <div style={{marginTop:30}}>
      <h2>Planning Global</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr><th>Date</th><th>Machine 1</th><th>Machine 2</th></tr>
        </thead>
        <tbody>
        {data.map(f=>(
          <tr key={f.id}>
            <td>{f.date}</td>
            <td>{f.machine==="Machine 1"?f.title:""}</td>
            <td>{f.machine==="Machine 2"?f.title:""}</td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  );
}
