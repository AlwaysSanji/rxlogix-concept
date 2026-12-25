# RxLogix Unified Safety Platform — Interactive Frontend Concept (v2)

Responsive, zero-dependency frontend concept rebuilt directly from the public brief and `RxLogix_Website_Requirements.xlsx` (113-row specification).

> **Disclaimer:** Independent design & frontend concept using synthetic example data only. Not an official RxLogix production site.

## Key Requirements Implemented
- **Visual System (`NAV-06`):** White backgrounds, RxLogix orange accents (`#E85D04`), bold headings, `prefers-reduced-motion` support.
- **Exact Navigation (`NAV-01`–`NAV-03`, `USA-03`, `USA-04`):** Sticky header with **5 menus** (`Platform`, `Solutions`, `PVOne.AI`, `Interact`, `Company`), single-level dropdowns, Escape focus restore, **14 direct module links** exposed on mobile, separate **Search** and **EN / 日本語** switch, and always-visible **Request a Demo**.
- **Hero & Platform Equation (`HOM-01`–`HOM-04`, `USA-01`, `USA-02`):** Exact headline (*"You discover medicines. We power drug safety."*), on-demand 90-sec film modal (captions + transcript, zero autoplay), selectable **`3 × 14 × 8 × 1`** equation bar, and task-first Core Product shortcuts.
- **14 Connected Modules (`PLA-01`, `PLA-02`, `MOD-01`–`MOD-14`):** Filterable **`4 / 5 / 4 / 1 = 14`** explorer with synthetic workflow examples (`PV DataHub` as shared data foundation; `PVOne.AI` as the intelligence layer).
- **8 Safety & Medical Domains (`SOL-01`, `DOM-01`–`DOM-08`):** Filterable domain cards with synthetic scenarios and recommended starting modules.
- **PVOne.AI Governance (`PVO-01`–`PVO-03`):** Side-by-side synthetic input → AI suggestion (`confidence score`) → reviewer override → final recorded decision, plus filterable agent directory.
- **Value, Search & Localization (`VAL-05`, `UTI-01`–`UTI-04`):** Build vs. Buy table, interactive ROI formula calculator (`150 / 100 = 50%`, `0` cost = `Unavailable`), abbreviation/typo search (`PVR`, `PVCM`, `PV Reprots`), EN/JA toggle, Privacy & Cookie Preferences, and Safety Reporting handoff modal.
- **Interact Hub & Demo Form (`RES-01`–`RES-08`, `DEM-01`–`DEM-04`):** Playable webinar/podcast preview player with captions & transcript, accessible inline Request a Demo validation, and local reference ID receipt.

## Verified Responsive & QA Checks
- `qa_quick_audit.py`: `HTTP 200`, `0` errors, `0` broken images, `0` missing alt.
- Zero horizontal overflow at `360×740`, `768×1024`, `1024×768`, and `1440×900`.
- Module filters verified: `All=14`, `Case=4`, `Reporting=5`, `Signal=4`, `Data=1`.
- Search abbreviation (`PVR` → `PV Reports`) & typo recovery (`PV Reprots`) verified.
- ROI calculator (`150/100 → 50%`, `cost=0 → Unavailable`) and Demo form validation verified.
