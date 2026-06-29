import "./globals.css";

import { TaskProvider } from "@/context/TaskContext";
import Notification from "@/components/Notification";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-screen bg-white text-black">
        <TaskProvider>
          <Notification />
          {children}
        </TaskProvider>
      </body>
    </html>
  );
}