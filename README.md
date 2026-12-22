# 🍽️ SmartServe

### Prepare Smarter. Waste Less. Serve Better.

**SmartServe** is an intelligent canteen demand forecasting and preparation planning platform built to help college canteens make better food preparation decisions.

It helps kitchen operators estimate item-wise demand, plan preparation batches, adjust quantities based on their judgement, and track actual sales and leftovers.

Instead of depending entirely on guesswork, SmartServe brings demand estimation and preparation planning together in one interactive dashboard.

<p align="center">
  <a href="https://smartserve-nine.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Demo-SmartServe-174B38?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo"/>
  </a>
  <img src="https://img.shields.io/badge/Project-SANKALP%202.0-orange?style=for-the-badge" alt="SANKALP 2.0"/>
  <img src="https://img.shields.io/badge/Problem-SK--DE--03-green?style=for-the-badge" alt="SK-DE-03"/>
</p>

<p align="center">
  <b>🌐 Live Application:</b>
  <a href="https://smartserve-nine.vercel.app/">smartserve-nine.vercel.app</a>
</p>

---

## 📸 Project Preview

### 1. Landing Page

The landing page introduces SmartServe, its purpose, and its approach to improving canteen preparation planning.

\<p align="center">
  \<img src="./screenshots/homepage.png" />
\</p>

### 2. Interactive Dashboard

The interactive dashboard allows users to explore different campus-day scenarios, adjust preparation quantities, and understand demand-planning outcomes.

\<p align="center">
&#x20; \<img src="./screenshots/dashboard.png" width="100%" alt="SmartServe Interactive Dashboard"/>
\</p>

**Dashboard Highlights:**

- Multiple day-type planning scenarios.
- Editable demand multipliers.
- Item-wise forecasted demand.
- Suggested preparation quantities.
- Manual worker overrides.
- Actual sales and leftover tracking.
- Stockout-risk identification.
- Forecast versus actual comparison.

### 3. System Architecture

The architecture illustrates how SmartServe processes canteen information and converts it into actionable preparation recommendations.

\<p align="center">   \<img src="./screenshots/architecture.jpg" width="100%" alt="SmartServe System Architecture"/> \</p>


---

## 🚩 Problem Statement

**SK-DE-03: Canteen Demand Forecasting to Cut Food Waste**

College canteens face a recurring operational challenge: deciding how much food to prepare every day.

Demand can change depending on weekdays, college events, examinations, holidays, and student preferences.

This creates two major challenges:

- **Over-preparation:** Preparing more food than students actually purchase can result in leftovers.
- **Under-preparation:** Preparing insufficient quantities can cause popular food items to become unavailable.

Without organised demand information, kitchen operators may find it difficult to make consistent preparation decisions.

SmartServe aims to make this process more organised and data-informed.

---

## 💡 Our Solution

SmartServe provides an interactive planning environment that connects demand estimation with practical kitchen decisions.

The platform allows users to explore demand scenarios, view item-wise preparation suggestions, manually override quantities, and compare preparation decisions with actual outcomes.

Our approach combines forecasting logic with human judgement instead of treating automated estimates as unquestionable instructions.

---

## ✨ Key Features

### 📊 1. Interactive Demand Planning

Explore how estimated food demand changes across different campus-day scenarios.

Available planning scenarios include:

- Regular Day
- Exam Week
- College Fest
- Half-Day / Holiday

Each scenario uses an editable planning multiplier to demonstrate changes in estimated demand.

### 🍛 2. Item-Wise Preparation Planning

View individual food items alongside their demand estimates and suggested preparation quantities.

The dashboard demonstrates this using:

- Vegetable Biryani
- Idli
- Dosa
- Meals
- Fried Rice

### 👨‍🍳 3. Worker Override

Kitchen staff can manually adjust suggested preparation quantities to account for practical requirements and their own judgement.

This keeps the preparation process human-controlled.

### ⚠️ 4. Stockout Risk Identification

The dashboard highlights situations where planned preparation is below forecasted demand or the illustrative sales requirement.

This helps operators identify items that may require additional preparation.

### 📉 5. Leftover Tracking

Compare preparation quantities against actual sales to understand potential leftover quantities.

### 📈 6. Demand Insights

The dashboard includes visual comparisons such as:

- Weekly demand trends.
- Forecast versus actual sales.
- Item-wise preparation summaries.
- Scenario-based planning changes.

---

## ⚙️ How SmartServe Works

The application follows a simple operational workflow:

1. **Data Input:** Provide available sales records and menu information through CSV upload or manual entry.
2. **Data Processing:** Clean and organise the input information.
3. **Demand Forecasting:** Generate item-wise demand estimates.
4. **Preparation Planning:** Convert estimates into suggested batch quantities.
5. **Staff Review:** Allow kitchen operators to review and override recommendations.
6. **Outcome Tracking:** Compare preparation, sales, and leftovers.
7. **Feedback:** Use actual outcomes to improve future estimates.

---

## 🏗️ System Architecture

The conceptual architecture consists of the following components:

| Component | Responsibility |
|---|---|
| Canteen Operator | Provides and reviews operational information |
| Data Input | CSV upload and manual entry |
| Data Processing | Cleaning and grouping records |
| Demand Forecasting | Produces item-wise estimates |
| Preparation Planning | Calculates suggested batch quantities |
| SmartServe Dashboard | Displays forecasts and allows staff overrides |
| Outcome Tracking | Records sold and leftover quantities |
| Feedback Loop | Supports improvement of future estimates |

**Important:** The architecture diagram represents the intended system workflow. Actual data-source integrations and forecasting improvements require implementation and pilot validation.

---

## 🧪 Interactive Demo

SmartServe includes an interactive planning simulator with illustrative demo data.

Users can experiment with different day types and observe how planning multipliers affect preparation recommendations.

### Example dashboard scenario

| Dashboard Metric | Illustrative Value |
|---|---:|
| Total batches planned | 26 |
| Suggested preparation | 570 plates |
| Menu items | 5 |
| Items flagged for stockout review | 2 |

These values are illustrative demo outputs, not measured MVGR canteen results.

The simulator also demonstrates manual preparation overrides and the comparison of suggested quantities with actual sales.

---

## 🛠️ Technology & Development

SmartServe is developed as a web-based application and deployed using Vercel.

| Layer | Technology |
|---|---|
| Application | Web-based interface |
| Hosting / Deployment | Vercel |
| UI | Existing project frontend |
| Forecasting | Explainable moving-average approach |
| Planning | Scenario multipliers and batch calculations |
| Visualisation | Demand and forecast comparison charts |

The exact framework, libraries, and dependencies should be verified against the project's source code before adding their names here.

---

## 🌱 Expected Impact

SmartServe is designed to support:

- Better daily food preparation decisions.
- More organised kitchen planning.
- Reduced avoidable food leftovers.
- Improved availability of popular menu items.
- Better visibility into demand patterns.
- More informed operational decisions.

These are expected benefits, not yet independently measured outcomes.

---

## 🚀 Future Enhancements

We aim to explore additional capabilities as SmartServe develops:

- Advanced machine-learning forecasting.
- Weather-based demand estimation.
- Academic calendar integration.
- Ingredient requirement prediction.
- Inventory management.
- Automated shortage notifications.
- Multi-canteen analytics.
- Historical performance reporting.

---

## 👨‍💻 Team BiriyaniByte

Built by **Team BiriyaniByte** for SANKALP 2.0.

| Member | Responsibility |
|---|---|
| **SHREEVATHSAV** | Team Lead, System Architecture, Data Pipeline, Forecasting Logic and Integration |
| **SRIDUTT** | Frontend Development, Dashboard Design and Testing |
| **BHAVANEESH** | Dataset Preparation, Validation and Documentation |

---

## 🏆 Hackathon Information

| Detail | Information |
|---|---|
| Project Name | SmartServe |
| Team Name | BiriyaniByte |
| Hackathon | SANKALP 2.0 |
| Institution | MVGR College of Engineering (A) |
| Problem ID | SK-DE-03 |
| Domain | Data Engineering |
| Academic Year | 2026–2027 |

---

## 📌 Important Note

SmartServe is a hackathon project.

The dashboard currently demonstrates its planning workflow using illustrative demo data. These values should not be interpreted as verified canteen records, actual food-waste measurements, or proven forecasting accuracy.

Real-world performance needs to be evaluated through a canteen pilot using actual preparation, sales, and leftover records.

---

## ❤️ Our Vision

We believe better information can lead to better everyday decisions.

With SmartServe, we aim to make canteen preparation more organised, improve food availability, and reduce avoidable food waste through practical technology.

<p align="center">
  <b>SmartServe × BiriyaniByte</b>
  <br/>
  <i>Prepare Smarter. Waste Less. Serve Better.</i>
</p>

<p align="center">
  Made with ❤️ by Team BiriyaniByte
</p>
