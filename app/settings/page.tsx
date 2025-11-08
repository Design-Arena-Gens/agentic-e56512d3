export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-zinc-900">Settings</h1>
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex items-center justify-between gap-2 text-sm">
            <span className="text-zinc-700">Enable compact tables</span>
            <input type="checkbox" aria-label="Enable compact tables" />
          </label>
          <label className="flex items-center justify-between gap-2 text-sm">
            <span className="text-zinc-700">Reduce animations</span>
            <input type="checkbox" aria-label="Reduce animations" />
          </label>
        </div>
      </div>
    </div>
  );
}
