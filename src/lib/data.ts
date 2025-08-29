import { Lightbulb, Thermometer, Video, Clapperboard, Moon, Sun, Coffee } from 'lucide-react';
import type { Device, Scene } from './types';
import { SmartPlugIcon } from '@/components/icons/smart-plug-icon';

export const rooms = ['Living Room', 'Bedroom', 'Kitchen', 'Office'];

export const devices: Device[] = [
  { id: '1', name: 'Living Room Lamp', room: 'Living Room', type: 'light', status: 'on', value: 80, icon: Lightbulb },
  { id: '2', name: 'Main Thermostat', room: 'Living Room', type: 'thermostat', status: 'on', value: 21, icon: Thermometer },
  { id: '3', name: 'TV Smart Plug', room: 'Living Room', type: 'smart_plug', status: 'on', icon: SmartPlugIcon },
  { id: '4', name: 'Entrance Camera', room: 'Living Room', type: 'security_camera', status: 'online', icon: Video },
  { id: '5', name: 'Bedroom Light', room: 'Bedroom', type: 'light', status: 'off', value: 100, icon: Lightbulb },
  { id: '6', name: 'Bedside Lamp', room: 'Bedroom', type: 'light', status: 'on', value: 40, icon: Lightbulb },
  { id: '7', name: 'Bedroom Thermostat', room: 'Bedroom', type: 'thermostat', status: 'on', value: 19, icon: Thermometer },
  { id: '8', name: 'Coffee Machine', room: 'Kitchen', type: 'smart_plug', status: 'off', icon: SmartPlugIcon },
  { id: '9', name: 'Desk Lamp', room: 'Office', type: 'light', status: 'on', value: 90, icon: Lightbulb },
  { id: '10', name: 'PC Smart Plug', room: 'Office', type: 'smart_plug', status: 'on', icon: SmartPlugIcon },
];

export const scenes: Scene[] = [
  { id: 's1', name: 'Movie Night', icon: Clapperboard },
  { id: 's2', name: 'Good Night', icon: Moon },
  { id: 's3', name: 'Good Morning', icon: Sun },
  { id: 's4', name: 'Focus Mode', icon: Coffee },
];

export const energyData = [
  { month: 'Jan', consumption: 320 },
  { month: 'Feb', consumption: 350 },
  { month: 'Mar', consumption: 310 },
  { month: 'Apr', consumption: 280 },
  { month: 'May', consumption: 290 },
  { month: 'Jun', consumption: 330 },
];

export const chartConfig = {
  consumption: {
    label: "kWh",
    color: "hsl(var(--primary))",
  },
} satisfies import('@/components/ui/chart').ChartConfig;

export const historicalDataJSON = JSON.stringify({
  "monthly_consumption": [
    {"month": "January", "kwh": 450},
    {"month": "February", "kwh": 480},
    {"month": "March", "kwh": 430},
    {"month": "April", "kwh": 400},
    {"month": "May", "kwh": 380},
    {"month": "June", "kwh": 410}
  ],
  "average_daily_usage": "14.5 kWh",
  "peak_hours": "6 PM - 9 PM"
}, null, 2);

export const currentUsageJSON = JSON.stringify({
  "real_time_usage": "1.2 kW",
  "active_devices": [
    {"device": "Living Room AC", "consumption": "0.8 kW"},
    {"device": "Refrigerator", "consumption": "0.15 kW"},
    {"device": "Living Room TV", "consumption": "0.1 kW"},
    {"device": "Various Lights", "consumption": "0.15 kW"}
  ],
  "usage_trends": {
    "last_24_hours": "Increased by 5% compared to yesterday",
    "last_7_days": "Stable"
  }
}, null, 2);
