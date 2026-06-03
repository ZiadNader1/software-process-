const calculatorWSDL = `<definitions name="CalculatorService"
 targetNamespace="http://example.com/calculator"
 xmlns:tns="http://example.com/calculator"
 xmlns:xsd="http://www.w3.org/2001/XMLSchema"
 xmlns:soap="http://schemas.xmlsoap.org/wsdl/soap/">

  <types>
    <xsd:schema targetNamespace="http://example.com/calculator">

      <xsd:element name="AddRequest">
        <xsd:complexType>
          <xsd:sequence>
            <xsd:element name="num1" type="xsd:float"/>
            <xsd:element name="num2" type="xsd:float"/>
          </xsd:sequence>
        </xsd:complexType>
      </xsd:element>

      <xsd:element name="AddResponse">
        <xsd:complexType>
          <xsd:sequence>
            <xsd:element name="sumValue" type="xsd:float"/>
          </xsd:sequence>
        </xsd:complexType>
      </xsd:element>

    </xsd:schema>
  </types>

  <message name="AddInput">
    <part name="parameters" element="tns:AddRequest"/>
  </message>

  <message name="AddOutput">
    <part name="parameters" element="tns:AddResponse"/>
  </message>

  <portType name="CalculatorPortType">
    <operation name="Add">
      <input message="tns:AddInput"/>
      <output message="tns:AddOutput"/>
    </operation>
  </portType>

  <binding name="CalculatorBinding"
           type="tns:CalculatorPortType">
    <soap:binding style="document"
      transport="http://schemas.xmlsoap.org/soap/http"/>

    <operation name="Add">
      <soap:operation soapAction="Add"/>
      <input>
        <soap:body use="literal"/>
      </input>
      <output>
        <soap:body use="literal"/>
      </output>
    </operation>
  </binding>

  <service name="CalculatorService">
    <port name="CalculatorPort"
          binding="tns:CalculatorBinding">
      <soap:address location="http://example.com/calculator"/>
    </port>
  </service>

</definitions>`;

const questions = [
  {
    id: 1,
    question: "What is the main purpose of architectural design in software engineering?",
    options: [
      "To write source code",
      "To identify system sub-systems and their relationships",
      "To test individual modules",
      "To create user manuals"
    ],
    answer: 1
  },
  {
    id: 2,
    question: "Architectural design is usually concerned with:",
    options: [
      "The overall organization of a software system",
      "The exact syntax of programming statements",
      "The color of the user interface",
      "The salaries of developers"
    ],
    answer: 0
  },
  {
    id: 3,
    question: "The output of the architectural design process is usually:",
    options: [
      "Test cases",
      "A software architectural model",
      "Source code",
      "User feedback forms"
    ],
    answer: 1
  },
  {
    id: 4,
    question: "Architectural design acts as a link between:",
    options: [
      "Coding and debugging",
      "Requirements engineering and detailed design",
      "Marketing and sales",
      "Testing and deployment only"
    ],
    answer: 1
  },
  {
    id: 5,
    question: "Which of the following is a major reason for documenting software architecture?",
    options: [
      "To reduce the need for programming",
      "To support stakeholder communication",
      "To eliminate all software errors",
      "To avoid requirements analysis"
    ],
    answer: 1
  },
  {
    id: 6,
    question: "Which quality attribute is strongly affected by software architecture?",
    options: [
      "Performance",
      "Security",
      "Maintainability",
      "All of the above"
    ],
    answer: 3
  },
  {
    id: 7,
    question: "A system with strong security requirements may use an architecture that:",
    options: [
      "Places critical components in protected layers",
      "Avoids authentication",
      "Allows all components direct database access",
      "Removes access control"
    ],
    answer: 0
  },
  {
    id: 8,
    question: "A performance-critical system may require:",
    options: [
      "More communication between distributed components",
      "Fewer component interactions and less overhead",
      "No architectural design",
      "Only manual testing"
    ],
    answer: 1
  },
  {
    id: 9,
    question: "Which architectural view focuses on the key abstractions in the system?",
    options: [
      "Logical view",
      "Physical view",
      "Development view",
      "Deployment view"
    ],
    answer: 0
  },
  {
    id: 10,
    question: "Which architectural view shows how the software is distributed across hardware?",
    options: [
      "Logical view",
      "Physical view",
      "Process view",
      "Class view"
    ],
    answer: 1
  },
  {
    id: 11,
    question: "Which architectural view is most useful for understanding run-time processes and interactions?",
    options: [
      "Process view",
      "Development view",
      "Physical view",
      "User view"
    ],
    answer: 0
  },
  {
    id: 12,
    question: "Which architectural view is mainly useful for programmers and project managers?",
    options: [
      "Development view",
      "Physical view",
      "User interface view",
      "Marketing view"
    ],
    answer: 0
  },
  {
    id: 13,
    question: "An architectural pattern is best described as:",
    options: [
      "A programming language rule",
      "A reusable solution to a common architectural problem",
      "A database table",
      "A testing tool"
    ],
    answer: 1
  },
  {
    id: 14,
    question: "In a layered architecture:",
    options: [
      "The system is organized into layers with different responsibilities",
      "All components communicate randomly",
      "There is no separation of concerns",
      "Data is never passed between components"
    ],
    answer: 0
  },
  {
    id: 15,
    question: "A major advantage of layered architecture is:",
    options: [
      "It makes every system faster",
      "It supports separation of concerns and maintainability",
      "It removes the need for testing",
      "It prevents all security problems"
    ],
    answer: 1
  },
  {
    id: 16,
    question: "A possible disadvantage of layered architecture is:",
    options: [
      "It can introduce performance overhead",
      "It cannot be documented",
      "It cannot support user interfaces",
      "It cannot use databases"
    ],
    answer: 0
  },
  {
    id: 17,
    question: "In a repository architecture:",
    options: [
      "Components communicate through a central data store",
      "Components never share data",
      "The system has no database",
      "Only one component exists"
    ],
    answer: 0
  },
  {
    id: 18,
    question: "Repository architecture is especially suitable when:",
    options: [
      "Large amounts of shared data are used",
      "No data storage is required",
      "The system has only one function",
      "The software does not need maintenance"
    ],
    answer: 0
  },
  {
    id: 19,
    question: "A disadvantage of repository architecture is that:",
    options: [
      "The central repository can become a single point of failure",
      "It prevents data sharing",
      "It cannot store information",
      "It does not support communication"
    ],
    answer: 0
  },
  {
    id: 20,
    question: "In a client-server architecture:",
    options: [
      "Clients request services from servers",
      "Servers request services from clients only",
      "There is no network communication",
      "All processing must happen on the client"
    ],
    answer: 0
  },
  {
    id: 21,
    question: "Which system is a common example of client-server architecture?",
    options: [
      "Web application",
      "Standalone calculator",
      "Manual filing system",
      "Hand-written notes"
    ],
    answer: 0
  },
  {
    id: 22,
    question: "In the Model-View-Controller pattern, the Model represents:",
    options: [
      "The user interface only",
      "The application data and business logic",
      "The hardware device",
      "The network cable"
    ],
    answer: 1
  },
  {
    id: 23,
    question: "In MVC, the View is responsible for:",
    options: [
      "Storing permanent business data",
      "Displaying information to the user",
      "Deleting user data",
      "Managing hardware memory"
    ],
    answer: 1
  },
  {
    id: 24,
    question: "In MVC, the Controller role:",
    options: [
      "Handles user input and updates the model or view",
      "Stores the database permanently",
      "Replaces all other components",
      "Performs only security testing"
    ],
    answer: 0
  },
  {
    id: 25,
    question: "Pipe-and-filter architecture is most suitable for:",
    options: [
      "Data transformation systems",
      "Systems with no input or output",
      "Systems that never process data",
      "Payroll systems only"
    ],
    answer: 0
  },
  {
    id: 26,
    question: "In pipe-and-filter architecture:",
    options: [
      "Data flows through a sequence of processing components",
      "All data is stored in one central repository",
      "The user interface controls all processing",
      "Components cannot be reused"
    ],
    answer: 0
  },
  {
    id: 27,
    question: "Which of the following is an example of a pipe-and-filter system?",
    options: [
      "Compiler",
      "Word processor toolbar",
      "Login screen only",
      "Payroll report"
    ],
    answer: 0
  },
  {
    id: 28,
    question: "Application architectures are useful because they:",
    options: [
      "Provide generic structures for common types of applications",
      "Remove the need for requirements",
      "Replace programming languages",
      "Guarantee zero defects"
    ],
    answer: 0
  },
  {
    id: 29,
    question: "Transaction processing systems are mainly designed to:",
    options: [
      "Process user requests that access or update information",
      "Draw pictures only",
      "Replace databases",
      "Avoid user interaction"
    ],
    answer: 0
  },
  {
    id: 30,
    question: "Information systems usually include:",
    options: [
      "User interface, application logic, and database",
      "Only a database",
      "Only a printer",
      "Only source code comments"
    ],
    answer: 0
  },
  {
    id: 31,
    question: "Which architecture is commonly used for interactive systems?",
    options: [
      "MVC architecture",
      "Pipe-and-filter only",
      "Batch-only architecture",
      "No architecture"
    ],
    answer: 0
  },
  {
    id: 32,
    question: "Batch processing systems are designed to:",
    options: [
      "Process large volumes of data without continuous user interaction",
      "Respond immediately to every user click",
      "Avoid file handling",
      "Run only on mobile phones"
    ],
    answer: 0
  },
  {
    id: 33,
    question: "A transaction processing system usually requires:",
    options: [
      "Reliability and data consistency",
      "No database",
      "No user requests",
      "No validation"
    ],
    answer: 0
  },
  {
    id: 34,
    question: "A language processing system normally includes:",
    options: [
      "Lexical analysis, syntax analysis, semantic analysis, and code generation",
      "Only a user interface",
      "Only database access",
      "Only file printing"
    ],
    answer: 0
  },
  {
    id: 35,
    question: "Which architectural pattern separates the user interface from application data?",
    options: [
      "Model-View-Controller",
      "Pipe-and-filter",
      "Repository only",
      "Client-server only"
    ],
    answer: 0
  },
  {
    id: 36,
    question: "One reason architecture is important for reuse is that:",
    options: [
      "Common architectures can be reused across similar systems",
      "Reuse is impossible in architecture",
      "Architecture only applies to hardware",
      "Reuse eliminates design decisions"
    ],
    answer: 0
  },
  {
    id: 37,
    question: "Which of the following is an architectural design decision?",
    options: [
      "Choosing how system components are organized",
      "Choosing the font size of comments",
      "Choosing variable names only",
      "Choosing keyboard shortcuts only"
    ],
    answer: 0
  },
  {
    id: 38,
    question: "Which question is most relevant during architectural design?",
    options: [
      "Should the system be centralized or distributed?",
      "What color should the logo be?",
      "What is the developer’s favorite IDE?",
      "How many pages should the manual contain?"
    ],
    answer: 0
  },
  {
    id: 39,
    question: "Which of the following is a benefit of using architectural patterns?",
    options: [
      "They provide proven solutions to recurring design problems",
      "They remove all need for developers",
      "They guarantee perfect performance",
      "They prevent requirements changes"
    ],
    answer: 0
  },
  {
    id: 40,
    question: "What statement best describes software architecture?",
    options: [
      "It is the fundamental organization of a system and its components",
      "It is only the final source code",
      "It is only the testing report",
      "It is only documentation"
    ],
    answer: 0
  },
  {
    id: 41,
    question: "Which requirement type strongly influences architectural design?",
    options: [
      "Nonfunctional requirements",
      "Spelling requirements",
      "File naming requirements only",
      "Commenting style only"
    ],
    answer: 0
  },
  {
    id: 42,
    question: "A government system must prevent unauthorized users from accessing citizen records. This is mainly a:",
    options: [
      "Security requirement",
      "Development requirement",
      "Reliability requirement",
      "Hardware requirement"
    ],
    answer: 0
  },
  {
    id: 43,
    question: "In a citizen service scenario, the presentation layer should mainly handle:",
    options: [
      "User interaction and display",
      "Direct hardware repair",
      "Payroll approval",
      "Compiler optimization"
    ],
    answer: 0
  },
  {
    id: 44,
    question: "In a layered architecture, business rules are usually placed in the:",
    options: [
      "Business logic layer",
      "Presentation layer",
      "Operating System layer",
      "All the mentioned"
    ],
    answer: 0
  },
  {
    id: 45,
    question: "A national records system where several services access a central citizen database is closest to which architectural pattern?",
    options: [
      "Repository architecture",
      "Pipe-and-filter architecture",
      "Standalone calculator architecture",
      "Random architecture"
    ],
    answer: 0
  },
  {
    id: 46,
    question: "A citizen portal accessing a remote government database is an example of:",
    options: [
      "Client-server architecture",
      "Simple user spreadsheet architecture",
      "Offline-only architecture",
      "Compiler architecture"
    ],
    answer: 0
  },
  {
    id: 47,
    question: "In a pipe-and-filter architecture, data is processed by:",
    options: [
      "A sequence of processing components",
      "A single user typing manually",
      "One database table only",
      "A printer queue"
    ],
    answer: 0
  },
  {
    id: 48,
    question: "A document validation system that checks format, scans for viruses, extracts metadata, and stores results may use:",
    options: [
      "Pipe-and-filter architecture",
      "Client-server architecture",
      "Repository architecture",
      "No architecture"
    ],
    answer: 0
  },
  {
    id: 49,
    question: "A deployment view mainly shows:",
    options: [
      "How software components are placed on hardware or servers",
      "The spelling of function names",
      "The color of buttons",
      "The personal opinions of users"
    ],
    answer: 0
  },
  {
    id: 50,
    question: "A logical view mainly shows:",
    options: [
      "The main functional components and their relationships",
      "The office seating plan",
      "The brand of computer monitors",
      "The payroll system only"
    ],
    answer: 0
  },
  {
    id: 51,
    question: "A good architecture should make future changes easier. This supports:",
    options: [
      "Maintainability",
      "Randomness",
      "Complexity for its own sake",
      "Manual repetition"
    ],
    answer: 0
  },
  {
    id: 52,
    question: "If a government system is expected to grow from 1,000 users to 1 million users, the architecture should consider:",
    options: [
      "Scalability requirement",
      "Maintainability requirement",
      "Functional requirement",
      "Development requirement"
    ],
    answer: 0
  },
  {
    id: 53,
    question: "Software testing is mainly used to:",
    options: [
      "Prove that software has no defects",
      "Show that software performs as required and discover defects",
      "Replace software design",
      "Eliminate the need for implementation"
    ],
    answer: 1
  },
  {
    id: 54,
    question: "In Sommerville’s view, testing is part of:",
    options: [
      "Software validation and verification",
      "Marketing only",
      "Hardware installation only",
      "User interface decoration"
    ],
    answer: 0
  },
  {
    id: 55,
    question: "Verification asks the question:",
    options: [
      "Are we building the product right?",
      "Are we building the right product?",
      "Is the project profitable?",
      "Is the user interface colorful?"
    ],
    answer: 0
  },
  {
    id: 56,
    question: "Validation asks the question:",
    options: [
      "Are we building the right product?",
      "Is the programming language modern?",
      "Are all programmers available?",
      "Is the system expensive?"
    ],
    answer: 0
  },
  {
    id: 57,
    question: "The main goal of defect testing is to:",
    options: [
      "Show that the software works perfectly",
      "Discover faults in the software",
      "Write user manuals",
      "Increase system size"
    ],
    answer: 1
  },
  {
    id: 58,
    question: "Testing can show:",
    options: [
      "The presence of defects",
      "The complete absence of defects",
      "That no maintenance is needed",
      "That requirements are unnecessary"
    ],
    answer: 0
  },
  {
    id: 59,
    question: "Which of the following is a limitation of software testing?",
    options: [
      "It can prove software is completely error-free",
      "It cannot test every possible input and condition in most systems",
      "It always removes all defects automatically",
      "It replaces software inspections"
    ],
    answer: 1
  },
  {
    id: 60,
    question: "Software inspections are different from testing because inspections:",
    options: [
      "Execute the program",
      "Examine software documents or code without execution",
      "Require only end users",
      "Are done after deployment only"
    ],
    answer: 1
  },
  {
    id: 61,
    question: "Which activity is an example of static verification?",
    options: [
      "Code inspection",
      "Running a login test",
      "Stress testing the server",
      "Executing a payment transaction"
    ],
    answer: 0
  },
  {
    id: 62,
    question: "Which activity is an example of dynamic verification?",
    options: [
      "Reading the requirements document",
      "Executing the program with test data",
      "Reviewing UML diagrams only",
      "Checking spelling in documentation"
    ],
    answer: 1
  },
  {
    id: 63,
    question: "Development testing is usually performed by:",
    options: [
      "The development team",
      "Customers only",
      "Government auditors only",
      "Marketing staff only"
    ],
    answer: 0
  },
  {
    id: 64,
    question: "Development testing mainly includes:",
    options: [
      "Unit testing",
      "Component testing",
      "System testing",
      "All the mentioned"
    ],
    answer: 3
  },
  {
    id: 65,
    question: "Unit testing focuses on testing:",
    options: [
      "Individual program units or classes",
      "The entire organization",
      "The final released system only",
      "User training materials"
    ],
    answer: 0
  },
  {
    id: 66,
    question: "In object-oriented systems, unit testing often focuses on:",
    options: [
      "Classes and their methods",
      "Office furniture",
      "Network cables only",
      "Project budgets"
    ],
    answer: 0
  },
  {
    id: 67,
    question: "Component testing focuses on:",
    options: [
      "Groups of interacting units",
      "Only the final user manual",
      "Software price",
      "Company policy"
    ],
    answer: 0
  },
  {
    id: 68,
    question: "System testing focuses on:",
    options: [
      "Testing the complete integrated system",
      "Testing only one function",
      "Testing only comments in code",
      "Testing only databases names"
    ],
    answer: 0
  },
  {
    id: 69,
    question: "In system testing, testers are especially interested in:",
    options: [
      "Interactions between components",
      "Font style in comments",
      "Programmer salaries",
      "Office location"
    ],
    answer: 0
  },
  {
    id: 70,
    question: "Which of the following is most likely to be found during system testing?",
    options: [
      "Errors in component interaction",
      "Spelling errors in variable names only",
      "Missing chairs in the office",
      "Wrong company logo only"
    ],
    answer: 0
  },
  {
    id: 71,
    question: "In test-driven development, tests are written:",
    options: [
      "Before the code is written",
      "Only after system delivery",
      "Only by the customer",
      "After maintenance ends"
    ],
    answer: 0
  },
  {
    id: 72,
    question: "The usual test-driven development cycle is:",
    options: [
      "Write test, write code, run test, refactor",
      "Write full system, ignore tests, deploy",
      "Deploy first, design later",
      "Test only after the customer complains"
    ],
    answer: 0
  },
  {
    id: 73,
    question: "In TDD, a new feature is complete when:",
    options: [
      "Its tests pass",
      "The programmer says it is complete without testing",
      "The code is long enough",
      "The system has no documentation"
    ],
    answer: 0
  },
  {
    id: 74,
    question: "One advantage of test-driven development is that it:",
    options: [
      "Produces a set of automated tests",
      "Removes the need for design completely",
      "Guarantees zero defects",
      "Eliminate all maintenance costs"
    ],
    answer: 0
  },
  {
    id: 75,
    question: "Release testing is usually performed to check whether:",
    options: [
      "The system is good enough for external release",
      "The programmer can type quickly",
      "The company logo is attractive",
      "The project manager likes the interface"
    ],
    answer: 0
  },
  {
    id: 76,
    question: "Release testing is usually a form of:",
    options: [
      "Black-box testing",
      "Unit testing only",
      "Code inspection only",
      "Compiler testing only"
    ],
    answer: 0
  },
  {
    id: 77,
    question: "In release testing, testers mainly test the system against:",
    options: [
      "System requirements",
      "Programmer preferences",
      "Office rules",
      "Keyboard layout"
    ],
    answer: 0
  },
  {
    id: 78,
    question: "Release testing should normally be performed by:",
    options: [
      "A separate testing team",
      "Only the original programmer",
      "Only the end user’s family",
      "Marketing staff only"
    ],
    answer: 0
  },
  {
    id: 79,
    question: "Black-box testing means testing the software by focusing on:",
    options: [
      "Inputs and outputs without knowing internal code structure",
      "Internal program statements only",
      "The color of the software box",
      "The programmer’s design notes only"
    ],
    answer: 0
  },
  {
    id: 80,
    question: "White-box testing means testing the software by focusing on:",
    options: [
      "The internal structure and logic of the code",
      "Only the system requirements",
      "Only the user interface",
      "Only the user manual"
    ],
    answer: 0
  },
  {
    id: 81,
    question: "Which technique is common associated with black-box testing?",
    options: [
      "Equivalence partitioning",
      "Code path coverage only",
      "Statement coverage only",
      "Loop inspection only"
    ],
    answer: 0
  },
  {
    id: 82,
    question: "Equivalence partitioning divides input data into:",
    options: [
      "Groups expected to behave similarly",
      "Random passwords",
      "Programming languages",
      "Hardware devices"
    ],
    answer: 0
  },
  {
    id: 83,
    question: "Structural testing is another name for:",
    options: [
      "White-box testing",
      "Black-box testing",
      "Acceptance testing only",
      "User testing only"
    ],
    answer: 0
  },
  {
    id: 84,
    question: "Acceptance testing is mainly performed to decide whether:",
    options: [
      "The system is acceptable to the customer",
      "The source code is long enough",
      "The software is expensive enough",
      "The office has enough computers"
    ],
    answer: 0
  },
  {
    id: 85,
    question: "Alpha testing is usually carried out:",
    options: [
      "At the developer’s site with users or testers",
      "After the system is used for ten years",
      "Only by competitors",
      "Without executing the system"
    ],
    answer: 0
  },
  {
    id: 86,
    question: "Beta testing is usually carried out:",
    options: [
      "By selected users in their own environment",
      "Only by the programmer at home",
      "Only by the compiler",
      "Before any code exists"
    ],
    answer: 0
  },
  {
    id: 87,
    question: "User testing is important because:",
    options: [
      "Users may discover problems not found by developers",
      "Users always know the source code",
      "Users replace all developers",
      "Users remove the need for requirements"
    ],
    answer: 0
  },
  {
    id: 88,
    question: "In acceptance testing, tests are often derived from:",
    options: [
      "User requirements and business scenarios",
      "Programmer hobbies",
      "Keyboard type",
      "Office decoration"
    ],
    answer: 0
  },
  {
    id: 89,
    question: "Regression testing is performed to check whether:",
    options: [
      "Changes have introduced new defects into existing functionality",
      "The software price has increased",
      "The programmer changed office",
      "The system logo is larger"
    ],
    answer: 0
  },
  {
    id: 90,
    question: "Automated testing is especially useful for:",
    options: [
      "Repeated regression testing",
      "Replacing all requirements",
      "Removing all defects automatically",
      "Avoiding software design"
    ],
    answer: 0
  },
  {
    id: 91,
    question: "When a bug is fixed, regression testing helps ensure that:",
    options: [
      "The fix has not broken other parts of the system",
      "The programmer has written fewer comments",
      "The system is now impossible to hack",
      "The software no longer needs maintenance"
    ],
    answer: 0
  },
  {
    id: 92,
    question: "What is the main idea of service-oriented software engineering?",
    options: [
      "Building software only with object-oriented classes",
      "Building applications by combining independent services",
      "Writing programs without testing",
      "Replacing all databases with files"
    ],
    answer: 1
  },
  {
    id: 93,
    question: "In service-oriented architecture, services are usually:",
    options: [
      "Loosely connected to one program language",
      "Tightly coupled and reusable software units",
      "Only used inside one computer",
      "Always manually executed"
    ],
    answer: 0
  },
  {
    id: 94,
    question: "A major benefit of SOA is that it helps organizations:",
    options: [
      "Avoid all security problems",
      "Reuse business functions across systems",
      "Eliminate requirements engineering",
      "Remove the need for networks"
    ],
    answer: 1
  },
  {
    id: 95,
    question: "What does SOA stand for?",
    options: [
      "Software Object Application",
      "Service-Oriented Architecture",
      "System Output Analysis",
      "Secure Online Algorithm"
    ],
    answer: 1
  },
  {
    id: 96,
    question: "A service in SOA normally communicates using:",
    options: [
      "Message-based communication",
      "Direct memory access only",
      "Manual file copying only",
      "Machine code instructions"
    ],
    answer: 0
  },
  {
    id: 97,
    question: "Which of the following is a key characteristic of a service?",
    options: [
      "It must be written in Java",
      "It is independent and accessed through a defined interface",
      "It can only be used once",
      "It must run on the same machine as the client"
    ],
    answer: 1
  },
  {
    id: 98,
    question: "Web services are commonly accessed using:",
    options: [
      "Standard Internet protocols",
      "Only offline storage devices",
      "Assembly language calls",
      "Printer commands"
    ],
    answer: 0
  },
  {
    id: 99,
    question: "SOAP is mainly used for:",
    options: [
      "Database cleaning",
      "Message exchange between services",
      "Drawing user interfaces",
      "Compiling source code"
    ],
    answer: 1
  },
  {
    id: 100,
    question: "WSDL is used to describe:",
    options: [
      "The service interface and how to access it",
      "The physical layout of a server room",
      "The password policy of a system",
      "The memory size of a computer"
    ],
    answer: 0
  },
  {
    id: 101,
    question: "WS-BPEL is mainly associated with:",
    options: [
      "Service workflow and composition",
      "Image compression",
      "Operating system scheduling",
      "Hardware testing"
    ],
    answer: 0
  },
  {
    id: 102,
    question: "Which standard is most closely related to defining a web service interface?",
    options: [
      "HTML",
      "WSDL",
      "CSS",
      "SQL"
    ],
    answer: 1
  },
  {
    id: 103,
    question: "Which standard is most closely related to service message exchange?",
    options: [
      "SOAP",
      "UML",
      "ERD",
      "TCP only"
    ],
    answer: 0
  },
  {
    id: 104,
    question: "RESTful services are based mainly on the idea of:",
    options: [
      "Objects and inheritance only",
      "Resources identified by URLs",
      "Local variables only",
      "Manual document approval"
    ],
    answer: 1
  },
  {
    id: 105,
    question: "In REST, a GET request is normally used to:",
    options: [
      "Delete a resource",
      "Read or retrieve a resource",
      "Create a new compiler",
      "Shut down the server"
    ],
    answer: 1
  },
  {
    id: 106,
    question: "In REST, a POST request is commonly used to:",
    options: [
      "Create a new resource or submit data",
      "Only read a resource",
      "Only delete a resource",
      "Format a hard disk"
    ],
    answer: 0
  },
  {
    id: 107,
    question: "The four common CRUD operations are:",
    options: [
      "Copy, Run, Undo, Display",
      "Create, Read, Update, Delete",
      "Compile, Read, Upload, Download",
      "Check, Restart, Use, Deploy"
    ],
    answer: 1
  },
  {
    id: 108,
    question: "Which HTTP method is usually associated with deleting a resource?",
    options: [
      "GET",
      "POST",
      "DELETE",
      "TRACE"
    ],
    answer: 2
  },
  {
    id: 109,
    question: "A RESTful service is usually considered lighter than SOAP because it:",
    options: [
      "Does not need any network connection",
      "Often uses simpler HTTP-based interactions",
      "Cannot transfer data",
      "Works only with desktop applications"
    ],
    answer: 1
  },
  {
    id: 110,
    question: "SOAP-based services are often described as more \"heavyweight\" because they:",
    options: [
      "Use complex XML-based standards",
      "Cannot support security",
      "Do not use messages",
      "Only work in mobile apps"
    ],
    answer: 0
  },
  {
    id: 111,
    question: "Which of the following is a benefit of using services from external providers?",
    options: [
      "The organization can reuse existing functionality",
      "The system no longer needs requirements",
      "The system becomes impossible to maintain",
      "The software cannot be updated"
    ],
    answer: 0
  },
  {
    id: 112,
    question: "A risk of using external services is that:",
    options: [
      "The service provider may change or withdraw the service",
      "The software will always run faster",
      "Testing becomes unnecessary",
      "Users cannot access the internet"
    ],
    answer: 0
  },
  {
    id: 113,
    question: "Service engineering means:",
    options: [
      "Developing services that can be reused in different applications",
      "Designing only hardware circuits",
      "Removing services from all applications",
      "Writing code without documentation"
    ],
    answer: 0
  },
  {
    id: 114,
    question: "The first stage in service engineering is usually:",
    options: [
      "Service candidate identification",
      "Deleting all existing services",
      "Buying new hardware",
      "Writing user manuals only"
    ],
    answer: 0
  },
  {
    id: 115,
    question: "During service design, engineers mainly define:",
    options: [
      "The service interface and implementation approach",
      "The company’s logo",
      "The keyboard layout",
      "The exam timetable"
    ],
    answer: 0
  },
  {
    id: 116,
    question: "Service implementation and deployment involve:",
    options: [
      "Testing and making the service available for use",
      "Only drawing diagrams",
      "Removing all documentation",
      "Avoiding quality checks"
    ],
    answer: 0
  },
  {
    id: 117,
    question: "Service composition means:",
    options: [
      "Combining several services to build a larger business process",
      "Splitting a monitor into parts",
      "Writing comments in source code",
      "Compressing images"
    ],
    answer: 0
  },
  {
    id: 118,
    question: "A workflow language is useful in SOA because it can:",
    options: [
      "Define the order in which services are invoked",
      "Replace all programming languages",
      "Eliminate all errors automatically",
      "Stop services from communicating"
    ],
    answer: 0
  },
  {
    id: 119,
    question: "In inter-organizational systems, services are useful because they:",
    options: [
      "Support information exchange between different organizations",
      "Require all organizations to use the same programming language",
      "Prevent system integration",
      "Remove the need for communication protocols"
    ],
    answer: 0
  },
  {
    id: 120,
    question: "A key difference between a service and a traditional software component is that services:",
    options: [
      "Are usually accessed through message-based communication",
      "Must always be installed on the client machine",
      "Cannot be reused",
      "Are never distributed"
    ],
    answer: 0
  },
  {
    id: 121,
    question: "Which statement best describes loose coupling in SOA?",
    options: [
      "Services depend heavily on each other’s internal code",
      "Services interact through interfaces without needing internal details",
      "Services cannot communicate",
      "Services must be compiled together"
    ],
    answer: 1
  },
  {
    id: 122,
    question: "Why is documentation important for a reusable service?",
    options: [
      "So potential users can understand and use it correctly",
      "So the code becomes secret",
      "So testing can be skipped",
      "So the service can only be used once"
    ],
    answer: 0
  },
  {
    id: 123,
    question: "Which is an example of a non-functional requirement for a service?",
    options: [
      "The service shall process 100 requests per second.",
      "The service shall calculate tax.",
      "The service shall display customer orders.",
      "The service shall create invoices."
    ],
    answer: 0
  },
  {
    id: 124,
    question: "Which is an example of a functional requirement for a service?",
    options: [
      "The service shall be available 99.9% of the time.",
      "The service shall encrypt all messages.",
      "The service shall return customer account details.",
      "The service shall respond within 2 seconds."
    ],
    answer: 2
  },
  {
    id: 125,
    question: "One reason legacy systems can be useful in SOA is that:",
    options: [
      "Their functionality can be wrapped and exposed as services",
      "They can be completely deleted without impact",
      "They are always written in machine binary code",
      "They require zero maintenance costs"
    ],
    answer: 0
  },
  {
    id: 126,
    question: "Which of the following best summarizes service-oriented software engineering?",
    options: [
      "A method for building systems from independent, reusable services",
      "A technique for designing only database tables",
      "A way to avoid software maintenance",
      "A process used only for small single-user programs"
    ],
    answer: 0
  },
  {
    id: 127,
    question: "What does WSDL stand for?",
    options: [
      "Web Service Description Language",
      "Web Server Definition Language",
      "Web System Design Language",
      "Web Security Language"
    ],
    answer: 0
  },
  {
    id: 128,
    question: "WSDL is mainly used to describe:",
    options: [
      "Database tables",
      "Web services",
      "Programming languages",
      "Operating systems"
    ],
    answer: 1
  },
  {
    id: 129,
    question: "WSDL is written in which format?",
    options: [
      "HTML",
      "JSON",
      "YAML",
      "XML"
    ],
    answer: 3
  },
  {
    id: 130,
    question: "The <portType> element defines:",
    options: [
      "The operations supported by the web service",
      "The database connection",
      "The server operating system",
      "The web page design"
    ],
    answer: 0
  },
  {
    id: 131,
    question: "The <binding> element in WSDL specifies:",
    options: [
      "The data type only",
      "The protocol and format used by the service",
      "The client name",
      "The error message"
    ],
    answer: 1
  },
  {
    id: 132,
    question: "The <service> element in WSDL defines:",
    options: [
      "The location of the web service",
      "The XML namespace only",
      "The programming code",
      "The database structure"
    ],
    answer: 0
  },
  {
    id: 133,
    question: "Which of the following is a main element of WSDL?",
    options: [
      "<service>",
      "<database>",
      "<class>",
      "<script>"
    ],
    answer: 0
  },
  {
    id: 134,
    question: "In WSDL, the <types> element is used to define:",
    options: [
      "Data types used by the web service",
      "The programming language",
      "The service address",
      "The server name"
    ],
    answer: 0
  },
  {
    id: 135,
    question: "The <message> element in WSDL describes:",
    options: [
      "The data exchanged between client and service",
      "The physical location of the service",
      "The network protocol only",
      "The user interface"
    ],
    answer: 0
  },
  {
    id: 136,
    question: "WSDL is commonly used with which protocol?",
    options: [
      "SOAP",
      "FTP",
      "SMTP",
      "DHCP"
    ],
    answer: 0
  },
  {
    id: 137,
    question: "Which element contains one or more endpoints in WSDL?",
    options: [
      "<service>",
      "<message>",
      "<types>",
      "<operation>"
    ],
    answer: 0
  },
  {
    id: 138,
    question: "An endpoint in WSDL is usually defined using:",
    options: [
      "Port",
      "Table",
      "Variable",
      "Function"
    ],
    answer: 0
  },
  {
    id: 139,
    question: "WSDL helps a client application to know:",
    options: [
      "How to connect to and use a web service",
      "How to install an operating system",
      "How to design a website layout",
      "How to fix network issues"
    ],
    answer: 0
  },
  {
    id: 140,
    question: "Which of the following best describes WSDL?",
    options: [
      "A language for styling web pages",
      "A document that describes web service operations and access details",
      "A tool for creating animations",
      "A database query language"
    ],
    answer: 1
  },
  {
    id: 141,
    question: "Which WSDL element describes a single action provided by a web service?",
    options: [
      "<operation>",
      "<binding>",
      "<service>",
      "<types>"
    ],
    answer: 0
  },
  {
    id: 142,
    question: "WSDL allows web services to be:",
    options: [
      "Platform-independent",
      "Hardware-dependent",
      "Browser-only",
      "Offline only"
    ],
    answer: 0
  },
  {
    id: 143,
    question: "Which of the following is NOT a WSDL element?",
    options: [
      "<stylesheet>",
      "<types>",
      "<message>",
      "<binding>"
    ],
    answer: 0
  },
  {
    id: 144,
    question: "WSDL is important because it provides:",
    options: [
      "A contract between service provider and service consumer",
      "A web browser",
      "A database engine",
      "An antivirus program"
    ],
    answer: 0
  },
  {
    id: 145,
    question: "In WSDL, input and output messages are usually part of:",
    options: [
      "An operation",
      "A database",
      "A stylesheet",
      "A server log"
    ],
    answer: 0
  },
  {
    id: 146,
    question: "Which technology is often used with WSDL to define data structure?",
    options: [
      "XML Schema",
      "JavaScript",
      "PHP",
      "REST"
    ],
    answer: 0
  },
  {
    id: 147,
    question: "WSDL describes a web service as a collection of:",
    options: [
      "Operations",
      "Tables",
      "Images",
      "Styles"
    ],
    answer: 0
  },
  {
    id: 148,
    question: "Which WSDL element describes how a service operation is called?",
    options: [
      "<binding>",
      "<types>",
      "<documentation>",
      "<import>"
    ],
    answer: 0
  },
  {
    id: 149,
    question: "WSDL is mainly used in:",
    options: [
      "Web service communication",
      "Image editing",
      "Video processing",
      "Game development"
    ],
    answer: 0
  },
  {
    id: 150,
    question: "A WSDL document acts like a:",
    options: [
      "Service contract",
      "Web browser",
      "Programming compiler",
      "Database server"
    ],
    answer: 0
  },
  {
    id: 151,
    question: "Which element in WSDL defines the address where the service can be accessed?",
    options: [
      "<port>",
      "<types>",
      "<message>",
      "<operation>"
    ],
    answer: 0
  },
  {
    id: 152,
    question: "In WSDL, the <definitions> element is:",
    options: [
      "The root element",
      "A database element",
      "A programming function",
      "A security tag"
    ],
    answer: 0
  },
  {
    id: 153,
    question: "Which part of WSDL defines abstract operations?",
    options: [
      "<portType>",
      "<service>",
      "<binding>",
      "<address>"
    ],
    answer: 0
  },
  {
    id: 154,
    question: "Which part of WSDL defines concrete protocol details?",
    options: [
      "<binding>",
      "<types>",
      "<message>",
      "<service>"
    ],
    answer: 0
  },
  {
    id: 155,
    question: "WSDL separates service description into:",
    options: [
      "Abstract and concrete parts",
      "Public and private files",
      "Static and dynamic pages",
      "Front-end and back-end code"
    ],
    answer: 0
  },
  {
    id: 156,
    question: "Which WSDL element is commonly used to define XML namespaces?",
    options: [
      "<definitions>",
      "<port>",
      "<operation>",
      "<input>"
    ],
    answer: 0
  },
  {
    id: 157,
    question: "In WSDL, the abstract description includes:",
    options: [
      "Types, messages, and portType",
      "Service URL only",
      "Username and password",
      "HTML page layout"
    ],
    answer: 0
  },
  {
    id: 158,
    question: "In WSDL, the concrete description includes:",
    options: [
      "Binding and service",
      "CSS and HTML",
      "SQL and tables",
      "Loops and conditions"
    ],
    answer: 0
  },
  {
    id: 159,
    question: "Which WSDL element can contain <input> and <output>?",
    options: [
      "<operation>",
      "<types>",
      "<binding>",
      "<definitions>"
    ],
    answer: 0
  },
  {
    id: 160,
    question: "The <input> element in WSDL represents:",
    options: [
      "Data sent from client to service",
      "Data sent from service to client",
      "Server hardware",
      "Web page color"
    ],
    answer: 0
  },
  {
    id: 161,
    question: "The <output> element in WSDL represents:",
    options: [
      "Data returned from service to client",
      "Data stored in database only",
      "CSS output",
      "Server configuration"
    ],
    answer: 0
  },
  {
    id: 162,
    question: "Which WSDL element is used to group related operations?",
    options: [
      "<portType>",
      "<message>",
      "<types>",
      "<address>"
    ],
    answer: 0
  },
  {
    id: 163,
    question: "Which language is commonly used inside WSDL to define complex data types?",
    options: [
      "XML Schema",
      "C++",
      "PHP",
      "Python"
    ],
    answer: 0
  },
  {
    id: 164,
    question: "A WSDL file usually has which file extension?",
    options: [
      ".wsdl",
      ".html",
      ".css",
      ".exe"
    ],
    answer: 0
  },
  {
    id: 165,
    question: "WSDL is useful because it allows clients to:",
    options: [
      "Discover and call web services",
      "Edit images",
      "Design logos",
      "Create viruses"
    ],
    answer: 0
  },
  {
    id: 166,
    question: "Which of the following is true about WSDL?",
    options: [
      "It describes what a web service does and how to access it",
      "It stores user passwords only",
      "It replaces the internet",
      "It is used only for mobile apps"
    ],
    answer: 0
  },
  {
    id: 167,
    question: "Which WSDL element can define multiple ports?",
    options: [
      "<service>",
      "<types>",
      "<message>",
      "<documentation>"
    ],
    answer: 0
  },
  {
    id: 168,
    question: "A port in WSDL is a combination of:",
    options: [
      "Binding and network address",
      "Username and password",
      "HTML and CSS",
      "Table and column"
    ],
    answer: 0
  },
  {
    id: 169,
    question: "Which protocol is most commonly associated with WSDL?",
    options: [
      "SOAP",
      "Bluetooth",
      "Telnet",
      "POP3"
    ],
    answer: 0
  },
  {
    id: 170,
    question: "Which of the following is an advantage of WSDL?",
    options: [
      "It supports interoperability between different platforms",
      "It only works with one programming language",
      "It removes the need for networks",
      "It is only written in binary"
    ],
    answer: 0
  },
  {
    id: 171,
    question: "WSDL allows a service consumer to know:",
    options: [
      "Available operations, message format, protocol, and address",
      "The color of the website",
      "The RAM size of the server",
      "The company logo"
    ],
    answer: 0
  },
  {
    id: 172,
    question: "The <documentation> element in WSDL is used for:",
    options: [
      "Human-readable descriptions",
      "Defining database tables",
      "Setting passwords",
      "Writing program loops"
    ],
    answer: 0
  },
  {
    id: 173,
    question: "Which of the following is NOT described by WSDL?",
    options: [
      "Web service operations",
      "Message format",
      "Service endpoint",
      "Physical server brand"
    ],
    answer: 3
  },
  {
    id: 174,
    question: "What does the <binding> element specify?",
    options: [
      "How the service operation is accessed using a protocol",
      "The database table structure",
      "The user interface design",
      "The programming language used"
    ],
    answer: 0
  },
  {
    id: 175,
    question: "Which protocol is used in the binding example?",
    options: [
      "SOAP over HTTP",
      "FTP",
      "SMTP",
      "TCP only"
    ],
    answer: 0
  },
  {
    id: 176,
    question: "WSDL helps a client application understand:",
    options: [
      "What operation to call, what data to send, and where to send it",
      "How to design graphics",
      "How to install software",
      "How to repair hardware"
    ],
    answer: 0
  },
  {
    id: 177,
    question: "WSDL is most closely related to:",
    options: [
      "Service-oriented architecture",
      "Image compression",
      "Desktop publishing",
      "Computer graphics"
    ],
    answer: 0
  },
  {
    id: 178,
    question: "In the example, what is the name of the web service?",
    options: [
      "AddService",
      "CalculatorService",
      "CalculatorPort",
      "AddInput"
    ],
    answer: 1,
    code: calculatorWSDL
  },
  {
    id: 179,
    question: "In the example, which operation is provided by the service?",
    options: [
      "Multiply",
      "Divide",
      "Add",
      "Subtract"
    ],
    answer: 2,
    code: calculatorWSDL
  },
  {
    id: 180,
    question: "In the example, the <types> element defines:",
    options: [
      "The service endpoint",
      "The input and output data structures",
      "The protocol only",
      "The server hardware"
    ],
    answer: 1,
    code: calculatorWSDL
  },
  {
    id: 181,
    question: "What are the input values for the Add operation?",
    options: [
      "name and age",
      "username and password",
      "num1 and num2",
      "result and answer"
    ],
    answer: 2,
    code: calculatorWSDL
  },
  {
    id: 182,
    question: "What is the data type of num1 in the example?",
    options: [
      "xsd:string",
      "xsd:boolean",
      "xsd:int",
      "xsd:float"
    ],
    answer: 3,
    code: calculatorWSDL
  },
  {
    id: 183,
    question: "What is the output value returned by the Add operation?",
    options: [
      "total",
      "result",
      "sumValue",
      "answerCode"
    ],
    answer: 2,
    code: calculatorWSDL
  },
  {
    id: 184,
    question: "Which WSDL element describes the input message?",
    options: [
      "<message name=\"AddInput\">",
      "<service name=\"CalculatorService\">",
      "<binding name=\"CalculatorBinding\">",
      "<port name=\"CalculatorPort\">"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 185,
    question: "Which WSDL element describes the output message?",
    options: [
      "<message name=\"AddOutput\">",
      "<portType>",
      "<soap:address>",
      "<service>"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 186,
    question: "In the example, CalculatorPortType is used to define:",
    options: [
      "The abstract operations of the service",
      "The physical server address",
      "The database name",
      "The CSS style"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 187,
    question: "Which element contains the operation named Add?",
    options: [
      "<portType>",
      "<documentation>",
      "<schema> only",
      "<address>"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 188,
    question: "In the example, the binding name is:",
    options: [
      "CalculatorService",
      "CalculatorBinding",
      "AddResponse",
      "AddRequest"
    ],
    answer: 1,
    code: calculatorWSDL
  },
  {
    id: 189,
    question: "What does style=\"document\" mean in the SOAP binding?",
    options: [
      "The SOAP message is document-style",
      "The service is a Word document",
      "The XML is converted to HTML",
      "The service stores documents only"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 190,
    question: "What does use=\"literal\" mean in the SOAP body?",
    options: [
      "The XML data follows the exact schema definition",
      "The data is encrypted automatically",
      "The service uses only text files",
      "The request is ignored"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 191,
    question: "Which element gives the actual URL of the web service?",
    options: [
      "<soap:address>",
      "<message>",
      "<types>",
      "<port>"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 192,
    question: "What is the service location in the example?",
    options: [
      "http://example.com/calculator",
      "http://calculator.org/wsdl",
      "http://example.org/add",
      "http://localhost/service"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 193,
    question: "In the example, the port name is:",
    options: [
      "CalculatorPort",
      "CalculatorBinding",
      "CalculatorPortType",
      "AddInput"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 194,
    question: "A WSDL port is a combination of:",
    options: [
      "Message and schema",
      "Binding and address",
      "Input and output only",
      "Username and password"
    ],
    answer: 1,
    code: calculatorWSDL
  },
  {
    id: 195,
    question: "What does targetNamespace define in WSDL?",
    options: [
      "A unique namespace for the service definitions",
      "The computer’s IP address",
      "The database password",
      "The XML file size"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 196,
    question: "What does the prefix xsd refer to?",
    options: [
      "XML Schema Definition",
      "Extra Service Data",
      "External Server Design",
      "XML SOAP Document"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 197,
    question: "What does the prefix soap mean in the example?",
    options: [
      "SOAP-specific WSDL elements",
      "Database commands",
      "HTML elements",
      "Java code"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 198,
    question: "Which part of the WSDL example defines AddRequest?",
    options: [
      "<xsd:element> inside <types>",
      "<service>",
      "<binding> only",
      "<message>"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 199,
    question: "Which part of the example connects AddInput with AddRequest?",
    options: [
      "<part name=\"parameters\" element=\"tns:AddRequest\" />",
      "<soap:address location=\"...\">",
      "<binding name=\"CalculatorBinding\">",
      "<service name=\"CalculatorService\">"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 200,
    question: "Which WSDL element tells the client what operations are available?",
    options: [
      "<portType>",
      "<service>",
      "<soap:address>",
      "<definitions>"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 201,
    question: "Which WSDL element tells the client where the service is located?",
    options: [
      "<types>",
      "<message>",
      "<soap:address>",
      "<operation>"
    ],
    answer: 2,
    code: calculatorWSDL
  },
  {
    id: 202,
    question: "Which of the following best describes the example WSDL?",
    options: [
      "It describes a calculator web service with an Add operation",
      "It describes a web page design",
      "It describes a database login system",
      "It describes a file compression tool"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 203,
    question: "In the example, AddInput and AddOutput are:",
    options: [
      "Messages",
      "Ports",
      "Bindings",
      "Services"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 204,
    question: "Which element is the root element of the WSDL document?",
    options: [
      "<definitions>",
      "<types>",
      "<binding>",
      "<service>"
    ],
    answer: 0,
    code: calculatorWSDL
  },
  {
    id: 205,
    question: "What does UDDI stand for?",
    options: [
      "Universal Data Description Interface",
      "Universal Description, Discovery, and Integration",
      "Unified Data Development Interface",
      "Universal Digital Data Integration"
    ],
    answer: 1
  },
  {
    id: 206,
    question: "UDDI is mainly used for:",
    options: [
      "Designing web pages",
      "Discovering web services",
      "Creating databases",
      "Encrypting files"
    ],
    answer: 1
  },
  {
    id: 207,
    question: "UDDI acts like a:",
    options: [
      "Web service registry",
      "Programming compiler",
      "Database query language",
      "Graphics editor"
    ],
    answer: 0
  },
  {
    id: 208,
    question: "Which of the following can be stored in UDDI?",
    options: [
      "Information about web service providers",
      "Images only",
      "Computer games",
      "Hardware drivers"
    ],
    answer: 0
  },
  {
    id: 209,
    question: "UDDI helps service consumers to:",
    options: [
      "Find available web services",
      "Write HTML code",
      "Install antivirus software",
      "Format a hard disk"
    ],
    answer: 0
  },
  {
    id: 210,
    question: "UDDI is commonly used together with:",
    options: [
      "SOAP and WSDL",
      "HTML and CSS only",
      "SQL and C++ only",
      "Bluetooth and Wi-Fi"
    ],
    answer: 0
  },
  {
    id: 211,
    question: "In web services, UDDI is used for:",
    options: [
      "Publishing and discovering services",
      "Drawing user interfaces",
      "Compressing files",
      "Creating animations"
    ],
    answer: 0
  },
  {
    id: 212,
    question: "Which component describes how to access a web service?",
    options: [
      "WSDL",
      "PDF",
      "JPG",
      "BIOS"
    ],
    answer: 0
  },
  {
    id: 213,
    question: "Which component is used to discover a web service?",
    options: [
      "UDDI",
      "HTML",
      "FTP",
      "DNS only"
    ],
    answer: 0
  },
  {
    id: 214,
    question: "Which of the following best describes UDDI?",
    options: [
      "A directory for web services",
      "A language for styling web pages",
      "A tool for editing photos",
      "A hardware device"
    ],
    answer: 0
  },
  {
    id: 215,
    question: "UDDI supports which main activity?",
    options: [
      "Service discovery",
      "Image rendering",
      "File deletion",
      "Hardware testing"
    ],
    answer: 0
  },
  {
    id: 216,
    question: "Who publishes information in a UDDI registry?",
    options: [
      "Service provider",
      "Service consumer only",
      "Web browser only",
      "Database administrator only"
    ],
    answer: 0
  },
  {
    id: 217,
    question: "Who searches the UDDI registry?",
    options: [
      "Service consumer",
      "Service driver",
      "Service editor",
      "Operating system kernel"
    ],
    answer: 0
  },
  {
    id: 218,
    question: "What does a service provider do in UDDI?",
    options: [
      "Publishes service information",
      "Deletes all service records",
      "Designs web page colors",
      "Converts XML to images"
    ],
    answer: 0
  },
  {
    id: 219,
    question: "What does a service consumer do in UDDI?",
    options: [
      "Searches for required services",
      "Creates hardware components",
      "Edits videos",
      "Formats documents only"
    ],
    answer: 0
  },
  {
    id: 220,
    question: "UDDI stores service information in which form?",
    options: [
      "Registry entries",
      "Image pixels",
      "Audio files",
      "Machine code only"
    ],
    answer: 0
  },
  {
    id: 221,
    question: "Which language format is commonly used with UDDI messages?",
    options: [
      "XML",
      "CSS",
      "Python only",
      "Binary only"
    ],
    answer: 0
  },
  {
    id: 222,
    question: "UDDI communication normally uses:",
    options: [
      "SOAP messages",
      "JPEG files",
      "CSS files",
      "MP3 files"
    ],
    answer: 0
  },
  {
    id: 223,
    question: "Which of the following is NOT a main purpose of UDDI?",
    options: [
      "Publish web services",
      "Discover web services",
      "Store service information",
      "Design website layout"
    ],
    answer: 3
  },
  {
    id: 224,
    question: "UDDI is useful because it allows organizations to:",
    options: [
      "Advertise and locate web services",
      "Replace computer hardware",
      "Create video games",
      "Remove the need for networks"
    ],
    answer: 0
  },
  {
    id: 225,
    question: "In service-oriented architecture, UDDI provides:",
    options: [
      "Service registry",
      "User interface design",
      "Operating system scheduling",
      "Image compression"
    ],
    answer: 0
  },
  {
    id: 226,
    question: "A UDDI registry is similar to:",
    options: [
      "A telephone directory for web services",
      "A photo album",
      "A music player",
      "A firewall only"
    ],
    answer: 0
  },
  {
    id: 227,
    question: "Which document is usually linked in UDDI to describe service details?",
    options: [
      "WSDL document",
      "CSS file",
      "JPEG image",
      "PowerPoint file"
    ],
    answer: 0
  },
  {
    id: 228,
    question: "UDDI helps answer which question?",
    options: [
      "Where can I find a suitable web service?",
      "What color should my website be?",
      "How do I edit a video?",
      "How do I remove RAM?"
    ],
    answer: 0
  },
  {
    id: 229,
    question: "UDDI belongs to which web service role?",
    options: [
      "Service registry",
      "Service requester only",
      "Service provider only",
      "Web browser only"
    ],
    answer: 0
  },
  {
    id: 230,
    question: "The three main roles in web services are:",
    options: [
      "Service provider, service requester, and service registry",
      "Designer, artist, and editor",
      "CPU, RAM, and hard disk",
      "User, password, and email"
    ],
    answer: 0
  },
  {
    id: 231,
    question: "In the web service model, UDDI supports the relationship between:",
    options: [
      "Provider and requester",
      "Keyboard and mouse",
      "Monitor and printer",
      "Compiler and debugger"
    ],
    answer: 0
  },
  {
    id: 232,
    question: "UDDI is platform-independent because it is based on:",
    options: [
      "Open standards",
      "A single programming language",
      "A specific operating system",
      "A specific hardware brand"
    ],
    answer: 0
  },
  {
    id: 233,
    question: "Which category of information in UDDI describes business information?",
    options: [
      "White pages",
      "Blue pages",
      "Red pages",
      "Black pages"
    ],
    answer: 0
  },
  {
    id: 234,
    question: "Which category of information in UDDI describes service classification?",
    options: [
      "Yellow pages",
      "White pages",
      "Green pages",
      "Red pages"
    ],
    answer: 0
  },
  {
    id: 235,
    question: "Which category of information in UDDI describes technical details about services?",
    options: [
      "Blue pages",
      "Yellow pages",
      "White pages",
      "Green pages"
    ],
    answer: 3
  },
  {
    id: 236,
    question: "White pages in UDDI include:",
    options: [
      "Business name, address, and contact information",
      "Service protocol details only",
      "Website color details",
      "Database tables only"
    ],
    answer: 0
  },
  {
    id: 237,
    question: "Yellow pages in UDDI include:",
    options: [
      "Business and service classification",
      "Server passwords",
      "User interface colors",
      "Image formats"
    ],
    answer: 0
  },
  {
    id: 238,
    question: "Green pages in UDDI include:",
    options: [
      "Technical information about how to access services",
      "Company logo only",
      "Customer reviews only",
      "Employee salaries"
    ],
    answer: 0
  },
  {
    id: 239,
    question: "Which UDDI information helps identify a business?",
    options: [
      "White pages",
      "Green pages only",
      "Source code",
      "CSS files"
    ],
    answer: 0
  },
  {
    id: 240,
    question: "Which UDDI information helps classify a service by industry or category?",
    options: [
      "Yellow pages",
      "White pages only",
      "HTML files",
      "Database logs"
    ],
    answer: 0
  },
  {
    id: 241,
    question: "Which UDDI information helps a client bind to a service?",
    options: [
      "Green pages",
      "Yellow pages only",
      "Image files",
      "Text formatting"
    ],
    answer: 0
  },
  {
    id: 242,
    question: "UDDI can be used to find:",
    options: [
      "A web service that meets a specific business need",
      "A lost keyboard",
      "A deleted image",
      "A broken monitor"
    ],
    answer: 0
  },
  {
    id: 243,
    question: "What does SOAP stand for?",
    options: [
      "Simple Object Access Protocol",
      "Secure Online Access Protocol",
      "Service Oriented Application Protocol",
      "Simple Online Application Program"
    ],
    answer: 0
  },
  {
    id: 244,
    question: "SOAP is mainly used for:",
    options: [
      "Web service communication",
      "Image editing",
      "Video compression",
      "Website styling"
    ],
    answer: 0
  },
  {
    id: 245,
    question: "SOAP messages are written in:",
    options: [
      "XML",
      "HTML",
      "CSS",
      "SQL"
    ],
    answer: 0
  },
  {
    id: 246,
    question: "SOAP is commonly used with:",
    options: [
      "WSDL",
      "CSS",
      "JPEG",
      "Excel"
    ],
    answer: 0
  },
  {
    id: 247,
    question: "SOAP can be transported using which protocol?",
    options: [
      "HTTP",
      "SMTP",
      "TCP",
      "All of the above"
    ],
    answer: 3
  },
  {
    id: 248,
    question: "The main purpose of SOAP is to:",
    options: [
      "Exchange structured information between applications",
      "Design web pages",
      "Create animations",
      "Store images"
    ],
    answer: 0
  },
  {
    id: 249,
    question: "SOAP is:",
    options: [
      "Platform-independent",
      "Platform-dependent",
      "Browser-only",
      "Hardware-dependent"
    ],
    answer: 0
  },
  {
    id: 250,
    question: "SOAP is:",
    options: [
      "Language-independent",
      "Java-only",
      "Python-only",
      "C++ only"
    ],
    answer: 0
  },
  {
    id: 251,
    question: "Which of the following is the root element of a SOAP message?",
    options: [
      "Envelope",
      "Body",
      "Header",
      "Fault"
    ],
    answer: 0
  },
  {
    id: 252,
    question: "The SOAP Envelope defines:",
    options: [
      "The start and end of a SOAP message",
      "The database table",
      "The web page style",
      "The server hardware"
    ],
    answer: 0
  },
  {
    id: 253,
    question: "Which SOAP element is optional?",
    options: [
      "Header",
      "Envelope",
      "Body",
      "XML declaration"
    ],
    answer: 0
  },
  {
    id: 254,
    question: "Which SOAP element contains the actual message data?",
    options: [
      "Body",
      "Header",
      "Envelope",
      "Namespace"
    ],
    answer: 0
  },
  {
    id: 255,
    question: "The SOAP Header is used to contain:",
    options: [
      "Additional information such as authentication",
      "Image files",
      "CSS codes",
      "SQL queries only"
    ],
    answer: 0
  },
  {
    id: 256,
    question: "The SOAP Body contains:",
    options: [
      "Request or response information",
      "Website layout",
      "Database password only",
      "Hardware information"
    ],
    answer: 0
  },
  {
    id: 257,
    question: "Which SOAP element is used to describe errors?",
    options: [
      "Fault",
      "ErrorPage",
      "Exception",
      "Warning"
    ],
    answer: 0
  },
  {
    id: 258,
    question: "The SOAP Fault element appears inside:",
    options: [
      "Body",
      "Header",
      "Envelope only",
      "WSDL only"
    ],
    answer: 0
  },
  {
    id: 259,
    question: "SOAP uses which format for data exchange?",
    options: [
      "XML-based format",
      "Binary-only format",
      "Image format",
      "Audio format"
    ],
    answer: 0
  },
  {
    id: 260,
    question: "Which of the following is a valid SOAP message part?",
    options: [
      "Envelope",
      "Table",
      "Script",
      "Style"
    ],
    answer: 0
  },
  {
    id: 261,
    question: "Which SOAP element must appear in every SOAP message?",
    options: [
      "Envelope",
      "Header",
      "Fault",
      "Attachment"
    ],
    answer: 0
  },
  {
    id: 262,
    question: "Which SOAP element is required to contain the message content?",
    options: [
      "Body",
      "Header",
      "Fault",
      "Service"
    ],
    answer: 0
  },
  {
    id: 263,
    question: "SOAP is often used in:",
    options: [
      "Service-Oriented Architecture",
      "Photo editing",
      "Desktop publishing",
      "Gaming only"
    ],
    answer: 0
  },
  {
    id: 264,
    question: "SOAP works by sending:",
    options: [
      "XML messages",
      "CSS files",
      "Image files only",
      "Video files only"
    ],
    answer: 0
  },
  {
    id: 265,
    question: "SOAP over HTTP usually uses which HTTP method?",
    options: [
      "POST",
      "GET only",
      "DELETE only",
      "PATCH only"
    ],
    answer: 0
  },
  {
    id: 266,
    question: "Which technology describes SOAP-based web services?",
    options: [
      "WSDL",
      "CSS",
      "HTML",
      "PNG"
    ],
    answer: 0
  },
  {
    id: 267,
    question: "Which technology can be used to discover SOAP web services?",
    options: [
      "UDDI",
      "Photoshop",
      "BIOS",
      "SMTP only"
    ],
    answer: 0
  },
  {
    id: 268,
    question: "SOAP is considered:",
    options: [
      "A protocol",
      "A database",
      "A programming language",
      "An operating system"
    ],
    answer: 0
  },
  {
    id: 269,
    question: "SOAP messages are usually exchanged between:",
    options: [
      "Client and web service",
      "Keyboard and monitor",
      "Printer and scanner only",
      "CPU and RAM only"
    ],
    answer: 0
  },
  {
    id: 270,
    question: "Which of the following is an advantage of SOAP?",
    options: [
      "It supports security and reliability standards",
      "It only works with one platform",
      "It cannot use XML",
      "It is used only for images"
    ],
    answer: 0
  },
  {
    id: 271,
    question: "Which of the following is a disadvantage of SOAP?",
    options: [
      "It can be more complex and heavier than REST",
      "It cannot use HTTP",
      "It is not XML-based",
      "It cannot be used for web services"
    ],
    answer: 0
  },
  {
    id: 272,
    question: "Which of the following best describes SOAP?",
    options: [
      "A protocol for exchanging XML-based messages between applications",
      "A language for styling web pages",
      "A tool for drawing diagrams",
      "A database management system"
    ],
    answer: 0
  },
  {
    id: 273,
    question: "SOAP is commonly used in enterprise systems because it supports:",
    options: [
      "Security, transactions, and reliability",
      "Image editing",
      "Game graphics",
      "Web page colors"
    ],
    answer: 0
  },
  {
    id: 274,
    question: "Which SOAP part may contain security tokens?",
    options: [
      "Header",
      "Body only",
      "Fault only",
      "Port only"
    ],
    answer: 0
  },
  {
    id: 275,
    question: "SOAP is based on:",
    options: [
      "XML standards",
      "CSS standards",
      "Image standards",
      "Audio standards"
    ],
    answer: 0
  },
  {
    id: 276,
    question: "Which of the following is NOT a SOAP element?",
    options: [
      "Envelope",
      "Header",
      "Body",
      "Stylesheet"
    ],
    answer: 3
  },
  {
    id: 277,
    question: "SOAP communication usually follows which pattern?",
    options: [
      "Request and response",
      "Paint and erase",
      "Compile and debug only",
      "Save and print only"
    ],
    answer: 0
  },
  {
    id: 278,
    question: "SOAP is useful when applications need:",
    options: [
      "Standardized and structured communication",
      "Website color selection",
      "Image cropping",
      "Audio recording"
    ],
    answer: 0
  },
  {
    id: 279,
    question: "What does JSON stand for?",
    options: [
      "Java Standard Object Notation",
      "JavaScript Object Notation",
      "Java Source Object Network",
      "JavaScript Online Notation"
    ],
    answer: 1
  },
  {
    id: 280,
    question: "JSON is mainly used for:",
    options: [
      "Styling web pages",
      "Storing and exchanging data",
      "Creating images",
      "Designing hardware"
    ],
    answer: 1
  },
  {
    id: 281,
    question: "JSON data is written as:",
    options: [
      "Key-value pairs",
      "Tables only",
      "Images only",
      "Machine code"
    ],
    answer: 0
  },
  {
    id: 282,
    question: "Which symbol is used to define a JSON object?",
    options: [
      "[]",
      "{}",
      "()",
      "<>"
    ],
    answer: 1
  },
  {
    id: 283,
    question: "Which symbol is used to define a JSON array?",
    options: [
      "{}",
      "()",
      "[]",
      "<>"
    ],
    answer: 2
  },
  {
    id: 284,
    question: "Which of the following is a valid JSON object?",
    options: [
      "{ \"name\": \"Ali\", \"age\": 20 }",
      "{ name: Ali, age: 20 }",
      "{ \"name\" : Ali }",
      "<name>Ali</name>"
    ],
    answer: 0
  },
  {
    id: 285,
    question: "In JSON, keys must be written inside:",
    options: [
      "Single quotes",
      "Double quotes",
      "Brackets only",
      "Parentheses"
    ],
    answer: 1
  },
  {
    id: 286,
    question: "Which of the following is a valid JSON string?",
    options: [
      "'Hello'",
      "\"Hello\"",
      "Hello",
      "<Hello>"
    ],
    answer: 1
  },
  {
    id: 287,
    question: "Which data type is supported by JSON?",
    options: [
      "String",
      "Number",
      "Boolean",
      "All of the above"
    ],
    answer: 3
  },
  {
    id: 288,
    question: "Which of the following is NOT a valid JSON data type?",
    options: [
      "String",
      "Number",
      "Function",
      "Boolean"
    ],
    answer: 2
  },
  {
    id: 289,
    question: "JSON is commonly used with:",
    options: [
      "Web APIs",
      "CSS only",
      "Image editors",
      "Operating systems only"
    ],
    answer: 0
  },
  {
    id: 290,
    question: "JSON is based on which programming language syntax?",
    options: [
      "JavaScript",
      "Python only",
      "C only",
      "SQL only"
    ],
    answer: 0
  },
  {
    id: 291,
    question: "JSON is:",
    options: [
      "Lightweight",
      "Complex only",
      "Hardware-dependent",
      "Used only for images"
    ],
    answer: 0
  },
  {
    id: 292,
    question: "Which of the following represents a JSON array?",
    options: [
      "{\"colors\":\"red\"}",
      "[\"red\",\"green\",\"blue\"]",
      "{\"red\",\"green\"}",
      "<colors>red</colors>"
    ],
    answer: 1
  },
  {
    id: 293,
    question: "What is the value of \"active\" in this JSON?\n```json\n{\n \"active\": true\n}\n```",
    options: [
      "String",
      "Boolean",
      "Array",
      "Object"
    ],
    answer: 1
  },
  {
    id: 294,
    question: "What is the value of \"age\" in this JSON?\n```json\n{\n \"age\": 25\n}\n```",
    options: [
      "String",
      "Number",
      "Boolean",
      "Object"
    ],
    answer: 1
  },
  {
    id: 295,
    question: "Which value represents empty data in JSON?",
    options: [
      "empty",
      "none",
      "null",
      "blank"
    ],
    answer: 2
  },
  {
    id: 296,
    question: "Which of the following is valid JSON?",
    options: [
      "{ \"city\": \"Cairo\" }",
      "{ city: \"Cairo\" }",
      "{ \"city\" = \"Cairo\" }",
      "[ city = Cairo ]"
    ],
    answer: 0
  },
  {
    id: 297,
    question: "In JSON, key and value are separated by:",
    options: [
      "Semicolon",
      "Colon",
      "Equal sign",
      "Dot"
    ],
    answer: 1
  },
  {
    id: 298,
    question: "Multiple key-value pairs in JSON are separated by:",
    options: [
      "Commas",
      "Dots",
      "Semicolons",
      "Slashes"
    ],
    answer: 0
  },
  {
    id: 299,
    question: "Which of the following is a valid JSON boolean value?",
    options: [
      "True",
      "TRUE",
      "true",
      "yes"
    ],
    answer: 2
  },
  {
    id: 300,
    question: "JSON boolean values are written as:",
    options: [
      "\"True\" and \"False\"",
      "true and false",
      "\"YES\" and \"NO\"",
      "\"true\" and \"false\" only"
    ],
    answer: 1
  },
  {
    id: 301,
    question: "Which of the following is a JSON object inside another object?",
    options: [
      "```json\n{\n \"student\":{\n   \"name\":\"Sara\",\n   \"age\":21\n }\n}\n```",
      "```json\n{\n \"student\":\"Sara\"\n}\n```",
      "```xml\n<student>Sara</student>\n```",
      "```text\nstudent = Sara\n```"
    ],
    answer: 0
  },
  {
    id: 302,
    question: "What does this JSON represent?\n```json\n{\n \"name\":\"Omar\",\n \"skills\":[\"Java\",\"Python\",\"SQL\"]\n}\n```",
    options: [
      "A person with a list of skills",
      "A web page design",
      "A database table only",
      "An image file"
    ],
    answer: 0
  },
  {
    id: 303,
    question: "In the example above, \"skills\" is:",
    options: [
      "A number",
      "A boolean",
      "An array",
      "A null value"
    ],
    answer: 2
  },
  {
    id: 304,
    question: "JSON files usually have which extension?",
    options: [
      ".json",
      ".html",
      ".css",
      ".exe"
    ],
    answer: 0
  },
  {
    id: 305,
    question: "JSON is easier to read because it is:",
    options: [
      "Text-based",
      "Image-based",
      "Audio-based",
      "Hardware-based"
    ],
    answer: 0
  },
  {
    id: 306,
    question: "Which of the following is true about JSON?",
    options: [
      "It is language-independent",
      "It only works with JavaScript",
      "It cannot store numbers",
      "It is used only for styling"
    ],
    answer: 0
  },
  {
    id: 307,
    question: "JSON is often used as an alternative to:",
    options: [
      "XML",
      "CSS",
      "JPEG",
      "MP3"
    ],
    answer: 0
  },
  {
    id: 308,
    question: "Which is generally lighter and easier to parse than XML?",
    options: [
      "JSON",
      "HTML",
      "CSS",
      "SOAP"
    ],
    answer: 0
  },
  {
    id: 309,
    question: "Which JSON value is invalid?",
    options: [
      "\"Ahmed\"",
      "25",
      "true",
      "undefined"
    ],
    answer: 3
  },
  {
    id: 310,
    question: "Which of the following is valid JSON?",
    options: [
      "```json\n{\n \"id\":1,\n \"name\":\"Book\"\n}\n```",
      "```json\n{\n id:1,\n name:Book\n}\n```",
      "```json\n{\n \"id\"=1\n}\n```",
      "```json\n{\n id 1\n}\n```"
    ],
    answer: 0
  },
  {
    id: 311,
    question: "In JSON, arrays can contain:",
    options: [
      "Strings only",
      "Numbers only",
      "Objects only",
      "Different JSON values"
    ],
    answer: 3
  },
  {
    id: 312,
    question: "What is the correct JSON format for a list of students?",
    options: [
      "```json\n[\n {\"name\":\"Ali\"},\n {\"name\":\"Mona\"}\n]\n```",
      "```json\nstudents = Ali, Mona\n```",
      "```xml\n<students><name>Ali</name></students>\n```",
      "```json\n(\"Ali\",\"Mona\")\n```"
    ],
    answer: 0
  },
  {
    id: 313,
    question: "Which of the following is a JSON number?",
    options: [
      "100",
      "\"100\"",
      "<100>",
      "x100"
    ],
    answer: 0
  },
  {
    id: 314,
    question: "What is the difference between \"100\" and 100 in JSON?",
    options: [
      "\"100\" is a string, while 100 is a number",
      "Both are numbers",
      "Both are strings",
      "\"100\" is invalid"
    ],
    answer: 0
  },
  {
    id: 315,
    question: "JSON is commonly used to send data between:",
    options: [
      "Client and server",
      "Keyboard and mouse",
      "Printer and scanner",
      "CPU and fan"
    ],
    answer: 0
  },
  {
    id: 316,
    question: "Which method is commonly used in JavaScript to convert JSON text into an object?",
    options: [
      "JSON.parse()",
      "JSON.convert()",
      "JSON.object()",
      "JSON.read()"
    ],
    answer: 0
  },
  {
    id: 317,
    question: "Which method is commonly used in JavaScript to convert an object into JSON text?",
    options: [
      "JSON.stringify()",
      "JSON.parse()",
      "JSON.text()",
      "JSON.object()"
    ],
    answer: 0
  },
  {
    id: 318,
    question: "Which of the following best describes JSON?",
    options: [
      "A lightweight format for storing and exchanging data",
      "A programming language for building operating systems",
      "A tool for editing videos",
      "A language for styling web pages"
    ],
    answer: 0
  },
  {
    id: 319,
    question: "SOAP is mainly a:",
    options: [
      "Protocol",
      "Data format",
      "Programming language",
      "Database"
    ],
    answer: 0
  },
  {
    id: 320,
    question: "JSON is mainly a:",
    options: [
      "Protocol",
      "Data format",
      "Operating system",
      "Web server"
    ],
    answer: 1
  },
  {
    id: 321,
    question: "SOAP messages are written in:",
    options: [
      "XML",
      "JSON",
      "HTML only",
      "CSS"
    ],
    answer: 0
  },
  {
    id: 322,
    question: "JSON data is written using:",
    options: [
      "Key-value pairs",
      "XML tags only",
      "SQL tables",
      "HTML tags"
    ],
    answer: 0
  },
  {
    id: 323,
    question: "Which one is usually more lightweight?",
    options: [
      "SOAP",
      "JSON",
      "WSDL",
      "UDDI"
    ],
    answer: 1
  },
  {
    id: 324,
    question: "Which one is generally more complex?",
    options: [
      "SOAP",
      "JSON",
      "Plain text",
      "CSV"
    ],
    answer: 0
  },
  {
    id: 325,
    question: "SOAP is commonly used in:",
    options: [
      "Enterprise web services",
      "Image editing",
      "Game graphics only",
      "Website styling"
    ],
    answer: 0
  },
  {
    id: 326,
    question: "JSON is commonly used in:",
    options: [
      "REST APIs",
      "CSS files only",
      "Hardware design",
      "Operating system installation"
    ],
    answer: 0
  },
  {
    id: 327,
    question: "SOAP usually works with:",
    options: [
      "WSDL",
      "CSS",
      "JPEG",
      "MP3"
    ],
    answer: 0
  },
  {
    id: 328,
    question: "JSON is commonly used to exchange data between:",
    options: [
      "Client and server",
      "Keyboard and mouse",
      "Monitor and printer",
      "CPU and fan"
    ],
    answer: 0
  },
  {
    id: 329,
    question: "Which one has a strict message structure with Envelope and Body?",
    options: [
      "SOAP",
      "JSON",
      "CSV",
      "HTML"
    ],
    answer: 0
  },
  {
    id: 330,
    question: "Which one uses { } to represent objects?",
    options: [
      "SOAP",
      "JSON",
      "XML",
      "WSDL"
    ],
    answer: 1
  },
  {
    id: 331,
    question: "Which one uses tags like `<Envelope>` and `<Body>`?",
    options: [
      "JSON",
      "SOAP",
      "CSS",
      "SQL"
    ],
    answer: 1
  },
  {
    id: 332,
    question: "Which one is easier for humans to read and write?",
    options: [
      "JSON",
      "SOAP",
      "XML",
      "WSDL"
    ],
    answer: 0
  },
  {
    id: 333,
    question: "Which one supports built-in error handling using Fault?",
    options: [
      "SOAP",
      "JSON",
      "HTML",
      "CSS"
    ],
    answer: 0
  },
  {
    id: 334,
    question: "SOAP error messages are usually represented by:",
    options: [
      "Fault element",
      "Error line",
      "CSS rule",
      "Image tag"
    ],
    answer: 0
  },
  {
    id: 335,
    question: "JSON does not define a built-in standard for:",
    options: [
      "Data representation",
      "Error handling like SOAP Fault",
      "Key-value pairs",
      "Arrays"
    ],
    answer: 1
  },
  {
    id: 336,
    question: "Which one is more suitable for mobile and lightweight web applications?",
    options: [
      "JSON",
      "SOAP",
      "UDDI",
      "WSDL"
    ],
    answer: 0
  },
  {
    id: 337,
    question: "Which one is more suitable when strong standards for security and reliability are needed?",
    options: [
      "SOAP",
      "JSON",
      "CSS",
      "HTML"
    ],
    answer: 0
  },
  {
    id: 338,
    question: "SOAP can use which transport protocol?",
    options: [
      "HTTP",
      "SMTP",
      "TCP",
      "All of the above"
    ],
    answer: 3
  },
  {
    id: 339,
    question: "JSON is most commonly transferred over:",
    options: [
      "HTTP/HTTPS",
      "Printer cable",
      "HDMI",
      "Bluetooth only"
    ],
    answer: 0
  },
  {
    id: 340,
    question: "Which one is not a complete communication protocol by itself?",
    options: [
      "JSON",
      "SOAP",
      "HTTP",
      "SMTP"
    ],
    answer: 0
  },
  {
    id: 341,
    question: "SOAP defines rules for:",
    options: [
      "Message formatting and communication",
      "Image color",
      "Web page layout",
      "Font size"
    ],
    answer: 0
  },
  {
    id: 342,
    question: "JSON defines rules for:",
    options: [
      "Representing structured data",
      "Sending email directly",
      "Creating web service contracts",
      "Describing service endpoints"
    ],
    answer: 0
  },
  {
    id: 343,
    question: "Which one is associated with XML?",
    options: [
      "SOAP",
      "JSON",
      "CSS",
      "SQL"
    ],
    answer: 0
  },
  {
    id: 344,
    question: "Which one is associated with key-value data?",
    options: [
      "JSON",
      "SOAP",
      "WSDL",
      "UDDI"
    ],
    answer: 0
  },
  {
    id: 345,
    question: "SOAP is often considered heavier because:",
    options: [
      "It uses XML and strict message structure",
      "It uses only numbers",
      "It does not support messages",
      "It is used only offline"
    ],
    answer: 0
  },
  {
    id: 346,
    question: "JSON is often considered lightweight because:",
    options: [
      "It has a simple and compact structure",
      "It uses many XML tags",
      "It requires WSDL",
      "It is a security protocol"
    ],
    answer: 0
  },
  {
    id: 347,
    question: "Which one commonly uses WSDL to describe services?",
    options: [
      "SOAP",
      "JSON",
      "CSS",
      "HTML"
    ],
    answer: 0
  },
  {
    id: 348,
    question: "Which one is more commonly used with RESTful APIs?",
    options: [
      "JSON",
      "SOAP",
      "UDDI",
      "WSDL"
    ],
    answer: 0
  },
  {
    id: 349,
    question: "Which statement is correct?",
    options: [
      "SOAP is a protocol, while JSON is a data format",
      "SOAP and JSON are both operating systems",
      "JSON is a protocol, while SOAP is a database",
      "SOAP is used only for images"
    ],
    answer: 0
  },
  {
    id: 350,
    question: "Which statement is correct?",
    options: [
      "SOAP uses XML, while JSON uses key-value pairs",
      "SOAP requires XML, while JSON uses only XML tags",
      "JSON requires WSDL, while SOAP does not",
      "SOAP is smaller than JSON in most cases"
    ],
    answer: 3
  },
  {
    id: 351,
    question: "Which one is better for simple data exchange in modern web applications?",
    options: [
      "JSON",
      "SOAP",
      "UDDI",
      "WSDL"
    ],
    answer: 0
  },
  {
    id: 352,
    question: "Which one is better for complex enterprise applications requiring formal contracts?",
    options: [
      "SOAP",
      "JSON",
      "CSS",
      "JPEG"
    ],
    answer: 0
  },
  {
    id: 353,
    question: "Which example represents JSON?",
    options: [
      "```json\n{\n  \"name\":\"Ali\",\n  \"age\":22\n}\n```",
      "```xml\n<soap:Envelope>\n```",
      "```text\ncolor : blue\n```",
      "```sql\nSELECT * FROM students;\n```"
    ],
    answer: 0
  },
  {
    id: 354,
    question: "Which example represents a SOAP message?",
    options: [
      "```json\n{\n  \"city\":\"Cairo\"\n}\n```",
      "```xml\n<soap:Envelope>\n  <soap:Body>\n    <GetStudent>\n      <id>1</id>\n    </GetStudent>\n  </soap:Body>\n</soap:Envelope>\n```",
      "```html\n<h1>Hello</h1>\n```",
      "```text\nHello world\n```"
    ],
    answer: 1
  },
  {
    id: 355,
    question: "In the SOAP example, `<soap:Envelope>` represents:",
    options: [
      "The root element of a SOAP message",
      "A JSON object",
      "A database table",
      "A programming loop"
    ],
    answer: 0
  },
  {
    id: 356,
    question: "In the JSON example, `\"name\":\"Ali\"` represents:",
    options: [
      "A key-value pair",
      "A SOAP Header",
      "An XML namespace",
      "A WSDL operation"
    ],
    answer: 0
  },
  {
    id: 357,
    question: "Which format is shorter for the same simple data?",
    options: [
      "JSON",
      "SOAP",
      "XML SOAP Envelope",
      "WSDL"
    ],
    answer: 0
  },
  {
    id: 358,
    question: "Which format is more verbose?",
    options: [
      "SOAP",
      "JSON",
      "Plain text",
      "Number data"
    ],
    answer: 0
  },
  {
    id: 359,
    question: "Which one is more suitable for a banking system requiring strong formal standards?",
    options: [
      "SOAP",
      "JSON",
      "Plain text",
      "CSS"
    ],
    answer: 0
  },
  {
    id: 360,
    question: "Which one is more suitable for a mobile app requesting simple user data?",
    options: [
      "JSON",
      "SOAP",
      "CSS",
      "HTML"
    ],
    answer: 0
  },
  {
    id: 361,
    question: "SOAP messages normally include:",
    options: [
      "Envelope and Body",
      "Only square brackets",
      "CSS selector and property",
      "SQL table and row"
    ],
    answer: 0
  },
  {
    id: 362,
    question: "JSON normally includes:",
    options: [
      "Objects and arrays",
      "Envelope and Fault only",
      "HTML tags only",
      "SOAP headers only"
    ],
    answer: 0
  },
  {
    id: 363,
    question: "What does REST stand for?",
    options: [
      "Remote Execution State Transfer",
      "Representational State Transfer",
      "Resource Exchange Service Technology",
      "Reliable Enterprise Service Transfer"
    ],
    answer: 1
  },
  {
    id: 364,
    question: "REST is mainly used for:",
    options: [
      "Web API communication",
      "Image editing",
      "Hardware testing",
      "Video compression"
    ],
    answer: 0
  },
  {
    id: 365,
    question: "REST is an:",
    options: [
      "Architectural style",
      "Programming language",
      "Database system",
      "Operating system"
    ],
    answer: 0
  },
  {
    id: 366,
    question: "REST APIs commonly use which protocol?",
    options: [
      "HTTP/HTTPS",
      "FTP only",
      "Bluetooth",
      "SMTP only"
    ],
    answer: 0
  },
  {
    id: 367,
    question: "In REST, everything is treated as a:",
    options: [
      "Resource",
      "File only",
      "Function only",
      "Variable only"
    ],
    answer: 0
  },
  {
    id: 368,
    question: "A REST resource is commonly identified using:",
    options: [
      "URI or URL",
      "CSS selector",
      "SQL command",
      "Image tag"
    ],
    answer: 0
  },
  {
    id: 369,
    question: "Which HTTP method is commonly used to retrieve data?",
    options: [
      "GET",
      "POST",
      "DELETE",
      "PUT"
    ],
    answer: 0
  },
  {
    id: 370,
    question: "Which HTTP method is commonly used to create a new resource?",
    options: [
      "GET",
      "POST",
      "DELETE",
      "HEAD"
    ],
    answer: 1
  },
  {
    id: 371,
    question: "Which HTTP method is commonly used to update an existing resource completely?",
    options: [
      "GET",
      "POST",
      "PUT",
      "OPTIONS"
    ],
    answer: 2
  },
  {
    id: 372,
    question: "Which HTTP method is commonly used to remove a resource?",
    options: [
      "DELETE",
      "GET",
      "POST",
      "CONNECT"
    ],
    answer: 0
  },
  {
    id: 373,
    question: "REST APIs commonly exchange data using:",
    options: [
      "JSON",
      "CSS",
      "JPEG only",
      "Machine code only"
    ],
    answer: 0
  },
  {
    id: 374,
    question: "REST can also support which data format?",
    options: [
      "XML",
      "Plain text",
      "HTML",
      "All of the above"
    ],
    answer: 3
  },
  {
    id: 375,
    question: "Which of the following is an example of a REST API endpoint?",
    options: [
      "/students/1",
      "<student>1</student>",
      "SELECT * FROM students",
      "body { color:red; }"
    ],
    answer: 0
  },
  {
    id: 376,
    question: "In the endpoint `/users/5`, what does 5 usually represent?",
    options: [
      "User ID",
      "HTTP method",
      "Server password",
      "File extension"
    ],
    answer: 0
  },
  {
    id: 377,
    question: "REST APIs are usually:",
    options: [
      "Stateless",
      "Stateful only",
      "Offline only",
      "Hardware-dependent"
    ],
    answer: 0
  },
  {
    id: 378,
    question: "Stateless means:",
    options: [
      "Each request contains all information needed to process it",
      "The server always remembers every previous request",
      "The client cannot send data",
      "The API works without a network"
    ],
    answer: 0
  },
  {
    id: 379,
    question: "REST is commonly compared with:",
    options: [
      "SOAP",
      "CSS",
      "JPEG",
      "BIOS"
    ],
    answer: 0
  },
  {
    id: 380,
    question: "Compared with SOAP, REST is usually:",
    options: [
      "Simpler and lighter",
      "More dependent on XML only",
      "Used only for desktop apps",
      "A database language"
    ],
    answer: 0
  },
  {
    id: 381,
    question: "REST is commonly used in:",
    options: [
      "Mobile apps and web applications",
      "Image drawing only",
      "Hardware manufacturing",
      "Video editing only"
    ],
    answer: 0
  },
  {
    id: 382,
    question: "Which of the following best describes REST?",
    options: [
      "An architectural style for designing networked APIs",
      "A language for styling web pages",
      "A database engine",
      "A file compression tool"
    ],
    answer: 0
  },
  {
    id: 383,
    question: "In the REST example below, what is the HTTP method?\n```text\nGET /students/1 HTTP/1.1\nHost: example.com\nAccept: application/json\n```",
    options: [
      "GET",
      "POST",
      "DELETE",
      "PATCH"
    ],
    answer: 0
  },
  {
    id: 384,
    question: "In the REST example below, what resource is being requested?\n```text\nGET /students/1 HTTP/1.1\nHost: example.com\nAccept: application/json\n```",
    options: [
      "/students/1",
      "example.com",
      "application/json",
      "HTTP/1.1"
    ],
    answer: 0
  },
  {
    id: 385,
    question: "In `/students/1`, the number 1 usually represents:",
    options: [
      "Student ID",
      "Server number",
      "HTTP version",
      "File size"
    ],
    answer: 0
  },
  {
    id: 386,
    question: "Accept: application/json means the client wants:",
    options: [
      "JSON response",
      "CSS response",
      "Image response only",
      "SQL response"
    ],
    answer: 0
  },
  {
    id: 387,
    question: "What format is used in the JSON Response Example below?\n```json\n{\n  \"id\":1,\n  \"name\":\"Ali\",\n  \"major\":\"Computer Science\"\n}\n```",
    options: [
      "JSON",
      "XML",
      "CSS",
      "SQL"
    ],
    answer: 0
  },
  {
    id: 388,
    question: "What is the value of \"name\" in the JSON Response Example below?\n```json\n{\n  \"id\":1,\n  \"name\":\"Ali\",\n  \"major\":\"Computer Science\"\n}\n```",
    options: [
      "Ali",
      "Computer Science",
      "1",
      "Student"
    ],
    answer: 0
  },
  {
    id: 389,
    question: "What is the value of \"id\" in the JSON Response Example below?\n```json\n{\n  \"id\":1,\n  \"name\":\"Ali\",\n  \"major\":\"Computer Science\"\n}\n```",
    options: [
      "1",
      "Ali",
      "Computer Science",
      "JSON"
    ],
    answer: 0
  },
  {
    id: 390,
    question: "In the JSON response, \"major\" represents:",
    options: [
      "A key",
      "HTTP method",
      "Status code",
      "Server name"
    ],
    answer: 0
  },
  {
    id: 391,
    question: "In REST, actions are usually represented by:",
    options: [
      "HTTP methods",
      "Image files",
      "Database names",
      "CSS classes"
    ],
    answer: 0
  },
  {
    id: 392,
    question: "REST APIs are popular because they are:",
    options: [
      "Simple, flexible, and lightweight",
      "Used only with XML",
      "Hard to use with web apps",
      "Only for offline systems"
    ],
    answer: 0
  }
];
