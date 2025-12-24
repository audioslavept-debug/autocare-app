
import React from 'react';
import { 
  Droplet, 
  RotateCw, 
  CircleDot, 
  Battery, 
  Wind, 
  ShieldCheck, 
  Thermometer, 
  Zap, 
  Eye, 
  Settings2,
  Gauge,
  FlaskConical
} from 'lucide-react';
import { MaintenanceItem, TaskPriority } from './types';

export const MAINTENANCE_TEMPLATES: MaintenanceItem[] = [
  {
    id: 'oil-change',
    title: 'Oil Change',
    description: 'Replace engine oil and oil filter',
    intervalMileage: 7500,
    intervalMonths: 12,
    priority: TaskPriority.High,
  },
  {
    id: 'tire-rotation',
    title: 'Tire Rotation',
    description: 'Rotate tires to ensure even wear',
    intervalMileage: 7500,
    intervalMonths: 6,
    priority: TaskPriority.Medium,
  },
  {
    id: 'brake-inspection',
    title: 'Brake Inspection',
    description: 'Check brake pads, rotors, and fluid',
    intervalMileage: 15000,
    intervalMonths: 12,
    priority: TaskPriority.High,
  },
  {
    id: 'battery-check',
    title: 'Battery Check',
    description: 'Test battery health and clean terminals',
    intervalMileage: 30000,
    intervalMonths: 48,
    priority: TaskPriority.High,
  },
  {
    id: 'air-filter',
    title: 'Air Filter Replacement',
    description: 'Replace engine and cabin air filters',
    intervalMileage: 15000,
    intervalMonths: 12,
    priority: TaskPriority.Low,
  },
  {
    id: 'coolant-flush',
    title: 'Coolant Flush',
    description: 'Replace engine coolant and check for leaks',
    intervalMileage: 50000,
    intervalMonths: 60,
    priority: TaskPriority.Medium,
  },
  {
    id: 'spark-plugs',
    title: 'Spark Plug Replacement',
    description: 'Replace spark plugs for optimal ignition',
    intervalMileage: 100000,
    intervalMonths: 120,
    priority: TaskPriority.Medium,
  },
  {
    id: 'transmission-fluid',
    title: 'Transmission Fluid',
    description: 'Check or replace transmission fluid',
    intervalMileage: 60000,
    intervalMonths: 48,
    priority: TaskPriority.Medium,
  },
  {
    id: 'tire-pressure',
    title: 'Tire Pressure Check',
    description: 'Check and adjust tire air pressure',
    intervalMileage: 3000,
    intervalMonths: 1,
    priority: TaskPriority.Low,
  },
  {
    id: 'fluid-levels',
    title: 'Fluid Levels Check',
    description: 'Check washer, power steering, and brake fluid',
    intervalMileage: 5000,
    intervalMonths: 3,
    priority: TaskPriority.Low,
  }
];

export const TASK_ICONS: Record<string, React.ReactNode> = {
  'oil-change': <Droplet className="w-5 h-5" />,
  'tire-rotation': <RotateCw className="w-5 h-5" />,
  'brake-inspection': <CircleDot className="w-5 h-5" />,
  'battery-check': <Battery className="w-5 h-5" />,
  'air-filter': <Wind className="w-5 h-5" />,
  'coolant-flush': <Thermometer className="w-5 h-5" />,
  'spark-plugs': <Zap className="w-5 h-5" />,
  'transmission-fluid': <Settings2 className="w-5 h-5" />,
  'tire-pressure': <Gauge className="w-5 h-5" />,
  'fluid-levels': <FlaskConical className="w-5 h-5" />,
};
