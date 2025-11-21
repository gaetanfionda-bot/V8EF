import React from 'react';
import CalendarPage from './calendar/CalendarPage.jsx';
import PlanningPage from './planning/PlanningPage.jsx';
import GanttPage from './gantt/GanttPage.jsx';
import FestivalsPage from './festivals/FestivalsPage.jsx';

export default function AdminApp(){
  return (
    <div style={{padding:20, fontFamily:'Arial'}}>
      <h1>NIGHT VISION – Admin Panel</h1>
      <CalendarPage />
      <PlanningPage />
      <GanttPage />
      <FestivalsPage />
    </div>
  );
}
