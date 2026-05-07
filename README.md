# Smart Operations Portal

SmartOps Portal is the React-based web portal for the SmartOps Platform.

It is designed as a modern B2B operations dashboard that consumes the SmartOps Java backend modules:

- Customer Management
- Asset Management
- Work Order Management
- Billing
- Notifications

The frontend is part of a larger fullstack portfolio project built to demonstrate modern Java backend architecture, React frontend development, modular design, event-driven architecture, and production-oriented engineering practices.

---

## 1. Project Purpose

The goal of this frontend is to provide a clean and professional user interface for managing the full SmartOps operational workflow:

```text
Customer -> Site -> Asset -> Work Order -> Intervention -> Invoice -> Notification
```

The project is also used as a learning and interview preparation platform for Java / React fullstack roles.

It demonstrates:

- React with TypeScript
- Feature-based frontend architecture
- Client-side routing
- API integration with a Java backend
- B2B dashboard design
- Clean separation between features, shared components, and application configuration
- End-to-end product thinking

---

## 2. Tech Stack

The project uses:

```text
React v19+
TypeScript
Vite
React Router
TanStack Query
Axios
React Hook Form
Zod
Tailwind CSS
```

Planned additions:

```text
shadcn/ui
Dashboard KPIs
Advanced forms
Authentication
Role-based access control
End-to-end testing
Production deployment pipeline
```

---

## 3. Backend Context

This frontend is built to consume the SmartOps backend API.

The backend is implemented as a Java 21 Spring Boot modular platform with modules such as:

```text
smartops-customer
smartops-asset
smartops-workorder
smartops-billing
smartops-notification
```

The backend currently provides:

- REST APIs
- PostgreSQL persistence
- Kafka outbox publisher
- Event-driven notification processing
- Modular monolith architecture designed to evolve toward microservices
- Business workflows for customer, asset, work order, billing, and notification management

---

## 4. Current Implementation Status

This repository currently contains the initial frontend setup.

Implemented so far:

```text
React + TypeScript project setup
Vite configuration
Initial source folder structure
Application routing setup
Feature folders created
Shared folders created
```

Current project structure:

```text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers.tsx
├── shared/
│   ├── api/
│   ├── components/
│   └── utils/
├── features/
│   ├── dashboard/
│   ├── customers/
│   ├── assets/
│   ├── workorders/
│   ├── billing/
│   └── notifications/
└── main.tsx
```

---

## 5. Target Features

The final frontend will include the following sections.

### Dashboard

The dashboard will show an operational overview:

- Number of customers
- Number of assets
- Open work orders
- Completed work orders
- Generated invoices
- Failed notifications
- Recent activity

---

### Customers

The customer module will allow users to:

- List customers
- View customer details
- Create customers
- View customer sites
- View customer contacts

Backend endpoints consumed:

```http
GET /api/v1/customers
GET /api/v1/customers/{customerId}
POST /api/v1/customers
```

Planned endpoints:

```http
POST /api/v1/customers/{customerId}/sites
POST /api/v1/customers/{customerId}/contacts
```

---

### Assets

The asset module will allow users to:

- List assets
- View asset details
- Create assets
- Search assets by customer, site, serial number, or status
- View asset history
- Update an asset
- Change asset lifecycle status

Backend endpoints consumed:

```http
GET /api/v1/assets
GET /api/v1/assets/{assetId}
POST /api/v1/assets
PUT /api/v1/assets/{assetId}
PATCH /api/v1/assets/{assetId}/status
GET /api/v1/assets/{assetId}/history
```

---

### Work Orders

The work order module will provide the main operational workflow.

Users will be able to:

- Create a work order
- View work order details
- Assign a technician
- Accept assignment
- Start intervention
- Complete work order
- Cancel work order
- Add work order tasks
- View assignments
- View intervention report

Backend endpoints consumed:

```http
GET /api/v1/work-orders
GET /api/v1/work-orders/{workOrderId}
POST /api/v1/work-orders
POST /api/v1/work-orders/{workOrderId}/assignments
POST /api/v1/work-orders/{workOrderId}/accept
POST /api/v1/work-orders/{workOrderId}/start
POST /api/v1/work-orders/{workOrderId}/complete
POST /api/v1/work-orders/{workOrderId}/cancel
POST /api/v1/work-orders/{workOrderId}/tasks
GET /api/v1/work-orders/{workOrderId}/tasks
GET /api/v1/work-orders/{workOrderId}/assignments
GET /api/v1/work-orders/{workOrderId}/report
```

---

### Billing

The billing module will allow users to:

- List invoices
- View invoice details
- Search invoices by customer, work order, or status
- Generate invoice from completed work order
- Mark invoice as sent
- Cancel invoice

Backend endpoints consumed:

```http
GET /api/v1/invoices
GET /api/v1/invoices/{invoiceId}
POST /internal/v1/invoices/generate-from-work-order/{workOrderId}
POST /api/v1/invoices/{invoiceId}/mark-sent
POST /api/v1/invoices/{invoiceId}/cancel
```

---

### Notifications

The notification module will allow users to:

- List notifications
- View notification details
- Search notifications by recipient, status, or event type
- Retry failed notifications
- View delivery attempts

Backend endpoints consumed:

```http
GET /api/v1/notifications
GET /api/v1/notifications/{notificationId}
GET /api/v1/notifications?recipientReference={recipientReference}
GET /api/v1/notifications?status=FAILED
GET /api/v1/notifications?eventType=WORK_ORDER_ASSIGNED
POST /api/v1/notifications/{notificationId}/retry
GET /api/v1/notifications/{notificationId}/delivery-attempts
```

---

## 6. Getting Started

### Prerequisites

Make sure you have installed:

```text
Node.js
npm
Git
```

Recommended versions:

```text
Node.js 22+
npm 11+
```

---

### Install dependencies

```bash
npm install
```

---

### Start development server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 7. Environment Variables

Create a `.env` file at the root of the frontend project:

```env
VITE_API_BASE_URL=http://localhost:8081
```

This value points to the SmartOps backend.

---

## 8. Available Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run build
```

Builds the application for production.

```bash
npm run preview
```

Previews the production build locally.

```bash
npm run lint
```

Runs linting if configured.

---

## 9. Frontend Architecture

The project follows a feature-based architecture.

### `features/`

Contains business-specific UI and logic.

Examples:

```text
customers
assets
workorders
billing
notifications
```

Each feature can contain:

```text
api/
hooks/
pages/
components/
schemas/
types/
```

### `shared/`

Contains reusable application building blocks.

Examples:

```text
API client
layout components
status badges
formatting utilities
error handling helpers
```

### `app/`

Contains application-level setup.

Examples:

```text
router
providers
root app component
```

---

## 10. API Integration Strategy

API communication will be handled using:

```text
Axios
TanStack Query
```

Axios will be used for HTTP requests.

TanStack Query will be used for:

- loading states
- error states
- caching
- mutations
- automatic invalidation after updates

Example flow:

```text
React page
  ↓
feature hook
  ↓
feature API client
  ↓
shared HTTP client
  ↓
SmartOps backend
```

---

## 11. Planned Development Roadmap

### Phase A — Frontend foundation

```text
Project setup
Routing
Application layout
Shared API client
Shared UI components
Customer list and details
```

### Phase B — Asset module

```text
Asset list
Asset details
Create asset
Update asset
Change status
Asset history
```

### Phase C — Work order module

```text
Work order list
Work order details
Create work order
Assign technician
Accept work order
Start intervention
Complete work order
Cancel work order
Tasks
Intervention report
```

### Phase D — Billing module

```text
Invoice list
Invoice details
Generate invoice
Mark invoice as sent
Cancel invoice
```

### Phase E — Notification module

```text
Notification list
Notification details
Retry failed notification
Delivery attempts
```

### Phase F — Dashboard

```text
Operational KPIs
Recent work orders
Recent invoices
Failed notifications
End-to-end workflow summary
```

---

## 12. Demo Scenario

The final application will support the following end-to-end demo:

```text
1. Create a customer
2. Create a customer site
3. Create an asset
4. Create a work order for the asset
5. Assign the work order to a technician
6. Accept the work order
7. Start the intervention
8. Complete the intervention with used parts
9. Generate an invoice
10. Publish Kafka events through the backend outbox pattern
11. Consume notification events
12. Display notifications in the frontend
```

This demo is designed to show fullstack capability across:

```text
React frontend
Java backend
PostgreSQL database
Kafka messaging
modular architecture
business workflows
```

---

## 13. Author

Patrick Deslé Djomo | Senior Full-Stack Enginner
