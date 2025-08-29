"use client";

import { scenes } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export function ScenesSection() {
  const { toast } = useToast();

  const activateScene = (sceneName: string) => {
    toast({
      title: "Scene Activated",
      description: `"${sceneName}" is now active.`,
      duration: 3000,
    });
  };

  return (
    <div>
      <h2 className="text-3xl font-bold tracking-tight mb-2">Scenes</h2>
      <p className="text-muted-foreground mb-6">Activate scenes to control multiple devices at once.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {scenes.map(scene => (
          <Card key={scene.id} className="overflow-hidden">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                <scene.icon className="w-8 h-8 mb-3 text-accent" />
                <p className="font-semibold text-sm mb-4 truncate w-full">{scene.name}</p>
                <Button variant="outline" size="sm" onClick={() => activateScene(scene.name)}>Activate</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
