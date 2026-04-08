import { useState } from 'react';
import { Book, ChevronRight, CheckCircle2 } from 'lucide-react';

const Syllabus = () => {
    const [selectedBranch, setSelectedBranch] = useState('CSE');

    const syllabusData = {
        CSE: [
            { topic: "Mathematics", subtopics: ["Matrices", "Trigonometry", "Analytical Geometry", "Calculus"] },
            { topic: "Digital Electronics", subtopics: ["Number Systems", "Logic Gates", "Flip Flops", "Registers"] },
            { topic: "Computer Organization", subtopics: ["CPU Organization", "Memory Hierarchy", "I/O Organization"] },
            { topic: "Data Structures", subtopics: ["Arrays", "Linked Lists", "Stacks", "Queues", "Trees", "Graphs"] },
            { topic: "Operating Systems", subtopics: ["Process Management", "Memory Management", "File Systems"] }
        ],
        ECE: [
            { topic: "Mathematics", subtopics: ["Matrices", "Trigonometry", "Analytical Geometry", "Calculus"] },
            { topic: "Network Theory", subtopics: ["Circuit Laws", "Network Theorems", "Resonance"] },
            { topic: "Electronic Devices", subtopics: ["Semiconductors", "Diodes", "Transistors"] },
            { topic: "Communication Systems", subtopics: ["AM", "FM", "Pulse Modulation", "Antennas"] }
        ],
        EEE: [
            { topic: "Mathematics", subtopics: ["Matrices", "Trigonometry", "Analytical Geometry", "Calculus"] },
            { topic: "Electrical Circuits", subtopics: ["DC Circuits", "AC Circuits", "Network Theorems"] },
            { topic: "Electrical Machines", subtopics: ["DC Machines", "Transformers", "Induction Motors"] },
            { topic: "Power Systems", subtopics: ["Generation", "Transmission", "Distribution"] }
        ],
        Mechanical: [
            { topic: "Mathematics", subtopics: ["Matrices", "Trigonometry", "Analytical Geometry", "Calculus"] },
            { topic: "Workshop Technology", subtopics: ["Foundry", "Welding", "Lathe Operations"] },
            { topic: "Thermodynamics", subtopics: ["Laws of Thermodynamics", "Air Standard Cycles"] },
            { topic: "Engineering Mechanics", subtopics: ["Forces", "Moments", "Friction"] }
        ],
        Civil: [
            { topic: "Mathematics", subtopics: ["Matrices", "Trigonometry", "Analytical Geometry", "Calculus"] },
            { topic: "Strength of Materials", subtopics: ["Stress & Strain", "Shear Force", "Bending Moment"] },
            { topic: "Surveying", subtopics: ["Chain Surveying", "Compass Surveying", "Levelling"] },
            { topic: "Construction Materials", subtopics: ["Bricks", "Cement", "Concrete"] }
        ]
    };

    const branches = Object.keys(syllabusData);

    return (
        <div className="max-w-6xl mx-auto py-10">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Branch-wise Syllabus</h1>
                <p className="text-gray-600">Detailed breakdown of topics for ECET preparation</p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {branches.map(branch => (
                    <button
                        key={branch}
                        onClick={() => setSelectedBranch(branch)}
                        className={`px-6 py-2 rounded-full font-bold transition ${
                            selectedBranch === branch 
                                ? 'bg-primary-600 text-white shadow-lg' 
                                : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-500'
                        }`}
                    >
                        {branch}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {syllabusData[selectedBranch].map((item, index) => (
                    <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="bg-primary-100 p-2 rounded-lg">
                                <Book className="w-6 h-6 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{item.topic}</h3>
                        </div>
                        <ul className="space-y-3">
                            {item.subtopics.map((sub, i) => (
                                <li key={i} className="flex items-start space-x-3 text-gray-600">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                    <span>{sub}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Syllabus;
