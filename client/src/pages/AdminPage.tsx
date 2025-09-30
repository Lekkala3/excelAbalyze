import { AdminPanel, type AdminUser, type AdminFile } from "@/components/AdminPanel";

export default function AdminPage() {
  // TODO: remove mock data
  const mockUsers: AdminUser[] = [
    {
      id: "1",
      username: "john_doe",
      email: "john@example.com",
      role: "admin",
      filesUploaded: 15,
      joinedDate: "2024-01-15",
    },
    {
      id: "2",
      username: "jane_smith",
      email: "jane@example.com",
      role: "user",
      filesUploaded: 8,
      joinedDate: "2024-02-20",
    },
    {
      id: "3",
      username: "bob_wilson",
      email: "bob@example.com",
      role: "user",
      filesUploaded: 23,
      joinedDate: "2024-03-10",
    },
    {
      id: "4",
      username: "alice_brown",
      email: "alice@example.com",
      role: "user",
      filesUploaded: 12,
      joinedDate: "2024-03-15",
    },
  ];

  const mockFiles: AdminFile[] = [
    {
      id: "1",
      fileName: "Sales_Data_Q1.xlsx",
      owner: "john_doe",
      size: "245 KB",
      uploadDate: "2024-03-25",
    },
    {
      id: "2",
      fileName: "Marketing_Report.xlsx",
      owner: "jane_smith",
      size: "512 KB",
      uploadDate: "2024-03-24",
    },
    {
      id: "3",
      fileName: "Revenue_Analysis.xlsx",
      owner: "bob_wilson",
      size: "389 KB",
      uploadDate: "2024-03-23",
    },
    {
      id: "4",
      fileName: "Customer_Data.xlsx",
      owner: "alice_brown",
      size: "1.2 MB",
      uploadDate: "2024-03-22",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Admin Panel</h1>
        <p className="text-muted-foreground mt-1">
          Manage users, files, and system settings
        </p>
      </div>

      <AdminPanel
        users={mockUsers}
        files={mockFiles}
        onDeleteUser={(id) => console.log("Delete user:", id)}
        onDeleteFile={(id) => console.log("Delete file:", id)}
        onToggleRole={(id) => console.log("Toggle role:", id)}
      />
    </div>
  );
}
