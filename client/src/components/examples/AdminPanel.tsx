import { AdminPanel } from "../AdminPanel";

export default function AdminPanelExample() {
  const mockUsers = [
    {
      id: "1",
      username: "john_doe",
      email: "john@example.com",
      role: "admin" as const,
      filesUploaded: 15,
      joinedDate: "2024-01-15",
    },
    {
      id: "2",
      username: "jane_smith",
      email: "jane@example.com",
      role: "user" as const,
      filesUploaded: 8,
      joinedDate: "2024-02-20",
    },
    {
      id: "3",
      username: "bob_wilson",
      email: "bob@example.com",
      role: "user" as const,
      filesUploaded: 23,
      joinedDate: "2024-03-10",
    },
  ];

  const mockFiles = [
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
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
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
