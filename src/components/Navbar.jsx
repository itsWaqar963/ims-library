export default function Navbar({ user, onLogin, onLogout, isAuthLoading }) {
  return (
    <header className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <button
          type="button"
          className="text-lg font-semibold tracking-tight text-gray-900"
        >
          IMS Library
        </button>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="hidden text-sm text-gray-600 sm:inline">
                Welcome,{" "}
                <span className="font-medium text-gray-900">
                  {user.displayName || "User"}
                </span>
              </span>

              <button
                onClick={onLogout}
                className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-gray-100"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={onLogin}
              disabled={isAuthLoading}
              className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-gray-100 disabled:opacity-60"
            >
              {isAuthLoading ? "Opening..." : "Login"}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
