"use client";

import { useState } from "react";
import { devices, rooms } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DeviceCard } from "@/components/device-card";
import { EnergySection } from "@/components/energy-section";
import { ScenesSection } from "@/components/scenes-section";
import type { Device } from "@/lib/types";

export function Dashboard() {
  const [deviceList, setDeviceList] = useState<Device[]>(devices);

  const handleDeviceChange = (updatedDevice: Device) => {
    setDeviceList(prevDevices =>
      prevDevices.map(d => (d.id === updatedDevice.id ? updatedDevice : d))
    );
  };

  const allRooms = ["All", ...rooms];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div>
            <h2 className="text-3xl font-bold tracking-tight">Devices</h2>
            <p className="text-muted-foreground">Manage all your smart devices in one place.</p>
        </div>
        <Tabs defaultValue="All" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
            {allRooms.map(room => (
              <TabsTrigger key={room} value={room}>
                {room}
              </TabsTrigger>
            ))}
          </TabsList>
          {allRooms.map(room => (
            <TabsContent key={room} value={room}>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
                {deviceList
                  .filter(d => room === "All" || d.room === room)
                  .map(device => (
                    <DeviceCard
                      key={device.id}
                      device={device}
                      onDeviceChange={handleDeviceChange}
                    />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
        <ScenesSection />
      </div>

      <div className="lg:col-span-1 space-y-6">
        <EnergySection />
      </div>
    </div>
  );
}
