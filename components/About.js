export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="w-80 h-80 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full mx-auto"></div>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-800">
              Passionate Developer with 5+ Years of Experience
            </h3>
            
            <p className="text-gray-600 leading-relaxed">
              I'm a full-stack developer specializing in modern web technologies. 
              I love creating digital experiences that are both beautiful and functional.
            </p>
            
            <p className="text-gray-600 leading-relaxed">
              My journey in web development started 5 years ago, and since then 
              I've worked with various technologies and frameworks to deliver 
              high-quality solutions for clients worldwide.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">50+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">3+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}