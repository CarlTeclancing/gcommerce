import MobileBottomNav from "@/components/MobileBottomNav";

export default function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-10 sm:px-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <h1 className="text-2xl font-semibold text-slate-900">Profile</h1>
        <p className="text-sm text-slate-600">
          Update your personal details and preferences.
        </p>
        <form className="mt-6 space-y-4">
          <label className="text-sm text-slate-600">
            Full name
            <input
              type="text"
              defaultValue="Kemi Johnson"
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
            />
          </label>
          <label className="text-sm text-slate-600">
            Email
            <input
              type="email"
              defaultValue="kemi@spasphere.com"
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
            />
          </label>
          <label className="text-sm text-slate-600">
            Interests
            <input
              type="text"
              defaultValue="Massage, Facial, Body Therapy"
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
            />
          </label>
          <button
            type="submit"
            className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white"
          >
            Save changes
          </button>
        </form>
      </section>
      <MobileBottomNav />
    </div>
  );
}
