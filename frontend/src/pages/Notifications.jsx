import { useEffect, useState } from "react";
import api from "../services/api";

export default function Notifications() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const res = await api.get(`/notifications/${user.id}`);
      setNotifications(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const markRead = async (id) => {
    try {
      await api.put(`/notifications/${id}`);

      setNotifications((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, is_read: 1 } : item
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          🔔 Notifications
        </h1>

        {notifications.length === 0 ? (

          <div className="bg-white rounded-lg p-6 shadow">
            No Notifications
          </div>

        ) : (

          notifications.map((notification) => (

            <div
              key={notification.id}
              className={`mb-4 rounded-lg shadow p-5 ${
                notification.is_read
                  ? "bg-white"
                  : "bg-blue-100"
              }`}
            >
              <h2 className="text-xl font-bold">
                {notification.title}
              </h2>

              <p className="mt-2">
                {notification.message}
              </p>

              <p className="text-gray-500 text-sm mt-2">
                {notification.created_at}
              </p>

              {!notification.is_read && (
                <button
                  onClick={() => markRead(notification.id)}
                  className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Mark as Read
                </button>
              )}
            </div>

          ))

        )}

      </div>

    </div>
  );
}