'use client'
import { useState, useEffect } from 'react';

export default function Portfolio1() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Enhanced skills with categories
  const skillCategories = [
    {
      category: "Frontend",
      skills: [
        { name: "React/Next.js", level: 95, icon: "⚛️", color: "from-blue-500 to-cyan-500" },
        { name: "TypeScript", level: 88, icon: "🔷", color: "from-blue-600 to-blue-800" },
        { name: "Tailwind CSS", level: 92, icon: "🎨", color: "from-teal-400 to-cyan-500" },
        { name: "Vue.js", level: 75, icon: "🟢", color: "from-green-500 to-emerald-600" }
      ]
    },
    {
      category: "Backend",
      skills: [
        { name: "Node.js", level: 90, icon: "🟢", color: "from-green-500 to-lime-600" },
        { name: "Python/Django", level: 85, icon: "🐍", color: "from-green-600 to-emerald-700" },
        { name: "PostgreSQL", level: 80, icon: "🐘", color: "from-blue-700 to-indigo-800" },
        { name: "Redis", level: 75, icon: "🔴", color: "from-red-500 to-pink-600" }
      ]
    },
    {
      category: "Tools & Others",
      skills: [
        { name: "Docker", level: 85, icon: "🐳", color: "from-blue-400 to-cyan-600" },
        { name: "AWS", level: 78, icon: "☁️", color: "from-orange-500 to-yellow-600" },
        { name: "Git/GitHub", level: 95, icon: "📚", color: "from-gray-700 to-gray-900" },
        { name: "Figma", level: 82, icon: "🎯", color: "from-purple-500 to-pink-600" }
      ]
    }
  ];

  // Enhanced projects with more details
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution featuring real-time inventory management, secure payment processing, and an intuitive admin dashboard. Built with modern microservices architecture.",
      tech: ["Next.js", "MongoDB", "Stripe", "Redis", "Docker"],
      link: "#",
      image: "/api/placeholder/600/400",
      featured: true,
      github: "#",
      live: "#",
      status: "🚀 Live",
      category: "Full Stack"
    },
    {
      title: "Task Management App",
      description: "Real-time collaborative task management application with drag-drop functionality, team collaboration features, and advanced analytics. Supports offline functionality.",
      tech: ["React", "Socket.io", "Express", "PostgreSQL", "PWA"],
      link: "#",
      image: "/api/placeholder/600/400",
      featured: true,
      github: "#",
      live: "#",
      status: "🚀 Live",
      category: "Web App"
    },
    {
      title: "Weather Analytics Dashboard",
      description: "Advanced weather application with predictive analytics, historical data visualization, and machine learning forecasts. Features beautiful data visualizations.",
      tech: ["Vue.js", "Chart.js", "Python", "ML", "API Integration"],
      link: "#",
      image: "/api/placeholder/600/400",
      featured: false,
      github: "#",
      live: "#",
      status: "🔧 In Development",
      category: "Data Visualization"
    },
    {
      title: "Social Media Analytics Suite",
      description: "Comprehensive analytics platform for social media performance tracking, sentiment analysis, and competitor insights with real-time reporting.",
      tech: ["React", "D3.js", "Node.js", "MySQL", "WebSockets"],
      link: "#",
      image: "/api/placeholder/600/400",
      featured: false,
      github: "#",
      live: "#",
      status: "🚀 Live",
      category: "Analytics"
    },
    {
      title: "AI Content Generator",
      description: "AI-powered content generation tool that helps creators write better content faster using advanced natural language processing.",
      tech: ["Next.js", "OpenAI API", "Python", "FastAPI", "Redis"],
      link: "#",
      image: "/api/placeholder/600/400",
      featured: true,
      github: "#",
      live: "#",
      status: "🚀 Live",
      category: "AI/ML"
    },
    {
      title: "Mobile Fitness App",
      description: "Cross-platform fitness application with workout tracking, nutrition planning, and social features. Built with React Native.",
      tech: ["React Native", "Firebase", "Redux", "GraphQL", "Expo"],
      link: "#",
      image: "/api/placeholder/600/400",
      featured: false,
      github: "#",
      live: "#",
      status: "📱 App Store",
      category: "Mobile"
    }
  ];

  // Enhanced stats
  const stats = [
    { number: "75+", label: "Projects Completed", icon: "🚀", color: "from-purple-500 to-pink-600" },
    { number: "5+", label: "Years Experience", icon: "💼", color: "from-blue-500 to-cyan-500" },
    { number: "42+", label: "Happy Clients", icon: "😊", color: "from-green-500 to-emerald-600" },
    { number: "99.8%", label: "Satisfaction Rate", icon: "⭐", color: "from-yellow-500 to-orange-500" },
    { number: "1M+", label: "Lines of Code", icon: "💻", color: "from-red-500 to-pink-600" },
    { number: "24/7", label: "Support", icon: "🛠️", color: "from-indigo-500 to-purple-600" }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Manager at TechCorp",
      content: "Alex delivered exceptional work on our e-commerce platform. His attention to detail and problem-solving skills are outstanding!",
      avatar: "/api/placeholder/100/100",
      rating: 5
    },
    {
      name: "Mike Chen",
      role: "Startup Founder",
      content: "Working with Alex was a game-changer for our startup. He transformed our vision into a beautiful, functional product.",
      avatar: "/api/placeholder/100/100",
      rating: 5
    },
    {
      name: "Emily Davis",
      role: "Marketing Director",
      content: "The analytics dashboard Alex built revolutionized how we track our marketing campaigns. Highly recommended!",
      avatar: "/api/placeholder/100/100",
      rating: 5
    }
  ];

  // Achievement badges
  const achievements = [
    { name: "AWS Certified", icon: "☁️", color: "bg-orange-100 text-orange-800" },
    { name: "React Expert", icon: "⚛️", color: "bg-blue-100 text-blue-800" },
    { name: "Open Source Contributor", icon: "📚", color: "bg-green-100 text-green-800" },
    { name: "Performance Guru", icon: "⚡", color: "bg-yellow-100 text-yellow-800" },
    { name: "Security Champion", icon: "🛡️", color: "bg-red-100 text-red-800" },
    { name: "Mobile First", icon: "📱", color: "bg-purple-100 text-purple-800" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'skills', 'projects', 'testimonials', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      isDarkMode 
        ? 'dark bg-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-800'
    } scroll-smooth`}>
      {/* Enhanced Header with Dark Mode Toggle */}
      <header className={`fixed top-0 w-full z-50 backdrop-blur-md border-b transition-colors duration-500 ${
        isDarkMode 
          ? 'bg-gray-900/90 border-gray-700' 
          : 'bg-white/90 border-gray-200/50'
      } shadow-lg`}>
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AlexDev
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['home', 'skills', 'projects', 'testimonials', 'contact'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`transition-all duration-300 relative group ${
                    activeSection === section
                      ? 'text-blue-600 font-semibold'
                      : isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full ${
                    activeSection === section ? 'w-full' : ''
                  }`}></span>
                </a>
              ))}
              
              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition-all duration-300 ${
                  isDarkMode 
                    ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300' 
                    : 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
                }`}
              >
                {isDarkMode ? '☀️' : '🌙'}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 md:hidden">
              <button 
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition-all duration-300 ${
                  isDarkMode 
                    ? 'bg-yellow-400 text-gray-900' 
                    : 'bg-gray-800 text-yellow-400'
                }`}
              >
                {isDarkMode ? '☀️' : '🌙'}
              </button>
              <button 
                className={`transition-colors duration-300 ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-600'
                }`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className={`md:hidden mt-4 space-y-4 rounded-2xl p-6 shadow-xl transition-colors duration-500 ${
              isDarkMode ? 'bg-gray-800' : 'bg-white'
            }`}>
              {['home', 'skills', 'projects', 'testimonials', 'contact'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`block transition-all duration-300 py-2 px-4 rounded-lg ${
                    activeSection === section
                      ? 'bg-blue-600 text-white font-semibold'
                      : isDarkMode 
                        ? 'text-gray-300 hover:bg-gray-700 hover:text-white' 
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Enhanced Hero Section with Particles Background */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-purple-500/20 to-pink-500/20 animate-pulse"></div>
        <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-400/30 rounded-full blur-xl animate-bounce"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-pink-400/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-400/30 rounded-full blur-lg animate-ping"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          {/* Availability Badge */}
          <div className="inline-flex items-center bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-lg animate-pulse">
            <span className="w-3 h-3 bg-white rounded-full mr-3 animate-ping"></span>
            🚀 Available for new projects
          </div>
          
          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Creative
            </span>
            <span className="block text-gray-800 dark:text-white mt-2">
              Developer
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
            I craft <span className="font-bold text-transparent bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text">digital experiences</span> that are fast, 
            accessible, visually appealing, and responsive. Let's build something amazing together.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
            <button className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-5 rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-3xl flex items-center justify-center gap-3 font-bold text-lg overflow-hidden">
              <span className="relative z-10">View My Work</span>
              <svg className="w-6 h-6 relative z-10 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            </button>
            
            <button className="group border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-12 py-5 rounded-2xl hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-500 transform hover:scale-105 flex items-center justify-center gap-3 font-bold text-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Download CV</span>
            </button>
          </div>

          {/* Enhanced Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`bg-gradient-to-br ${stat.color} p-6 rounded-2xl text-white shadow-2xl transform hover:scale-105 transition-all duration-500 group`}
              >
                <div className="text-4xl font-black mb-2 group-hover:scale-110 transition-transform">{stat.number}</div>
                <div className="text-sm opacity-90 font-medium">{stat.label}</div>
                <div className="text-2xl mt-2">{stat.icon}</div>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Skills Section with Categories */}
      <section id="skills" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-blue-50/50 dark:to-gray-800/50"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Tech Stack
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Here are the technologies and tools I work with to bring ideas to life. 
              I'm always learning and adapting to new technologies.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {skillCategories.map((category, categoryIndex) => (
              <div 
                key={categoryIndex}
                className={`bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl border border-gray-100 dark:border-gray-700 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2`}
              >
                <h3 className="text-2xl font-bold mb-8 text-gray-800 dark:text-white text-center">
                  {category.category}
                </h3>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-3 group">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <span className="text-2xl transform group-hover:scale-110 transition-transform">{skill.icon}</span>
                          <span className="font-bold text-gray-800 dark:text-white text-lg">{skill.name}</span>
                        </div>
                        <span className="text-gray-600 dark:text-gray-400 font-bold text-lg">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                        <div 
                          className={`bg-gradient-to-r ${skill.color} h-3 rounded-full transition-all duration-1000 ease-out transform origin-left group-hover:scale-x-105`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Achievement Badges */}
          <div className="mt-20 text-center">
            <h3 className="text-3xl font-bold mb-12 text-gray-800 dark:text-white">Achievements & Certifications</h3>
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
              {achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className={`${achievement.color} px-6 py-3 rounded-full font-semibold flex items-center gap-2 transform hover:scale-105 transition-all duration-300 shadow-lg`}
                >
                  <span>{achievement.icon}</span>
                  <span>{achievement.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Projects Section */}
      <section id="projects" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-40 h-40 bg-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl animate-bounce"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A selection of my recent work that showcases my skills, creativity, and problem-solving approach
            </p>
          </div>

          <div className="grid gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className={`bg-white dark:bg-gray-800 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden border border-gray-200 dark:border-gray-700 group ${
                  project.featured ? 'lg:col-span-2' : ''
                }`}
              >
                <div className={`${project.featured ? 'lg:flex' : ''}`}>
                  {/* Project Image */}
                  <div className={`${project.featured ? 'lg:w-1/2' : 'h-64'} relative overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30`}>
                    <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-600">
                      <div className="text-center transform group-hover:scale-105 transition-transform duration-500">
                        <div className="text-6xl mb-4">🚀</div>
                        <div className="text-lg font-semibold">{project.title} Preview</div>
                      </div>
                    </div>
                    {/* Status Badge */}
                    <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                      {project.status}
                    </div>
                    {/* Category Badge */}
                    <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                      {project.category}
                    </div>
                  </div>
                  
                  {/* Project Details */}
                  <div className={`p-8 ${project.featured ? 'lg:w-1/2' : ''}`}>
                    {project.featured && (
                      <span className="inline-flex items-center bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 text-sm px-4 py-2 rounded-full mb-4 font-semibold shadow-lg">
                        ⭐ Featured Project
                      </span>
                    )}
                    <h3 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                      {project.description}
                    </p>
                    
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-3 mb-8">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={techIndex} 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm px-4 py-2 rounded-full font-semibold shadow-lg transform group-hover:scale-105 transition-transform"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      <a 
                        href={project.live} 
                        className="flex items-center gap-3 bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-all duration-300 transform hover:scale-105 font-semibold shadow-lg"
                      >
                        <span>Live Demo</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                      <a 
                        href={project.github} 
                        className="flex items-center gap-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-xl hover:border-blue-500 hover:text-blue-500 dark:hover:text-blue-400 transition-all duration-300 transform hover:scale-105 font-semibold"
                      >
                        <span>Source Code</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-white dark:bg-gray-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-50/50 dark:from-gray-800/50 to-transparent"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Client Testimonials
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Don't just take my word for it. Here's what clients and colleagues have to say about working with me.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 group"
              >
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>
                
                {/* Testimonial Content */}
                <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                
                {/* Client Info */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-800 dark:text-white text-lg">{testimonial.name}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 text-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-20 left-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl animate-bounce"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl animate-ping"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Let's Work Together
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Ready to bring your next project to life? Let's discuss how we can work together to achieve your goals and create something amazing.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <h3 className="text-3xl font-bold mb-8">Get In Touch</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm always interested in new opportunities and challenges. Whether you have a project in mind, 
                want to collaborate, or just want to say hello, I'd love to hear from you.
              </p>
              
              <div className="space-y-6">
                {/* Contact Methods */}
                {[
                  {
                    icon: "📧",
                    title: "Email",
                    value: "alex@example.com",
                    color: "from-blue-500 to-cyan-500"
                  },
                  {
                    icon: "📱",
                    title: "Phone",
                    value: "+1 (555) 123-4567",
                    color: "from-green-500 to-emerald-500"
                  },
                  {
                    icon: "📍",
                    title: "Location",
                    value: "San Francisco, CA",
                    color: "from-purple-500 to-pink-500"
                  },
                  {
                    icon: "💼",
                    title: "Freelance",
                    value: "Available",
                    color: "from-orange-500 to-yellow-500"
                  }
                ].map((contact, index) => (
                  <div key={index} className="flex items-center gap-6 group">
                    <div className={`w-16 h-16 bg-gradient-to-r ${contact.color} rounded-2xl flex items-center justify-center text-2xl transform group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                      {contact.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-lg">{contact.title}</div>
                      <div className="text-gray-300">{contact.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="pt-8">
                <h4 className="text-xl font-bold mb-6">Follow Me</h4>
                <div className="flex gap-4">
                  {[
                    { name: "GitHub", icon: "📚", color: "hover:bg-gray-700" },
                    { name: "LinkedIn", icon: "💼", color: "hover:bg-blue-600" },
                    { name: "Twitter", icon: "🐦", color: "hover:bg-cyan-500" },
                    { name: "Dribbble", icon: "🎨", color: "hover:bg-pink-500" }
                  ].map((social, index) => (
                    <a
                      key={index}
                      href="#"
                      className={`w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-xl backdrop-blur-sm border border-white/20 transition-all duration-300 transform hover:scale-110 ${social.color}`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-3">Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-white/10 border border-white/30 rounded-xl px-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-all duration-300 focus:bg-white/15"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-3">Email</label>
                    <input 
                      type="email" 
                      className="w-full bg-white/10 border border-white/30 rounded-xl px-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-all duration-300 focus:bg-white/15"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-3">Subject</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/10 border border-white/30 rounded-xl px-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-all duration-300 focus:bg-white/15"
                    placeholder="Project discussion"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-3">Budget</label>
                  <select className="w-full bg-white/10 border border-white/30 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-blue-400 transition-all duration-300 focus:bg-white/15">
                    <option value="">Select budget range</option>
                    <option value="1k-5k">$1,000 - $5,000</option>
                    <option value="5k-15k">$5,000 - $15,000</option>
                    <option value="15k-50k">$15,000 - $50,000</option>
                    <option value="50k+">$50,000+</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-3">Message</label>
                  <textarea 
                    rows="6"
                    className="w-full bg-white/10 border border-white/30 rounded-xl px-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 transition-all duration-300 focus:bg-white/15 resize-none"
                    placeholder="Tell me about your project, goals, and timeline..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-5 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-500 transform hover:scale-105 font-bold text-lg shadow-2xl hover:shadow-3xl relative overflow-hidden group"
                >
                  <span className="relative z-10">Send Message 🚀</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900 text-white py-16 border-t border-gray-800 relative overflow-hidden">
        {/* Footer Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="text-3xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                AlexDev
              </div>
              <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                Building the future, one line of code at a time. Let's create something extraordinary together.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <div className="space-y-3">
                {['Home', 'Skills', 'Projects', 'Testimonials', 'Contact'].map((link) => (
                  <a 
                    key={link}
                    href={`#${link.toLowerCase()}`} 
                    className="block text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-2 transform"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
            
            {/* Services */}
            <div>
              <h4 className="text-lg font-bold mb-6">Services</h4>
              <div className="space-y-3">
                {['Web Development', 'Mobile Apps', 'UI/UX Design', 'Consulting', 'Maintenance'].map((service) => (
                  <div key={service} className="text-gray-400 hover:text-white transition-colors duration-300">
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-center md:text-left mb-4 md:mb-0">
              <p>&copy; 2024 AlexDev. All rights reserved. Crafted with ❤️ and lots of ☕</p>
            </div>
            
            <div className="flex gap-6">
              {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item) => (
                <a key={item} href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}