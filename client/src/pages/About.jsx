import { Info, Target, Users, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';

const About = () => {
    return (
        <div className="max-w-6xl mx-auto py-12 px-4 space-y-20">
            {/* Mission Section */}
            <section className="text-center space-y-8">
                <div className="inline-flex items-center space-x-2 bg-primary-100 px-4 py-2 rounded-full text-primary-600 font-bold uppercase tracking-wider text-sm">
                    <Info className="w-4 h-4" />
                    <span>Our Mission</span>
                </div>
                <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
                    Empowering Diploma Students <br /> for a Brighter Future.
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    ECET Preparation & Doubt Solving is a dedicated platform built to bridge the gap between diploma education 
                    and engineering degrees. We provide the tools, resources, and support needed to ace the ECET examination.
                </p>
            </section>

            {/* Core Values */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 space-y-6 hover:shadow-md transition">
                    <div className="bg-blue-100 p-4 rounded-2xl w-fit">
                        <Target className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Focused Learning</h3>
                    <p className="text-gray-600 leading-relaxed">
                        We provide branch-specific content that directly aligns with the latest ECET syllabus requirements.
                    </p>
                </div>
                <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 space-y-6 hover:shadow-md transition">
                    <div className="bg-purple-100 p-4 rounded-2xl w-fit">
                        <Sparkles className="w-8 h-8 text-purple-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">AI Innovation</h3>
                    <p className="text-gray-600 leading-relaxed">
                        Our intelligent chatbot uses cutting-edge AI to provide instant solutions to complex engineering doubts.
                    </p>
                </div>
                <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 space-y-6 hover:shadow-md transition">
                    <div className="bg-green-100 p-4 rounded-2xl w-fit">
                        <ShieldCheck className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Quality Content</h3>
                    <p className="text-gray-600 leading-relaxed">
                        Every piece of study material and every mock test question is carefully vetted by subject experts.
                    </p>
                </div>
            </section>

            {/* Platform Stats */}
            <section className="bg-primary-900 text-white rounded-[3rem] p-16 grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative overflow-hidden">
                <div className="space-y-2">
                    <p className="text-5xl font-black">10K+</p>
                    <p className="text-primary-100 font-medium uppercase tracking-widest text-sm">Students Joined</p>
                </div>
                <div className="space-y-2">
                    <p className="text-5xl font-black">500+</p>
                    <p className="text-primary-100 font-medium uppercase tracking-widest text-sm">Study Materials</p>
                </div>
                <div className="space-y-2">
                    <p className="text-5xl font-black">200+</p>
                    <p className="text-primary-100 font-medium uppercase tracking-widest text-sm">Mock Tests</p>
                </div>
                <div className="space-y-2">
                    <p className="text-5xl font-black">95%</p>
                    <p className="text-primary-100 font-medium uppercase tracking-widest text-sm">Success Rate</p>
                </div>
            </section>

            {/* Team/Community Section */}
            <section className="bg-gray-50 rounded-[3rem] p-16 flex flex-col md:flex-row items-center gap-16">
                <div className="flex-1 space-y-8">
                    <h2 className="text-4xl font-bold text-gray-900 leading-tight">Built by Educators, <br /> for Engineers.</h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Our team consists of passionate educators and engineers who understand the challenges faced by diploma students. 
                        We're committed to providing the best resources to help you transition smoothly into your B.Tech journey.
                    </p>
                    <div className="flex items-center space-x-8">
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200" />
                            ))}
                        </div>
                        <p className="text-gray-600 font-bold">Join 500+ Experts</p>
                    </div>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center space-y-4">
                        <Users className="w-10 h-10 text-primary-600" />
                        <p className="font-bold text-gray-900 text-center">Active Community</p>
                    </div>
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center space-y-4">
                        <BookOpen className="w-10 h-10 text-primary-600" />
                        <p className="font-bold text-gray-900 text-center">Curated Library</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
