export const projects = [
  {
    id: 'proj-01',
    number: '01',
    accent: 'var(--accent-amber)',
    image: null,
    animatedCard: true,
    size: 'size-wide',
    tags: ['Python', 'ARIMA', 'statsmodels', 'Pandas', 'NumPy'],
    title: 'Fuel Price Time-Series Forecasting',
    short: 'ARIMA forecasting on multi-year fuel pricing data — 4.2% MAPE on 30-day horizon, 87% variance captured.',
    problem:
      'Fuel prices fluctuate with seasonality, tax policy, and market events. Pricing decisions were reactive, missing optimal margin windows and losing revenue.',
    approach:
      'Decomposed multi-year pricing data into trend, seasonal, and residual components. Tested ARIMA, SARIMA, and regression-based models using walk-forward validation. Visualized forecasts vs actuals with confidence intervals. Diagnosed residuals to validate model assumptions.',
    tools: 'Python, Pandas, NumPy, statsmodels, Matplotlib, Seaborn, Jupyter Notebook',
    insights:
      'Recurring seasonal patterns quantified. ARIMA: 4.2% MAPE. Regression: 87% variance captured. Two exogenous shock periods identified requiring model recalibration.',
    impact:
      'Adopted by pricing committee for weekly strategy sessions. Enabled proactive margin management, significantly reducing reactive pricing decisions.',
  },
  {
    id: 'proj-02',
    number: '02',
    accent: 'var(--accent-rose)',
    image: '/images/Dashboard 2.png',
    size: 'size-third',
    tags: ['Python', 'Scikit-learn', 'Isolation Forest', 'SQL'],
    title: 'Credit Risk & Anomaly Detection System',
    short: 'Multi-method anomaly detection pipeline — 35% false positive reduction, 14 high-risk accounts flagged per cycle.',
    problem:
      'Detect unusual patterns in credit scoring data indicating fraud or emerging risk while minimizing false alarms that consumed analyst time.',
    approach:
      'Multi-method pipeline: Isolation Forest + Z-score + Mahalanobis distance. Segmented customers by behavior profile before scoring. Three-stage validation: auto-flag → analyst review → confirmed class. Built Power BI monitoring dashboards for ongoing tracking.',
    tools: 'Python, Scikit-learn, SQL, Pandas, Matplotlib, Power BI',
    insights:
      '14 high-risk accounts identified in one cycle. 35% FP reduction vs rule-based detection. Discovered payment-timing-to-default correlation absent from existing models.',
    impact:
      'Framework adopted as standard quarterly risk review process. Improved early detection while reducing unnecessary escalations.',
  },
  {
    id: 'proj-03',
    number: '03',
    accent: 'var(--accent-blue)',
    image: '/images/nexusai-demo.png',
    size: 'size-third',
    tags: ['LLaMA 3', 'FAISS', 'FastAPI', 'LangChain', 'Docker', 'NVIDIA A100'],
    title: 'NexusAI Enterprise RAG Intelligence Platform',
    short: 'On-premises RAG AI assistant — 96.4% retrieval accuracy, ~320ms latency, zero cloud dependencies.',
    liveDemo: '/nexusai-enterprise.html',
    problem:
      'Real-time intelligent querying across internal fuel products, pricing, tax regulations, and policies. Manual lookup: 15–30 min per query. Sending data to cloud APIs was prohibited.',
    approach:
      'Full RAG pipeline: document ingestion (PDFs, CSVs, DBs) → semantic chunking with metadata via LangChain → vector embeddings (all-MiniLM-L6-v2) → FAISS indexing → LLaMA 3 inference via Ollama on NVIDIA A100 80GB. FastAPI backend with token auth + RBAC. Chat interface showing source chunks and confidence scores. Meeting Intelligence module: Whisper transcription → RAG-indexed → queryable with timestamp references. Containerized in Docker.',
    tools: 'Python, LLaMA 3, Ollama, FAISS, FastAPI, LangChain, sentence-transformers, Whisper, Docker, NVIDIA A100 80GB',
    insights:
      '~320ms end-to-end latency. 96.4% retrieval accuracy. <2.1% hallucination rate. 12,847+ document chunks indexed. ~2,400 daily queries. 99.97% uptime.',
    impact:
      'Average query resolution: 20 minutes → under 1 second. Complete data sovereignty maintained. Trusted for customer-facing operations.',
  },
  {
    id: 'proj-04',
    number: '04',
    accent: 'var(--accent-emerald)',
    image: '/images/Home.png',
    size: 'size-third',
    tags: ['Power BI', 'SQL', 'DAX', 'Data Modeling', 'Python'],
    title: 'KPI Dashboard & Operational Analytics',
    short: 'Executive KPI dashboards with drill-down — reporting cycle from 2 days to real-time, 50+ weekly active users.',
    problem:
      'Leadership lacked centralized KPI visibility. Excel-based reports were delayed 2+ days, inconsistent across teams, and prone to manual errors.',
    approach:
      'Automated SQL ETL pipelines extracting from multiple operational sources. Interactive Power BI dashboards with drill-down by department, region, and time. DAX measures for collection rates, aging buckets, delinquency trends, revenue vs target. Row-level security for role-based access.',
    tools: 'Power BI, SQL, DAX, Excel, Python',
    insights:
      'Hidden trends in AR aging surfaced. 23% of overdue accounts concentrated in 3 customer segments. Seasonal collection dips previously undetected.',
    impact:
      'Reporting cycle: 2 days → real-time. Adopted across 4 departments, 50+ weekly active users. Directly informed quarterly strategy reviews.',
  },
  {
    id: 'proj-05',
    number: '05',
    accent: 'var(--accent-indigo)',
    image: '/images/Automation.png',
    size: 'size-third',
    tags: ['Python', 'OpenCV', 'YOLO', 'FastAPI', 'Docker', 'GPU Inference'],
    title: 'Dock Vision AI',
    short: 'Real-time computer vision pipeline for automated dock object detection and operational monitoring — deployed on GPU infrastructure.',
    problem:
      'Manual visual inspection was slow, inconsistent, and error-prone. Required automated real-time monitoring to flag anomalies and safety violations.',
    approach:
      'End-to-end CV pipeline: frame extraction → YOLO-based object detection → classification → anomaly flagging → alert generation. FastAPI serving layer. GPU-optimized inference with batch processing. Integrated with operational dashboards via REST API. Docker-containerized.',
    tools: 'Python, OpenCV, YOLO, FastAPI, Docker, NVIDIA GPU, NumPy, Pandas',
    insights:
      'Reduced manual inspection time by 70%. Detection accuracy exceeded 91% in production. Identified recurring anomaly patterns tied to specific operational windows.',
    impact:
      'Automated monitoring deployed across operational workflows. Enabled 24/7 anomaly detection with instant alerting. Freed analyst time for strategic review.',
  },
  {
    id: 'proj-06',
    number: '06',
    accent: 'var(--accent-purple)',
    image: '/images/BBLC 11.png',
    size: 'size-third',
    tags: ['SQL', 'Python', 'Statistical Analysis', 'Compliance'],
    title: 'Transaction Fraud Detection System',
    short: 'SQL-based fraud monitoring for a global payment processor — millions of daily transactions, regulatory compliance.',
    problem:
      'Major payment processor needed robust anomaly detection across millions of daily transactions to prevent fraud and satisfy regulatory requirements.',
    approach:
      'SQL-based extraction and monitoring tools for high-volume data. Statistical anomaly detection flagging transactions deviating from behavioral baselines. Trend analysis correlating patterns with known fraud vectors. Structured compliance reports for regulatory submissions.',
    tools: 'SQL, Python, Excel, internal monitoring platforms',
    insights:
      'Recurring irregular patterns in specific merchant categories detected. Timing-based anomalies correlated with known fraud vectors. Regional risk concentrations uncovered.',
    impact:
      'Strengthened fraud prevention capabilities. Reports directly supported regulatory compliance. Reduced mean time to detection for suspicious transaction patterns.',
  },
  {
    id: 'proj-07',
    number: '07',
    accent: 'var(--accent-sky)',
    image: '/images/Personal Finance.png',
    size: 'size-half',
    tags: ['Python', 'SQL', 'Power BI', 'Automation', 'cron'],
    title: 'Automated ETL Pipeline & Reporting System',
    short: 'End-to-end automated data pipelines — manual reporting effort cut from 20 hrs/week to 4 hrs/week.',
    problem:
      'Analysts spent 15–20 hours/week on manual extraction, cleaning, and report formatting. Reports were inconsistent and contained avoidable errors.',
    approach:
      'Modular Python ETL pipelines automating extraction from databases, APIs, and flat files. Validation checks at each stage (schema, null, range, cross-source reconciliation). Scheduled workflows generating Power BI and Excel outputs. Monitoring and alerting for pipeline failures.',
    tools: 'Python, SQL, Power BI, Excel, cron / task scheduling',
    insights:
      '70% of manual effort was on fully-automatable cleaning tasks. Standardized transformation rules eliminated cross-team reporting discrepancies.',
    impact:
      'Manual reporting effort reduced 80%. Human error eliminated from recurring reports. Significant analyst time freed for strategic work.',
  },
  {
    id: 'proj-08',
    number: '08',
    accent: 'var(--accent-teal)',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
    size: 'size-half',
    tags: ['Python', 'spaCy', 'NLTK', 'Transformers', 'SQL'],
    title: 'NLP & Text Analytics Engine',
    short: 'NLP pipeline for automated text classification and sentiment analysis — 89% classification accuracy across thousands of documents.',
    problem:
      'Large volumes of unstructured text (reports, feedback, documents) required manual review, creating bottlenecks in research and operational workflows.',
    approach:
      'NLP pipeline: text preprocessing (tokenization, lemmatization, stopword removal) → feature extraction (TF-IDF, sentence embeddings) → classification (logistic regression + transformer fine-tuning) → sentiment scoring → structured output. Integrated with SQL database for downstream analytics.',
    tools: 'Python, spaCy, NLTK, Hugging Face Transformers, Scikit-learn, SQL, Pandas',
    insights:
      '89% classification accuracy on held-out test set. Transformer models outperformed TF-IDF baseline by 14%. Identified key topic clusters previously requiring manual categorization.',
    impact:
      'Document review time reduced by 65%. Automated classification integrated into research workflows. Enabled large-scale text analysis previously infeasible.',
  },
  {
    id: 'proj-09',
    number: '09',
    accent: 'var(--accent-orange)',
    image: '/images/Line Dancing.png',
    size: 'size-third',
    tags: ['R', 'Python', 'Statistics', 'LaTeX', 'Research'],
    title: 'Regression Analysis for Research Outcomes',
    short: 'Rigorous regression models on economic datasets — 78% variance explained, corrected two misleading prior assumptions.',
    problem:
      'Research teams needed rigorous statistical evaluation of economic variable relationships. Previous analyses lacked proper assumption checking, leading to potentially misleading conclusions.',
    approach:
      "Multiple regression models (linear, logistic, mixed-effects). Diagnostics: VIF multicollinearity, residual normality, homoscedasticity, Cook's distance. Hypothesis testing with Bonferroni correction. Results reported with CIs, effect sizes, and full model diagnostics.",
    tools: 'R (lme4, tidyverse, ggplot2), Python (statsmodels, scipy), LaTeX',
    insights:
      'Predictors explaining 78% of outcome variance identified. Two previously-assumed-significant variables flagged as non-significant after controlling for confounders. Heteroscedasticity in original analyses detected and corrected.',
    impact:
      'Findings informed published policy recommendations. Methodology enabled replication by future researchers. Corrected misleading conclusions from prior work.',
  },
  {
    id: 'proj-10',
    number: '10',
    accent: 'var(--accent-lime)',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
    size: 'size-third',
    tags: ['Python', 'Scikit-learn', 'Time-Series', 'IoT', 'Pandas'],
    title: 'Predictive Maintenance & IoT Analytics',
    short: 'Predictive maintenance model on sensor time-series data — reduced unplanned downtime by identifying failure signatures 48hrs in advance.',
    problem:
      'Unplanned equipment failures caused costly operational downtime. Reactive maintenance schedules missed early warning signals present in sensor data streams.',
    approach:
      'Engineered features from multi-sensor time-series (vibration, temperature, pressure): rolling statistics, FFT frequency components, change-point detection. Trained classification models (Random Forest, Gradient Boosting) to predict failure within 48-hour window. Threshold tuning to optimize precision-recall tradeoff. Real-time scoring pipeline.',
    tools: 'Python, Scikit-learn, Pandas, NumPy, Matplotlib, signal processing libraries',
    insights:
      'Failure signatures detectable 48+ hours in advance with 84% precision. Three distinct failure modes identified through unsupervised clustering. Model outperformed rule-based threshold system by 3.2x on recall.',
    impact:
      'Unplanned downtime reduced significantly. Maintenance teams alerted proactively. Enabled shift from reactive to predictive maintenance strategy.',
  },
  {
    id: 'proj-11',
    number: '11',
    accent: 'var(--accent-emerald)',
    image: '/images/Expenses.png',
    size: 'size-third',
    tags: ['Python', 'R', 'SQL', 'Git', 'Jupyter'],
    title: 'Data Validation & Reproducibility Framework',
    short: 'Reusable validation workflows across multiple research projects — caught silent quality issues in 12% of records, QA time cut 60%.',
    problem:
      'Research datasets from multiple sources had inconsistent formats, undocumented transformations, and silent quality issues threatening analytical reliability and publication integrity.',
    approach:
      'Modular validation pipelines: completeness, type consistency, range validation, cross-source reconciliation. Reusable cleaning and transformation modules. Jupyter and R Markdown documentation for full transparency. Version-controlled with Git.',
    tools: 'Python, R, SQL, Git, Jupyter Notebooks, R Markdown',
    insights:
      '12% of records had silent quality issues that would have affected results. Automated validation reduced QA time 60%.',
    impact:
      'Framework adopted across multiple research projects and teams. Became standard template for new studies. Ensured reproducibility for publication and regulatory compliance.',
  },
];
