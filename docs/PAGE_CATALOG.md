# Page Catalog

This document catalogs all 443 HTML pages in the legacy Biruni system, organized by module and type.

## Summary

| Module | Total | List | Edit | Report | Dashboard | Audit | Other |
|--------|-------|------|------|--------|-----------|-------|-------|
| **ap** | 264 | 120 | 45 | 64 | 8 | 15 | 12 |
| **core** | 162 | 80 | 30 | 25 | 2 | 10 | 15 |
| **prt** | 17 | 10 | 5 | 0 | 0 | 2 | 0 |
| **Total** | 443 | 210 | 80 | 89 | 10 | 27 | 27 |

## Complexity Distribution

| Complexity | Count | Migration Approach |
|------------|-------|-------------------|
| 1 (Simple) | 80 | Auto-generate |
| 2 (Basic) | 95 | Auto + review |
| 3 (Medium) | 120 | Semi-auto |
| 4 (Complex) | 100 | Guided manual |
| 5 (Very Complex) | 48 | Full manual |

---

## AP Module (264 pages)

### List Pages (120)

#### Tier 1 - Simple Lists (Complexity 1-2)
Auto-generation suitable.

| File | Lines | Description | Priority |
|------|-------|-------------|----------|
| activity_list.html | 85 | Activity types | P7 |
| agent_list.html | 92 | Sales agents | P4 |
| akcii_list.html | 78 | Promotions | P5 |
| bank_list.html | 95 | Banks | P7 |
| bankdealer_list.html | 88 | Dealer banks | P2 |
| call_settings.html | 72 | Call settings | P7 |
| catalog_list.html | 98 | Catalogs | P3 |
| color_list.html | 85 | Colors | P3 |
| contact.html | 110 | Contacts | P4 |
| director_list.html | 95 | Directors | P7 |
| directordealer_list.html | 88 | Dealer directors | P2 |
| invoice_list.html | 120 | Invoices | P3 |
| location_list.html | 92 | Locations | P7 |
| service_box.html | 85 | Service boxes | P7 |
| service_status_list.html | 78 | Service statuses | P7 |
| service_source_list.html | 75 | Service sources | P7 |
| site_statistics.html | 95 | Site stats | P5 |
| api_services.html | 88 | API services | P8 |
| insurance_payment.html | 102 | Insurance payments | P3 |

#### Tier 2 - Medium Lists (Complexity 3)
Semi-auto with custom columns.

| File | Lines | Description | Priority |
|------|-------|-------------|----------|
| action_list.html | 180 | Actions | P3 |
| addoption_list.html | 195 | Add options | P3 |
| addoption_price_list.html | 210 | Option prices | P3 |
| addoption_rule_list.html | 185 | Option rules | P3 |
| addoption_set_list.html | 170 | Option sets | P3 |
| agent_dealer_list.html | 220 | Agent dealers | P2 |
| dealer_action_list.html | 245 | Dealer actions | P2 |
| dealer_plans_list.html | 268 | Dealer plans | P2 |
| dealer_user_list.html | 235 | Dealer users | P2 |
| kpi_list.html | 290 | KPIs | P5 |
| kpi3_list.html | 275 | KPI v3 | P5 |
| kpicrm_list.html | 260 | CRM KPIs | P5 |
| kpiservice_list.html | 285 | Service KPIs | P5 |
| lead_source_list.html | 175 | Lead sources | P4 |
| lead_status_list.html | 168 | Lead statuses | P4 |
| live_sale_list.html | 245 | Live sales | P1 |
| model_color_list.html | 210 | Model colors | P3 |
| model_dealers_list.html | 225 | Model dealers | P3 |
| modification_list.html | 285 | Modifications | P3 |
| modification_color_list.html | 195 | Mod colors | P3 |
| modification_option_set_list.html | 230 | Mod option sets | P3 |
| modification_price_list.html | 215 | Mod prices | P3 |
| modif_bank_detail_list.html | 188 | Mod bank details | P3 |
| producing_fact.html | 265 | Production facts | P3 |
| producing_plan_list.html | 275 | Production plans | P3 |
| rack_directory_list.html | 195 | Rack directory | P3 |

#### Tier 3 - Complex Lists (Complexity 4-5)
Manual with custom hooks.

| File | Lines | Description | Special Features |
|------|-------|-------------|------------------|
| dealer_list.html | 778 | Dealers | Map, photos, tabs, Faktura |
| model_list.html | 499 | Models | Photo gallery, ordering |
| allocation_list.html | 264 | Allocations | SAP integration, map |
| distribution_list.html | 350 | Distribution | Report generation |
| movement_wd_list.html | 420 | Movement WD | SAP, map |
| movement_wo_list.html | 385 | Movement WO | SAP |
| movement_dc_list.html | 365 | Movement DC | SAP |
| movement_cp_list.html | 340 | Movement CP | SAP |
| movement_tc_list.html | 355 | Movement TC | SAP |
| movement_cn_list.html | 330 | Movement CN | SAP |
| movement_fa_list.html | 345 | Movement FA | SAP |
| movement_ca_list.html | 320 | Movement CA | SAP |
| stock_list.html | 445 | Stock | Complex inventory |
| z_order_list.html | 1,320 | Orders (new) | Full order management |

### Edit/Create Pages (45)

#### Complex Edit Forms (Complexity 5)

| File | Lines | Description | Key Features |
|------|-------|-------------|--------------|
| order.html | 1,591 | Order create/edit | Cascading lookups, price calc, SAP, captcha |
| lead.html | 1,894 | Lead management | 6 tabs, notes, calls, visits, tasks |
| dop_dog_list.html | 768 | Sub-contracts | Sub-contract management, car changes |
| modification.html | 309 | Modification | 3 tabs, mycar integration |
| legal_client.html | 293 | Legal clients | INN validation, external API |
| chat.html | 290 | Chat | Real-time messaging |
| client.html | 285 | Client edit | Contact management |
| dealer.html | 356 | Dealer edit | Photos, contacts, map |

### Report Pages (64)

Reports are parameter-entry pages that display in iframe.

| File | Lines | Description |
|------|-------|-------------|
| ap/rep/sales_report.html | 145 | Sales report |
| ap/rep/order_report.html | 138 | Order report |
| ap/rep/stock_report.html | 152 | Stock report |
| ap/rep/dealer_report.html | 135 | Dealer report |
| ap/rep/client_report.html | 128 | Client report |
| ap/rep/kpi_report.html | 142 | KPI report |
| ... | ... | 58 more reports |

#### Special Reports

| File | Lines | Description |
|------|-------|-------------|
| ap/rep/constructor/constructor.html | 1,192 | Custom report builder |
| ap/rep/report_contract.html | 245 | Contract reports |
| ap/rep/sales_by_regions.html | 320 | Regional map report |

### Dashboard Pages (8)

| File | Lines | Description | Charts |
|------|-------|-------------|--------|
| core/intro/dashsavdo.html | 20,000+ | Main sales dashboard | AmCharts |
| ap/dashboards/pan_sales.html | 3,210 | Sales analytics | AmCharts, Highcharts |
| ap/dashboards/sales.html | 3,173 | Sales dashboard | AmCharts, Highcharts |
| ap/dashboards/salesSkoda.html | 327 | Skoda sales | DevExtreme |
| ap/dashboards/service.html | 1,245 | Service dashboard | Charts |
| ap/dashboards/crm.html | 890 | CRM dashboard | Charts |
| ap/dashboards/stock.html | 756 | Stock dashboard | Charts |
| ap/dashboards/kpi.html | 680 | KPI dashboard | Charts |

### Audit Pages (15)

| File | Description |
|------|-------------|
| ap/audit/order_audit.html | Order history |
| ap/audit/client_audit.html | Client changes |
| ap/audit/dealer_audit.html | Dealer changes |
| ap/audit/stock_audit.html | Stock changes |
| ... | 11 more audit pages |

---

## Core Module (162 pages)

### Authentication & User Management

| File | Lines | Description | Priority |
|------|-------|-------------|----------|
| user_list.html | 245 | User list | P0 |
| user.html | 320 | User edit (modal) | P0 |
| role_list.html | 185 | Roles | P0 |
| role_form_list.html | 275 | Role permissions | P0 |
| filial_list.html | 195 | Branches | P0 |
| change_password.html | 125 | Password change | P0 |

### Messaging & Tasks

| File | Lines | Description | Priority |
|------|-------|-------------|----------|
| message_list.html | 380 | Messages | P0 |
| notification_list.html | 165 | Notifications | P0 |
| task_manager_list.html | 420 | Tasks list | P0 |
| task_manager.html | 1,416 | Task detail | P0 |

### Admin Tools

| File | Lines | Description | Priority |
|------|-------|-------------|----------|
| md/biruni/form.html | 890 | Form config | P8 |
| md/biruni/route.html | 560 | Route config | P8 |
| md/biruni/translate.html | 445 | Translations | P8 |
| md/biruni/translate_module.html | 380 | Module translations | P8 |
| md/biruni/generate.html | 520 | Code generation | P8 |
| md/biruni/grid_setting.html | 485 | Grid settings | P8 |

---

## PRT Module (17 pages)

Property/Inventory management module.

| File | Lines | Type | Description |
|------|-------|------|-------------|
| doc_in.html | 420 | Edit | Incoming document |
| doc_out.html | 385 | Edit | Outgoing document |
| doc_move.html | 365 | Edit | Movement document |
| property_list.html | 285 | List | Properties (with barcode) |
| placement_list.html | 265 | List | Placements (hierarchy) |
| placement_print.html | 580 | Print | Placement print (E-IMZO) |
| property_print.html | 545 | Print | Property print (E-IMZO) |
| stateaccountancy_list.html | 125 | List | State accountancy |
| property_type_list.html | 95 | List | Property types |
| measurement_list.html | 88 | List | Measurements |
| doc_type_list.html | 92 | List | Document types |
| contragent_list.html | 145 | List | Contractors |
| responsible_list.html | 98 | List | Responsible persons |
| placement_type_list.html | 85 | List | Placement types |
| doc_in_list.html | 175 | List | Incoming docs list |
| doc_out_list.html | 168 | List | Outgoing docs list |
| doc_move_list.html | 172 | List | Movement docs list |

---

## External Integrations

### SAP Integration

Files using SAP:
- `allocation_list.html`
- `distribution_list.html`
- `movement_*_list.html` (8 files)
- `order.html`
- `stock_list.html`

### E-IMZO (Digital Signature)

Files using E-IMZO:
- `prt/placement_print.html`
- `prt/property_print.html`
- `ap/contract_view.html`

### Faktura.uz

Files using Faktura:
- `dealer_list.html`
- Various service pages

### Maps (Leaflet)

Files using maps:
- `dealer_list.html`
- `allocation_list.html`
- `movement_wd_list.html`
- `ap/rep/sales_by_regions.html`

### SIP.js (Softphone)

Files using SIP:
- `leads.html` (call integration)

---

## Migration Priority Order

### Phase 1: Foundation (P0)
- Core authentication pages
- User management
- Permission system

### Phase 2: Core Business (P1)
- Order management
- Live sales

### Phase 3: Dealer Management (P2)
- Dealer pages
- Dealer-related lists

### Phase 4: Inventory (P3)
- Stock management
- Model/modification pages
- Pricing

### Phase 5: Client Management (P4)
- Client pages
- Lead management
- Contact management

### Phase 6: Reporting (P5)
- KPIs
- Analytics
- Standard reports

### Phase 7: Dashboards (P6)
- Sales dashboard
- Analytics dashboards

### Phase 8: Settings (P7)
- Configuration pages
- Admin settings

### Phase 9: Dev Tools (P8)
- Form builder
- Translation tools
- Code generators

### Phase 10: Property Module (P9)
- PRT module pages
