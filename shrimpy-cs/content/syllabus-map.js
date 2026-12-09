// Shrimpy CS — IBDP Computer Science Course Map & Assessment Model
window.IBCS_SYLLABUS = {
  "brand": {
    "name": "Shrimpy CS",
    "programme": "IBDP Computer Science",
    "tagline": "Small crustacean. Big computational thinking.",
    "ranks": [
      {
        "minXp": 0,
        "title": "Tiny Krill",
        "icon": "&#129424;"
      },
      {
        "minXp": 120,
        "title": "Curious Prawn",
        "icon": "&#127754;"
      },
      {
        "minXp": 300,
        "title": "Reef Coder",
        "icon": "&#128187;"
      },
      {
        "minXp": 600,
        "title": "Coral Architect",
        "icon": "&#129504;"
      },
      {
        "minXp": 1000,
        "title": "Grand Mantis Shrimp",
        "icon": "&#128081;"
      }
    ]
  },
  "assessment": {
    "slTotalHours": 150,
    "hlTotalHours": 240,
    "sl": [
      {
        "component": "Paper 1 (External)",
        "covers": "Theme A: Concepts of CS (38 marks) + Pre-released Case Study (12 marks)",
        "duration": "1 h 15 min",
        "marks": 50,
        "weight": 35,
        "color": "#ea580c"
      },
      {
        "component": "Paper 2 (External)",
        "covers": "Theme B: Computational Thinking & Problem-Solving (Python or Java) + SQL",
        "duration": "1 h 15 min",
        "marks": 50,
        "weight": 35,
        "color": "#0d9488"
      },
      {
        "component": "Internal Assessment",
        "covers": "The Computational Solution (Product + <=2,000-word report + <=5-min video)",
        "duration": "35 hours",
        "marks": 30,
        "weight": 30,
        "color": "#334155"
      }
    ],
    "hl": [
      {
        "component": "Paper 1 (External)",
        "covers": "Theme A: Concepts of CS (56 marks) + Pre-released Case Study (24 marks)",
        "duration": "2 h 00 min",
        "marks": 80,
        "weight": 40,
        "color": "#ea580c"
      },
      {
        "component": "Paper 2 (External)",
        "covers": "Theme B: Computational Thinking, Programming, HL OOP & ADTs (Python or Java)",
        "duration": "2 h 00 min",
        "marks": 80,
        "weight": 40,
        "color": "#0d9488"
      },
      {
        "component": "Internal Assessment",
        "covers": "The Computational Solution (Product + <=2,000-word report + <=5-min video)",
        "duration": "35 hours",
        "marks": 30,
        "weight": 20,
        "color": "#334155"
      }
    ],
    "iaCriteria": [
      {
        "code": "Criterion A",
        "name": "Problem Specification",
        "marks": 4,
        "desc": "Real-world problem scenario, computational context, and measurable success criteria."
      },
      {
        "code": "Criterion B",
        "name": "Planning",
        "marks": 4,
        "desc": "Problem decomposition and structured development plan tied to success criteria."
      },
      {
        "code": "Criterion C",
        "name": "System Overview",
        "marks": 6,
        "desc": "System architecture/UI model, component algorithms, and systematic testing strategy."
      },
      {
        "code": "Criterion D",
        "name": "Development",
        "marks": 12,
        "desc": "Working software product, algorithmic craftsmanship, code explanations, and <=5-minute testing video."
      },
      {
        "code": "Criterion E",
        "name": "Evaluation",
        "marks": 4,
        "desc": "Appraisal against success criteria and grounded recommendations for future improvement."
      }
    ],
    "hoursBreakdown": [
      {
        "area": "A1 Computer Fundamentals",
        "sl": 11,
        "hl": 18
      },
      {
        "area": "A2 Networks",
        "sl": 11,
        "hl": 18
      },
      {
        "area": "A3 Databases",
        "sl": 11,
        "hl": 18
      },
      {
        "area": "A4 Machine Learning",
        "sl": 5,
        "hl": 18
      },
      {
        "area": "B1 Computational Thinking",
        "sl": 5,
        "hl": 5
      },
      {
        "area": "B2 Programming (Python / Java)",
        "sl": 40,
        "hl": 42
      },
      {
        "area": "B3 Object-Oriented Programming",
        "sl": 7,
        "hl": 23
      },
      {
        "area": "B4 Abstract Data Types (HL Only)",
        "sl": 0,
        "hl": 23
      },
      {
        "area": "Pre-Released Case Study",
        "sl": 15,
        "hl": 30
      },
      {
        "area": "Internal Assessment (Computational Solution)",
        "sl": 35,
        "hl": 35
      },
      {
        "area": "Collaborative Sciences Project",
        "sl": 10,
        "hl": 10
      }
    ]
  },
  "themes": [
    {
      "id": "theme-a",
      "title": "Theme A: Concepts of Computer Science",
      "units": [
        {
          "id": "A1",
          "code": "A1",
          "title": "Computer Fundamentals",
          "hours": "SL 11h / HL 18h",
          "status": "blueprint",
          "guidingQuestion": "How do hardware architecture, binary representation, and operating systems work together to execute programs?",
          "plannedSubtopics": [
            {
              "code": "A1.1",
              "name": "Computer hardware and operation (CPU, GPU, FDE cycle, pipelining, memory, cloud SaaS/PaaS/IaaS)"
            },
            {
              "code": "A1.2",
              "name": "Data representation and computer logic (Binary, Hex, Logic Gates, Truth Tables)"
            },
            {
              "code": "A1.3",
              "name": "Operating systems and control systems (Scheduling, Polling vs. Interrupts, Multitasking)"
            },
            {
              "code": "A1.4",
              "name": "Translation (HL only: Compilers, Interpreters, JIT, Bytecode)"
            }
          ],
          "plannedLabs": [
            "Fetch-Decode-Execute & Pipeline Stepper",
            "Logic Gate & Truth Table Sandbox",
            "A1 Arcade: Binary & Hex Blitz Game"
          ]
        },
        {
          "id": "A2",
          "code": "A2",
          "title": "Networks",
          "hours": "SL 11h / HL 18h",
          "status": "blueprint",
          "guidingQuestion": "How do protocols, network architectures, and security controls enable reliable global communication?",
          "plannedSubtopics": [
            {
              "code": "A2.1",
              "name": "Network fundamentals (Characteristics, Devices, Protocols, TCP/IP Model)"
            },
            {
              "code": "A2.2",
              "name": "Network architecture (Topologies, Servers, Client-Server vs. P2P, Segmentation)"
            },
            {
              "code": "A2.3",
              "name": "Data transmissions (IP Addressing, Media, Packet Switching, Static vs. Dynamic Routing)"
            },
            {
              "code": "A2.4",
              "name": "Network security (Firewalls, Vulnerabilities, Countermeasures, Encryption & Certificates)"
            }
          ],
          "plannedLabs": [
            "Packet Switching & Reassembly Simulator",
            "Firewall Rule Tester",
            "A2 Arcade: Protocol & Port Speed-Run"
          ]
        },
        {
          "id": "A3",
          "code": "A3",
          "title": "Databases",
          "hours": "SL 11h / HL 18h",
          "status": "blueprint",
          "guidingQuestion": "How can structured data be modelled, normalized, and queried to preserve integrity at scale?",
          "plannedSubtopics": [
            {
              "code": "A3.1",
              "name": "Database fundamentals (Relational Model, Keys, Referential Integrity)"
            },
            {
              "code": "A3.2",
              "name": "Database design (Schemas, ERDs, 1NF / 2NF / 3NF Normalization, Denormalization)"
            },
            {
              "code": "A3.3",
              "name": "Database programming (SQL SELECT, JOIN, UPDATE, Aggregates, Views, ACID Transactions)"
            },
            {
              "code": "A3.4",
              "name": "Alternative databases and data warehouses (HL only: NoSQL, OLAP, Data Mining)"
            }
          ],
          "plannedLabs": [
            "1NF -> 2NF -> 3NF Table Normalizer",
            "In-Browser SQL Query Sandbox",
            "A3 Arcade: SQL Query Detective"
          ]
        },
        {
          "id": "A4",
          "code": "A4",
          "title": "Machine Learning",
          "hours": "SL 5h / HL 18h",
          "status": "live",
          "hasGames": true,
          "guidingQuestion": "What principles and approaches should be considered to ensure machine learning models produce accurate results ethically?"
        }
      ]
    },
    {
      "id": "theme-b",
      "title": "Theme B: Computational Thinking & Problem-Solving",
      "units": [
        {
          "id": "B1",
          "code": "B1",
          "title": "Computational Thinking",
          "hours": "SL 5h / HL 5h",
          "status": "blueprint",
          "guidingQuestion": "How can we apply a computational solution to a real-world problem?",
          "plannedSubtopics": [
            {
              "code": "B1.1.1",
              "name": "Construct a problem specification (Goals, Constraints, I/O, Evaluation Criteria)"
            },
            {
              "code": "B1.1.2",
              "name": "Fundamental concepts (Abstraction, Decomposition, Pattern Recognition, Algorithmic Design)"
            },
            {
              "code": "B1.1.3",
              "name": "Applying computational thinking across CS domains"
            },
            {
              "code": "B1.1.4",
              "name": "Tracing standard flowcharts and tracking variable state"
            }
          ],
          "plannedLabs": [
            "Interactive Flowchart Stepper",
            "Problem Specification Builder"
          ]
        },
        {
          "id": "B2",
          "code": "B2",
          "title": "Programming",
          "hours": "SL 40h / HL 42h",
          "status": "blueprint",
          "guidingQuestion": "How can we apply computer programming to solve problems?",
          "plannedSubtopics": [
            {
              "code": "B2.1",
              "name": "Programming fundamentals (Scope, Data Types, Substrings, Exceptions, Debugging)"
            },
            {
              "code": "B2.2",
              "name": "Data structures (Static vs. Dynamic, Arrays/Lists, Stacks LIFO, Queues FIFO)"
            },
            {
              "code": "B2.3",
              "name": "Programming constructs (Sequence, Selection, Loops, Modularization)"
            },
            {
              "code": "B2.4",
              "name": "Programming algorithms (Big O, Linear/Binary Search, Bubble/Selection Sort, HL Recursion)"
            },
            {
              "code": "B2.5",
              "name": "File processing (Read, Write, Append text files)"
            }
          ],
          "plannedLabs": [
            "Trace Table Trainer",
            "Search & Sort Big-O Visualizer",
            "B2 Arcade: Bug Squasher & Trace Race"
          ]
        },
        {
          "id": "B3",
          "code": "B3",
          "title": "Object-Oriented Programming",
          "hours": "SL 7h / HL 23h",
          "status": "live",
          "guidingQuestion": "Is object-oriented programming (OOP) an appropriate paradigm for solving complex problems?",
          "plannedSubtopics": [
            {
              "code": "B3.1",
              "name": "Fundamentals of OOP for a single class (UML, Static vs. Non-static, Constructors, Encapsulation)"
            },
            {
              "code": "B3.2",
              "name": "Fundamentals of OOP for multiple classes (HL only: Inheritance, Polymorphism, Abstraction, Composition/Aggregation, Design Patterns)"
            }
          ],
          "plannedLabs": [
            "Class-to-Object Heap Visualizer",
            "Inheritance & Polymorphism Sandbox"
          ],
          "hasGames": true
        },
        {
          "id": "B4",
          "code": "B4",
          "title": "Abstract Data Types (HL)",
          "hours": "HL 23h",
          "status": "blueprint",
          "guidingQuestion": "Which abstract data types (ADTs) are most appropriate for different situations?",
          "plannedSubtopics": [
            {
              "code": "B4.1",
              "name": "Fundamentals of ADTs (Singly/Doubly/Circular Linked Lists, Binary Search Trees, Sets, Hash Tables)"
            }
          ],
          "plannedLabs": [
            "Linked List Pointer Animator",
            "BST Insert & Traversal Lab"
          ]
        }
      ]
    }
  ]
};
