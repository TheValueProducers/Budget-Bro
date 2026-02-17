
import React from 'react'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-screen h-screen">
 

      <div className="flex flex-col flex-1 items-center justify-center">
        {children}
        
      </div>
    </div>
  );
}