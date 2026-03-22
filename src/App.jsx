import React, { useState, useEffect, useRef, useMemo } from 'react';

const ParticleBackground = ({ color = '123, 231, 139', particleCount = 140, opacity = 0.5 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let particles = [];

    const resize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.size = Math.random() * 1.5 + 0.1;
        this.pOpacity = Math.random() * 0.7 + 0.3;
        this.phase = Math.random() * Math.PI * 2;
        this.phaseSpeed = Math.random() * 0.05 + 0.02;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.phase += this.phaseSpeed;

        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
      }
      draw() {
        const twinkle = (Math.sin(this.phase) + 1) / 2;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${this.pOpacity * (0.3 + 0.7 * twinkle)})`;
        if (this.size > 1.2) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = `rgba(${color}, 0.5)`;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0; // Reset for next particle
      }
    }

    const init = () => {
      resize();
      particles = Array.from({ length: particleCount }, () => new Particle());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [color, particleCount, opacity]);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" style={{ opacity }} />;
};

const Menu = ({ isOpen, toggleMenu }) => {
  const menuItems = [
    { label: "ABOUT", href: "#about" },
    { label: "PROJECT", href: "#projects" },
    { label: "SKILL", href: "#skills" },
    { label: "CONTACT", href: "#contact" },
    { label: "CV", href: "/cv.pdf", download: true }
  ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleMenu}
      ></div>

      {/* Sliding Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[500px] z-[110] bg-[#0a0a0a] border-l border-white/10 shadow-[-20px_0_50px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Close Button */}
        <button 
          onClick={toggleMenu}
          className="absolute top-8 right-8 text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:text-[#7BE78B] transition-colors z-[120]"
        >
          Close
        </button>

        <div className="flex flex-col h-full justify-center px-12 lg:px-20">
          <span className="text-[#7BE78B] text-[10px] font-bold tracking-[0.4em] uppercase mb-12 opacity-80 border-l-2 border-[#7BE78B] pl-4">NAVIGATION</span>
          
          <div className="flex flex-col gap-6 items-start">
            {menuItems.map((item, idx) => (
              <a 
                key={idx}
                href={item.href}
                onClick={toggleMenu}
                className="text-white text-6xl md:text-7xl leading-[0.95] font-black uppercase hover:text-[#7BE78B] transition-all hover:pl-4"
                style={{ fontFamily: 'Impact, sans-serif' }}
              >
                {item.label}
              </a>
            ))}
          </div>
          
          <div className="mt-20 pt-12 border-t border-white/5 space-y-4">
            <div className="text-white/50 text-[10px] font-bold tracking-widest uppercase">Socials</div>
            <div className="flex gap-4 text-white/90 text-[10px] font-bold uppercase tracking-[0.1em]">
              <a href="https://www.linkedin.com/in/tanishqsoni38/" target="_blank" rel="noreferrer" className="hover:text-[#7BE78B] transition-colors">LinkedIn</a>
              <a href="https://github.com/tanishqsoni38" target="_blank" rel="noreferrer" className="hover:text-[#7BE78B] transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const Hero = ({ toggleMenu }) => {
  return (
    <section id="home" className="relative w-full h-screen bg-[#0a0a0a] overflow-hidden flex flex-col justify-between selection:bg-[#7BE78B]/30 pt-0">
      <ParticleBackground color="255, 255, 255" particleCount={180} opacity={0.6} />
      {/* Background Radial Gradient */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[#4ADE80] rounded-full blur-[150px] opacity-[0.15] pointer-events-none"></div>

      {/* Top Header */}
      <header className="absolute top-0 w-full px-8 lg:px-12 py-8 flex justify-between items-center z-50">
        <div className="text-white text-[11px] font-bold tracking-widest uppercase">Tanishq Soni</div>
        <button 
          onClick={toggleMenu}
          className="text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:text-[#7BE78B] transition-colors"
        >
          More
        </button>
      </header>

      {/* Middle Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center pt-0 -mt-20">

        
        {/* HUGE TEXT */}
        <div className="overflow-hidden py-2">
          <h1 className="text-[14vw] leading-[0.85] font-black text-[#7BE78B] uppercase text-center w-full select-none animate-reveal-up opacity-0" style={{ fontFamily: 'Impact, sans-serif' }}>
            Tanishq Soni
          </h1>
        </div>
      </div>

      {/* User Image (Overlapping Text) */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[90%] max-w-[700px] h-[65%] z-20 pointer-events-none flex justify-center items-end">
        <img 
          src="/assets/profile.png" 
          alt="Tanishq Soni Profile" 
          className="w-full h-full object-contain object-bottom drop-shadow-[0_-20px_40px_rgba(0,0,0,0.4)]"
          onError={(e) => { 
            e.currentTarget.src = '/profile.png';
            e.currentTarget.onerror = (e2) => {
              e2.currentTarget.src = 'https://ui-avatars.com/api/?name=Tanishq+Soni&size=512&background=0a0a0a&color=7BE78B&font-size=0.33';
            }
          }}
        />
      </div>

      {/* Bottom Elements */}
      <div className="absolute inset-0 pointer-events-none z-30 flex flex-col justify-between p-8 lg:p-12 pb-10">
        <div className="flex-1 flex items-center w-full max-w-[1600px] mx-auto opacity-0 pointer-events-none">
        </div>

        {/* Very Bottom Layer */}
        <div className="flex flex-col sm:flex-row justify-between items-end w-full max-w-[1600px] mx-auto pointer-events-auto gap-8">
          {/* Bottom Left */}
          <div className="text-white/90 text-[11px] font-medium space-y-1">
            <a href="mailto:tanishqsoni38@gmail.com" className="hover:text-[#7BE78B] transition-colors">tanishqsoni38@gmail.com</a>
          </div>

          {/* Bottom Right */}
          <div className="sm:max-w-[360px] flex flex-col items-start sm:items-end text-left sm:text-right">
            <div className="flex flex-wrap sm:justify-end gap-x-3 gap-y-2 items-center text-white/90 text-[10px] font-bold uppercase tracking-[0.1em]">
              <a href="/cv.pdf" download className="hover:text-[#7BE78B] transition-colors">CV</a>
              <a href="https://www.linkedin.com/in/tanishqsoni38/" target="_blank" rel="noreferrer" className="hover:text-[#7BE78B] transition-colors">/ LinkedIn</a>
              <a href="https://github.com/tanishqsoni38" target="_blank" rel="noreferrer" className="hover:text-[#7BE78B] transition-colors">/ GitHub</a>
            </div>
          </div>
        </div>
      </div>
      {/* Global Bottom Shadow (Full Width) */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/95 to-transparent z-[21] pointer-events-none"></div>
    </section>
  );
};

const ShootingStars = () => {
  const stars = [
    { top: '5%', right: '20%', delay: '2s', duration: '15s' },
    { top: '25%', right: '5%', delay: '7s', duration: '18s' },
    { top: '-5%', right: '40%', delay: '12s', duration: '12s' },
    { top: '40%', right: '-10%', delay: '18s', duration: '20s' },
    { top: '15%', right: '60%', delay: '4s', duration: '14s' },
    { top: '55%', right: '15%', delay: '9s', duration: '16s' },
    { top: '80%', right: '30%', delay: '14s', duration: '19s' },
    { top: '70%', right: '80%', delay: '19s', duration: '13s' },
    { top: '10%', right: '85%', delay: '23s', duration: '17s' },
    { top: '90%', right: '5%', delay: '27s', duration: '22s' },
    { top: '35%', right: '95%', delay: '1s', duration: '11s' },
    { top: '65%', right: '50%', delay: '25s', duration: '15s' }
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[5]">
      {stars.map((star, idx) => (
        <div 
          key={idx} 
          className="shooting-star" 
          style={{ 
            top: star.top, 
            right: star.right, 
            animationDelay: star.delay, 
            animationDuration: star.duration 
          }} 
        />
      ))}
    </div>
  );
};

const Skills = () => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let animationFrame;
    const animate = () => {
      setRotation(prev => (prev + 0.2) % 360);
      animationFrame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const skillRings = [
    {
      name: "Core",
      radiusX: 550,
      radiusY: 220,
      speed: 0.5,
      direction: 1,
      skills: [
        { name: "Java", icon: "java.png", scale: 1.4 },
        { name: "C++", icon: "c++.png" },
        { name: "JavaScript", icon: "js.png" }
      ]
    },
    {
      name: "Frontend",
      radiusX: 950,
      radiusY: 380,
      speed: 0.3,
      direction: -1,
      skills: [
        { name: "React", icon: "react.png" },
        { name: "HTML", icon: "html.png", scale: 1.4 },
        { name: "CSS", icon: "css.png", scale: 1.4 },
        { name: "Tailwind", icon: "tailwind.png" }
      ]
    },
    {
      name: "Backend",
      radiusX: 1350,
      radiusY: 540,
      speed: 0.2,
      direction: 1,
      skills: [
        { name: "NodeJS", icon: "node.png" },
        { name: "Express", icon: "express.png" },
        { name: "PHP", icon: "php.png" },
        { name: "MySQL", icon: "mysql.png" },
        { name: "MongoDB", icon: "mongodb.png", scale: 1.5 }
      ]
    }
  ];

  return (
    <section id="skills" className="pt-8 md:pt-16 pb-8 md:pb-12 bg-[#0a0a0a] relative z-40 overflow-hidden min-h-[850px] flex items-center justify-center">
      <ParticleBackground color="255, 255, 255" particleCount={400} opacity={0.8} />
      <ParticleBackground color="123, 231, 139" particleCount={80} opacity={0.5} />
      
      {/* Background radial gradient for space depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(123,231,139,0.05)_0%,transparent_70%)] pointer-events-none" />
      
      {/* Shooting Stars */}
      <ShootingStars />

      <div className="relative w-full h-[1000px] flex items-center justify-center scale-[0.4] md:scale-60 lg:scale-95">
        
        {/* CENTER LABEL - Modern & Elegant */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 text-center">
          <h2 className="text-xl md:text-2xl font-light text-white/90 tracking-[0.8em] uppercase drop-shadow-md ml-[0.8em]">
            Skills
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#7BE78B] to-transparent mx-auto mt-4 opacity-70" />
        </div>

        {/* ORBITS & SKILLS (Logos with Text Fallback) */}
        {skillRings.map((ring, ringIdx) => {
          return (
            <div key={ringIdx} className="absolute inset-0 pointer-events-none">
              {/* Elliptical Orbital Path */}
              <div 
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-white/25"
                style={{ width: ring.radiusX, height: ring.radiusY }}
              />

              {/* The Skills Container */}
              <div className="absolute inset-0">
                {ring.skills.map((skill, skillIdx) => {
                  const baseAngle = (skillIdx / ring.skills.length) * 360;
                  const currentAngle = (baseAngle + rotation * ring.speed * ring.direction) % 360;
                  const x = Math.cos((currentAngle * Math.PI) / 180) * (ring.radiusX / 2);
                  const y = Math.sin((currentAngle * Math.PI) / 180) * (ring.radiusY / 2);

                  return (
                    <div 
                      key={skillIdx}
                      className="absolute left-1/2 top-1/2 pointer-events-auto"
                      style={{ 
                        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
                      }}
                    >
                      <div className="group relative flex flex-col items-center justify-center">
                        {/* Skill Icon / Text */}
                        <div className="flex flex-col items-center justify-center transition-all duration-500 hover:scale-125">
                          <img 
                            src={`/assets/skills/${skill.icon || skill.name.toLowerCase() + '.svg'}`}
                            alt={skill.name}
                            className="w-12 h-12 md:w-16 md:h-16 object-contain drop-shadow-[0_0_10px_rgba(123,231,139,0.3)] transition-transform"
                            style={{ transform: skill.scale ? `scale(${skill.scale})` : 'scale(1)' }}
                            onError={(e) => {
                              // Fallback to PNG if SVG fails, then to text
                              if (e.currentTarget.src.endsWith('.svg')) {
                                e.currentTarget.src = `/assets/skills/${skill.icon ? skill.icon : skill.name.toLowerCase() + '.png'}`;
                              } else {
                                e.currentTarget.style.display = 'none';
                                e.currentTarget.nextSibling.style.display = 'block';
                              }
                            }}
                          />
                          <span className="hidden text-[12px] md:text-[14px] font-black text-white text-center leading-tight tracking-[0.2em] uppercase drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] mt-2">
                            {skill.name}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      id: "01",
      client: "Local Client",
      title: "Event Flow",
      desc: "Developed a scalable event management platform supporting event creation, booking, and complete lifecycle management. Implemented RSVP and invitation modules to track guest responses.",
      tags: ["React", "Node.js", "MongoDB"],
      link: "#"
    },
    {
      id: "02",
      client: "Academic Project",
      title: "Crowd Management Simulation",
      desc: "Built an interactive crowd evacuation simulation on a 20×20 grid. Implemented BFS-based pathfinding algorithms to compute shortest evacuation routes with dynamic obstacle handling.",
      tags: ["C++", "Algorithms", "Simulation"],
      link: "#"
    },
    {
      id: "03",
      client: "System Utility",
      title: "Event Tracker",
      desc: "Developed a Python-based system event tracking tool to monitor background processes in real time. Captured event names and timestamps, integrating MySQL and MongoDB for secure data storage.",
      tags: ["Python", "MySQL", "MongoDB"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="pt-12 pb-12 px-8 max-w-7xl mx-auto bg-[#0a0a0a] min-h-[200vh]">
      <div className="mb-16 md:flex justify-between items-end sticky top-[5vh] z-0">
        <div>
          <h2 className="text-sm font-semibold text-[#7BE78B] tracking-widest uppercase mb-2">Featured Work</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white">Recent Projects</h3>
        </div>
      </div>

      <div className="relative w-full pb-[30vh]">
        {projects.map((proj, idx) => (
          <div 
            key={idx}
            className="sticky w-full bg-[#050505] border border-white/20 rounded-[40px] p-6 md:p-10 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col mb-8"
            style={{
              top: `calc(15vh + ${idx * 60}px)`,
              height: '75vh',
              minHeight: '550px',
              zIndex: idx + 10
            }}
          >
            {/* Top Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 md:mb-12 shrink-0">
              <div className="flex items-center gap-6">
                <span className="text-6xl md:text-7xl font-black text-white" style={{ fontFamily: 'Impact, sans-serif' }}>
                  {proj.id}
                </span>
                <div className="flex flex-col">
                  <span className="text-white/50 text-xs font-bold tracking-widest uppercase mb-1">Client</span>
                  <span className="text-xl md:text-2xl font-bold text-white">{proj.title}</span>
                </div>
              </div>
              <a href={proj.link} className="px-6 py-2 rounded-full border border-white/30 text-white text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors shrink-0">
                Live Project
              </a>
            </div>

            {/* Bottom Content / Images Area */}
            <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-4 min-h-0">
              {/* Left Large Area - Main Project Info / Image */}
              <div className={`md:col-span-2 rounded-[24px] border border-white/5 p-8 flex flex-col justify-end relative overflow-hidden group ${idx === 0 ? 'bg-gradient-to-br from-blue-400 via-cyan-300 to-blue-600' : idx === 1 ? 'bg-gradient-to-br from-purple-500 via-fuchsia-400 to-purple-800' : 'bg-gradient-to-br from-emerald-400 via-teal-300 to-emerald-700'}`}>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-0"></div>
                <div className="relative z-10">
                  <h4 className="text-2xl font-bold text-white mb-4 drop-shadow-md">Project Overview</h4>
                  <p className="text-white/90 text-sm md:text-base leading-relaxed max-w-xl drop-shadow-md font-medium">
                    {proj.desc}
                  </p>
                </div>
              </div>
              
              {/* Right Small Areas */}
              <div className="flex flex-col gap-4">
                <div className="flex-1 rounded-[24px] bg-[#111] border border-white/5 p-6 flex flex-col justify-center items-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#7BE78B]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <span className="text-white/50 text-xs font-bold tracking-widest uppercase mb-4 relative z-10">Tech Stack</span>
                  <div className="flex flex-wrap justify-center gap-2 relative z-10">
                    {proj.tags.map(tag => (
                      <span key={tag} className="text-xs font-semibold text-[#7BE78B] bg-[#7BE78B]/10 border border-[#7BE78B]/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`flex-1 rounded-[24px] border border-white/5 flex items-center justify-center p-6 text-center transition-colors cursor-pointer relative overflow-hidden group ${idx === 0 ? 'bg-gradient-to-br from-yellow-300 to-orange-400' : idx === 1 ? 'bg-gradient-to-br from-rose-400 to-red-600' : 'bg-gradient-to-br from-indigo-400 to-blue-600'}`}>
                     <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-0"></div>
                     <span className="text-white font-bold relative z-10 group-hover:scale-110 transition-transform drop-shadow-md text-lg">View Details →</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section id="education" className="py-24 px-8 border-t border-white/5 relative overflow-hidden bg-[#0a0a0a]">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4ADE80]/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-sm font-semibold text-[#7BE78B] tracking-widest uppercase mb-2">Academic Journey</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-12">Education</h3>
          
          <div className="space-y-12">
            <div className="relative pl-8 border-l border-white/20">
              <div className="absolute w-4 h-4 rounded-full bg-[#7BE78B] -left-[9px] top-1"></div>
              <h4 className="text-2xl font-bold text-white">Lovely Professional University</h4>
              <p className="text-[#7BE78B] font-medium mb-2">B.Tech - Computer Science and Engineering</p>
              <p className="text-sm text-gray-500 mb-2">Phagwara, Punjab • Since Aug 2023</p>
              <p className="text-gray-300">CGPA: <span className="text-white font-bold">7.60</span></p>
            </div>
            
            <div className="relative pl-8 border-l border-white/20">
              <div className="absolute w-3 h-3 rounded-full bg-white/20 -left-[6.5px] top-1.5"></div>
              <h4 className="text-xl font-bold text-white">Vidhya Shree Education Academy</h4>
              <p className="text-gray-400 font-medium mb-2">Intermediate (12th Grade)</p>
              <p className="text-sm text-gray-500 mb-2">Satna, Madhya Pradesh • Apr 2021 - Mar 2023</p>
              <p className="text-gray-300">Percentage: <span className="text-white font-bold">81%</span></p>
            </div>
            
            <div className="relative pl-8 border-l border-white/20">
              <div className="absolute w-3 h-3 rounded-full bg-white/20 -left-[6.5px] top-1.5"></div>
              <h4 className="text-xl font-bold text-white">St. Claret School</h4>
              <p className="text-gray-400 font-medium mb-2">Matriculation (10th Grade)</p>
              <p className="text-sm text-gray-500 mb-2">Indore, Madhya Pradesh • Apr 2018 - Mar 2020</p>
              <p className="text-gray-300">Percentage: <span className="text-white font-bold">78%</span></p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-[#7BE78B] tracking-widest uppercase mb-2">Milestones</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-12">Achievements</h3>
          
          <div className="bg-[#111] border border-white/10 rounded-3xl p-8 mb-8">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7BE78B] to-emerald-600 flex items-center justify-center text-black flex-shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 15l-3-3m0 0l3-3m-3 3h8M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Solved 200+ DSA Problems</h4>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  Demonstrated strong problem-solving skills and algorithmic thinking by tackling complex data structure challenges across multiple platforms.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-semibold px-3 py-1 rounded bg-white/5 text-gray-300">LeetCode</span>
                  <span className="text-xs font-semibold px-3 py-1 rounded bg-white/5 text-gray-300">Geeks for Geeks</span>
                  <span className="text-xs font-semibold px-3 py-1 rounded bg-white/5 text-gray-300">Coding Ninjas</span>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white mb-6">Certifications & Training</h3>
          <div className="space-y-4">
            <a href="#" className="flex justify-between items-center bg-white/5 hover:bg-white/10 transition-colors rounded-xl p-5 border border-white/5">
              <div>
                <h5 className="font-bold text-white">Mastering C++</h5>
                <p className="text-sm text-gray-400">Lovely Professional University</p>
              </div>
              <span className="text-sm text-[#7BE78B] font-medium">Jul 2025</span>
            </a>
            <a href="#" className="flex justify-between items-center bg-white/5 hover:bg-white/10 transition-colors rounded-xl p-5 border border-white/5">
              <div>
                <h5 className="font-bold text-white">Privacy and Security in Social Media</h5>
              </div>
              <span className="text-sm text-[#7BE78B] font-medium">Oct 2025</span>
            </a>
            <a href="#" className="flex justify-between items-center bg-white/5 hover:bg-white/10 transition-colors rounded-xl p-5 border border-white/5">
              <div>
                <h5 className="font-bold text-white">Code-A-Haunt (Hackathon)</h5>
              </div>
              <span className="text-sm text-[#7BE78B] font-medium">Mar 2024</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="py-12 px-8 bg-black border-t border-white/5 text-center">
      <div className="text-white font-black text-3xl tracking-tighter mb-6">
        TS<span className="text-[#7BE78B]">.</span>
      </div>
      <p className="text-gray-400 mb-8 max-w-md mx-auto">
        Always ready for new challenges and opportunities. Let's build something amazing together.
      </p>
      <div className="flex justify-center items-center gap-6 mb-12">
        <a href="mailto:tanishqsoni38@gmail.com" className="text-white font-medium flex items-center gap-2 hover:text-[#7BE78B] transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          tanishqsoni38@gmail.com
        </a>
      </div>
      <p className="text-sm text-gray-500">
        © {new Date().getFullYear()} Tanishq Soni. All rights reserved.
      </p>
    </footer>
  );
};

const useIntersection = (options) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsIntersecting(true);
    }, options);
    
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, [options]);

  return [ref, isIntersecting];
};

const TypewriterText = ({ textSegments, speed = 30 }) => {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const totalLength = textSegments.reduce((acc, seg) => acc + seg.text.length, 0);
    if (progress < totalLength) {
      const timer = setTimeout(() => setProgress(p => p + 1), speed);
      return () => clearTimeout(timer);
    }
  }, [progress, textSegments, speed]);

  let currentCount = 0;
  return (
    <>
      {textSegments.map((seg, i) => {
        const start = currentCount;
        const end = currentCount + seg.text.length;
        currentCount = end;
        if (progress <= start) return null;
        const visibleText = seg.text.slice(0, progress - start);
        return <span key={i} className={seg.className}>{visibleText}</span>;
      })}
      {progress > 0 && <span className="animate-pulse border-r-[3px] border-[#7BE78B] ml-1 opacity-80"></span>}
    </>
  );
};

const AboutMe = () => {
  const [ref, isVisible] = useIntersection({ threshold: 0.3 });
  
  const segments = [
    { text: "Dedicated to engineering excellence, I architect high-performance, resilient digital ecosystems. My craft is rooted in the mastery of ", className: "text-gray-300" },
    { text: "Full Stack Development", className: "text-[#7BE78B] font-medium" },
    { text: ", seamlessly bridging the gap between robust backend systems and intuitive user interfaces.", className: "text-gray-300" }
  ];

  return (
    <section id="about" className="pt-24 md:pt-32 pb-4 md:pb-8 px-8 bg-[#0a0a0a] relative z-40 flex items-center min-h-[40vh] overflow-hidden">
      <ParticleBackground color="255, 255, 255" particleCount={240} opacity={0.65} />
      <div className="max-w-5xl mx-auto text-center w-full relative z-10" ref={ref}>
        <h2 className="text-xl md:text-2xl font-bold text-[#7BE78B] tracking-[0.5em] uppercase mb-12 opacity-90">Core Philosophy</h2>
        <div className="text-xl md:text-[1.75rem] lg:text-[2.25rem] font-mono font-medium leading-[1.6] md:leading-[1.6] tracking-normal min-h-[180px]">
          {isVisible ? <TypewriterText textSegments={segments} speed={40} /> : null}
        </div>
      </div>
    </section>
  );
};

const IntroLoader = ({ onComplete }) => {
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Failsafe timeout in case video gets stuck or is too long
    const timer = setTimeout(() => {
      handleVideoEnd();
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  const handleVideoEnd = () => {
    if (isFading) return;
    setIsFading(true);
    setTimeout(onComplete, 1500); // Wait for CSS fade transition
  };

  return (
    <div className={`fixed inset-0 z-[100] bg-black flex items-center justify-center transition-opacity duration-[1500ms] ease-in-out ${isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <video
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/assets/intro.mp4" type="video/mp4" />
      </video>
      
      {/* Theme Filters to tint the video into the project's green dark space aesthetic */}
      <div className="absolute inset-0 bg-[#7BE78B] mix-blend-color pointer-events-none opacity-[0.35]"></div>
      <div className="absolute inset-0 bg-[#0a0a0a] mix-blend-multiply pointer-events-none opacity-60"></div>
      
      {/* Vignette depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000_100%)] pointer-events-none opacity-90"></div>
      
      {/* Skip Button */}
      <button 
        onClick={handleVideoEnd}
        className="absolute bottom-8 right-8 text-[#7BE78B]/50 hover:text-[#7BE78B] hover:bg-[#7BE78B]/10 text-xs font-mono tracking-[0.3em] font-medium z-10 transition-colors uppercase border border-[#7BE78B]/20 hover:border-[#7BE78B]/80 px-6 py-2 rounded-full backdrop-blur-sm"
      >
        Skip Intro
      </button>
    </div>
  );
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      {showIntro && <IntroLoader onComplete={() => setShowIntro(false)} />}
      <div className={`font-sans antialiased bg-[#0a0a0a] text-gray-100 min-h-screen selection:bg-[#7BE78B]/30 selection:text-green-200 scroll-smooth ${(isMenuOpen || showIntro) ? 'overflow-hidden h-screen' : ''}`}>
      <Menu isOpen={isMenuOpen} toggleMenu={toggleMenu} />
      <main>
        <Hero toggleMenu={toggleMenu} />
        <AboutMe />
        <Skills />
        <Projects />
        <Education />
      </main>
      <Footer />
    </div>
    </>
  );
};

export default App;
