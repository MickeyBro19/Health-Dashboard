## 📊 Domain Health Overview Dashboard

A performance-focused, data-heavy dashboard UI designed to simulate how a SaaS platform visualizes domain and inbox health at scale.

This project demonstrates scalable frontend architecture, derived state management, and clean UI patterns commonly used in internal admin dashboards.

---

## ✨ Features

* **Aggregated Summary Metrics**

    * Total domains
    * Total inboxes
    * Average reply rate
    * Average bounce rate

* **Data-heavy Domain Table**

    * Supports hundreds of domains
    * Health indicators (Good / Warning / Bad)
    * Color-coded reply and bounce rates
    * Relative “last updated” timestamps

* **Powerful Client-side Filtering**

    * Search by domain name
    * Filter by health status
    * Filter by sequencer (Instantly / SmartLead)

* **Hierarchical Drill-down**

    * Domain → Inbox-level details
    * Side drawer with backdrop
    * Preserves context while exploring details

* **Performance-aware Architecture**

    * Derived state using memoization
    * No unnecessary re-computation
    * Predictable, single-source-of-truth state flow

---

## 🧠 Key Concepts Demonstrated

* **Derived State Management**

    * Summary metrics and filtered views are computed from raw data instead of stored redundantly

* **Scalable UI Patterns**

    * Separation of raw data, filtered data, and presentation
    * Component responsibility boundaries

* **Performance Optimization**

    * `useMemo` used intentionally for aggregation and filtering over large datasets

* **Clean Component Architecture**

    * Presentation components remain stateless
    * State ownership centralized at the page level

* **Utility-first Styling**

    * Tailwind CSS for consistent, maintainable styling
    * Neutral, enterprise-focused design system

---

## 🛠️ Tech Stack

* **React**
* **TypeScript**
* **Vite**
* **Tailwind CSS**

---

## 📁 Project Structure

```text
src/
 ├─ components/
 │   ├─ DomainTable/
 │   │   ├─ DomainTable.tsx
 │   │   └─ HealthBadge.tsx
 │   ├─ DomainDrawer/
 │   │   └─ DomainDrawer.tsx
 │
 ├─ data/
 │   └─ generateDomains.ts
 │
 ├─ types/
 │   └─ domain.ts
 │
 ├─ utils/
 │   └─ formatTime.ts
 │
 ├─ App.tsx
 └─ main.tsx
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 📌 Notes on Data

* All data is **mocked** but structured to closely resemble real backend responses.
* Domain and inbox data is generated programmatically to simulate scale.
* The architecture is designed so backend APIs can be integrated without major refactors.

---

## 🧩 Design Philosophy

This dashboard prioritizes:

* **Instant load times**
* **Readable, scannable data presentation**
* **Clear visual hierarchy**
* **Predictable data flow**

The goal is to mirror how real-world SaaS admin panels are built rather than showcase visual flair.

---

## 🔮 Future Improvements

* Server-side pagination or virtualization for very large datasets
* WebSocket / SSE-based real-time updates
* Backend-driven health thresholds
* Route-based deep linking for domains
* API integration replacing mock data

---

## 📄 License

This project is for demonstration and educational purposes.

---