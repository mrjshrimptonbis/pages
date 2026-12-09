// Shrimpy CS — Unit B3: Object-Oriented Programming (10 Official IBDP CS Topics: 5 SL + 5 HL, 30 Audited Exam Questions)
window.IBCS_UNITS['B3'] = {
  "unitId": "B3",
  "code": "B3",
  "title": "Object-Oriented Programming",
  "guidingQuestion": "Is object-oriented programming (OOP) an appropriate paradigm for solving complex problems?",
  "topics": [
    {
      "id": "B3.1.1",
      "subtopicGroup": "B3.1 Fundamentals of OOP for a single class",
      "level": "SL",
      "title": "Evaluating the Fundamentals of OOP",
      "shortTitle": "OOP Fundamentals & Trade-Offs",
      "statement": "Evaluate the fundamentals of OOP.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Procedural code stores data in loose variables or parallel lists and passes them into separate functions. Object-Oriented Programming (OOP) bundles a real-world entity's data (attributes) and actions (methods) together inside a self-contained blueprint called a class—like giving every aquarium creature its own passport and behaviour rather than juggling four separate spreadsheets.",
        "codeCompare": {
          "title": "Modelling a Real-World Entity (Class & Object)",
          "python": "class Student:\n    def __init__(self, name, score):\n        self._name = name\n        self._score = score\n\n    def has_passed(self):\n        return self._score >= 50\n\ns1 = Student(\"Amina\", 82)\nprint(s1.has_passed())",
          "java": "public class Student {\n    private String name;\n    private int score;\n\n    public Student(String name, int score) {\n        this.name = name;\n        this.score = score;\n    }\n\n    public boolean hasPassed() {\n        return this.score >= 50;\n    }\n}\n// Driver:\nStudent s1 = new Student(\"Amina\", 82);\nSystem.out.println(s1.hasPassed());",
          "note": "Both languages bundle state (name, score) and behaviour (has_passed) inside one class blueprint, then instantiate concrete objects from it."
        },
        "keyPoints": [
          "A class is an abstract blueprint defining attributes (state) and methods (behaviour); an object is a concrete instance created in memory from that class.",
          "Core OOP pillars—encapsulation, inheritance, polymorphism, and abstraction—help teams model complex systems into modular, reusable components.",
          "Key advantages: modularity, parallel team development, easier maintenance, data protection, and code reuse across large software projects.",
          "Key disadvantages: steep upfront design complexity, higher memory/CPU overhead from object creation, and overkill for short linear scripts or embedded microcontrollers."
        ],
        "examTip": "When an IB question says 'Evaluate' OOP, never write a one-sided fan letter! Weigh BOTH strengths (modularity, reuse, security) and drawbacks (memory overhead, planning time, overkill for tiny scripts), then finish with a clear scenario-specific judgement.",
        "vocab": [
          {
            "term": "Class",
            "def": "A template or blueprint specifying the attributes and methods common to all objects of a certain kind."
          },
          {
            "term": "Object (Instance)",
            "def": "A concrete entity allocated in memory from a class blueprint, holding its own specific attribute values."
          },
          {
            "term": "Encapsulation",
            "def": "Bundling an object's data and the methods that operate on that data inside one unit while restricting direct external access."
          },
          {
            "term": "Modularity",
            "def": "Organizing a large program into independent, self-contained components that can be built, tested, and maintained separately."
          }
        ]
      },
      "simId": "B3.1.1",
      "experiments": [
        "Run the Aquarium in Procedural (Parallel Lists) mode and delete one creature's name only—observe how names, species, and health immediately desynchronize.",
        "Switch to OOP (Encapsulated Objects) mode, feed Shrimpy, and remove Coral—verify that every remaining creature keeps its exact linked attributes.",
        "Toggle the Project Scale meter from '25-line Sensor Script' to '120-Person Banking App' and compare overhead vs. maintainability scores."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Class vs. Object",
            "back": "A class is the blueprint defining structure and behaviour; an object is a live instance created from that blueprint in memory."
          },
          {
            "front": "Parallel List Risk (Procedural)",
            "back": "Sorting or deleting an item from one list without updating every companion list silently corrupts entity records."
          },
          {
            "front": "When OOP Excels",
            "back": "Large, evolving, multi-developer systems modelling many interacting real-world entities (games, banking, airline booking)."
          },
          {
            "front": "When OOP Is Overkill",
            "back": "Tiny one-off automation scripts, simple data transformations, or memory-constrained embedded firmware."
          }
        ],
        "sortIt": {
          "prompt": "Sort each engineering point into OOP Advantage or OOP Disadvantage:",
          "buckets": [
            "OOP Advantage",
            "OOP Disadvantage"
          ],
          "cards": [
            {
              "text": "Multiple developers can build and test independent classes in parallel",
              "bucket": "OOP Advantage"
            },
            {
              "text": "Extra RAM and CPU overhead from allocating many object wrappers",
              "bucket": "OOP Disadvantage"
            },
            {
              "text": "Encapsulation isolates internal changes so external code rarely breaks",
              "bucket": "OOP Advantage"
            },
            {
              "text": "Upfront class hierarchy design slows down tiny 20-line utility scripts",
              "bucket": "OOP Disadvantage"
            },
            {
              "text": "Existing tested classes can be reused and extended via inheritance",
              "bucket": "OOP Advantage"
            },
            {
              "text": "Steeper learning curve and boilerplate for simple linear calculations",
              "bucket": "OOP Disadvantage"
            }
          ]
        },
        "mythbuster": [
          {
            "statement": "OOP always executes faster and uses less RAM than procedural programming.",
            "isTrue": false,
            "feedback": "False! Object metadata, dynamic dispatch, and heap allocation often add memory and runtime overhead compared to lean procedural code."
          },
          {
            "statement": "A single class blueprint can be used to instantiate thousands of independent objects.",
            "isTrue": true,
            "feedback": "True! Each instantiated object gets its own state in memory while sharing the class definition."
          },
          {
            "statement": "Encapsulation means deleting all functions so only raw variables remain in a class.",
            "isTrue": false,
            "feedback": "False! Encapsulation bundles data WITH its controlling methods and restricts unauthorized external access."
          },
          {
            "statement": "Parallel arrays in procedural code can become misaligned if one array is sorted or edited independently.",
            "isTrue": true,
            "feedback": "True! Bundling attributes inside an object eliminates index-desynchronization bugs."
          }
        ],
        "quickQA": [
          {
            "q": "A 30-person team is building a hospital management platform with Patients, Doctors, Wards, and Billing rules that evolve every year. Why is OOP well suited here?",
            "options": [
              "It guarantees zero syntax errors at runtime",
              "Entities map naturally to modular classes that teams can develop, test, and maintain independently",
              "It removes the need for a database",
              "It always compiles to smaller machine code than C"
            ],
            "answerIndex": 1,
            "explanation": "OOP shines in complex, long-lived, multi-team systems where real-world entities benefit from modularity and encapsulation."
          },
          {
            "q": "A microcontroller with 4 KB of RAM only reads a temperature pin every second and toggles a fan. Why might engineers choose procedural code over OOP?",
            "options": [
              "Microcontrollers cannot store integers",
              "OOP cannot use if-statements",
              "The problem is tiny and linear, so OOP's design complexity and object memory overhead add unnecessary cost",
              "Procedural code automatically encrypts sensor data"
            ],
            "answerIndex": 2,
            "explanation": "For tiny, resource-constrained, linear tasks, procedural code avoids OOP's memory overhead and architectural boilerplate."
          }
        ]
      },
      "pythonLab": {
        "title": "Refactoring Parallel Lists into a ReefCreature Class",
        "code": "# Pure Python: Refactoring Parallel Lists into an Encapsulated OOP Class\n\nclass ReefCreature:\n    def __init__(self, name, species, health):\n        self.name = name\n        self.species = species\n        self.health = health\n\n    def feed(self, nutrition):\n        self.health = min(100, self.health + nutrition)\n\n    def status(self):\n        return f\"{self.name} ({self.species}) -> Health: {self.health}%\"\n\n# Each object bundles its own state and behaviour cleanly\ntank = [\n    ReefCreature(\"Shrimpy\", \"Cleaner Shrimp\", 75),\n    ReefCreature(\"Coral\", \"Clownfish\", 60),\n    ReefCreature(\"Pip\", \"Seahorse\", 88)\n]\n\ntank[0].feed(15)\ntank.pop(1)  # Removing one creature cannot misalign other attributes!\n\nfor creature in tank:\n    print(creature.status())",
        "output": "Shrimpy (Cleaner Shrimp) -> Health: 90%\nPip (Seahorse) -> Health: 88%",
        "challenge": "Add a method take_damage(self, amount) that subtracts from self.health without letting health drop below 0, then test it on Pip."
      },
      "examQuestions": [
        {
          "id": "B3.1.1-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A game developer creates a single `Enemy` blueprint containing health, speed, and an `attack()` method, then spawns 40 separate enemies on screen. **Identify** the OOP relationship between `Enemy` and each spawned enemy.",
          "options": [
            "`Enemy` is an object; each spawned enemy is a class",
            "`Enemy` is a class; each spawned enemy is an object (instance)",
            "`Enemy` is a method; each spawned enemy is an attribute",
            "`Enemy` is a local variable; each spawned enemy is a global list"
          ],
          "answerIndex": 1,
          "explanation": "The blueprint is the class (`Enemy`), and each concrete entity instantiated in memory from that blueprint is an object (instance)."
        },
        {
          "id": "B3.1.1-Q2",
          "type": "self_mark",
          "commandTerm": "Distinguish",
          "marks": 2,
          "prompt": "**Distinguish** between a class and an object in object-oriented programming.",
          "hint": "Use a direct contrast ('whereas'): blueprint/template vs. concrete runtime instance with actual state in memory.",
          "rubric": [
            "1 mark: A class is an abstract template/blueprint that defines the attributes and methods shared by a category of entities.",
            "1 mark: In contrast, an object is a concrete instance created from a class in memory, holding its own specific attribute values (state)."
          ],
          "modelAnswer": "A class is a blueprint that defines the structure of attributes and methods for a type of entity, whereas an object is a concrete instance instantiated from that class in memory with its own specific data values."
        },
        {
          "id": "B3.1.1-Q3",
          "type": "self_mark",
          "commandTerm": "Evaluate",
          "marks": 6,
          "prompt": "A startup is choosing between procedural programming and OOP to build a large-scale flight booking platform with 25 developers. **Evaluate** the use of OOP for this project.",
          "hint": "For a 6-mark Evaluate question: give 2 concrete strengths linked to the flight platform, 2 genuine limitations/trade-offs, and a clear reasoned final judgement.",
          "rubric": [
            "1 mark: Advantage 1 — Real-world entities (Flight, Passenger, Ticket) map naturally to classes, preventing parallel-list misalignment bugs.",
            "1 mark: Advantage 2 — Modularity and encapsulation allow 25 developers to build, test, and update classes concurrently without breaking other modules.",
            "1 mark: Advantage 3 (or reuse) — Inheritance/polymorphism lets the team reuse shared logic across ticket or aircraft subtypes as requirements grow.",
            "1 mark: Limitation 1 — Upfront class architecture and UML design require extra planning time before features ship.",
            "1 mark: Limitation 2 — Object instantiation and abstraction layers introduce memory/performance overhead and a steeper learning curve.",
            "1 mark: Supported judgement — Concludes that OOP is highly appropriate here because long-term maintainability and team scalability outweigh the upfront design overhead."
          ],
          "modelAnswer": "OOP is well suited to a 25-developer flight booking platform because real-world entities such as Flight, Passenger, and Booking map naturally to self-contained classes, avoiding fragile parallel lists. Encapsulation and modularity also allow multiple teams to implement and test separate classes in parallel while limiting ripple effects when internal pricing rules change. However, OOP requires significant upfront architectural planning and UML modelling before coding begins, and creating many object instances introduces memory and runtime overhead compared to lean procedural code. Overall, for a large, multi-developer system expected to evolve over time, OOP's maintainability, scalability, and reusability strongly outweigh its initial design overhead."
        }
      ]
    },
    {
      "id": "B3.1.2",
      "subtopicGroup": "B3.1 Fundamentals of OOP for a single class",
      "level": "SL",
      "title": "Class Design & UML Class Diagrams",
      "shortTitle": "Class Design & UML",
      "statement": "Construct a design of classes, their methods and behaviour.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Before laying bricks, architects draw a blueprint. A Unified Modelling Language (UML) class diagram is a standardized 3-box blueprint for a class: Class Name on top, Attributes in the middle, and Methods at the bottom—with tiny symbols (`+`, `-`, `#`) showing who is allowed to touch each member.",
        "codeCompare": {
          "title": "Mapping a UML Class Box to Code",
          "python": "# UML:\n# +------------------------+\n# |      LibraryBook       |\n# +------------------------+\n# | - _isbn: str           |\n# | - _is_borrowed: bool   |\n# +------------------------+\n# | + checkout(): bool     |\n# | + get_isbn(): str      |\n# +------------------------+\n\nclass LibraryBook:\n    def __init__(self, isbn: str):\n        self._isbn = isbn\n        self._is_borrowed = False\n\n    def checkout(self) -> bool:\n        if self._is_borrowed:\n            return False\n        self._is_borrowed = True\n        return True\n\n    def get_isbn(self) -> str:\n        return self._isbn",
          "java": "public class LibraryBook {\n    private String isbn;\n    private boolean isBorrowed;\n\n    public LibraryBook(String isbn) {\n        this.isbn = isbn;\n        this.isBorrowed = false;\n    }\n\n    public boolean checkout() {\n        if (this.isBorrowed) return false;\n        this.isBorrowed = true;\n        return true;\n    }\n\n    public String getIsbn() {\n        return this.isbn;\n    }\n}",
          "note": "In UML, `-` maps to private (`self._attr` in IB Python / `private` in Java) and `+` maps to public methods. Python type hints (`isbn: str`, `-> bool`) are optional but mirror UML types clearly."
        },
        "keyPoints": [
          "A UML class diagram has three compartments: (1) Class Name (PascalCase singular noun), (2) Attributes (`visibility name: type`), and (3) Methods (`visibility name(param: type): returnType`).",
          "Visibility markers: `+` = public, `-` = private, `#` = protected, `~` = package/default.",
          "Static (class-level) attributes and methods are indicated by underlining them in standard UML.",
          "Good class design follows single responsibility: identify domain nouns for classes/attributes and domain verbs for methods."
        ],
        "examTip": "When asked to draw or interpret a UML diagram, NEVER forget the three horizontal compartments and the visibility symbols (`+` / `-`). In IB markschemes, missing visibility signs or mixing attributes into the methods box costs easy marks!",
        "vocab": [
          {
            "term": "UML Class Diagram",
            "def": "A standardized visual diagram showing a class's name, attributes, methods, visibility modifiers, and relationships to other classes."
          },
          {
            "term": "Visibility Modifier",
            "def": "A UML symbol (`+` public, `-` private, `#` protected) specifying where an attribute or method can be accessed."
          },
          {
            "term": "Method Signature",
            "def": "A method's name, parameter list (names and types), and return type as specified in a class design."
          },
          {
            "term": "Attribute",
            "def": "A named data property belonging to a class that represents part of an object's state."
          }
        ]
      },
      "simId": "B3.1.2",
      "experiments": [
        "Add two private attributes (`- _balance: float`, `- _pin: str`) and two public methods (`+ deposit(amt: float): bool`, `+ get_balance(): float`) in the UML Builder.",
        "Toggle an attribute from Private (`-`) to Public (`+`) and Static (underlined) to see how both the UML compartment and live Python skeleton update.",
        "Load the 'Cinema Ticket' preset and check that every requirement noun became an attribute and every action verb became a method."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Top, Middle & Bottom UML Compartments",
            "back": "Top: Class Name. Middle: Attributes (visibility name: type). Bottom: Methods (visibility name(params): returnType)."
          },
          {
            "front": "UML `+`, `-`, `#` Symbols",
            "back": "`+` = Public, `-` = Private, `#` = Protected."
          },
          {
            "front": "Underlined Member in UML",
            "back": "Indicates a static (class-level) variable or static method shared across all instances."
          },
          {
            "front": "Noun-Verb Analysis",
            "back": "Scanning a problem specification so key nouns become classes/attributes and key verbs become methods."
          }
        ],
        "matcher": [
          {
            "term": "+ get_total(): float",
            "def": "Public method taking no parameters and returning a floating-point number"
          },
          {
            "term": "- _student_id: str",
            "def": "Private string attribute hidden from direct external modification"
          },
          {
            "term": "# _log_event(msg: str): None",
            "def": "Protected method accessible inside the class and its subclasses"
          },
          {
            "term": "Underlined: + next_id: int",
            "def": "Public static (class-level) integer variable shared by every object"
          }
        ],
        "cloze": {
          "prompt": "Complete the UML class design summary:",
          "segments": [
            "A standard UML class box contains three stacked sections: the ",
            " name at the top, ",
            " in the middle, and ",
            " at the bottom. A minus sign (`-`) marks a ",
            " member, whereas a plus sign (`+`) marks a ",
            " member."
          ],
          "answers": [
            "class",
            "attributes",
            "methods",
            "private",
            "public"
          ],
          "bank": [
            "class",
            "attributes",
            "methods",
            "private",
            "public",
            "abstract"
          ]
        },
        "quickQA": [
          {
            "q": "In a UML diagram for `SmartThermostat`, you see `- _target_temp: float` in the middle compartment and `+ set_temp(val: float): bool` in the bottom compartment. Which Python implementation matches this design?",
            "options": [
              "Both `_target_temp` and `set_temp` are global functions outside the class",
              "`self._target_temp` is a private instance attribute and `set_temp(self, val)` is a public method returning a boolean",
              "`_target_temp` is a public static method and `set_temp` is a private attribute",
              "`_target_temp` must be a list of booleans"
            ],
            "answerIndex": 1,
            "explanation": "The middle box lists attributes (`-` private -> `self._target_temp`) and the bottom box lists methods (`+` public -> `set_temp(self, val)` returning `bool`)."
          },
          {
            "q": "Why do software teams create UML class diagrams before writing Python code?",
            "options": [
              "Python refuses to run unless a UML image file is in the same folder",
              "They give developers and stakeholders a language-independent blueprint to agree on attributes, methods, and class relationships early",
              "They automatically speed up loops from O(n²) to O(1)",
              "They replace all need for unit testing"
            ],
            "answerIndex": 1,
            "explanation": "UML provides a clear, language-agnostic architectural plan so design flaws and missing methods are caught before implementation."
          }
        ]
      },
      "pythonLab": {
        "title": "Translating a LibraryBook UML Diagram into Python",
        "code": "# Pure Python: Implementing a LibraryBook Class Directly from a UML Diagram\n# UML:\n#   LibraryBook\n#   - _isbn: str\n#   - _title: str\n#   - _is_checked_out: bool\n#   + checkout() -> bool\n#   + return_book() -> None\n#   + get_summary() -> str\n\nclass LibraryBook:\n    def __init__(self, isbn, title):\n        self._isbn = isbn\n        self._title = title\n        self._is_checked_out = False\n\n    def checkout(self):\n        if self._is_checked_out:\n            return False\n        self._is_checked_out = True\n        return True\n\n    def return_book(self):\n        self._is_checked_out = False\n\n    def get_summary(self):\n        state = \"Checked Out\" if self._is_checked_out else \"Available\"\n        return f\"[{self._isbn}] {self._title} — {state}\"\n\nbook = LibraryBook(\"978-0-13-110362-7\", \"Clean OOP Design\")\nprint(book.get_summary())\nprint(\"First checkout :\", book.checkout())\nprint(\"Second checkout:\", book.checkout())\nbook.return_book()\nprint(book.get_summary())",
        "output": "[978-0-13-110362-7] Clean OOP Design — Available\nFirst checkout : True\nSecond checkout: False\n[978-0-13-110362-7] Clean OOP Design — Available",
        "challenge": "Extend LibraryBook with a private attribute _times_borrowed initialized to 0, increment it inside checkout(), and add a public getter get_borrow_count()."
      },
      "examQuestions": [
        {
          "id": "B3.1.2-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A UML class diagram contains the entry `- _password_hash: str` in its middle compartment. **Identify** what the leading `-` symbol represents.",
          "options": [
            "A static class variable",
            "A private visibility modifier",
            "A negative numeric attribute",
            "A method with no return value"
          ],
          "answerIndex": 1,
          "explanation": "In UML class diagrams, `-` denotes private visibility, `+` denotes public, and `#` denotes protected."
        },
        {
          "id": "B3.1.2-Q2",
          "type": "self_mark",
          "commandTerm": "Outline",
          "marks": 2,
          "prompt": "**Outline** two reasons why developers construct UML class diagrams before coding a multi-class application.",
          "hint": "Give two distinct, brief reasons (1 mark each)—focus on planning/communication and early flaw detection.",
          "rubric": [
            "1 mark: Provides a standardized, language-independent visual blueprint so team members can agree on class names, attributes, methods, and relationships.",
            "1 mark: Helps identify missing responsibilities, visibility issues, or awkward coupling before costly implementation begins."
          ],
          "modelAnswer": "First, UML class diagrams provide a standardized, language-independent blueprint that helps developers communicate and agree on class attributes, methods, and relationships. Second, designing visually beforehand allows teams to spot missing methods or tight coupling early, reducing expensive refactoring during coding."
        },
        {
          "id": "B3.1.2-Q3",
          "type": "self_mark",
          "commandTerm": "Construct",
          "marks": 4,
          "prompt": "A gym needs a `MemberPass` class that privately stores a member's `member_id` (string), `credits` (integer), and `active` status (boolean), and publicly allows checking in (`use_credit()` returning boolean) and topping up (`add_credits(amount)`). **Construct** a complete text-based UML class specification (showing all three compartments, visibility symbols, and types) for `MemberPass`.",
          "hint": "Write all 3 compartments clearly: Class Name, Private Attributes with `-` and types, and Public Methods with `+`, parameter types, and return types.",
          "rubric": [
            "1 mark: Correctly structured 3-compartment layout with `MemberPass` in the top compartment.",
            "1 mark: All three attributes listed in the middle compartment with `-` private visibility and sensible data types (`_member_id: str`, `_credits: int`, `_active: bool`).",
            "1 mark: Constructor plus `use_credit()` and `add_credits(amount: int)` listed in the bottom compartment with `+` public visibility.",
            "1 mark: Accurate parameter and return types on methods (`use_credit(): bool`, `add_credits(amount: int): None` or `bool`)."
          ],
          "modelAnswer": "Compartment 1 (Class Name):\n  MemberPass\nCompartment 2 (Attributes):\n  - _member_id: str\n  - _credits: int\n  - _active: bool\nCompartment 3 (Methods):\n  + __init__(member_id: str, credits: int)\n  + use_credit(): bool\n  + add_credits(amount: int): None\n  + is_active(): bool"
        }
      ]
    },
    {
      "id": "B3.1.3",
      "subtopicGroup": "B3.1 Fundamentals of OOP for a single class",
      "level": "SL",
      "title": "Static (Class) vs. Non-Static (Instance) Members",
      "shortTitle": "Static vs. Non-Static",
      "statement": "Distinguish between static and non-static variables and methods.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Imagine 20 employees working at one company. Each employee has their own personal ID badge and monthly sales total (instance / non-static variables), while the company's bonus target posted on the office whiteboard belongs to the whole company (class / static variable). Change the whiteboard once, and all 20 employees immediately see the new target!",
        "codeCompare": {
          "title": "Class (Static) vs. Instance (Non-Static) Members",
          "python": "class SalesPerson:\n    bonus1 = 300000          # Class (static) variable\n    staff_count = 0          # Shared across all instances\n\n    def __init__(self, emp_id):\n        self._id = emp_id    # Instance (non-static) variable\n        SalesPerson.staff_count += 1\n\n    def get_id(self):        # Instance method (uses self)\n        return self._id\n\n    @staticmethod\n    def format_bonus(amt):   # Static method (no self)\n        return f\"${amt:,}\"\n\nprint(SalesPerson.format_bonus(SalesPerson.bonus1))",
          "java": "public class SalesPerson {\n    public static int bonus1 = 300000; // Static field\n    public static int staffCount = 0;\n    private String id;                 // Instance field\n\n    public SalesPerson(String id) {\n        this.id = id;\n        SalesPerson.staffCount++;\n    }\n\n    public String getId() {            // Instance method\n        return this.id;\n    }\n\n    public static String formatBonus(int amt) { // Static\n        return \"$\" + amt;\n    }\n}",
          "note": "In Python, variables declared directly inside the class body (outside `__init__`) are class/static variables; attributes bound to `self` inside `__init__` are instance variables. Use `@staticmethod` (no `self`) or `@classmethod` (`cls`) for class-level methods."
        },
        "keyPoints": [
          "A static (class) variable exists in ONE shared memory slot owned by the class itself—every object reads the same value unless shadowed.",
          "A non-static (instance) variable is created separately inside each object (`self._attr`), so changing object A's value never alters object B.",
          "A static method (`@staticmethod`) belongs to the class, can be called without instantiating any object (`ClassName.method()`), and cannot access `self` instance attributes.",
          "Classic static use cases: shared constants/rates (`tax_rate`, `bonus1`), global instance counters (`total_created`), and stateless helper/validation utilities."
        ],
        "examTip": "Watch out for the IB Specimen Paper 2 classic (`SalesPerson.bonus1` vs. `self._id`): state BOTH ownership (belongs to the class vs. individual object) AND memory/sharing behaviour (one shared value vs. separate value per instance). Also remember in Python: writing `s1.bonus1 = 5` creates a shadowing instance variable on `s1`—always modify class variables via `ClassName.var`!",
        "vocab": [
          {
            "term": "Static (Class) Variable",
            "def": "A variable defined on the class itself, shared across all instances in a single memory location."
          },
          {
            "term": "Non-Static (Instance) Variable",
            "def": "A variable bound to `self` that stores state unique to each individual object."
          },
          {
            "term": "Static Method",
            "def": "A method decorated with `@staticmethod` that belongs to the class, requires no `self` parameter, and can run without creating an instance."
          },
          {
            "term": "Instance Method",
            "def": "A regular method taking `self` as its first parameter so it can read or mutate that specific object's state."
          }
        ]
      },
      "simId": "B3.1.3",
      "experiments": [
        "Spawn 3 `SalesPerson` instances and confirm `SalesPerson.total_staff` increments to 3 in the shared Class Memory box while each instance holds its own unique `_id`.",
        "Edit `SalesPerson.bonus_threshold` in Class Memory and observe all 3 existing objects instantly re-evaluate their bonus eligibility.",
        "Trigger the Python 'Shadowing Trap' (`s1.bonus_threshold = 99999`) to see how assigning via an instance accidentally creates a local attribute instead of updating the class variable."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Where is a Class (Static) Variable defined in Python?",
            "back": "Directly inside the `class` body, outside `__init__`, and without `self.` (e.g., `bonus1 = 300000`)."
          },
          {
            "front": "Can a `@staticmethod` read `self._balance`?",
            "back": "No! A static method receives no `self` reference because it belongs to the class, not a particular instance."
          },
          {
            "front": "When should you choose a static variable over an instance variable?",
            "back": "When a single value must be shared consistently across all objects—such as a company tax rate, shared threshold, or object counter."
          },
          {
            "front": "Python Shadowing Trap",
            "back": "Assigning `obj.class_var = X` creates a NEW instance attribute on `obj` only; use `ClassName.class_var = X` to update all instances."
          }
        ],
        "sortIt": {
          "prompt": "Classify each member as Static (Class-Level) or Non-Static (Instance-Level):",
          "buckets": [
            "Static (Class-Level)",
            "Non-Static (Instance-Level)"
          ],
          "cards": [
            {
              "text": "Company-wide annual sales bonus threshold (`bonus1 = 300000`)",
              "bucket": "Static (Class-Level)"
            },
            {
              "text": "An individual employee's unique ID (`self._id`)",
              "bucket": "Non-Static (Instance-Level)"
            },
            {
              "text": "Counter tracking total `Ticket` objects created so far",
              "bucket": "Static (Class-Level)"
            },
            {
              "text": "A passenger's seat number (`self._seat`)",
              "bucket": "Non-Static (Instance-Level)"
            },
            {
              "text": "Utility helper `is_valid_email(text)` that needs no object state",
              "bucket": "Static (Class-Level)"
            },
            {
              "text": "Method `deposit(self, amt)` that adds funds to one specific account",
              "bucket": "Non-Static (Instance-Level)"
            }
          ]
        },
        "mythbuster": [
          {
            "statement": "You must instantiate at least one object before you can call a `@staticmethod`.",
            "isTrue": false,
            "feedback": "False! Static methods can be invoked directly on the class (`SalesPerson.is_valid_id('SP101')`) even when zero instances exist."
          },
          {
            "statement": "Modifying `SalesPerson.bonus_threshold` updates the shared threshold seen by every `SalesPerson` instance.",
            "isTrue": true,
            "feedback": "True! All instances reference the single class-level attribute unless they explicitly shadowed it."
          },
          {
            "statement": "Every `SalesPerson` object stores its own independent copy of `self._id` in memory.",
            "isTrue": true,
            "feedback": "True! Instance variables live inside each individual object's memory space."
          },
          {
            "statement": "An instance method is forbidden from reading a class (static) variable.",
            "isTrue": false,
            "feedback": "False! Instance methods can freely read class variables (e.g., `SalesPerson.bonus_threshold`) alongside `self` attributes."
          }
        ],
        "quickQA": [
          {
            "q": "Consider:\n```python\nclass Bot:\n    fleet_version = 'v1'\n    def __init__(self, name):\n        self.name = name\na = Bot('Alpha')\nb = Bot('Beta')\nBot.fleet_version = 'v2'\n```\nWhat is printed by `print(a.fleet_version, b.fleet_version)`?",
            "options": [
              "v1 v1",
              "v2 v1",
              "v2 v2",
              "NameError"
            ],
            "answerIndex": 2,
            "explanation": "`fleet_version` is a shared class variable, so updating `Bot.fleet_version` changes what both `a` and `b` read."
          },
          {
            "q": "Why should `is_valid_isbn(code)` on a `Book` class be decorated with `@staticmethod`?",
            "options": [
              "It modifies every book's title at once",
              "It checks a string format without needing any specific `Book` object's instance attributes",
              "It makes the attribute private",
              "Python prohibits regular methods from returning booleans"
            ],
            "answerIndex": 1,
            "explanation": "Format validation depends only on the passed argument, not on any object's `self` state."
          }
        ]
      },
      "pythonLab": {
        "title": "SalesPerson Class Variables & @staticmethod Validator",
        "code": "# Pure Python: Static (Class) vs. Non-Static (Instance) Variables & Methods\n\nclass SalesPerson:\n    bonus_threshold = 50000     # Class (static) variable shared by ALL instances\n    total_staff = 0             # Class counter tracking instantiated objects\n\n    def __init__(self, emp_id, sales):\n        self._id = emp_id       # Instance variable (unique per object)\n        self._sales = sales     # Instance variable (unique per object)\n        SalesPerson.total_staff += 1\n\n    def qualifies_for_bonus(self):\n        # Instance method reads both instance state and shared class state\n        return self._sales >= SalesPerson.bonus_threshold\n\n    @staticmethod\n    def is_valid_id(emp_id):\n        # Static utility method: needs neither self nor cls\n        return len(emp_id) == 5 and emp_id.startswith(\"SP\")\n\ns1 = SalesPerson(\"SP101\", 48000)\ns2 = SalesPerson(\"SP204\", 62000)\n\nprint(\"Valid ID 'SP999':\", SalesPerson.is_valid_id(\"SP999\"))\nprint(\"Total staff     :\", SalesPerson.total_staff)\nprint(\"Before threshold drop:\", s1.qualifies_for_bonus(), s2.qualifies_for_bonus())\n\n# Mutating the class variable updates policy for ALL existing instances at once\nSalesPerson.bonus_threshold = 45000\nprint(\"After threshold drop :\", s1.qualifies_for_bonus(), s2.qualifies_for_bonus())",
        "output": "Valid ID 'SP999': True\nTotal staff     : 2\nBefore threshold drop: False True\nAfter threshold drop : True True",
        "challenge": "Add a @classmethod called set_bonus_threshold(cls, new_val) that updates cls.bonus_threshold only if new_val > 0, and test calling SalesPerson.set_bonus_threshold(55000)."
      },
      "examQuestions": [
        {
          "id": "B3.1.3-Q1",
          "type": "auto_number",
          "commandTerm": "Trace",
          "marks": 2,
          "prompt": "Trace the Python code below and enter the final integer printed:\n```python\nclass Sensor:\n    count = 10\n    def __init__(self, reading):\n        self._reading = reading\n        Sensor.count += 5\n\ns1 = Sensor(2)\ns2 = Sensor(4)\ns3 = Sensor(6)\nprint(Sensor.count + s2._reading)\n```",
          "expected": 29,
          "tolerance": 0,
          "working": "Sensor.count starts at 10. Three instantiations add 5 three times: 10 + 5 + 5 + 5 = 25. s2._reading is 4. Output = 25 + 4 = 29."
        },
        {
          "id": "B3.1.3-Q2",
          "type": "self_mark",
          "commandTerm": "Outline",
          "marks": 2,
          "prompt": "In a `SalesPerson` class, `bonus1 = 300000` is declared directly inside the class body, whereas `self._id = emp_id` is assigned inside `__init__`. **Outline** one difference in how `bonus1` and `self._id` are applied in the `SalesPerson` class.",
          "hint": "Directly inspired by IB Specimen Paper 2! Contrast class-wide sharing vs. unique per-instance storage.",
          "rubric": [
            "1 mark: `bonus1` is a class (static) variable owned by the class itself, so a single value is shared across all `SalesPerson` instances.",
            "1 mark: In contrast, `self._id` is an instance (non-static) variable, so each `SalesPerson` object stores its own unique ID independently."
          ],
          "modelAnswer": "`bonus1` is a class (static) variable belonging to the `SalesPerson` class, meaning one single value is shared by every `SalesPerson` object; in contrast, `self._id` is an instance variable, meaning each individual `SalesPerson` object holds its own separate employee ID."
        },
        {
          "id": "B3.1.3-Q3",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 4,
          "prompt": "A banking app has an `Account` class containing a `currency_rate` attribute, an `owner_balance` attribute, and a `validate_iban(code)` utility method. **Explain** which of these should be static and which should be non-static.",
          "hint": "Cover all 3 members with clear cause-and-effect reasoning tied to sharing, memory, and access to `self`.",
          "rubric": [
            "1 mark: `currency_rate` should be a static (class) variable because the exchange rate applies uniformly to all accounts and updating it once updates the whole class.",
            "1 mark: `owner_balance` must be a non-static (instance) variable because each customer's balance is unique and must not overwrite other accounts.",
            "1 mark: `validate_iban(code)` should be a `@staticmethod` because validating a string format requires no access to any specific account's `self` attributes.",
            "1 mark: Notes that making `validate_iban` static allows driver code to validate an IBAN via `Account.validate_iban(code)` before even instantiating an `Account` object."
          ],
          "modelAnswer": "`currency_rate` should be a static (class) variable because all accounts share the same exchange rate; storing one copy at class level saves memory and lets a single update apply everywhere. `owner_balance` must be a non-static (instance) variable because every customer has their own independent balance that must be isolated per object. Finally, `validate_iban(code)` should be a `@staticmethod` because checking IBAN syntax does not depend on any individual account's `self` state, allowing it to be called directly as `Account.validate_iban(code)` even before an account object is created."
        }
      ]
    },
    {
      "id": "B3.1.4",
      "subtopicGroup": "B3.1 Fundamentals of OOP for a single class",
      "level": "SL",
      "title": "Defining Classes, Constructors & Object Instantiation",
      "shortTitle": "Classes & Instantiation",
      "statement": "Construct code to define classes and instantiate objects.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Calling `p1 = Passenger('Maya', 240)` triggers a precise 3-step factory sequence: Python allocates fresh space on the Heap for a new object, runs the `__init__` constructor with `self` pointing to that brand-new box to fill in its initial attributes, and finally binds the variable `p1` on the Stack to the object's memory address!",
        "codeCompare": {
          "title": "Defining a Class & Instantiating an Object",
          "python": "class Passenger:\n    def __init__(self, name, email, price):\n        self._passenger_name = name\n        self._email = email\n        self._ticket_price = price\n\n    def get_name(self):\n        return self._passenger_name\n\n# Instantiation (no 'new' keyword in Python)\np1 = Passenger(\"Conejo Jorge\", \"st34@one2seven.org\", 240)\nprint(p1.get_name())",
          "java": "public class Passenger {\n    private String passengerName;\n    private String email;\n    private double ticketPrice;\n\n    public Passenger(String name, String email, double price) {\n        this.passengerName = name;\n        this.email = email;\n        this.ticketPrice = price;\n    }\n\n    public String getName() {\n        return this.passengerName;\n    }\n}\n// Instantiation (requires 'new' keyword in Java)\nPassenger p1 = new Passenger(\"Conejo Jorge\", \"st34@one2seven.org\", 240);",
          "note": "Python uses `def __init__(self, ...):` as its initializer and omits the `new` keyword; `self` plays the exact same role as Java's `this`."
        },
        "keyPoints": [
          "A constructor (`__init__` in Python) runs automatically during instantiation to initialize an object's attributes to a valid starting state.",
          "`self` is the automatic first parameter of every instance method and constructor, referencing the specific object currently being created or used.",
          "A variable like `p1` does not physically contain the object—it stores a reference (pointer) to the object allocated on the Heap.",
          "Reference aliasing (`p2 = p1`) copies the memory reference, NOT the object—mutating `p2` mutates the exact same object seen through `p1`."
        ],
        "examTip": "IB Specimen Paper 2 LOVES asking: 'List the operations carried out when `p1 = Passenger(\"A\", \"b@c\", 240)` is run.' Always hit these exact marks: (1) allocates memory for a new `Passenger` object, (2) invokes the `__init__` constructor passing the arguments, (3) assigns each parameter to its matching `self._attribute`, and (4) stores the object's reference in `p1`!",
        "vocab": [
          {
            "term": "Instantiation",
            "def": "The runtime process of allocating memory and creating a concrete object from a class definition."
          },
          {
            "term": "Constructor (`__init__`)",
            "def": "A special method called automatically when an object is instantiated to initialize its starting state."
          },
          {
            "term": "`self` Reference",
            "def": "The parameter inside instance methods that points to the current object instance being operated on."
          },
          {
            "term": "Reference Aliasing",
            "def": "When two variables hold references to the exact same object on the Heap (`d2 = d1`), so changes via one are visible via the other."
          }
        ]
      },
      "simId": "B3.1.4",
      "experiments": [
        "Step line-by-line through `p1 = Passenger('Maya', 'm@reef.io', 240)` and watch the Stack reference arrow link to the newly allocated Heap object.",
        "Create a second object `p2 = Passenger('Leo', 'l@reef.io', 180)` and verify it receives a completely separate Heap address.",
        "Execute `p3 = p1` (aliasing) and mutate `p3`'s ticket price—observe `p1`'s price change simultaneously because both pointers target the same Heap block."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Role of `__init__(self, ...)`",
            "back": "Initializes a newly created object's attributes so it starts life in a valid, predictable state."
          },
          {
            "front": "What does `self` represent?",
            "back": "A reference to the specific object instance currently executing the constructor or method."
          },
          {
            "front": "What does `a = Drone('D1'); b = a` do in memory?",
            "back": "Creates ONE `Drone` object on the Heap; both `a` and `b` store references pointing to that same object (aliasing)."
          },
          {
            "front": "Default Constructor Parameters in Python",
            "back": "Giving parameters defaults like `def __init__(self, id, max_kg=5.0):` lets callers omit optional arguments cleanly."
          }
        ],
        "sequencer": {
          "prompt": "Order the runtime steps that occur when Python executes `emp1 = SalesPerson('A6457098')`:",
          "steps": [
            "Allocate memory on the Heap for a new SalesPerson object",
            "Invoke SalesPerson.__init__ with `self` referencing the new object and `'A6457098'` passed as `id`",
            "Execute the constructor body (`self._id = id` and `self._sales = []`) to set initial state",
            "Return the memory reference of the initialized object and bind it to variable `emp1`"
          ]
        },
        "cloze": {
          "prompt": "Fill in the blanks on Python class instantiation:",
          "segments": [
            "Creating a concrete object from a class blueprint is called ",
            ". During this process, Python automatically runs the ",
            " method named ",
            ", where the first parameter ",
            " refers to the newly allocated object on the ",
            "."
          ],
          "answers": [
            "instantiation",
            "constructor",
            "__init__",
            "self",
            "heap"
          ],
          "bank": [
            "instantiation",
            "constructor",
            "__init__",
            "self",
            "heap",
            "compiler"
          ]
        },
        "quickQA": [
          {
            "q": "What happens if you define `def report():` inside a Python class without `self` and call `d1.report()`?",
            "options": [
              "Python prints the drone's ID automatically",
              "Python raises a `TypeError` because `d1.report()` implicitly passes `d1` as the first argument (`self`)",
              "The object is deleted from memory",
              "It becomes a private attribute"
            ],
            "answerIndex": 1,
            "explanation": "Calling a method on an instance automatically passes that instance as the first argument, causing `TypeError: report() takes 0 positional arguments but 1 was given`."
          },
          {
            "q": "After running:\n```python\nd1 = DeliveryDrone('DR-01')\nd2 = d1\nd2.fly_mission(10)\n```\nIf `d1`'s battery started at 100 and loses 4 per km, what is `d1._battery`?",
            "options": [
              "100",
              "60",
              "40",
              "0"
            ],
            "answerIndex": 1,
            "explanation": "`d2 = d1` aliases the same object in memory, so `d2.fly_mission(10)` reduces the shared object's battery by 40 (from 100 to 60)."
          }
        ]
      },
      "pythonLab": {
        "title": "DeliveryDrone Constructors, Default Args & Aliasing",
        "code": "# Pure Python: Constructors, Instantiation & Reference Aliasing\n\nclass DeliveryDrone:\n    def __init__(self, drone_id, max_kg=5.0):\n        self._drone_id = drone_id\n        self._max_kg = max_kg\n        self._battery = 100\n        self._payload = 0.0\n\n    def load_package(self, weight):\n        if weight <= self._max_kg:\n            self._payload = weight\n            return True\n        return False\n\n    def fly_mission(self, distance_km):\n        self._battery = max(0, self._battery - distance_km * 4)\n\n    def report(self):\n        return f\"Drone {self._drone_id}: {self._payload}kg | Battery {self._battery}%\"\n\n# 1. Instantiate two distinct objects on the Heap\nd1 = DeliveryDrone(\"DR-01\")\nd2 = DeliveryDrone(\"DR-02\", max_kg=8.0)\n\nd1.load_package(3.5)\nd1.fly_mission(10)\n\n# 2. Aliasing: d3 points to the EXACT SAME object in memory as d1\nd3 = d1\nd3.fly_mission(5)\n\nprint(\"d1 ->\", d1.report())\nprint(\"d2 ->\", d2.report())\nprint(\"d1 is d3?\", d1 is d3, \"| d1 is d2?\", d1 is d2)",
        "output": "d1 -> Drone DR-01: 3.5kg | Battery 40%\nd2 -> Drone DR-02: 0.0kg | Battery 100%\nd1 is d3? True | d1 is d2? False",
        "challenge": "Add a recharge(self) method that resets _battery to 100, and create a shallow clone method clone(self, new_id) that returns a brand-new DeliveryDrone object so `d4 is d1` evaluates to False."
      },
      "examQuestions": [
        {
          "id": "B3.1.4-Q1",
          "type": "auto_mcq",
          "commandTerm": "State",
          "marks": 1,
          "prompt": "Given:\n```python\nclass Box:\n    def __init__(self, mass):\n        self._mass = mass\n\nb1 = Box(10)\nb2 = b1\nb2._mass = 25\nprint(b1._mass)\n```\n**State** the value printed by this code.",
          "options": [
            "10",
            "25",
            "35",
            "None"
          ],
          "answerIndex": 1,
          "explanation": "`b2 = b1` copies the object reference, not the object itself. Changing `b2._mass` mutates the same Heap object referenced by `b1`, so `25` is printed."
        },
        {
          "id": "B3.1.4-Q2",
          "type": "self_mark",
          "commandTerm": "List",
          "marks": 3,
          "prompt": "Consider the class definition:\n```python\nclass Passenger:\n    def __init__(self, name, email, price):\n        self._passenger_name = name\n        self._email = email\n        self._ticket_price = price\n```\n**List** the operations carried out when `p1 = Passenger(\"Conejo Jorge\", \"st34@one2seven.org\", 240)` is run.",
          "hint": "Break the execution into 3 crisp, ordered runtime operations (memory allocation -> constructor attribute assignment -> binding reference to p1).",
          "rubric": [
            "1 mark: Allocates memory on the Heap to instantiate a new `Passenger` object.",
            "1 mark: Calls the `__init__` constructor with the arguments, setting `self._passenger_name` to `\"Conejo Jorge\"`, `self._email` to `\"st34@one2seven.org\"`, and `self._ticket_price` to `240`.",
            "1 mark: Assigns the memory reference of the newly created object to the variable `p1`."
          ],
          "modelAnswer": "1. Memory is allocated on the Heap for a new `Passenger` object.\n2. The `__init__` constructor executes with the passed arguments, initializing `self._passenger_name = \"Conejo Jorge\"`, `self._email = \"st34@one2seven.org\"`, and `self._ticket_price = 240`.\n3. The reference (memory address) of the initialized object is stored in variable `p1`."
        },
        {
          "id": "B3.1.4-Q3",
          "type": "self_mark",
          "commandTerm": "Construct",
          "marks": 4,
          "prompt": "A `SalesPerson` class initializes `self._id` from a parameter and `self._sales = []` to store monthly totals. **Construct** the Python method `calculate_highest(self)` that returns the highest monthly sales figure in `self._sales` (returning `0` if the list is empty), without using Python's built-in `max()` function.",
          "hint": "Watch the IB constraint: NO built-in `max()`! Handle the empty-list edge case, initialize `highest`, loop through `self._sales`, update when larger, and return `highest`.",
          "rubric": [
            "1 mark: Correct method signature `def calculate_highest(self):` and empty-list guard returning `0`.",
            "1 mark: Initializes `highest` to `self._sales[0]` (or `0` if non-negative sales assumed).",
            "1 mark: Iterates through every figure in `self._sales` using a loop and compares `figure > highest`.",
            "1 mark: Updates `highest = figure` when greater and returns `highest` after the loop completes (without calling `max()`)."
          ],
          "modelAnswer": "```python\ndef calculate_highest(self):\n    if len(self._sales) == 0:\n        return 0\n    highest = self._sales[0]\n    for amount in self._sales:\n        if amount > highest:\n            highest = amount\n    return highest\n```"
        }
      ]
    },
    {
      "id": "B3.1.5",
      "subtopicGroup": "B3.1 Fundamentals of OOP for a single class",
      "level": "SL",
      "title": "Encapsulation, Information Hiding & Access Modifiers",
      "shortTitle": "Encapsulation & Access Control",
      "statement": "Explain and apply the concepts of encapsulation and information hiding in OOP.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Think of a bank vault with a teller window. You don't let strangers walk straight into the vault and scribble any number onto the ledger (`account._balance = -99999`). Encapsulation wraps data and methods together; information hiding locks the vault door (`private`) and forces every read or change through validated teller windows (getters, setters, and `@property`).",
        "codeCompare": {
          "title": "Encapsulation & Access Control (IB Python vs. Java)",
          "python": "class BankAccount:\n    def __init__(self, balance):\n        self._balance = max(0, balance)  # IB private convention (_)\n        # Note: self.__pin triggers Python name mangling (_BankAccount__pin)\n\n    @property\n    def balance(self):                   # Controlled getter\n        return self._balance\n\n    def deposit(self, amount):           # Validated mutator\n        if amount > 0:\n            self._balance += amount\n            return True\n        return False",
          "java": "public class BankAccount {\n    private double balance; // Compiler-enforced private\n\n    public BankAccount(double balance) {\n        this.balance = Math.max(0, balance);\n    }\n\n    public double getBalance() {         // Public getter\n        return this.balance;\n    }\n\n    public boolean deposit(double amount) {\n        if (amount > 0) {\n            this.balance += amount;\n            return true;\n        }\n        return false;\n    }\n}",
          "note": "Important IB Exam Rule: IB Python Option B papers use a SINGLE leading underscore (`self._email`, `self._balance`) to mark private attributes by convention. Double underscores (`self.__x`) trigger name mangling, while Java enforces `private` at compile time."
        },
        "keyPoints": [
          "Encapsulation bundles an object's attributes and methods together inside a class; information hiding restricts direct external access to internal state.",
          "Public members (`+`) form the stable external interface; private members (`-`) hide internal representation so invalid values cannot corrupt object state.",
          "Accessor (getter) and mutator (setter / `@property`) methods let a class validate inputs (e.g., rejecting negative withdrawals) and change internal storage without breaking caller code.",
          "In IB Python exams, a single leading underscore (`self._id`) identifies a private attribute; `@property` provides clean Pythonic read/write gates."
        ],
        "examTip": "IB Specimen Paper 2 directly asks: 'Outline two consequences of declaring an attribute as private.' Top marks always cover: (1) direct external read/modification is prevented/discouraged, protecting data integrity, and (2) external classes must use public getter/setter methods (which can validate changes or enforce read-only access).",
        "vocab": [
          {
            "term": "Information Hiding",
            "def": "Concealing an object's internal attributes and implementation details so external code cannot directly depend on or corrupt them."
          },
          {
            "term": "Access Modifier",
            "def": "A keyword or naming convention (`public`, `private`, `protected`; `_attr` in IB Python) controlling which scopes may access a class member."
          },
          {
            "term": "Accessor (Getter)",
            "def": "A public method (or `@property`) that safely returns the value of a private attribute."
          },
          {
            "term": "Mutator (Setter)",
            "def": "A public method that validates and updates a private attribute while preserving the object's invariants."
          }
        ]
      },
      "simId": "B3.1.5",
      "experiments": [
        "In the Encapsulation Firewall, attempt a direct attack (`acc._balance = -500`) in 'Unprotected Public' mode vs. 'Encapsulated Private' mode.",
        "Send valid (`+150`) and invalid (`-40`, `withdraw 9999`) requests through the public `deposit()` / `withdraw()` gates and watch the validation rule log.",
        "Refactor internal storage from `_balance_dollars` to `_balance_cents` inside the class and verify external driver code calling `acc.balance` keeps working untouched."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Encapsulation vs. Information Hiding",
            "back": "Encapsulation bundles data and methods in one class; information hiding restricts direct external access to internal members."
          },
          {
            "front": "IB Python Private Attribute Convention",
            "back": "A single leading underscore (`self._balance`, `self._email`) signals that an attribute is private to the class."
          },
          {
            "front": "Role of a Validated Setter / Mutator",
            "back": "Intercepts updates to check rules (e.g., `amount > 0`) before changing private state, preserving data integrity."
          },
          {
            "front": "How to Make a Read-Only Attribute in Python",
            "back": "Store it as `self._id` and expose ONLY a `@property` getter (or `get_id()`) with no setter method."
          }
        ],
        "matcher": [
          {
            "term": "Private attribute (`self._pin`)",
            "def": "Hidden internal state that external code should not access directly"
          },
          {
            "term": "Public getter (`@property def balance`)",
            "def": "Controlled read interface exposing state safely without allowing raw overwrites"
          },
          {
            "term": "Validated mutator (`withdraw(amt)`)",
            "def": "Public method enforcing business rules before modifying internal data"
          },
          {
            "term": "Name mangling (`self.__secret`)",
            "def": "Python mechanism rewriting `__secret` to `_ClassName__secret` to hinder accidental external/subclass clashes"
          }
        ],
        "mythbuster": [
          {
            "statement": "Making every attribute public is good OOP practice because it saves typing getter and setter methods.",
            "isTrue": false,
            "feedback": "False! Public attributes let external code inject invalid values (like negative ages or balances) and tightly couple callers to internal storage formats."
          },
          {
            "statement": "If a private attribute has a public getter but no setter, external code has read-only access to it.",
            "isTrue": true,
            "feedback": "True! Omitting a mutator prevents callers from altering fields like an employee's ID after construction."
          },
          {
            "statement": "In IB Paper 2 Option B (Python), a single leading underscore like `self._email` is used to denote a private attribute.",
            "isTrue": true,
            "feedback": "True! Official IB Python exam papers explicitly treat a leading underscore as the private attribute marker."
          },
          {
            "statement": "Encapsulation prevents a developer from changing how data is stored internally inside a class later on.",
            "isTrue": false,
            "feedback": "False! Encapsulation makes internal refactoring EASIER—as long as public method signatures stay the same, external code never breaks."
          }
        ],
        "quickQA": [
          {
            "q": "A `Patient` class stores `self._blood_type` privately and provides `get_blood_type(self)` but NO setter. What design goal does this achieve?",
            "options": [
              "Allows any external function to overwrite the blood type freely",
              "Enforces read-only access after construction so a patient's blood type cannot be accidentally altered",
              "Makes `Patient` an abstract class",
              "Shares one blood type across every patient in the hospital"
            ],
            "answerIndex": 1,
            "explanation": "Providing only a getter on a private attribute enforces controlled read-only access."
          },
          {
            "q": "Why does a `BankAccount` class validate `amount > 0` inside `deposit(self, amount)` instead of letting callers run `acc.balance += amount`?",
            "options": [
              "Python does not support the `+=` operator on floats",
              "Centralizing validation inside the mutator prevents negative or corrupted deposits from violating account integrity",
              "Getters cannot read positive numbers",
              "Public attributes cannot be printed"
            ],
            "answerIndex": 1,
            "explanation": "Validated mutators ensure every state change obeys domain invariants in one place."
          }
        ]
      },
      "pythonLab": {
        "title": "Encapsulated BankAccount with @property & Validation",
        "code": "# Pure Python: Encapsulation & Information Hiding with Validation\n\nclass BankAccount:\n    def __init__(self, owner, opening_balance):\n        self._owner = owner\n        # IB Python convention: leading underscore marks private attributes\n        self._balance = opening_balance if opening_balance >= 0 else 0.0\n\n    @property\n    def balance(self):\n        \"\"\"Controlled read-only getter for _balance.\"\"\"\n        return self._balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            print(f\"Rejected deposit of {amount}: must be positive.\")\n            return False\n        self._balance += amount\n        return True\n\n    def withdraw(self, amount):\n        if amount <= 0 or amount > self._balance:\n            print(f\"Rejected withdrawal of {amount}: invalid or insufficient funds.\")\n            return False\n        self._balance -= amount\n        return True\n\nacc = BankAccount(\"Maya\", 200.0)\nacc.deposit(75.0)\nacc.withdraw(-20.0)\nacc.withdraw(500.0)\nacc.withdraw(125.0)\nprint(f\"Final verified balance for {acc._owner}: ${acc.balance:.2f}\")",
        "output": "Rejected withdrawal of -20.0: invalid or insufficient funds.\nRejected withdrawal of 500.0: invalid or insufficient funds.\nFinal verified balance for Maya: $150.00",
        "challenge": "Add a private _daily_limit = 300.0 attribute and update withdraw() so it also rejects any single withdrawal exceeding _daily_limit."
      },
      "examQuestions": [
        {
          "id": "B3.1.5-Q1",
          "type": "auto_multi",
          "commandTerm": "List",
          "marks": 2,
          "prompt": "A developer changes an attribute in `StudentRecord` from public (`gpa`) to private (`_gpa`) and adds a validated `set_gpa(val)` method. **List** two direct benefits of this change.",
          "options": [
            "Invalid values (such as `-2.5` or `9.0`) can be blocked inside `set_gpa()` before corrupting the object's state",
            "The program automatically runs 10× faster on the CPU",
            "Internal storage of `_gpa` can later be refactored without breaking external code that calls the public methods",
            "All `StudentRecord` objects now share the exact same GPA value"
          ],
          "correctIndices": [
            0,
            2
          ],
          "explanation": "Information hiding protects state integrity via validation and decouples internal representation from external callers."
        },
        {
          "id": "B3.1.5-Q2",
          "type": "self_mark",
          "commandTerm": "Outline",
          "marks": 2,
          "prompt": "In a `Passenger` class, the leading underscore in `self._email = email` identifies `_email` as a private attribute. **Outline** two consequences of declaring an attribute as private.",
          "hint": "Directly aligned to IB Specimen Paper 2! Mention restricted direct access from outside the class AND requiring public accessor/mutator methods.",
          "rubric": [
            "1 mark: The attribute cannot (or should not) be directly accessed or modified by external classes/driver code, protecting the integrity and security of the object's state.",
            "1 mark: External code must interact with the attribute through controlled public getter/setter methods (which can enforce validation or make it read-only)."
          ],
          "modelAnswer": "First, declaring `_email` as private restricts direct access or modification from outside the `Passenger` class, preventing accidental corruption or unauthorized changes to the object's state. Second, external code must read or update `_email` through public accessor/mutator methods, allowing the class to validate new email formats or enforce read-only access."
        },
        {
          "id": "B3.1.5-Q3",
          "type": "self_mark",
          "commandTerm": "Construct",
          "marks": 4,
          "prompt": "A `Thermostat` class has a private attribute `self._temp` (float, in °C) that must always remain between `10.0` and `30.0` inclusive. **Construct** the Python constructor `__init__(self, initial_temp)` and a public mutator `set_temp(self, new_temp)` that enforces this safe range and returns `True` if updated or `False` if rejected.",
          "hint": "Initialize `self._temp` safely in `__init__` (clamping or defaulting to a valid value like `20.0`), then validate `10.0 <= new_temp <= 30.0` in `set_temp`.",
          "rubric": [
            "1 mark: Correct `class Thermostat:` and `def __init__(self, initial_temp):` using private naming `self._temp`.",
            "1 mark: Constructor ensures `self._temp` starts in a valid range (e.g., sets default `20.0` or clamps if `initial_temp` is out of range).",
            "1 mark: `def set_temp(self, new_temp):` checks `if 10.0 <= new_temp <= 30.0:` before mutating `self._temp`.",
            "1 mark: Returns `True` when updated and leaves `self._temp` unchanged while returning `False` when out of range."
          ],
          "modelAnswer": "```python\nclass Thermostat:\n    def __init__(self, initial_temp):\n        if 10.0 <= initial_temp <= 30.0:\n            self._temp = initial_temp\n        else:\n            self._temp = 20.0\n\n    def set_temp(self, new_temp):\n        if 10.0 <= new_temp <= 30.0:\n            self._temp = new_temp\n            return True\n        return False\n```"
        }
      ]
    },
    {
      "id": "B3.2.1",
      "subtopicGroup": "B3.2 Fundamentals of OOP for multiple classes (HL only)",
      "level": "HL",
      "title": "Inheritance, Hierarchies & Access Modifiers",
      "shortTitle": "Inheritance & Access",
      "statement": "Explain and apply the concept of inheritance in OOP to promote code reusability.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Imagine building an ElectricCar and a CargoTruck. Both have a registration plate, max speed, and a `drive()` method—copy-pasting that code into both classes means fixing every bug twice! Inheritance lets a child class (subclass) inherit shared attributes and methods from a parent class (superclass) in an 'is-a' hierarchy, then reuse parent initialization with `super()` and add specialized features.",
        "codeCompare": {
          "title": "Extending a Parent Class with super()",
          "python": "class Vehicle:\n    def __init__(self, reg_no, max_speed):\n        self._reg_no = reg_no          # Protected/private convention\n        self._max_speed = max_speed\n\n    def describe(self):\n        return f\"{self._reg_no} ({self._max_speed} km/h)\"\n\nclass ElectricCar(Vehicle):            # Inherits from Vehicle\n    def __init__(self, reg_no, max_speed, kwh):\n        super().__init__(reg_no, max_speed)\n        self._kwh = kwh\n\n    def range_est(self):\n        return self._kwh * 6",
          "java": "public class Vehicle {\n    protected String regNo;            // Accessible to subclasses\n    private int maxSpeed;              // Hidden even from subclasses\n\n    public Vehicle(String regNo, int maxSpeed) {\n        this.regNo = regNo;\n        this.maxSpeed = maxSpeed;\n    }\n    public String describe() {\n        return regNo + \" (\" + maxSpeed + \" km/h)\";\n    }\n}\n\npublic class ElectricCar extends Vehicle {\n    private int kwh;\n    public ElectricCar(String regNo, int maxSpeed, int kwh) {\n        super(regNo, maxSpeed);\n        this.kwh = kwh;\n    }\n}",
          "note": "In OOP theory (and Java), access modifiers control subclass visibility: `public` (anywhere), `protected` (class + subclasses + package), `default`/package-private (same package only), and `private` (declaring class ONLY—subclasses must use inherited getters/setters). In Python, `_attr` is convention-protected/private while `__attr` is name-mangled to shield it from subclass collisions."
        },
        "keyPoints": [
          "Inheritance models an 'is-a' hierarchical relationship between a superclass (parent) and subclass (child), promoting code reuse and reducing duplication.",
          "Calling `super().__init__(...)` invokes the parent constructor so shared attributes are initialized cleanly without duplicating setup logic.",
          "Access modifier visibility across inheritance: `public` (`+`) is visible everywhere; `protected` (`#`) is visible to the class and its subclasses; `default` (package) is visible only within the same package; `private` (`-`) is inaccessible directly even to subclasses.",
          "Overusing deep inheritance trees creates tight coupling ('fragile base class' problem)—if a child isn't genuinely a subtype ('is-a'), prefer composition instead."
        ],
        "examTip": "HL B3.2.1 explicitly mentions all four access modifiers: `private`, `public`, `protected`, and `default`! Memorize the 4×4 visibility grid (Same Class / Same Package / Subclass in Other Package / External World)—IB loves testing why a subclass can access a `protected` parent field directly but must use a getter for a `private` parent field.",
        "vocab": [
          {
            "term": "Inheritance ('is-a')",
            "def": "An OOP mechanism allowing a child class (subclass) to acquire attributes and methods from a parent class (superclass) and extend them."
          },
          {
            "term": "Superclass / Subclass",
            "def": "The general parent class being extended (superclass) and the specialized child class that inherits from it (subclass)."
          },
          {
            "term": "`super()`",
            "def": "A built-in proxy call used inside a subclass to invoke the parent class's constructor or methods cleanly."
          },
          {
            "term": "Protected Access (`#`)",
            "def": "An access level that hides a member from unrelated external code while still granting direct access to inheriting subclasses."
          }
        ]
      },
      "simId": "B3.2.1",
      "experiments": [
        "Toggle between Parent Class, Child Subclass (Same Package), Child Subclass (Other Package), and External Caller in the Access Matrix to inspect which modifiers allow access.",
        "Click 'Step super().__init__()' on `ElectricCar` to trace how parent attributes initialize before child-only attributes (`_battery_kwh`) attach to `self`.",
        "Try direct access to a `private` parent field from the subclass and watch the recommended fix (calling the inherited public/protected getter)."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "What relationship does Inheritance represent?",
            "back": "An 'is-a' hierarchical relationship (e.g., an `ElectricCar` IS-A `Vehicle`). UML arrow: solid line with hollow triangle pointing to the parent."
          },
          {
            "front": "Why call `super().__init__(...)` inside a subclass constructor?",
            "back": "To delegate initialization of inherited parent attributes to the parent's constructor, avoiding duplicated setup code."
          },
          {
            "front": "`protected` vs. `private` under Inheritance",
            "back": "`protected` members can be accessed directly inside subclasses; `private` members are restricted to the declaring class only (subclasses must use getters/setters)."
          },
          {
            "front": "`default` (Package-Private) Access",
            "back": "Accessible to classes inside the same package/module namespace, but NOT accessible to subclasses or external classes in a different package."
          }
        ],
        "matcher": [
          {
            "term": "public (+)",
            "def": "Accessible from the declaring class, all subclasses, and any unrelated external code"
          },
          {
            "term": "protected (#)",
            "def": "Accessible inside the declaring class, same package, and all subclasses—even in other packages"
          },
          {
            "term": "default (package)",
            "def": "Accessible inside the same package only; blocked from subclasses in different packages"
          },
          {
            "term": "private (-)",
            "def": "Accessible strictly inside the declaring class; subclasses cannot touch it directly"
          }
        ],
        "mythbuster": [
          {
            "statement": "A subclass can directly access a `private` attribute declared in its parent class without needing a getter or setter.",
            "isTrue": false,
            "feedback": "False! In strict OOP access control, `private` members belong exclusively to the declaring class—subclasses must use `protected` or public accessor methods."
          },
          {
            "statement": "In UML class diagrams, an inheritance arrow points FROM the subclass TO the superclass with a hollow triangular arrowhead.",
            "isTrue": true,
            "feedback": "True! The hollow triangle (`◁──`) always points upward toward the parent (generalized) class."
          },
          {
            "statement": "Calling `super().__init__()` in Python lets a child class reuse its parent's initialization logic without rewriting those assignments.",
            "isTrue": true,
            "feedback": "True! `super()` cleanly delegates shared setup to the parent class."
          },
          {
            "statement": "If a `Car` has an `Engine`, `Car` should inherit from `Engine` (`class Car(Engine)`).",
            "isTrue": false,
            "feedback": "False! A Car is NOT an Engine—that is a 'has-a' relationship (composition), not an 'is-a' inheritance hierarchy."
          }
        ],
        "quickQA": [
          {
            "q": "A `User` superclass stores `password_hash` as `private` and `audit_log` as `protected`. An `AdminUser` subclass sits in another package. Which member can `AdminUser` access directly?",
            "options": [
              "Both `password_hash` and `audit_log`",
              "Only `audit_log` (`protected`); `password_hash` (`private`) requires a parent method",
              "Only `password_hash`",
              "Neither member"
            ],
            "answerIndex": 1,
            "explanation": "`protected` allows direct access by subclasses across packages, whereas `private` restricts direct access strictly to `User` itself."
          },
          {
            "q": "What happens in Python if `ElectricCar.__init__` forgets to call `super().__init__(reg_no, max_speed)` and then calls an inherited method using `self._reg_no`?",
            "options": [
              "Python automatically guesses a registration number",
              "Python raises an `AttributeError` because `Vehicle.__init__` never ran to create `self._reg_no`",
              "Python silently converts `ElectricCar` into a `Vehicle`",
              "It sets `_reg_no` to `0`"
            ],
            "answerIndex": 1,
            "explanation": "In Python, a subclass constructor replaces the parent's `__init__` unless `super().__init__(...)` is explicitly called, leaving parent attributes uninitialized."
          }
        ]
      },
      "pythonLab": {
        "title": "Vehicle → ElectricCar & CargoTruck Hierarchy with super()",
        "code": "# Pure Python: Inheritance & super() Code Reusability\n\nclass Vehicle:\n    def __init__(self, reg_no, max_speed):\n        self._reg_no = reg_no          # Protected/private convention in IB Python\n        self._max_speed = max_speed\n        self._mileage = 0\n\n    def drive(self, km):\n        self._mileage += km\n\n    def summary(self):\n        return f\"[{self._reg_no}] max {self._max_speed} km/h | {self._mileage} km\"\n\n\nclass ElectricCar(Vehicle):\n    def __init__(self, reg_no, max_speed, battery_kwh):\n        super().__init__(reg_no, max_speed)   # Reuse parent constructor\n        self._battery_kwh = battery_kwh\n\n    def charge_status(self):\n        return f\"{self._reg_no} battery capacity: {self._battery_kwh} kWh\"\n\n\nclass CargoTruck(Vehicle):\n    def __init__(self, reg_no, max_speed, max_tons):\n        super().__init__(reg_no, max_speed)\n        self._max_tons = max_tons\n\n    def can_haul(self, tons):\n        return tons <= self._max_tons\n\n\nev = ElectricCar(\"EV-404\", 210, 82)\ntruck = CargoTruck(\"TR-900\", 120, 18.5)\n\nev.drive(140)      # Inherited directly from Vehicle\ntruck.drive(320)   # Inherited directly from Vehicle\n\nprint(ev.summary())\nprint(ev.charge_status())\nprint(truck.summary())\nprint(\"Truck can haul 15t?\", truck.can_haul(15), \"| 22t?\", truck.can_haul(22))",
        "output": "[EV-404] max 210 km/h | 140 km\nEV-404 battery capacity: 82 kWh\n[TR-900] max 120 km/h | 320 km\nTruck can haul 15t? True | 22t? False",
        "challenge": "Add a third subclass `HybridCar(ElectricCar)` that adds a `self._fuel_liters` attribute via `super().__init__()` and a `refuel(liters)` method."
      },
      "examQuestions": [
        {
          "id": "B3.2.1-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A parent class `Account` declares a member that must remain hidden from unrelated external classes, yet remain directly accessible to subclasses such as `SavingsAccount` in another package. **Identify** the appropriate access modifier.",
          "options": [
            "private",
            "protected",
            "default (package-private)",
            "public"
          ],
          "answerIndex": 1,
          "explanation": "`protected` hides a member from the unrelated external world while granting direct access to inheriting subclasses even across packages."
        },
        {
          "id": "B3.2.1-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "A university system has a parent class `Person` and two child classes `Student` and `Lecturer`. **Explain** how inheritance promotes code reusability and maintainability in this design.",
          "hint": "Give 3 linked points: shared attributes/methods live once in `Person`, subclasses extend with specialized features via `super()`, and bug fixes/updates propagate automatically.",
          "rubric": [
            "1 mark: Common attributes and methods (e.g., `_name`, `_email`, `get_contact()`) are written once in the superclass `Person` instead of duplicated in both `Student` and `Lecturer`.",
            "1 mark: Subclasses extend `Person` (calling `super().__init__`) to inherit that tested functionality while adding only role-specific members (e.g., `gpa` or `office_hours`).",
            "1 mark: Maintainability improves because fixing a bug or changing shared logic in `Person` automatically updates every subclass without editing multiple files."
          ],
          "modelAnswer": "Common attributes and methods such as `_name`, `_email`, and `get_contact()` are defined once inside the `Person` superclass rather than duplicated across `Student` and `Lecturer`. Each subclass extends `Person` and invokes `super().__init__()` to reuse the parent's initialization and methods while adding only specialized fields like `_gpa` or `_department`. Because shared behaviour resides in a single place, fixing a bug or updating validation in `Person` automatically applies to all subclasses, reducing maintenance effort and inconsistency."
        },
        {
          "id": "B3.2.1-Q3",
          "type": "self_mark",
          "commandTerm": "Construct",
          "marks": 4,
          "prompt": "A parent class `Staff` has constructor `__init__(self, name, base_salary)` storing `self._name` and `self._base_salary`, and a method `get_pay(self)` returning `self._base_salary`. **Construct** a Python subclass `Manager(Staff)` that takes `(self, name, base_salary, bonus)`, calls the parent constructor via `super()`, stores `self._bonus`, and defines `get_annual_package(self)` returning `(self._base_salary * 12) + self._bonus`.",
          "hint": "Check every required identifier: `class Manager(Staff):`, `super().__init__(name, base_salary)`, `self._bonus = bonus`, and `get_annual_package(self)`.",
          "rubric": [
            "1 mark: Correct subclass header `class Manager(Staff):`.",
            "1 mark: Constructor signature `def __init__(self, name, base_salary, bonus):` calling `super().__init__(name, base_salary)`.",
            "1 mark: Stores specialized attribute `self._bonus = bonus`.",
            "1 mark: Correctly implements `def get_annual_package(self):` returning `(self._base_salary * 12) + self._bonus` (or `self.get_pay() * 12 + self._bonus`)."
          ],
          "modelAnswer": "```python\nclass Manager(Staff):\n    def __init__(self, name, base_salary, bonus):\n        super().__init__(name, base_salary)\n        self._bonus = bonus\n\n    def get_annual_package(self):\n        return (self._base_salary * 12) + self._bonus\n```"
        }
      ]
    },
    {
      "id": "B3.2.2",
      "subtopicGroup": "B3.2 Fundamentals of OOP for multiple classes (HL only)",
      "level": "HL",
      "title": "Polymorphism: Dynamic Overriding & Static Overloading",
      "shortTitle": "Polymorphism & Overriding",
      "statement": "Construct code to model polymorphism and its various forms, such as method overriding.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "'Polymorphism' literally means 'many forms'. Press the single `send()` button on a list containing an Email, an SMS, and a Push notification: the caller writes one tiny loop (`for ch in channels: ch.send(msg)`), and at runtime each object automatically runs its own specialized version of `send()`—no messy `if/elif isinstance(...)` chains required!",
        "codeCompare": {
          "title": "Dynamic Overriding & Static Overloading Patterns",
          "python": "class Shape:\n    def area(self):\n        return 0\n\nclass Circle(Shape):\n    def __init__(self, r): self._r = r\n    def area(self):                    # Dynamic override\n        return 3.14159 * self._r ** 2\n\nclass Rect(Shape):\n    def __init__(self, w, h): self._w, self._h = w, h\n    def area(self):                    # Dynamic override\n        return self._w * self._h\n\n# Python achieves static-style overloading via default args / *args:\ndef discount(price, pct=0.10, coupon=0):\n    return price * (1 - pct) - coupon",
          "java": "class Shape {\n    public double area() { return 0; }\n}\nclass Circle extends Shape {\n    private double r;\n    @Override                          // Dynamic polymorphism (runtime)\n    public double area() { return Math.PI * r * r; }\n}\nclass Billing {\n    // Static polymorphism: method overloading (resolved at compile time)\n    public double discount(double p) { return p * 0.90; }\n    public double discount(double p, double pct) { return p * (1 - pct); }\n}",
          "note": "Dynamic polymorphism (method overriding) resolves WHICH subclass method runs at runtime based on the actual object type. Static polymorphism (method overloading) selects between same-named signatures at compile time (Java) or via default parameters / `*args` / `@singledispatch` in Python."
        },
        "keyPoints": [
          "Polymorphism allows objects of different classes to respond to the same method interface in class-specific ways, boosting flexibility and extensibility.",
          "Dynamic (runtime) polymorphism uses method overriding: a subclass redefines a parent method with the same signature, and runtime dispatch picks the true subclass implementation.",
          "Static (compile-time) polymorphism uses method overloading (multiple methods sharing a name with different parameter counts/types) to avoid runtime dispatch overhead; Python simulates this using default arguments and `*args`.",
          "Polymorphic loops let you add brand-new subclasses (e.g., `WhatsAppNotification`) without editing a single line of the existing dispatch loop (Open/Closed Principle)."
        ],
        "examTip": "HL B3.2.2 tests BOTH dynamic polymorphism (method overriding, resolved at runtime) AND static polymorphism (method overloading, resolved at compile time for efficiency). Never confuse the two words: OVERRIDING = same signature across parent/child (dynamic); OVERLOADING = same name, different parameters in one class (static).",
        "vocab": [
          {
            "term": "Polymorphism",
            "def": "The ability of different object types to be processed through a single uniform interface while executing behaviour specific to each object's class."
          },
          {
            "term": "Method Overriding (Dynamic)",
            "def": "Redefining an inherited parent method inside a subclass with the same signature so runtime dispatch executes the subclass's specialized version."
          },
          {
            "term": "Method Overloading (Static)",
            "def": "Defining multiple methods with the same name but different parameter signatures, resolved at compile time (emulated via default args/`*args` in Python)."
          },
          {
            "term": "Dynamic Dispatch",
            "def": "The runtime lookup mechanism that inspects an object's actual class to decide which overridden method body to execute."
          }
        ]
      },
      "simId": "B3.2.2",
      "experiments": [
        "Populate the Dispatch Queue with mixed `EmailNotification`, `SMSNotification`, and `PushNotification` objects, then step through the polymorphic loop watching the runtime lookup table resolve each `.send()` call.",
        "Add a brand-new `SlackNotification` subclass to the queue and confirm the caller loop requires ZERO edits.",
        "Switch to the 'Static vs. Dynamic' tab to compare compile-time signature matching (overloading) against runtime virtual-table lookup (overriding)."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Method Overriding vs. Method Overloading",
            "back": "Overriding: child redefines parent method with SAME signature (dynamic/runtime). Overloading: same method name with DIFFERENT parameter lists (static/compile-time)."
          },
          {
            "front": "How Python Handles Static-Style Overloading",
            "back": "Python does not keep multiple methods with the same name in one class; instead it uses default parameter values (`urgent=False`), `*args`, or `functools.singledispatch`."
          },
          {
            "front": "Why Dynamic Polymorphism Improves Extensibility",
            "back": "New subclasses can be dropped into existing collections and loops without modifying caller code or adding new `if/elif` type checks."
          },
          {
            "front": "Efficiency Advantage of Static Polymorphism",
            "back": "Because the exact method target is bound at compile time (early binding), it avoids the slight runtime lookup overhead of dynamic dispatch."
          }
        ],
        "sortIt": {
          "prompt": "Classify each characteristic under Dynamic Polymorphism (Overriding) or Static Polymorphism (Overloading):",
          "buckets": [
            "Dynamic (Overriding)",
            "Static (Overloading)"
          ],
          "cards": [
            {
              "text": "Resolved at runtime based on the actual object's class (late binding)",
              "bucket": "Dynamic (Overriding)"
            },
            {
              "text": "Resolved at compile time by matching argument count/types (early binding)",
              "bucket": "Static (Overloading)"
            },
            {
              "text": "Occurs across a parent-child inheritance hierarchy with identical signatures",
              "bucket": "Dynamic (Overriding)"
            },
            {
              "text": "Same method name with different parameter lists inside the same class",
              "bucket": "Static (Overloading)"
            },
            {
              "text": "Enables looping over mixed subclasses in one list calling `.calculate_pay()`",
              "bucket": "Dynamic (Overriding)"
            },
            {
              "text": "Avoids runtime vtable lookup overhead to maximize execution efficiency",
              "bucket": "Static (Overloading)"
            }
          ]
        },
        "cloze": {
          "prompt": "Complete the polymorphism mechanics summary:",
          "segments": [
            "In ",
            " polymorphism, a subclass uses method ",
            " to supply its own implementation of an inherited method, and the correct version is chosen at ",
            ". In contrast, ",
            " polymorphism uses method ",
            " so calls are resolved early at compile time."
          ],
          "answers": [
            "dynamic",
            "overriding",
            "runtime",
            "static",
            "overloading"
          ],
          "bank": [
            "dynamic",
            "overriding",
            "runtime",
            "static",
            "overloading",
            "encapsulation"
          ]
        },
        "quickQA": [
          {
            "q": "Given `shapes = [Circle(3), Rect(4, 5), Triangle(6, 2)]`, every class overrides `area()`. What happens when Python executes `total = sum(s.area() for s in shapes)`?",
            "options": [
              "Every object runs `Shape.area()` and returns `0`",
              "Dynamic dispatch invokes each object's own overridden `area()` method and sums the results",
              "Python raises a `TypeError` because the list holds different classes",
              "Only the first element's `area()` is computed"
            ],
            "answerIndex": 1,
            "explanation": "Dynamic polymorphism binds each `s.area()` call at runtime to the specific subclass implementation of `s`."
          },
          {
            "q": "What happens in Python if you define two methods named `def calc(self, a):` and `def calc(self, a, b):` inside the same class?",
            "options": [
              "Python runs both methods at once",
              "The second definition overwrites the first; Python uses default arguments (`def calc(self, a, b=0):`) instead",
              "Python automatically creates a subclass",
              "It triggers encapsulation"
            ],
            "answerIndex": 1,
            "explanation": "In Python, a later `def` with the same name in a class namespace replaces the earlier one; flexible parameter lists use default values or `*args`."
          }
        ]
      },
      "pythonLab": {
        "title": "Polymorphic Notification Dispatcher (Overriding + Default Args)",
        "code": "# Pure Python: Dynamic Polymorphism (Method Overriding) & Flexible Parameters\n\nclass Notification:\n    def __init__(self, recipient):\n        self._recipient = recipient\n\n    def send(self, message, urgent=False):\n        prefix = \"[URGENT] \" if urgent else \"\"\n        return f\"{prefix}Generic alert to {self._recipient}: {message}\"\n\n\nclass EmailNotification(Notification):\n    def send(self, message, urgent=False):\n        prefix = \"[PRIORITY EMAIL] \" if urgent else \"[EMAIL] \"\n        return f\"{prefix}To <{self._recipient}> :: {message}\"\n\n\nclass SMSNotification(Notification):\n    def send(self, message, urgent=False):\n        tag = \"!! \" if urgent else \"\"\n        return f\"[SMS {self._recipient}] {tag}{message[:24]}\"\n\n\nclass PushNotification(Notification):\n    def send(self, message, urgent=False):\n        sound = \"chime=ALERT\" if urgent else \"chime=soft\"\n        return f\"[PUSH @{self._recipient}] ({sound}) {message}\"\n\n\n# Heterogeneous collection: one interface, three runtime behaviours\nchannels = [\n    EmailNotification(\"maya@reef.edu\"),\n    SMSNotification(\"+49-555-0192\"),\n    PushNotification(\"shrimpy_app\")\n]\n\nfor ch in channels:\n    # Dynamic dispatch selects the subclass's overridden send() at runtime\n    print(ch.send(\"Server backup completed cleanly.\"))\n\nprint(\"--- Urgent dispatch (default arg overridden) ---\")\nprint(channels[0].send(\"Disk 98% full!\", urgent=True))",
        "output": "[EMAIL] To <maya@reef.edu> :: Server backup completed cleanly.\n[SMS +49-555-0192] Server backup completed \n[PUSH @shrimpy_app] (chime=soft) Server backup completed cleanly.\n--- Urgent dispatch (default arg overridden) ---\n[PRIORITY EMAIL] To <maya@reef.edu> :: Disk 98% full!",
        "challenge": "Add a `WebhookNotification(Notification)` subclass whose overridden `send()` formats a JSON-like payload string, append it to `channels`, and confirm the existing loop dispatches it unchanged."
      },
      "examQuestions": [
        {
          "id": "B3.2.2-Q1",
          "type": "auto_number",
          "commandTerm": "Trace",
          "marks": 2,
          "prompt": "Trace the polymorphic Python code below and enter the exact integer printed:\n```python\nclass Worker:\n    def pay(self, hrs): return hrs * 10\n\nclass Senior(Worker):\n    def pay(self, hrs): return hrs * 25\n\nclass Intern(Worker):\n    def pay(self, hrs): return hrs * 8\n\nteam = [Worker(), Senior(), Intern()]\ntotal = 0\nfor person in team:\n    total += person.pay(4)\nprint(total)\n```",
          "expected": 172,
          "tolerance": 0,
          "working": "Worker.pay(4) = 40; Senior.pay(4) = 100; Intern.pay(4) = 32. Total = 40 + 100 + 32 = 172."
        },
        {
          "id": "B3.2.2-Q2",
          "type": "self_mark",
          "commandTerm": "Distinguish",
          "marks": 3,
          "prompt": "**Distinguish** between dynamic polymorphism and static polymorphism in OOP.",
          "hint": "Contrast them across three axes: mechanism (overriding vs. overloading), binding time (runtime vs. compile time), and primary benefit (flexibility/extensibility vs. execution efficiency).",
          "rubric": [
            "1 mark: Dynamic polymorphism is implemented via method overriding across an inheritance hierarchy, whereas static polymorphism is implemented via method overloading (different parameter signatures for the same name).",
            "1 mark: Dynamic polymorphism is resolved at runtime (late binding) based on the object's actual type, whereas static polymorphism is resolved at compile time (early binding).",
            "1 mark: Dynamic polymorphism maximizes flexibility/extensibility for heterogeneous object collections, whereas static polymorphism avoids runtime dispatch lookup overhead for efficiency."
          ],
          "modelAnswer": "Dynamic polymorphism is achieved through method overriding between a superclass and subclasses and is resolved at runtime (late binding) based on the actual object type, enabling flexible processing of heterogeneous collections. In contrast, static polymorphism is achieved through method overloading (same method name with different parameter signatures) and is resolved at compile time (early binding), avoiding runtime lookup overhead to maximize efficiency."
        },
        {
          "id": "B3.2.2-Q3",
          "type": "self_mark",
          "commandTerm": "Construct",
          "marks": 4,
          "prompt": "A streaming app has a superclass `MediaItem` with `def play(self):` returning `\"Playing media\"`. **Construct** two subclasses `Song(MediaItem)` (storing `_title`) and `Podcast(MediaItem)` (storing `_host`) that each override `play(self)` to return a distinct string, plus a function `play_all(items)` that loops through a list of `MediaItem` objects and prints each `play()` result polymorphically.",
          "hint": "Keep it clean: inherit from `MediaItem`, override `play(self)` with exact same signature in both subclasses, and write one simple `for item in items: print(item.play())` loop.",
          "rubric": [
            "1 mark: `Song(MediaItem)` properly inherits and stores `self._title` in `__init__`.",
            "1 mark: `Podcast(MediaItem)` properly inherits and stores `self._host` in `__init__`.",
            "1 mark: Both subclasses override `def play(self):` with distinct, class-specific return strings.",
            "1 mark: `def play_all(items):` iterates through `items` and invokes `item.play()` polymorphically without `isinstance` type-checking branches."
          ],
          "modelAnswer": "```python\nclass Song(MediaItem):\n    def __init__(self, title):\n        self._title = title\n\n    def play(self):\n        return f\"Streaming song: {self._title}\"\n\nclass Podcast(MediaItem):\n    def __init__(self, host):\n        self._host = host\n\n    def play(self):\n        return f\"Streaming podcast hosted by {self._host}\"\n\ndef play_all(items):\n    for item in items:\n        print(item.play())\n```"
        }
      ]
    },
    {
      "id": "B3.2.3",
      "subtopicGroup": "B3.2 Fundamentals of OOP for multiple classes (HL only)",
      "level": "HL",
      "title": "Abstraction & Abstract Classes",
      "shortTitle": "Abstraction & Contracts",
      "statement": "Explain the concept of abstraction in OOP.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "When you drive a car, you use the steering wheel and pedals (the abstract interface) without needing to understand fuel injection or regenerative braking internals. In OOP, an abstract class defines a strict contract—'Every `PaymentProcessor` MUST provide a `charge(amount)` method'—and refuses to let anyone instantiate an incomplete blueprint!",
        "codeCompare": {
          "title": "Abstract Base Class Contract (Python abc vs. Java abstract)",
          "python": "from abc import ABC, abstractmethod\n\nclass PaymentProcessor(ABC):\n    @abstractmethod\n    def charge(self, amount):          # Contract: must be overridden\n        pass\n\n    def receipt(self, amount):         # Concrete shared method\n        return f\"Charged ${amount:.2f}\"\n\nclass CardProcessor(PaymentProcessor):\n    def charge(self, amount):\n        return f\"Card authorized: {self.receipt(amount)}\"\n\n# PaymentProcessor() -> raises TypeError (cannot instantiate abstract class)",
          "java": "public abstract class PaymentProcessor {\n    // Abstract method: no body, subclasses MUST implement\n    public abstract String charge(double amount);\n\n    // Concrete shared method allowed in abstract classes\n    public String receipt(double amount) {\n        return String.format(\"Charged $%.2f\", amount);\n    }\n}\n\npublic class CardProcessor extends PaymentProcessor {\n    @Override\n    public String charge(double amount) {\n        return \"Card authorized: \" + receipt(amount);\n    }\n}",
          "note": "In Python, inherit from `abc.ABC` and decorate required methods with `@abstractmethod`. Both Python and Java forbid direct instantiation of an abstract class and allow mixing abstract methods with shared concrete helper methods."
        },
        "keyPoints": [
          "Abstraction hides complex internal implementation details and exposes only the essential operations (interface) callers need.",
          "An abstract class establishes a common contract for subclasses: it cannot be instantiated directly, and every concrete subclass MUST implement all `@abstractmethod` signatures.",
          "Abstract classes can combine abstract methods (enforced contract) with shared concrete methods and attributes (code reuse).",
          "Enforcing contracts via abstraction enables modular, plug-and-play software where teams can swap implementations (e.g., Stripe vs. PayPal) safely."
        ],
        "examTip": "Students often blur Encapsulation and Abstraction on HL papers! Remember the clean split: **Encapsulation** hides *data* behind access modifiers to protect state integrity; **Abstraction** hides *implementation complexity* behind a high-level contract/interface (like an abstract class) so callers focus on *what* an object does rather than *how* it does it.",
        "vocab": [
          {
            "term": "Abstraction (OOP)",
            "def": "Simplifying complex systems by exposing only essential behaviours through a common interface while hiding low-level implementation details."
          },
          {
            "term": "Abstract Class",
            "def": "A base class (inheriting from `ABC` in Python) that cannot be instantiated directly and defines abstract methods subclasses must implement."
          },
          {
            "term": "Abstract Method",
            "def": "A method declared with a signature (`@abstractmethod`) and no concrete implementation, forcing subclasses to supply their own body."
          },
          {
            "term": "Concrete Subclass",
            "def": "A subclass that implements all inherited abstract methods so objects can safely be instantiated from it."
          }
        ]
      },
      "simId": "B3.2.3",
      "experiments": [
        "Try clicking 'Instantiate ReefSensor()' directly in the Abstract Contract Enforcer—observe the runtime `TypeError` blocking incomplete objects.",
        "Toggle OFF the `read_value()` implementation inside `DepthSensor` and attempt instantiation to see the contract violation alert fire immediately.",
        "Toggle `read_value()` back ON and run the modular `log_reading()` template method across both `TempSensor` and `DepthSensor`."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Can you instantiate an Abstract Class directly?",
            "back": "No! Abstract classes are incomplete contracts (`TypeError` in Python / compile error in Java); only concrete subclasses that implement every abstract method can be instantiated."
          },
          {
            "front": "Abstraction vs. Encapsulation",
            "back": "Abstraction hides implementation complexity behind a clean interface ('what' it does); Encapsulation bundles data & methods and restricts access ('protecting state')."
          },
          {
            "front": "How do you declare an abstract class in Python?",
            "back": "Import `ABC` and `abstractmethod` from `abc`, inherit `class MyBase(ABC):`, and decorate required methods with `@abstractmethod`."
          },
          {
            "front": "Can an abstract class contain concrete (implemented) methods?",
            "back": "Yes! Abstract classes commonly hold shared concrete helpers (like `log_reading()`) alongside `@abstractmethod` contracts."
          }
        ],
        "mythbuster": [
          {
            "statement": "An abstract class cannot contain any implemented (concrete) methods or attributes at all.",
            "isTrue": false,
            "feedback": "False! Abstract classes frequently combine abstract contract methods with shared concrete helper methods and attributes."
          },
          {
            "statement": "If a subclass of `ReefSensor(ABC)` forgets to implement an `@abstractmethod`, Python raises a `TypeError` when you try to instantiate that subclass.",
            "isTrue": true,
            "feedback": "True! Python enforces the abstract contract at instantiation time."
          },
          {
            "statement": "Abstraction forces every external caller to read the internal source code of a class before calling its methods.",
            "isTrue": false,
            "feedback": "False! Abstraction does the exact opposite—callers rely solely on the clean public contract without needing to know internal mechanics."
          },
          {
            "statement": "In UML diagrams, an abstract class name or abstract method is conventionally written in *italics* (or tagged `<<abstract>>`).",
            "isTrue": true,
            "feedback": "True! Standard UML italicizes abstract class names and abstract method signatures."
          }
        ],
        "cloze": {
          "prompt": "Complete the OOP abstraction summary:",
          "segments": [
            "Abstraction hides internal ",
            " complexity and exposes a clean common ",
            ". In Python, importing ",
            " and `@abstractmethod` prevents direct ",
            " of the base class and guarantees that every concrete ",
            " implements the required methods."
          ],
          "answers": [
            "implementation",
            "interface",
            "ABC",
            "instantiation",
            "subclass"
          ],
          "bank": [
            "implementation",
            "interface",
            "ABC",
            "instantiation",
            "subclass",
            "recursion"
          ]
        },
        "quickQA": [
          {
            "q": "A smart-home platform defines an abstract class `Appliance(ABC)` with `@abstractmethod def power_watts(self):`. Why is this better than a plain class with `pass`?",
            "options": [
              "It makes Python run on a GPU",
              "It enforces the contract so no developer can accidentally instantiate an `Appliance` subclass that forgot to implement `power_watts()`",
              "It deletes all private attributes",
              "It forces every appliance to use the exact same wattage"
            ],
            "answerIndex": 1,
            "explanation": "Using `ABC` and `@abstractmethod` turns a missing method from a silent bug (`None` returned) into an immediate, unmistakable `TypeError`."
          },
          {
            "q": "Which statement best contrasts Abstraction and Encapsulation?",
            "options": [
              "Abstraction focuses on hiding low-level complexity behind a common interface; Encapsulation focuses on bundling data and restricting unauthorized access",
              "Abstraction is only for Python; Encapsulation is only for Java",
              "Encapsulation forbids inheritance; Abstraction forbids methods",
              "They are identical synonyms with no distinction"
            ],
            "answerIndex": 0,
            "explanation": "Abstraction simplifies complexity via contracts/interfaces, whereas encapsulation protects internal state via access control."
          }
        ]
      },
      "pythonLab": {
        "title": "ReefSensor Abstract Base Class & Concrete Subclasses",
        "code": "# Pure Python: Abstraction Using Abstract Base Classes (abc module)\nfrom abc import ABC, abstractmethod\n\nclass ReefSensor(ABC):\n    def __init__(self, sensor_id):\n        self._sensor_id = sensor_id\n\n    @abstractmethod\n    def read_value(self):\n        \"\"\"Subclasses MUST implement how to read their specific hardware.\"\"\"\n        pass\n\n    def log_reading(self):\n        # Concrete template method relies on the abstract contract\n        return f\"Sensor {self._sensor_id} -> {self.read_value()}\"\n\n\nclass TempSensor(ReefSensor):\n    def __init__(self, sensor_id, celsius):\n        super().__init__(sensor_id)\n        self._celsius = celsius\n\n    def read_value(self):\n        return f\"{self._celsius:.1f} °C\"\n\n\nclass DepthSensor(ReefSensor):\n    def __init__(self, sensor_id, meters):\n        super().__init__(sensor_id)\n        self._meters = meters\n\n    def read_value(self):\n        return f\"{self._meters:.1f} m depth\"\n\n\n# 1. Attempting to instantiate the abstract class directly is blocked\ntry:\n    bad = ReefSensor(\"S-00\")\nexcept TypeError as err:\n    print(\"Blocked abstract instantiation:\", err)\n\n# 2. Concrete subclasses satisfy the contract cleanly\nsensors = [TempSensor(\"T-12\", 26.4), DepthSensor(\"D-07\", 14.8)]\nfor s in sensors:\n    print(s.log_reading())",
        "output": "Blocked abstract instantiation: Can't instantiate abstract class ReefSensor with abstract method read_value\nSensor T-12 -> 26.4 °C\nSensor D-07 -> 14.8 m depth",
        "challenge": "Add a third concrete subclass `SalinitySensor(ReefSensor)` that returns `f'{self._psu:.1f} PSU'`, and also test creating an incomplete `BrokenSensor(ReefSensor)` with no `read_value` to observe Python's `TypeError`."
      },
      "examQuestions": [
        {
          "id": "B3.2.3-Q1",
          "type": "auto_mcq",
          "commandTerm": "State",
          "marks": 1,
          "prompt": "A class `TransportMode(ABC)` declares `@abstractmethod def calculate_fare(self, km):`. A developer attempts to execute `t = TransportMode()`. **State** what happens.",
          "options": [
            "A valid `TransportMode` object is created with fare `0`",
            "A `TypeError` is raised because an abstract class with unimplemented abstract methods cannot be instantiated",
            "Python automatically picks a random subclass to instantiate",
            "The method becomes a static variable"
          ],
          "answerIndex": 1,
          "explanation": "Abstract classes exist as blueprints/contracts for subclasses and cannot be instantiated directly (`TypeError` in Python)."
        },
        {
          "id": "B3.2.3-Q2",
          "type": "self_mark",
          "commandTerm": "Distinguish",
          "marks": 2,
          "prompt": "**Distinguish** between abstraction and encapsulation in object-oriented programming.",
          "hint": "Keep the contrast razor sharp: hiding complexity behind a high-level interface ('what') vs. bundling and protecting internal state with access modifiers ('how data is guarded').",
          "rubric": [
            "1 mark: Abstraction hides complex implementation details and exposes only essential high-level operations/contracts (such as via abstract classes) so callers know *what* an object does without knowing *how*.",
            "1 mark: In contrast, encapsulation bundles data and methods inside a class and uses access modifiers (e.g., private/public) to restrict direct external modification and protect data integrity."
          ],
          "modelAnswer": "Abstraction focuses on hiding low-level implementation complexity behind a simplified common interface (for example, an abstract class defining required methods) so callers focus on *what* an object does rather than *how* it works. In contrast, encapsulation bundles attributes and methods together and applies access control (private/public) to restrict unauthorized external access and preserve object state integrity."
        },
        {
          "id": "B3.2.3-Q3",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 4,
          "prompt": "An e-commerce team plans to integrate four different shipping carriers (DHL, FedEx, UPS, LocalBike) now and add more later. **Explain** how an abstract class `ShippingCarrier` supports modular development across this team.",
          "hint": "Cover: (1) common contract via abstract methods, (2) prevents incomplete carrier classes, (3) enables parallel modular coding & polymorphic checkout code, (4) shared concrete helper methods.",
          "rubric": [
            "1 mark: Defines a standardized contract using abstract methods (e.g., `calculate_cost(weight)` and `track(code)`) that every carrier subclass must implement.",
            "1 mark: Prevents accidental bugs because the language blocks instantiating `ShippingCarrier` directly or any incomplete subclass missing required methods.",
            "1 mark: Enables modular parallel teamwork—each developer implements their carrier module independently while checkout code interacts only with the `ShippingCarrier` interface.",
            "1 mark: Allows new carriers to be plugged in later without rewriting existing checkout logic, while still sharing common concrete helpers (e.g., address formatting) in the base class."
          ],
          "modelAnswer": "An abstract class `ShippingCarrier` defines a strict common interface using abstract methods such as `calculate_cost(weight)` and `track(code)`, guaranteeing every carrier subclass exposes identical method signatures. Because abstract classes cannot be instantiated directly and incomplete subclasses raise an error, the system blocks broken carrier modules early. This supports modular development because different developers can build DHL, FedEx, and UPS classes independently while the checkout system relies solely on the abstract contract. Shared concrete helpers (like label formatting) can still live in `ShippingCarrier`, and future carriers can be plugged in without modifying existing checkout code."
        }
      ]
    },
    {
      "id": "B3.2.4",
      "subtopicGroup": "B3.2 Fundamentals of OOP for multiple classes (HL only)",
      "level": "HL",
      "title": "Composition vs. Aggregation in Class Relationships",
      "shortTitle": "Composition & Aggregation",
      "statement": "Explain the role of composition and aggregation in class relationships.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Not every relationship between two classes is 'is-a' inheritance—often one object 'has-a' collection of component objects! Ask one killer lifecycle test: **If I destroy the container, do the parts survive?** Delete a `Flight`, and the `Passenger` people still exist (**Aggregation**, hollow diamond `◇──`). Demolish a `House`, and its `Room` objects cease to exist with it (**Composition**, filled diamond `◆──`).",
        "codeCompare": {
          "title": "Aggregation (Passed In) vs. Composition (Created Inside)",
          "python": "# AGGREGATION (Weak 'has-a'): Passenger exists independently\nclass Flight:\n    def __init__(self, code):\n        self._code = code\n        self._passengers = []\n    def add_passenger(self, p):        # External object passed in\n        self._passengers.append(p)\n\n# COMPOSITION (Strong 'owns-a'): Rooms live & die with House\nclass House:\n    def __init__(self, addr):\n        self._addr = addr\n        self._rooms = [Room(\"Kitchen\"), Room(\"Study\")]  # Created inside",
          "java": "// AGGREGATION: accepts pre-existing Passenger reference\npublic class Flight {\n    private List<Passenger> passengers = new ArrayList<>();\n    public void addPassenger(Passenger p) {\n        this.passengers.add(p);\n    }\n}\n\n// COMPOSITION: instantiates and exclusively owns Room objects\npublic class House {\n    private final List<Room> rooms;\n    public House() {\n        this.rooms = List.of(new Room(\"Kitchen\"), new Room(\"Study\"));\n    }\n}",
          "note": "Code clue for IB exams: if objects are instantiated *outside* and passed in as parameters, it is typically **Aggregation**; if component objects are instantiated *inside* the container's constructor and never shared externally, it is **Composition**."
        },
        "keyPoints": [
          "Both aggregation and composition model 'has-a' (whole–part) relationships, allowing complex objects to be built from smaller, reusable component classes.",
          "Aggregation (UML hollow diamond `◇──` on the whole) is a weak relationship: component objects can exist independently and may belong to multiple containers (e.g., `Flight ◇── Passenger`, `Team ◇── Player`).",
          "Composition (UML filled diamond `◆──` on the whole) is a strong, tightly coupled ownership relationship: component objects are created by the container and cannot exist meaningfully outside it (e.g., `House ◆── Room`, `Order ◆── OrderLine`).",
          "Design principle: 'Favour composition over inheritance' when combining modular capabilities without locking classes into rigid hierarchies."
        ],
        "examTip": "IB Specimen Paper 2 HL directly asks: 'Outline the relationship between the `Passenger` and `Flight` classes.' Always name the exact relationship (**Aggregation**), explain the **whole–part ('has-a')** link (`Flight` stores a list of `Passenger` objects), AND give the **lifecycle independence test** (a `Passenger` object can exist independently if the `Flight` is cancelled/deleted)!",
        "vocab": [
          {
            "term": "Aggregation (`◇──`)",
            "def": "A weak 'has-a' relationship where component objects are referenced by a container but can exist independently of its lifecycle."
          },
          {
            "term": "Composition (`◆──`)",
            "def": "A strong 'part-of' ownership relationship where tightly coupled subcomponents are created inside the container and destroyed when it is destroyed."
          },
          {
            "term": "Whole–Part Relationship",
            "def": "A structural design pattern where a complex container class delegates responsibilities to smaller component objects."
          },
          {
            "term": "Lifecycle Coupling",
            "def": "The degree to which a part object's creation and destruction depend on its containing whole object."
          }
        ]
      },
      "simId": "B3.2.4",
      "experiments": [
        "In Aggregation Mode (`Flight ◇── Passenger`), click 'Delete Flight' and observe that the `Passenger` objects remain alive on the Heap and can immediately board a rebooked flight.",
        "Switch to Composition Mode (`SmartHome ◆── Room`), click 'Demolish SmartHome', and watch every owned `Room` object garbage-collect together with the house.",
        "Inspect the UML Diamond Indicator (`◇` vs. `◆`)—confirm the diamond ALWAYS sits attached to the *whole* (container) class, never the part."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "UML Symbol for Aggregation vs. Composition",
            "back": "Aggregation = hollow/unfilled diamond (`◇──`) on the container. Composition = solid/filled diamond (`◆──`) on the container."
          },
          {
            "front": "The Deletion (Lifecycle) Test",
            "back": "Delete the whole: if the parts survive independently -> Aggregation. If the parts are destroyed too -> Composition."
          },
          {
            "front": "Code Pattern Hint: Aggregation vs. Composition",
            "back": "Aggregation receives existing component objects via parameters; Composition instantiates component objects directly inside the container's `__init__`."
          },
          {
            "front": "Why 'Favour Composition Over Inheritance'?",
            "back": "Composition lets you assemble and swap component behaviours cleanly at runtime without creating brittle, deep inheritance chains."
          }
        ],
        "sortIt": {
          "prompt": "Classify each pair as Aggregation (independent parts) or Composition (tightly owned parts):",
          "buckets": [
            "Aggregation (◇──)",
            "Composition (◆──)"
          ],
          "cards": [
            {
              "text": "`Flight` and `Passenger` (passengers survive if a flight is cancelled)",
              "bucket": "Aggregation (◇──)"
            },
            {
              "text": "`House` and `Room` (rooms cannot exist once the house is demolished)",
              "bucket": "Composition (◆──)"
            },
            {
              "text": "`Playlist` and `Song` (deleting a playlist does not delete the songs)",
              "bucket": "Aggregation (◇──)"
            },
            {
              "text": "`Invoice` and `InvoiceLineItem` (line items have no existence outside their invoice)",
              "bucket": "Composition (◆──)"
            },
            {
              "text": "`UniversityDepartment` and `Professor` (professors still exist if a department closes)",
              "bucket": "Aggregation (◇──)"
            },
            {
              "text": "`HumanBody` and `Heart` (tightly coupled part lifecycle)",
              "bucket": "Composition (◆──)"
            }
          ]
        },
        "mythbuster": [
          {
            "statement": "In a UML diagram, the aggregation or composition diamond is placed on the PART class rather than the WHOLE class.",
            "isTrue": false,
            "feedback": "False! The diamond (`◇` or `◆`) is ALWAYS attached to the WHOLE (container) class—for example, `Flight ◇── Passenger`."
          },
          {
            "statement": "In composition, subcomponent objects are tightly coupled to the container and are destroyed when the container is destroyed.",
            "isTrue": true,
            "feedback": "True! Composition represents exclusive ownership and shared destruction lifecycle."
          },
          {
            "statement": "Aggregation and inheritance mean the exact same thing in OOP.",
            "isTrue": false,
            "feedback": "False! Inheritance is an 'is-a' subtype hierarchy (`ElectricCar` is-a `Vehicle`), whereas aggregation is a 'has-a' container relationship (`Flight` has-a `Passenger`)."
          },
          {
            "statement": "A `Student` object can simultaneously be aggregated by multiple `Course` objects.",
            "isTrue": true,
            "feedback": "True! Because aggregated parts are independent, multiple containers can hold references to the same `Student` instance."
          }
        ],
        "quickQA": [
          {
            "q": "A `Flight` object contains `self._passengers = []`, and driver code creates `p1 = Passenger(...)` before calling `flight.add_passenger(p1)`. If `flight` is cancelled and deleted, `p1` is rebooked on another flight. What relationship is this?",
            "options": [
              "Inheritance",
              "Composition",
              "Aggregation",
              "Static polymorphism"
            ],
            "answerIndex": 2,
            "explanation": "Because `Passenger` objects are created externally and continue to exist independently after the `Flight` is deleted, this is Aggregation."
          },
          {
            "q": "In a video game, `class Level:` instantiates `self._walls = [Wall(x, y) for ...]` inside `__init__`, and no other object references those `Wall` instances. When the `Level` ends and is deleted, all its `Wall` objects disappear. What relationship is this?",
            "options": [
              "Composition",
              "Aggregation",
              "Abstract interface",
              "Observer pattern"
            ],
            "answerIndex": 0,
            "explanation": "The `Wall` components are created inside, exclusively owned by, and destroyed with `Level`—classic Composition."
          }
        ]
      },
      "pythonLab": {
        "title": "Flight–Passenger Aggregation vs. SmartHome–Room Composition",
        "code": "# Pure Python: Aggregation (Independent Parts) vs. Composition (Owned Parts)\n\nclass Passenger:\n    def __init__(self, name, email):\n        self._name = name\n        self._email = email\n\n    def info(self):\n        return f\"{self._name} ({self._email})\"\n\n\nclass Flight:\n    \"\"\"AGGREGATION: Passengers exist independently outside this Flight.\"\"\"\n    def __init__(self, flight_code):\n        self._flight_code = flight_code\n        self._passengers = []\n\n    def board(self, passenger):\n        self._passengers.append(passenger)  # Stores reference to external object\n\n\nclass Room:\n    def __init__(self, label, area_m2):\n        self._label = label\n        self._area_m2 = area_m2\n\n    def describe(self):\n        return f\"{self._label} ({self._area_m2} m²)\"\n\n\nclass SmartHome:\n    \"\"\"COMPOSITION: Rooms are created inside and owned exclusively by SmartHome.\"\"\"\n    def __init__(self, address):\n        self._address = address\n        self._rooms = [\n            Room(\"Living Room\", 28),\n            Room(\"Lab Studio\", 16)\n        ]\n\n    def floorplan(self):\n        return f\"{self._address}: \" + \", \".join(r.describe() for r in self._rooms)\n\n\n# Aggregation demo: deleting the Flight leaves Passenger p1 alive\np1 = Passenger(\"Conejo Jorge\", \"st34@one2seven.org\")\nf1 = Flight(\"IB-2027\")\nf1.board(p1)\ndel f1\nprint(\"Aggregation — Passenger survives cancelled flight:\", p1.info())\n\n# Composition demo: SmartHome creates and owns its Rooms directly\nhome = SmartHome(\"42 Coral Lane\")\nprint(\"Composition —\", home.floorplan())\ndel home\nprint(\"Composition — Home deleted; internal Room objects are unreachable/destroyed.\")",
        "output": "Aggregation — Passenger survives cancelled flight: Conejo Jorge (st34@one2seven.org)\nComposition — 42 Coral Lane: Living Room (28 m²), Lab Studio (16 m²)\nComposition — Home deleted; internal Room objects are unreachable/destroyed.",
        "challenge": "Add a method `add_room(self, label, area_m2)` to `SmartHome` that instantiates `Room(label, area_m2)` inside `SmartHome` (preserving composition) and a `rebook(flight_a, flight_b, passenger)` helper showing `Passenger` moving between flights (aggregation)."
      },
      "examQuestions": [
        {
          "id": "B3.2.4-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A `ShoppingCart` holds a list of `Product` items from a store catalogue. If a user empties or deletes their `ShoppingCart`, the `Product` items remain in the store catalogue. **Identify** the UML relationship and symbol linking `ShoppingCart` to `Product`.",
          "options": [
            "Composition — filled diamond (`◆`) on `ShoppingCart`",
            "Aggregation — hollow diamond (`◇`) on `ShoppingCart`",
            "Inheritance — hollow triangle (`◁`) pointing to `Product`",
            "Aggregation — hollow diamond (`◇`) on `Product`"
          ],
          "answerIndex": 1,
          "explanation": "`Product` exists independently of `ShoppingCart` (Aggregation), and the hollow diamond sits on the container (`ShoppingCart`)."
        },
        {
          "id": "B3.2.4-Q2",
          "type": "self_mark",
          "commandTerm": "Outline",
          "marks": 2,
          "prompt": "In an airline booking system, a `Flight` object contains a list of `Passenger` objects (`self.passengers = []`). **Outline** the relationship between the `Passenger` and `Flight` classes.",
          "hint": "Directly inspired by IB Specimen Paper 2 HL Q9(b)! Name Aggregation AND explain the independent lifecycle of `Passenger`.",
          "rubric": [
            "1 mark: Identifies the relationship as **aggregation** (a weak 'has-a' / whole–part relationship where a `Flight` aggregates multiple `Passenger` objects).",
            "1 mark: Explains lifecycle independence—`Passenger` objects can exist independently of a specific `Flight` (e.g., if a flight is cancelled/deleted, the passenger still exists and can book another flight)."
          ],
          "modelAnswer": "The relationship between `Flight` and `Passenger` is **aggregation** (a weak 'has-a' relationship in which a `Flight` contains references to `Passenger` objects). Unlike composition, `Passenger` objects can exist independently of any single `Flight`—if a flight is cancelled or deleted, the `Passenger` objects still exist and can be assigned to other flights."
        },
        {
          "id": "B3.2.4-Q3",
          "type": "self_mark",
          "commandTerm": "Compare",
          "marks": 4,
          "prompt": "**Compare** aggregation and composition in object-oriented class design, using a concrete example of each.",
          "hint": "Remember 'Compare' requires BOTH similarities and differences! Include 1 similarity, 2 clear differences (lifecycle coupling + code/UML representation), and 1 concrete example of each.",
          "rubric": [
            "1 mark: Similarity — Both model 'has-a' (whole–part) relationships that build complex classes from smaller component objects without using inheritance.",
            "1 mark: Lifecycle difference — In aggregation, component objects exist independently of the container, whereas in composition, components are tightly coupled and destroyed when the container is destroyed.",
            "1 mark: Implementation/UML difference — Aggregation passes existing objects in (UML hollow diamond `◇`), whereas composition instantiates and exclusively owns parts inside the container (UML filled diamond `◆`).",
            "1 mark: Accurate concrete examples for both (e.g., `Flight`–`Passenger` or `Team`–`Player` for aggregation; `House`–`Room` or `Order`–`OrderLine` for composition)."
          ],
          "modelAnswer": "Both aggregation and composition model 'has-a' whole–part relationships that compose complex objects out of smaller reusable classes. However, they differ in lifecycle coupling: in aggregation, part objects can exist independently of the container (and may be shared), whereas in composition, parts are tightly coupled and cease to exist when the container is destroyed. In code and UML, aggregation typically receives pre-existing objects as parameters (shown with a hollow diamond `◇` on the whole), whereas composition creates its subcomponents inside the container's constructor (shown with a filled diamond `◆`). For example, a `Playlist` aggregating `Song` objects is aggregation because songs survive playlist deletion, while a `House` owning `Room` objects is composition because rooms cannot exist once the house is demolished."
        }
      ]
    },
    {
      "id": "B3.2.5",
      "subtopicGroup": "B3.2 Fundamentals of OOP for multiple classes (HL only)",
      "level": "HL",
      "title": "Common OOP Design Patterns (Singleton, Factory, Observer)",
      "shortTitle": "Design Patterns",
      "statement": "Explain commonly used design patterns in OOP.",
      "tabs": {
        "simulation": true,
        "practice": true,
        "pythonLab": true,
        "examPractice": true
      },
      "explainer": {
        "intuition": "Software engineers kept hitting the exact same architectural headaches across thousands of apps—so they named the best proven blueprints **Design Patterns**! **Singleton** guarantees one shared boss (like a single database pool or settings manager), **Factory** acts like a vending machine that constructs the right subclass from a label, and **Observer** works like a YouTube Subscribe button—one update automatically notifies every subscribed listener!",
        "codeCompare": {
          "title": "Singleton & Observer Patterns (Python vs. Java)",
          "python": "# SINGLETON (one global instance)\nclass Config:\n    _inst = None\n    def __new__(cls):\n        if cls._inst is None:\n            cls._inst = super().__new__(cls)\n        return cls._inst\n\n# OBSERVER (one-to-many event broadcast)\nclass Subject:\n    def __init__(self): self._subs = []\n    def subscribe(self, obs): self._subs.append(obs)\n    def notify(self, data):\n        for obs in self._subs: obs.update(data)",
          "java": "// SINGLETON (private constructor + static getInstance)\npublic class Config {\n    private static Config inst;\n    private Config() {}\n    public static Config getInstance() {\n        if (inst == null) inst = new Config();\n        return inst;\n    }\n}\n\n// OBSERVER (interface + subscriber list)\ninterface Observer { void update(double data); }\nclass Subject {\n    private List<Observer> subs = new ArrayList<>();\n    public void subscribe(Observer o) { subs.add(o); }\n    public void notifyAllSubs(double d) {\n        for (Observer o : subs) o.update(d);\n    }\n}",
          "note": "The IB 2027 HL spec explicitly spotlights three classic Gang-of-Four patterns: **Singleton** (Creational), **Factory** (Creational), and **Observer** (Behavioural). Know the recurring problem each solves AND its trade-offs!"
        },
        "keyPoints": [
          "Design patterns are reusable, language-independent architectural blueprints for solving recurring OOP design problems cleanly.",
          "Singleton (Creational): restricts a class to exactly ONE shared instance with a global access point—ideal for configuration managers, loggers, and hardware/database connection pools (trade-off: global state complicates unit testing).",
          "Factory (Creational): centralizes object creation inside a factory method/class so callers request an object by type/config without tightly coupling to concrete constructors.",
          "Observer (Behavioural): defines a one-to-many publish–subscribe link where a Subject maintains a list of Observers and pushes `update()` notifications automatically whenever its state changes—eliminating wasteful polling."
        ],
        "examTip": "On HL Paper 2, design-pattern questions usually hand you a realistic scenario and ask you to explain WHICH pattern fits and HOW it works mechanically. Quick radar: 'only one shared instance' → **Singleton**; 'create different subclasses dynamically without exposing constructors' → **Factory**; 'auto-notify multiple UI panels/subscribers on state change' → **Observer**.",
        "vocab": [
          {
            "term": "Design Pattern",
            "def": "A proven, reusable template for structuring classes and objects to solve a recurring software architecture problem."
          },
          {
            "term": "Singleton Pattern",
            "def": "A creational pattern ensuring a class has only one instance in memory and providing a single global access point to it."
          },
          {
            "term": "Factory Pattern",
            "def": "A creational pattern that encapsulates object instantiation logic in a dedicated factory method so client code stays decoupled from concrete subclasses."
          },
          {
            "term": "Observer Pattern",
            "def": "A behavioural pattern where a Subject automatically broadcasts state changes to all registered Observer subscribers via a common `update()` interface."
          }
        ]
      },
      "simId": "B3.2.5",
      "experiments": [
        "Mode 1 (Singleton): Click 'Request ConfigManager' 3 times and verify every caller receives the EXACT SAME Heap address (`0x7F01`), so flipping dark-mode updates every module.",
        "Mode 2 (Factory): Submit order strings (`'email'`, `'sms'`, `'push'`) to `AlertFactory.create()` and observe how client code stays decoupled from concrete constructor details.",
        "Mode 3 (Observer): Subscribe 3 live panels to `WeatherStation`, drag the temperature slider to 38°C, and watch all subscribed observers react simultaneously—then unsubscribe one panel and re-test."
      ],
      "practice": {
        "flashcards": [
          {
            "front": "Singleton Pattern — Problem & Mechanism",
            "back": "Prevents conflicting duplicate instances (e.g., loggers, config, DB pools) by hiding construction behind a single cached class instance (`_instance`)."
          },
          {
            "front": "Factory Pattern — Problem & Benefit",
            "back": "Decouples callers from concrete `Class(...)` instantiation so adding new subclasses only updates the central factory, not dozens of caller files."
          },
          {
            "front": "Observer Pattern — Problem & Benefit",
            "back": "Replaces wasteful polling with automatic one-to-many push notifications (`subscribe()`, `unsubscribe()`, `notify()`) to loosely coupled listeners."
          },
          {
            "front": "Key Trade-Off of Singleton",
            "back": "Acts like controlled global state, which can make parallel unit tests interfere with each other and requires thread-safety locks in multi-threaded apps."
          }
        ],
        "sortIt": {
          "prompt": "Match each real-world engineering scenario to its best OOP Design Pattern:",
          "buckets": [
            "Singleton",
            "Factory",
            "Observer"
          ],
          "cards": [
            {
              "text": "Ensure every module writes to one shared application log file handler",
              "bucket": "Singleton"
            },
            {
              "text": "Spawn `Zombie`, `Drone`, or `Boss` enemies based on a level config string",
              "bucket": "Factory"
            },
            {
              "text": "Auto-refresh stock ticker, portfolio chart, and price alert when a price ticks",
              "bucket": "Observer"
            },
            {
              "text": "Hold one global database connection pool shared across the entire server",
              "bucket": "Singleton"
            },
            {
              "text": "Return the right document parser (`PDF`, `CSV`, `JSON`) from file extension",
              "bucket": "Factory"
            },
            {
              "text": "Notify mobile app, email service, and smart watch when a delivery status changes",
              "bucket": "Observer"
            }
          ]
        },
        "matcher": [
          {
            "term": "Singleton (`__new__` / `getInstance`)",
            "def": "Guarantees a single shared instance in memory across the whole application"
          },
          {
            "term": "Factory (`create(type_name)`)",
            "def": "Centralizes subclass instantiation so client code avoids hard-coding concrete classes"
          },
          {
            "term": "Observer (`subscribe` / `notify`)",
            "def": "Broadcasts state changes from one Subject to multiple loosely coupled subscribers"
          },
          {
            "term": "Loose Coupling",
            "def": "Designing components with minimal direct dependencies so modules can evolve independently"
          }
        ],
        "quickQA": [
          {
            "q": "In a stock-trading dashboard, 6 independent widgets (chart, ticker, alert bell, CSV logger, portfolio total, risk gauge) all need instant updates whenever a share price changes—and users can open or close widgets anytime. Which design pattern fits best?",
            "options": [
              "Singleton",
              "Observer",
              "Bubble Sort",
              "Static variable shadowing"
            ],
            "answerIndex": 1,
            "explanation": "Observer supports dynamic one-to-many subscriptions (`subscribe`/`unsubscribe`) so all active widgets react automatically to price changes."
          },
          {
            "q": "Why does a game engine route enemy creation through `EnemyFactory.create('dragon')` instead of scattering `Dragon(...)` calls across 40 different scripts?",
            "options": [
              "Factories forbid inheritance",
              "Centralizing instantiation decouples caller scripts from concrete constructors, making it easy to swap or add enemy subclasses in one place",
              "Factories guarantee only one enemy can ever exist",
              "Python only allows constructors inside static methods"
            ],
            "answerIndex": 1,
            "explanation": "The Factory pattern encapsulates creation logic in one spot, reducing tight coupling across the codebase."
          }
        ]
      },
      "pythonLab": {
        "title": "Singleton Config + Factory + Observer WeatherStation",
        "code": "# Pure Python: Singleton, Factory, and Observer Design Patterns Combined\n\n# 1. SINGLETON: Only one shared StationConfig instance ever exists\nclass StationConfig:\n    _instance = None\n\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n            cls._instance.unit = \"C\"\n        return cls._instance\n\n\n# 2. OBSERVER: Subscribers react automatically when WeatherStation updates\nclass ConsoleDisplay:\n    def __init__(self, label):\n        self._label = label\n\n    def update(self, temp):\n        cfg = StationConfig()\n        print(f\"  [{self._label}] Temp updated -> {temp}°{cfg.unit}\")\n\n\nclass StormAlarm:\n    def update(self, temp):\n        if temp >= 35:\n            print(f\"  [ALARM] Heat alert triggered at {temp}°!\")\n\n\nclass WeatherStation:\n    def __init__(self):\n        self._observers = []\n\n    def subscribe(self, observer):\n        self._observers.append(observer)\n\n    def set_temperature(self, temp):\n        print(f\"Station broadcasts: {temp}°\")\n        for obs in self._observers:\n            obs.update(temp)\n\n\n# 3. FACTORY: Centralizes object creation from a type string\nclass ObserverFactory:\n    @staticmethod\n    def create(kind, label=\"Panel\"):\n        if kind == \"display\":\n            return ConsoleDisplay(label)\n        if kind == \"alarm\":\n            return StormAlarm()\n        raise ValueError(f\"Unknown observer type: {kind}\")\n\n\ncfg_a = StationConfig()\ncfg_b = StationConfig()\nprint(\"Singleton same object?\", cfg_a is cfg_b)\n\nstation = WeatherStation()\nstation.subscribe(ObserverFactory.create(\"display\", \"Lobby Screen\"))\nstation.subscribe(ObserverFactory.create(\"alarm\"))\n\nstation.set_temperature(28)\nstation.set_temperature(37)",
        "output": "Singleton same object? True\nStation broadcasts: 28°\n  [Lobby Screen] Temp updated -> 28°C\nStation broadcasts: 37°\n  [Lobby Screen] Temp updated -> 37°C\n  [ALARM] Heat alert triggered at 37°!",
        "challenge": "Add an `unsubscribe(self, observer)` method to `WeatherStation` and a new `'logger'` observer type in `ObserverFactory` that appends every temperature reading to an internal history list."
      },
      "examQuestions": [
        {
          "id": "B3.2.5-Q1",
          "type": "auto_mcq",
          "commandTerm": "Identify",
          "marks": 1,
          "prompt": "A desktop IDE needs exactly one `SettingsManager` object in memory so that changing the font size in the preferences window immediately reflects in the editor, terminal, and debugger without conflicting copies. **Identify** the most suitable design pattern.",
          "options": [
            "Observer pattern",
            "Factory pattern",
            "Singleton pattern",
            "Recursion pattern"
          ],
          "answerIndex": 2,
          "explanation": "The Singleton pattern restricts instantiation to a single shared object instance accessible across the application."
        },
        {
          "id": "B3.2.5-Q2",
          "type": "self_mark",
          "commandTerm": "Explain",
          "marks": 3,
          "prompt": "A document-export tool supports exporting reports to PDF, CSV, and HTML, with more formats planned later. **Explain** how the Factory design pattern improves maintainability in this tool.",
          "hint": "Hit 3 mechanics: centralized `create(format)` method, caller decoupling from concrete subclasses, and easy extensibility when adding new formats (e.g., Markdown).",
          "rubric": [
            "1 mark: Encapsulates object creation inside a dedicated factory class/method (e.g., `ExporterFactory.create(fmt)`) that returns the appropriate subclass (`PDFExporter`, `CSVExporter`, etc.).",
            "1 mark: Decouples client/UI code from concrete class constructors—callers work against a common `Exporter` interface instead of scattering `if/elif` instantiation logic everywhere.",
            "1 mark: Improves maintainability because adding a new format (e.g., `JSONExporter`) only requires creating the subclass and updating the single factory, without modifying caller modules."
          ],
          "modelAnswer": "The Factory pattern centralizes instantiation inside a dedicated method such as `ExporterFactory.create(format_name)`, which decides which concrete subclass (`PDFExporter`, `CSVExporter`, `HTMLExporter`) to construct and return. This decouples the rest of the application from concrete constructors so callers interact only through a shared `Exporter` interface. When a new format like Markdown is added later, developers only implement the new subclass and register it in the single factory rather than hunting down and editing instantiation code across the entire project."
        },
        {
          "id": "B3.2.5-Q3",
          "type": "self_mark",
          "commandTerm": "Describe",
          "marks": 4,
          "prompt": "A smart greenhouse uses a `ClimateHub` object that reads humidity every second and must automatically trigger a `MistSprayer`, a `MobileAppAlert`, and a `DataLogger` whenever readings change. **Describe** how the Observer design pattern operates in this system.",
          "hint": "Walk through the 4 crisp runtime steps: Subject maintains subscriber list, common `update()` interface, register/unregister dynamically, and push broadcast on state change.",
          "rubric": [
            "1 mark: `ClimateHub` acts as the **Subject** (publisher) and maintains a dynamic list of registered **Observer** objects (`MistSprayer`, `MobileAppAlert`, `DataLogger`).",
            "1 mark: Every observer implements a shared notification method (e.g., `update(humidity)`) so `ClimateHub` does not need to know each observer's internal logic.",
            "1 mark: Observers can be attached (`subscribe`) or detached (`unsubscribe`) at runtime without modifying `ClimateHub`.",
            "1 mark: Whenever the humidity reading changes, `ClimateHub` calls `notify()`, iterating over its subscriber list and invoking `observer.update(humidity)` on each listener automatically (eliminating polling)."
          ],
          "modelAnswer": "In the Observer pattern, `ClimateHub` acts as the Subject and maintains a list of registered Observer objects (`MistSprayer`, `MobileAppAlert`, and `DataLogger`). Each observer implements a common interface method such as `update(humidity)` so `ClimateHub` stays loosely coupled to their concrete behaviours. Observers can dynamically register via `subscribe()` or detach via `unsubscribe()` at runtime. Whenever a new humidity reading arrives, `ClimateHub` invokes its `notify()` method, looping through all subscribed observers and calling `update(humidity)` on each so they respond immediately without continuously polling the hub."
        }
      ]
    }
  ]
};
