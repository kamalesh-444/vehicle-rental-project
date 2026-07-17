export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="bg-white shadow h-16 flex justify-between items-center px-8">
      <h2 className="text-2xl font-bold">
        Owner Dashboard
      </h2>
      <div className="text-lg font-semibold">
        Welcome, {user?.name}
      </div>
    </div>
  );
}