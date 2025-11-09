import React from 'react'

export function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
        <p className="text-sm text-neutral-500 mb-6">This is a demo login page.</p>
        <form onSubmit={(e) => e.preventDefault()}>
          <label className="block mb-2 text-sm">Email</label>
          <input
            type="email"
            className="w-full mb-4 px-3 py-2 border rounded"
            placeholder="you@example.com"
          />
          <label className="block mb-2 text-sm">Password</label>
          <input
            type="password"
            className="w-full mb-4 px-3 py-2 border rounded"
            placeholder="••••••••"
          />
          <div className="flex items-center justify-between">
            <button className="px-4 py-2 rounded bg-brand-500 text-white">Sign in</button>
          </div>
        </form>
      </div>
    </div>
  )
}
