import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../shared/components/Layout";

import DashboardPage from "../features/dashboard/pages/DashboardPage";

import CustomersPage from "../features/customers/pages/CustomersPage";
import CustomerDetailsPage from "../features/customers/pages/CustomerDetailsPage";
import { CustomerSitesPage } from "../features/customers/pages/CustomerSitesPage";
import { CustomerContactsPage } from "../features/customers/pages/CustomerContactsPage";

import AssetsPage from "../features/assets/pages/AssetsPage";
import AssetDetailsPage from "../features/assets/pages/AssetDetailsPage";
import { AssetTypesPage } from "../features/assets/pages/AssetTypesPage";
import { AssetHistoryPage } from "../features/assets/pages/AssetHistoryPage";

import WorkOrdersPage  from "../features/workorders/pages/WorkOrdersPage";
import WorkOrderDetailsPage from "../features/workorders/pages/WorkOrderDetailsPage";
import { WorkOrderTasksPage } from "../features/workorders/pages/WorkOrderTasksPage";
import { WorkOrderAssignmentsPage } from "../features/workorders/pages/WorkOrderAssignmentsPage";
import { WorkOrderReportsPage } from "../features/workorders/pages/WorkOrderReportsPage";

import InvoicesPage from "../features/billing/pages/InvoicesPage";
import InvoiceDetailsPage from "../features/billing/pages/InvoiceDetailsPage";
import { PricingPoliciesPage } from "../features/billing/pages/PricingPoliciesPage";

import NotificationsPage from "../features/notifications/pages/NotificationsPage";
import { DeliveryAttemptsPage } from "../features/notifications/pages/DeliveryAttemptsPage";

import { KafkaEventsPage } from "../features/system/pages/KafkaEventsPage";
import { OutboxEventsPage } from "../features/system/pages/OutboxEventsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },

      { path: "customers", element: <CustomersPage /> },
      { path: "customers/sites", element: <CustomerSitesPage /> },
      { path: "customers/contacts", element: <CustomerContactsPage /> },
      { path: "customers/:customerId", element: <CustomerDetailsPage /> },

      { path: "assets", element: <AssetsPage /> },
      { path: "assets/types", element: <AssetTypesPage /> },
      { path: "assets/history", element: <AssetHistoryPage /> },
      { path: "assets/:assetId", element: <AssetDetailsPage /> },

      { path: "work-orders", element: <WorkOrdersPage /> },
      { path: "work-orders/tasks", element: <WorkOrderTasksPage /> },
      { path: "work-orders/assignments", element: <WorkOrderAssignmentsPage /> },
      { path: "work-orders/reports", element: <WorkOrderReportsPage /> },
      { path: "work-orders/:workOrderId", element: <WorkOrderDetailsPage /> },

      { path: "invoices", element: <InvoicesPage /> },
      { path: "invoices/:invoiceId", element: <InvoiceDetailsPage /> },
      { path: "billing/pricing-policies", element: <PricingPoliciesPage /> },

      { path: "notifications", element: <NotificationsPage /> },
      { path: "notifications/delivery-attempts", element: <DeliveryAttemptsPage /> },

      { path: "system/kafka-events", element: <KafkaEventsPage /> },
      { path: "system/outbox-events", element: <OutboxEventsPage /> },
    ],
  },
]);