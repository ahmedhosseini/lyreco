"use client";
import { User } from "lucide-react";
import FahrerCard from "./FahrerCard";
import { useDrivers } from "@/hooks/useDriver";
import { Activity } from "react";
import { Badge } from "../ui/badge";

export default function Fahrer() {
  const { data } = useDrivers();
  const drivers = data?.drivers || [];
  const total = data?.total || [];

  return (
    <div
      className="h-2/3 w-1/8 py-6 px-3 bg-white rounded-lg fixed top-1/2 left-5 -translate-y-1/2 overflow-y-auto  [&::-webkit-scrollbar]:w-2
  [&::-webkit-scrollbar-track]:bg-gray-100
  [&::-webkit-scrollbar-thumb]:bg-gray-300"
    >
      <div className="header">
        <div className="title flex ">
          <span className="text-blue-500">
            <User />
          </span>
          <span>Fahrer</span>
        </div>
        <div className="description text-gray-500">
          Routenzuweisungen nach Fahrergruppe
        </div>
      </div>
      <div className="my-6 flex justify-between">
        <span>Lyreco (Internal)</span>
        <Badge variant="secondary">{total} Fahrer</Badge>
      </div>
      <div className="cards flex flex-col gap-y-6">
        <Activity mode={drivers.length > 0 ? "visible" : "hidden"}>
          {drivers.map((driver, i) => (
            <div key={i} className="bg-blue-100 px-6 py-3 rounded-lg">
              <FahrerCard driver={driver} />
            </div>
          ))}
        </Activity>
      </div>
    </div>
  );
}
