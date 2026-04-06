function AdminPage() {
  return (
    <div className="mt-8 flex gap-8">
      {/* LEFT: Match History */}
      <div className="flex-grow m-5">
        <div className="bg-secondary border border-border rounded-xl p-6 h-full flex flex-col items-center justify-center text-center">
          <h2 className="text-text-primary font-semibold mb-4 flex items-center gap-2">
            Match History
          </h2>

          <div className="flex flex-col items-center text-text-muted">
            <div className="p-6 rounded-full mb-4"></div>

            <p>No match history yet</p>
          </div>
        </div>
      </div>

      {/* RIGHT: Admin Controls */}
      <aside className="w-80 flex flex-col gap-6 m-5">
        {/* Stats */}
        <div className="bg-secondary border border-border rounded-xl p-6">
          <h3 className="text-text-primary font-semibold mb-4 flex items-center gap-2">
            Admin Controls
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <StatCard label="Total Players" value="12" />
            <StatCard label="In Queue" value="0" />
            <StatCard label="Available Courts" value="4" />
            <StatCard label="Active Matches" value="0" />
          </div>
        </div>

        {/* Player Management */}
        <div className="bg-secondary border border-border rounded-xl p-6">
          <h3 className="text-text-primary font-semibold mb-3">
            Player Management
          </h3>

          <button className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:opacity-90">
            + Add New Player
          </button>
        </div>

        {/* Court Management */}
        <div className="bg-secondary border border-border rounded-xl p-6">
          <h3 className="text-text-primary font-semibold mb-3">
            Court Management
          </h3>

          <button className="w-full bg-primary text-white py-2 rounded-lg font-semibold mb-4 hover:opacity-90">
            + Add New Court
          </button>

          <div>
            <p className="text-text-muted text-sm mb-2">Existing Courts:</p>

            <div className="flex justify-between items-center bg-primary/40 border border-border px-4 py-2 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="text-text-primary">Court 1</span>
                <span className="text-xs bg-green-800 text-white px-2 py-1 rounded-full">
                  available
                </span>
              </div>

              <button className="text-red-500 hover:text-red-600">X</button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-primary/40 border border-border rounded-lg p-4 text-center">
      <p className="text-text-muted text-sm">{label}</p>
      <h2 className="text-text-primary text-xl font-bold">{value}</h2>
    </div>
  );
}

export default AdminPage;
