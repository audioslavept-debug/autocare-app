
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, NavLink } from 'react-router-dom';
import { LayoutDashboard, Car, Calendar as CalendarIcon, Settings as SettingsIcon, MessageSquare } from 'lucide-react';
import { Vehicle, Task, Settings } from './types';
import Dashboard from './pages/Dashboard';
import Vehicles from './pages/Vehicles';
import CalendarPage from './pages/Calendar';
import SettingsPage from './pages/Settings';
import VehicleDetails from './pages/VehicleDetails';
import FeedbackPage from './pages/Feedback';
import { translations } from './translations';
import { calculateTasks } from './services/maintenanceLogic';

const App: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem('autocare_vehicles');
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('autocare_settings');
    return saved ? JSON.parse(saved) : {
      language: 'English',
      unit: 'Miles',
      notifications: true
    };
  });

  const hasOverdueTasks = useMemo(() => {
    return vehicles.some(v => {
      const tasks = calculateTasks(v);
      return tasks.some(t => t.completed);
    });
  }, [vehicles]);

  const notifiedTasksRef = useRef<Set<string>>(new Set(
    JSON.parse(localStorage.getItem('autocare_notified_tasks') || '[]')
  ));

  useEffect(() => {
    localStorage.setItem('autocare_vehicles', JSON.stringify(vehicles));
    if (settings.notifications && Notification.permission === 'granted') {
      checkAndNotify();
    }
  }, [vehicles, settings.notifications]);

  useEffect(() => {
    localStorage.setItem('autocare_settings', JSON.stringify(settings));
  }, [settings]);

  const checkAndNotify = () => {
    vehicles.forEach(vehicle => {
      const tasks = calculateTasks(vehicle);
      const overdueTasks = tasks.filter(t => t.completed);

      overdueTasks.forEach(task => {
        if (!notifiedTasksRef.current.has(task.id)) {
          sendNotification(vehicle, task);
          notifiedTasksRef.current.add(task.id);
        }
      });
    });

    localStorage.setItem('autocare_notified_tasks', JSON.stringify(Array.from(notifiedTasksRef.current)));
  };

  const sendNotification = (vehicle: Vehicle, task: Task) => {
    const title = `Service Due: ${vehicle.brand} ${vehicle.model}`;
    const options = {
      body: `It's time for: ${task.title}. Due at ${task.dueMileage.toLocaleString()} ${settings.unit === 'Kilometers' ? 'km' : 'mi'}.`,
      icon: "https://www.carlogos.org/car-logos/tesla-logo.png",
      tag: task.id
    };

    if (Notification.permission === 'granted') {
      new Notification(title, options);
    }
  };

  const addVehicle = (v: Vehicle) => setVehicles(prev => [...prev, v]);
  const removeVehicle = (id: string) => setVehicles(prev => prev.filter(v => v.id !== id));
  const updateVehicle = (v: Vehicle) => setVehicles(prev => prev.map(item => item.id === v.id ? v : item));

  const t = translations[settings.language] || translations.English;

  return (
    <Router>
      <div className="flex flex-col h-screen overflow-hidden bg-[#0b0e14]">
        <main className="flex-1 overflow-y-auto pb-40">
          <Routes>
            <Route path="/" element={<Dashboard vehicles={vehicles} language={settings.language} unit={settings.unit} />} />
            <Route path="/vehicles" element={<Vehicles vehicles={vehicles} language={settings.language} unit={settings.unit} onAdd={addVehicle} onUpdate={updateVehicle} />} />
            <Route path="/vehicles/:id" element={<VehicleDetails vehicles={vehicles} language={settings.language} unit={settings.unit} onUpdate={updateVehicle} onDelete={removeVehicle} />} />
            <Route path="/calendar" element={<CalendarPage vehicles={vehicles} language={settings.language} unit={settings.unit} />} />
            <Route path="/feedback" element={<FeedbackPage language={settings.language} />} />
            <Route path="/settings" element={<SettingsPage settings={settings} vehicles={vehicles} onUpdate={setSettings} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <nav className="fixed bottom-8 left-4 right-4 max-w-lg mx-auto bg-[#0d1117]/90 backdrop-blur-2xl border border-white/10 px-6 py-5 flex justify-around items-center z-50 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <NavLink 
            to="/" 
            className={({ isActive }) => `flex flex-col items-center space-y-1.5 transition-all ${isActive ? 'text-orange-500 scale-110' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <LayoutDashboard size={24} />
            <span className="text-[10px] font-bold tracking-tight">{t.nav_dashboard}</span>
          </NavLink>
          <NavLink 
            to="/vehicles" 
            className={({ isActive }) => `flex flex-col items-center space-y-1.5 transition-all relative ${isActive ? 'text-orange-500 scale-110' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <div className="relative">
              <Car size={24} />
              {hasOverdueTasks && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-slow-red-blink border border-[#0d1117]"></span>
              )}
            </div>
            <span className="text-[10px] font-bold tracking-tight">{t.nav_vehicles}</span>
          </NavLink>
          <NavLink 
            to="/calendar" 
            className={({ isActive }) => `flex flex-col items-center space-y-1.5 transition-all ${isActive ? 'text-orange-500 scale-110' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <CalendarIcon size={24} />
            <span className="text-[10px] font-bold tracking-tight">{t.nav_calendar}</span>
          </NavLink>
          <NavLink 
            to="/feedback" 
            className={({ isActive }) => `flex flex-col items-center space-y-1.5 transition-all ${isActive ? 'text-orange-500 scale-110' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <MessageSquare size={24} />
            <span className="text-[10px] font-bold tracking-tight">{t.nav_feedback}</span>
          </NavLink>
          <NavLink 
            to="/settings" 
            className={({ isActive }) => `flex flex-col items-center space-y-1.5 transition-all ${isActive ? 'text-orange-500 scale-110' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <SettingsIcon size={24} />
            <span className="text-[10px] font-bold tracking-tight">{t.nav_settings}</span>
          </NavLink>
        </nav>
      </div>
    </Router>
  );
};

export default App;
