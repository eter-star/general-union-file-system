import { useState } from "react";
import { Employee } from "./types/employee";
import { Dashboard } from "./components/Dashboard";
import { EmployeeList } from "./components/EmployeeList";
import { EmployeeProfile } from "./components/EmployeeProfile";
import { EmployeeForm } from "./components/EmployeeForm";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "./components/ui/sidebar";
import { Button } from "./components/ui/button";
import { Home, Users, Settings, FileText } from "lucide-react";

type View = "dashboard" | "employees" | "profile" | "form";

export default function App() {
  const [currentView, setCurrentView] =
    useState<View>("dashboard");
  const [selectedEmployee, setSelectedEmployee] =
    useState<Employee | null>(null);
  const [editingEmployee, setEditingEmployee] =
    useState<Employee | null>(null);

  const handleViewEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
    setCurrentView("profile");
  };

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee);
    setCurrentView("form");
  };

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setCurrentView("form");
  };

  const handleSaveEmployee = (
    employeeData: Partial<Employee>,
  ) => {
    // In a real app, this would save to a database
    console.log("Saving employee:", employeeData);
    setCurrentView("employees");
    setEditingEmployee(null);
  };

  const handleBackToList = () => {
    setCurrentView("employees");
    setSelectedEmployee(null);
    setEditingEmployee(null);
  };

  const handleCancel = () => {
    setCurrentView(selectedEmployee ? "profile" : "employees");
    setEditingEmployee(null);
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar>
          <SidebarHeader>
            <div className="px-6 py-4">
              <h2 className="text-lg font-semibold">
                Union Management
              </h2>
              <p className="text-sm text-muted-foreground">
                Employee Administration
              </p>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <nav className="px-4 space-y-2">
              <Button
                variant={
                  currentView === "dashboard"
                    ? "default"
                    : "ghost"
                }
                className="w-full justify-start"
                onClick={() => setCurrentView("dashboard")}
              >
                <Home className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
              <Button
                variant={
                  currentView === "employees" ||
                  currentView === "profile" ||
                  currentView === "form"
                    ? "default"
                    : "ghost"
                }
                className="w-full justify-start"
                onClick={() => setCurrentView("employees")}
              >
                <Users className="w-4 h-4 mr-2" />
                Employees
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                disabled
              >
                <FileText className="w-4 h-4 mr-2" />
                Reports
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                disabled
              >
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </nav>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 flex flex-col">
          <header className="border-b p-4 flex items-center">
            <SidebarTrigger />
          </header>

          <main className="flex-1 p-6 overflow-auto">
            {currentView === "dashboard" && <Dashboard />}

            {currentView === "employees" && (
              <EmployeeList
                onViewEmployee={handleViewEmployee}
                onAddEmployee={handleAddEmployee}
              />
            )}

            {currentView === "profile" && selectedEmployee && (
              <EmployeeProfile
                employee={selectedEmployee}
                onBack={handleBackToList}
                onEdit={handleEditEmployee}
              />
            )}

            {currentView === "form" && (
              <EmployeeForm
                employee={editingEmployee || undefined}
                onSave={handleSaveEmployee}
                onCancel={handleCancel}
              />
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}