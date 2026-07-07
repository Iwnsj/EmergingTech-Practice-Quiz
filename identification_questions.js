/**
 * CpE 327 — Emerging Technologies Identification Quiz  |  Question Bank (Terminology based on Lesson)
 */

const IDENTIFICATION_QUESTIONS = [
    {
        "topic": "Emerging Technologies",
        "question": "Innovations that are currently developing or rapidly growing and are expected to significantly influence industries, society, and everyday life.",
        "options": [
            "",
            "",
            "",
            "Emerging Technologies"
        ],
        "answer": 3
    },
    {
        "topic": "Cognitive Science",
        "question": "An interdisciplinary study of how humans think, learn, remember, and make decisions.",
        "options": [
            "Cognitive Science",
            "",
            "",
            ""
        ],
        "answer": 0
    },
    {
        "topic": "Robotics",
        "question": "Combines hardware and software to design intelligent machines capable of interacting with the physical world.",
        "options": [
            "",
            "Robotics",
            "",
            ""
        ],
        "answer": 1
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Refers to machines capable of performing tasks requiring human intelligence.",
        "options": [
            "",
            "",
            "Artificial Intelligence",
            ""
        ],
        "answer": 2
    },
    {
        "topic": "Artificial Intelligence",
        "question": "A subset of AI that allows computers to learn patterns from data without explicitly programming every rule.",
        "options": [
            "Machine Learning",
            "",
            "",
            ""
        ],
        "answer": 0
    },
    {
        "topic": "Artificial Intelligence",
        "question": "A machine learning approach that uses labeled data.",
        "options": [
            "",
            "Supervised Learning",
            "",
            ""
        ],
        "answer": 1
    },
    {
        "topic": "Artificial Intelligence",
        "question": "A machine learning approach that finds hidden patterns.",
        "options": [
            "",
            "",
            "",
            "Unsupervised Learning"
        ],
        "answer": 3
    },
    {
        "topic": "Artificial Intelligence",
        "question": "A machine learning approach that learns through rewards and penalties.",
        "options": [
            "",
            "",
            "Reinforcement Learning",
            ""
        ],
        "answer": 2
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Vehicles capable of driving with minimal or no human intervention.",
        "options": [
            "Autonomous Vehicles",
            "",
            "",
            ""
        ],
        "answer": 0
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Uses AI to predict machine failures before they occur.",
        "options": [
            "",
            "Predictive Maintenance",
            "",
            ""
        ],
        "answer": 1
    },
    {
        "topic": "Artificial Intelligence",
        "question": "Performs AI processing directly on local devices instead of cloud servers.",
        "options": [
            "",
            "",
            "Edge AI",
            ""
        ],
        "answer": 2
    },
    {
        "topic": "Quantum Computing",
        "question": "Uses principles of quantum mechanics to process information.",
        "options": [
            "",
            "",
            "",
            "Quantum Computing"
        ],
        "answer": 3
    },
    {
        "topic": "Quantum Computing",
        "question": "The basic unit of a quantum computer that can be 0 and 1 simultaneously.",
        "options": [
            "Qubit",
            "",
            "",
            ""
        ],
        "answer": 0
    },
    {
        "topic": "Quantum Computing",
        "question": "A core principle where one qubit represents multiple states simultaneously.",
        "options": [
            "",
            "Superposition",
            "",
            ""
        ],
        "answer": 1
    },
    {
        "topic": "Quantum Computing",
        "question": "A core principle where two qubits become linked regardless of distance.",
        "options": [
            "",
            "",
            "Entanglement",
            ""
        ],
        "answer": 2
    },
    {
        "topic": "Quantum Computing",
        "question": "A core principle that enhances correct answers while canceling incorrect ones.",
        "options": [
            "",
            "",
            "",
            "Interference"
        ],
        "answer": 3
    },
    {
        "topic": "Internet of Things",
        "question": "A network of physical devices embedded with sensors, software, processors, and communication technologies that collect, exchange, and analyze data over the Internet.",
        "options": [
            "Internet of Things",
            "",
            "",
            ""
        ],
        "answer": 0
    },
    {
        "topic": "Internet of Things",
        "question": "Uses interconnected devices to automate and remotely control household systems.",
        "options": [
            "",
            "Smart Home",
            "",
            ""
        ],
        "answer": 1
    },
    {
        "topic": "Internet of Things",
        "question": "Uses IoT technologies to improve public services, infrastructure, transportation, and environmental sustainability.",
        "options": [
            "",
            "",
            "Smart Cities",
            ""
        ],
        "answer": 2
    },
    {
        "topic": "Internet of Things",
        "question": "Connects machines, sensors, and industrial equipment to improve manufacturing efficiency.",
        "options": [
            "",
            "",
            "",
            "Industrial IoT"
        ],
        "answer": 3
    },
    {
        "topic": "Edge Computing",
        "question": "A computing model that processes data closer to where it is generated instead of sending all data to a centralized cloud server.",
        "options": [
            "Edge Computing",
            "",
            "",
            ""
        ],
        "answer": 0
    },
    {
        "topic": "Quantum Computing",
        "question": "An application of quantum computing that involves breaking current encryption and developing quantum-safe encryption.",
        "options": [
            "",
            "Cryptography",
            "",
            ""
        ],
        "answer": 1
    },
    {
        "topic": "Quantum Computing",
        "question": "An application of quantum computing that deals with delivery routes, scheduling, supply chain, and traffic.",
        "options": [
            "",
            "",
            "Optimization Problems",
            ""
        ],
        "answer": 2
    },
    {
        "topic": "Quantum Computing",
        "question": "An application of quantum computing that involves protein simulation, chemical reactions, and new medicine development.",
        "options": [
            "",
            "",
            "",
            "Drug Discovery"
        ],
        "answer": 3
    },
    {
        "topic": "Robotics",
        "question": "In the architecture of a robot, this component acts as the bridge between the sensors and the artificial intelligence.",
        "options": [
            "Controller / Microcontroller",
            "",
            "",
            ""
        ],
        "answer": 0
    },
    {
        "topic": "Cybersecurity",
        "question": "Hardware and software solutions designed to protect computer systems, networks, devices, and data from unauthorized access, cyberattacks, and digital threats.",
        "options": [
            "",
            "Cybersecurity Technologies",
            "",
            ""
        ],
        "answer": 1
    },
    {
        "topic": "Cybersecurity",
        "question": "Protects systems using dedicated physical components instead of relying solely on software.",
        "options": [
            "",
            "",
            "Hardware-Based Security",
            ""
        ],
        "answer": 2
    },
    {
        "topic": "Cybersecurity",
        "question": "A cybersecurity model based on the principle: \"Never Trust, Always Verify.\"",
        "options": [
            "Zero-Trust Architecture",
            "",
            "",
            ""
        ],
        "answer": 0
    },
    {
        "topic": "Cybersecurity",
        "question": "Analyzes network traffic and system behavior to detect cyber threats automatically.",
        "options": [
            "",
            "AI-Powered Threat Detection",
            "",
            ""
        ],
        "answer": 1
    },
    {
        "topic": "Cybersecurity",
        "question": "Develops encryption algorithms designed to resist attacks from future quantum computers.",
        "options": [
            "",
            "",
            "Post-Quantum Cryptography",
            ""
        ],
        "answer": 2
    },
    {
        "topic": "5G Technology",
        "question": "The fifth generation of wireless communication technology, providing significantly faster speeds, lower latency, and greater device connectivity.",
        "options": [
            "",
            "",
            "",
            "5G Technology"
        ],
        "answer": 3
    },
    {
        "topic": "Neuromorphic Computing",
        "question": "A computing architecture inspired by the structure and operation of the human brain.",
        "options": [
            "",
            "Neuromorphic Computing",
            "",
            ""
        ],
        "answer": 1
    },
    {
        "topic": "Cybersecurity",
        "question": "Includes specialized hardware features that protect sensitive operations during computation.",
        "options": [
            "Secure Processors",
            "",
            "",
            ""
        ],
        "answer": 0
    },
    {
        "topic": "5G Technology",
        "question": "Which network generation was primarily known for enabling video streaming?",
        "options": [
            "",
            "",
            "4G",
            ""
        ],
        "answer": 2
    },
    {
        "topic": "Neuromorphic Computing",
        "question": "A key advantage of Neuromorphic Computing that leads to longer battery life and reduced heat generation.",
        "options": [
            "",
            "Energy-Efficient AI Processing",
            "",
            ""
        ],
        "answer": 1
    }
];
