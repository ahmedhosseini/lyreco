import { TDriver } from "@/types";
import { Car } from "lucide-react";
import { Badge } from "../ui/badge";

export default function FahrerCard({ driver }: Readonly<{ driver: TDriver }>) {
  return (
    <div className="card flex flex-col gap-1">
      <div className="name flex gap-2">
        <span className="text-blue-500">
          <Car />
        </span>
        <span>{driver.name}</span>
      </div>
      <div>{driver.vehicle}</div>
      <div className="capacity flex justify-between">
        <span>Kapazität: </span> <span>{driver.capacityKg} kg</span>
      </div>
      <div className="flex justify-between">
        <span>Zugewiesene Zonen: </span>
        <Badge
          variant="secondary"
          className="rounded-sm border-blue-500 text-blue-500"
        >
          {driver.assignedZones}
        </Badge>
      </div>
      <div className="flex justify-between">
        <span>Auslastung: </span>{" "}
        <Badge variant="secondary" className="rounded-sm">
          {driver.utilizationPercent}%
        </Badge>
      </div>
    </div>
  );
}
