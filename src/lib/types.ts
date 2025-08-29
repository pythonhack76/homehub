import type { LucideIcon } from 'lucide-react';

export type DeviceType = 'light' | 'thermostat' | 'smart_plug' | 'security_camera';

export interface Device {
  id: string;
  name: string;
  room: string;
  type: DeviceType;
  status: 'on' | 'off' | 'online' | 'offline';
  value?: number; // for thermostat temperature or light brightness
  icon: React.ElementType;
}

export interface Scene {
  id: string;
  name: string;
  icon: LucideIcon;
}
