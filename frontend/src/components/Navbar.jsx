import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="border-b border-ink/10 bg-parchment">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-xl font-semibold tracking-tight text-ink">
          TaskForge
        </Link>
        {user && (
          <div className="flex items-center gap-4">
            <span className="text-sm text-ink/70">Hi, {user.name.split(" ")[0]}</span>
            <button
              onClick={handleLogout}
              className="rounded-full border border-ink/20 px-4 py-1.5 text-sm font-medium text-ink transition hover:border-clay hover:text-clay"
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
