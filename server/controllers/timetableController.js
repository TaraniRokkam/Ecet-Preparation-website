const Timetable = require('../models/Timetable');

const SUBJECTS_BY_BRANCH = {
    CSE: ['Mathematics', 'C Programming', 'Data Structures', 'Operating Systems', 'Digital Electronics', 'Computer Organization', 'DBMS'],
    ECE: ['Mathematics', 'Electronic Devices', 'Analog Circuits', 'Digital Electronics', 'Signals & Systems', 'Communication Systems', 'Microprocessors'],
    EEE: ['Mathematics', 'Electrical Circuits', 'Electrical Machines', 'Power Systems', 'Control Systems', 'Measurements', 'Digital Electronics'],
    Mechanical: ['Mathematics', 'Engineering Mechanics', 'Strength of Materials', 'Thermodynamics', 'Fluid Mechanics', 'Manufacturing', 'Machine Design'],
    Civil: ['Mathematics', 'Surveying', 'Strength of Materials', 'Fluid Mechanics', 'Structural Analysis', 'Soil Mechanics', 'Construction Materials']
};

const generateTimetable = async (req, res) => {
    try {
        const { examDate, dailyHours } = req.body;
        const branch = req.user.branch;
        const subjects = SUBJECTS_BY_BRANCH[branch] || SUBJECTS_BY_BRANCH.CSE;
        const today = new Date();
        const exam = new Date(examDate);
        const daysLeft = Math.max(1, Math.ceil((exam - today) / (1000 * 60 * 60 * 24)));
        const schedule = [];
        let subjectIdx = 0;

        for (let i = 0; i < Math.min(daysLeft, 60); i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            const daySubjects = [];
            const hoursPerDay = parseInt(dailyHours) || 4;
            let remaining = hoursPerDay;
            while (remaining > 0) {
                const sub = subjects[subjectIdx % subjects.length];
                const dur = Math.min(remaining, 1.5);
                daySubjects.push({ subject: sub, topics: [], durationMinutes: Math.round(dur * 60), completed: false });
                remaining -= dur;
                subjectIdx++;
            }
            schedule.push({ day: date.toLocaleDateString('en-US', { weekday: 'long' }), date, subjects: daySubjects });
        }

        await Timetable.findOneAndDelete({ user: req.user._id });
        const timetable = await Timetable.create({ user: req.user._id, examDate, branch, dailyHours, schedule });
        res.status(201).json(timetable);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getTimetable = async (req, res) => {
    try {
        const timetable = await Timetable.findOne({ user: req.user._id });
        res.json(timetable);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const markComplete = async (req, res) => {
    try {
        const { dayIndex, subjectIndex } = req.body;
        const timetable = await Timetable.findOne({ user: req.user._id });
        if (timetable?.schedule[dayIndex]?.subjects[subjectIndex]) {
            timetable.schedule[dayIndex].subjects[subjectIndex].completed = true;
            timetable.markModified('schedule');
            await timetable.save();
        }
        res.json({ message: 'Marked complete' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { generateTimetable, getTimetable, markComplete };
