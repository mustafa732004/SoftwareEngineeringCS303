/* Software Engineering Products – Cairo University
   Based on Sommerville, Engineering Software Products (Pearson, 2020)
   Chapters 1–6, 9, 10 | 80 MCQ – answers from official solution key */
const QUIZ_DATA = {
  chapters: [
    {
      id: 1,
      title: "Software Engineering Products – All 80 MCQ",
      mcq: [
        {
          q: "Which of the following is a key characteristic of product-based software engineering?",
          opts: [
            "An external customer writes the requirements.",
            "The development company decides on features and release schedule.",
            "A contract defines every detail before coding begins.",
            "The software is always delivered as a service."
          ],
          a: 1
        },
        {
          q: "A product vision statement should answer:",
          opts: [
            "How much will it cost to develop?",
            "Which programming language will be used?",
            "What is the product, who are the target users, and why should they buy it?",
            "Who is the project manager?"
          ],
          a: 2
        },
        {
          q: "A hybrid software product is one where:",
          opts: [
            "All computation happens on the vendor's servers.",
            "Some features run locally and some on remote servers.",
            "The product is open source.",
            "The product is sold to a single customer."
          ],
          a: 1
        },
        {
          q: "The main purpose of a product prototype is to:",
          opts: [
            "Act as the final production code.",
            "Test ideas and demonstrate feasibility to stakeholders.",
            "Avoid any user testing.",
            "Replace the product backlog."
          ],
          a: 1
        },
        {
          q: "Which of the following is a responsibility of a product manager?",
          opts: [
            "Writing all the code.",
            "Managing the product backlog and roadmap.",
            "Configuring the build server.",
            "Performing security penetration testing."
          ],
          a: 1
        },
        {
          q: "Which of the following is a core value of the Agile Manifesto?",
          opts: [
            "Following a plan over responding to change.",
            "Comprehensive documentation over working software.",
            "Individuals and interactions over processes and tools.",
            "Contract negotiation over customer collaboration."
          ],
          a: 2
        },
        {
          q: "In Scrum, the Product Owner is responsible for:",
          opts: [
            "Facilitating the daily scrum.",
            "Prioritising the product backlog.",
            "Removing impediments for the team.",
            "Writing automated tests."
          ],
          a: 1
        },
        {
          q: "A sprint is typically timeboxed to:",
          opts: [
            "One week.",
            "Two to four weeks.",
            "Four to six weeks.",
            "As long as needed."
          ],
          a: 1
        },
        {
          q: "Velocity in Scrum is used to:",
          opts: [
            "Measure the lines of code written per sprint.",
            "Estimate how much work the team can complete in future sprints.",
            "Determine the salary of developers.",
            "Replace the product backlog."
          ],
          a: 1
        },
        {
          q: "A persona is a:",
          opts: [
            "Detailed technical specification.",
            "Fictional character that represents a user type.",
            "Type of system architecture.",
            "Security validation technique."
          ],
          a: 1
        },
        {
          q: "A user story follows the format:",
          opts: [
            "Given … when … then …",
            "As a <role>, I want <goal> so that <reason>.",
            "Feature: … Scenario: …",
            "Input → Action → Output."
          ],
          a: 1
        },
        {
          q: "Feature creep refers to:",
          opts: [
            "Adding only essential features.",
            "Uncontrolled addition of features that delays the product.",
            "Removing outdated features.",
            "Prioritising features by customer value."
          ],
          a: 1
        },
        {
          q: "According to the IEEE definition, software architecture includes:",
          opts: [
            "Only the source code structure.",
            "Components, their relationships, and design principles.",
            "Detailed user interface designs.",
            "Test plans."
          ],
          a: 1
        },
        {
          q: "The Model-View-Controller (MVC) pattern separates:",
          opts: [
            "The database from the application.",
            "The system state (model) from its presentation (view) and user input handling (controller).",
            "The front-end from the back-end network.",
            "Microservices from each other."
          ],
          a: 1
        },
        {
          q: "Which of the following is a non-functional requirement influenced by architecture?",
          opts: [
            "The ability to add a new feature.",
            "Security and performance.",
            "Use of user stories.",
            "The programming language used."
          ],
          a: 1
        },
        {
          q: "In cloud computing, elasticity means:",
          opts: [
            "The software can run on any operating system.",
            "The system can automatically scale up and down based on demand.",
            "The cloud provider offers unlimited storage.",
            "The application never fails."
          ],
          a: 1
        },
        {
          q: "A Docker container differs from a virtual machine (VM) because:",
          opts: [
            "Containers require a full guest OS.",
            "Containers share the host OS kernel and are lightweight.",
            "Containers are slower to start.",
            "VMs cannot run Linux."
          ],
          a: 1
        },
        {
          q: "In a multi-tenant SaaS system:",
          opts: [
            "Each customer has a separate database server.",
            "All customers share a single instance of the software and database.",
            "Tenants are physical machines.",
            "Data cannot be isolated."
          ],
          a: 1
        },
        {
          q: "Which cloud service model gives the customer the most control?",
          opts: ["SaaS", "PaaS", "IaaS", "FaaS"],
          a: 2
        },
        {
          q: "A microservice should be:",
          opts: [
            "Large, monolithic, and stateful.",
            "Stateless, independently deployable, and with a single responsibility.",
            "Tightly coupled with other services.",
            "Accessed only through a shared database."
          ],
          a: 1
        },
        {
          q: "Which HTTP verb is typically used to read/retrieve a resource in a RESTful service?",
          opts: ["POST", "PUT", "DELETE", "GET"],
          a: 3
        },
        {
          q: "In a microservices architecture, an API gateway is used to:",
          opts: [
            "Store all service data.",
            "Route requests from clients to the appropriate microservices.",
            "Replace the need for load balancers.",
            "Manage database transactions."
          ],
          a: 1
        },
        {
          q: "Unit testing focuses on:",
          opts: [
            "Testing the entire system in production.",
            "Testing individual functions or methods in isolation.",
            "Testing user acceptance.",
            "Testing security vulnerabilities."
          ],
          a: 1
        },
        {
          q: "A benefit of test-driven development (TDD) is:",
          opts: [
            "It eliminates the need for refactoring.",
            "Tests are written after the code, speeding up development.",
            "It encourages simple, testable code and provides regression safety.",
            "It replaces all other forms of testing."
          ],
          a: 2
        },
        {
          q: "Equivalence partitioning is a technique used in:",
          opts: ["Deployment.", "Architecture design.", "Test case design.", "Sprint planning."],
          a: 2
        },
        {
          q: "DevOps combines development and:",
          opts: ["Operations.", "Testing.", "Architecture.", "Requirements."],
          a: 0
        },
        {
          q: "Git is a distributed version control system. This means:",
          opts: [
            "There is only one central repository.",
            "Every developer has a full copy of the repository locally.",
            "Code cannot be branched.",
            "It does not support merging."
          ],
          a: 1
        },
        {
          q: "Continuous integration (CI) means:",
          opts: [
            "Releasing software to customers after every change.",
            "Automatically building and testing the system whenever code is committed.",
            "Integrating all features at the end of the project.",
            "Manually deploying to production."
          ],
          a: 1
        },
        {
          q: "A \"blue-green deployment\" strategy reduces downtime by:",
          opts: [
            "Running two identical production environments and switching traffic.",
            "Shutting down the old version before starting the new one.",
            "Deploying only during off-peak hours.",
            "Using a single server for both versions."
          ],
          a: 0
        },
        {
          q: "Which of the following best describes a \"product line\"?",
          opts: [
            "A single application sold globally.",
            "A shared core codebase adapted for different customer needs.",
            "A cloud service accessed by all users simultaneously.",
            "An open-source framework for building apps."
          ],
          a: 1
        },
        {
          q: "What is the primary purpose of a \"proto-persona\"?",
          opts: [
            "To replace real user research entirely.",
            "To provide a starting point when user data is limited.",
            "To define database schemas for user accounts.",
            "To calculate sprint velocity."
          ],
          a: 1
        },
        {
          q: "Which factor most directly leads to feature creep?",
          opts: [
            "Strict adherence to a product vision.",
            "Adding features based on competitor pressure or scattered user requests.",
            "Using automated testing frameworks.",
            "Deploying via continuous integration."
          ],
          a: 1
        },
        {
          q: "In a layered architecture, cross-cutting concerns like logging:",
          opts: [
            "Reside entirely in the database layer.",
            "Are ignored during architectural design.",
            "Affect multiple layers and require distributed implementation.",
            "Are handled exclusively by the presentation layer."
          ],
          a: 2
        },
        {
          q: "Which principle guides microservice design to keep services loosely coupled?",
          opts: [
            "Shared database access for all services.",
            "Single responsibility principle.",
            "Monolithic error handling.",
            "Synchronous communication only."
          ],
          a: 1
        },
        {
          q: "What is a \"compensating transaction\" in microservices?",
          opts: [
            "A backup of the database.",
            "An operation that reverses a previous action when a downstream service fails.",
            "A payment to a third-party API provider.",
            "A load balancer retry mechanism."
          ],
          a: 1
        },
        {
          q: "Which testing phase specifically checks for unwanted interactions between integrated features?",
          opts: ["Unit testing.", "System testing.", "Alpha testing.", "Mutation testing."],
          a: 1
        },
        {
          q: "What does the \"arrange-act-assert\" pattern structure in automated testing?",
          opts: [
            "The Git commit workflow.",
            "The layout of a test case: setup, execution, and verification.",
            "The Scrum daily standup format.",
            "The CI/CD pipeline stages."
          ],
          a: 1
        },
        {
          q: "What is \"automation bias\" in software testing?",
          opts: [
            "Preferring manual testing over tools.",
            "Choosing tests because they are easy to automate, not because they are most effective.",
            "Relying solely on AI to write code.",
            "Ignoring test coverage reports."
          ],
          a: 1
        },
        {
          q: "In DevOps, what does \"infrastructure as code\" primarily enable?",
          opts: [
            "Manual server configuration by administrators.",
            "Reproducible, version-controlled environment provisioning.",
            "Elimination of all testing pipelines.",
            "Hardcoding IP addresses in source files."
          ],
          a: 1
        },
        {
          q: "Which Git command creates a new branch and switches to it?",
          opts: [
            "git branch -new",
            "git checkout -b <name>",
            "git merge --new",
            "git init -branch"
          ],
          a: 1
        },
        {
          q: "What is the main risk of evolving a prototype directly into a production system?",
          opts: [
            "It becomes too secure.",
            "Shortcuts in design and error handling make it difficult to maintain.",
            "It automatically scales without configuration.",
            "It requires no testing."
          ],
          a: 1
        },
        {
          q: "Which Scrum artifact tracks the highest-priority work selected for the current sprint?",
          opts: [
            "Product vision.",
            "Sprint backlog.",
            "Retrospective notes.",
            "Release roadmap."
          ],
          a: 1
        },
        {
          q: "In the context of RESTful services, what does \"stateless\" mean?",
          opts: [
            "The server stores session data between requests.",
            "Each request contains all information needed to process it; no client context is stored.",
            "The service requires a database connection.",
            "The service cannot handle concurrent users."
          ],
          a: 1
        },
        {
          q: "What is the primary purpose of a \"circuit breaker\" pattern?",
          opts: [
            "To encrypt data in transit.",
            "To stop repeated calls to a failing service and prevent system-wide slowdown.",
            "To balance network traffic across servers.",
            "To compress JSON responses."
          ],
          a: 1
        },
        {
          q: "Which type of encryption uses the same key for both encryption and decryption?",
          opts: ["Asymmetric encryption.", "Symmetric encryption.", "Hashing.", "Base64 encoding."],
          a: 1
        },
        {
          q: "What is \"continuous delivery\" distinct from?",
          opts: [
            "Continuous integration; it adds automated testing in a production-like environment.",
            "Manual testing; it replaces it entirely.",
            "Agile methods; it contradicts them.",
            "Code review; it skips it."
          ],
          a: 0
        },
        {
          q: "Which metric measures the average time to restore service after a failure?",
          opts: [
            "Lead time for changes.",
            "Deployment frequency.",
            "Mean time to recovery (MTTR).",
            "Change failure rate."
          ],
          a: 2
        },
        {
          q: "What does a \"definition of done\" specify in Scrum?",
          opts: [
            "When the product manager can stop working.",
            "The quality criteria code must meet before being considered complete.",
            "The budget limit for the sprint.",
            "The date the project officially ends."
          ],
          a: 1
        },
        {
          q: "Which architectural pattern separates user interface, business logic, and data access into distinct layers?",
          opts: [
            "Event-driven architecture.",
            "Layered architecture.",
            "Peer-to-peer architecture.",
            "Serverless architecture."
          ],
          a: 1
        },
        {
          q: "In SaaS, what is a key advantage of multi-instance over multi-tenant?",
          opts: [
            "Lower infrastructure costs.",
            "Stronger data isolation and per-customer customization.",
            "Faster global updates.",
            "Simplified database schema management."
          ],
          a: 1
        },
        {
          q: "What is the main purpose of \"boundary value analysis\" in testing?",
          opts: [
            "To test random inputs.",
            "To test values at the edges of equivalence partitions where off-by-one errors commonly occur.",
            "To test database connection limits.",
            "To verify UI color schemes."
          ],
          a: 1
        },
        {
          q: "Which Git operation combines changes from two branches and creates a merge commit when histories diverge?",
          opts: ["Fast-forward merge.", "Three-way merge.", "Rebase.", "Stash."],
          a: 1
        },
        {
          q: "What does the \"YAGNI\" principle advise?",
          opts: [
            "You should always design for future scalability.",
            "You ain't gonna need it; implement only currently required functionality.",
            "You must test every possible input combination.",
            "You should document everything before coding."
          ],
          a: 1
        },
        {
          q: "In microservices, what problem does \"eventual consistency\" address?",
          opts: [
            "Immediate ACID compliance across distributed databases.",
            "Temporary data differences between service replicas that resolve over time.",
            "Complete elimination of network latency.",
            "Centralized transaction locking."
          ],
          a: 1
        },
        {
          q: "Which DevOps practice involves automatically deploying code to production after every successful build?",
          opts: [
            "Continuous integration.",
            "Continuous deployment.",
            "Manual staging.",
            "Feature flagging only."
          ],
          a: 1
        },
        {
          q: "What is the primary purpose of a \"feature flag\"?",
          opts: [
            "To encrypt code at rest.",
            "To enable/disable functionality in production without redeploying code.",
            "To compress application assets.",
            "To track user IP addresses."
          ],
          a: 1
        },
        {
          q: "Which type of testing focuses on how well users can learn and use the system without errors?",
          opts: ["Load testing.", "Usability testing.", "Unit testing.", "Penetration testing."],
          a: 1
        },
        {
          q: "What is a \"dead-letter queue\" used for in event-driven architectures?",
          opts: [
            "To store successfully processed events.",
            "To capture and isolate events that failed processing for later analysis.",
            "To encrypt message payloads.",
            "To route traffic to the fastest server."
          ],
          a: 1
        },
        {
          q: "In the test pyramid, which level should contain the largest number of tests?",
          opts: ["UI tests.", "Integration tests.", "Unit tests.", "Manual exploratory tests."],
          a: 2
        },
        {
          q: "Which principle states that every class should have only one reason to change?",
          opts: [
            "Open-closed principle.",
            "Single responsibility principle.",
            "Dependency inversion principle.",
            "Interface segregation principle."
          ],
          a: 1
        },
        {
          q: "What is the main benefit of using an \"adapter pattern\" for external APIs?",
          opts: [
            "It increases coupling to the external provider.",
            "It isolates the core system from changes in external service interfaces.",
            "It eliminates the need for error handling.",
            "It reduces network latency to zero."
          ],
          a: 1
        },
        {
          q: "What is the primary risk if a product prototype is evolved directly into the final product?",
          opts: [
            "High initial development costs.",
            "Accumulated technical debt and poor architectural structure.",
            "Immediate market failure.",
            "Lack of user feedback."
          ],
          a: 1
        },
        {
          q: "What does \"timeboxing\" in Scrum primarily prevent?",
          opts: [
            "Code reviews.",
            "Scope creep and endless development cycles.",
            "Automated testing.",
            "Team collaboration."
          ],
          a: 1
        },
        {
          q: "Which XP practice involves two developers working at one workstation?",
          opts: [
            "Test-driven development.",
            "Pair programming.",
            "Continuous integration.",
            "Simple design."
          ],
          a: 1
        },
        {
          q: "What is the main purpose of the \"so that\" clause in a user story?",
          opts: [
            "To specify the database schema.",
            "To clarify the business value or rationale for the feature.",
            "To define the testing strategy.",
            "To assign developer tasks."
          ],
          a: 1
        },
        {
          q: "Which knowledge source is most critical for innovating features beyond current user workflows?",
          opts: ["User knowledge.", "Technology knowledge.", "Domain knowledge.", "Product knowledge."],
          a: 1
        },
        {
          q: "Which architectural pattern typically separates business logic from data storage?",
          opts: [
            "Client-server pattern.",
            "Layered architecture.",
            "Event sourcing.",
            "Microkernel architecture."
          ],
          a: 1
        },
        {
          q: "Which attribute is typically compromised when optimizing a system for high security?",
          opts: ["Reliability.", "Usability and efficiency.", "Availability.", "Maintainability."],
          a: 1
        },
        {
          q: "What is the main advantage of FaaS over IaaS for sporadic workloads?",
          opts: [
            "Higher storage capacity.",
            "Pay-per-execution cost model and zero idle time.",
            "Full OS control.",
            "Faster CPU performance."
          ],
          a: 1
        },
        {
          q: "Which SaaS delivery model provides the strongest data isolation?",
          opts: ["Multi-tenant.", "Multi-instance.", "Serverless.", "PaaS-hosted."],
          a: 1
        },
        {
          q: "What does \"scaling out\" specifically refer to?",
          opts: [
            "Upgrading to a more powerful single server.",
            "Adding more servers or nodes to handle load.",
            "Reducing database size.",
            "Optimizing code algorithms."
          ],
          a: 1
        },
        {
          q: "What HTTP status code range indicates a client-side error?",
          opts: ["100–199", "200–299", "300–399", "400–499"],
          a: 3
        },
        {
          q: "What is the primary goal of alpha testing?",
          opts: [
            "Test performance under maximum load.",
            "Validate feature usefulness with internal users/developers.",
            "Check for SQL injection vulnerabilities.",
            "Verify cross-browser compatibility."
          ],
          a: 1
        },
        {
          q: "In the test pyramid, which level should have the fewest automated tests?",
          opts: ["Unit tests.", "Integration tests.", "System/UI tests.", "Security tests."],
          a: 2
        },
        {
          q: "What does \"arrange\" in the arrange-act-assert pattern refer to?",
          opts: [
            "Running the test suite.",
            "Setting up test parameters and preconditions.",
            "Verifying the output.",
            "Cleaning up test data."
          ],
          a: 1
        },
        {
          q: "What does a \"merge conflict\" in Git indicate?",
          opts: [
            "Identical changes made by different developers.",
            "Same lines changed differently in divergent branches.",
            "Missing commit messages.",
            "Deleted remote repository."
          ],
          a: 1
        },
        {
          q: "Which DevOps principle directly reduces deployment risk through smaller changes?",
          opts: [
            "Manual deployment.",
            "Continuous deployment/delivery.",
            "Long-lived branches.",
            "Infrequent releases."
          ],
          a: 1
        },
        {
          q: "What is the main purpose of a \"canary release\"?",
          opts: [
            "Deploy to all users immediately.",
            "Test a new version with a small subset of users before full rollout.",
            "Revert to the previous version automatically.",
            "Disable all features for maintenance."
          ],
          a: 1
        },
        {
          q: "What distinguishes a software product line from a platform?",
          opts: [
            "Product line adapts core code for customers; platform hosts external third-party apps.",
            "Product line is open-source; platform is proprietary.",
            "Product line runs on-premises; platform runs only in the cloud.",
            "There is no practical difference."
          ],
          a: 0
        },
        {
          q: "Which metric tracks how often code is successfully deployed to production?",
          opts: [
            "Mean time to recovery.",
            "Change failure rate.",
            "Deployment frequency.",
            "Lead time for changes."
          ],
          a: 2
        }
      ],
      tf: [],
      fill: [],
      short: []
    }
  ]
};
