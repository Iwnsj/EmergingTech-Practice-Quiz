/**
 * CpE 327 — Emerging Technologies Quiz  |  Question Bank (Terminology based on Lesson)
 */

const QUESTIONS = [
    {
        "topic": "Emerging Technologies",
        "question": "What are emerging technologies?",
        "options": [
            "Technologies that were popular decades ago",
            "Innovations currently developing or rapidly growing, expected to significantly influence industries and society",
            "Technologies exclusively used in military applications",
            "Software tools used only in education"
        ],
        "answer": 1
    },
    {
        "topic": "Emerging Technologies",
        "question": "Which of the following is NOT listed as a characteristic of emerging technologies?",
        "options": [
            "Rapid innovation",
            "High investment",
            "Limited to a single industry",
            "Creates new jobs and industries"
        ],
        "answer": 2
    },
    {
        "topic": "Emerging Technologies",
        "question": "Which of the following is an example of an emerging technology?",
        "options": [
            "Fax machines",
            "Blockchain",
            "Analog television",
            "Typewriters"
        ],
        "answer": 1
    },
    {
        "topic": "Emerging Technologies",
        "question": "Emerging technologies are expected to:",
        "options": [
            "Only replace existing jobs without creating new ones",
            "Solve previously impossible problems",
            "Have no impact on society",
            "Decrease industrial adoption over time"
        ],
        "answer": 1
    },
    {
        "topic": "Cognitive Science",
        "question": "What is Cognitive Science?",
        "options": [
            "The study of computer hardware architecture",
            "An interdisciplinary study of how humans think, learn, remember, and make decisions",
            "A branch of mathematics focused on algorithms",
            "The study of network protocols"
        ],
        "answer": 1
    },
    {
        "topic": "Cognitive Science",
        "question": "Which of the following fields is involved in Cognitive Science?",
        "options": [
            "Civil Engineering",
            "Neuroscience",
            "Mechanical Engineering",
            "Astronomy"
        ],
        "answer": 1
    },
    {
        "topic": "Cognitive Science",
        "question": "Which is NOT a human cognitive process discussed in the lesson?",
        "options": [
            "Perception",
            "Photosynthesis",
            "Attention",
            "Reasoning"
        ],
        "answer": 1
    },
    {
        "topic": "Cognitive Science",
        "question": "Which of the following is an application of Cognitive Science?",
        "options": [
            "Building bridges",
            "Brain-Computer Interfaces",
            "Oil refining",
            "Textile manufacturing"
        ],
        "answer": 1
    },
    {
        "topic": "Cognitive Science",
        "question": "Adaptive Learning Systems are an application of:",
        "options": [
            "Quantum Computing",
            "Cognitive Science",
            "Blockchain",
            "Edge Computing"
        ],
        "answer": 1
    },
    {
        "topic": "Robotics",
        "question": "Robotics combines which two main elements to design intelligent machines?",
        "options": [
            "Music and art",
            "Hardware and software",
            "Marketing and finance",
            "Chemistry and biology"
        ],
        "answer": 1
    },
    {
        "topic": "Robotics",
        "question": "Which of the following is an INPUT component of a robot?",
        "options": [
            "Motors",
            "Robotic Arm",
            "Ultrasonic Sensor",
            "Display"
        ],
        "answer": 2
    },
    {
        "topic": "Robotics",
        "question": "In the architecture of a robot, what comes immediately after 'Sensors'?",
        "options": [
            "Movement / Output",
            "Environment",
            "Controller / Microcontroller",
            "Actuators"
        ],
        "answer": 2
    },
    {
        "topic": "Robotics",
        "question": "Which of the following is an advantage of Robotics?",
        "options": [
            "Job Displacement",
            "High Cost",
            "Increased Productivity",
            "Ethical Concerns"
        ],
        "answer": 2
    },
    {
        "topic": "Robotics",
        "question": "Which processing platform is mentioned as a robotics component?",
        "options": [
            "PlayStation",
            "Arduino",
            "Xbox",
            "Nintendo Switch"
        ],
        "answer": 1
    },
    {
        "topic": "Robotics",
        "question": "Which of the following is a disadvantage of Robotics?",
        "options": [
            "High Accuracy",
            "Continuous Operation",
            "Improved Safety",
            "Job Displacement"
        ],
        "answer": 3
    },
    {
        "topic": "Robotics",
        "question": "Robots rely on all of the following EXCEPT:",
        "options": [
            "Feedback Control",
            "Computer Vision",
            "Social Media Marketing",
            "Motion Planning"
        ],
        "answer": 2
    },
    {
        "topic": "Artificial Intelligence",
        "question": "What does AI refer to?",
        "options": [
            "Machines capable of performing tasks requiring human intelligence",
            "Any software running on a computer",
            "A specific programming language",
            "Hardware-only solutions for computing"
        ],
        "answer": 0
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Which is the correct order of a typical AI workflow?",
        "options": [
            "Prediction ΓåÆ Input ΓåÆ Feedback ΓåÆ Data Processing",
            "Input Data ΓåÆ Data Processing ΓåÆ ML Model ΓåÆ Prediction/Decision ΓåÆ Feedback ΓåÆ Model Improvement",
            "Model Improvement ΓåÆ Feedback ΓåÆ Input Data",
            "Feedback ΓåÆ Prediction ΓåÆ Input ΓåÆ Model Improvement"
        ],
        "answer": 1
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Which of the following is AI based on?",
        "options": [
            "Mechanical engineering only",
            "Neural Networks",
            "Manual labor optimization",
            "Traditional accounting methods"
        ],
        "answer": 1
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Which is an advantage of AI?",
        "options": [
            "Privacy Issues",
            "Security Risks",
            "Predictive Analytics",
            "Unemployment"
        ],
        "answer": 2
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Which is a disadvantage of AI?",
        "options": [
            "Better Decision Making",
            "Faster Processing",
            "Bias",
            "Automation"
        ],
        "answer": 2
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Which type of Machine Learning uses labeled data?",
        "options": [
            "Unsupervised Learning",
            "Reinforcement Learning",
            "Supervised Learning",
            "Transfer Learning"
        ],
        "answer": 2
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Reinforcement Learning works by:",
        "options": [
            "Using labeled datasets",
            "Finding hidden patterns in data",
            "Learning through rewards and penalties",
            "Copying human brain cells"
        ],
        "answer": 2
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Which of the following is an example of an Intelligent Assistant or Chatbot?",
        "options": [
            "Microsoft Excel",
            "Adobe Photoshop",
            "ChatGPT",
            "Google Maps"
        ],
        "answer": 2
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Which sensor is used in autonomous vehicles?",
        "options": [
            "Thermometer",
            "LiDAR",
            "Barometer",
            "Seismograph"
        ],
        "answer": 1
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Predictive Maintenance uses AI to:",
        "options": [
            "Build new machines from scratch",
            "Predict machine failures before they occur",
            "Replace all human workers",
            "Design user interfaces"
        ],
        "answer": 1
    },
    {
        "topic": "Artificial Intelligence",
        "question": "AI can assist doctors in analyzing all of the following EXCEPT:",
        "options": [
            "X-rays",
            "MRI",
            "Legal contracts",
            "CT Scans"
        ],
        "answer": 2
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Edge AI performs AI processing on:",
        "options": [
            "Only cloud servers",
            "Supercomputers in data centers",
            "Local devices instead of cloud servers",
            "Mainframe computers"
        ],
        "answer": 2
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Which of the following is a technical challenge of AI?",
        "options": [
            "Low power consumption",
            "Small datasets",
            "Bias in training data",
            "Inexpensive hardware"
        ],
        "answer": 2
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Which of the following is an ethical issue related to AI?",
        "options": [
            "Faster processing speeds",
            "Deepfakes",
            "Improved accuracy",
            "Better automation"
        ],
        "answer": 1
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Machine Learning is best described as:",
        "options": [
            "A subset of AI that allows computers to learn patterns from data",
            "A type of computer hardware",
            "A programming language",
            "A database management system"
        ],
        "answer": 0
    },
    {
        "topic": "Quantum Computing",
        "question": "Quantum Computing uses principles of which field to process information?",
        "options": [
            "Classical mechanics",
            "Thermodynamics",
            "Quantum mechanics",
            "Fluid dynamics"
        ],
        "answer": 2
    },
    {
        "topic": "Quantum Computing",
        "question": "What do quantum computers use instead of bits?",
        "options": [
            "Bytes",
            "Qubits",
            "Pixels",
            "Nodes"
        ],
        "answer": 1
    },
    {
        "topic": "Quantum Computing",
        "question": "A classical computer bit can be:",
        "options": [
            "0 and 1 simultaneously",
            "Only 0 or 1",
            "Any number from 0 to 9",
            "Only 1"
        ],
        "answer": 1
    },
    {
        "topic": "Quantum Computing",
        "question": "What is Superposition in quantum computing?",
        "options": [
            "Two qubits becoming linked regardless of distance",
            "Enhancing correct answers while canceling wrong ones",
            "One qubit representing multiple states simultaneously",
            "Measuring the final output of a computation"
        ],
        "answer": 2
    },
    {
        "topic": "Quantum Computing",
        "question": "What is Entanglement in quantum computing?",
        "options": [
            "One qubit representing multiple states simultaneously",
            "Two qubits becoming linked regardless of distance",
            "Canceling incorrect answers",
            "Cooling the quantum processor"
        ],
        "answer": 1
    },
    {
        "topic": "Quantum Computing",
        "question": "Interference in quantum computing:",
        "options": [
            "Links qubits together over long distances",
            "Represents multiple states simultaneously",
            "Enhances correct answers while canceling incorrect ones",
            "Heats up the quantum processor"
        ],
        "answer": 2
    },
    {
        "topic": "Quantum Computing",
        "question": "Which is a component of Quantum Computer Architecture?",
        "options": [
            "GPU clusters",
            "Cryogenic Cooling",
            "Hard disk drives",
            "LCD monitors"
        ],
        "answer": 1
    },
    {
        "topic": "Quantum Computing",
        "question": "Quantum computing can be applied in cryptography to:",
        "options": [
            "Only strengthen current encryption",
            "Break current encryption and develop quantum-safe encryption",
            "Eliminate the need for passwords",
            "Create social media platforms"
        ],
        "answer": 1
    },
    {
        "topic": "Quantum Computing",
        "question": "Which is a Quantum Computing application in drug discovery?",
        "options": [
            "Social media analysis",
            "Protein simulation and chemical reactions",
            "Video game development",
            "Website design"
        ],
        "answer": 1
    },
    {
        "topic": "Quantum Computing",
        "question": "Quantum Computing can solve optimization problems such as:",
        "options": [
            "Painting and sculpture",
            "Delivery routes and scheduling",
            "Music composition",
            "Creative writing"
        ],
        "answer": 1
    },
    {
        "topic": "Internet of Things",
        "question": "What is the Internet of Things (IoT)?",
        "options": [
            "A social media platform",
            "A network of physical devices embedded with sensors and software that collect and exchange data over the Internet",
            "A type of programming language",
            "A single device connected to the internet"
        ],
        "answer": 1
    },
    {
        "topic": "Internet of Things",
        "question": "Which is NOT a characteristic of IoT?",
        "options": [
            "Connectivity",
            "Automation",
            "Manual-only operation",
            "Real-time monitoring"
        ],
        "answer": 2
    },
    {
        "topic": "Internet of Things",
        "question": "Which of the following is an example of an IoT device?",
        "options": [
            "Traditional wall clock",
            "Fitness tracker",
            "Notebook (paper)",
            "Regular light bulb"
        ],
        "answer": 1
    },
    {
        "topic": "Internet of Things",
        "question": "In the IoT Architecture, what comes after 'Communication Network'?",
        "options": [
            "Physical Devices",
            "User Applications",
            "Cloud or Edge Platform",
            "Sensors & Actuators"
        ],
        "answer": 2
    },
    {
        "topic": "Internet of Things",
        "question": "Which is a component of IoT systems?",
        "options": [
            "Typewriters",
            "Microcontrollers",
            "Vinyl records",
            "Film projectors"
        ],
        "answer": 1
    },
    {
        "topic": "Internet of Things",
        "question": "Smart Cities use IoT for all of the following EXCEPT:",
        "options": [
            "Smart traffic management",
            "Air quality monitoring",
            "Manual paper filing systems",
            "Intelligent street lighting"
        ],
        "answer": 2
    },
    {
        "topic": "Internet of Things",
        "question": "Industrial IoT (IIoT) is used for:",
        "options": [
            "Social media posting",
            "Predictive maintenance and equipment monitoring",
            "Video streaming services",
            "Online gaming"
        ],
        "answer": 1
    },
    {
        "topic": "Internet of Things",
        "question": "Which is a technical challenge of IoT?",
        "options": [
            "Too much human interaction needed",
            "Security vulnerabilities",
            "Low cost of implementation",
            "Simple architecture"
        ],
        "answer": 1
    },
    {
        "topic": "Edge Computing",
        "question": "Edge Computing processes data:",
        "options": [
            "Only in centralized cloud servers",
            "Closer to where it is generated",
            "Exclusively on mobile phones",
            "Only in data centers"
        ],
        "answer": 1
    },
    {
        "topic": "Edge Computing",
        "question": "Traditional cloud computing introduces all of the following problems EXCEPT:",
        "options": [
            "Network delays",
            "Higher bandwidth usage",
            "Faster real-time decisions",
            "Privacy concerns"
        ],
        "answer": 2
    },
    {
        "topic": "Edge Computing",
        "question": "Which is a benefit of Edge Computing?",
        "options": [
            "Increased network delays",
            "Higher bandwidth usage",
            "Reduced latency",
            "More privacy concerns"
        ],
        "answer": 2
    },
    {
        "topic": "Edge Computing",
        "question": "In IoT and Edge Computing integration, what comes after the Edge Device?",
        "options": [
            "Sensors",
            "User Dashboard",
            "Local Processing",
            "Cloud Storage"
        ],
        "answer": 2
    },
    {
        "topic": "Edge Computing",
        "question": "Edge Computing solves cloud computing problems by:",
        "options": [
            "Sending more data to the cloud",
            "Processing data locally",
            "Increasing bandwidth usage",
            "Removing all internet connections"
        ],
        "answer": 1
    },
    {
        "topic": "Cybersecurity",
        "question": "Hardware and software solutions designed to protect computer systems, networks, devices, and data from unauthorized access, cyberattacks, and digital threats.",
        "options": [
            "Network Security",
            "Cybersecurity Technologies",
            "Information Systems",
            "Cryptography"
        ],
        "answer": 1
    },
    {
        "topic": "Cybersecurity",
        "question": "Protects systems using dedicated physical components instead of relying solely on software.",
        "options": [
            "Software-Based Security",
            "Cloud Security",
            "Hardware-Based Security",
            "Endpoint Security"
        ],
        "answer": 2
    },
    {
        "topic": "Cybersecurity",
        "question": "A cybersecurity model based on the principle: \"Never Trust, Always Verify.\"",
        "options": [
            "Zero-Trust Architecture",
            "VPN",
            "Firewall",
            "Intrusion Detection System"
        ],
        "answer": 0
    },
    {
        "topic": "Cybersecurity",
        "question": "Analyzes network traffic and system behavior to detect cyber threats automatically.",
        "options": [
            "Predictive Maintenance",
            "AI-Powered Threat Detection",
            "Machine Learning",
            "Data Analytics"
        ],
        "answer": 1
    },
    {
        "topic": "Cybersecurity",
        "question": "Develops encryption algorithms designed to resist attacks from future quantum computers.",
        "options": [
            "Symmetric Encryption",
            "Asymmetric Encryption",
            "Post-Quantum Cryptography",
            "Hash Functions"
        ],
        "answer": 2
    },
    {
        "topic": "5G Technology",
        "question": "The fifth generation of wireless communication technology, providing significantly faster speeds, lower latency, and greater device connectivity.",
        "options": [
            "4G LTE",
            "Wi-Fi 6",
            "Bluetooth",
            "5G Technology"
        ],
        "answer": 3
    },
    {
        "topic": "Neuromorphic Computing",
        "question": "A computing architecture inspired by the structure and operation of the human brain.",
        "options": [
            "Quantum Computing",
            "Neuromorphic Computing",
            "Edge Computing",
            "Cloud Computing"
        ],
        "answer": 1
    },
    {
        "topic": "Cybersecurity",
        "question": "Includes specialized hardware features that protect sensitive operations during computation.",
        "options": [
            "Secure Processors",
            "Graphics Processing Unit",
            "Microcontrollers",
            "Cloud Servers"
        ],
        "answer": 0
    },
    {
        "topic": "5G Technology",
        "question": "Which network generation was primarily known for enabling video streaming?",
        "options": [
            "2G",
            "3G",
            "4G",
            "5G"
        ],
        "answer": 2
    },
    {
        "topic": "Neuromorphic Computing",
        "question": "A key advantage of Neuromorphic Computing that leads to longer battery life and reduced heat generation.",
        "options": [
            "High clock speeds",
            "Energy-Efficient AI Processing",
            "Cloud Dependency",
            "Massive Data Storage"
        ],
        "answer": 1
    }
];
