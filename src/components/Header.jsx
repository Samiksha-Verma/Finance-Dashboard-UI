import { useApp } from '../context/AppContext';

export default function Header() {
  const { role, setRole, theme, toggleTheme } = useApp();

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo-icon">💳</div>
        <span className="logo-text">Finance Dashboard</span>
      </div>

      <div className="header-right">
        {/* Role switcher */}
        <select
          className="role-select"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          aria-label="Switch role"
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>

        {/* Theme toggle */}
        <button
          className="theme-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
