import { useState } from "react";
import { Menu } from "lucide-react";
import AppSidebar from "./AppSidebar";
import Header from "./Header";

function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <Header onMenuClick={() => setIsOpen(!isOpen)} />

      {/* Content Area */}
      {/*<div className="flex flex-1 overflow-auto pt-16">*/}
      <div className="flex flex-1 pt-16">
        {/* Sidebar */}
        <div
          className={`transition-all duration-300 ease-in-out ${
            isOpen ? "w-64" : "w-0"
          } overflow-hidden bg-gray-100 shadow-md h-full fixed top-16 
          transition-all duration-300 ease-in-out overflow-hidden z-20`}
        >
          <AppSidebar />
        </div>

        {/* Main Content */}
        <div className={`flex-1 p-6 bg-white flex items-center flex-col overflow-auto h-full
                         ${isOpen ? "ml-64" : "ml-0"} transition-all duration-300 ease-in-out`}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;
