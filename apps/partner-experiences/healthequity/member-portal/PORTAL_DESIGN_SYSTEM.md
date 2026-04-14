# Healthequity Member Portal Cross-Page Design System

## Conclusion

**Yes — a reusable design system is clearly present across the portal pages.**

The HSA, Dependent Care, Movement, Transit, and Parking snapshots all reuse the same:
- global shell
- account navigation model
- card and table styling
- action CTA pattern
- manage-account resource panel
- responsive collapse behavior

What changes between pages is the **domain module**, not the underlying system.

---

## Shared foundation tokens

| Token role | Suggested value | Notes |
| --- | --- | --- |
| `color.brand.primary` | `#592C82` | Primary brand emphasis, headings, selected states |
| `color.action.primary` | `#006C7D` | Core utility / action color |
| `color.action.secondary` | `#007BAD` | Secondary action / accent blue |
| `color.text.default` | `#323232` | Main body copy |
| `color.text.muted` | `#637191` | Labels, helper text, metadata |
| `color.surface.page` | `#F4F7FB` | Page background |
| `color.surface.card` | `#FFFFFF` | Cards, panels, drawers |
| `color.border.default` | `#DEE2E6` | Low-contrast panel borders |
| `color.status.success` | `#0A8852` | Positive status / completed states |
| `radius.md` | `14px` | Common tile / card radius |
| `radius.lg` | `18px` | Larger summary cards / grouped panels |
| `shadow.card` | `0 12px 30px rgba(47, 66, 108, 0.08)` | Soft elevation |

### Typography
- **Primary family:** `Lato, Arial, sans-serif`
- **Tone:** clean utility UI with bold numeric emphasis
- **Pattern:** uppercase micro-labels + medium body copy + strong totals/amounts

### Spacing scale
- Core rhythm observed across panels and tiles: **4, 8, 12, 16, 24, 32px**

---

## Shared layout system

### 1. Global portal shell
- brand header with logo
- utility nav: `Home`, `Messages`, `Support`, `Logout`
- member identity block / profile
- desktop left rail + mobile collapse behavior

### 2. Account navigation rail
Used across all pages to switch between:
- HSA
- Dependent Care FSA 2025
- Dependent Care FSA 2026
- Transit
- Parking
- historical accounts

### 3. Content structure
Each page follows a consistent stack:
1. page-specific summary or hero area
2. quick actions / CTA row
3. main data panel (transactions, activity, orders, claims)
4. promo / guidance / marketplace or app panel
5. manage-account resources

---

## Page templates found in the snapshots

### HSA dashboard template
**Purpose:** balances, investing, and account management

**Unique modules:**
- Total Available to Spend
- Investments / Manage investments
- Recent transactions
- Plan / payroll deduction resources

### Dependent care template
**Purpose:** reimbursement and deadline tracking

**Unique modules:**
- Available Balance
- Election Amount
- Spend it By
- First Day Available
- Claim it By
- Recent activity with reimbursement rows

### Movement / ESP template
**Purpose:** claim submission and benefit tracking

**Unique modules:**
- Available this Period
- Benefit Amount
- Claim by
- Submit Receipt or Claim
- Max Benefit

### Transit / Parking template
**Purpose:** commuter ordering and balance management

**Unique modules:**
- Place Transit Order / Place Parking Order
- Monthly orders list
- Shared commuter balances
- Empty-state recent activity

---

## Reusable component inventory

These could be formalized into the design system as reusable components:

- `PortalShell`
- `PortalHeader`
- `UtilityNavIconButton`
- `AccountRail`
- `AccountTile`
- `ActionChip`
- `SummaryMetricCard`
- `DeadlineCard`
- `ActivityTable`
- `EmptyStatePanel`
- `PromoPanel`
- `ManageAccountPanel`
- `ResourceLinkList`
- `StatusPill`

---

## Recommended NextGen mapping

If this is moved into `NextGen-Design-System`, the best structure would be:

### Primitives
- colors
- spacing
- radius
- shadows
- typography

### Semantics
- `surface.page`
- `surface.card`
- `text.default`
- `text.muted`
- `interactive.primary`
- `interactive.secondary`
- `status.success`
- `status.warning`

### Components
- shell/navigation primitives
- account-selection primitives
- summary cards
- data tables
- resource panels

### Templates
- `HsaDashboardTemplate`
- `DependentCareTemplate`
- `CommuterTemplate`
- `BenefitReimbursementTemplate`

---

## Final recommendation

Treat this as a **modular portal design system**, not a collection of unrelated pages.

The strongest abstraction is:
- **one consistent shell**
- **one shared component language**
- **multiple account-specific templates**

That makes it a good candidate to formalize into the NextGen system if you want to productize it further.
