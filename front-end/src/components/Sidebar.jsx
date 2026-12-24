import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const icons = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  tickets: (
    <>
      <path d="M4 5h16v14H4z" />
      <path d="M8 9h8M8 13h5" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="4" />
      <circle cx="17" cy="9" r="3" />
      <path d="M2 21a7 7 0 0 1 14 0M14 21a5 5 0 0 1 8 0" />
    </>
  ),
  reports: (
    <>
      <path d="M6 2h9l4 4v16H6z" />
      <path d="M14 2v5h5M9 12h6M9 16h6" />
    </>
  ),
  analytics: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 16 4-5 3 3 5-7" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.1A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3v-4h.1A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.1A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 .6 1 1.7 1.7 0 0 0 1.1.4H21v4h-.1A1.7 1.7 0 0 0 19.4 15z" />
    </>
  ),
};

const groups = [
  {
    title: "Principal",
    id: "sidebar-principal-heading",
    items: [{ label: "Dashboard", icon: "dashboard", to: "/" }],
  },
  {
    title: "Chamados",
    id: "sidebar-chamados-heading",
    items: [{ label: "Meus chamados", icon: "tickets", to: "/tickets" }],
  },
  {
    title: "Gestão",
    id: "sidebar-gestao-heading",
    items: [
      { label: "Equipe", icon: "team", to: "/team" },
      { label: "Relatórios", icon: "reports", to: "/reports" },
      { label: "Análises", icon: "analytics", to: "/analytics" },
    ],
  },
  {
    title: "Pessoal",
    id: "sidebar-pessoal-heading",
    items: [{ label: "Configurações", icon: "settings", to: "/settings" }],
  },
];

function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function SidebarLink({ label, icon, to, onClick }) {
  return (
    <NavLink
      className={({ isActive }) =>
        `sidebar-link${isActive ? " sidebar-link--active" : ""}`
      }
      to={to}
      end={to === "/" || to === "/tickets"}
      onClick={onClick}
    >
      <Icon name={icon} />
      <span>{label}</span>
    </NavLink>
  );
}

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);
  const closeSidebar = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <aside
        className={`sidebar${isOpen ? " is-open" : ""}`}
        id="sidebar"
      >
        <Link
          className="sidebar-brand"
          to="/"
          aria-label="DevDesk"
          onClick={closeSidebar}
        >
          <span className="sidebar-brand__logo">DD</span>
          <span className="sidebar-brand__copy">
            <strong>DevDesk</strong>
            <small>Central de suporte técnico</small>
          </span>
        </Link>

        <nav className="sidebar-nav" aria-label="Navegação principal">
          {groups.map((group) => (
            <div className="sidebar-group" key={group.title}>
              <p
                className="sidebar-heading"
                id={group.id}
              >
                {group.title}
              </p>
              <ul
                aria-labelledby={group.id}
              >
                {group.items.map((item) => (
                  <li key={item.label}>
                    <SidebarLink
                      {...item}
                      onClick={closeSidebar}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

      </aside>

      <button
        ref={toggleRef}
        className="sidebar-toggle"
        type="button"
        aria-controls="sidebar"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </>
  );
}
