// Shrimpy CS — Unit B1: Computational Thinking (4 Official IBDP CS Topics, 12 Audited Exam Questions)
window.IBCS_UNITS['B1'] = {
  "unitId": "B1",
  "code": "B1",
  "title": "Computational Thinking",
  "guidingQuestion": "How can we apply a computational solution to a real-world problem?",
  "topics": [
    {
      "id": "B1.1.1",
      "subtopicGroup": "B1.1 Approaches to computational thinking",
      "level": "SL",
      "title": "Constructing a Problem Specification",
      "shortTitle": "Problem Specifications",
      "statement": "Construct a problem specification.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Jumping straight into code without a problem specification is like ordering steel girders before deciding whether you are building a footbridge, a tunnel, or a pergola. A problem specification anchors the whole project: it defines what is broken, what boundaries you cannot cross, what inputs and outputs look like, and how you will prove the solution works when you are finished.",
        "codeCompare": {
          "title": "Spec Rules & Boundary Checks in Code",
          "python": "def calculate_locker_fee(weight_kg, hours_held):\n    # Input & domain boundary checks from problem specification\n    if not isinstance(weight_kg, (int, float)) or weight_kg <= 0 or weight_kg > 20:\n        return None, \"Weight must be > 0 and <= 20 kg\"\n    if not isinstance(hours_held, int) or hours_held < 1 or hours_held > 72:\n        return None, \"Rental duration must be 1 to 72 hours\"\n\n    base = 2.00\n    extra = max(0, hours_held - 4) * 0.50\n    return round(base + extra, 2), \"OK\"\n\nfee, status = calculate_locker_fee(6.5, 7)\nprint(status, fee)",
          "java": "public static String calculateLockerFee(double weightKg, int hoursHeld) {\n    if (weightKg <= 0 || weightKg > 20) {\n        return \"Invalid weight\";\n    }\n    if (hoursHeld < 1 || hoursHeld > 72) {\n        return \"Invalid hours\";\n    }\n    double fee = 2.00 + Math.max(0, hoursHeld - 4) * 0.50;\n    return String.format(\"OK %.2f\", fee);\n}\n// Driver:\nSystem.out.println(calculateLockerFee(6.5, 7));",
          "note": "Every boundary guard (`<= 0`, `> 20`, `1..72`) comes directly from input specifications and constraints, while rounding and status messages support testable outputs."
        },
        "keyPoints": [
          "A problem specification can include a problem statement, constraints and limitations, objectives and goals, input specifications, output specifications, and evaluation criteria.",
          "A problem statement frames the real-world gap or inefficiency to address, while objectives and goals clarify what the system is aiming to achieve.",
          "Constraints and limitations set non-negotiable boundaries—such as budget, time, memory, hardware capacity, privacy rules, or response-time caps.",
          "Input and output specifications define valid types, formats, ranges, and expected outputs, while evaluation criteria establish objective, measurable checks for success."
        ],
        "examTip": "When asked to **Construct** a problem specification, write out specific, scenario-tailored items rather than vague labels. Make sure your evaluation criteria include measurable numbers or verifiable pass/fail conditions (e.g., '< 2s response' or '100% accuracy on valid edge cases').",
        "vocab": [
          {
            "term": "Problem Statement",
            "def": "A concise description of the real-world problem or operational gap that a computational solution is meant to address."
          },
          {
            "term": "Constraints & Limitations",
            "def": "Practical restrictions or boundaries—such as cost, time, memory, hardware limits, or legal/privacy rules—that constrain the design."
          },
          {
            "term": "Input Specification",
            "def": "A precise definition of data entering the system, including types, formats, sources, and valid ranges/boundaries."
          },
          {
            "term": "Output Specification",
            "def": "A precise definition of results produced by the system, including format, required fields, accuracy, and destination."
          },
          {
            "term": "Evaluation Criteria",
            "def": "Concrete, measurable benchmarks used after building a solution to verify whether it meets its goals."
          }
        ]
      },
      "simId": "B1.1.1",
      "experiments": [
        "Switch between the Bike-Share Check-In and Smart Parcel Locker scenarios and toggle each of the 5 specification components on and off.",
        "Remove **Evaluation Criteria** and compare how easy or hard it would be for two different testers to agree on whether the system passed.",
        "Check what happens to the **Edge-Case Guard** indicator when either Input Specification or Constraints & Limitations is left out."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Problem Statement vs. Evaluation Criteria",
            "back": "The problem statement defines what real-world issue needs solving; evaluation criteria define measurable conditions proving the solution works."
          },
          {
            "front": "Constraints & Limitations",
            "back": "Boundaries such as deadlines, budgets, RAM/storage limits, network reliability, or privacy policies that restrict design options."
          },
          {
            "front": "Input Specification",
            "back": "Specifies allowed data types, formats, and valid boundary values (such as positive numbers or valid IDs) entering the system."
          },
          {
            "front": "Output Specification",
            "back": "Specifies the exact format, content, and structure of information returned or displayed by the system."
          },
          {
            "front": "Measurable Evaluation Criterion",
            "back": "A testable check with clear numbers or conditions—for example, 'completes lookup in <= 1.5s' rather than 'fast'."
          }
        ],
        "sortIt": {
          "prompt": "Sort each statement into **Spec & Boundaries** (problem, constraints, inputs/outputs) or **Success & Testing** (goals & evaluation criteria):",
          "buckets": [
            "Spec & Boundaries",
            "Success & Testing"
          ],
          "cards": [
            {
              "text": "Accepts a student ID string and integer quiz score from 0 to 100",
              "bucket": "Spec & Boundaries"
            },
            {
              "text": "System must run on offline lab laptops with at most 4 GB RAM",
              "bucket": "Spec & Boundaries"
            },
            {
              "text": "100% of boundary scores (0, 50, 100) map to the exact grade band",
              "bucket": "Success & Testing"
            },
            {
              "text": "Teacher dashboard generates a class summary in under 2 seconds for 35 students",
              "bucket": "Success & Testing"
            }
          ]
        },
        "mythbuster": [
          {
            "statement": "Writing 'the app should be user-friendly and fast' is already a complete evaluation criterion.",
            "isTrue": false,
            "feedback": "Myth! 'User-friendly' and 'fast' are vague and subjective. Strong evaluation criteria specify measurable metrics, such as task completion time, error rates, or pass percentages."
          },
          {
            "statement": "Defining valid input ranges in a specification helps identify edge cases early.",
            "isTrue": true,
            "feedback": "True! Thinking through minimum, maximum, zero, and invalid inputs upfront prevents bugs and unhandled crashes later."
          },
          {
            "statement": "Constraints only refer to computer hardware specifications like CPU speed or disk size.",
            "isTrue": false,
            "feedback": "Myth! Constraints also include time limits, budget, legal/ethical rules, data privacy, and environment conditions."
          }
        ],
        "quickQA": [
          {
            "q": "A clinic appointment booking system rejects dates in the past and requires a 6-character booking code. Which specification element does this mainly illustrate?",
            "options": [
              "Input specification & constraints",
              "Evaluation criteria only",
              "Source code refactoring",
              "Hardware assembly"
            ],
            "answerIndex": 0,
            "explanation": "Defining valid formats and rejecting invalid/past dates reflects input specifications and system constraints/rules."
          },
          {
            "q": "Why should evaluation criteria be written before or alongside design rather than invented after coding?",
            "options": [
              "They give clear, objective benchmarks to test whether the finished system actually solves the problem",
              "They eliminate the need to handle invalid inputs",
              "They automatically optimize loop speed",
              "They replace the problem statement"
            ],
            "answerIndex": 0,
            "explanation": "Predefined, measurable evaluation criteria keep testing objective and tied directly to the problem's goals."
          }
        ]
      },
      "pythonLab": {
        "title": "Specification-Driven Locker & Boundary Validator",
        "code": "MAX_WEIGHT_KG = 20.0\nMAX_DIM_CM = 120.0\n\ndef validate_parcel(weight_kg, max_side_cm):\n    if weight_kg <= 0 or max_side_cm <= 0:\n        return (False, \"Invalid: weight and dimension must be positive\")\n    if weight_kg > MAX_WEIGHT_KG:\n        return (False, f\"Exceeds max weight {MAX_WEIGHT_KG} kg\")\n    if max_side_cm > MAX_DIM_CM:\n        return (False, f\"Exceeds max dimension {MAX_DIM_CM} cm\")\n    return (True, \"Eligible for standard locker\")\n\nsamples = [(2.4, 35), (20.0, 120.0), (20.1, 50), (5.0, 121), (0, 40)]\nfor w, d in samples:\n    ok, msg = validate_parcel(w, d)\n    print(f\"w={w}, d={d} -> ok={ok} | {msg}\")",
        "output": "w=2.4, d=35 -> ok=True | Eligible for standard locker\nw=20.0, d=120.0 -> ok=True | Eligible for standard locker\nw=20.1, d=50 -> ok=False | Exceeds max weight 20.0 kg\nw=5.0, d=121 -> ok=False | Exceeds max dimension 120 cm\nw=0, d=40 -> ok=False | Invalid: weight and dimension must be positive",
        "challenge": "Add a boundary test case with negative dimension (-5) and verify the exact rejection message returned."
      },
      "examQuestions": [
        {
          "id": "B1.1.1-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A school library wants a system to track overdue books and send weekly reminders.\n\nWhich entry best represents an **input specification** for this system?",
          "options": [
            "A valid book ISBN (10 or 13 digits) and an integer loan period in days (> 0)",
            "Overdue notices must be sent within 5 minutes of midnight",
            "Librarians can view overdue titles sorted alphabetically",
            "The system should be easy to use for all students"
          ],
          "answerIndex": 0,
          "explanation": "An input specification describes the data entering the system, including expected formats and valid values (such as valid ISBNs and positive day counts)."
        },
        {
          "id": "B1.1.1-Q2",
          "type": "self_mark",
          "commandTerm": "Construct",
          "marks": 4,
          "prompt": "A local bike-share scheme plans a mobile check-in app for 400 bikes across 12 stations.\n\n**Construct** a problem specification for this system, including its problem statement, key constraints, input/output specifications, and measurable evaluation criteria.",
          "hint": "Give specific details for each part rather than generic one-word labels.",
          "rubric": [
            "States a clear problem statement describing the bike-share check-in need across stations.",
            "Identifies realistic constraints/limitations (e.g., offline/weak mobile signal at stations, battery/response limits).",
            "Specifies concrete inputs (e.g., bike ID, station ID, user credentials) and outputs (e.g., unlock confirmation/error, updated availability).",
            "Provides measurable evaluation criteria (e.g., unlock confirmed within 3 seconds, 100% accurate bike status across test cases)."
          ],
          "modelAnswer": "**Problem Statement:** Riders currently lack a fast, reliable way to check out and return shared bikes across 12 stations without manual sign-in delays.\n**Constraints & Limitations:** Stations may experience weak cellular signal, and the app must operate within tight battery and response-time limits.\n**Input Specification:** User ID/passcode, bike QR/ID code, and station ID (plus return confirmation).\n**Output Specification:** Unlock approval or rejection reason, rental receipt/duration, and updated station bike availability count.\n**Evaluation Criteria:** Successful check-out/return completes in under 3 seconds during normal network conditions, rejects invalid or already-rented bike IDs cleanly, and matches physical station counts in 100% of test scenarios."
        },
        {
          "id": "B1.1.1-Q3",
          "type": "self_mark",
          "commandTerm": "Outline",
          "marks": 2,
          "prompt": "**Outline** why defining measurable evaluation criteria in a problem specification helps a development team during testing.",
          "hint": "Link measurable criteria to objective pass/fail checking and alignment with goals.",
          "rubric": [
            "States that measurable criteria give objective, unambiguous pass/fail standards rather than vague opinions.",
            "Links this to verifying whether the solution meets its goals or identifying specific gaps needing adjustment."
          ],
          "modelAnswer": "Measurable evaluation criteria give testers objective, unambiguous benchmarks (such as a specific response time or exact calculation accuracy) rather than subjective impressions. This makes it clear when a test passes or fails and shows exactly what must be adjusted if a requirement is not met."
        }
      ]
    },
    {
      "id": "B1.1.2",
      "subtopicGroup": "B1.1 Approaches to computational thinking",
      "level": "SL",
      "title": "Fundamental Concepts of Computational Thinking",
      "shortTitle": "4 Core CT Concepts",
      "statement": "Describe the fundamental concepts of computational thinking.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "A complex problem feels overwhelming when you try to hold all of it at once. Computational thinking gives you four complementary ways to reshape it: **decomposition** splits a big problem into smaller parts, **pattern recognition** spots shared rules or recurring trends across cases, **abstraction** filters out irrelevant detail so you focus on what matters for the task, and **algorithmic design** lays out an ordered step-by-step recipe to solve it.",
        "codeCompare": {
          "title": "Abstraction & Decomposed Functions in Code",
          "python": "# Abstraction: keep only item price & quantity; ignore brand/color\ndef line_total(price, qty):\n    return price * qty\n\ndef order_total(lines):\n    total = 0.0\n    for _, price, qty in lines:\n        total += line_total(price, qty)\n    return round(total, 2)\n\nitems = [(\"Notebook\", 3.50, 2), (\"Pen\", 1.25, 4)]\nprint(order_total(items))",
          "java": "public static double orderTotal(double[] prices, int[] qtys) {\n    double total = 0.0;\n    for (int i = 0; i < prices.length; i++) {\n        total += prices[i] * qtys[i];\n    }\n    return total;\n}\n// Driver:\nSystem.out.println(orderTotal(new double[]{3.50, 1.25}, new int[]{2, 4}));",
          "note": "Splitting line calculation from order aggregation shows decomposition, while dropping non-pricing attributes shows abstraction."
        },
        "keyPoints": [
          "**Decomposition** breaks a complex problem into smaller, more manageable sub-problems that are easier to understand, test, and solve.",
          "**Pattern recognition** identifies similarities, recurring structures, or trends within a problem or across related problems.",
          "**Abstraction** focuses on essential features and relevant information while hiding or omitting unnecessary details.",
          "**Algorithmic design** develops a clear, step-by-step set of instructions or rules to solve a problem consistently."
        ],
        "examTip": "When asked to **Describe** each of the four fundamental CT concepts, give a clear explanation of *what the concept means* plus a *concrete example*. Be careful not to mix up **abstraction** (removing irrelevant detail / focusing on essentials) with **decomposition** (splitting into sub-problems).",
        "vocab": [
          {
            "term": "Decomposition",
            "def": "Breaking a complex problem or system into smaller, manageable sub-problems or components."
          },
          {
            "term": "Pattern Recognition",
            "def": "Identifying similarities, recurring elements, or trends within a problem or across cases."
          },
          {
            "term": "Abstraction",
            "def": "Focusing on essential features and relevant details while hiding or removing irrelevant information."
          },
          {
            "term": "Algorithmic Design",
            "def": "Formulating a precise, step-by-step sequence of instructions or rules to solve a problem."
          }
        ]
      },
      "simId": "B1.1.2",
      "experiments": [
        "Switch between the **Campus Cafeteria Queue** and **Smart Bus Timetable** scenarios and step through all 4 CT lenses.",
        "Compare the **Abstraction** card against the **Decomposition** card for the same scenario to see how hiding detail differs from splitting into sub-parts.",
        "Inspect the **Algorithmic Design** step sequence and trace how inputs move toward the output."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Decomposition",
            "back": "Splitting a complex problem into smaller, manageable sub-problems so each part can be tackled more easily."
          },
          {
            "front": "Pattern Recognition",
            "back": "Spotting similarities, shared rules, or recurring trends across problems or data sets."
          },
          {
            "front": "Abstraction",
            "back": "Filtering out irrelevant detail to highlight essential features relevant to solving the problem."
          },
          {
            "front": "Algorithmic Design",
            "back": "Creating a clear, ordered step-by-step sequence of instructions or rules to reach a solution."
          }
        ],
        "cloze": {
          "prompt": "Complete the summary of the four fundamental computational thinking concepts:",
          "segments": [
            "To tackle a large task, ",
            " splits it into smaller sub-problems. Next, ",
            " spots recurring rules or similarities across cases, while ",
            " hides unnecessary detail to keep essential features. Finally, ",
            " defines a clear step-by-step procedure."
          ],
          "answers": [
            "decomposition",
            "pattern recognition",
            "abstraction",
            "algorithmic design"
          ],
          "bank": [
            "decomposition",
            "pattern recognition",
            "abstraction",
            "algorithmic design",
            "compilation"
          ]
        },
        "matcher": {
          "prompt": "Match each computational thinking concept to its core role:",
          "pairs": [
            {
              "term": "Decomposition",
              "def": "Dividing a complex system into smaller sub-problems"
            },
            {
              "term": "Pattern Recognition",
              "def": "Finding recurring trends or shared rules across problems/data"
            },
            {
              "term": "Abstraction",
              "def": "Ignoring irrelevant details to focus on essential properties"
            },
            {
              "term": "Algorithmic Design",
              "def": "Specifying an ordered sequence of steps to reach an output"
            }
          ]
        },
        "quickQA": [
          {
            "q": "A metro map shows stations and line transfers without showing individual shopfronts or pavement cracks. Which CT concept is primarily demonstrated?",
            "options": [
              "Abstraction",
              "Pattern recognition",
              "Decomposition",
              "Algorithmic design"
            ],
            "answerIndex": 0,
            "explanation": "Omitting low-level physical details in favour of essential route connections is abstraction."
          },
          {
            "q": "Noticing that weekday traffic peaks at the same morning and evening windows across multiple weeks is an example of:",
            "options": [
              "Pattern recognition",
              "Decomposition",
              "Abstraction",
              "Algorithmic design"
            ],
            "answerIndex": 0,
            "explanation": "Identifying a recurring trend over time is pattern recognition."
          }
        ]
      },
      "pythonLab": {
        "title": "Decomposing & Abstracting Shift Pay Calculation",
        "code": "def base_pay(hours, rate):\n    return hours * rate\n\ndef overtime_bonus(hours, rate):\n    # Pattern: extra pay only applies to hours above the 40-hour threshold\n    extra_hours = max(0.0, hours - 40.0)\n    return extra_hours * rate * 0.5\n\ndef weekly_pay(hours, rate):\n    # Algorithmic design: combine base and overtime steps cleanly\n    return round(base_pay(hours, rate) + overtime_bonus(hours, rate), 2)\n\nfor h, r in [(36, 16.0), (40, 16.0), (44, 16.0)]:\n    print(f\"hours={h}, rate={r} -> weekly_pay={weekly_pay(h, r)}\")",
        "output": "hours=36, rate=16.0 -> weekly_pay=576.0\nhours=40, rate=16.0 -> weekly_pay=640.0\nhours=44, rate=16.0 -> weekly_pay=672.0",
        "challenge": "Test `hours=42, rate=20.0` and verify both `base_pay` (800.0) and `overtime_bonus` (20.0) by hand before running."
      },
      "examQuestions": [
        {
          "id": "B1.1.2-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A software team splits an online store system into separate sub-problems: inventory lookup, payment processing, and order confirmation.\n\nWhich computational thinking concept does this most directly demonstrate?",
          "options": [
            "Decomposition",
            "Abstraction",
            "Pattern recognition",
            "Algorithmic design"
          ],
          "answerIndex": 0,
          "explanation": "Breaking a large system into smaller sub-problems or components is decomposition."
        },
        {
          "id": "B1.1.2-Q2",
          "type": "self_mark",
          "commandTerm": "Describe",
          "marks": 4,
          "prompt": "**Describe** **abstraction** and **pattern recognition** as fundamental concepts of computational thinking, using a brief example for each.",
          "hint": "Give a clear account of each concept and include a concrete example for both.",
          "rubric": [
            "Describes abstraction as focusing on essential features while removing/hiding irrelevant details.",
            "Provides a relevant example of abstraction.",
            "Describes pattern recognition as identifying similarities, recurring elements, or trends.",
            "Provides a relevant example of pattern recognition."
          ],
          "modelAnswer": "**Abstraction** involves focusing on essential features and high-level ideas while removing or hiding irrelevant details so a problem is easier to model. For example, a bus-route planner represents stops and travel times rather than every sign or tree along the road.\n**Pattern recognition** involves identifying similarities, shared rules, or recurring patterns within a problem or data set. For example, noticing that several student grade-report tasks follow the same validation and average-calculation rule allows reuse of the same logic."
        },
        {
          "id": "B1.1.2-Q3",
          "type": "self_mark",
          "commandTerm": "Outline",
          "marks": 2,
          "prompt": "**Outline** the role of **algorithmic design** after a problem has been decomposed and abstracted.",
          "hint": "Focus on turning the framed sub-problem into ordered, repeatable steps.",
          "rubric": [
            "States that algorithmic design creates a step-by-step sequence of instructions or rules.",
            "Shows how those steps solve the defined problem/sub-problem reliably."
          ],
          "modelAnswer": "Algorithmic design turns a well-defined problem or sub-problem into a clear, ordered sequence of steps or rules. Following these structured steps consistently produces the required output from given inputs."
        }
      ]
    },
    {
      "id": "B1.1.3",
      "subtopicGroup": "B1.1 Approaches to computational thinking",
      "level": "SL",
      "title": "Applying Computational Thinking Across CS Domains",
      "shortTitle": "CT Across CS Domains",
      "statement": "Explain how applying computational thinking to fundamental concepts is used to approach and solve problems in computer science.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Computational thinking is not confined to writing loops in Python or Java—it is a transferable problem-solving toolkit you use across computer science, often *before* or *without* writing code. Whether you are structuring database entities, investigating suspicious network traffic, cleaning sensor data for analysis/machine learning, or organizing a software system, applying CT concepts clarifies what matters and guides systematic problem solving.",
        "codeCompare": {
          "title": "Pattern & Rule Check on Security / Data Logs",
          "python": "def flag_repeated_failures(events, min_fails=3):\n    counts = {}\n    for src_ip, status in events:\n        if status == \"FAIL\":\n            counts[src_ip] = counts.get(src_ip, 0) + 1\n    return [ip for ip, c in counts.items() if c >= min_fails]\n\nlog_entries = [\n    (\"10.0.1.4\", \"FAIL\"), (\"10.0.1.9\", \"OK\"),\n    (\"10.0.1.4\", \"FAIL\"), (\"10.0.1.4\", \"FAIL\")\n]\nprint(flag_repeated_failures(log_entries))",
          "java": "public static void printHighFailureIp(String[] ips, String[] statuses, int minFails) {\n    for (int i = 0; i < ips.length; i++) {\n        int fails = 0;\n        for (int j = 0; j < ips.length; j++) {\n            if (ips[j].equals(ips[i]) && statuses[j].equals(\"FAIL\")) {\n                fails++;\n            }\n        }\n        if (fails >= minFails) {\n            System.out.println(ips[i]);\n            break;\n        }\n    }\n}\n// Driver:\nprintHighFailureIp(new String[]{\"10.0.1.4\", \"10.0.1.4\", \"10.0.1.4\"}, new String[]{\"FAIL\", \"FAIL\", \"FAIL\"}, 3);",
          "note": "Abstracting log entries down to source and failure status lets pattern recognition spot repeated failure bursts before full alert tooling is built."
        },
        "keyPoints": [
          "Computational thinking does not necessarily involve programming—it provides general problem-solving concepts usable across computer science.",
          "Key contexts include software development, data analysis, machine learning, database design, and network security.",
          "In database design and data/ML workflows, decomposition and abstraction help structure entities, clean relevant attributes, and spot recurring patterns or anomalies.",
          "In network security and software engineering, pattern recognition and step-by-step rules help detect unusual traffic behaviour, structure components, and evaluate solutions systematically."
        ],
        "examTip": "When asked to **Explain** how CT is used in a CS domain, don't just list CT terms—connect each concept to *how* it helps solve a specific problem in that domain (for example, how abstraction and pattern recognition help detect suspicious network traffic or organize data).",
        "vocab": [
          {
            "term": "Domain Context",
            "def": "A specific computer science area—such as database design, network security, data analysis, machine learning, or software development."
          },
          {
            "term": "Non-Programming CT",
            "def": "Using decomposition, pattern recognition, abstraction, and algorithmic reasoning in planning, analysis, or design without necessarily writing code."
          },
          {
            "term": "Traffic / Data Pattern",
            "def": "A recurring structure, trend, or anomaly in network events or datasets used to inform rules or models."
          }
        ]
      },
      "simId": "B1.1.3",
      "experiments": [
        "Compare the **Network Security**, **Database Design**, and **Data Analysis & ML** tabs in the Cross-Domain CT Case Explorer.",
        "Read the **No-Code First** note for each domain and see how framing the problem with CT comes before choosing tools or writing full code.",
        "Contrast how **Pattern Recognition** is used in network security (spotting repeated failures/anomalies) versus data analysis/ML (spotting recurring cycles/trends)."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Does computational thinking require programming?",
            "back": "No. Computational thinking is a problem-solving toolkit that can be applied before or without coding across many CS areas."
          },
          {
            "front": "CT in Network Security",
            "back": "Abstracting relevant log/traffic fields and recognizing recurring or anomalous patterns to spot suspicious activity."
          },
          {
            "front": "CT in Database Design",
            "back": "Decomposing data into separate entities/tables and abstracting essential attributes to reduce redundancy and inconsistency."
          },
          {
            "front": "CT in Data Analysis & Machine Learning",
            "back": "Abstracting relevant features, recognizing patterns or trends in data, and defining repeatable processing and evaluation steps."
          }
        ],
        "sortIt": {
          "prompt": "Match each scenario to the CS domain where that CT application fits best:",
          "buckets": [
            "Network Security",
            "Database & Data Systems"
          ],
          "cards": [
            {
              "text": "Spotting repeated failed login bursts from the same source IP",
              "bucket": "Network Security"
            },
            {
              "text": "Separating customer details, orders, and line items into distinct entities",
              "bucket": "Database & Data Systems"
            },
            {
              "text": "Flagging unusual spike patterns in outbound connection requests",
              "bucket": "Network Security"
            },
            {
              "text": "Abstracting sensor readings into structured fields for trend analysis",
              "bucket": "Database & Data Systems"
            }
          ]
        },
        "mythbuster": [
          {
            "statement": "Computational thinking only matters when writing a Python or Java program.",
            "isTrue": false,
            "feedback": "Myth! Computational thinking is a general problem-solving toolkit used in system planning, database design, security analysis, and evaluation even without coding."
          },
          {
            "statement": "Pattern recognition can help identify recurring or unusual behaviour in network traffic.",
            "isTrue": true,
            "feedback": "True! Recognizing normal versus unusual patterns in traffic or logs is a key way CT supports network security and analysis."
          }
        ],
        "quickQA": [
          {
            "q": "Why is computational thinking described as a 'toolkit' rather than just a programming language?",
            "options": [
              "Its concepts help structure and solve problems across many CS areas, even before or without writing code",
              "It only works on command-line compilers",
              "It replaces all data structures",
              "It removes the need to define goals"
            ],
            "answerIndex": 0,
            "explanation": "CT provides general analytical and design steps applicable across software engineering, databases, networks, data analysis, and ML."
          }
        ]
      },
      "pythonLab": {
        "title": "Domain Pattern Check: Detecting Burst Requests",
        "code": "def detect_bursts(timestamps_sec, window_sec=10, threshold=3):\n    alerts = []\n    for i in range(len(timestamps_sec)):\n        count = 0\n        for j in range(i, len(timestamps_sec)):\n            if timestamps_sec[j] - timestamps_sec[i] <= window_sec:\n                count += 1\n        if count >= threshold and timestamps_sec[i] not in alerts:\n            alerts.append(timestamps_sec[i])\n    return alerts\n\nprint(detect_bursts([1, 4, 8, 25, 27, 29, 31]))",
        "output": "[1, 25, 27]",
        "challenge": "Change `threshold` to `4` and trace which burst start timestamps are flagged."
      },
      "examQuestions": [
        {
          "id": "B1.1.3-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A network administrator analyses connection logs to spot repeated failed authentication attempts occurring within a few seconds.\n\nWhich CT concept is primarily being used to spot that recurring behaviour?",
          "options": [
            "Pattern recognition",
            "File compression",
            "Logic gate simplification",
            "Memory fragmentation"
          ],
          "answerIndex": 0,
          "explanation": "Spotting recurring sequences or bursts in log data is pattern recognition."
        },
        {
          "id": "B1.1.3-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 4,
          "prompt": "**Explain** how applying computational thinking concepts helps solve a problem in **database design** or **network security** without starting immediately with full code.",
          "hint": "Choose one domain, name specific CT concepts, and explain why each helps solve the domain problem.",
          "rubric": [
            "Selects a valid CS domain (e.g., database design or network security) and states a clear problem.",
            "Explains how specific CT concepts (such as decomposition, abstraction, or pattern recognition) apply to that domain.",
            "Shows why applying these concepts before coding leads to a clearer, more effective solution."
          ],
          "modelAnswer": "In **network security**, a team may need to detect unusual login or traffic activity. Using **abstraction**, they focus on key fields (such as timestamp, source address, and failure status) rather than full payload bytes. Using **pattern recognition**, they identify repeated failure sequences or unusual traffic spikes that indicate suspicious activity. Working through these concepts first clarifies what data to monitor and what detection rules to design before building full monitoring tools."
        },
        {
          "id": "B1.1.3-Q3",
          "type": "self_mark",
          "commandTerm": "Outline",
          "marks": 2,
          "prompt": "**Outline** why computational thinking is useful in software development beyond writing code.",
          "hint": "Mention planning/structuring or problem framing/evaluation.",
          "rubric": [
            "States that CT helps define, decompose, or model problems before coding begins.",
            "Mentions a practical benefit such as fewer design mistakes, clearer structure, or systematic evaluation."
          ],
          "modelAnswer": "Computational thinking helps developers break a problem into clear parts, define requirements, and model logic before writing code. This reduces rework and makes it easier to test and evaluate whether the solution works."
        }
      ]
    },
    {
      "id": "B1.1.4",
      "subtopicGroup": "B1.1 Approaches to computational thinking",
      "level": "SL",
      "title": "Tracing Flowcharts & Tracking Variable State",
      "shortTitle": "Flowcharts & Variable State",
      "statement": "Trace flowcharts for a range of programming algorithms.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "A flowchart shows the exact control path through an algorithm using standard symbols: **Start/End** (rounded terminator), **Input/Output** (parallelogram), **Process** (rectangle for assignments/operations), **Decision** (diamond branching on `True`/`False`), **Flowline** (directed arrows), and **Connector** (small circle/link for clean joins). Tracing means stepping one node at a time along the arrows, updating variable values only when a process box runs, and recording exact outputs.",
        "codeCompare": {
          "title": "Flowchart Loop & Branching Logic in Code",
          "python": "total = 0\nfor x in [3, 6, 2, 8]:\n    if x >= 5:\n        total += x\nprint(total)",
          "java": "int total = 0;\nint[] nums = {3, 6, 2, 8};\nfor (int x : nums) {\n    if (x >= 5) {\n        total += x;\n    }\n}\nSystem.out.println(total);",
          "note": "Each decision diamond works like a condition check (`x >= 5`) that chooses which branch to take and whether to update `total`."
        },
        "keyPoints": [
          "Standard flowchart symbols include **Start/End**, **Input/Output**, **Process**, **Decision**, **Flowline**, and **Connector**.",
          "**Decision** diamonds split execution into branches (such as `True`/`Yes` and `False`/`No`) based on a condition.",
          "**Connectors** join distant or split flow paths cleanly without crossing flowlines or cluttering the diagram.",
          "When tracing loops, track every variable at each step and check the exact loop exit condition so you don't miss the final update or output."
        ],
        "examTip": "When asked to **Trace** a flowchart, follow the exact flowlines and `True`/`False` branches rather than guessing. Write down variable values cleanly as they change and only record output when an output step is reached.",
        "vocab": [
          {
            "term": "Start / End Symbol",
            "def": "Terminator shape indicating where an algorithm begins or ends."
          },
          {
            "term": "Process Symbol",
            "def": "Rectangular shape representing an operation, calculation, or variable assignment."
          },
          {
            "term": "Decision Symbol",
            "def": "Diamond shape that tests a condition and directs control flow down different branches."
          },
          {
            "term": "Connector Symbol",
            "def": "Symbol used to link flow paths cleanly across diagram sections or pages without tangled flowlines."
          },
          {
            "term": "Trace Table / State",
            "def": "A step-by-step record of variable values, conditions, and outputs as an algorithm executes."
          }
        ]
      },
      "simId": "B1.1.4",
      "experiments": [
        "Inspect the **Visual Flowchart Diagram** above the step cards and notice how each node shape maps to **Start/End**, **Decision**, **Process**, **Connector**, and **Input/Output**.",
        "Click **Step ->** through **Pass Count Filter** and watch both the highlighted flowchart node and the variable state boxes update.",
        "Switch to **Conditional Discount** and trace which branch (`True` vs. `False`) runs for each input/item before the final output."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Rounded oval / pill terminator shape (e.g., [ Start ] or [ End ])",
            "back": "Start / End symbol — marks the entry point where an algorithm begins or the termination point where it finishes."
          },
          {
            "front": "Rectangular box shape (e.g., [ total = total + x ])",
            "back": "Process / Operation symbol — represents a calculation, assignment, or data operation that updates state."
          },
          {
            "front": "Diamond shape with branching paths (e.g., < x >= 50? > with Yes/True & No/False arrows)",
            "back": "Decision symbol — tests a condition and routes flow along alternative branches depending on True or False."
          },
          {
            "front": "Slanted parallelogram shape (e.g., / Read score / or / Print total /)",
            "back": "Input / Output symbol — represents reading data into the algorithm or outputting/displaying results."
          },
          {
            "front": "Small circular or labeled link symbol (e.g., ( A ) joining distant or split paths)",
            "back": "Connector symbol — joins flow paths cleanly without crossing flowlines or drawing long tangled arrows."
          }
        ],
        "sequencer": {
          "prompt": "Order the steps for tracing a conditional loop flowchart accurately:",
          "steps": [
            "Start at the Start symbol and initialize variables to their starting values",
            "Follow the flowline into the loop or decision condition and evaluate True or False",
            "Follow the matching branch and update tracked variables in any Process box",
            "Return via the loop flowline, re-check the condition, and output results when exit occurs"
          ]
        },
        "matcher": {
          "prompt": "Match each standard flowchart element to its purpose:",
          "pairs": [
            {
              "term": "Start / End",
              "def": "Indicates where execution begins or finishes"
            },
            {
              "term": "Input / Output",
              "def": "Represents reading data in or displaying/writing results out"
            },
            {
              "term": "Decision",
              "def": "Branches flow based on whether a condition holds"
            },
            {
              "term": "Connector",
              "def": "Links separated flow paths cleanly to keep the diagram readable"
            }
          ]
        },
        "quickQA": [
          {
            "q": "Which flowchart symbol is used to test a condition and route flow down different branches?",
            "options": [
              "Decision",
              "Start/End",
              "Connector",
              "Output"
            ],
            "answerIndex": 0,
            "explanation": "A Decision symbol evaluates a condition and directs control along the corresponding branch."
          },
          {
            "q": "What is the purpose of a Connector symbol in a flowchart?",
            "options": [
              "To link flow paths cleanly without crossing lines or creating messy long arrows",
              "To perform floating-point multiplication",
              "To declare a constant string",
              "To terminate the operating system"
            ],
            "answerIndex": 0,
            "explanation": "Connectors keep flowcharts tidy and readable when linking distant or split paths."
          }
        ]
      },
      "pythonLab": {
        "title": "Step-by-Step Trace Helper for Flowchart Loops",
        "code": "def trace_even_sum(values):\n    total = 0\n    count = 0\n    for v in values:\n        if v % 2 == 0:\n            total += v\n            count += 1\n        print(f\"v={v} -> total={total}, count={count}\")\n    return total\n\nfinal_total = trace_even_sum([2, 5, 8, 3, 4])\nprint(\"Final total:\", final_total)",
        "output": "v=2 -> total=2, count=1\nv=5 -> total=2, count=1\nv=8 -> total=10, count=2\nv=3 -> total=10, count=2\nv=4 -> total=14, count=3\nFinal total: 14",
        "challenge": "Change the condition to `v % 2 == 1` and trace what `total` and `count` equal at the end."
      },
      "examQuestions": [
        {
          "id": "B1.1.4-Q1",
          "type": "auto_number",
          "commandTerm": "Trace",
          "marks": 2,
          "prompt": "Trace the following algorithm step by step and enter the final integer value of `ans` printed:\n\n```python\nans = 10\nitems = [4, 7, 2, 9, 5]\nfor n in items:\n    if n > 5:\n        ans = ans - 2\n    else:\n        ans = ans + 1\nprint(ans)\n```",
          "expected": 9,
          "tolerance": 0.01,
          "working": "Start: ans = 10. n=4 (<=5): ans = 11. n=7 (>5): ans = 9. n=2 (<=5): ans = 10. n=9 (>5): ans = 8. n=5 (<=5): ans = 9. Final value printed = 9."
        },
        {
          "id": "B1.1.4-Q2",
          "type": "self_mark",
          "commandTerm": "Identify",
          "marks": 2,
          "prompt": "**Identify** two standard flowchart symbols and state the role of each in representing an algorithm.",
          "hint": "Name two standard symbols (such as Decision, Process, Input/Output, Connector, or Start/End) and state what each does.",
          "rubric": [
            "Identifies a first standard flowchart symbol and states its role accurately.",
            "Identifies a second standard flowchart symbol and states its role accurately."
          ],
          "modelAnswer": "1. **Decision** symbol: evaluates a condition and directs control flow along different paths depending on the result.\n2. **Process** symbol: represents an operation or calculation that updates data or variable values."
        },
        {
          "id": "B1.1.4-Q3",
          "type": "self_mark",
          "commandTerm": "Trace",
          "marks": 3,
          "prompt": "**Trace** the variable `balance` and `step` across the loop below, showing their values after each iteration and the final output:\n\n```python\nbalance = 50\nfor step in [1, 2, 3]:\n    if step == 2:\n        balance = balance + 25\n    else:\n        balance = balance - 10\nprint(balance)\n```",
          "hint": "Show each iteration (`step = 1`, `2`, `3`) clearly and state the final printed value (`55`).",
          "rubric": [
            "Accurately traces `step = 1` (`balance` = 40) and `step = 2` (`balance` = 65).",
            "Accurately traces `step = 3` (`balance` = 55) and states the final printed output `55`."
          ],
          "modelAnswer": "Initial: `balance = 50`\n- `step = 1` (`step != 2`): `balance = 50 - 10 = 40`\n- `step = 2` (`step == 2`): `balance = 40 + 25 = 65`\n- `step = 3` (`step != 2`): `balance = 65 - 10 = 55`\nFinal output printed: `55`."
        }
      ]
    }
  ]
};
