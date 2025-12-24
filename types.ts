
export enum FuelType {
  Gasoline = 'Gasoline',
  Diesel = 'Diesel',
  Electric = 'Electric',
  Hybrid = 'Hybrid',
  GPL = 'GPL'
}

export enum TaskPriority {
  Low = 'low',
  Medium = 'medium',
  High = 'high'
}

export interface MaintenanceItem {
  id: string;
  title: string;
  description: string;
  intervalMileage: number;
  intervalMonths: number;
  priority: TaskPriority;
}

export interface VehicleInterval {
  intervalMileage: number;
  intervalMonths: number;
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  engine: string;
  year: number;
  mileage: number;
  fuelType: FuelType;
  licensePlate?: string;
  lastMaintenance: Record<string, number>; // itemId -> mileage when last performed
  lastMaintenanceDates: Record<string, string>; // itemId -> ISO date when last performed
  customIntervals?: Record<string, VehicleInterval>; // Custom overrides from manufacturer data
  createdAt: number;
}

export interface Task {
  id: string;
  vehicleId: string;
  maintenanceItemId: string;
  title: string;
  description: string;
  dueMileage: number;
  dueDate: string; // ISO String
  priority: TaskPriority;
  completed: boolean;
}

export interface Settings {
  language: string;
  unit: 'Miles' | 'Kilometers';
  notifications: boolean;
}
