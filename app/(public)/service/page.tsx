import { AllServices } from "./_components/AllServices";

const ServicePage = async () => {
  return (
    <>
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* <NewsSearchBar /> */}
        </div>
        <AllServices />
      </div>
    </>
  );
};

export default ServicePage;
