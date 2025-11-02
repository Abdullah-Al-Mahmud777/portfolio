const skills = [
  { name: "JavaScript", level: 90 },
  { name: "React", level: 85 },
  { name: "Next.js", level: 80 },
  { name: "Node.js", level: 75 },
  { name: "Python", level: 70 },
  { name: "MongoDB", level: 65 }
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Skills & Technologies</h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          Here are the technologies I work with to bring ideas to life
        </p>
        
        <div className="max-w-3xl mx-auto space-y-8">
          {skills.map((skill, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium text-gray-800">{skill.name}</span>
                <span className="text-gray-600">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 text-center">
          {['React', 'NextJS', 'Node', 'MongoDB', 'Python', 'Git'].map((tech) => (
            <div key={tech} className="p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
              <div className="text-2xl font-bold text-blue-600 mb-2">{tech}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}