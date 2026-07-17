import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../layouts/AdminLayout";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  const deleteUser = async (id, role) => {
    if (role === "admin") {
      alert("Admin cannot be deleted");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/admin/users/${id}`);

      alert("User deleted successfully");

      loadUsers();
    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  const badge = (role) => {
    if (role === "admin")
      return "bg-red-100 text-red-700";

    if (role === "owner")
      return "bg-blue-100 text-blue-700";

    return "bg-green-100 text-green-700";
  };

  return (
    <AdminLayout>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Manage Users
        </h1>

        <button
          onClick={loadUsers}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Refresh
        </button>

      </div>

      {loading ? (
        <div className="text-center py-10">
          Loading...
        </div>
      ) : users.length === 0 ? (
        <div className="text-center py-10">
          No users found.
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">

          <table className="min-w-full">

            <thead className="bg-gray-100">

              <tr>

                <th className="px-4 py-3 text-left">
                  ID
                </th>

                <th className="px-4 py-3 text-left">
                  Name
                </th>

                <th className="px-4 py-3 text-left">
                  Email
                </th>

                <th className="px-4 py-3 text-left">
                  Phone
                </th>

                <th className="px-4 py-3 text-left">
                  Role
                </th>

                <th className="px-4 py-3 text-center">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {users.map((user) => (

                <tr
                  key={user.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="px-4 py-3">
                    {user.id}
                  </td>

                  <td className="px-4 py-3 font-semibold">
                    {user.name}
                  </td>

                  <td className="px-4 py-3">
                    {user.email}
                  </td>

                  <td className="px-4 py-3">
                    {user.phone}
                  </td>

                  <td className="px-4 py-3">

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${badge(
                        user.role
                      )}`}
                    >
                      {user.role}
                    </span>

                  </td>

                  <td className="px-4 py-3 text-center">

                    <button
                      onClick={() =>
                        deleteUser(user.id, user.role)
                      }
                      disabled={user.role === "admin"}
                      className={`px-4 py-2 rounded-lg text-white ${
                        user.role === "admin"
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-red-600 hover:bg-red-700"
                      }`}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      )}

    </AdminLayout>
  );
}