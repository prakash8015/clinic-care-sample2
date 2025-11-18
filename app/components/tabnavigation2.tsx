// import { useState } from "react";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { LayoutDashboard, Users, Calendar, UserCog, Package, Building2, Menu } from "lucide-react";

// // Mock content components - replace with your actual components
// const DashboardContent = () => (
//   <Card>
//     <CardContent className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
//       <p className="text-gray-600">Welcome to your dashboard overview.</p>
//     </CardContent>
//   </Card>
// );

// const PatientsContent = () => (
//   <Card>
//     <CardContent className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Patients</h2>
//       <p className="text-gray-600">Manage patient records and information.</p>
//     </CardContent>
//   </Card>
// );

// const AppointmentsContent = () => (
//   <Card>
//     <CardContent className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Appointments</h2>
//       <p className="text-gray-600">Schedule and manage appointments.</p>
//     </CardContent>
//   </Card>
// );

// const StaffContent = () => (
//   <Card>
//     <CardContent className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Staff</h2>
//       <p className="text-gray-600">Manage staff members and schedules.</p>
//     </CardContent>
//   </Card>
// );

// const InventoryContent = () => (
//   <Card>
//     <CardContent className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Inventory</h2>
//       <p className="text-gray-600">Track medical supplies and equipment.</p>
//     </CardContent>
//   </Card>
// );

// const BranchesContent = () => (
//   <Card>
//     <CardContent className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Branches</h2>
//       <p className="text-gray-600">Manage multiple branch locations.</p>
//     </CardContent>
//   </Card>
// );

// export default function TabNavigation() {
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [menuOpen, setMenuOpen] = useState(false);

//   const tabs = [
//     { value: "dashboard", label: "Dashboard", icon: LayoutDashboard },
//     { value: "patients", label: "Patients", icon: Users },
//     { value: "appointments", label: "Appointments", icon: Calendar },
//     { value: "staff", label: "Staff", icon: UserCog },
//     { value: "inventory", label: "Inventory", icon: Package },
//     { value: "branches", label: "Branches", icon: Building2 },
//   ];

//   const handleTabChange = (value) => {
//     setActiveTab(value);
//     setMenuOpen(false);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <main className="container mx-auto px-4 py-4 sm:py-6 max-w-7xl">
//         <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 sm:space-y-6">
          
//           {/* Mobile Navigation - Dialog Menu */}
//           <div className="lg:hidden">
//             <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
//               <div className="flex items-center justify-between mb-4">
//                 <h1 className="text-xl font-bold">
//                   {tabs.find((t) => t.value === activeTab)?.label}
//                 </h1>
//                 <DialogTrigger asChild>
//                   <Button variant="outline" size="icon">
//                     <Menu className="h-5 w-5" />
//                   </Button>
//                 </DialogTrigger>
//               </div>
//               <DialogContent className="sm:max-w-[350px]">
//                 <DialogHeader>
//                   <DialogTitle>Navigation</DialogTitle>
//                 </DialogHeader>
//                 <div className="mt-4 space-y-2">
//                   {tabs.map((tab) => {
//                     const Icon = tab.icon;
//                     return (
//                       <Button
//                         key={tab.value}
//                         variant={activeTab === tab.value ? "default" : "ghost"}
//                         className="w-full justify-start text-base"
//                         onClick={() => handleTabChange(tab.value)}
//                       >
//                         <Icon className="mr-3 h-5 w-5" />
//                         {tab.label}
//                       </Button>
//                     );
//                   })}
//                 </div>
//               </DialogContent>
//             </Dialog>
//           </div>

//           {/* Desktop/Tablet - Horizontal Tabs with Icons */}
//           <div className="hidden lg:block">
//             <div className="overflow-x-auto">
//               <TabsList className="inline-flex h-12 items-center justify-start rounded-lg bg-muted p-1">
//                 {tabs.map((tab) => {
//                   const Icon = tab.icon;
//                   return (
//                     <TabsTrigger
//                       key={tab.value}
//                       value={tab.value}
//                       className="inline-flex items-center justify-center gap-2 whitespace-nowrap px-4 py-2"
//                     >
//                       <Icon className="h-4 w-4" />
//                       <span>{tab.label}</span>
//                     </TabsTrigger>
//                   );
//                 })}
//               </TabsList>
//             </div>
//           </div>

//           {/* Content */}
//           <TabsContent value="dashboard" className="mt-0">
//             <DashboardContent />
//           </TabsContent>
//           <TabsContent value="patients" className="mt-0">
//             <PatientsContent />
//           </TabsContent>
//           <TabsContent value="appointments" className="mt-0">
//             <AppointmentsContent />
//           </TabsContent>
//           <TabsContent value="staff" className="mt-0">
//             <StaffContent />
//           </TabsContent>
//           <TabsContent value="inventory" className="mt-0">
//             <InventoryContent />
//           </TabsContent>
//           <TabsContent value="branches" className="mt-0">
//             <BranchesContent />
//           </TabsContent>
//         </Tabs>
//       </main>
//     </div>
//   );
// }