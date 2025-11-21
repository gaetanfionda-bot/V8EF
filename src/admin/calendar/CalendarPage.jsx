import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from "@fullcalendar/interaction";

export default function CalendarPage(){
  const [events, setEvents] = useState([]);

  async function loadEvents(){
    const res = await fetch('/api/festivals');
    const data = await res.json();
    setEvents(data.map(f => ({
      id: f.id,
      title: f.title + " (" + f.machine + ")",
      date: f.date,
      backgroundColor: f.machine === "Machine 1" ? "#f33" : "#33f"
    })));
  }

  useEffect(()=>{ loadEvents(); },[]);

  return (
    <div style={{marginTop:30}}>
      <h2>Calendrier Festivals</h2>
      <FullCalendar 
        plugins={[dayGridPlugin, interactionPlugin]} 
        initialView="dayGridMonth"
        events={events}
      />
    </div>
  );
}
