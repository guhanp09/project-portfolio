# Guhan Purushothaman — Project Portfolio

Runnable source, models, tests and documentation. Each repository describes its own scope and distinguishes simulations, synthetic data and reconstructed source from measured or original artifacts.

## Sales and advertising

**[Try the four decision tools](https://guhanp09.github.io/project-portfolio/sales/)** or [download the Excel model](https://guhanp09.github.io/project-portfolio/sales/new-advertisers/sales-model.xlsx).

| Decision | Evidence and working files |
| --- | --- |
| [Which ten industrial suppliers would I call?](https://guhanp09.github.io/project-portfolio/sales/new-advertisers/) | [Two directories and 25 account briefs](docs/sales/new-advertisers/methods), [five owner proposals](docs/sales/new-advertisers/owner-briefs.pdf) and a simulated 90-day forecast. |
| [When does a creator introduction make sense?](https://guhanp09.github.io/project-portfolio/bytesized-careers/advertisers/) | An extension to ByteSized Careers. [Twelve fictional briefs and a blank experiment log](docs/bytesized-careers/advertisers). |
| [What can the seller afford per customer?](https://guhanp09.github.io/project-portfolio/sales/new-advertisers/economics/) | Six adjustable order models extend the [welcome-kit pitch](docs/sales/new-advertisers/sales-proposal.pdf). |
| [How many sales did the ads add?](https://guhanp09.github.io/project-portfolio/sales/gift-shop/) | A revision of the Chennai simulation with a separate [reproducible Criteo analysis](docs/sales/gift-shop/methods) on 13,979,592 records. |

## Cryptocurrency projects

- **[Crypto Settlement Operations](https://github.com/guhanp09/crypto-settlement-operations#readme)** builds an auditable deposit workflow with quorum finality, receipt identity and balancing entries. A public Sepolia witness reconstructs the trie from 184 receipts. [Replay a moved deposit](https://guhanp09.github.io/crypto-settlement-operations/?view=finality&step=03-reorg).
- **[DeFi Treasury Risk Lab](https://github.com/guhanp09/defi-treasury-risk-lab#readme)** compares Aave liquidation sizing, debt recovery and pool depth on 240 synthetic positions, with a pinned Uniswap quote witness. [Compare liquidation cases](https://guhanp09.github.io/defi-treasury-risk-lab/?view=execution&case=thin).

## Supply chain and business planning

**[Read the planning portfolio](planning-work.md)** for FC capacity, same-day promise constraints, inventory risk and financial planning.

- **[CapacityBridge — FC Capacity and D0 Planning](projects/capacitybridge)** — Six-FC staffing and internal/3PL allocation; 120 synthetic demand/disruption cases, 240 policy runs, SQL reconciliation, an Excel workbook and a planning review. The reserve policy trades higher modelled service for higher operating cost.

## Product development and applied ML

**[Read the product-work portfolio](product-work.md)** for the problems, implementation choices, measured evidence and next decisions behind the work.

- **[ByteSized Careers — Early demand and founder-led matching](https://guhanp09.github.io/project-portfolio/bytesized-careers/)** — Hundreds of early-access signups and a concierge service that introduces creator-economy job seekers to freelance recruiters with matching requirements.
- **[Indian Consumer Academy — Audience & Product Iteration](case-studies/indian-consumer-academy.md)** — Consumer-education Instagram channel with 6,120 followers in the reviewed profile snapshot; documented content decisions, creative alternatives and a one-page case study.
- **[OpenAtlas — Multilingual Search & Launch Evaluation](https://github.com/guhanp09/openatlas)** — English/Bengali/Telugu search prototype; 1,222 held-out queries, language-level quality checks and measured data-saver payloads on a derived TyDi QA retrieval task.
- **[SourcePatch — Review Notes After Source Changes](https://github.com/guhanp09/sourcepatch)** — Local review of exported NotebookLM notes with versioned evidence, human-approved corrections and 26 authored revision scenarios.
- **[FirstMile — Onboarding Experiments & Launch Guardrails](https://github.com/guhanp09/firstmile)** — CSV funnel analysis, fixed-horizon experiments, allocation checks and error guardrails, demonstrated with synthetic events.
- **[SignalDesk — Evaluated ML Support Routing](https://github.com/guhanp09/signaldesk)** — 77-intent classifier with validation-selected review thresholds; 92.0% accepted-query precision at 90.8% coverage on the public BANKING77 test set.
- **[MarketLane — Marketplace Launch & Unit Economics](https://github.com/guhanp09/marketlane)** — 268 simulation runs comparing launch breadth, pricing and matching policies; transaction ledgers and explicit economic assumptions.

## Analog and mixed-signal

- **[MillerOTA — CMOS Op-Amp Design & PVT Characterisation](https://github.com/guhanp09/miller-ota)** — SKY130 transistor-level two-stage OTA; DC/AC/transient/noise analysis and 135 PVT/load conditions.
- **[LinkScope — CMOS CTLE & Receiver Equalisation](https://github.com/guhanp09/linkscope-ctle)** — Transistor-level receiver CTLE; R/C tuning, 45 PVT conditions and a separate linearized link model.
- **[ClockLoop — Charge-Pump PLL Dynamics & Noise Budgeting](https://github.com/guhanp09/clockloop-pll)** — Behavioral phase-domain PLL; 81 sensitivity cases, 15 acquisition scenarios and illustrative jitter budgeting.
## Compilers and computer systems

- **[NPUForge Hardware — Compiler Backend & Native Simulation](https://github.com/guhanp09/npuforge-hardware)** — Executable binary images, MLIR/LLVM lowering, memory allocation and native C++ execution.
- **[NPUForge — ONNX-to-NPU Compiler & Simulator](https://github.com/guhanp09/npuforge)** — Tensor IR, fusion, tiling, compute/DMA simulation and ONNX Runtime numerical checks.
## Engineering and reliability

**[Read the engineering and reliability portfolio](engineering-reliability-work.md)** for aircraft report analysis, configuration review, mechanical verification and electrical test evidence.

- **[DefectReview — Aircraft Reliability Analysis](https://github.com/guhanp09/defect-review)** — SQL analysis of 67,649 accepted public FAA reports; source/date checks, JASC/ATA chapter review and investigation queues. Separate synthetic exposure examples demonstrate rates, MTBUR and uncertainty.
- **[Effectivity Desk — Configuration & AD/SB Review](https://github.com/guhanp09/effectivity-desk)** — Sourced FAA AD study, three-state effectivity rules, revision/configuration evidence and synthetic work-scope, cost and warranty cases.
- **[PackBench — Cell Data & Telemetry Verification](https://github.com/guhanp09/packbench)** — Public CALCE measurement reduction, separate-run voltage-model evaluation and C packet/fault tests; target compilation is distinguished from hardware execution.

- **[CondenserLab — Condenser CAD & CFD Verification](https://github.com/guhanp09/condenserlab)** — Parametric FreeCAD designs, thermal modelling and OpenFOAM verification.
- **[VibraMount — Vibration Isolation & Optimisation](https://github.com/guhanp09/vibramount)** — Constrained stiffness/damping sweeps and parametric compressor-mount designs.
- **[DrainFlow — Condensate Tray & Drainage Optimisation](https://github.com/guhanp09/drainflow)** — Geometry screening and installation-tilt water-retention analysis.
- **[DustGuard — Condenser Fouling & Thermal Performance](https://github.com/guhanp09/dustguard)** — Assumed fouling scenarios, fan operating points and thermal sensitivity.
- **[Ground Effect Lab](https://github.com/guhanp09/ground-effect-lab)** — Lifting-line and mission energy calculations with explicit ground-effect assumptions.
- **[Laminate Bench](https://github.com/guhanp09/laminate-bench)** — Composite laminate/beam calculations, layup screening and a proposed coupon fixture; no fabricated coupons.
- **[Low Altitude Guard](https://github.com/guhanp09/low-altitude-guard)** — C++ clearance-control prototype, wave/sensor-fault simulation and retained failure cases.
## Data and analysis

**[Read the analytics portfolio](analytics-work.md)** for SQL methods, commercial reviews, publisher metrics and experiment decisions.

- **[SlotLedger — Publisher Yield & Market Reporting](https://github.com/guhanp09/slot-ledger)** — SQL reconciliation of 504,310 synthetic event deliveries and 140,000 ad requests; four-market yield reports, fixed-mix analysis and a sourced reporting-workflow comparison.
- **[PartsGraph — Component Dependencies & Supply Scenarios](https://github.com/guhanp09/partsgraph)** — BOM dependency graphs and inventory-constrained allocation under simulated disruptions.
- **[Casebook — Evidence-Grounded Support Investigation](https://github.com/guhanp09/casebook)** — Version-aware ingestion, retrieval evaluation and cited source evidence.
- **[Credit Risk Model Validation & Stress Testing](https://github.com/guhanp09/credit-risk-model-validation)** — Synthetic borrower data, out-of-time validation, model diagnostics and stress scenarios.
- **[LossLens — Motor Insurance Pricing & Loss-Cost Modelling](https://github.com/guhanp09/losslens)** — Exposure-aware frequency/severity models on public policy data.
- **[ReserveWatch — Claims Reserving & Backtesting](https://github.com/guhanp09/reservewatch)** — Reserving methods, historical backtests and uncertainty analysis.
- **[Revenue Anatomy — Commercial Performance Analysis](https://github.com/guhanp09/revenue-anatomy)** — Retail transaction SQL/Python analysis and Excel reports.
- **[CashCycle — Receivables & Cash Forecasting](https://github.com/guhanp09/cashcycle)** — Simulated cash forecasts, receivables ageing and formula-driven Excel models.
## Software and products

- **[CreatorJobs — Hiring Marketplace](https://github.com/guhanp09/bytesized-careers)** — Pre-launch full-stack marketplace with application, messaging and administration workflows.
- **[ByteSized Careers — Early Access Waitlist](https://github.com/guhanp09/bytesized-careers-waitlist)** — Resumable onboarding, verified email and protected administration.
- **[Online Dictionary Admin](https://github.com/guhanp09/online-dictionary-admin)** — Android client, FastAPI backend, MySQL persistence and automated checks.
- **[Diagonal Grid Puzzle](https://github.com/guhanp09/diagonal-grid-puzzle-2021)** — Unity puzzle with independently tested diagonal-reachability rules; reconstructed source is documented.
## Writing and visual communication

- **[Over the Fence — Illustrated Mathematics Book](https://github.com/guhanp09/over-the-fence)** — Existing 121-page book, chapter source and programmatic illustration/publishing pipeline.
- **[Finance Film Production Archive](https://github.com/guhanp09/indian-finance-academy-films)** — Source, storyboards and production assets for three Remotion films published on Indian Consumer School’s YouTube channel.

## Published writing

[Personal WordPress blog](https://guhanpurushothaman.wordpress.com/). The links below are an index of already-published writing, not a claim that the WordPress website source is hosted here.

- [Why I stopped watching John Oliver’s last week tonight](https://guhanpurushothaman.wordpress.com/2021/02/02/why-i-stopped-watching-john-olivers-last-week-tonight/)
- [A plea for political introspection](https://guhanpurushothaman.wordpress.com/2021/02/02/a-plea-for-political-introspection/)
- [Three recurring arguments against firecrackers reviewed](https://guhanpurushothaman.wordpress.com/2021/02/02/three-recurring-arguments-against-firecrackers-reviewed/)
- [Gender neutrality](https://guhanpurushothaman.wordpress.com/2021/02/02/gender-neutrality/)
- [The amorality of art](https://guhanpurushothaman.wordpress.com/2021/02/02/the-amorality-of-art/)
- [Chapter 1.1: Introduction to Fourier series](https://guhanpurushothaman.wordpress.com/2021/02/02/chapter-1-1-introduction-to-fourier-series-2/)
- [Chapter 1.2: Developing the mathematical architecture for Fourier analysis](https://guhanpurushothaman.wordpress.com/2021/02/02/chapter-1-2-developing-the-mathematical-architecture-for-fourier-analysis/)
- [Have we “killed” the internet?](https://guhanpurushothaman.wordpress.com/2019/01/30/have-we-killed-the-internet/)
- [Warfare in the world of cryptocurrency](https://guhanpurushothaman.wordpress.com/2018/02/11/206/)
- [The boisterous flames of wounded zeal and fury melt into a Mauldin membrane of artful periphery](https://guhanpurushothaman.wordpress.com/2018/01/14/the-boisterous-flames-of-wounded-zeal-and-fury-melt-into-a-mauldin-membrane-of-artful-periphery/)

The circuit studies use public SKY130 models and ngspice; ClockLoop uses a behavioral phase-domain model. Detailed assumptions and validation results are documented in each repository.
