# Advertising incrementality

[Open the analysis](https://guhanp09.github.io/project-portfolio/sales/gift-shop/) or [read the earlier budget decision](../search-plan.pdf).

The shop numbers are simulated. The separate public benchmark uses the corrected 13,979,592-row release. No identifiable customer data or raw files are committed.

### Reproduce

Use Python 3.12 in a fresh environment. The script uses the file order in the Hugging Face parquet manifest. Compare the four SHA-256 file digests under `files` first if the provider regenerates shards.

```sh
python -m pip install numpy==2.3.5 duckdb==2.0.1
mkdir -p data
for i in 0 1 2 3
do
  curl --fail --location --retry 3 "https://huggingface.co/api/datasets/criteo/criteo-uplift/parquet/default/train/$i.parquet" -o "data/$i.parquet"
done
python measure.py data/0.parquet data/1.parquet data/2.parquet data/3.parquet > local.json
python check.py local.json
```

### Interpretation

- Unit of observation is one published row. Eligible and withheld users contribute to their assigned arms whether an exposure occurred or not. The descriptive exposure split is deliberately biased as a causal comparison.
- A single seed of 207 sets aside 5,589,511 rows. Fit each of 66 feature pairs on training data using decile bins. Smooth cell rates toward the arm mean with 500 pseudo-observations per arm. These are simple benchmarks with fixed parameters.
- For each selection rule, subtract the control conversion rate from the eligible rate within its selected test rows. Multiply by 10,000. Conditional on the training set, approximate the variance of the difference between two rankings with the sum of squared differences in row-level influence. This retains covariance from shared rows. Counts, coverage and comparison intervals are in [the results](incrementality.json).
- At 20% reach, 1,080,393 of 1,117,902 rows are shared. The estimated advantage of ranking by lift is 0.15 per 10,000, with an interval spanning zero. A wider replicated test is needed before recommending a model change. In particular, the 10% comparison is exploratory and not multiplicity-adjusted.
- These are benchmark comparisons under non-uniform privacy sampling, with no way to identify a specific real campaign or its original impact. The rates are not merchant forecasts. Input data have no merchant costs.

### Attribution

Diemert, Betlei, Renaudin and Amini, [A Large Scale Benchmark for Uplift Modeling](https://openreview.net/pdf?id=Q83-QeTB9lS), AdKDD 2018. Source [Criteo Uplift](https://huggingface.co/datasets/criteo/criteo-uplift), [parquet manifest](https://huggingface.co/api/datasets/criteo/criteo-uplift/parquet). The derived aggregates, policy comparisons and intervals are supplied under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
