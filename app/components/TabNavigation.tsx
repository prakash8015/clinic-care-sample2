"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Calendar,
  UserCog,
  Package,
  Building2,
  Menu,
  X,
  Bell,
  ChevronDown,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

// ShadCN Select for branch search
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";

// Import tab components
import DashboardContent from "../components/DashboardContent";
import PatientsContent from "../components/PatientsContent";
import BranchesContent from "../components/BranchesContent";
import AppointmentsContent from "../components/AppointmentsContent"; // create placeholder if needed
import StaffContent from "../components/StaffContent";               // create placeholder if needed
import InventoryContent from "../components/InventoryContent";       // create placeholder if needed

export default function TabNavigation() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  // Branch selector
  // const branches = ["Boston", "Cambridge", "London"];
  // const [selectedBranch, setSelectedBranch] = useState<string | undefined>(undefined);
  const branches = ["All Branches", "Boston", "Cambridge", "London"];
  const [selectedBranch, setSelectedBranch] = useState("All Branches");

  const tabs = [
    { value: "dashboard", label: "Dashboard", icon: LayoutDashboard, component: DashboardContent },
    { value: "patients", label: "Patients", icon: Users, component: PatientsContent },
    { value: "appointments", label: "Appointments", icon: Calendar, component: AppointmentsContent },
    { value: "staff", label: "Staff", icon: UserCog, component: StaffContent },
    { value: "inventory", label: "Inventory", icon: Package, component: InventoryContent },
    { value: "branches", label: "Branches", icon: Building2, component: BranchesContent },
  ];

  const notifications = [
    "New appointment booked",
    "New patient registered",
    "Inventory running low",
  ];

  const ActiveComponent = tabs.find((t) => t.value === activeTab)?.component;

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setMenuOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* ================= Desktop Sidebar ================= */}
      <aside
        className={`hidden lg:flex flex-col bg-white border-r h-screen fixed left-0 top-0 shadow-sm transition-all duration-300 ${
          sidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="p-6 border-b flex justify-between items-center">
          {!sidebarCollapsed && (
            <div>
              <h1 className="text-2xl font-bold">ClinicCare</h1>
              <p className="text-gray-500 text-sm">Multi-Branch Management</p>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? <ChevronDown className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Sidebar Tabs */}
        <nav className="relative flex flex-col p-4 gap-1">
          {/* Sliding indicator */}
          <div
            className="absolute left-0 w-1 bg-blue-500 rounded shadow-md shadow-blue-300/50 transition-all duration-300"
            style={{
              top:
                (hoveredTab
                  ? tabs.findIndex((t) => t.value === hoveredTab)
                  : tabs.findIndex((t) => t.value === activeTab)) * 40,
              height: 40,
            }}
          />

          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActiveTab(tab.value)}
                onMouseEnter={() => setHoveredTab(tab.value)}
                onMouseLeave={() => setHoveredTab(null)}
                className={`relative flex items-center gap-3 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-gray-900 text-white"
                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Icon className="h-5 w-5" />
                {!sidebarCollapsed && tab.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* ================= Main Content ================= */}
      <div className={`flex-1 ${sidebarCollapsed ? "lg:ml-20" : "lg:ml-64"}`}>
        {/* ================= Top Navbar ================= */}
        <header className="w-full bg-white border-b p-4 flex items-center justify-between shadow-sm">

          {/* ===== Desktop Branch Selector ===== */}
          <div className="hidden lg:flex items-center gap-2">
            <Select value={selectedBranch} onValueChange={setSelectedBranch}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select Branch" />
              </SelectTrigger>
              <SelectContent>
                {branches.map((branch) => (
                  <SelectItem key={branch} value={branch}>
                    {branch}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Mobile title */}
          <h1 className="text-lg font-semibold lg:hidden">
            {tabs.find((t) => t.value === activeTab)?.label}
          </h1>

          {/* Mobile menu button */}
          <Button variant="ghost" className="lg:hidden" onClick={() => setMenuOpen(true)}>
            <Menu className="h-6 w-6" />
          </Button>

          {/* Notifications + Profile */}
          <div className="flex items-center gap-4 ml-auto">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className="relative p-2 rounded-full hover:bg-gray-100"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5 text-gray-700" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.map((note, idx) => (
                  <DropdownMenuItem key={idx}>{note}</DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-center text-sm text-blue-600">
                  View All
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-2 cursor-pointer">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/avatar.png" />
                    <AvatarFallback>AD</AvatarFallback>
                  </Avatar>
                  <ChevronDown className="h-4 w-4 text-gray-600" />
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Admin</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600">Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Mobile Slide-Out Menu */}
        {menuOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setMenuOpen(false)}
            />
            <div className="fixed left-0 top-0 bottom-0 w-72 bg-white shadow-lg z-50 p-6 transition-transform duration-300">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Menu</h2>
                <Button variant="ghost" size="icon" onClick={() => setMenuOpen(false)}>
                  <X className="h-6 w-6" />
                </Button>
              </div>

              <nav className="flex flex-col gap-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <Button
                      key={tab.value}
                      variant={activeTab === tab.value ? "default" : "ghost"}
                      className="justify-start"
                      onClick={() => handleTabChange(tab.value)}
                    >
                      <Icon className="mr-3 h-5 w-5" />
                      {tab.label}
                    </Button>
                  );
                })}
              </nav>
            </div>
          </>
        )}

        {/* Page Content */}
        <main className="p-6 max-w-6xl mx-auto">
          {ActiveComponent && <ActiveComponent />}
        </main>
      </div>
    </div>
  );
}
