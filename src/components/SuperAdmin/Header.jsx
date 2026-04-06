function SuperHeader() {
  return (
    <>
      <header className="bg-secondary border-b border-border px-6 py-4 flex justify-between items-center">
        {/* Left section */}
        <div>
          <h1 className="text-text-primary text-xl font-bold">
            Badminton Court Manager
          </h1>
          <p className="text-text-muted text-sm">
            Real-time queue & ranking system
          </p>
        </div>

        {/* Center section (SOLACE logo) */}
        <h2 className="text-text-primary text-2xl font-extrabold mx-auto pr-20">
          WELCOME TO SOLACE
        </h2>

        {/* Right section */}
        <div className="text-right">
          <p className="text-text-muted text-sm">Active Players</p>
          <h2 className="text-text-primary text-xl font-bold">2</h2>
        </div>
      </header>
    </>
  );
}

export default SuperHeader;
