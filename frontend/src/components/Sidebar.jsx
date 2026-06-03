export default function Sidebar() {
  return (
    <div className="w-72 bg-[#081126] border-r border-blue-900 p-5">

      <h1 className="text-3xl font-bold mb-8">
        🏥 NeoMed Chat
      </h1>

      <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-xl mb-4">
        + New Chat
      </button>

      <div className="space-y-3">

        <div className="bg-[#0E1A3D] p-4 rounded-xl">
          📄 Documents
        </div>

        <div className="bg-[#0E1A3D] p-4 rounded-xl">
          📊 Analytics
        </div>

        <div className="bg-[#0E1A3D] p-4 rounded-xl">
          ⚙️ Settings
        </div>

      </div>

    </div>
  );
}