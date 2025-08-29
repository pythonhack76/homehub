"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import type { Device } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Minus, Plus } from "lucide-react";

interface DeviceCardProps {
  device: Device;
  onDeviceChange: (device: Device) => void;
}

export function DeviceCard({ device, onDeviceChange }: DeviceCardProps) {
  const { name, room, status, type, value, icon: Icon } = device;

  const handleStatusChange = (newStatus: Device["status"]) => {
    onDeviceChange({ ...device, status: newStatus });
  };
  
  const handleValueChange = (newValue: number) => {
    onDeviceChange({ ...device, value: newValue });
  };

  const isTogglable = type === 'light' || type === 'smart_plug';
  const isThermostat = type === 'thermostat';

  return (
    <Card className={cn("flex flex-col transition-opacity", status === 'off' && type !== 'security_camera' && 'opacity-60 hover:opacity-100')}>
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium">{name}</CardTitle>
        <Icon className="w-5 h-5 text-muted-foreground" />
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <p className="text-xs text-muted-foreground mb-4">{room}</p>
        
        {isTogglable && (
          <div className="flex items-center space-x-2 mt-auto">
            <Switch
              id={`switch-${device.id}`}
              checked={status === 'on'}
              onCheckedChange={(checked) => handleStatusChange(checked ? 'on' : 'off')}
              aria-label={`Toggle ${name}`}
            />
            <label htmlFor={`switch-${device.id}`} className="text-sm font-medium">
              {status === 'on' ? 'On' : 'Off'}
            </label>
          </div>
        )}

        {isThermostat && value !== undefined && (
          <div className="flex items-center justify-between mt-auto">
            <p className="text-2xl font-bold">{value}°C</p>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleValueChange(value - 1)}>
                <Minus className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleValueChange(value + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {type === 'security_camera' && (
           <div className="flex items-center space-x-2 mt-auto">
             <div className={cn("w-2 h-2 rounded-full", status === 'online' ? 'bg-green-500' : 'bg-red-500')} />
            <p className="text-sm font-medium text-muted-foreground">{status === 'online' ? 'Online' : 'Offline'}</p>
           </div>
        )}
      </CardContent>
    </Card>
  );
}
