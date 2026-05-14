import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaBell,
  FaChevronDown,
  FaChevronRight,
  FaFileInvoiceDollar,
  FaHome,
  FaIndustry,
  FaRegAddressBook,
  FaServer,
  FaSitemap,
  FaTasks,
  FaTools,
  FaUsers,
} from "react-icons/fa";
import { MdAssignment, MdHistory, MdPrecisionManufacturing } from "react-icons/md";
import { TbReportAnalytics } from "react-icons/tb";
import { BsDatabaseFillGear } from "react-icons/bs";

type SidebarChildItem = {
  label: string;
  path: string;
  icon?: React.ReactNode;
};

type SidebarMenuItem = {
  label: string;
  icon: React.ReactNode;
  path?: string;
  children?: SidebarChildItem[];
};

const menuItems: SidebarMenuItem[] = [
  {
    label: "Dashboard",
    icon: <FaHome />,
    path: "/",
  },
  {
    label: "Customers",
    icon: <FaUsers />,
    children: [
      {
        label: "Customer List",
        path: "/customers",
        icon: <FaRegAddressBook />,
      },
      {
        label: "Customer Sites",
        path: "/customers/sites",
        icon: <FaSitemap />,
      },
      {
        label: "Contacts",
        path: "/customers/contacts",
        icon: <FaUsers />,
      },
    ],
  },
  {
    label: "Assets",
    icon: <MdPrecisionManufacturing />,
    children: [
      {
        label: "Asset Registry",
        path: "/assets",
        icon: <FaIndustry />,
      },
      {
        label: "Asset Types",
        path: "/assets/types",
        icon: <FaTools />,
      },
      {
        label: "Asset History",
        path: "/assets/history",
        icon: <MdHistory />,
      },
    ],
  },
  {
    label: "Work Orders",
    icon: <FaTasks />,
    children: [
      {
        label: "Work Orders",
        path: "/work-orders",
        icon: <FaTasks />,
      },
      {
        label: "Tasks",
        path: "/work-orders/tasks",
        icon: <MdAssignment />,
      },
      {
        label: "Assignments",
        path: "/work-orders/assignments",
        icon: <FaUsers />,
      },
      {
        label: "Reports",
        path: "/work-orders/reports",
        icon: <TbReportAnalytics />,
      },
    ],
  },
  {
    label: "Billing",
    icon: <FaFileInvoiceDollar />,
    children: [
      {
        label: "Invoices",
        path: "/invoices",
        icon: <FaFileInvoiceDollar />,
      },
      {
        label: "Pricing Policies",
        path: "/billing/pricing-policies",
        icon: <BsDatabaseFillGear />,
      },
    ],
  },
  {
    label: "Notifications",
    icon: <FaBell />,
    children: [
      {
        label: "Notifications",
        path: "/notifications",
        icon: <FaBell />,
      },
      {
        label: "Delivery Attempts",
        path: "/notifications/delivery-attempts",
        icon: <TbReportAnalytics />,
      },
    ],
  },
  {
    label: "System",
    icon: <FaServer />,
    children: [
      {
        label: "Kafka Events",
        path: "/system/kafka-events",
        icon: <FaServer />,
      },
      {
        label: "Outbox Events",
        path: "/system/outbox-events",
        icon: <BsDatabaseFillGear />,
      },
    ],
  },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    Customers: false,
    Assets: false,
    "Work Orders": false,
    Billing: false,
    Notifications: false,
    System: false,
  });

  function toggleMenu(label: string) {
    setOpenMenus((previous) => ({
      ...previous,
      [label]: !previous[label],
    }));
  }

  return (
    <aside
      className={[
        "fixed left-0 top-0 z-40 h-screen bg-slate-950 text-slate-200 shadow-xl transition-all duration-300",
        collapsed ? "w-20" : "w-70",
      ].join(" ")}
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center justify-between border-b border-slate-800 px-5">
          {!collapsed && (
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-emerald-400">
                SmartOps
              </h1>
              <p className="text-xs text-slate-500">Operations Platform</p>
            </div>
          )}

          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <FaChevronRight /> : "×"}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-1">
            {menuItems.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openMenus[item.label];

              if (!hasChildren && item.path) {
                return (
                  <NavLink
                    key={item.label}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      [
                        "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition",
                        isActive
                          ? "bg-emerald-500 text-white shadow-sm"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white",
                        collapsed ? "justify-center" : "",
                      ].join(" ")
                    }
                  >
                    <span className="text-base">{item.icon}</span>
                    {!collapsed && <span>{item.label}</span>}
                  </NavLink>
                );
              }

              return (
                <div key={item.label}>
                  <button
                    type="button"
                    onClick={() => toggleMenu(item.label)}
                    className={[
                      "flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white",
                      collapsed ? "justify-center" : "justify-between",
                    ].join(" ")}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-base">{item.icon}</span>
                      {!collapsed && <span>{item.label}</span>}
                    </span>

                    {!collapsed && (
                      <span className="text-xs text-slate-500">
                        {isOpen ? <FaChevronDown /> : <FaChevronRight />}
                      </span>
                    )}
                  </button>

                  {hasChildren && isOpen && !collapsed && (
                    <div className="mt-1 space-y-1 border-l border-slate-800 pl-4">
                      {item.children?.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          className={({ isActive }) =>
                            [
                              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
                              isActive
                                ? "bg-emerald-500 text-white"
                                : "text-slate-400 hover:bg-slate-800 hover:text-white",
                            ].join(" ")
                          }
                        >
                          <span className="text-sm">{child.icon}</span>
                          <span>{child.label}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        {!collapsed && (
          <div className="border-t border-slate-800 p-4">
            <div className="rounded-xl bg-slate-900 p-4">
              <p className="text-sm font-semibold text-white">Backend Status</p>
              <p className="mt-1 text-xs text-slate-500">
                Java 21 · PostgreSQL · Kafka
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="text-xs text-slate-400">Connected</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}