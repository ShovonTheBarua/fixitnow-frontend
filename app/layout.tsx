import { Toaster } from "sonner";
import "./globals.css";
import { Navbar } from "@/components/shared/navbar";
import { getMe } from "@/service/getMe";

export default async function RootLayout({ children }: LayoutProps<"/">) {
 
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
     
        {children}
        <Toaster position="bottom-right" expand={true} />
      </body>
    </html>
  );
}
