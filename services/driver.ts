import { TDriver } from "@/types";

export const getDrivers = async (): Promise<{
  drivers: TDriver[] | [];
  total: number;
}> => {
  // Calling Api
  const drivers: TDriver[] = [
    {
      name: "Michael Schmidt",
      assignedZones: 7,
      capacityKg: 1200,
      utilizationPercent: 85,
      vehicle: "Mercedes Sprinter",
    },
    {
      name: "Anna Weber",
      assignedZones: 7,
      capacityKg: 1400,
      utilizationPercent: 90,
      vehicle: "VW Crafter",
    },
    {
      name: "Thomas Müller",
      assignedZones: 7,
      capacityKg: 1100,
      utilizationPercent: 78,
      vehicle: "Ford Transit",
    },
    {
      name: "Sarah Fischer",
      assignedZones: 7,
      capacityKg: 1200,
      utilizationPercent: 82,
      vehicle: "Mercedes Sprinter",
    },
    {
      name: "Peter Wagner",
      assignedZones: 7,
      capacityKg: 1300,
      utilizationPercent: 88,
      vehicle: "VW Crafter",
    },
    {
      name: "Julia Becker",
      assignedZones: 7,
      capacityKg: 1150,
      utilizationPercent: 75,
      vehicle: "Ford Transit",
    },
    {
      name: "Martin Schulz",
      assignedZones: 6,
      capacityKg: 1250,
      utilizationPercent: 80,
      vehicle: "Mercedes Sprinter",
    },
    {
      name: "Laura Klein",
      assignedZones: 6,
      capacityKg: 1000,
      utilizationPercent: 72,
      vehicle: "Mercedes Sprinter",
    },
    {
      name: "David Meyer",
      assignedZones: 6,
      capacityKg: 1050,
      utilizationPercent: 76,
      vehicle: "VW e-Crafter",
    },
  ];

  return { drivers: drivers, total: drivers.length };
};
