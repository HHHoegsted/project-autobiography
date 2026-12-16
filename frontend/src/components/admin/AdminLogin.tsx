import { FormEvent, useState } from "react";
import { loginAdmin } from "../../api/admin";

export function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    try {
      await loginAdmin(username, password);
      onLogin();
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : "Administration login failed",
      );
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-slate-100">
      <form
        className="mx-auto max-w-md space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-6"
        onSubmit={submit}
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Project Autobiography
          </p>
          <h1 className="mt-4 text-3xl font-bold">Administration</h1>
        </div>
        <label className="block space-y-2">
          <span className="font-medium">Username</span>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </label>
        <label className="block space-y-2">
          <span className="font-medium">Password</span>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {error && (
          <p className="text-sm text-rose-300" role="alert">
            {error}
          </p>
        )}
        <button
          className="rounded-lg bg-cyan-300 px-4 py-2 font-semibold text-slate-950"
          type="submit"
        >
          Sign in
        </button>
      </form>
    </main>
  );
}
