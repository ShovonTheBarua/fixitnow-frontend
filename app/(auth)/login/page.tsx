import { GalleryVerticalEnd } from "lucide-react";

 import Image from "next/image";
import { LoginForm } from "../_components/LoginForm";
 
export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2 bg-green-50">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium text-green-700">
            Fix It Now
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm/>
          </div>
        </div>
      </div>
      <div className="relative min-h-svh bg-green-700 hidden lg:block">
        <Image
          src="/images/register.jpg"
          alt="A technician fixing a home appliance"
          fill
          priority
          sizes="50vw"
          className="object-cover p-6 "
        />
      </div>
    </div>
  );
}
