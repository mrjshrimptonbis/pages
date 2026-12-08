// Shrimpy CS — Unit A4: Machine Learning (17 Official IBDP CS Topics, 51 Audited Exam Questions)
window.IBCS_UNITS['A4'] = {
  "unitId": "A4",
  "code": "A4",
  "title": "Machine Learning",
  "guidingQuestion": "What principles and approaches should be considered to ensure machine learning models produce accurate results ethically?",
  "topics": [
    {
      "id": "A4.1.1",
      "subtopicGroup": "A4.1 Machine Learning Fundamentals",
      "level": "SL",
      "title": "Types of Machine Learning & Real-World Applications",
      "shortTitle": "ML Types & Applications",
      "statement": "Describe the types of machine learning and their applications in the real world.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": false,
        "examPractice": true
      },
      "disabledReasons": {
        "pythonLab": "Conceptual SL foundation topic\u2014explore the Paradigm Router & Practice Suite instead."
      },
      "explainer": {
        "intuition": "Machine learning flips classic coding on its head: instead of hand-writing rules, we feed data so the system learns rules itself. Supervised learning studies with an answer key, unsupervised learning sorts without labels, reinforcement learning learns by trial-and-error rewards, and transfer learning reuses an existing model's brain for a related task.",
        "keyPoints": [
          "Supervised learning uses labelled input-output pairs for classification (categories) or regression (continuous numbers).",
          "Unsupervised learning finds hidden groupings or patterns inside unlabelled data (clustering, association rules).",
          "Reinforcement learning trains an agent via environment interactions, states, actions, and scalar rewards.",
          "Transfer learning adapts a pre-trained model's learned representations to a new domain with far less data."
        ],
        "examTip": "Whenever a scenario mentions 'historical labelled examples', think Supervised. No labels? Unsupervised. Trial-and-error feedback loop? Reinforcement. Reusing an existing model? Transfer.",
        "vocab": [
          {
            "term": "Supervised Learning",
            "def": "Training a model on labelled input-output pairs to predict categories or continuous values."
          },
          {
            "term": "Unsupervised Learning",
            "def": "Discovering hidden clusters, structures, or associations in unlabelled data."
          },
          {
            "term": "Reinforcement Learning",
            "def": "Training an agent to maximize cumulative reward through environment interaction."
          },
          {
            "term": "Transfer Learning",
            "def": "Adapting a model pre-trained on a large dataset to solve a related task quickly."
          }
        ]
      },
      "simId": "A4.1.1",
      "experiments": [
        "Route all 6 real-world scenarios in the Paradigm Router and verify how label availability changes the paradigm.",
        "Switch between Medical X-Rays and Autonomous Warehouse Drone to spot why reward loops beat static labels for navigation.",
        "Inspect why Transfer Learning dramatically cuts training data needs for rare wildlife species recognition."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Supervised Learning",
            "back": "Learns a mapping from inputs to known target labels (classification or regression)."
          },
          {
            "front": "Unsupervised Learning",
            "back": "Uncovers hidden patterns or groupings in unlabelled data (e.g., customer segmentation)."
          },
          {
            "front": "Reinforcement Learning",
            "back": "An agent takes actions in an environment and learns a policy from rewards and penalties."
          },
          {
            "front": "Transfer Learning",
            "back": "Reuses weights learned on a broad source task to accelerate learning on a specialized target task."
          }
        ],
        "cloze": {
          "prompt": "Complete the core ML paradigm summary:",
          "segments": [
            "In ",
            " learning, a model trains on labelled pairs to predict either discrete classes or continuous values. When labels are absent, ",
            " learning discovers hidden groupings. Meanwhile, ",
            " learning trains an agent using delayed ",
            ", whereas ",
            " learning adapts a pre-trained network to a new task."
          ],
          "answers": [
            "supervised",
            "unsupervised",
            "reinforcement",
            "rewards",
            "transfer"
          ],
          "bank": [
            "supervised",
            "unsupervised",
            "reinforcement",
            "rewards",
            "transfer",
            "compiled"
          ]
        },
        "sortIt": {
          "prompt": "Sort each real-world system into its primary ML paradigm:",
          "buckets": [
            "Supervised",
            "Unsupervised",
            "Reinforcement"
          ],
          "cards": [
            {
              "text": "Email spam filter trained on 50,000 labelled messages",
              "bucket": "Supervised"
            },
            {
              "text": "Grouping streaming viewers into taste clusters without prior tags",
              "bucket": "Unsupervised"
            },
            {
              "text": "Game-playing bot improving by winning/losing matches",
              "bucket": "Reinforcement"
            },
            {
              "text": "Predicting house prices from past sale records",
              "bucket": "Supervised"
            },
            {
              "text": "Robotic arm learning optimal grip via trial-and-error scores",
              "bucket": "Reinforcement"
            },
            {
              "text": "Finding shopping basket item pairs with no target column",
              "bucket": "Unsupervised"
            }
          ]
        },
        "matcher": [
          {
            "term": "Classification",
            "def": "Supervised prediction of a discrete category such as 'Fraud' or 'Legit'."
          },
          {
            "term": "Regression",
            "def": "Supervised prediction of a continuous numeric quantity such as temperature."
          },
          {
            "term": "Clustering",
            "def": "Unsupervised grouping of similar records without predefined class labels."
          },
          {
            "term": "Transfer Learning",
            "def": "Fine-tuning a pre-trained vision model on a smaller specialized image set."
          }
        ],
        "quickQA": [
          {
            "q": "A hospital has 80,000 scans with NO diagnoses recorded and wants to see if scans naturally fall into visual subtypes. Which paradigm fits best?",
            "options": [
              "Supervised classification",
              "Unsupervised clustering",
              "Reinforcement learning",
              "Linear regression"
            ],
            "answerIndex": 1,
            "explanation": "Because the dataset has no target labels and seeks natural groupings, unsupervised clustering is appropriate."
          },
          {
            "q": "Why does a startup use transfer learning for identifying rare coral species from 400 underwater photos?",
            "options": [
              "It removes the need for a GPU entirely",
              "It reuses general edge/shape features learned from millions of prior images",
              "It automatically invents reward functions",
              "It converts photos into SQL tables"
            ],
            "answerIndex": 1,
            "explanation": "Pre-trained vision models already recognize low-level textures and shapes, allowing accurate fine-tuning on small datasets."
          }
        ]
      },
      "examQuestions": [
        {
          "id": "A4.1.1-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A streaming platform analyses millions of unlabelled listening histories to group users with similar musical tastes. **Identify** the most suitable machine learning paradigm for this task.",
          "options": [
            "Supervised regression",
            "Unsupervised learning",
            "Reinforcement learning",
            "Supervised classification"
          ],
          "answerIndex": 1,
          "explanation": "No target labels are provided and the objective is grouping similar users\u2014this is unsupervised learning."
        },
        {
          "id": "A4.1.1-Q2",
          "type": "self_mark",
          "commandTerm": "Distinguish",
          "marks": 2,
          "prompt": "**Distinguish** between supervised learning and reinforcement learning with reference to how each receives feedback.",
          "hint": "Use 'whereas' or 'in contrast' so both paradigms are explicitly contrasted on feedback style.",
          "rubric": [
            "1 mark: Supervised learning relies on a labelled training dataset providing explicit correct input-output targets before deployment.",
            "1 mark: In contrast, reinforcement learning uses no pre-labelled targets; an agent learns through trial-and-error interactions guided by scalar reward/penalty signals from its environment."
          ],
          "modelAnswer": "Supervised learning relies on labelled training examples where the correct output is explicitly provided for every input, whereas reinforcement learning has no labelled target dataset and instead learns by taking actions in an environment and receiving scalar rewards or penalties over time."
        },
        {
          "id": "A4.1.1-Q3",
          "type": "self_mark",
          "commandTerm": "Describe",
          "marks": 4,
          "prompt": "A marine biology institute has only 600 labelled images of an endangered sea turtle species and wants an automated photo classifier. **Describe** how transfer learning enables this task.",
          "hint": "Break your account into 4 clear mechanical steps: pre-trained source model -> reusable low-level features -> fine-tuning final layers -> benefit on small dataset.",
          "rubric": [
            "1 mark: Starts with a neural network already pre-trained on a massive general image dataset (e.g., millions of everyday photos).",
            "1 mark: Retains (freezes) early layers that already detect general visual features like edges, curves, and textures.",
            "1 mark: Replaces and fine-tunes the final classification layer(s) using the 600 labelled turtle photos.",
            "1 mark: Achieves strong accuracy with significantly less training data and compute time than training from scratch."
          ],
          "modelAnswer": "Transfer learning begins with a model pre-trained on a very large general image dataset. Its early layers, which have already learned universal visual features such as edges and textures, are retained rather than initialized randomly. The team replaces and fine-tunes the final output layers using the 600 labelled sea turtle images. This allows the classifier to generalize accurately despite the small dataset while dramatically reducing training time."
        }
      ]
    },
    {
      "id": "A4.1.2",
      "subtopicGroup": "A4.1 Machine Learning Fundamentals",
      "level": "SL",
      "title": "Hardware Requirements & ML Deployment",
      "shortTitle": "ML Hardware & Edge vs Cloud",
      "statement": "Describe the hardware requirements for various scenarios where machine learning is deployed.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": false,
        "examPractice": true
      },
      "disabledReasons": {
        "pythonLab": "Hardware & deployment architecture topic\u2014test latency/cost trade-offs in the Hardware Configurator."
      },
      "explainer": {
        "intuition": "Training a giant neural network is like moving a mountain of pebbles\u2014CPUs have a few super-fast forklifts, whereas GPUs and TPUs have thousands of coordinated shovels working in parallel on matrix math. Once trained, you decide where the model runs: mighty Cloud clusters or instant, private Edge chips.",
        "keyPoints": [
          "CPUs excel at sequential branching logic and lightweight tabular models; GPUs & TPUs accelerate massive parallel matrix multiplications.",
          "VRAM / high-bandwidth memory limits the maximum model size and batch size during training.",
          "Cloud deployment offers elastic scalability and massive compute, but introduces network latency, ongoing fees, and privacy concerns.",
          "Edge deployment (smartphones, drones, IoT NPUs) delivers ultra-low latency, offline reliability, and local data privacy under strict power/memory limits."
        ],
        "examTip": "Always link hardware choices to the scenario's concrete bottleneck: latency (self-driving brakes -> Edge), privacy (hospital/phone biometrics -> Edge), or gigantic parameter training (LLMs -> Cloud GPU/TPU).",
        "vocab": [
          {
            "term": "GPU",
            "def": "Graphics Processing Unit with thousands of parallel cores ideal for matrix math in ML."
          },
          {
            "term": "TPU / NPU",
            "def": "Application-specific chips engineered specifically for neural network tensor operations."
          },
          {
            "term": "Edge Inference",
            "def": "Running a trained model locally on an end-user or IoT device without cloud round-trips."
          },
          {
            "term": "Latency",
            "def": "The delay between submitting an input and receiving a model's prediction."
          }
        ]
      },
      "simId": "A4.1.2",
      "experiments": [
        "Test 'Autonomous Emergency Braking' on Cloud GPU vs. On-Device Edge NPU and inspect the stopping-distance latency jump.",
        "Switch to 'Training a 7B Parameter Vision Model' and observe why CPU-only training stalls while Multi-GPU/TPU clusters finish rapidly.",
        "Compare monthly cloud API costs vs. edge thermal/battery constraints across all 4 workloads."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Why do GPUs beat CPUs for deep learning?",
            "back": "Thousands of simpler cores execute massive parallel matrix multiplications simultaneously."
          },
          {
            "front": "TPU (Tensor Processing Unit)",
            "back": "Custom ASIC hardware built specifically to accelerate high-throughput tensor/matrix operations."
          },
          {
            "front": "Key strengths of Edge ML deployment",
            "back": "Ultra-low latency, offline operation, and raw user data stays private on the device."
          },
          {
            "front": "Key constraint of Edge ML deployment",
            "back": "Limited RAM/storage, strict battery/thermal envelopes\u2014often requires smaller quantized models."
          }
        ],
        "mythbuster": [
          {
            "statement": "A standard 8-core CPU is usually faster than a GPU when training a deep convolutional neural network.",
            "isTrue": false,
            "feedback": "False! Deep learning relies on massive parallel matrix math where thousands of GPU cores vastly outperform CPU cores."
          },
          {
            "statement": "Running ML inference on an edge device can improve user privacy because sensitive audio or images never leave the device.",
            "isTrue": true,
            "feedback": "True! Local edge inference keeps sensitive inputs off external servers and networks."
          },
          {
            "statement": "Cloud ML deployment guarantees zero network latency during real-time autonomous braking.",
            "isTrue": false,
            "feedback": "False! Network round-trips and dropped connectivity make cloud-only braking unsafe."
          },
          {
            "statement": "Training a large model typically demands far more memory and compute than running inference with it.",
            "isTrue": true,
            "feedback": "True! Training stores activations, gradients, and iterates over massive batches; inference is a single forward pass."
          }
        ],
        "matcher": [
          {
            "term": "CPU",
            "def": "Versatile sequential processor suited to data prep and lightweight tabular inference."
          },
          {
            "term": "GPU",
            "def": "High-parallelism processor accelerating matrix multiplication across thousands of cores."
          },
          {
            "term": "Edge NPU",
            "def": "Low-power neural chip inside phones or drones enabling offline, low-latency inference."
          },
          {
            "term": "Cloud Cluster",
            "def": "Elastic remote data-centre hardware suited to large-scale model training."
          }
        ],
        "quickQA": [
          {
            "q": "Which hardware trade-off is MOST critical for a wearable heart-arrhythmia detector?",
            "options": [
              "Maximizing 400W power draw",
              "Ultra-low power consumption, offline reliability, and instant local alerts",
              "Uploading raw continuous ECG video to a remote TPU cluster",
              "Using spinning magnetic tape storage"
            ],
            "answerIndex": 1,
            "explanation": "Wearables have tiny batteries and must detect cardiac events immediately even without cellular coverage."
          },
          {
            "q": "Why might a small startup rent cloud GPUs rather than buying an on-premise server rack for a 2-week training run?",
            "options": [
              "Cloud GPUs use zero electricity",
              "Elastic pay-as-you-go scaling avoids high upfront capital hardware costs",
              "Cloud servers never require internet connections",
              "On-premise GPUs cannot multiply matrices"
            ],
            "answerIndex": 1,
            "explanation": "Cloud computing turns large upfront hardware purchases into flexible, short-term rental capacity."
          }
        ]
      },
      "examQuestions": [
        {
          "id": "A4.1.2-Q1",
          "type": "auto_multi",
          "commandTerm": "List",
          "marks": 2,
          "prompt": "A smartwatch runs a fall-detection ML model locally on its onboard chip rather than sending accelerometer streams to the cloud. **List** two advantages of this edge deployment.",
          "options": [
            "Lower prediction latency",
            "Unlimited training RAM",
            "Works offline without internet",
            "Requires 1000W liquid cooling"
          ],
          "correctIndices": [
            0,
            2
          ],
          "explanation": "Local edge inference provides low-latency real-time detection and works reliably offline."
        },
        {
          "id": "A4.1.2-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "**Explain** why GPUs are preferred over CPUs for training deep neural networks.",
          "hint": "Connect neural network math (matrix/vector operations) -> GPU architecture (thousands of parallel cores + high memory bandwidth) -> dramatically faster training.",
          "rubric": [
            "1 mark: Deep neural network training consists heavily of repetitive, independent matrix and vector multiplications.",
            "1 mark: GPUs contain thousands of parallel compute cores and high-bandwidth memory designed for simultaneous SIMD/parallel execution.",
            "1 mark: CPUs have far fewer cores optimized for sequential branching, so GPUs complete training epochs orders of magnitude faster."
          ],
          "modelAnswer": "Training deep neural networks involves performing huge numbers of simultaneous matrix and vector multiplications across layers. GPUs feature thousands of parallel cores and high-bandwidth memory optimized for executing identical mathematical operations on large arrays at once. Because CPUs have far fewer cores designed primarily for sequential control flow, GPUs dramatically reduce total training time."
        },
        {
          "id": "A4.1.2-Q3",
          "type": "self_mark",
          "commandTerm": "Evaluate",
          "marks": 6,
          "prompt": "An agricultural drone company wants to deploy a crop-disease image classifier. **Evaluate** the use of onboard edge hardware versus cloud-based GPU servers for running inference in rural fields.",
          "hint": "Remember Evaluate = Strengths + Limitations of BOTH options + a clear, justified final judgment tied to rural drones!",
          "rubric": [
            "1-2 marks: Strengths of onboard edge hardware (instant low-latency decisions, works without cellular signal in rural areas, avoids continuous bandwidth charges).",
            "1-2 marks: Limitations of onboard edge hardware (tight drone battery/weight limits, smaller constrained models, harder fleet-wide model updates).",
            "1-2 marks: Strengths/limitations of cloud GPUs (hosts massive high-accuracy models and central updates, but suffers rural dead zones, upload latency, and recurring cloud/data fees) plus a clear supported conclusion (e.g., edge inference for live flight with periodic cloud retraining)."
          ],
          "modelAnswer": "Onboard edge hardware allows the drone to detect diseased crops immediately with minimal latency and continue operating reliably in rural fields with weak or absent cellular coverage, while avoiding heavy image-upload bandwidth costs. However, drones face strict battery, heat, and weight constraints, limiting onboard chips to smaller, potentially less accurate models that require manual or periodic firmware updates. Conversely, cloud GPU servers can run far larger, higher-accuracy models and simplify centralized updates, yet they depend on stable high-bandwidth connectivity and introduce transmission latency and ongoing server costs. Overall, edge inference is the superior choice for live field operation, ideally paired with periodic cloud training whenever drones return to base and upload batches of new imagery."
        }
      ]
    },
    {
      "id": "A4.2.1",
      "subtopicGroup": "A4.2 Data Preprocessing (HL)",
      "level": "HL",
      "title": "Data Cleaning, Imputation & Scaling",
      "shortTitle": "Data Cleaning & Scaling",
      "statement": "Describe the significance of data cleaning in preparing raw datasets for machine learning.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Garbage in, garbage out! Real-world tables arrive with missing blanks, duplicate rows, impossible typos (age = 410), and wildly mismatched units. Cleaning repairs the data BEFORE training\u2014and crucially, any mean/min/max used for cleaning must be computed strictly on the training set to prevent data leakage.",
        "keyPoints": [
          "Handle missing values via deletion (if rare) or imputation (mean for symmetric data, median for skewed/outlier data, mode for categories).",
          "Remove exact duplicates so test records don't leak into training or artificially inflate confidence.",
          "Identify and resolve outliers (measurement errors vs. genuine extreme events) and encode text categories (one-hot encoding).",
          "Scale numerical features (Min-Max normalization to [0,1] or Z-score standardization) so large-unit columns don't dominate distance-based algorithms."
        ],
        "examTip": "Median imputation beats Mean imputation whenever outliers are present because extreme values pull the mean wildly off-centre!",
        "vocab": [
          {
            "term": "Imputation",
            "def": "Replacing missing data entries with statistical estimates such as median, mean, or mode."
          },
          {
            "term": "Min-Max Normalization",
            "def": "Rescaling numeric features linearly into the [0, 1] range."
          },
          {
            "term": "Outlier",
            "def": "A data point lying far outside the expected distribution due to noise or rare events."
          },
          {
            "term": "Data Leakage",
            "def": "Using test-set statistics (like global mean or duplicates) during training preprocessing."
          }
        ]
      },
      "simId": "A4.2.1",
      "experiments": [
        "Toggle 'Drop Duplicates' and 'Fix Impossible Outliers' and watch the simulated model accuracy climb.",
        "Switch between Mean and Median imputation to see how an extreme outlier distorts the imputed salary.",
        "Enable Min-Max Feature Scaling so Income ($) and Age (years) sit on an equal [0, 1] footing."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Why prefer Median over Mean imputation?",
            "back": "The median is robust against extreme outliers, whereas a single huge value skews the mean."
          },
          {
            "front": "Min-Max Normalization Formula",
            "back": "x_norm = (x - min) / (max - min), mapping values into [0, 1]."
          },
          {
            "front": "One-Hot Encoding",
            "back": "Converts nominal text categories (e.g., Red/Green/Blue) into binary 0/1 indicator columns without inventing false numeric order."
          },
          {
            "front": "Data Leakage Prevention Rule",
            "back": "Split train/test FIRST, then fit scalers and imputers ONLY on the training fold."
          }
        ],
        "sequencer": {
          "prompt": "Order this leak-free preprocessing pipeline from first step to last:",
          "steps": [
            "Remove exact duplicate rows and fix impossible format/unit errors",
            "Split the dataset into separate training and testing sets",
            "Fit median imputer and min-max scaler on the training set only",
            "Transform both training and testing sets using the training-set parameters",
            "Train the ML algorithm on the clean, scaled training set"
          ]
        },
        "mythbuster": [
          {
            "statement": "Replacing a text category like City ('Paris', 'Tokyo', 'Cairo') with integers 1, 2, 3 is always better than one-hot encoding.",
            "isTrue": false,
            "feedback": "False! Assigning 1, 2, 3 tricks models into thinking Cairo > Tokyo > Paris numerically."
          },
          {
            "statement": "Computing the normalization min and max across the entire dataset BEFORE splitting causes data leakage.",
            "isTrue": true,
            "feedback": "True! Information from the test set leaks into training transformation parameters."
          },
          {
            "statement": "Distance-based models like KNN and K-Means are heavily affected if one feature ranges 0\u20131 and another ranges 0\u2013100,000.",
            "isTrue": true,
            "feedback": "True! Without scaling, the 0\u2013100,000 feature completely dominates Euclidean distance."
          }
        ],
        "matcher": [
          {
            "term": "Median Imputation",
            "def": "Fills missing numeric cells using the middle value, resisting outlier distortion."
          },
          {
            "term": "Duplicate Removal",
            "def": "Eliminates repeated records that bias training weights or contaminate testing."
          },
          {
            "term": "One-Hot Encoding",
            "def": "Represents unordered categories as separate binary flag columns."
          },
          {
            "term": "Standardization (Z-score)",
            "def": "Centers a feature to mean 0 and standard deviation 1."
          }
        ],
        "quickQA": [
          {
            "q": "A student income dataset has values [12, 15, 14, NaN, 950]. Which imputation strategy preserves the typical value best?",
            "options": [
              "Mean imputation (~247.75)",
              "Median imputation (14.5)",
              "Replace with 0",
              "Replace with 950"
            ],
            "answerIndex": 1,
            "explanation": "The outlier 950 drags the mean to 247.75, while the median (14.5) accurately reflects the typical record."
          },
          {
            "q": "After Min-Max scaling [20, 40, 60, 100], what does 40 become?",
            "options": [
              "0.20",
              "0.25",
              "0.40",
              "0.50"
            ],
            "answerIndex": 1,
            "explanation": "(40 - 20) / (100 - 20) = 20 / 80 = 0.25."
          }
        ]
      },
      "pythonLab": {
        "title": "Pure-Python Imputation & Min-Max Scaler",
        "code": "# Pure Python: Median Imputation & Min-Max Scaling (zero external libraries)\nages = [20, 24, None, 28, 36, None, 40]\n\n# 1. Compute median from non-missing values\nvalid = sorted(x for x in ages if x is not None)\nmid = len(valid) // 2\nmedian_age = valid[mid] if len(valid) % 2 == 1 else (valid[mid-1] + valid[mid]) / 2\n\n# 2. Impute missing values\nclean_ages = [median_age if x is None else x for x in ages]\n\n# 3. Min-Max normalize to [0, 1]\nlo, hi = min(clean_ages), max(clean_ages)\nscaled = [round((x - lo) / (hi - lo), 3) for x in clean_ages]\n\nprint(\"Median imputed:\", median_age)\nprint(\"Cleaned ages  :\", clean_ages)\nprint(\"Scaled [0, 1] :\", scaled)",
        "output": "Median imputed: 28\nCleaned ages  : [20, 24, 28, 28, 36, 28, 40]\nScaled [0, 1] : [0.0, 0.2, 0.4, 0.4, 0.8, 0.4, 1.0]",
        "challenge": "Modify the code to compute Z-score standardization: (x - mean) / std_dev instead of Min-Max scaling."
      },
      "examQuestions": [
        {
          "id": "A4.2.1-Q1",
          "type": "auto_number",
          "commandTerm": "Calculate",
          "marks": 2,
          "prompt": "A numeric feature has training values with minimum = 10 and maximum = 90. **Calculate** the Min-Max normalized value of 30 (give your answer as a decimal).",
          "expected": 0.25,
          "tolerance": 0.005,
          "working": "x_norm = (x - min) / (max - min) = (30 - 10) / (90 - 10) = 20 / 80 = 0.25."
        },
        {
          "id": "A4.2.1-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "A bank's loan dataset contains 'Annual_Income' (range $20,000\u2013$250,000) and 'Years_Employed' (range 0\u201330). **Explain** why feature scaling is necessary before applying K-Nearest Neighbours.",
          "hint": "Link Euclidean distance -> scale dominance by Annual_Income -> Years_Employed effectively ignored -> normalized features contribute fairly.",
          "rubric": [
            "1 mark: KNN measures similarity using distance metrics such as Euclidean distance across all features.",
            "1 mark: Without scaling, the much larger numeric magnitude of Annual_Income overwhelmingly dominates the squared distance calculation.",
            "1 mark: Scaling both features to a comparable range ensures Years_Employed contributes proportionally to neighbour selection."
          ],
          "modelAnswer": "K-Nearest Neighbours classifies points by computing distances such as Euclidean distance between records. Without scaling, differences in Annual_Income (tens of thousands) completely overwhelm differences in Years_Employed (single digits), causing the model to ignore employment duration. Scaling places both variables on a comparable numeric range so each feature influences neighbour proximity fairly."
        },
        {
          "id": "A4.2.1-Q3",
          "type": "self_mark",
          "commandTerm": "Justify",
          "marks": 4,
          "prompt": "A medical dataset contains 4% missing blood-pressure readings and several extreme sensor-error spikes. **Justify** using median imputation fitted only on the training fold rather than deleting rows or using global mean imputation.",
          "hint": "Give concrete statistical/ML reasons covering: preserving data vs deletion, outlier resistance of median vs mean, and preventing data leakage.",
          "rubric": [
            "1 mark: Deleting 4% of rows discards valid values in all other columns and reduces valuable medical sample size.",
            "1 mark: Global mean imputation is heavily distorted by the extreme sensor-error spikes, producing unrealistic imputed blood-pressure values.",
            "1 mark: Median imputation resists outliers and preserves a realistic central value.",
            "1 mark: Fitting the median strictly on the training fold prevents test-set distribution information from leaking into model training."
          ],
          "modelAnswer": "Deleting rows with missing blood-pressure readings discards useful measurements in all other columns and shrinks a potentially small medical dataset. Using the global mean is flawed because extreme sensor-error spikes pull the mean sharply away from normal physiological values. Median imputation is robust against those outliers, yielding a realistic replacement value. Finally, calculating that median exclusively on the training fold prevents data leakage so test-set evaluation remains unbiased."
        }
      ]
    },
    {
      "id": "A4.2.2",
      "subtopicGroup": "A4.2 Data Preprocessing (HL)",
      "level": "HL",
      "title": "Feature Selection",
      "shortTitle": "Feature Selection",
      "statement": "Describe the role of feature selection.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "More columns do NOT automatically mean a smarter model! Noisy columns like 'Student_ID' or redundant duplicates waste compute and trick models into memorizing coincidences. Feature selection keeps the best ORIGINAL columns untouched, preserving human interpretability.",
        "keyPoints": [
          "Removes irrelevant (zero signal) and redundant (highly correlated duplicate) features.",
          "Reduces overfitting, speeds up training, and lowers storage/inference cost.",
          "Three classic families: Filter methods (correlation / mutual info), Wrapper methods (RFE / forward selection), and Embedded methods (Lasso L1 / Tree importance).",
          "Crucial distinction from PCA: feature selection keeps a subset of the ORIGINAL named columns\u2014it does not blend them into abstract axes."
        ],
        "examTip": "Remember the 3 families\u2014Filter (fast, model-agnostic stats), Wrapper (slow, evaluates subsets directly on the model), Embedded (built into training like Lasso or Decision Tree splits).",
        "vocab": [
          {
            "term": "Filter Method",
            "def": "Ranks and selects features using statistical scores (e.g., correlation) independent of the ML model."
          },
          {
            "term": "Wrapper Method",
            "def": "Searches feature subsets by repeatedly training and scoring the target ML model (e.g., RFE)."
          },
          {
            "term": "Embedded Method",
            "def": "Performs feature selection automatically during model training (e.g., L1 Lasso, Tree splits)."
          },
          {
            "term": "Multicollinearity",
            "def": "When two or more input features are strongly correlated and carry redundant information."
          }
        ]
      },
      "simId": "A4.2.2",
      "experiments": [
        "Toggle noisy features like 'Row_ID' and 'Random_Noise' OFF and observe test accuracy jump while overfitting drops.",
        "Toggle both 'Height_cm' and 'Height_inches' ON together to see the multicollinearity warning.",
        "Find the minimal subset of features that maximizes test accuracy with the lowest training time."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Filter Method (Example & Pro/Con)",
            "back": "Uses stats like Pearson correlation. Very fast & model-independent, but ignores feature interactions."
          },
          {
            "front": "Wrapper Method (Example & Pro/Con)",
            "back": "e.g., Recursive Feature Elimination (RFE). Captures model-specific interactions, but computationally expensive."
          },
          {
            "front": "Embedded Method (Example)",
            "back": "Feature selection occurs during model fitting\u2014e.g., L1 (Lasso) shrinking weak weights to 0, or Decision Tree Gini importance."
          },
          {
            "front": "Feature Selection vs. PCA",
            "back": "Feature selection keeps original interpretable columns; PCA creates new blended linear combinations."
          }
        ],
        "sortIt": {
          "prompt": "Sort each description into Filter, Wrapper, or Embedded feature selection:",
          "buckets": [
            "Filter",
            "Wrapper",
            "Embedded"
          ],
          "cards": [
            {
              "text": "Drops columns with Pearson correlation < 0.05 before choosing a model",
              "bucket": "Filter"
            },
            {
              "text": "Repeatedly retrains an SVM while dropping the weakest feature (RFE)",
              "bucket": "Wrapper"
            },
            {
              "text": "L1 Lasso penalty drives irrelevant weights straight to zero during training",
              "bucket": "Embedded"
            },
            {
              "text": "Chi-squared test ranking categorical columns quickly",
              "bucket": "Filter"
            },
            {
              "text": "Forward stepwise search testing subsets with cross-validation",
              "bucket": "Wrapper"
            },
            {
              "text": "Random Forest ranking columns by split impurity reduction",
              "bucket": "Embedded"
            }
          ]
        },
        "matcher": [
          {
            "term": "Irrelevant Feature",
            "def": "A column with no true relationship to the target that adds pure noise."
          },
          {
            "term": "Redundant Feature",
            "def": "A column duplicating signal already captured by another correlated column."
          },
          {
            "term": "Interpretability",
            "def": "Preserved by feature selection because remaining columns keep their original real-world meaning."
          },
          {
            "term": "Curse of Dimensionality",
            "def": "Data sparsity and overfitting caused by excessive input columns relative to sample count."
          }
        ],
        "quickQA": [
          {
            "q": "Which method is fastest on a 5,000-column genomics table as an initial screening pass?",
            "options": [
              "Exhaustive wrapper search",
              "Statistical filter method (correlation / variance threshold)",
              "Manual inspection of every row",
              "Training 5,000 separate neural networks"
            ],
            "answerIndex": 1,
            "explanation": "Filter methods evaluate statistical relevance quickly without retraining the ML algorithm on every subset."
          },
          {
            "q": "Why might a bank prefer Feature Selection over PCA when predicting loan defaults?",
            "options": [
              "Feature selection guarantees 100% accuracy",
              "Regulators need clear explanations tied to original named features like Income or Debt",
              "PCA only works on text data",
              "Feature selection increases column count"
            ],
            "answerIndex": 1,
            "explanation": "Keeping original named features preserves transparent, auditable explanations."
          }
        ]
      },
      "pythonLab": {
        "title": "Correlation-Based Filter Feature Selector",
        "code": "# Pure Python: Pearson Correlation Filter Method\nimport math\n\ndef pearson(x, y):\n    mx, my = sum(x)/len(x), sum(y)/len(y)\n    num = sum((a - mx)*(b - my) for a, b in zip(x, y))\n    den = math.sqrt(sum((a - mx)**2 for a in x) * sum((b - my)**2 for b in y))\n    return round(num / den, 3) if den else 0.0\n\ntarget_score = [55, 62, 70, 78, 85, 92]\nfeatures = {\n    \"study_hours\":  [2, 3, 4, 5, 6, 7],\n    \"attendance_%\": [70, 74, 80, 86, 90, 95],\n    \"locker_num\":   [104, 12, 88, 41, 209, 5]\n}\n\nthreshold = 0.5\nselected = []\nfor name, vals in features.items():\n    r = pearson(vals, target_score)\n    print(f\"{name:14s} | r = {r:+.3f} | {'KEEP' if abs(r) >= threshold else 'DROP'}\")\n    if abs(r) >= threshold:\n        selected.append(name)\n\nprint(\"Selected features:\", selected)",
        "output": "study_hours    | r = +0.999 | KEEP\nattendance_%   | r = +0.998 | KEEP\nlocker_num     | r = -0.098 | DROP\nSelected features: ['study_hours', 'attendance_%']",
        "challenge": "Notice study_hours and attendance_% have r > 0.99 with EACH OTHER too! Write a second check that drops one of any feature pair whose inter-feature correlation exceeds 0.95."
      },
      "examQuestions": [
        {
          "id": "A4.2.2-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A data scientist applies L1 regularization so irrelevant feature weights shrink to zero automatically while the model trains. **Identify** which category of feature selection this represents.",
          "options": [
            "Filter method",
            "Wrapper method",
            "Embedded method",
            "Dimensionality projection"
          ],
          "answerIndex": 2,
          "explanation": "L1 regularization selects features directly inside the model training loop, making it an embedded method."
        },
        {
          "id": "A4.2.2-Q2",
          "type": "self_mark",
          "commandTerm": "Distinguish",
          "marks": 2,
          "prompt": "**Distinguish** between filter methods and wrapper methods of feature selection.",
          "hint": "Contrast speed/model-independence (filter) directly against iterative model retraining/accuracy (wrapper).",
          "rubric": [
            "1 mark: Filter methods score and drop features using statistical measures (such as correlation) independently of the ML algorithm, making them fast.",
            "1 mark: In contrast, wrapper methods repeatedly train and evaluate the specific ML algorithm on candidate subsets, capturing interactions at a much higher computational cost."
          ],
          "modelAnswer": "Filter methods rank and remove features using model-independent statistical criteria such as correlation, making them computationally fast, whereas wrapper methods repeatedly train and score the target ML model on different feature subsets, achieving tighter alignment with model performance at a much higher compute cost."
        },
        {
          "id": "A4.2.2-Q3",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 4,
          "prompt": "A student-performance model initially includes 65 columns, including student IDs, shoe sizes, and three duplicate attendance metrics. **Explain** two benefits of applying feature selection before training.",
          "hint": "Give TWO distinct benefits, each with a clear technical cause -> effect chain (e.g., overfitting reduction + faster training/interpretability).",
          "rubric": [
            "1 mark: Benefit 1 \u2014 Reduces overfitting / improves generalization.",
            "1 mark: Cause \u2014 Removing irrelevant noise (IDs, shoe size) stops the model from fitting spurious patterns that fail on unseen students.",
            "1 mark: Benefit 2 \u2014 Reduces training/inference time and simplifies interpretability (or removes multicollinearity).",
            "1 mark: Cause \u2014 Fewer input columns mean fewer parameters to compute and eliminate unstable redundant weights from duplicate attendance columns."
          ],
          "modelAnswer": "First, feature selection reduces overfitting because removing irrelevant variables such as student IDs and shoe sizes prevents the model from memorizing random coincidences in the training set, improving generalization to unseen students. Second, removing redundant attendance metrics lowers computational cost and improves model stability because fewer features require fewer matrix operations and eliminate multicollinearity between duplicate inputs."
        }
      ]
    },
    {
      "id": "A4.2.3",
      "subtopicGroup": "A4.2 Data Preprocessing (HL)",
      "level": "HL",
      "title": "Dimensionality Reduction & PCA",
      "shortTitle": "Dimensionality Reduction (PCA)",
      "statement": "Describe the importance of dimensionality reduction.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Imagine photographing a 3D sculpture from the single angle that captures its clearest silhouette\u2014that's Principal Component Analysis (PCA)! Instead of deleting columns, PCA rotates the coordinate axes to line up with maximum variance (PC1, PC2...) and drops the flat, low-variance directions.",
        "keyPoints": [
          "Tackles the Curse of Dimensionality: as dimensions grow, data points spread thinly across volume and distance metrics lose contrast.",
          "PCA creates new orthogonal (uncorrelated) axes called Principal Components ordered by how much variance they capture.",
          "Enables 2D/3D visualization of high-dimensional datasets, compresses storage, and accelerates training.",
          "Key trade-off: small loss of information (dropped variance) and reduced human interpretability because each PC blends multiple original features."
        ],
        "examTip": "Always check if data was standardized BEFORE PCA! Otherwise, a high-scale feature (like salary in $) hijacks PC1 purely because its raw numbers have bigger variance.",
        "vocab": [
          {
            "term": "Curse of Dimensionality",
            "def": "Exponential growth in feature-space volume that makes training samples sparse and harms generalization."
          },
          {
            "term": "Principal Component (PC1)",
            "def": "The new axis aligned with the direction of maximum variance in the dataset."
          },
          {
            "term": "Explained Variance Ratio",
            "def": "The percentage of total dataset variance retained by a principal component."
          },
          {
            "term": "Orthogonal Axes",
            "def": "Perpendicular components that have zero linear correlation with one another."
          }
        ]
      },
      "simId": "A4.2.3",
      "experiments": [
        "Rotate the projection line angle from 0\u00b0 to 180\u00b0 and hunt for the exact angle where Explained Variance hits its peak (PC1!).",
        "Click 'Snap to Optimal PC1' and observe how projection error lines shrink to their minimum.",
        "Compare explained variance vs. information lost when projecting a correlated 2D cloud onto 1D."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "What does PC1 represent?",
            "back": "The linear axis capturing the highest possible variance across the standardized dataset."
          },
          {
            "front": "What is the relationship between PC1 and PC2?",
            "back": "They are orthogonal (perpendicular / uncorrelated), with PC2 capturing the maximum remaining variance."
          },
          {
            "front": "Main downside of PCA vs. Feature Selection",
            "back": "Loss of interpretability\u2014PC1 might be '0.62*Height + 0.58*Weight - 0.31*Age' rather than a single readable column."
          },
          {
            "front": "Why standardize features before PCA?",
            "back": "PCA maximizes variance; unscaled features with large units would unfairly dominate PC1."
          }
        ],
        "cloze": {
          "prompt": "Fill in the PCA mechanics:",
          "segments": [
            "High-dimensional data suffers from the curse of ",
            ", where points become sparse. PCA compresses features by finding new ",
            " axes ranked by ",
            " variance. While PCA speeds up training and enables 2D visualization, it sacrifices feature ",
            "."
          ],
          "answers": [
            "dimensionality",
            "orthogonal",
            "explained",
            "interpretability"
          ],
          "bank": [
            "dimensionality",
            "orthogonal",
            "explained",
            "interpretability",
            "labels",
            "rewards"
          ]
        },
        "matcher": [
          {
            "term": "PCA",
            "def": "Projects data onto orthogonal axes maximizing retained variance."
          },
          {
            "term": "Feature Selection",
            "def": "Retains a subset of original columns without transforming them."
          },
          {
            "term": "Projection Error",
            "def": "The squared distance lost when dropping lower-variance components."
          },
          {
            "term": "Scree Plot",
            "def": "Chart of cumulative explained variance used to choose how many PCs to keep."
          }
        ],
        "quickQA": [
          {
            "q": "If PC1 explains 74% of variance and PC2 explains 20%, how much variance is lost when compressing 10 features down to 2 PCs?",
            "options": [
              "94%",
              "20%",
              "6%",
              "0%"
            ],
            "answerIndex": 2,
            "explanation": "Retained variance = 74% + 20% = 94%, leaving 100% - 94% = 6% lost."
          },
          {
            "q": "Why does PCA help when visualizing 50-feature customer data?",
            "options": [
              "It invents customer labels",
              "It compresses the most informative variance into 2 or 3 plottable dimensions",
              "It removes all outliers automatically",
              "It converts categories into SQL joins"
            ],
            "answerIndex": 1,
            "explanation": "Humans can plot 2D/3D scatter charts; PCA projects high-dimensional structure onto 2\u20133 axes preserving maximal variance."
          }
        ]
      },
      "pythonLab": {
        "title": "1D Projection & Retained Variance Calculator",
        "code": "# Pure Python: Testing candidate projection angles (PCA intuition)\nimport math\n\npts = [(-3,-2.5), (-2,-1.6), (-1,-0.9), (0,0.2), (1,0.8), (2,1.9), (3,2.6)]\ntotal_var = sum(x*x + y*y for x, y in pts) / len(pts)\n\nfor deg in [0, 20, 40, 60, 90]:\n    rad = math.radians(deg)\n    ux, uy = math.cos(rad), math.sin(rad)\n    proj = [x*ux + y*uy for x, y in pts]\n    proj_var = sum(p*p for p in proj) / len(proj)\n    pct = 100 * proj_var / total_var\n    print(f\"Angle {deg:2d} deg -> Retained variance: {pct:5.1f}%\")",
        "output": "Angle  0 deg -> Retained variance:  56.6%\nAngle 20 deg -> Retained variance:  83.4%\nAngle 40 deg -> Retained variance:  99.7%\nAngle 60 deg -> Retained variance:  87.6%\nAngle 90 deg -> Retained variance:  43.4%",
        "challenge": "Loop from 0 to 179 degrees in steps of 1 degree to find the exact integer angle maximizing retained variance."
      },
      "examQuestions": [
        {
          "id": "A4.2.3-Q1",
          "type": "auto_number",
          "commandTerm": "Calculate",
          "marks": 1,
          "prompt": "A 12-feature dataset is reduced using PCA. The first three principal components capture 52%, 28%, and 11% of the variance respectively. **Calculate** the percentage of total variance discarded.",
          "expected": 9,
          "tolerance": 0.1,
          "working": "Retained = 52% + 28% + 11% = 91%. Discarded = 100% - 91% = 9%."
        },
        {
          "id": "A4.2.3-Q2",
          "type": "self_mark",
          "commandTerm": "Compare",
          "marks": 2,
          "prompt": "**Compare** feature selection and Principal Component Analysis (PCA) as preprocessing techniques.",
          "hint": "Remember official IB CS 'Compare' = focus on SIMILARITIES and refer to BOTH techniques throughout!",
          "rubric": [
            "1 mark: Both feature selection and PCA reduce the total number of input dimensions fed into an ML model.",
            "1 mark: Both help mitigate the curse of dimensionality, lowering training time and reducing the risk of overfitting (both also discard less informative variance/noise)."
          ],
          "modelAnswer": "Both feature selection and PCA reduce the dimensionality of a dataset before model training. As a result, both techniques help mitigate the curse of dimensionality, accelerate computation, and decrease the likelihood of overfitting noisy inputs."
        },
        {
          "id": "A4.2.3-Q3",
          "type": "self_mark",
          "commandTerm": "Evaluate",
          "marks": 6,
          "prompt": "A hospital has 180 numeric biomarker measurements per patient for only 250 patients. **Evaluate** applying PCA to reduce these 180 biomarkers to 15 principal components before training a diagnostic classifier.",
          "hint": "Weigh Strengths (mitigates curse of dimensionality, removes correlated noise, speeds up training) vs Limitations (loses clinical interpretability, discards 15+ subtle variance, linear-only) + balanced medical conclusion.",
          "rubric": [
            "1-2 marks: Strengths \u2014 With 180 features and only 250 rows, PCA drastically mitigates the curse of dimensionality, removes correlated redundancy, reduces overfitting, and cuts training compute.",
            "1-2 marks: Limitations \u2014 Principal components blend original biomarkers, destroying clinical interpretability for doctors; dropping minor variance could erase rare diagnostic signals; assumes linear variance structure.",
            "1-2 marks: Supported judgment \u2014 Valuable for stabilizing prediction accuracy on wide medical data, provided clinicians validate retained variance and pair it with interpretable biomarker audits."
          ],
          "modelAnswer": "Because the hospital has nearly as many features (180) as patients (250), applying PCA brings major benefits: it combats the curse of dimensionality, compresses collinear biomarkers into uncorrelated axes, reduces overfitting, and accelerates model training. However, PCA creates synthetic linear combinations of biomarkers, meaning clinicians can no longer read which specific lab test drove a diagnosis\u2014a serious barrier to medical trust. Additionally, discarding smaller-variance components risks removing subtle signals crucial for rare conditions. Overall, PCA is a strong mathematical tool here to prevent overfitting, but only if retained variance is high and clinical interpretability requirements are satisfied alongside it."
        }
      ]
    },
    {
      "id": "A4.3.1",
      "subtopicGroup": "A4.3 Machine Learning Approaches (HL)",
      "level": "HL",
      "title": "Linear Regression & Gradient Descent",
      "shortTitle": "Linear Regression",
      "statement": "Explain how linear regression is used to predict continuous outcomes.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Linear regression fits the straight line (y = mx + b) that runs as close as possible to a cloud of training points. Each point's vertical gap from the line is a residual; squaring and averaging those gaps gives Mean Squared Error (MSE), and gradient descent nudges m and b downhill until MSE is minimized.",
        "keyPoints": [
          "Supervised regression algorithm predicting continuous real-valued outputs (prices, temperatures, energy load).",
          "Line equation: y_hat = m*x + b (or w1*x1 + w2*x2 + ... + b for multiple linear regression).",
          "Loss function: Mean Squared Error (MSE) heavily penalizes large residuals and creates a smooth convex bowl.",
          "Gradient Descent iteratively updates parameters downhill by subtracting learning_rate * gradient; too high a learning rate overshoots and diverges."
        ],
        "examTip": "Watch out for extrapolation! A linear model fitted to houses aged 1\u201330 years can produce absurd predictions when extrapolated wildly outside its training range.",
        "vocab": [
          {
            "term": "Residual",
            "def": "The vertical error between an actual value y and the model's predicted value y_hat."
          },
          {
            "term": "Mean Squared Error (MSE)",
            "def": "Average of the squared residuals across all data points; lower means tighter fit."
          },
          {
            "term": "Gradient Descent",
            "def": "Iterative optimization moving weights opposite to the loss slope to find minimum MSE."
          },
          {
            "term": "Learning Rate",
            "def": "Hyperparameter controlling step size during gradient descent updates."
          }
        ]
      },
      "simId": "A4.3.1",
      "experiments": [
        "Drag Slope (m) and Intercept (b) manually to shrink the red residual bars and drive MSE below 15.",
        "Click 'Step Gradient Descent' repeatedly\u2014or 'Auto-Fit'\u2014to watch parameters slide into the minimum MSE bowl.",
        "Click on the canvas to drop an extreme outlier far off the line and see how strongly squared residuals pull the best-fit line."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Linear Regression Equation",
            "back": "y_hat = m*x + b (slope/weight m, y-intercept/bias b)."
          },
          {
            "front": "Why square residuals in MSE?",
            "back": "Prevents positive and negative errors from cancelling out, penalizes large errors strongly, and makes the curve smoothly differentiable."
          },
          {
            "front": "What happens if Learning Rate is too high?",
            "back": "Gradient descent overshoots the minimum and oscillates or diverges."
          },
          {
            "front": "When does Linear Regression fail?",
            "back": "When the true relationship is strongly non-linear (e.g., U-shaped curve) or when predicting discrete categories."
          }
        ],
        "sequencer": {
          "prompt": "Order one full iteration of Gradient Descent for linear regression:",
          "steps": [
            "Compute predicted values y_hat = m*x + b for all training examples",
            "Calculate residuals (y_hat - y) and overall Mean Squared Error",
            "Compute the partial derivatives (gradients) of MSE with respect to m and b",
            "Update m and b by subtracting learning_rate * gradient",
            "Repeat until MSE converges and stops decreasing significantly"
          ]
        },
        "matcher": [
          {
            "term": "Slope (m)",
            "def": "Predicted change in output y for each +1 unit increase in input x."
          },
          {
            "term": "Intercept (b)",
            "def": "Baseline predicted value of y when input x equals zero."
          },
          {
            "term": "MSE",
            "def": "Loss function equal to (1/n) * sum((y - y_hat)^2)."
          },
          {
            "term": "R-Squared (R\u00b2)",
            "def": "Proportion of variance in the target variable explained by the regression line."
          }
        ],
        "quickQA": [
          {
            "q": "Given y_hat = 2.5x + 10, what is the residual for a data point at (x=4, y=23)?",
            "options": [
              "+3",
              "-3",
              "20",
              "0"
            ],
            "answerIndex": 0,
            "explanation": "y_hat = 2.5(4) + 10 = 20. Residual (actual - predicted) = 23 - 20 = +3."
          },
          {
            "q": "Why does a single extreme outlier distort an MSE linear regression line strongly?",
            "options": [
              "MSE ignores outliers",
              "Squaring a huge residual gives it disproportionately massive weight in the loss",
              "Linear lines cannot pass through positive y values",
              "Gradient descent deletes outliers"
            ],
            "answerIndex": 1,
            "explanation": "An error of 20 contributes 400 to squared error, pulling the line strongly toward the outlier."
          }
        ]
      },
      "pythonLab": {
        "title": "Gradient Descent Linear Regression from Scratch",
        "code": "# Pure Python: Simple Linear Regression via Gradient Descent\nxs = [1, 2, 3, 4, 5]\nys = [52, 60, 68, 74, 83]  # Exam score vs hours studied\n\nm, b = 0.0, 0.0\nlr = 0.05\nn = len(xs)\n\nfor epoch in range(200):\n    dm = (-2 / n) * sum(x * (y - (m * x + b)) for x, y in zip(xs, ys))\n    db = (-2 / n) * sum(y - (m * x + b) for x, y in zip(xs, ys))\n    m -= lr * dm\n    b -= lr * db\n\nmse = sum((y - (m * x + b)) ** 2 for x, y in zip(xs, ys)) / n\nprint(f\"Fitted line: y = {m:.2f}x + {b:.2f}\")\nprint(f\"Final MSE  : {mse:.3f}\")\nprint(f\"Predict 6h : {m * 6 + b:.1f}\")",
        "output": "Fitted line: y = 7.72x + 44.23\nFinal MSE  : 0.459\nPredict 6h : 90.5",
        "challenge": "Change lr to 0.25 and notice what happens to m and b (divergence!). Then try lr = 0.001 to observe slow convergence."
      },
      "examQuestions": [
        {
          "id": "A4.3.1-Q1",
          "type": "auto_number",
          "commandTerm": "Calculate",
          "marks": 2,
          "prompt": "A regression line predicts y_hat = 3x + 2. For two points (1, 6) and (2, 6), **calculate** the Mean Squared Error (MSE).",
          "expected": 2.5,
          "tolerance": 0.01,
          "working": "At x=1: y_hat=5, err=6-5=1, err^2=1. At x=2: y_hat=8, err=6-8=-2, err^2=4. MSE = (1 + 4) / 2 = 2.5."
        },
        {
          "id": "A4.3.1-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "**Explain** the effect of setting the learning rate too high versus too low during gradient descent.",
          "hint": "Cover both extremes clearly with cause -> consequence on the MSE loss curve.",
          "rubric": [
            "1 mark: Learning rate controls the step size applied to weight updates along the negative gradient.",
            "1 mark: If too high, updates overshoot the minimum MSE valley, causing oscillation or divergence to infinity.",
            "1 mark: If too low, updates make tiny steps so convergence is extremely slow and may stop before reaching the optimum."
          ],
          "modelAnswer": "The learning rate determines how far weights move along the negative gradient on each iteration. If the learning rate is too high, each step overshoots the bottom of the MSE loss bowl, causing loss values to oscillate wildly or diverge. If the learning rate is too low, training progresses in tiny increments, requiring excessive epochs and risking stopping short of the minimum."
        },
        {
          "id": "A4.3.1-Q3",
          "type": "self_mark",
          "commandTerm": "Describe",
          "marks": 4,
          "prompt": "An energy company wants to forecast daily megawatt demand from outdoor temperature. **Describe** how linear regression learns a predictive model and one key limitation when temperature follows a U-shaped demand curve.",
          "hint": "Cover line parametrization (m, b), minimizing MSE iteratively, predicting continuous demand, and why straight lines underfit U-shaped (both hot AC + cold heating) demand.",
          "rubric": [
            "1 mark: Models continuous output y_hat = m*x + b using historical (temperature, megawatt) pairs.",
            "1 mark: Measures error via residuals / Mean Squared Error across training points.",
            "1 mark: Optimizes m and b (e.g., via gradient descent or ordinary least squares) to minimize MSE.",
            "1 mark: Limitation \u2014 Linear regression assumes a straight monotonic relationship, so it severely underfits a U-shaped curve where both very cold and very hot days spike energy usage."
          ],
          "modelAnswer": "Linear regression represents demand as a straight line y_hat = m*x + b fitted to historical temperature-demand pairs. It quantifies prediction error using squared residuals (Mean Squared Error) and adjusts the slope m and intercept b iteratively\u2014such as through gradient descent\u2014until total MSE is minimized. Once trained, plugging in any new temperature outputs a continuous megawatt forecast. However, because linear regression can only fit a straight line, it severely underfits a U-shaped demand curve where both winter heating and summer air-conditioning cause high usage at opposite temperature extremes."
        }
      ]
    },
    {
      "id": "A4.3.2",
      "subtopicGroup": "A4.3 Machine Learning Approaches (HL)",
      "level": "HL",
      "title": "Classification: KNN, Logistic Regression & Decision Trees",
      "shortTitle": "Classification (KNN/LogReg/Trees)",
      "statement": "Explain how classification techniques in supervised learning are used to predict discrete categorical outcomes.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Unlike regression's continuous number, classification assigns inputs into discrete buckets ('Spam' vs. 'Safe'). You have three classic IB heroes: KNN votes with its K closest neighbours, Logistic Regression squashes a linear score through an S-shaped Sigmoid into a 0\u20131 probability, and Decision Trees ask clean yes/no questions that split data into purer branches.",
        "keyPoints": [
          "K-Nearest Neighbours (KNN): lazy learner\u2014stores training points and takes a majority vote of the K nearest neighbours (prefer odd K for binary ties; small K overfits, huge K underfits).",
          "Logistic Regression: passes z = w*x + b through the Sigmoid function 1/(1+e^-z) to output probability p in (0,1), then applies a decision threshold (default 0.5).",
          "Decision Trees: recursively split features to maximize node purity (minimizing Gini impurity or Entropy); easy to interpret, prone to overfitting unless max depth is pruned."
        ],
        "examTip": "Notice how adjusting Logistic Regression's threshold (e.g., from 0.5 down to 0.3 for cancer screening) shifts the trade-off between catching more positives (Recall) vs. avoiding false alarms (Precision)!",
        "vocab": [
          {
            "term": "K-Nearest Neighbours (KNN)",
            "def": "Instance-based classifier assigning the majority label of the K closest training points."
          },
          {
            "term": "Sigmoid Function",
            "def": "S-shaped curve 1 / (1 + e^-z) mapping any real score z into a probability between 0 and 1."
          },
          {
            "term": "Decision Boundary",
            "def": "The surface in feature space separating predicted classes."
          },
          {
            "term": "Gini Impurity / Entropy",
            "def": "Metrics measuring class disorder inside a decision tree node; splits aim to minimize it."
          }
        ]
      },
      "simId": "A4.3.2",
      "experiments": [
        "Mode 1 (KNN): Click anywhere on the scatter plot to classify a query point, then sweep K from 1 to 11 to see how noisy outliers lose power.",
        "Mode 2 (Logistic Regression): Drag the probability threshold from 0.50 down to 0.25 and observe how the Sigmoid decision boundary shifts.",
        "Mode 3 (Decision Tree): Increase max depth from 1 to 4 and watch pure rectangular regions carve out the classes\u2014and start memorizing noise at high depth."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Why use an odd K in binary KNN?",
            "back": "Prevents 50/50 majority-vote ties between the two classes."
          },
          {
            "front": "Why is KNN called a 'lazy learner'?",
            "back": "Training barely computes anything\u2014it stores all data and does the distance work at prediction time."
          },
          {
            "front": "Logistic Regression output",
            "back": "A probability p in (0, 1) via Sigmoid, converted to a discrete class using a threshold."
          },
          {
            "front": "Why prune a Decision Tree?",
            "back": "Unpruned deep trees memorize individual training noise (overfitting); limiting max depth improves generalization."
          }
        ],
        "sortIt": {
          "prompt": "Match each property to KNN, Logistic Regression, or Decision Trees:",
          "buckets": [
            "KNN",
            "Logistic Regression",
            "Decision Tree"
          ],
          "cards": [
            {
              "text": "Requires feature scaling because it computes Euclidean distances",
              "bucket": "KNN"
            },
            {
              "text": "Applies the Sigmoid curve to produce class probabilities",
              "bucket": "Logistic Regression"
            },
            {
              "text": "Splits nodes by minimizing Gini impurity or Entropy",
              "bucket": "Decision Tree"
            },
            {
              "text": "Slow prediction on millions of rows (lazy learner)",
              "bucket": "KNN"
            },
            {
              "text": "Highly interpretable flowchart of human-readable if/else rules",
              "bucket": "Decision Tree"
            },
            {
              "text": "Produces a straight linear decision boundary",
              "bucket": "Logistic Regression"
            }
          ]
        },
        "matcher": [
          {
            "term": "Small K (K=1)",
            "def": "Jagged decision boundary highly sensitive to single noisy training points (overfits)."
          },
          {
            "term": "Large K",
            "def": "Over-smoothed boundary that can wash out local minority class regions (underfits)."
          },
          {
            "term": "Decision Threshold",
            "def": "Probability cutoff (e.g., 0.5) turning a sigmoid score into Class 1 vs. Class 0."
          },
          {
            "term": "Pruning",
            "def": "Capping tree depth or trimming weak leaves to prevent memorization."
          }
        ],
        "quickQA": [
          {
            "q": "A binary logistic regression outputs z = 0 for a patient. What is Sigmoid(0) = 1 / (1 + e^0)?",
            "options": [
              "0.0",
              "0.5",
              "1.0",
              "2.718"
            ],
            "answerIndex": 1,
            "explanation": "Since e^0 = 1, 1 / (1 + 1) = 0.5\u2014right on the default decision boundary."
          },
          {
            "q": "A decision tree leaf contains 10 Spam and 0 Safe emails. What is its Gini impurity?",
            "options": [
              "1.0",
              "0.5",
              "0.0 (completely pure)",
              "10.0"
            ],
            "answerIndex": 2,
            "explanation": "Gini = 1 - (1^2 + 0^2) = 0.0, representing a perfectly pure node."
          }
        ]
      },
      "pythonLab": {
        "title": "Pure-Python KNN & Sigmoid Classifier",
        "code": "# Pure Python: K-Nearest Neighbours + Logistic Sigmoid check\nimport math\n\ndata = [(1.0, 1.5, \"Safe\"), (1.8, 2.0, \"Safe\"), (2.1, 1.2, \"Safe\"),\n        (5.5, 5.2, \"Spam\"), (6.0, 4.8, \"Spam\"), (5.0, 6.1, \"Spam\")]\n\ndef knn_predict(query, k=3):\n    dists = sorted((math.dist(query, (x, y)), label) for x, y, label in data)\n    votes = [label for _, label in dists[:k]]\n    return max(set(votes), key=votes.count), dists[:k]\n\npred, nearest = knn_predict((4.8, 4.5), k=3)\nprint(\"KNN (K=3) prediction:\", pred)\nprint(\"Nearest neighbours  :\", [(round(d, 2), lbl) for d, lbl in nearest])\n\ndef sigmoid(z):\n    return 1 / (1 + math.exp(-z))\n\nprob = sigmoid(1.4)\nprint(f\"Sigmoid(1.4) = {prob:.3f} -> Class: {'Spam' if prob >= 0.5 else 'Safe'}\")",
        "output": "KNN (K=3) prediction: Spam\nNearest neighbours  : [(0.99, 'Spam'), (1.24, 'Spam'), (1.61, 'Spam')]\nSigmoid(1.4) = 0.802 -> Class: Spam",
        "challenge": "Test query point (3.2, 3.1) with k=1, k=3, and k=5 to see how changing K can flip boundary predictions."
      },
      "examQuestions": [
        {
          "id": "A4.3.2-Q1",
          "type": "auto_mcq",
          "commandTerm": "Deduce",
          "marks": 1,
          "prompt": "A KNN classifier uses K = 3. The 3 closest training points to a new email have labels ['Spam', 'Safe', 'Spam'] at distances 0.4, 0.7, and 0.9. **Deduce** the predicted class.",
          "options": [
            "Safe",
            "Spam",
            "Tie \u2014 cannot classify",
            "0.67"
          ],
          "answerIndex": 1,
          "explanation": "Majority vote among the 3 nearest neighbours is 2 Spam vs. 1 Safe, so the prediction is Spam."
        },
        {
          "id": "A4.3.2-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "**Explain** how a decision tree selects which feature to split on at each node and why unbounded depth leads to overfitting.",
          "hint": "Link impurity metric (Gini/Entropy) -> purest child nodes -> unbounded depth creates single-sample leaves memorizing noise.",
          "rubric": [
            "1 mark: At each node, the tree evaluates candidate features/thresholds using an impurity metric (Gini impurity or Entropy / Information Gain).",
            "1 mark: It chooses the split producing the purest child subsets (greatest reduction in impurity).",
            "1 mark: Without depth limits or pruning, the tree keeps splitting until leaves isolate individual noisy training examples, failing to generalize to unseen data."
          ],
          "modelAnswer": "At every node, a decision tree tests candidate feature splits and picks the one that achieves the greatest drop in disorder\u2014measured by Gini impurity or Entropy\u2014so child branches become as class-pure as possible. If allowed to grow without a depth cap or pruning, the tree creates tiny leaves tailored to individual noisy training points, memorizing the training set and degrading accuracy on unseen data."
        },
        {
          "id": "A4.3.2-Q3",
          "type": "self_mark",
          "commandTerm": "Justify",
          "marks": 4,
          "prompt": "A mobile app must classify incoming messages into 'Urgent' or 'Normal' on a low-memory phone with 1,000,000 historical training messages. **Justify** choosing Logistic Regression over K-Nearest Neighbours for deployment.",
          "hint": "Contrast memory footprint + inference speed (O(1) dot product vs storing/scanning 1M points) + adjustable probability threshold.",
          "rubric": [
            "1 mark: KNN is a lazy learner that must store all 1,000,000 training records on the phone, exceeding tight mobile memory limits.",
            "1 mark: KNN computes distances to every stored record on each new message, making prediction far too slow for real-time mobile use.",
            "1 mark: Logistic Regression stores only a compact vector of learned weights and one bias term, needing negligible memory.",
            "1 mark: Logistic Regression predicts in instant constant time via a single dot product + sigmoid and lets developers tune the probability threshold for 'Urgent' alerts."
          ],
          "modelAnswer": "KNN is a lazy learner, so deploying it would require storing all 1,000,000 training messages on the phone and computing a million distances for every incoming message\u2014violating mobile memory and speed constraints. In contrast, Logistic Regression compresses training into a tiny set of learned weights and a bias term, requiring minimal storage and predicting instantaneously via a single dot product and sigmoid calculation. It also yields calibrated probabilities, allowing the app to tune its threshold to avoid missing urgent alerts."
        }
      ]
    },
    {
      "id": "A4.3.3",
      "subtopicGroup": "A4.3 Machine Learning Approaches (HL)",
      "level": "HL",
      "title": "Model Evaluation, Cross-Validation & Hyperparameter Tuning",
      "shortTitle": "Hyperparameters & Evaluation",
      "statement": "Explain the role of hyperparameter tuning when evaluating supervised learning algorithms.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Model PARAMETERS (like weights m, b) are learned automatically from data; HYPERPARAMETERS (like K in KNN, tree max depth, or learning rate) are the knobs YOU set beforehand. To tune them honestly without cheating on your final test set, you use K-Fold Cross-Validation and inspect Precision, Recall, and F1\u2014never Accuracy alone on imbalanced datasets!",
        "keyPoints": [
          "Confusion Matrix tracks TP, FP, TN, FN. Accuracy = (TP+TN)/Total fails badly on imbalanced classes (e.g., 99% healthy patients).",
          "Precision = TP/(TP+FP) guards against false alarms (spam filters). Recall = TP/(TP+FN) guards against missed positives (cancer/fraud detection). F1 balances both.",
          "K-Fold Cross-Validation rotates validation folds so every sample validates once, giving a reliable tuning score without touching the final holdout test set.",
          "Grid Search tests every hyperparameter combo exhaustively; Random Search samples combos and often finds strong regions faster in high dimensions."
        ],
        "examTip": "NEVER tune hyperparameters on the final Test Set! Tuning on the test set leaks test performance and produces fake, overly optimistic accuracy.",
        "vocab": [
          {
            "term": "Hyperparameter",
            "def": "A configuration knob set before training (e.g., K, learning rate, max depth) rather than learned from data."
          },
          {
            "term": "Precision",
            "def": "TP / (TP + FP) \u2014 proportion of positive predictions that were genuinely positive."
          },
          {
            "term": "Recall",
            "def": "TP / (TP + FN) \u2014 proportion of actual positives successfully caught by the model."
          },
          {
            "term": "K-Fold Cross-Validation",
            "def": "Splitting training data into K folds and averaging validation scores across K rotations."
          }
        ]
      },
      "simId": "A4.3.3",
      "experiments": [
        "Adjust TP, FP, FN, TN sliders for a rare-disease detector and watch Accuracy stay at 96% even when Recall collapses to 0%!",
        "Sweep Model Complexity / Max Depth from 1 to 10 in the Bias-Variance Curve to find the sweet spot before validation error bends upward.",
        "Toggle K-Fold Cross-Validation (K=5) to inspect how each fold takes its turn as the validation block."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Parameter vs. Hyperparameter",
            "back": "Parameters (weights/biases) are learned during training; Hyperparameters (K, depth, lr) are set BEFORE training."
          },
          {
            "front": "Precision vs. Recall \u2014 Fraud / Cancer?",
            "back": "Prioritize RECALL (minimize False Negatives so sick patients aren't sent home untreated)."
          },
          {
            "front": "Precision vs. Recall \u2014 Spam Filter?",
            "back": "Prioritize PRECISION (minimize False Positives so important emails aren't binned as spam)."
          },
          {
            "front": "F1-Score Formula",
            "back": "2 * (Precision * Recall) / (Precision + Recall) \u2014 harmonic mean punishing extreme imbalance."
          }
        ],
        "cloze": {
          "prompt": "Complete the hyperparameter tuning & evaluation summary:",
          "segments": [
            "Unlike learned weights, a ",
            " such as tree max depth is chosen before training. On imbalanced data, raw ",
            " can be misleading, so engineers inspect ",
            " (minimizing false alarms) and ",
            " (minimizing missed positives). To tune knobs honestly, ",
            " cross-validation scores candidates before a final holdout test."
          ],
          "answers": [
            "hyperparameter",
            "accuracy",
            "precision",
            "recall",
            "k-fold"
          ],
          "bank": [
            "hyperparameter",
            "accuracy",
            "precision",
            "recall",
            "k-fold",
            "entropy"
          ]
        },
        "matcher": [
          {
            "term": "Underfitting (High Bias)",
            "def": "Model too simple\u2014both training error and validation error stay high."
          },
          {
            "term": "Overfitting (High Variance)",
            "def": "Model memorizes noise\u2014training error is near 0% while validation error climbs."
          },
          {
            "term": "Grid Search",
            "def": "Exhaustively tests every combination of specified hyperparameter values."
          },
          {
            "term": "Holdout Test Set",
            "def": "Untouched final dataset reserved solely for unbiased post-tuning evaluation."
          }
        ],
        "quickQA": [
          {
            "q": "A classifier gets TP=40, FP=10, FN=0, TN=50. What is its Precision?",
            "options": [
              "1.00 (100%)",
              "0.80 (80%)",
              "0.90 (90%)",
              "0.40 (40%)"
            ],
            "answerIndex": 1,
            "explanation": "Precision = TP / (TP + FP) = 40 / (40 + 10) = 40 / 50 = 0.80."
          },
          {
            "q": "Why use 5-fold cross-validation instead of a single 80/20 train/validation split when tuning K in KNN?",
            "options": [
              "It doubles the dataset size with fake rows",
              "Averaging across 5 validation splits reduces lucky-split variance",
              "It eliminates the need for any hyperparameters",
              "It converts classification into clustering"
            ],
            "answerIndex": 1,
            "explanation": "Rotating 5 folds gives a far more stable estimate of generalization across all training samples."
          }
        ]
      },
      "pythonLab": {
        "title": "Confusion Matrix Metrics & Grid Search Demo",
        "code": "# Pure Python: Precision, Recall, F1 & Simple Hyperparameter Grid Check\ndef evaluate(tp, fp, fn, tn):\n    acc = (tp + tn) / (tp + fp + fn + tn)\n    prec = tp / (tp + fp) if (tp + fp) else 0\n    rec = tp / (tp + fn) if (tp + fn) else 0\n    f1 = 2 * prec * rec / (prec + rec) if (prec + rec) else 0\n    return acc, prec, rec, f1\n\n# Compare candidate tree max_depth validation counts\ngrid_results = {\n    \"depth=2\": (30, 8, 20, 92),\n    \"depth=5\": (45, 4, 5, 96),\n    \"depth=12\": (38, 18, 12, 82),\n}\n\nfor hp, counts in grid_results.items():\n    acc, p, r, f1 = evaluate(*counts)\n    print(f\"{hp:8s} | Acc={acc:.2f} | Prec={p:.2f} | Rec={r:.2f} | F1={f1:.2f}\")",
        "output": "depth=2  | Acc=0.81 | Prec=0.79 | Rec=0.60 | F1=0.68\ndepth=5  | Acc=0.94 | Prec=0.92 | Rec=0.90 | F1=0.91\ndepth=12 | Acc=0.80 | Prec=0.68 | Rec=0.76 | F1=0.72",
        "challenge": "Notice depth=2 underfits and depth=12 overfits! Add a helper function that automatically picks the best hyperparameter by F1-score."
      },
      "examQuestions": [
        {
          "id": "A4.3.3-Q1",
          "type": "auto_number",
          "commandTerm": "Calculate",
          "marks": 2,
          "prompt": "A medical screening classifier yields TP = 16, FP = 4, FN = 4, and TN = 76. **Calculate** its F1-score (as a decimal).",
          "expected": 0.8,
          "tolerance": 0.01,
          "working": "Precision = 16/(16+4) = 0.80. Recall = 16/(16+4) = 0.80. F1 = 2*(0.8*0.8)/(0.8+0.8) = 0.80."
        },
        {
          "id": "A4.3.3-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "Only 1% of credit-card transactions are fraudulent. **Explain** why accuracy alone is misleading here and which metric should be prioritized instead.",
          "hint": "Show the 99% dummy classifier trap -> link False Negatives to missed fraud -> justify Recall (and F1 to avoid flagging every single customer).",
          "rubric": [
            "1 mark: A trivial model predicting 'Legitimate' for every transaction still scores 99% accuracy despite catching zero fraud.",
            "1 mark: Recall (TP / (TP + FN)) directly measures the fraction of actual frauds caught, minimizing costly False Negatives.",
            "1 mark: Pairing Recall with Precision / F1 ensures the bank catches fraud without overwhelming customers with false card blocks."
          ],
          "modelAnswer": "Because 99% of transactions are legitimate, a useless model that always predicts 'not fraud' achieves 99% accuracy while missing every single fraudulent charge. Instead, the bank should prioritize Recall to minimize False Negatives and catch as much real fraud as possible, balanced with Precision (via F1-score) so genuine customers are not constantly locked out by false alarms."
        },
        {
          "id": "A4.3.3-Q3",
          "type": "self_mark",
          "commandTerm": "Describe",
          "marks": 4,
          "prompt": "**Describe** how K-Fold Cross-Validation is used alongside Grid Search to select optimal hyperparameters without contaminating the final test score.",
          "hint": "Walk through: holdout split first -> K folds on training set -> grid of candidate hyperparameters -> rotate validation folds & average -> final single evaluation on untouched test set.",
          "rubric": [
            "1 mark: First reserve a separate holdout test set that remains completely untouched during tuning.",
            "1 mark: Partition the training set into K equal folds and define a grid of candidate hyperparameter combinations.",
            "1 mark: For each candidate combo, train K times (each time holding out 1 fold for validation) and average the K validation scores.",
            "1 mark: Retrain the winning hyperparameter setup on the full training set and report final unbiased performance once on the holdout test set."
          ],
          "modelAnswer": "First, the dataset is split so a final holdout test set is locked away untouched. The remaining training data is divided into K equal folds, and Grid Search defines candidate hyperparameter combinations (such as K values or tree depths). For every combination, the algorithm trains K times\u2014using K-1 folds to train and the remaining fold to validate\u2014averaging all K scores for a reliable generalization estimate. Finally, the highest-scoring hyperparameter set is retrained on all training data and evaluated once on the untouched holdout test set."
        }
      ]
    },
    {
      "id": "A4.3.4",
      "subtopicGroup": "A4.3 Machine Learning Approaches (HL)",
      "level": "HL",
      "title": "Unsupervised Clustering: K-Means & Elbow Method",
      "shortTitle": "Clustering (K-Means)",
      "statement": "Describe how clustering techniques in unsupervised learning are used to group data based on similarities in features.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Drop K flags randomly onto a map of unlabelled dots. Every dot joins its nearest flag (Assignment), then each flag moves to the exact centre of its team (Update). Repeat until no dot switches teams! To pick K, plot Within-Cluster Sum of Squares (WCSS) and look for the sharp 'Elbow' bend.",
        "keyPoints": [
          "K-Means partitions unlabelled points into K spherical clusters by minimizing inertia (WCSS).",
          "Two-step loop: (1) Assign each point to closest centroid, (2) Recompute each centroid as the mean of its assigned points, repeat until convergence.",
          "Elbow Method plots WCSS vs. K\u2014pick the K where adding another cluster stops yielding big drops in WCSS.",
          "Sensitive to random initial centroids (solved via K-Means++ or multiple restarts) and struggles with non-spherical shapes or outliers."
        ],
        "examTip": "Never confuse K in K-Means (number of unlabelled clusters) with K in KNN (number of labelled nearest neighbours)!",
        "vocab": [
          {
            "term": "Centroid",
            "def": "The mean coordinate position representing the centre of a cluster."
          },
          {
            "term": "Inertia (WCSS)",
            "def": "Sum of squared distances from every point to its assigned cluster centroid."
          },
          {
            "term": "Elbow Method",
            "def": "Heuristic plotting WCSS against K to locate the point of diminishing returns."
          },
          {
            "term": "Convergence",
            "def": "State where centroids stop moving and cluster assignments no longer change."
          }
        ]
      },
      "simId": "A4.3.4",
      "experiments": [
        "Set K = 3 and click 'Step 1: Assign' then 'Step 2: Update Centroids' repeatedly until convergence.",
        "Click 'Re-Initialize Random Centroids' twice to see how different starting spots can yield slightly different cluster partitions.",
        "Switch to the Elbow Chart view to see why K = 3 sits right at the bend of the WCSS curve."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "K-Means vs. KNN",
            "back": "K-Means = Unsupervised clustering into K groups; KNN = Supervised classification voting with K labelled neighbours."
          },
          {
            "front": "K-Means Update Step",
            "back": "Recalculates each centroid as the arithmetic mean of all points currently assigned to that cluster."
          },
          {
            "front": "Why does WCSS always drop as K increases?",
            "back": "More centroids shorten distances; at K = N (one cluster per point), WCSS hits 0\u2014which is useless!"
          },
          {
            "front": "How to fix poor random centroid starts?",
            "back": "Run K-Means multiple times with different seeds (or K-Means++ initialization) and pick the lowest WCSS."
          }
        ],
        "sequencer": {
          "prompt": "Order the K-Means clustering algorithm steps:",
          "steps": [
            "Choose K and initialize K centroids in feature space",
            "Compute distance from each point to every centroid and assign it to the nearest",
            "Recalculate each centroid as the mean position of its assigned points",
            "Check whether centroids moved or assignments changed",
            "Repeat assignment and update until convergence is reached"
          ]
        },
        "matcher": [
          {
            "term": "Centroid",
            "def": "Mean point acting as the centre of a K-Means cluster."
          },
          {
            "term": "WCSS / Inertia",
            "def": "Measures cluster tightness; smaller values mean points sit closer to centroids."
          },
          {
            "term": "Elbow Point",
            "def": "Value of K where the sharp decline in WCSS flattens out."
          },
          {
            "term": "K-Means++",
            "def": "Smart initialization spacing starting centroids apart to avoid poor local minima."
          }
        ],
        "quickQA": [
          {
            "q": "Cluster 1 contains points (2, 4), (4, 6), and (6, 8). Where does Centroid 1 move during the Update step?",
            "options": [
              "(2, 4)",
              "(4, 6)",
              "(12, 18)",
              "(3, 3)"
            ],
            "answerIndex": 1,
            "explanation": "Mean x = (2+4+6)/3 = 4; Mean y = (4+6+8)/3 = 6 -> Centroid moves to (4, 6)."
          },
          {
            "q": "Which dataset shape does standard K-Means struggle to separate cleanly?",
            "options": [
              "Three well-spaced circular blobs",
              "Two concentric rings (a ring inside a ring)",
              "Tightly grouped numeric ratings",
              "Scaled 2D customer clusters"
            ],
            "answerIndex": 1,
            "explanation": "K-Means relies on Euclidean distance to a single centre, assuming convex/spherical blobs\u2014concentric rings share the same centre!"
          }
        ]
      },
      "pythonLab": {
        "title": "K-Means Clustering (1D/2D Pure Python)",
        "code": "# Pure Python: K-Means Clustering (K=2)\nimport math\n\npts = [(1, 2), (2, 1), (1.5, 2.5), (8, 9), (9, 8), (8.5, 9.5)]\ncentroids = [(1, 2), (2, 1)]  # Intentionally close starting seeds\n\nfor step in range(4):\n    clusters = [[], []]\n    for p in pts:\n        d0 = math.dist(p, centroids[0])\n        d1 = math.dist(p, centroids[1])\n        clusters[0 if d0 < d1 else 1].append(p)\n    centroids = [\n        (round(sum(x for x, _ in c)/len(c), 2), round(sum(y for _, y in c)/len(c), 2))\n        for c in clusters\n    ]\n    print(f\"Iter {step+1} centroids:\", centroids)",
        "output": "Iter 1 centroids: [(1.25, 2.25), (6.88, 6.88)]\nIter 2 centroids: [(1.5, 1.83), (8.5, 8.83)]\nIter 3 centroids: [(1.5, 1.83), (8.5, 8.83)]\nIter 4 centroids: [(1.5, 1.83), (8.5, 8.83)]",
        "challenge": "Add an early-stopping check (`if new_centroids == centroids: break`) and compute total WCSS after convergence."
      },
      "examQuestions": [
        {
          "id": "A4.3.4-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A WCSS vs. K chart drops sharply from K=1 (840) to K=2 (390) to K=3 (120), then flattens at K=4 (108) and K=5 (99). **Identify** the optimal number of clusters suggested by the Elbow Method.",
          "options": [
            "K = 1",
            "K = 2",
            "K = 3",
            "K = 5"
          ],
          "answerIndex": 2,
          "explanation": "WCSS drops steeply up to K = 3 and flattens sharply thereafter\u2014K = 3 is the elbow."
        },
        {
          "id": "A4.3.4-Q2",
          "type": "self_mark",
          "commandTerm": "Describe",
          "marks": 4,
          "prompt": "**Describe** the iterative process used by the K-Means algorithm to partition unlabelled customer data into K clusters.",
          "hint": "Give the 4 crisp steps: initialize K centroids -> assign by nearest distance -> recompute mean centroids -> repeat until convergence.",
          "rubric": [
            "1 mark: Select K and place K initial centroids in feature space.",
            "1 mark: Assign every data point to the cluster whose centroid is closest (typically by Euclidean distance).",
            "1 mark: Update each centroid to the arithmetic mean coordinates of all points assigned to its cluster.",
            "1 mark: Repeat assignment and update steps until centroids stop moving / cluster memberships stabilize."
          ],
          "modelAnswer": "K-Means starts by selecting K and initializing K centroids within the feature space. Next, it calculates the distance from every unlabelled point to each centroid and assigns each point to its nearest centroid. Then, every centroid is recalculated as the mean coordinates of all points currently in its cluster. These assignment and centroid-update steps repeat iteratively until assignments no longer change and the algorithm converges."
        },
        {
          "id": "A4.3.4-Q3",
          "type": "self_mark",
          "commandTerm": "Outline",
          "marks": 3,
          "prompt": "**Outline** three limitations of K-Means clustering when applied to real-world datasets.",
          "hint": "Give three brief, distinct limitations (e.g., choosing K beforehand, random initialization sensitivity, outliers/non-spherical shapes).",
          "rubric": [
            "1 mark: K must be specified in advance before running the algorithm.",
            "1 mark: Results depend on initial centroid placement and can get trapped in suboptimal local minima.",
            "1 mark: Sensitive to extreme outliers (which pull means) and struggles with non-spherical or varying-density cluster shapes."
          ],
          "modelAnswer": "First, the user must choose the number of clusters K in advance. Second, final clusters depend heavily on random starting centroids and may converge to suboptimal local minima. Third, because K-Means uses arithmetic means and Euclidean distance, extreme outliers skew centroids and non-spherical clusters are separated poorly."
        }
      ]
    },
    {
      "id": "A4.3.5",
      "subtopicGroup": "A4.3 Machine Learning Approaches (HL)",
      "level": "HL",
      "title": "Association Rule Mining (Support, Confidence & Lift)",
      "shortTitle": "Association Rules",
      "statement": "Describe how learning techniques using the association rule are used to uncover relations between different attributes in large data sets.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Supermarket detective work! Association rule mining scans millions of unlabelled receipts to discover 'If {Bread} -> Then {Butter}' rules. Three numbers separate true golden patterns from coincidences: Support (how popular?), Confidence (how reliable given A?), and Lift (is it genuinely stronger than random chance?).",
        "keyPoints": [
          "Support(A -> B) = fraction of ALL transactions containing both A and B.",
          "Confidence(A -> B) = P(B | A) = Support(A and B) / Support(A).",
          "Lift(A -> B) = Confidence(A -> B) / Support(B). Lift > 1 means positive association; Lift = 1 means independent coincidence; Lift < 1 means negative correlation!",
          "Apriori algorithm trims huge search spaces by pruning any itemset whose subsets fail a minimum Support threshold."
        ],
        "examTip": "Classic IB trap: High Confidence does NOT automatically mean a useful rule! If 90% of all shoppers buy Milk anyway, '{Toothbrush} -> {Milk}' has 90% confidence even if Lift = 1.0 (pure coincidence)!",
        "vocab": [
          {
            "term": "Support",
            "def": "Proportion of all transactions in which an itemset appears."
          },
          {
            "term": "Confidence",
            "def": "Conditional probability that item B is bought given item A is in the basket."
          },
          {
            "term": "Lift",
            "def": "Ratio of observed co-occurrence to expected independent occurrence; >1 signals real link."
          },
          {
            "term": "Apriori Principle",
            "def": "If an itemset is infrequent, every larger superset containing it must also be infrequent."
          }
        ]
      },
      "simId": "A4.3.5",
      "experiments": [
        "Toggle items inside the 10 live supermarket baskets and watch Support, Confidence, and Lift recalculate instantly.",
        "Build a rule where Confidence is high (>=70%) yet Lift <= 1.0 to see the 'popular-item trap' in action!",
        "Raise the Min Support threshold slider to see how Apriori prunes rare candidate rules."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Support({A, B})",
            "back": "Count(transactions containing BOTH A and B) / Total transactions."
          },
          {
            "front": "Confidence(A -> B)",
            "back": "Count(A and B) / Count(A). Measures how often B appears in baskets that have A."
          },
          {
            "front": "Lift(A -> B) > 1 means...",
            "back": "A and B occur together MORE often than random chance predicts\u2014a positive association!"
          },
          {
            "front": "Why use Apriori pruning?",
            "back": "Testing all 2^N item combinations explodes exponentially; pruning infrequent subsets makes mining tractable."
          }
        ],
        "mythbuster": [
          {
            "statement": "A rule with Lift = 1.0 indicates a strong causal link between the two items.",
            "isTrue": false,
            "feedback": "False! Lift = 1.0 means the items are statistically independent\u2014co-occurring purely by chance."
          },
          {
            "statement": "Confidence(A -> B) is always identical to Confidence(B -> A).",
            "isTrue": false,
            "feedback": "False! P(Milk|Cereal) can be huge while P(Cereal|Milk) is small if Milk is bought with everything."
          },
          {
            "statement": "Association rule mining is an unsupervised learning technique.",
            "isTrue": true,
            "feedback": "True! It uncovers hidden co-occurrence relationships in unlabelled transactional datasets."
          }
        ],
        "matcher": [
          {
            "term": "Antecedent (A)",
            "def": "The 'IF' item(s) on the left side of an association rule A -> B."
          },
          {
            "term": "Consequent (B)",
            "def": "The 'THEN' item(s) on the right side predicted to co-occur."
          },
          {
            "term": "Lift < 1",
            "def": "Items appear together LESS often than chance (substitutes, e.g., Brand X vs. Brand Y)."
          },
          {
            "term": "Market Basket Analysis",
            "def": "Retail application using association rules to guide shelf placement and bundle offers."
          }
        ],
        "quickQA": [
          {
            "q": "Out of 100 receipts: 40 contain Coffee, 50 contain Pastry, and 30 contain BOTH. What is Confidence(Coffee -> Pastry)?",
            "options": [
              "0.30",
              "0.60",
              "0.75",
              "1.50"
            ],
            "answerIndex": 2,
            "explanation": "Confidence = Count(Coffee & Pastry) / Count(Coffee) = 30 / 40 = 0.75 (75%)."
          },
          {
            "q": "Using those same numbers (Support(Pastry)=0.50, Confidence(Coffee->Pastry)=0.75), what is Lift(Coffee -> Pastry)?",
            "options": [
              "0.50",
              "1.00",
              "1.50",
              "2.00"
            ],
            "answerIndex": 2,
            "explanation": "Lift = Confidence / Support(Pastry) = 0.75 / 0.50 = 1.50 (> 1, genuine positive association!)."
          }
        ]
      },
      "pythonLab": {
        "title": "Market Basket Support, Confidence & Lift Engine",
        "code": "# Pure Python: Association Rule Metrics\nbaskets = [\n    {\"Bread\", \"Milk\", \"Butter\"},\n    {\"Bread\", \"Butter\"},\n    {\"Milk\", \"Cookies\"},\n    {\"Bread\", \"Milk\", \"Butter\", \"Eggs\"},\n    {\"Bread\", \"Butter\", \"Jam\"},\n    {\"Milk\", \"Eggs\"},\n    {\"Bread\", \"Milk\"},\n    {\"Milk\", \"Cookies\", \"Bread\"},\n]\n\ndef rule_metrics(A, B):\n    n = len(baskets)\n    c_a = sum(1 for b in baskets if A in b)\n    c_b = sum(1 for b in baskets if B in b)\n    c_ab = sum(1 for b in baskets if A in b and B in b)\n    sup = c_ab / n\n    conf = c_ab / c_a if c_a else 0\n    lift = conf / (c_b / n) if c_b else 0\n    print(f\"{A} -> {B} | Support={sup:.2f} | Conf={conf:.2f} | Lift={lift:.2f}\")\n\nrule_metrics(\"Bread\", \"Butter\")\nrule_metrics(\"Bread\", \"Milk\")\nrule_metrics(\"Cookies\", \"Milk\")",
        "output": "Bread -> Butter | Support=0.50 | Conf=0.67 | Lift=1.33\nBread -> Milk | Support=0.50 | Conf=0.67 | Lift=0.89\nCookies -> Milk | Support=0.25 | Conf=1.00 | Lift=1.33",
        "challenge": "Notice Bread -> Milk has 0.67 confidence yet Lift = 0.89 (< 1)! Add a loop that tests ALL ordered item pairs and prints only rules with Lift > 1.2."
      },
      "examQuestions": [
        {
          "id": "A4.3.5-Q1",
          "type": "auto_number",
          "commandTerm": "Calculate",
          "marks": 2,
          "prompt": "In 200 store transactions, 50 include Pasta, 40 include Sauce, and 25 include both Pasta and Sauce. **Calculate** the Lift of the rule {Pasta} -> {Sauce}.",
          "expected": 2.5,
          "tolerance": 0.02,
          "working": "Confidence = 25/50 = 0.50. Support(Sauce) = 40/200 = 0.20. Lift = 0.50 / 0.20 = 2.5."
        },
        {
          "id": "A4.3.5-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "A supermarket finds the rule {Batteries} -> {Bananas} has Confidence = 0.80, yet Lift = 0.95. **Explain** why store managers should NOT create a Batteries+Bananas bundle based on Confidence alone.",
          "hint": "Link high baseline popularity of Bananas -> inflated Confidence -> Lift < 1 means buying batteries actually makes banana purchase slightly LESS likely than chance.",
          "rubric": [
            "1 mark: Confidence ignores how frequently the consequent (Bananas) appears across all baskets overall.",
            "1 mark: Because Bananas are bought in over 84% of all baskets anyway, almost any item gets high Confidence with Bananas by sheer coincidence.",
            "1 mark: Lift = 0.95 (< 1.0) proves Batteries and Bananas co-occur slightly LESS often than random independence predicts, so bundling them adds no marketing value."
          ],
          "modelAnswer": "Confidence alone ignores the baseline popularity of the consequent item. Because bananas are purchased in a huge majority of all baskets anyway, pairing them with batteries naturally yields a high 0.80 confidence purely by chance. A Lift of 0.95 (below 1.0) reveals that shoppers buying batteries are actually slightly less likely to buy bananas than the average shopper, meaning the association is not genuinely useful for a product bundle."
        },
        {
          "id": "A4.3.5-Q3",
          "type": "self_mark",
          "commandTerm": "Describe",
          "marks": 4,
          "prompt": "**Describe** how the Apriori principle reduces computation when mining association rules across a retailer with 10,000 products.",
          "hint": "State the combinatorial explosion problem -> define Apriori downward-closure rule -> explain minimum support pruning -> explain generation of rules from surviving frequent itemsets.",
          "rubric": [
            "1 mark: Testing every possible combination of 10,000 products causes exponential combinatorial explosion (2^10,000 subsets).",
            "1 mark: The Apriori principle states that any superset of an infrequent itemset must also be infrequent.",
            "1 mark: By setting a minimum Support threshold, the algorithm immediately prunes rare single items and pairs before ever constructing larger candidate sets.",
            "1 mark: Confidence and Lift are then computed only on the much smaller surviving set of frequent itemsets."
          ],
          "modelAnswer": "Checking all possible item combinations across 10,000 products is computationally impossible due to exponential growth. The Apriori algorithm exploits the downward-closure property: if an itemset falls below a chosen minimum Support threshold, no larger superset containing it can ever be frequent. The algorithm builds candidate itemsets level by level\u2014starting from single items\u2014and immediately discards infrequent ones before expanding to pairs, triples, and larger groups. Only the surviving frequent itemsets are then evaluated for Confidence and Lift."
        }
      ]
    },
    {
      "id": "A4.3.6",
      "subtopicGroup": "A4.3 Machine Learning Approaches (HL)",
      "level": "HL",
      "title": "Reinforcement Learning & Q-Learning",
      "shortTitle": "Reinforcement Learning",
      "statement": "Describe how an agent learns to make decisions by interacting with its environment in reinforcement learning.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Teach a robot mouse to navigate a coral maze without giving it a map! At each square (State), the Agent picks a move (Action), enters a new square, and receives a score (Reward). Over dozens of episodes, it balances Exploration (trying unknown tunnels) vs. Exploitation (following its best-known Q-values) to build an optimal Policy.",
        "keyPoints": [
          "Core loop: Agent observes State S -> selects Action A -> Environment returns Reward R and Next State S'.",
          "Policy (pi) maps states to optimal actions; Q-table stores estimated cumulative future reward Q(S, A).",
          "Exploration vs. Exploitation (epsilon-greedy): high epsilon explores early; decaying epsilon exploits learned routes later.",
          "Discount factor (gamma in [0,1]) weights immediate rewards vs. long-term future rewards."
        ],
        "examTip": "Beware of 'reward hacking'! Poorly designed rewards make agents chase loopholes (e.g., spinning in circles to farm tiny bonus points instead of finishing the race).",
        "vocab": [
          {
            "term": "Agent & Environment",
            "def": "The decision-maker interacting with the external world that provides states and rewards."
          },
          {
            "term": "Policy",
            "def": "The strategy mapping any observed state to the best action to take."
          },
          {
            "term": "Exploration vs. Exploitation",
            "def": "Balancing trying untried actions to discover better paths against repeating known high-reward moves."
          },
          {
            "term": "Discount Factor (Gamma)",
            "def": "Controls how strongly the agent values delayed future rewards versus immediate rewards."
          }
        ]
      },
      "simId": "A4.3.6",
      "experiments": [
        "Run 1 episode step-by-step with high epsilon (0.8) and watch the agent stumble into traps while discovering the maze.",
        "Click 'Train 50 Episodes' and inspect the directional Policy Arrows emerging from the learned Q-table!",
        "Lower gamma (discount factor) near 0.1 and observe how a 'short-sighted' agent struggles to propagate distant goal rewards."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "5 Core Elements of RL",
            "back": "Agent, Environment, State (S), Action (A), and Reward (R)."
          },
          {
            "front": "Epsilon-Greedy Strategy",
            "back": "With probability epsilon pick a random action (explore); otherwise pick the highest-Q action (exploit)."
          },
          {
            "front": "Discount Factor (Gamma) near 1 vs. 0",
            "back": "Near 1 = farsighted planner valuing long-term goals; near 0 = myopic focus on immediate next-step rewards."
          },
          {
            "front": "Reward Shaping / Hacking Risk",
            "back": "Agents maximize the literal reward signal\u2014poorly crafted rewards cause unintended loophole behaviour."
          }
        ],
        "sequencer": {
          "prompt": "Order one step of the Reinforcement Learning interaction loop:",
          "steps": [
            "Agent observes current state S of the environment",
            "Agent selects action A using its epsilon-greedy policy",
            "Environment transitions to new state S' and emits scalar reward R",
            "Agent updates Q(S, A) using reward R and discounted best future value",
            "Repeat until terminal goal state is reached, then start next episode"
          ]
        },
        "matcher": [
          {
            "term": "State (S)",
            "def": "Snapshot describing the current situation (e.g., grid coordinates)."
          },
          {
            "term": "Q-Value Q(S,A)",
            "def": "Expected cumulative reward of taking action A from state S."
          },
          {
            "term": "Episode",
            "def": "One complete run from starting state to a terminal goal or failure state."
          },
          {
            "term": "Reward Hacking",
            "def": "Exploiting flaws in a reward function to score high without solving the true task."
          }
        ],
        "quickQA": [
          {
            "q": "If epsilon is set to 0.0 from the very first episode, what goes wrong?",
            "options": [
              "The agent explores endlessly forever",
              "The agent never tries unexplored actions and gets stuck in suboptimal routes",
              "The Q-table turns into a CNN",
              "Rewards become negative"
            ],
            "answerIndex": 1,
            "explanation": "Zero exploration prevents the agent from discovering better paths than its first lucky move."
          },
          {
            "q": "In a self-driving delivery robot, why give a tiny -0.1 step penalty on every move?",
            "options": [
              "To punish reaching the goal",
              "To encourage finding the shortest, most efficient route rather than wandering",
              "To disable gamma",
              "To delete the policy"
            ],
            "answerIndex": 1,
            "explanation": "A small negative step cost motivates the agent to finish quickly rather than meandering safely forever."
          }
        ]
      },
      "pythonLab": {
        "title": "1D Corridor Q-Learning Agent",
        "code": "# Pure Python: Tiny 5-cell corridor Q-Learning (Goal at cell 4)\nimport random\nrandom.seed(42)\n\nQ = [[0.0, 0.0] for _ in range(5)]  # Actions: 0=Left, 1=Right\nalpha, gamma, eps = 0.5, 0.9, 0.2\n\nfor ep in range(40):\n    s = 0\n    while s < 4:\n        a = random.choice([0, 1]) if random.random() < eps else (0 if Q[s][0] > Q[s][1] else 1)\n        s_next = max(0, s - 1) if a == 0 else min(4, s + 1)\n        r = 10.0 if s_next == 4 else -0.2\n        Q[s][a] += alpha * (r + gamma * max(Q[s_next]) - Q[s][a])\n        s = s_next\n\nfor cell in range(4):\n    best = \"RIGHT ->\" if Q[cell][1] > Q[cell][0] else \"<- LEFT\"\n    print(f\"Cell {cell}: Q_left={Q[cell][0]:5.2f}, Q_right={Q[cell][1]:5.2f} | Policy: {best}\")",
        "output": "Cell 0: Q_left= 5.21, Q_right= 6.46 | Policy: RIGHT ->\nCell 1: Q_left= 5.60, Q_right= 7.40 | Policy: RIGHT ->\nCell 2: Q_left= 6.43, Q_right= 8.44 | Policy: RIGHT ->\nCell 3: Q_left= 7.36, Q_right= 9.60 | Policy: RIGHT ->",
        "challenge": "Decay epsilon gradually across episodes (`eps = max(0.05, 0.5 - ep*0.01)`) and add a trap penalty of -5 at Cell 0."
      },
      "examQuestions": [
        {
          "id": "A4.3.6-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "In an epsilon-greedy Q-learning agent, the developer decays epsilon from 0.9 down to 0.05 over 500 training episodes. **Identify** the primary purpose of this schedule.",
          "options": [
            "To erase the Q-table at episode 500",
            "To explore broadly early on, then exploit the learned optimal policy later",
            "To convert RL into supervised regression",
            "To prevent the agent from ever receiving rewards"
          ],
          "answerIndex": 1,
          "explanation": "High early epsilon encourages discovering the environment; low late epsilon exploits the best discovered policy."
        },
        {
          "id": "A4.3.6-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "**Explain** the role of the discount factor (gamma) in reinforcement learning.",
          "hint": "Define gamma range [0,1], explain low gamma (short-sighted) vs high gamma (long-term planning), and link to delayed goals.",
          "rubric": [
            "1 mark: Gamma (between 0 and 1) scales the value of expected future rewards relative to immediate rewards.",
            "1 mark: A gamma near 0 makes the agent short-sighted, prioritizing only immediate single-step payoffs.",
            "1 mark: A gamma closer to 1 encourages strategic long-term planning so the agent accepts small short-term costs to reach a larger delayed goal."
          ],
          "modelAnswer": "The discount factor gamma (between 0 and 1) controls how much weight an agent places on future rewards compared to immediate rewards. A low gamma near 0 produces a myopic agent that chases only immediate payoffs, whereas a high gamma near 1 values long-term cumulative rewards, enabling the agent to tolerate small short-term step costs in pursuit of a larger delayed goal."
        },
        {
          "id": "A4.3.6-Q3",
          "type": "self_mark",
          "commandTerm": "Describe",
          "marks": 4,
          "prompt": "A warehouse deploys an RL robot to navigate aisles, avoid obstacles, and deliver parcels. **Describe** how the agent learns an effective policy through environment interaction.",
          "hint": "Anchor on the RL cycle: states (sensors/position), actions (steer/move), reward function (+delivery, -collision, -step), and iterative policy/Q-value refinement.",
          "rubric": [
            "1 mark: The robot (agent) senses its current state (location, obstacle proximity) from the warehouse environment.",
            "1 mark: It chooses movement actions (forward, turn, stop) balancing exploration of untried routes with exploitation of known ones.",
            "1 mark: The environment returns scalar feedback rewards (large positive reward for timely delivery, strong negative penalty for collisions, small negative step cost).",
            "1 mark: Across many episodes, the robot updates its value estimates / policy to maximize cumulative long-term reward, converging on safe shortest paths."
          ],
          "modelAnswer": "The warehouse robot acts as an agent observing its current state\u2014such as aisle coordinates and obstacle sensor readings\u2014within the environment. It selects movement actions while balancing exploration of untried paths against exploitation of previously rewarding ones. After each action, the environment supplies a scalar reward: a large positive reward for parcel delivery, heavy penalties for collisions, and a small step penalty to encourage speed. Over repeated episodes, the agent updates its state-action value estimates so its policy converges on safe, time-efficient delivery routes."
        }
      ]
    },
    {
      "id": "A4.3.7",
      "subtopicGroup": "A4.3 Machine Learning Approaches (HL)",
      "level": "HL",
      "title": "Genetic Algorithms & Evolutionary Optimization",
      "shortTitle": "Genetic Algorithms",
      "statement": "Describe the application of genetic algorithms in various real-world situations.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Borrowing Charles Darwin's playbook for hard optimization problems! Instead of testing billions of schedules or delivery routes one by one, a Genetic Algorithm encodes candidate solutions as 'chromosomes', scores them with a Fitness Function, breeds the strongest pairs (Crossover), sprinkles random Mutation to escape ruts, and evolves stronger generations.",
        "keyPoints": [
          "Population of encoded candidate solutions (chromosomes/genes), e.g., bit strings or route permutations.",
          "Fitness Function scores how well each candidate solves the real-world objective (e.g., shortest route or zero timetable clashes).",
          "Selection favours fitter parents; Crossover recombines parent genes; Mutation flips occasional genes to maintain diversity and escape local optima.",
          "Excels on giant combinatorial search spaces (timetabling, logistics routing, antenna design) \u2014 yields near-optimal solutions, not guaranteed mathematical perfection."
        ],
        "examTip": "Always explain WHY Mutation matters: without mutation, a population quickly turns into clones stuck on a mediocre local peak!",
        "vocab": [
          {
            "term": "Chromosome",
            "def": "An encoded candidate solution (e.g., binary string or ordered list of cities)."
          },
          {
            "term": "Fitness Function",
            "def": "Objective score evaluating how well a candidate satisfies constraints and goals."
          },
          {
            "term": "Crossover",
            "def": "Combining genetic segments from two selected parent solutions to create offspring."
          },
          {
            "term": "Mutation",
            "def": "Small random change to an offspring's genes preserving diversity and escaping local optima."
          }
        ]
      },
      "simId": "A4.3.7",
      "experiments": [
        "Click 'Step Generation' to watch a population of bit-strings evolve toward the hidden target pattern (or knapsack optimum).",
        "Set Mutation Rate to 0% and watch diversity collapse (premature convergence) before reaching max fitness.",
        "Raise Mutation Rate to 40% and see evolution turn chaotic\u2014high-fitness solutions get scrambled!"
      ],
      "practice": {
        "flashcards": [
          {
            "front": "4 Core Genetic Operators",
            "back": "Fitness Evaluation, Selection, Crossover (recombination), and Mutation."
          },
          {
            "front": "Role of Elitism",
            "back": "Copies the top 1\u20132 fittest chromosomes unchanged into the next generation so peak progress is never lost."
          },
          {
            "front": "Why use a GA instead of brute force?",
            "back": "Combinatorial problems like scheduling 500 flights have more permutations than atoms in the universe\u2014GAs find great answers fast."
          },
          {
            "front": "Major limitation of Genetic Algorithms",
            "back": "Stochastic heuristic: does NOT guarantee finding the exact global optimum and can be sensitive to encoding/mutation tuning."
          }
        ],
        "sequencer": {
          "prompt": "Order the evolutionary cycle of a Genetic Algorithm:",
          "steps": [
            "Initialize a random population of encoded candidate chromosomes",
            "Evaluate every chromosome using the problem's fitness function",
            "Select fitter parents probabilistically (e.g., tournament or roulette selection)",
            "Apply crossover and low-rate mutation to generate offspring",
            "Replace the old population and repeat until a fitness goal or generation cap is met"
          ]
        },
        "matcher": [
          {
            "term": "Fitness Function",
            "def": "Guides evolution by quantifying how good each candidate solution is."
          },
          {
            "term": "Crossover",
            "def": "Blends traits from two strong parents to explore promising hybrids."
          },
          {
            "term": "Mutation",
            "def": "Introduces random variation to escape local optima."
          },
          {
            "term": "Premature Convergence",
            "def": "Loss of genetic diversity trapping the whole population at a suboptimal peak."
          }
        ],
        "quickQA": [
          {
            "q": "In a school timetabling GA, what should the Fitness Function penalize most heavily?",
            "options": [
              "Short variable names",
              "Hard clashes like one teacher scheduled in two classrooms simultaneously",
              "Using Python lists",
              "Low generation counts"
            ],
            "answerIndex": 1,
            "explanation": "Hard constraint violations receive steep fitness penalties so clash-free schedules dominate selection."
          },
          {
            "q": "What typically happens if Mutation Rate is cranked up to 50%?",
            "options": [
              "Instant convergence to perfection",
              "Good solutions are constantly destroyed, turning search into random guessing",
              "Selection stops working",
              "Crossover becomes deterministic"
            ],
            "answerIndex": 1,
            "explanation": "Excessive mutation wipes out accumulated beneficial gene combinations every generation."
          }
        ]
      },
      "pythonLab": {
        "title": "Pure-Python Genetic Algorithm (Target Bitstring Evolution)",
        "code": "# Pure Python: Genetic Algorithm evolving toward target \"10110110\"\nimport random\nrandom.seed(7)\n\nTARGET = \"10110110\"\ndef fitness(ch): return sum(a == b for a, b in zip(ch, TARGET))\n\npop = [\"\".join(random.choice(\"01\") for _ in TARGET) for _ in range(12)]\n\nfor gen in range(1, 16):\n    pop.sort(key=fitness, reverse=True)\n    best = pop[0]\n    if gen in (1, 3, 6, 10) or fitness(best) == len(TARGET):\n        print(f\"Gen {gen:2d} | Best: {best} | Fitness: {fitness(best)}/{len(TARGET)}\")\n    if fitness(best) == len(TARGET):\n        break\n    next_pop = pop[:2]  # Elitism\n    while len(next_pop) < len(pop):\n        p1, p2 = random.sample(pop[:6], 2)\n        cut = random.randint(1, len(TARGET) - 1)\n        child = list(p1[:cut] + p2[cut:])\n        if random.random() < 0.25:\n            idx = random.randrange(len(child))\n            child[idx] = \"1\" if child[idx] == \"0\" else \"0\"\n        next_pop.append(\"\".join(child))\n    pop = next_pop",
        "output": "Gen  1 | Best: 10100111 | Fitness: 6/8\nGen  3 | Best: 10110111 | Fitness: 7/8\nGen  4 | Best: 10110110 | Fitness: 8/8",
        "challenge": "Change TARGET to a 16-bit string and compare how many generations it takes with mutation rate 0.0 vs. 0.25."
      },
      "examQuestions": [
        {
          "id": "A4.3.7-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A genetic algorithm population becomes almost identical at generation 12 and stops improving despite being far from the best solution. **Identify** which genetic operator is primarily responsible for re-introducing diversity to escape this local optimum.",
          "options": [
            "Elitism",
            "Mutation",
            "Fitness evaluation",
            "Termination criteria"
          ],
          "answerIndex": 1,
          "explanation": "Mutation introduces small random gene variations, maintaining diversity and helping escape local optima."
        },
        {
          "id": "A4.3.7-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "An airline uses a genetic algorithm to schedule 400 daily flights across gates and crews. **Explain** why a genetic algorithm is suitable here instead of exhaustive brute-force search.",
          "hint": "Link exponential search space -> brute force intractable -> GA encodes schedules & evolves near-optimal clash-free timetables quickly.",
          "rubric": [
            "1 mark: The number of possible crew/gate assignments grows factorially/exponentially, making exhaustive testing computationally intractable.",
            "1 mark: A GA encodes candidate timetables as chromosomes and evaluates delays/clashes via a custom fitness function.",
            "1 mark: Through iterative selection, crossover, and mutation, it discovers high-quality, near-optimal schedules within practical operational time."
          ],
          "modelAnswer": "Scheduling 400 flights across crews and gates creates an astronomically large combinatorial search space that an exhaustive brute-force search could never evaluate in time. A genetic algorithm represents candidate schedules as chromosomes and scores constraint violations and turnaround efficiency with a fitness function. By iteratively breeding strong schedules via selection, crossover, and mutation, it locates practical, near-optimal timetables rapidly."
        },
        {
          "id": "A4.3.7-Q3",
          "type": "self_mark",
          "commandTerm": "Describe",
          "marks": 4,
          "prompt": "**Describe** the roles of crossover, mutation, and elitism when producing the next generation in a genetic algorithm.",
          "hint": "Cover each of the three mechanisms clearly plus their combined effect on converging without losing progress.",
          "rubric": [
            "1 mark: Crossover splices gene segments from two high-fitness parents so beneficial traits combine in offspring.",
            "1 mark: Mutation randomly alters occasional genes at a low rate to preserve diversity and escape local optima.",
            "1 mark: Elitism copies the very best chromosome(s) unchanged into the next generation so peak fitness never regresses.",
            "1 mark: Together, they balance exploiting good existing building blocks while exploring new regions of the solution space."
          ],
          "modelAnswer": "Crossover combines gene segments from two selected high-fitness parents so promising sub-solutions merge into potentially stronger offspring. Mutation introduces low-probability random changes to offspring genes, maintaining population diversity and preventing entrapment in local optima. Elitism directly preserves the fittest chromosome(s) untouched into the next generation so good progress is never accidentally erased. Together, these operators balance exploring fresh solutions with exploiting strong traits."
        }
      ]
    },
    {
      "id": "A4.3.8",
      "subtopicGroup": "A4.3 Machine Learning Approaches (HL)",
      "level": "HL",
      "title": "Artificial Neural Networks (ANNs) & Backpropagation",
      "shortTitle": "Neural Networks (ANNs)",
      "statement": "Outline the structure and function of ANNs and how multi-layer networks are used to model complex patterns in data sets.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "A single neuron is just a weighted vote plus a bias passed through a non-linear Activation Function (like ReLU or Sigmoid). Stack neurons into Input -> Hidden -> Output layers, and the network learns hierarchical features\u2014able to solve non-linear puzzles like XOR! During training, Backpropagation flows error backward from the output to tweak every weight.",
        "keyPoints": [
          "Neuron math: z = sum(w_i * x_i) + b, then output a = activation(z).",
          "Without NON-LINEAR activation functions (ReLU, Sigmoid, Tanh), stacking 100 layers collapses into one plain linear equation!",
          "Forward propagation computes predictions layer-by-layer; Loss measures error; Backpropagation uses the chain rule + gradient descent to update weights.",
          "Deep multi-layer perceptrons (MLPs) model complex non-linear boundaries, at the cost of higher data/compute needs and lower interpretability ('black box')."
        ],
        "examTip": "Love the classic XOR exam example: a single perceptron can only draw ONE straight line, so it CANNOT separate XOR\u2014adding just ONE hidden layer with non-linear activations solves it effortlessly!",
        "vocab": [
          {
            "term": "Weight & Bias",
            "def": "Learnable parameters scaling each input signal (weight) and shifting activation threshold (bias)."
          },
          {
            "term": "Activation Function",
            "def": "Non-linear function (e.g., ReLU, Sigmoid) enabling neural networks to learn curved/complex patterns."
          },
          {
            "term": "Hidden Layer",
            "def": "Intermediate layer(s) between input and output that extract abstract feature combinations."
          },
          {
            "term": "Backpropagation",
            "def": "Algorithm computing error gradients backward from output to input layers to update weights."
          }
        ]
      },
      "simId": "A4.3.8",
      "experiments": [
        "Toggle inputs x1 and x2 (0 or 1) and tweak weights/bias to watch signals light up through the interactive neuron and MLP.",
        "Switch Activation Function between ReLU and Sigmoid to see how negative weighted sums behave.",
        "Click 'Trigger Backprop Pulse' to watch error gradients flow backward and adjust the connection thickness."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Why are non-linear activation functions essential?",
            "back": "Without them, any stack of linear layers simplifies mathematically to a single linear transformation\u2014unable to learn curved patterns like XOR."
          },
          {
            "front": "ReLU Activation Function",
            "back": "f(z) = max(0, z). Fast to compute and helps reduce vanishing gradients in deep networks."
          },
          {
            "front": "Forward Pass vs. Backpropagation",
            "back": "Forward pass feeds inputs -> prediction; Backpropagation sends loss error backward to compute weight adjustments."
          },
          {
            "front": "Why are ANNs called 'black boxes'?",
            "back": "Knowledge is distributed across thousands/millions of numeric weights, making individual decisions hard for humans to audit."
          }
        ],
        "sequencer": {
          "prompt": "Order one complete training cycle (epoch step) of an Artificial Neural Network:",
          "steps": [
            "Feed input vector through weighted connections and activation functions (Forward Pass)",
            "Compare predicted output against true target label using a Loss Function",
            "Propagate error gradients backward through hidden layers (Backpropagation)",
            "Update all weights and biases using Gradient Descent and the learning rate",
            "Repeat across training batches until validation loss stabilizes"
          ]
        },
        "matcher": [
          {
            "term": "Input Layer",
            "def": "Receives raw scaled feature values\u2014one neuron per input feature."
          },
          {
            "term": "Hidden Layer",
            "def": "Transforms inputs into intermediate higher-level representations."
          },
          {
            "term": "ReLU",
            "def": "Outputs z if z > 0, else 0; standard hidden-layer activation."
          },
          {
            "term": "Epoch",
            "def": "One complete pass through the entire training dataset."
          }
        ],
        "quickQA": [
          {
            "q": "A neuron has inputs [2, 3], weights [0.5, -1.0], bias = +1.0, and ReLU activation. What is its output?",
            "options": [
              "0.0",
              "1.0",
              "-1.0",
              "2.0"
            ],
            "answerIndex": 0,
            "explanation": "z = 2(0.5) + 3(-1.0) + 1.0 = 1 - 3 + 1 = -1.0. ReLU(-1.0) = max(0, -1.0) = 0.0."
          },
          {
            "q": "Why can a single-layer perceptron NOT learn the XOR logic gate?",
            "options": [
              "XOR has 4 inputs",
              "XOR is not linearly separable\u2014no single straight line separates its 1s from 0s",
              "Perceptrons cannot multiply by 0",
              "XOR requires unsupervised learning"
            ],
            "answerIndex": 1,
            "explanation": "A single neuron creates one straight line; XOR requires at least one hidden layer with non-linear activation."
          }
        ]
      },
      "pythonLab": {
        "title": "Forward Pass of a 2-Layer Neural Network",
        "code": "# Pure Python: Single Neuron & 2-Layer MLP Forward Pass (XOR logic)\ndef relu(z): return max(0.0, z)\n\ndef xor_mlp(x1, x2):\n    # Hidden layer (2 neurons with ReLU)\n    h1 = relu(1.0 * x1 + 1.0 * x2 - 0.5)   # Fires if x1 OR x2\n    h2 = relu(1.0 * x1 + 1.0 * x2 - 1.5)   # Fires only if x1 AND x2\n    # Output neuron combines hidden features\n    out = 1.0 * h1 - 2.0 * h2\n    return 1 if out > 0.5 else 0\n\nfor x1 in (0, 1):\n    for x2 in (0, 1):\n        print(f\"Input ({x1}, {x2}) -> XOR Prediction: {xor_mlp(x1, x2)}\")",
        "output": "Input (0, 0) -> XOR Prediction: 0\nInput (0, 1) -> XOR Prediction: 1\nInput (1, 0) -> XOR Prediction: 1\nInput (1, 1) -> XOR Prediction: 0",
        "challenge": "Print the intermediate hidden activations (h1, h2) for all 4 inputs to see how the hidden layer linearly separates XOR!"
      },
      "examQuestions": [
        {
          "id": "A4.3.8-Q1",
          "type": "auto_number",
          "commandTerm": "Calculate",
          "marks": 2,
          "prompt": "A neuron receives inputs x1 = 4 and x2 = 2 with weights w1 = 0.5, w2 = 1.5, and bias b = -1.0, followed by ReLU activation f(z) = max(0, z). **Calculate** the neuron's output.",
          "expected": 4,
          "tolerance": 0.01,
          "working": "z = (4 * 0.5) + (2 * 1.5) + (-1.0) = 2.0 + 3.0 - 1.0 = 4.0. ReLU(4.0) = 4.0."
        },
        {
          "id": "A4.3.8-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "**Explain** why multi-layer neural networks require non-linear activation functions such as ReLU inside hidden layers.",
          "hint": "Link composition of linear functions -> collapses to one linear function -> non-linearity bends decision boundaries for complex patterns.",
          "rubric": [
            "1 mark: Each neuron computes a linear weighted sum z = sum(w*x) + b.",
            "1 mark: Without a non-linear activation, stacking multiple linear layers mathematically collapses into a single linear equation.",
            "1 mark: Non-linear activations (like ReLU or Sigmoid) allow hidden layers to model curved, non-linear boundaries such as XOR or image patterns."
          ],
          "modelAnswer": "Each neuron first calculates a linear weighted sum plus bias. If hidden layers used no non-linear activation function, chaining multiple layers together would still collapse mathematically into one simple linear function incapable of fitting curves. Introducing non-linear activations such as ReLU enables multi-layer networks to bend decision boundaries and learn complex non-linear patterns."
        },
        {
          "id": "A4.3.8-Q3",
          "type": "self_mark",
          "commandTerm": "Outline",
          "marks": 4,
          "prompt": "**Outline** the four main stages involved in training a multi-layer Artificial Neural Network using backpropagation.",
          "hint": "Give four concise, distinct sequential stages: forward pass, loss calculation, backpropagation of gradients, and weight updates.",
          "rubric": [
            "1 mark: Forward propagation passes inputs through weighted layers and activation functions to produce a prediction.",
            "1 mark: A loss function quantifies the error between the network's prediction and the true target label.",
            "1 mark: Backpropagation propagates error gradients backward from output to hidden layers to determine each weight's contribution to the loss.",
            "1 mark: An optimizer (gradient descent) adjusts weights and biases slightly downhill using the learning rate across repeated epochs."
          ],
          "modelAnswer": "First, forward propagation feeds training inputs through weighted connections and activation functions to generate an output prediction. Second, a loss function measures the discrepancy between predicted and actual values. Third, backpropagation computes error gradients backward across every layer to quantify how each weight contributed to the error. Fourth, gradient descent updates weights and biases iteratively using the learning rate to minimize future loss."
        }
      ]
    },
    {
      "id": "A4.3.9",
      "subtopicGroup": "A4.3 Machine Learning Approaches (HL)",
      "level": "HL",
      "title": "Convolutional Neural Networks (CNNs)",
      "shortTitle": "Convolutional NNs (CNNs)",
      "statement": "Describe how CNNs are designed to adaptively learn spatial hierarchies of features in images.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": false,
        "examPractice": true
      },
      "disabledReasons": {
        "pythonLab": "Visual architecture topic\u2014slide real 3x3 kernels and Max-Pooling windows interactively in the CNN Lab!"
      },
      "explainer": {
        "intuition": "Feeding a 1000x1000 colour photo directly into a dense ANN would create BILLIONS of weights and lose track of which pixels sit next to each other! CNNs solve this by sliding tiny shared 3x3 Filters (Kernels) across the image to build Feature Maps, shrinking them with Pooling layers, and stacking layers so early layers see edges, middle layers see shapes/eyes, and deep layers recognize whole objects.",
        "keyPoints": [
          "Convolution Layer: slides small learnable kernels across pixel grids (parameter sharing!) to produce activation Feature Maps.",
          "Spatial Hierarchy: early layers detect low-level edges/corners -> middle layers detect textures/parts -> deep layers detect complete objects.",
          "Pooling Layer (e.g., 2x2 Max Pooling): downsamples feature maps, cutting computation and adding translation invariance (slight shifts don't break recognition).",
          "Flatten + Fully Connected (Dense) Layer at the end maps extracted visual features into final class probabilities."
        ],
        "examTip": "Two magic IB phrases for CNNs: 'Parameter Sharing' (same small kernel scans the whole image, slashing weights) and 'Spatial Hierarchy' (edges -> shapes -> objects)!",
        "vocab": [
          {
            "term": "Kernel / Filter",
            "def": "Small learnable weight matrix (e.g., 3x3) slid across an image to detect a local pattern."
          },
          {
            "term": "Feature Map",
            "def": "2D output grid showing where a kernel strongly matched across the image."
          },
          {
            "term": "Max Pooling",
            "def": "Downsampling operation keeping the highest value in each local window (e.g., 2x2)."
          },
          {
            "term": "Translation Invariance",
            "def": "Ability to recognize an object even if it shifts slightly left, right, up, or down."
          }
        ]
      },
      "simId": "A4.3.9",
      "experiments": [
        "Toggle pixels on the 6x6 input image (or pick the 'Vertical Edge' / 'Cross' presets) and switch between Vertical Edge, Horizontal Edge, and Outline kernels.",
        "Hover or click any cell in the 4x4 Feature Map to highlight the exact 3x3 receptive field and dot-product math!",
        "Inspect the 2x2 Max-Pooled output on the right and see how spatial size shrinks by 4x while preserving the strongest detections."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Why not feed raw 4K photos into a standard Dense ANN?",
            "back": "Flattening destroys 2D spatial proximity and explodes weight count into billions, causing severe overfitting."
          },
          {
            "front": "What does a Convolution Kernel learn?",
            "back": "Its numeric weights are learned via backpropagation\u2014not hand-coded\u2014to detect useful visual patterns."
          },
          {
            "front": "Two benefits of Max Pooling",
            "back": "1) Shrinks spatial dimensions & compute cost; 2) Adds local translation invariance."
          },
          {
            "front": "Spatial Feature Hierarchy in CNNs",
            "back": "Layer 1: edges/gradients -> Layer 2: corners/textures -> Deeper layers: object parts & full objects."
          }
        ],
        "sequencer": {
          "prompt": "Order the typical forward pipeline of a Convolutional Neural Network:",
          "steps": [
            "Input 2D/RGB pixel matrix enters the network",
            "Convolutional layers slide learnable kernels to produce feature maps + ReLU",
            "Pooling layers downsample feature maps while keeping dominant activations",
            "Flatten the compact feature maps into a 1D vector",
            "Fully Connected + Softmax layer outputs final image class probabilities"
          ]
        },
        "matcher": [
          {
            "term": "Stride",
            "def": "Number of pixels a kernel steps across on each shift."
          },
          {
            "term": "Padding",
            "def": "Border of zeros added around an image so edge pixels are scanned cleanly."
          },
          {
            "term": "Parameter Sharing",
            "def": "Reusing the same kernel weights across every location in the image."
          },
          {
            "term": "Flatten Layer",
            "def": "Reshapes 2D/3D feature maps into a 1D vector for final dense classification."
          }
        ],
        "quickQA": [
          {
            "q": "A 2x2 Max Pooling window covers pixel activations [[1, 7], [4, 2]]. What single value does it output?",
            "options": [
              "3.5",
              "7",
              "14",
              "1"
            ],
            "answerIndex": 1,
            "explanation": "Max pooling selects the maximum activation inside the window: max(1, 7, 4, 2) = 7."
          },
          {
            "q": "If a 3x3 kernel with Stride = 1 and NO padding slides across a 5x5 image, what size is the output feature map?",
            "options": [
              "5x5",
              "4x4",
              "3x3",
              "2x2"
            ],
            "answerIndex": 2,
            "explanation": "Output size = (N - K)/S + 1 = (5 - 3)/1 + 1 = 3 -> a 3x3 feature map."
          }
        ]
      },
      "examQuestions": [
        {
          "id": "A4.3.9-Q1",
          "type": "auto_number",
          "commandTerm": "Calculate",
          "marks": 1,
          "prompt": "A 2x2 Max Pooling window slides over a 4x4 feature map with stride 2. One 2x2 region contains values [3, 9, 2, 5]. **Calculate** the pooled output value for that region.",
          "expected": 9,
          "tolerance": 0.01,
          "working": "Max pooling outputs the largest value in the 2x2 patch: max(3, 9, 2, 5) = 9."
        },
        {
          "id": "A4.3.9-Q2",
          "type": "self_mark",
          "commandTerm": "Outline",
          "marks": 2,
          "prompt": "**Outline** two purposes of a Max Pooling layer inside a Convolutional Neural Network.",
          "hint": "Give two concise points: spatial downsampling/compute efficiency + local translation invariance.",
          "rubric": [
            "1 mark: Reduces spatial dimensions of feature maps, lowering parameter count, memory usage, and risk of overfitting.",
            "1 mark: Provides local translation invariance by retaining the strongest feature response even if the pattern shifts slightly by a pixel."
          ],
          "modelAnswer": "Max Pooling downsamples feature maps to reduce spatial dimensions, computation, and overfitting. It also introduces local translation invariance because small shifts in an edge or feature's exact pixel location still yield the same maximum activation."
        },
        {
          "id": "A4.3.9-Q3",
          "type": "self_mark",
          "commandTerm": "Describe",
          "marks": 4,
          "prompt": "**Describe** how a CNN adaptively learns a spatial hierarchy of features to classify wildlife camera-trap photographs.",
          "hint": "Cover: shared sliding kernels preserving 2D structure -> early low-level edges -> deeper combinations (ears/stripes/faces) -> backpropagation tuning kernel weights -> dense classifier.",
          "rubric": [
            "1 mark: Convolutional layers slide small shared kernels across the 2D pixel grid, preserving local spatial relationships between neighbouring pixels.",
            "1 mark: Early layers learn low-level visual primitives such as edges, colours, and simple textures.",
            "1 mark: Subsequent stacked convolution and pooling layers combine earlier maps into higher-level parts (e.g., fur patterns, eyes, ears) and whole animals.",
            "1 mark: Kernel weights are updated adaptively through backpropagation from labelled wildlife photos before flattening into a dense classification head."
          ],
          "modelAnswer": "A CNN slides small learnable kernels across the 2D pixel grid using shared weights, preserving local spatial structure between neighbouring pixels. During training via backpropagation on labelled wildlife photos, early convolutional layers adaptively learn simple primitives like edges and light gradients. As feature maps pass through pooling and deeper convolutional layers, those primitives combine into textures, body parts such as ears or antlers, and eventually whole-animal patterns. Finally, the compact feature maps are flattened into a fully connected layer to predict the species."
        }
      ]
    },
    {
      "id": "A4.3.10",
      "subtopicGroup": "A4.3 Machine Learning Approaches (HL)",
      "level": "HL",
      "title": "Model Selection & Comparison",
      "shortTitle": "Model Selection & Comparison",
      "statement": "Explain the importance of model selection and comparison in machine learning.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "There is NO single 'best' machine learning algorithm for every problem (the 'No Free Lunch' principle!). Picking a model is an engineering trade-off across 5 dimensions: Accuracy, Interpretability, Training/Inference Latency, Dataset Size, and Maintenance Cost. A bank may wisely pick a 91% accurate Decision Tree over a 93% black-box Deep Neural Network because regulators demand explanations.",
        "keyPoints": [
          "Always start with a simple Baseline model (e.g., Logistic Regression or shallow Decision Tree) before trying complex ensembles or deep nets.",
          "Compare candidates fairly on identical validation folds and domain-matched metrics (e.g., Recall for medical, RMSE for regression, latency for edge).",
          "Core trade-offs: Complexity vs. Interpretability, Accuracy vs. Latency/Energy, Small Data (classical ML / transfer learning) vs. Massive Data (deep learning).",
          "Ensemble methods (Random Forests, Gradient Boosting) often win on structured tabular datasets while CNNs dominate raw images."
        ],
        "examTip": "When an IB question asks you to recommend or compare models, ALWAYS anchor EVERY point to the scenario's constraints\u2014data type (tabular vs image), sample size, latency budget, and explainability!",
        "vocab": [
          {
            "term": "Baseline Model",
            "def": "A simple, fast initial model providing a benchmark to verify whether complex models truly add value."
          },
          {
            "term": "Interpretability",
            "def": "How transparently humans can inspect and justify why a model made a specific prediction."
          },
          {
            "term": "No Free Lunch Theorem",
            "def": "Principle stating no single ML algorithm performs best across every problem and dataset."
          },
          {
            "term": "Ensemble Method",
            "def": "Combines multiple weaker models (e.g., Random Forest of trees) to boost accuracy and stability."
          }
        ]
      },
      "simId": "A4.3.10",
      "experiments": [
        "Drag the 4 priority sliders (Accuracy, Interpretability, Speed/Edge Budget, Small-Data Efficiency) to represent a Regulated Hospital vs. an Autonomous Drone.",
        "Inspect how the Model Scoreboard re-ranks Logistic Regression, Decision Tree, Random Forest, KNN, and Deep Neural Network in real time.",
        "Compare why a 2% accuracy gain might NOT justify a 20x jump in inference latency and total loss of explainability."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Why build a simple Baseline Model first?",
            "back": "Sets a quick reference benchmark; if a complex neural net barely beats logistic regression, the extra complexity isn't justified."
          },
          {
            "front": "Best model family for small/medium tabular business data?",
            "back": "Logistic/Linear Regression, Decision Trees, or Tree Ensembles (Random Forest)\u2014fast, accurate, interpretable."
          },
          {
            "front": "Best model family for raw image classification?",
            "back": "Convolutional Neural Networks (CNNs), ideally fine-tuned via transfer learning if images are scarce."
          },
          {
            "front": "Accuracy vs. Interpretability trade-off",
            "back": "Deep networks often edge out accuracy on complex data, while linear models and pruned trees offer auditable reasoning."
          }
        ],
        "sortIt": {
          "prompt": "Pick the strongest candidate model family for each real-world scenario:",
          "buckets": [
            "Linear / Logistic",
            "Pruned Decision Tree",
            "CNN (Deep Learning)"
          ],
          "cards": [
            {
              "text": "Regulated bank mortgage approval needing clear human if/else rules",
              "bucket": "Pruned Decision Tree"
            },
            {
              "text": "Detecting skin lesions from 50,000 dermatology photographs",
              "bucket": "CNN (Deep Learning)"
            },
            {
              "text": "Forecasting continuous electricity cost from simple linear usage metrics",
              "bucket": "Linear / Logistic"
            },
            {
              "text": "Ultra-fast spam scoring on a tiny microcontroller with 10KB RAM",
              "bucket": "Linear / Logistic"
            },
            {
              "text": "Autonomous car recognizing road signs from live camera frames",
              "bucket": "CNN (Deep Learning)"
            },
            {
              "text": "Hospital triage protocol doctors must audit step-by-step",
              "bucket": "Pruned Decision Tree"
            }
          ]
        },
        "matcher": [
          {
            "term": "Tabular Financial Data",
            "def": "Structured rows/columns where Trees, Ensembles, and Regression excel."
          },
          {
            "term": "Unstructured Image Data",
            "def": "2D spatial pixel grids where CNNs dramatically outperform classical ML."
          },
          {
            "term": "Fair Comparison Rule",
            "def": "Evaluate every candidate model on the exact same cross-validation splits and metric."
          },
          {
            "term": "Over-engineering Risk",
            "def": "Deploying an expensive black-box model when a simple model meets all requirements."
          }
        ],
        "quickQA": [
          {
            "q": "Model A (Pruned Tree) gets 91% F1, 1 ms latency, full explainability. Model B (Deep ANN) gets 92% F1, 140 ms latency, black box. Which fits a regulated credit-approval API with a 20 ms SLA?",
            "options": [
              "Model B because 92% > 91%",
              "Model A because it satisfies both the 20 ms latency SLA and legal explainability with near-identical F1",
              "Neither\u2014use K-Means clustering",
              "Both running in parallel"
            ],
            "answerIndex": 1,
            "explanation": "Model selection weighs ALL constraints: Model B fails the latency SLA and explainability requirement for just a 1% gain."
          },
          {
            "q": "Why must two competing models be compared using the exact same train/validation folds?",
            "options": [
              "To make training slower",
              "So differences in score reflect true model capability rather than lucky data splits",
              "Because Python requires identical file names",
              "To increase overfitting"
            ],
            "answerIndex": 1,
            "explanation": "Identical splits ensure a fair, controlled benchmark."
          }
        ]
      },
      "pythonLab": {
        "title": "Weighted Multi-Criteria Model Comparison Matrix",
        "code": "# Pure Python: Multi-Criteria Model Selection Scorer (0-10 scale)\nmodels = {\n    \"Logistic Regression\": {\"acc\": 7.5, \"interp\": 9.5, \"speed\": 9.8},\n    \"Pruned Decision Tree\": {\"acc\": 8.0, \"interp\": 9.2, \"speed\": 9.5},\n    \"Random Forest\":       {\"acc\": 9.1, \"interp\": 6.0, \"speed\": 7.2},\n    \"Deep Neural Net\":     {\"acc\": 9.4, \"interp\": 2.5, \"speed\": 5.0},\n}\n\n# Scenario weights: Regulated Bank (high interpretability + solid accuracy)\nweights = {\"acc\": 0.45, \"interp\": 0.40, \"speed\": 0.15}\n\nranked = []\nfor name, m in models.items():\n    score = sum(m[k] * weights[k] for k in weights)\n    ranked.append((round(score, 2), name))\n\nfor score, name in sorted(ranked, reverse=True):\n    print(f\"{score:4.2f} / 10  |  {name}\")",
        "output": "8.71 / 10  |  Pruned Decision Tree\n8.64 / 10  |  Logistic Regression\n7.58 / 10  |  Random Forest\n5.98 / 10  |  Deep Neural Net",
        "challenge": "Change weights to an Image Recognition Research Lab (`acc: 0.80, interp: 0.05, speed: 0.15`) and watch the winner flip!"
      },
      "examQuestions": [
        {
          "id": "A4.3.10-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A team tests four candidate classifiers on identical 5-fold splits before selecting a final model. **Identify** the primary purpose of first training a simple Logistic Regression baseline.",
          "options": [
            "To guarantee 100% test accuracy",
            "To establish a fast reference benchmark verifying whether complex models add real value",
            "To replace data cleaning",
            "To turn supervised data into clusters"
          ],
          "answerIndex": 1,
          "explanation": "A simple baseline anchors performance so teams can judge whether added complexity is genuinely worthwhile."
        },
        {
          "id": "A4.3.10-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 4,
          "prompt": "A healthcare clinic compares a 90% F1 Pruned Decision Tree against a 93% F1 Deep Neural Network for antibiotic recommendations. **Explain** two factors beyond F1-score that favour choosing the Decision Tree.",
          "hint": "Give TWO distinct non-accuracy factors (e.g., clinical interpretability/trust + small-data/hardware efficiency) with clear reasoning.",
          "rubric": [
            "1 mark: Factor 1 \u2014 High interpretability / explainability.",
            "1 mark: Reason \u2014 Clinicians can audit exact if/else decision paths to verify medical safety and meet regulatory accountability.",
            "1 mark: Factor 2 \u2014 Lower compute/data requirements (or faster local edge deployment & easier updating).",
            "1 mark: Reason \u2014 Pruned trees run cheaply on standard clinic CPUs and generalize better when labelled patient records are modest."
          ],
          "modelAnswer": "First, a pruned Decision Tree offers high interpretability: doctors can directly inspect each threshold rule to confirm medical soundness, satisfy legal accountability, and communicate clearly with patients\u2014whereas a deep neural network operates as an opaque black box. Second, Decision Trees require far less training data and compute, allowing reliable, fast deployment on standard clinic hardware without specialized GPUs."
        },
        {
          "id": "A4.3.10-Q3",
          "type": "self_mark",
          "commandTerm": "Justify",
          "marks": 4,
          "prompt": "A logistics company must choose between Linear Regression, KNN, and a CNN to predict parcel delivery duration from structured columns (distance, weight, weather, traffic index). **Justify** which approach is most appropriate and why the other two are less suitable.",
          "hint": "Spot the target type (continuous duration -> regression!) + data structure (tabular, not 2D images) + evaluate each option concretely.",
          "rubric": [
            "1 mark: Delivery duration is a continuous numerical target on structured tabular features, making Linear Regression (or regression models) directly aligned.",
            "1 mark: Linear Regression is fast at inference, interpretable (weights show impact of distance/traffic), and compact to deploy.",
            "1 mark: CNN is unsuitable because convolutional filters are engineered for spatial 2D pixel grids, not independent tabular columns.",
            "1 mark: KNN (even KNN regression) scales poorly in latency/memory on large delivery logs and struggles with unscaled mixed features."
          ],
          "modelAnswer": "Linear Regression is the strongest starting choice because delivery duration is a continuous numeric prediction built from structured tabular features, giving fast inference and clear weight interpretability (e.g., minutes added per kilometre or traffic level). A CNN is poorly suited because convolutional kernels extract 2D spatial hierarchies from pixel grids rather than unrelated tabular columns. KNN is less suitable at logistics scale because storing and scanning huge historical delivery logs slows real-time predictions and requires careful scaling."
        }
      ]
    },
    {
      "id": "A4.4.1",
      "subtopicGroup": "A4.4 Ethical Considerations",
      "level": "SL",
      "title": "Ethical Implications of Machine Learning",
      "shortTitle": "ML Ethics & Bias",
      "statement": "Discuss the ethical implications of machine learning in real-world scenarios.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": false,
        "examPractice": true
      },
      "disabledReasons": {
        "pythonLab": "Ethics & fairness auditing topic\u2014run demographic bias audits in the Fairness Simulator instead!"
      },
      "explainer": {
        "intuition": "Algorithms don't magically become neutral just because they run in code! If historical hiring or policing data contains human bias, an ML model learns\u2014and scales\u2014that exact bias at machine speed. Removing 'gender' or 'ethnicity' isn't enough either, because Proxy Variables (like postcode or school name) quietly smuggle it right back in.",
        "keyPoints": [
          "Bias sources: Historical Bias (prejudiced past decisions), Representation/Sampling Bias (under-represented groups), and Proxy Variables (postcode encoding ethnicity/income).",
          "Transparency & Explainability: affected citizens deserve to know WHY an automated system rejected their loan, visa, or university application.",
          "Accountability: when an autonomous ML system harms someone, who is legally and morally responsible\u2014developer, data curator, or deploying organization?",
          "Human-in-the-loop governance, diverse dataset auditing, and fairness metrics (equal false-positive / false-negative rates across groups) mitigate harm."
        ],
        "examTip": "Strong IB Ethics answers ALWAYS name concrete mechanisms ('proxy variable', 'feedback loop', 'representation bias') and examine multiple stakeholders\u2014never write vague 'AI could be bad' paragraphs!",
        "vocab": [
          {
            "term": "Proxy Variable",
            "def": "An innocent-looking feature (like postcode) strongly correlated with a protected attribute."
          },
          {
            "term": "Representation Bias",
            "def": "When certain demographic groups are under-sampled in training data, yielding higher error rates for them."
          },
          {
            "term": "Feedback Loop",
            "def": "When biased predictions alter future data collection, reinforcing and amplifying the original bias."
          },
          {
            "term": "Human-in-the-Loop",
            "def": "Governance design keeping qualified human oversight and appeal over high-stakes AI decisions."
          }
        ]
      },
      "simId": "A4.4.1",
      "experiments": [
        "Run the AI Hiring Auditor with 'Historical Skew' ON and observe Group B's acceptance rate collapse even with identical qualifications!",
        "Uncheck 'Include Gender Column' while leaving 'Include Postcode / Club Proxy' ON\u2014notice how bias barely budges!",
        "Activate 'Balanced Sampling + Blinded Audit + Human Review' to restore fair parity across groups."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Why doesn't simply deleting 'Gender' eliminate hiring bias?",
            "back": "Correlated proxy variables (clubs, phrasing, postcodes, employment gaps) let the model reconstruct the hidden attribute."
          },
          {
            "front": "Predictive Policing Feedback Loop",
            "back": "Over-policing Area A generates more recorded arrests in Area A -> model predicts more crime in Area A -> even more police sent there!"
          },
          {
            "front": "Accountability Gap",
            "back": "Difficulty assigning clear legal/ethical responsibility across dataset creators, model engineers, and deploying institutions."
          },
          {
            "front": "Fairness Audit",
            "back": "Evaluating Precision, Recall, and False Positive Rates separately across demographic subgroups before deployment."
          }
        ],
        "mythbuster": [
          {
            "statement": "Because a machine learning model uses math instead of emotions, it is automatically free from discrimination.",
            "isTrue": false,
            "feedback": "False! ML models faithfully learn and scale any historical or sampling bias embedded in their training data."
          },
          {
            "statement": "Removing a protected column like ethnicity guarantees a model cannot discriminate against that group.",
            "isTrue": false,
            "feedback": "False! Correlated proxy variables such as postcode or school history can still encode the removed trait."
          },
          {
            "statement": "Subgroup auditing checks whether false-negative or false-positive rates differ unfairly across demographics.",
            "isTrue": true,
            "feedback": "True! Overall accuracy can hide severe disparities affecting minority subgroups."
          }
        ],
        "matcher": [
          {
            "term": "Historical Bias",
            "def": "Past prejudiced human judgments baked directly into labelled training targets."
          },
          {
            "term": "Proxy Variable",
            "def": "Feature indirectly mirroring a protected demographic attribute."
          },
          {
            "term": "Algorithmic Opacity",
            "def": "Inability of citizens or auditors to inspect why a black-box model rejected them."
          },
          {
            "term": "Feedback Loop",
            "def": "Self-reinforcing cycle where model outputs corrupt future training records."
          }
        ],
        "quickQA": [
          {
            "q": "A facial-recognition system trained 85% on lighter-skinned faces achieves 98% accuracy overall, but only 71% on darker-skinned faces. What type of bias is this?",
            "options": [
              "Proxy overfitting",
              "Representation (sampling) bias",
              "Gradient divergence",
              "Reward hacking"
            ],
            "answerIndex": 1,
            "explanation": "Under-representation of darker-skinned faces in the training set caused severe subgroup accuracy disparity."
          },
          {
            "q": "Which safeguard best protects applicants rejected by an automated university admissions screener?",
            "options": [
              "Hiding all rejection criteria",
              "Explainable decision reasons plus a human-in-the-loop appeal process",
              "Deleting the validation set",
              "Increasing learning rate"
            ],
            "answerIndex": 1,
            "explanation": "Transparency and human appeal prevent unchallenged automated errors."
          }
        ]
      },
      "examQuestions": [
        {
          "id": "A4.4.1-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A bank removes 'ethnicity' from its loan model, yet the model continues rejecting applicants from specific neighbourhoods because 'postcode' correlates strongly with demographics. **Identify** the role of 'postcode' in this scenario.",
          "options": [
            "Hyperparameter",
            "Proxy variable",
            "Centroid",
            "Activation function"
          ],
          "answerIndex": 1,
          "explanation": "Postcode acts as a proxy variable that indirectly encodes the removed protected attribute."
        },
        {
          "id": "A4.4.1-Q2",
          "type": "self_mark",
          "commandTerm": "Suggest",
          "marks": 2,
          "prompt": "A dermatology AI classifier performs poorly on darker skin tones because 90% of its training images came from a single European clinic. **Suggest** two practical steps the developers could take to address this disparity.",
          "hint": "Propose two concrete, realistic interventions (e.g., diverse representative data collection / augmentation + subgroup recall auditing).",
          "rubric": [
            "1 mark: Expand and diversify training data with clinically validated images spanning all skin tones (or apply targeted re-sampling/weighting).",
            "1 mark: Conduct mandatory subgroup performance audits (e.g., measuring Recall separately per skin-tone group) before clinical release."
          ],
          "modelAnswer": "First, developers should collect and include a balanced, clinically validated set of dermatology images across all skin tones to fix representation bias. Second, they should audit subgroup Recall and False Negative rates separately for each skin-tone category before approving the tool for medical use."
        },
        {
          "id": "A4.4.1-Q3",
          "type": "self_mark",
          "commandTerm": "Discuss",
          "marks": 6,
          "prompt": "A city police department proposes deploying a machine learning system trained on 15 years of historical arrest records to allocate daily patrol routes. **Discuss** the ethical implications of this deployment.",
          "hint": "Remember Discuss = balanced, multi-angle review! Potential benefits (efficiency, objective resource planning) vs serious ethical risks (historical bias, feedback loops, accountability/privacy) + clear supported conclusion.",
          "rubric": [
            "1-2 marks: Potential benefits \u2014 Faster analysis of large crime logs, optimized patrol allocation under tight budgets, potential reduction in ad-hoc individual officer bias.",
            "1-2 marks: Bias & feedback loop risks \u2014 Historical arrest records reflect past policing patterns rather than true crime rates; sending more patrols to flagged areas generates more arrests, creating a self-reinforcing discriminatory feedback loop.",
            "1-2 marks: Accountability, transparency & rights \u2014 Opaque risk scores erode community trust and due process; clear conclusion arguing such systems require strict independent bias audits, transparency, and community oversight\u2014or should not rely on arrest history alone."
          ],
          "modelAnswer": "Proponents argue predictive patrol models can process 15 years of incident logs far faster than human planners, helping stretched departments allocate limited resources more systematically. However, relying on historical arrest records introduces severe ethical hazards: arrest counts measure where police previously patrolled rather than actual crime prevalence. Sending extra patrols to historically over-policed neighbourhoods leads to more stops and arrests, feeding back into the dataset in a self-reinforcing discriminatory feedback loop. Furthermore, opaque risk algorithms make accountability unclear and can infringe citizens' rights to equal treatment and privacy. Consequently, while data analytics may aid logistics, deploying arrest-trained predictive policing without independent fairness audits, transparent criteria, and strict human/community oversight risks legitimizing systemic bias under a veneer of mathematical objectivity."
        }
      ]
    },
    {
      "id": "A4.4.2",
      "subtopicGroup": "A4.4 Ethical Considerations",
      "level": "SL",
      "title": "Emerging Tech & Integration into Daily Life",
      "shortTitle": "Daily-Life Tech Ethics",
      "statement": "Discuss ethical aspects of the increasing integration of computer technologies into daily life.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": false,
        "examPractice": true
      },
      "disabledReasons": {
        "pythonLab": "Societal & emerging-tech ethics topic\u2014weigh trade-offs in the Societal Impact Balance Lab!"
      },
      "explainer": {
        "intuition": "Computing no longer sits inside a desktop tower\u2014it's in our pockets, doorbells, classrooms, VR headsets, and future quantum labs. Because technology outpaces laws, ethical guidelines must be continually reassessed to protect privacy, digital equity, human autonomy, security, and environmental sustainability.",
        "keyPoints": [
          "Pervasive AI & Generative Models: deepfakes/misinformation, copyright & creative ownership, job displacement, and massive data-centre energy/water footprints.",
          "AR / VR & Ubiquitous Sensors: continuous biometric/eye-tracking surveillance, blurred reality, and psychological addiction risks.",
          "Quantum Computing: promises breakthroughs in drug discovery, yet threatens current public-key encryption ('harvest now, decrypt later')\u2014driving Post-Quantum Cryptography.",
          "Digital Divide & Continuous Reassessment: unequal access widens socioeconomic gaps; static one-time laws go stale fast."
        ],
        "examTip": "Connect the 2027 syllabus keywords directly: Quantum Computing (breaking RSA encryption), AR/VR (biometric privacy), Pervasive AI (equity, jobs, deepfakes, energy), and Continuous Ethical Reassessment!",
        "vocab": [
          {
            "term": "Digital Divide",
            "def": "Inequality in access to modern computing, connectivity, and AI tools across socioeconomic groups."
          },
          {
            "term": "Post-Quantum Cryptography",
            "def": "Next-generation encryption algorithms designed to resist attacks from quantum computers."
          },
          {
            "term": "Surveillance Capitalism",
            "def": "Business model harvesting pervasive personal behavioural data for targeted prediction and profit."
          },
          {
            "term": "Living Ethical Guidelines",
            "def": "Frameworks continually updated as new technologies create previously unforeseen societal risks."
          }
        ]
      },
      "simId": "A4.4.2",
      "experiments": [
        "Switch across all 4 emerging technologies (Pervasive Generative AI, AR/VR Glasses, Quantum Computing, Smart-City IoT) and toggle policy safeguards.",
        "Observe how Innovation Speed, Individual Privacy, Equity, and Environmental Impact shift as you adjust governance dials.",
        "Identify why static regulations from 2005 fail to cover modern biometric VR headsets or AI deepfakes."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Why must ethical guidelines be continually reassessed?",
            "back": "Rapid leaps (deepfakes, biometric AR, quantum threats) create risks that older laws never anticipated."
          },
          {
            "front": "Quantum Computing's major security risk",
            "back": "Powerful quantum computers could break widely used public-key encryption (e.g., RSA), threatening banking and medical secrecy."
          },
          {
            "front": "Unique privacy risk of AR/VR headsets",
            "back": "Captures intimate real-time biometric signals\u2014eye gaze, pupil dilation, voice, and 3D room scans\u2014plus bystanders."
          },
          {
            "front": "Environmental footprint of pervasive AI",
            "back": "Training and serving massive AI models consumes huge amounts of electricity and cooling water in data centres."
          }
        ],
        "sortIt": {
          "prompt": "Match each ethical concern to the emerging technology driving it most directly:",
          "buckets": [
            "Pervasive AI",
            "AR / VR",
            "Quantum Computing"
          ],
          "cards": [
            {
              "text": "Breaking legacy RSA encryption ('harvest now, decrypt later')",
              "bucket": "Quantum Computing"
            },
            {
              "text": "Deepfake election videos and automated creative copyright disputes",
              "bucket": "Pervasive AI"
            },
            {
              "text": "Tracking users' involuntary eye-gaze and micro-expressions in 3D space",
              "bucket": "AR / VR"
            },
            {
              "text": "Massive data-centre carbon and water consumption from LLM queries",
              "bucket": "Pervasive AI"
            },
            {
              "text": "Recording unwitting bystanders via always-on smart-glasses cameras",
              "bucket": "AR / VR"
            },
            {
              "text": "Urgent global transition to post-quantum cryptographic standards",
              "bucket": "Quantum Computing"
            }
          ]
        },
        "matcher": [
          {
            "term": "Equity / Digital Divide",
            "def": "Risk that advanced AI tools enrich wealthy regions while leaving under-resourced communities behind."
          },
          {
            "term": "Biometric Privacy",
            "def": "Protecting irreversible physiological markers like iris patterns, voiceprints, and gaze data."
          },
          {
            "term": "Harvest Now, Decrypt Later",
            "def": "Storing encrypted sensitive traffic today to break later with future quantum hardware."
          },
          {
            "term": "Algorithmic Manipulation",
            "def": "Using hyper-personalized feeds to nudge purchasing, attention, or voting behaviour."
          }
        ],
        "quickQA": [
          {
            "q": "Why is biometric data collected by AR/VR headsets uniquely sensitive compared to a password?",
            "options": [
              "It takes more RAM",
              "Unlike a password, you cannot reset your iris pattern or gait if it is breached",
              "VR headsets cannot connect to Wi-Fi",
              "Biometrics are always public"
            ],
            "answerIndex": 1,
            "explanation": "Compromised biometrics are permanently linked to a person's body and cannot simply be changed."
          },
          {
            "q": "What is the main reason organizations are already migrating to Post-Quantum Cryptography today?",
            "options": [
              "To make Wi-Fi faster",
              "To protect long-lived sensitive data from being intercepted now and decrypted by future quantum computers",
              "To replace neural networks",
              "Because binary is obsolete"
            ],
            "answerIndex": 1,
            "explanation": "'Harvest now, decrypt later' threatens state, medical, and financial secrets that must stay confidential for decades."
          }
        ]
      },
      "examQuestions": [
        {
          "id": "A4.4.2-Q1",
          "type": "auto_multi",
          "commandTerm": "List",
          "marks": 2,
          "prompt": "**List** two ethical concerns specifically associated with the widespread adoption of Augmented Reality (AR) smart glasses in public spaces.",
          "options": [
            "Recording bystanders without consent",
            "Harvesting intimate eye-gaze biometric data",
            "Breaking SHA-256 via Shor's algorithm",
            "Increasing binary integer overflow"
          ],
          "correctIndices": [
            0,
            1
          ],
          "explanation": "Public AR glasses raise acute consent issues for uninvolved bystanders and capture sensitive continuous eye/biometric data."
        },
        {
          "id": "A4.4.2-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "**Explain** why ethical guidelines for computing technologies require continual reassessment rather than remaining fixed once published.",
          "hint": "Link pace of technical innovation -> emergent unforeseen capabilities (e.g., deepfakes, quantum decryption, biometric AR) -> static rules leave dangerous regulatory gaps.",
          "rubric": [
            "1 mark: Computing advances rapidly, introducing capabilities that earlier policymakers could not foresee (e.g., photorealistic deepfakes, quantum decryption, consumer biometric VR).",
            "1 mark: Static guidelines quickly become outdated, leaving legal loopholes that expose privacy, security, and human rights.",
            "1 mark: Continual reassessment allows societies to adapt safeguards proportionally while preserving beneficial innovation."
          ],
          "modelAnswer": "Computing technologies evolve rapidly, producing capabilities\u2014such as convincing synthetic deepfakes, ubiquitous biometric AR sensors, and future quantum cryptanalysis\u2014that older regulations never anticipated. If ethical frameworks remain static, dangerous accountability and privacy gaps widen before harms can be contained. Continual reassessment keeps safeguards aligned with real-world impacts while still encouraging responsible innovation."
        },
        {
          "id": "A4.4.2-Q3",
          "type": "self_mark",
          "commandTerm": "To what extent",
          "marks": 6,
          "prompt": "**To what extent** do the societal benefits of integrating pervasive AI assistants into everyday life outweigh the associated risks to privacy and equity?",
          "hint": "Remember 'To what extent': weigh BOTH sides with concrete evidence (accessibility/productivity/health vs surveillance/digital divide/job shifts/energy) and explicitly state HOW FAR you agree!",
          "rubric": [
            "1-2 marks: Benefits \u2014 Major productivity gains, 24/7 personalized tutoring/healthcare triage, transformative accessibility tools (live captioning, vision aids) for people with disabilities.",
            "1-2 marks: Privacy & Equity Risks \u2014 Always-listening assistants harvest intimate behavioural data; subscription paywalls widen the digital divide; automation displaces routine jobs; energy/environmental strain.",
            "1-2 marks: Clear, nuanced 'to what extent' judgment \u2014 Benefits outweigh risks ONLY to a conditional/moderate extent: strong privacy-by-design (e.g., edge processing), affordable public access, and enforceable regulation are essential."
          ],
          "modelAnswer": "Pervasive AI assistants deliver substantial everyday benefits, including real-time accessibility support for users with visual or hearing impairments, faster administrative productivity, and broadened access to personalized tutoring and health guidance. However, deep daily integration carries steep costs: always-on assistants encourage pervasive data harvesting that threatens individual privacy, premium AI tiers risk widening socioeconomic equity gaps, routine white-collar roles face displacement, and large-scale inference increases energy demand. Overall, the benefits outweigh the risks only to a conditional extent\u2014specifically where strong safeguards such as local edge privacy, transparent data governance, and equitable public access are actively enforced so convenience does not come at the expense of fundamental rights."
        }
      ]
    }
  ]
};
