const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Quiz = require('../models/Quiz');
const Note = require('../models/Note');

const quizzes = [
    {
        title: 'Mathematics - Matrices & Determinants',
        branch: 'General', subject: 'Mathematics', topic: 'Matrices',
        type: 'topic', difficulty: 'Medium', timerInMinutes: 15,
        questions: [
            { question: 'What is the determinant of an identity matrix of any order?', options: ['0', '1', '-1', 'Depends on order'], correctAnswer: '1', explanation: 'The identity matrix has 1s on the diagonal and 0s elsewhere, so its determinant is always 1.' },
            { question: 'If A is a square matrix, then A + Aᵀ is always:', options: ['Symmetric matrix', 'Skew-symmetric matrix', 'Diagonal matrix', 'Identity matrix'], correctAnswer: 'Symmetric matrix', explanation: '(A + Aᵀ)ᵀ = Aᵀ + A = A + Aᵀ, so it is symmetric.' },
            { question: 'The rank of a null matrix is:', options: ['0', '1', '-1', 'Undefined'], correctAnswer: '0', explanation: 'A null matrix has no non-zero rows, so its rank is 0.' },
            { question: 'If det(A) = 0, then matrix A is called:', options: ['Singular', 'Non-singular', 'Orthogonal', 'Symmetric'], correctAnswer: 'Singular', explanation: 'A matrix with determinant 0 is called a singular matrix and has no inverse.' },
            { question: 'For a 2×2 matrix A = [[a,b],[c,d]], det(A) = ?', options: ['ad - bc', 'ab - cd', 'ac - bd', 'ad + bc'], correctAnswer: 'ad - bc', explanation: 'The determinant of a 2×2 matrix is calculated as ad - bc.' }
        ]
    },
    {
        title: 'Mathematics - Differential Calculus',
        branch: 'General', subject: 'Mathematics', topic: 'Calculus',
        type: 'topic', difficulty: 'Medium', timerInMinutes: 15,
        questions: [
            { question: 'd/dx(sin x) = ?', options: ['cos x', '-cos x', '-sin x', 'tan x'], correctAnswer: 'cos x', explanation: 'The derivative of sin x is cos x.' },
            { question: 'd/dx(eˣ) = ?', options: ['eˣ', 'xeˣ⁻¹', 'eˣ⁻¹', '1/eˣ'], correctAnswer: 'eˣ', explanation: 'The exponential function eˣ is its own derivative.' },
            { question: 'If y = xⁿ, then dy/dx = ?', options: ['nxⁿ⁻¹', 'nxⁿ', 'xⁿ⁻¹', 'n/x'], correctAnswer: 'nxⁿ⁻¹', explanation: 'Power rule: d/dx(xⁿ) = nxⁿ⁻¹.' },
            { question: 'd/dx(ln x) = ?', options: ['1/x', 'x', 'ln x', '1/ln x'], correctAnswer: '1/x', explanation: 'The derivative of natural log is 1/x.' },
            { question: 'The derivative of a constant is:', options: ['0', '1', 'The constant itself', 'Undefined'], correctAnswer: '0', explanation: 'Constants do not change, so their rate of change (derivative) is 0.' }
        ]
    },
    {
        title: 'CSE - Data Structures Fundamentals',
        branch: 'CSE', subject: 'Data Structures', topic: 'Arrays & Linked Lists',
        type: 'topic', difficulty: 'Medium', timerInMinutes: 20,
        questions: [
            { question: 'Which data structure uses LIFO (Last In First Out) principle?', options: ['Queue', 'Stack', 'Array', 'Linked List'], correctAnswer: 'Stack', explanation: 'Stack follows LIFO — the last element pushed is the first to be popped.' },
            { question: 'Which data structure uses FIFO (First In First Out) principle?', options: ['Stack', 'Tree', 'Queue', 'Graph'], correctAnswer: 'Queue', explanation: 'Queue follows FIFO — the first element enqueued is the first to be dequeued.' },
            { question: 'Time complexity of binary search is:', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correctAnswer: 'O(log n)', explanation: 'Binary search halves the search space each time, giving O(log n) complexity.' },
            { question: 'In a singly linked list, each node contains:', options: ['Data only', 'Data and one pointer', 'Data and two pointers', 'Only pointers'], correctAnswer: 'Data and one pointer', explanation: 'A singly linked list node has data and a next pointer to the next node.' },
            { question: 'Which sorting algorithm has best average case complexity?', options: ['Bubble Sort', 'Selection Sort', 'Quick Sort', 'Insertion Sort'], correctAnswer: 'Quick Sort', explanation: 'Quick Sort has average case O(n log n) which is optimal for comparison-based sorting.' }
        ]
    },
    {
        title: 'CSE - Operating Systems Concepts',
        branch: 'CSE', subject: 'Operating Systems', topic: 'Process Management',
        type: 'topic', difficulty: 'Medium', timerInMinutes: 20,
        questions: [
            { question: 'Which of the following is NOT a state of a process?', options: ['New', 'Running', 'Waiting', 'Finished'], correctAnswer: 'Finished', explanation: 'Process states are: New, Ready, Running, Waiting/Blocked, and Terminated. "Finished" is not a standard state name.' },
            { question: 'Virtual memory allows a process to be larger than:', options: ['Secondary memory', 'Physical memory', 'Cache memory', 'Register memory'], correctAnswer: 'Physical memory', explanation: 'Virtual memory uses disk space to extend the apparent size of RAM.' },
            { question: 'Deadlock occurs when:', options: ['CPU is idle', 'Processes wait for each other indefinitely', 'Memory is full', 'I/O is slow'], correctAnswer: 'Processes wait for each other indefinitely', explanation: 'Deadlock is a situation where processes are blocked waiting for resources held by each other.' },
            { question: 'Which scheduling algorithm gives minimum average waiting time?', options: ['FCFS', 'Round Robin', 'SJF', 'Priority'], correctAnswer: 'SJF', explanation: 'Shortest Job First (SJF) minimizes average waiting time among non-preemptive algorithms.' },
            { question: 'Thrashing occurs when:', options: ['CPU utilization is high', 'Processes spend more time paging than executing', 'Memory is sufficient', 'Disk is full'], correctAnswer: 'Processes spend more time paging than executing', explanation: 'Thrashing happens when excessive page faults cause the system to spend most time on paging.' }
        ]
    },
    {
        title: 'CSE - C Programming Basics',
        branch: 'CSE', subject: 'C Programming', topic: 'Fundamentals',
        type: 'topic', difficulty: 'Easy', timerInMinutes: 15,
        questions: [
            { question: 'Which header file is required for printf() and scanf()?', options: ['stdlib.h', 'stdio.h', 'string.h', 'math.h'], correctAnswer: 'stdio.h', explanation: 'stdio.h (Standard Input/Output) contains declarations for printf() and scanf().' },
            { question: 'What is the size of int in C (on 32-bit system)?', options: ['1 byte', '2 bytes', '4 bytes', '8 bytes'], correctAnswer: '4 bytes', explanation: 'On a 32-bit system, int is typically 4 bytes (32 bits).' },
            { question: 'Which operator is used to access value at a pointer address?', options: ['&', '*', '->', '.'], correctAnswer: '*', explanation: 'The dereference operator * is used to access the value stored at a pointer address.' },
            { question: 'What does the break statement do in a loop?', options: ['Skips current iteration', 'Exits the loop', 'Restarts the loop', 'Pauses execution'], correctAnswer: 'Exits the loop', explanation: 'break immediately terminates the innermost loop or switch statement.' },
            { question: 'Which of these is a valid variable name in C?', options: ['2variable', 'my-var', '_myVar', 'int'], correctAnswer: '_myVar', explanation: 'Variable names can start with a letter or underscore, not a digit or hyphen. Reserved words like int cannot be used.' }
        ]
    },
    {
        title: 'CSE - DBMS Fundamentals',
        branch: 'CSE', subject: 'DBMS', topic: 'SQL & Normalization',
        type: 'subject', difficulty: 'Medium', timerInMinutes: 20,
        questions: [
            { question: 'Which SQL command is used to retrieve data from a table?', options: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'], correctAnswer: 'SELECT', explanation: 'SELECT is the DQL (Data Query Language) command used to retrieve data.' },
            { question: 'A primary key must be:', options: ['Null', 'Unique and Not Null', 'Duplicate allowed', 'Only unique'], correctAnswer: 'Unique and Not Null', explanation: 'Primary key uniquely identifies each record and cannot be NULL.' },
            { question: 'Which normal form eliminates partial dependencies?', options: ['1NF', '2NF', '3NF', 'BCNF'], correctAnswer: '2NF', explanation: '2NF removes partial dependencies — non-key attributes must depend on the whole primary key.' },
            { question: 'ACID properties in DBMS stand for:', options: ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Index, Data', 'Atomicity, Concurrency, Integrity, Durability', 'None of these'], correctAnswer: 'Atomicity, Consistency, Isolation, Durability', explanation: 'ACID ensures reliable database transactions.' },
            { question: 'Which JOIN returns all rows from both tables?', options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'], correctAnswer: 'FULL OUTER JOIN', explanation: 'FULL OUTER JOIN returns all rows from both tables, with NULLs where there is no match.' }
        ]
    },
    {
        title: 'ECE - Digital Electronics',
        branch: 'ECE', subject: 'Digital Electronics', topic: 'Logic Gates & Boolean Algebra',
        type: 'topic', difficulty: 'Medium', timerInMinutes: 20,
        questions: [
            { question: 'The output of an AND gate is 1 only when:', options: ['Any input is 1', 'All inputs are 1', 'All inputs are 0', 'Any input is 0'], correctAnswer: 'All inputs are 1', explanation: 'AND gate output is HIGH only when ALL inputs are HIGH.' },
            { question: 'Which gate is called the universal gate?', options: ['AND', 'OR', 'NAND', 'XOR'], correctAnswer: 'NAND', explanation: 'NAND (and NOR) are universal gates — any logic function can be implemented using only NAND gates.' },
            { question: "De Morgan's theorem states: (A·B)' = ?", options: ["A'·B'", "A'+B'", "A+B", "A·B"], correctAnswer: "A'+B'", explanation: "De Morgan's theorem: complement of AND = OR of complements: (A·B)' = A' + B'" },
            { question: 'Binary number 1010 in decimal is:', options: ['8', '10', '12', '14'], correctAnswer: '10', explanation: '1010 = 1×8 + 0×4 + 1×2 + 0×1 = 8 + 2 = 10.' },
            { question: 'A flip-flop stores how many bits?', options: ['4 bits', '8 bits', '1 bit', '2 bits'], correctAnswer: '1 bit', explanation: 'A flip-flop is a 1-bit memory element that stores either 0 or 1.' }
        ]
    },
    {
        title: 'ECE - Network Theory',
        branch: 'ECE', subject: 'Network Theory', topic: "Kirchhoff's Laws",
        type: 'topic', difficulty: 'Medium', timerInMinutes: 15,
        questions: [
            { question: "Kirchhoff's Current Law (KCL) is based on conservation of:", options: ['Energy', 'Charge', 'Momentum', 'Mass'], correctAnswer: 'Charge', explanation: 'KCL states that the sum of currents entering a node equals the sum leaving — based on charge conservation.' },
            { question: "Kirchhoff's Voltage Law (KVL) states:", options: ['Sum of currents at a node = 0', 'Sum of voltages in a loop = 0', 'Power = Voltage × Current', 'V = IR'], correctAnswer: 'Sum of voltages in a loop = 0', explanation: 'KVL: The algebraic sum of all voltages around any closed loop is zero.' },
            { question: 'Ohm\'s Law states V = ?', options: ['I/R', 'IR', 'I²R', 'I/R²'], correctAnswer: 'IR', explanation: 'Ohm\'s Law: Voltage = Current × Resistance (V = IR).' },
            { question: 'In a series circuit, the total resistance is:', options: ['Sum of all resistances', 'Product of resistances', 'Reciprocal of sum', 'Smallest resistance'], correctAnswer: 'Sum of all resistances', explanation: 'In series: R_total = R1 + R2 + R3 + ...' },
            { question: 'Power dissipated in a resistor R with current I is:', options: ['IR', 'I²R', 'IR²', 'I/R'], correctAnswer: 'I²R', explanation: 'Power P = I²R (also P = V²/R = VI).' }
        ]
    },
    {
        title: 'EEE - Electrical Machines',
        branch: 'EEE', subject: 'Electrical Machines', topic: 'DC Machines',
        type: 'topic', difficulty: 'Medium', timerInMinutes: 20,
        questions: [
            { question: 'The back EMF in a DC motor is proportional to:', options: ['Armature current', 'Speed of rotation', 'Field resistance', 'Supply voltage'], correctAnswer: 'Speed of rotation', explanation: 'Back EMF (Eb) = KΦN, where N is speed. It increases with speed.' },
            { question: 'Which DC motor is used for constant speed applications?', options: ['Series motor', 'Shunt motor', 'Compound motor', 'Universal motor'], correctAnswer: 'Shunt motor', explanation: 'DC shunt motor has nearly constant speed characteristics, suitable for lathes, fans, etc.' },
            { question: 'The efficiency of a transformer is maximum when:', options: ['Iron loss = Copper loss', 'Iron loss > Copper loss', 'Copper loss = 0', 'Iron loss = 0'], correctAnswer: 'Iron loss = Copper loss', explanation: 'Maximum efficiency occurs when variable copper loss equals constant iron (core) loss.' },
            { question: 'Slip in an induction motor is defined as:', options: ['(Ns - N)/Ns', '(N - Ns)/N', 'N/Ns', 'Ns/N'], correctAnswer: '(Ns - N)/Ns', explanation: 'Slip s = (Ns - N)/Ns, where Ns is synchronous speed and N is rotor speed.' },
            { question: 'The synchronous speed of a 4-pole motor at 50 Hz is:', options: ['1000 RPM', '1500 RPM', '3000 RPM', '750 RPM'], correctAnswer: '1500 RPM', explanation: 'Ns = 120f/P = 120×50/4 = 1500 RPM.' }
        ]
    },
    {
        title: 'Mechanical - Thermodynamics',
        branch: 'Mechanical', subject: 'Thermodynamics', topic: 'Laws of Thermodynamics',
        type: 'topic', difficulty: 'Medium', timerInMinutes: 20,
        questions: [
            { question: 'The first law of thermodynamics is based on conservation of:', options: ['Mass', 'Energy', 'Momentum', 'Entropy'], correctAnswer: 'Energy', explanation: 'First law: Energy cannot be created or destroyed, only converted. Q = ΔU + W.' },
            { question: 'Entropy is associated with which law of thermodynamics?', options: ['Zeroth law', 'First law', 'Second law', 'Third law'], correctAnswer: 'Second law', explanation: 'The second law introduces entropy — entropy of an isolated system always increases.' },
            { question: 'An ideal gas follows which equation?', options: ['PV = nRT', 'PV = RT', 'P = nRT', 'PV² = nRT'], correctAnswer: 'PV = nRT', explanation: 'Ideal gas law: PV = nRT, where n is moles and R is universal gas constant.' },
            { question: 'In an adiabatic process:', options: ['Temperature is constant', 'Pressure is constant', 'No heat transfer occurs', 'Volume is constant'], correctAnswer: 'No heat transfer occurs', explanation: 'Adiabatic process: Q = 0, no heat exchange with surroundings.' },
            { question: 'Carnot efficiency depends on:', options: ['Working fluid', 'Source and sink temperatures', 'Engine size', 'Pressure ratio'], correctAnswer: 'Source and sink temperatures', explanation: 'η_Carnot = 1 - T_L/T_H, depends only on absolute temperatures of source and sink.' }
        ]
    },
    {
        title: 'Civil - Strength of Materials',
        branch: 'Civil', subject: 'Strength of Materials', topic: 'Stress & Strain',
        type: 'topic', difficulty: 'Medium', timerInMinutes: 20,
        questions: [
            { question: 'Stress is defined as:', options: ['Force × Area', 'Force / Area', 'Area / Force', 'Force + Area'], correctAnswer: 'Force / Area', explanation: 'Stress σ = Force/Area (N/m² or Pa). It is the internal resistance per unit area.' },
            { question: 'Strain is defined as:', options: ['Change in length / Original length', 'Force / Area', 'Original length / Change in length', 'Stress × Area'], correctAnswer: 'Change in length / Original length', explanation: 'Strain ε = ΔL/L (dimensionless ratio of deformation to original dimension).' },
            { question: "Young's Modulus (E) = ?", options: ['Stress / Strain', 'Strain / Stress', 'Stress × Strain', 'Force / Volume'], correctAnswer: 'Stress / Strain', explanation: "Young's Modulus E = Stress/Strain = σ/ε. It measures material stiffness." },
            { question: 'The basic principle of surveying is to work from:', options: ['Part to whole', 'Whole to part', 'Center to edge', 'Bottom to top'], correctAnswer: 'Whole to part', explanation: 'Surveying principle: establish control points first (whole), then fill in details (part).' },
            { question: 'Poisson\'s ratio is the ratio of:', options: ['Lateral strain to longitudinal strain', 'Stress to strain', 'Longitudinal to lateral strain', 'Force to area'], correctAnswer: 'Lateral strain to longitudinal strain', explanation: "Poisson's ratio ν = -lateral strain / longitudinal strain (typically 0.25-0.35 for metals)." }
        ]
    },
    {
        title: 'CSE - Full Mock Test (General + CSE)',
        branch: 'CSE', subject: 'Mixed', topic: 'Full Syllabus',
        type: 'mock', difficulty: 'Hard', timerInMinutes: 30,
        questions: [
            { question: 'What is the time complexity of merge sort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correctAnswer: 'O(n log n)', explanation: 'Merge sort always divides and merges in O(n log n) time.' },
            { question: 'Which layer of OSI model handles routing?', options: ['Data Link', 'Network', 'Transport', 'Session'], correctAnswer: 'Network', explanation: 'The Network layer (Layer 3) handles logical addressing and routing (IP protocol).' },
            { question: 'In SQL, which clause filters groups?', options: ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'], correctAnswer: 'HAVING', explanation: 'HAVING filters groups after GROUP BY, while WHERE filters individual rows.' },
            { question: 'What does CPU stand for?', options: ['Central Processing Unit', 'Core Processing Unit', 'Central Program Unit', 'Control Processing Unit'], correctAnswer: 'Central Processing Unit', explanation: 'CPU is the Central Processing Unit — the brain of the computer.' },
            { question: 'd/dx(cos x) = ?', options: ['sin x', '-sin x', 'cos x', '-cos x'], correctAnswer: '-sin x', explanation: 'The derivative of cos x is -sin x.' },
            { question: 'Which data structure is used for BFS traversal?', options: ['Stack', 'Queue', 'Array', 'Tree'], correctAnswer: 'Queue', explanation: 'BFS uses a Queue to process nodes level by level.' },
            { question: 'A process in "blocked" state is waiting for:', options: ['CPU', 'I/O or event', 'Memory', 'Another process to terminate'], correctAnswer: 'I/O or event', explanation: 'A blocked/waiting process is waiting for an I/O operation or event to complete.' },
            { question: 'Which normal form deals with transitive dependencies?', options: ['1NF', '2NF', '3NF', 'BCNF'], correctAnswer: '3NF', explanation: '3NF eliminates transitive dependencies — non-key attributes should not depend on other non-key attributes.' },
            { question: 'The value of 2⁸ is:', options: ['128', '256', '512', '64'], correctAnswer: '256', explanation: '2⁸ = 256. This is important for understanding byte values in computing.' },
            { question: 'Which keyword is used to prevent a variable from being modified in C?', options: ['static', 'volatile', 'const', 'extern'], correctAnswer: 'const', explanation: 'const keyword makes a variable read-only — its value cannot be changed after initialization.' }
        ]
    }
];

const notes = [
    {
        subject: 'Mathematics', branch: 'General', topic: 'Matrices & Determinants',
        type: 'notes', order: 1,
        summary: 'A matrix is a rectangular array of numbers. Key operations include addition, multiplication, transpose, and finding determinants.',
        keyPoints: [
            'Order of matrix: m × n (m rows, n columns)',
            'Square matrix: m = n',
            'Identity matrix: diagonal elements = 1, rest = 0',
            'Determinant of 2×2: |A| = ad - bc',
            'Singular matrix: det(A) = 0, no inverse exists',
            'Rank of matrix = number of non-zero rows in row echelon form'
        ],
        formulas: ['det([[a,b],[c,d]]) = ad - bc', 'A⁻¹ = adj(A) / det(A)', 'Rank(A) ≤ min(m, n)']
    },
    {
        subject: 'C Programming', branch: 'CSE', topic: 'Pointers & Memory',
        type: 'notes', order: 1,
        summary: 'Pointers store memory addresses. They are fundamental to dynamic memory allocation and efficient array/string handling in C.',
        keyPoints: [
            'int *p declares a pointer to int',
            '& operator gives address of a variable',
            '* operator dereferences a pointer (gets value)',
            'NULL pointer points to nothing (address 0)',
            'malloc() allocates memory on heap',
            'free() releases dynamically allocated memory',
            'Pointer arithmetic: p++ moves to next element'
        ],
        formulas: ['int *p = &x;', '*p = value at address p', 'p = (int*)malloc(n * sizeof(int));']
    },
    {
        subject: 'Data Structures', branch: 'CSE', topic: 'Sorting Algorithms',
        type: 'formula', order: 2,
        summary: 'Sorting algorithms arrange data in order. Key metrics are time complexity and space complexity.',
        keyPoints: [
            'Bubble Sort: O(n²) — simple but slow',
            'Selection Sort: O(n²) — finds minimum each pass',
            'Insertion Sort: O(n²) best O(n) — good for nearly sorted',
            'Merge Sort: O(n log n) — stable, divide and conquer',
            'Quick Sort: O(n log n) avg, O(n²) worst — fastest in practice',
            'Heap Sort: O(n log n) — in-place, not stable'
        ],
        formulas: ['Bubble: O(n²)', 'Merge: O(n log n)', 'Quick: O(n log n) avg', 'Binary Search: O(log n)']
    },
    {
        subject: 'Digital Electronics', branch: 'ECE', topic: 'Logic Gates',
        type: 'notes', order: 1,
        summary: 'Logic gates are the building blocks of digital circuits. They perform Boolean operations on binary inputs.',
        keyPoints: [
            'AND: output 1 only when ALL inputs are 1',
            'OR: output 1 when ANY input is 1',
            'NOT: inverts the input',
            'NAND: AND followed by NOT (universal gate)',
            'NOR: OR followed by NOT (universal gate)',
            'XOR: output 1 when inputs are DIFFERENT',
            'XNOR: output 1 when inputs are SAME'
        ],
        formulas: ["De Morgan's: (A·B)' = A'+B'", "(A+B)' = A'·B'", 'XOR: A⊕B = AB\' + A\'B']
    },
    {
        subject: 'Thermodynamics', branch: 'Mechanical', topic: 'Laws of Thermodynamics',
        type: 'notes', order: 1,
        summary: 'Thermodynamics deals with heat, work, and energy transformations. The four laws govern all thermal processes.',
        keyPoints: [
            'Zeroth Law: Thermal equilibrium — basis of temperature measurement',
            'First Law: Q = ΔU + W (energy conservation)',
            'Second Law: Entropy of isolated system always increases',
            'Third Law: Entropy approaches zero as temperature approaches absolute zero',
            'Isothermal: constant temperature (T = const)',
            'Adiabatic: no heat transfer (Q = 0)',
            'Isobaric: constant pressure (P = const)',
            'Isochoric: constant volume (V = const)'
        ],
        formulas: ['Q = ΔU + W', 'η_Carnot = 1 - T_L/T_H', 'PV = nRT', 'PVᵞ = constant (adiabatic)']
    },
    {
        subject: 'Strength of Materials', branch: 'Civil', topic: 'Stress, Strain & Elasticity',
        type: 'formula', order: 1,
        summary: 'Stress and strain describe how materials deform under load. Elastic materials return to original shape when load is removed.',
        keyPoints: [
            'Stress (σ) = Force / Area (Pa or N/m²)',
            'Strain (ε) = Change in length / Original length (dimensionless)',
            "Young's Modulus (E) = Stress / Strain",
            "Poisson's ratio (ν) = Lateral strain / Longitudinal strain",
            'Elastic limit: maximum stress within elastic range',
            'Yield point: stress at which permanent deformation begins',
            'Ultimate stress: maximum stress material can withstand'
        ],
        formulas: ['σ = F/A', 'ε = ΔL/L', 'E = σ/ε', 'ν = -ε_lateral/ε_longitudinal', 'Shear stress τ = F/A']
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB...');

        await Quiz.deleteMany();
        const quizzesWithCount = quizzes.map(q => ({ ...q, questionCount: q.questions.length }));
        await Quiz.insertMany(quizzesWithCount);
        console.log(`✅ ${quizzes.length} Quizzes seeded!`);

        await Note.deleteMany();
        await Note.insertMany(notes);
        console.log(`✅ ${notes.length} Notes seeded!`);

        console.log('\n🎉 Database seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('❌ Seeding error:', error.message);
        process.exit(1);
    }
};

seedData();
