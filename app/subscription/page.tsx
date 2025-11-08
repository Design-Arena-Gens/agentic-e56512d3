export default function SubscriptionPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-zinc-900">Subscription</h1>
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <p className="text-sm text-zinc-600">Manage your plan and payment details. (Demo only)</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-zinc-200 p-3">
            <h3 className="font-medium">Pro</h3>
            <p className="text-sm text-zinc-600">Advanced analytics and alerts</p>
            <button className="mt-2 rounded-full bg-[#008080] px-4 py-2 text-sm text-white">Upgrade</button>
          </div>
          <div className="rounded-lg border border-zinc-200 p-3">
            <h3 className="font-medium">Enterprise</h3>
            <p className="text-sm text-zinc-600">Custom data and support</p>
            <button className="mt-2 rounded-full border border-[#008080] px-4 py-2 text-sm text-[#008080]">Contact Sales</button>
          </div>
        </div>
      </div>
    </div>
  );
}
