import { Service } from "@/lib/type";
import { getServices } from "../_actions/getServices";
import ServiceCard from "./serviceCard";

export const AllServices = async () => {
  const result = await getServices();
  console.log(result.data[0].technician, "result");
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {result.data.map((service: Service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};
