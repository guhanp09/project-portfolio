# How I chose the accounts

The [call planner](https://guhanp09.github.io/project-portfolio/sales/new-advertisers/) extends a [12-supplier gifting forecast](../forecast.xlsx) with an industrial territory, an event comparison and a scenario for each call. All financial figures, conversations and probabilities are hypothetical. No live ad status, buying intent or customer relationship is inferred from the listings.

## Territory

I used company names and cities in [ACMEE 2025](https://acmee.in/company_view.html) and pages 3 and 4 of [INTEC 2024](https://www.intec.codissia.com/images/download/ps.pdf). The public directory snapshot yielded 310 and 473 rows respectively. I kept the six locations below. Counts refer to listing locations, not headquarters.

| Area | ACMEE | INTEC |
| --- | ---: | ---: |
| Chennai | 165 | 41 |
| Coimbatore | 33 | 257 |
| Bengaluru | 21 | 29 |
| Hosur | 2 | 0 |
| Tiruvallur | 7 | 10 |
| Kanchipuram | 4 | 10 |
| Total | 232 | 347 |

The 229 distinct ACMEE keys plus 337 distinct INTEC keys share 42, leaving 524 keys. Company suffix, spacing and punctuation cleanup can miss brands with different trading names. For example, the two Apzem listings are represented by one product brief. A shared name across cities may also represent separate firms. Verify identities and ad history with the business before counting a new opportunity.

The committed [territory](territory.json) contains name, listed location and show only. To reconstruct from a new snapshot, supply a JSON list of company_name and city pairs in acmee.json and the original PDF as intec.pdf. Install pdfplumber and run `python roster.py`. The column boundaries and ligature repairs are specific to this edition. Directory changes will alter totals.

## Product research and qualification

Each [account brief](accounts.json) references the product supplier's public site. I chose a mix of order urgency, repeatability and technical complexity. Public information ends at listed products and directory presence. Everything from search wording through to the simulated approval day is a proposal. The shortlist is a purposive sample, not a probability model of all exhibitors.

I would ask whether the owner is a new advertiser, can approve a pilot, has capacity or a dealer agreement, and can reconcile a new quote with an invoice. The first ten prioritise an identifiable technical buyer and a measurable commercial next step. The two alternative orderings sort on pilot budget or repeat exhibition, with original order breaking ties.

| Simulated condition | Weight |
| --- | ---: |
| Blocked or outside the window | 0% |
| Initial buyer discovery | 20% |
| Technical review | 35% |
| Proposal review | 50% |
| Final approval pending | 65% |

The [spreadsheet](../sales-model.xlsx) weights first pilots that could start inside the window. The model excludes subsequent spend. It does not treat proposed amounts as realised revenue. The starting ten have ₹320,000 in proposals, ₹98,000 weighted. A 30-day delay removes ₹12,000 of weighted value. The biggest-budget ten have ₹500,000 in proposals and ₹50,500 weighted. The exercise illustrates how timing changes a forecast, not whether a particular company will buy.

## Related models

- For event investments the question concerns marginal spend. Booth setup already committed is excluded. At equal budgets, three additional event wins tie four credited Search wins when one Search buyer would have ordered anyway.
- For the [six order scenarios](../economics/cases.json), let X be the number of extra wins among n independent leads at a fixed probability p. With k open slots the expected number of fulfilled sales is E[min(X,k)]. The web calculator sums binomial probabilities relative to the mode. The workbook uses n p F(n−1,p,k−1) + k [1−F(n,p,k)] where F is the binomial CDF. Compute media headroom after servicing costs, opportunity cost, owner reserve and creative cost. The two implementations agree at the displayed precision.
