import { getDrivers } from "@/services";
import { useQuery } from "@tanstack/react-query";

export const useDrivers = () => {
  const data = useQuery({
    queryKey: ["drivers"],
    queryFn: () => getDrivers(),
  });
  return data;
};
