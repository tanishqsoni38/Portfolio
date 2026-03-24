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
    <section id="home" className="relative w-full h-screen overflow-hidden flex flex-col justify-between selection:bg-[#7BE78B]/30 pt-0">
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
      setRotation(prev => (prev + 0.5) % 360);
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
    <section id="skills" className="pt-8 md:pt-16 pb-8 md:pb-12 relative z-40 overflow-hidden min-h-[850px] flex items-center justify-center">
      {/* Background radial gradient for space depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(123,231,139,0.05)_0%,transparent_70%)] pointer-events-none" />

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
      client: "INTERNAL ECOSYSTEM",
      title: "Event Flow",
      desc: "A sophisticated event orchestration system designed for high-performance management. Engineered with seamless lifecycle synchronization, interactive RSVP modules, and a comprehensive administrative interface for streamlined guest analytics.",
      tags: ["React", "Node.js", "MongoDB"],
      link: "#",
      image: "/project/1111.jpeg"
    },
    {
      id: "02",
      client: "ACADEMIC RESEARCH",
      title: "Crowd Dynamics",
      desc: "An advanced behavioral analytical engine simulating complex evacuation dynamics. Leveraging high-fidelity BFS pathfinding algorithms to compute optimal routing with real-time obstacle adaptation and predictive safety modeling.",
      tags: ["C++", "Algorithms", "Simulation"],
      link: "#",
      image: "/project/2222.jpeg"
    },
    {
      id: "03",
      client: "TELEMETRY UTILITY",
      title: "System Tracer",
      desc: "Enterprise-grade system telemetry suite. A precision-engineered background monitor capturing real-time process execution. Integrated with a polyglot persistence layer utilizing MongoDB and MySQL for mission-critical data integrity.",
      tags: ["Python", "MySQL", "MongoDB"],
      link: "#",
      image: "/project/3333.jpeg"
    }
  ];

  return (
    <section id="projects" className="relative w-full min-h-[220vh] pt-24 pb-12 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(123,231,139,0.03)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <div className="mb-24 flex flex-col items-center justify-center text-center px-4">
            <div className="relative z-10">
              <h2 className="text-[0.7rem] sm:text-sm font-semibold text-[#7BE78B] tracking-[0.5em] uppercase mb-4 opacity-90">Featured Work</h2>
              <h3 className="text-4xl md:text-5xl lg:text-7xl font-black text-white uppercase tracking-normal drop-shadow-2xl" style={{ fontFamily: 'Impact, sans-serif' }}>Recent Projects</h3>
              <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-[#7BE78B] to-transparent mt-8 mx-auto opacity-50" />
            </div>
        </div>

      <div className="relative w-full pb-[20vh]">
        {projects.map((proj, idx) => (
          <div 
            key={idx}
            className="sticky w-full bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-[40px] p-6 md:p-10 shadow-[0_-20px_60px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col mb-12"
            style={{
              top: `calc(5vh + ${idx * 160}px)`,
              height: '65vh',
              minHeight: '400px',
              zIndex: idx + 10
            }}
          >
            {/* Top Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 md:mb-12 shrink-0">
              <div className="flex items-center">
                <div className="flex flex-col justify-center">
                  <span className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-white to-gray-500 uppercase tracking-widest leading-tight drop-shadow-md">{proj.title}</span>
                </div>
              </div>
              <a 
                href={proj.link} 
                target="_blank" 
                rel="noreferrer"
                className="group relative px-6 py-2 rounded-full border border-white/20 text-white text-[10px] font-bold tracking-[0.3em] uppercase transition-all duration-500 overflow-hidden hover:border-[#7BE78B]/50 shrink-0"
              >
                <div className="absolute inset-0 bg-[#7BE78B] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
                <span className="relative z-10 group-hover:text-black transition-colors duration-500 flex items-center gap-2">
                  GitHub <span className="text-[8px] transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">↗</span>
                </span>
              </a>
            </div>

            {/* Bottom Content / Images Area */}
            <div className="flex-1 w-full flex flex-col lg:flex-row gap-6 min-h-0">
              {/* Image Area - Specially fitted for screenshots */}
              <div className="flex-1 lg:flex-[1.5] rounded-[24px] border border-white/10 relative overflow-hidden group bg-[#151515]">
                <img 
                  src={proj.image} 
                  alt={proj.title} 
                  className="absolute inset-0 w-full h-full object-contain grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03] p-6"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
              </div>
              
              {/* Unified Details Section */}
              <div className="flex-1 flex flex-col gap-6 p-2">
                <div className="space-y-6">
                  <div>
                    <span className="text-[#7BE78B] font-mono text-[10px] tracking-[0.3em] uppercase opacity-80 mb-3 block">Execution Details</span>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light tracking-wide italic">
                      "{proj.desc}"
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <span className="text-white/40 font-mono text-[10px] tracking-[0.3em] uppercase mb-4 block">Architectural Stack</span>
                    <div className="flex flex-wrap gap-2">
                      {proj.tags.map(tag => (
                        <span 
                          key={tag} 
                          className="group relative flex items-center gap-2 text-[9px] font-bold text-white/70 bg-white/[0.03] border border-white/5 px-4 py-1.5 rounded-full uppercase tracking-[0.2em] transition-all duration-300 hover:text-[#7BE78B] hover:border-[#7BE78B]/30 hover:bg-white/[0.05]"
                        >
                          <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#7BE78B] group-hover:shadow-[0_0_8px_#7BE78B] transition-all"></span>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Additional Classy Element: A signature or small tag */}
                <div className="mt-auto pt-8 flex items-center justify-between">
                   <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent mr-4"></div>
                   <span className="text-[9px] font-mono text-white/20 tracking-[0.5em] uppercase">Built for Excellence</span>
                </div>
              </div>
            </div>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
};

const Certificates = () => {
  const certs = [
    {
      title: "Mastering C++",
      issuer: "Lovely Professional University",
      date: "Jul 2025",
      link: "#",
      image: "/certificate/01.jpeg"
    },
    {
      title: "Privacy and Security in Social Media",
      issuer: "Academic Training",
      date: "Oct 2025",
      link: "#",
      image: "/certificate/02.jpeg"
    },
    {
      title: "Code-A-Haunt (Hackathon)",
      issuer: "Competitive Programming",
      date: "Mar 2024",
      link: "#",
      image: "/certificate/03.jpeg"
    }
  ];

  return (
    <section id="certificates" className="pt-24 pb-12 px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 text-center">
          <h2 className="text-[0.7rem] sm:text-sm font-semibold text-[#7BE78B] tracking-[0.5em] uppercase mb-4 opacity-90">Milestones</h2>
          <h3 className="text-4xl md:text-5xl lg:text-7xl font-black text-white uppercase tracking-normal" style={{ fontFamily: 'Impact, sans-serif' }}>Certifications</h3>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#7BE78B] to-transparent mt-8 mx-auto opacity-40" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certs.map((cert, idx) => (
            <div 
              key={idx}
              className="group relative p-8 md:p-10 rounded-[32px] border border-white/10 hover:border-[#7BE78B]/50 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(123,231,139,0.15)] transition-all duration-500 flex flex-col text-center items-center justify-between min-h-[300px] overflow-hidden"
            >
              {/* Background Image & Dark Overlay */}
              <div 
                className="absolute inset-0 z-0 opacity-80 group-hover:scale-105 transition-all duration-700 bg-cover bg-center"
                style={{ backgroundImage: `url(${cert.image})` }}
              ></div>
              <div className="absolute inset-0 z-0 bg-[#0a0a0a]/60 transition-colors duration-500 backdrop-blur-[1px]"></div>

              <div className="w-full flex-grow flex flex-col items-center justify-center mb-8 relative z-10">
                <h4 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight drop-shadow-md">{cert.title}</h4>
                <p className="text-gray-300 font-medium text-sm md:text-base drop-shadow-sm">{cert.issuer}</p>
              </div>
              
              <div className="mt-auto w-full flex flex-col items-center gap-8 relative z-10">
                <a 
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden inline-flex items-center justify-center px-8 py-3 rounded-full bg-white/10 border border-white/20 text-white text-sm font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:border-[#7BE78B]/50 hover:shadow-[0_0_30px_rgba(123,231,139,0.4)] backdrop-blur-md"
                >
                  <div className="absolute inset-0 bg-[#7BE78B] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
                  <span className="relative z-10 group-hover:text-black transition-colors duration-500 flex items-center gap-2">
                    Link
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </span>
                </a>
                
                <div className="w-full pt-6 border-t border-white/20">
                  <span className="text-[#7BE78B] font-mono text-[10px] tracking-[0.3em] uppercase opacity-90 drop-shadow-sm">{cert.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section id="education" className="pt-24 pb-32 px-8 relative overflow-hidden">
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-20 text-center">
          <h2 className="text-[0.7rem] sm:text-sm font-semibold text-[#7BE78B] tracking-[0.5em] uppercase mb-4 opacity-90">Academic Journey</h2>
          <h3 className="text-4xl md:text-5xl lg:text-7xl font-black text-white uppercase tracking-normal" style={{ fontFamily: 'Impact, sans-serif' }}>Education</h3>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#7BE78B] to-transparent mt-8 mx-auto opacity-40" />
        </div>
        
        <div className="space-y-12">
          {[
            {
              school: "Lovely Professional University",
              degree: "B.Tech - Computer Science and Engineering",
              location: "Phagwara, Punjab",
              date: "Since Aug 2023",
              result: "CGPA: 7.60",
              isCurrent: true,
              image: "/Education/1.jpg",
              bgPos: "bg-center"
            },
            {
              school: "Vidhya Shree Education Academy",
              degree: "Intermediate (12th Grade)",
              location: "Satna, Madhya Pradesh",
              date: "Apr 2021 - Mar 2023",
              result: "Percentage: 81%",
              image: "/Education/2.jpg",
              bgPos: "bg-top"
            },
            {
              school: "St. Claret School",
              degree: "Matriculation (10th Grade)",
              location: "Indore, Madhya Pradesh",
              date: "Apr 2018 - Mar 2020",
              result: "Percentage: 78%",
              image: "/Education/3.jpg",
              bgPos: "bg-top"
            }
          ].map((item, idx) => (
            <div 
              key={idx}
              className={`group relative p-8 md:p-10 rounded-[32px] border transition-all duration-500 overflow-hidden ${
                item.isCurrent 
                ? 'border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.3)]' 
                : 'border-white/5 hover:border-[#7BE78B]/50 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(123,231,139,0.15)]'
              }`}
            >
              {/* Background Image & Dark Overlay */}
              <div 
                className={`absolute inset-0 z-0 opacity-80 group-hover:scale-105 transition-all duration-700 bg-cover ${item.bgPos || 'bg-center'}`}
                style={{ backgroundImage: `url(${item.image})` }}
              ></div>
              <div className="absolute inset-0 z-0 bg-[#0a0a0a]/60 transition-colors duration-500 backdrop-blur-[1px]"></div>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`w-2 h-2 rounded-full ${item.isCurrent ? 'bg-[#7BE78B] animate-pulse shadow-[0_0_10px_#7BE78B]' : 'bg-white/20'}`}></span>
                    <span className="text-[#7BE78B] font-mono text-[10px] tracking-[0.3em] uppercase opacity-80 drop-shadow-sm">{item.date}</span>
                  </div>
                  <h4 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight drop-shadow-md">{item.school}</h4>
                  <p className="text-gray-300 font-medium text-lg mb-4 drop-shadow-md">{item.degree}</p>
                  <div className="flex flex-wrap gap-4 text-xs font-mono tracking-widest uppercase mt-6">
                    <span className="text-white/70 drop-shadow-sm">{item.location}</span>
                    <span className="text-white/40">•</span>
                    <span className="text-white/90 drop-shadow-sm">{item.result}</span>
                  </div>
                </div>
                {item.isCurrent && (
                  <div className="hidden md:block">
                    <div className="px-6 py-2 rounded-full border border-[#7BE78B]/20 bg-[#7BE78B]/5 text-[#7BE78B] text-[9px] font-bold tracking-[0.3em] uppercase">
                      In Progress
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="pt-16 pb-32 px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(123,231,139,0.05)_0%,transparent_50%)] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center rounded-[40px] p-12 md:p-20 bg-white/[0.02] border border-white/10 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex flex-col items-center group hover:bg-white/[0.04] hover:border-white/20 transition-all duration-700">
          <h2 className="text-[0.7rem] sm:text-sm font-semibold text-[#7BE78B] tracking-[0.5em] uppercase mb-6 opacity-90 transition-transform duration-500 group-hover:-translate-y-2">Next Steps</h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-normal mb-8 transition-transform duration-500 group-hover:-translate-y-2" style={{ fontFamily: 'Impact, sans-serif' }}>
            Get In Touch
          </h3>
          <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed mb-12 transition-transform duration-500 group-hover:-translate-y-2">
            Ready to explore exciting opportunities and push the boundaries of what's possible. Whether you have an ambitious project in mind or simply want to connect, my inbox is always open. Let's build something extraordinary together.
          </p>
          
          <a 
            href="mailto:tanishqsoni38@gmail.com"
            className="group relative overflow-hidden inline-flex items-center justify-center px-10 py-5 rounded-full bg-white/5 border border-white/20 text-white text-sm font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:shadow-[0_0_40px_rgba(123,231,139,0.4)] hover:border-[#7BE78B]/50"
          >
            <div className="absolute inset-0 bg-[#7BE78B] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></div>
            <span className="relative z-10 group-hover:text-black transition-colors duration-500 flex items-center gap-3">
              Start a Conversation
              <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="footer" className="py-12 px-8 text-center relative z-10">
      <div className="text-white font-black text-3xl tracking-tighter mb-8 opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-default">
        TS<span className="text-[#7BE78B]">.</span>
      </div>
      <div className="flex justify-center flex-wrap items-center gap-8 mb-8">
        <a href="https://www.linkedin.com/in/tanishqsoni38/" target="_blank" rel="noreferrer" className="text-gray-500 text-xs font-bold tracking-[0.2em] uppercase hover:text-[#7BE78B] transition-colors">LinkedIn</a>
        <a href="https://github.com/tanishqsoni38" target="_blank" rel="noreferrer" className="text-gray-500 text-xs font-bold tracking-[0.2em] uppercase hover:text-[#7BE78B] transition-colors">GitHub</a>
        <a href="/cv.pdf" download className="text-gray-500 text-xs font-bold tracking-[0.2em] uppercase hover:text-[#7BE78B] transition-colors">Resume</a>
      </div>
      <p className="text-[10px] text-gray-600 font-mono tracking-widest uppercase opacity-60">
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
    <section id="about" className="pt-24 md:pt-32 pb-4 md:pb-8 px-8 relative z-40 flex items-center min-h-[40vh] overflow-hidden">
      <div className="max-w-5xl mx-auto text-center w-full relative z-10" ref={ref}>
        <h2 className="text-xl md:text-2xl font-bold text-[#7BE78B] tracking-[0.5em] uppercase mb-12 opacity-90">Core Philosophy</h2>
        <div className="text-xl md:text-[1.75rem] lg:text-[2.25rem] font-mono font-medium leading-[1.6] md:leading-[1.6] tracking-normal min-h-[180px]">
          {isVisible ? <TypewriterText textSegments={segments} speed={15} /> : null}
        </div>
      </div>
    </section>
  );
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className={`font-sans antialiased bg-[#0a0a0a] text-gray-100 min-h-screen selection:bg-[#7BE78B]/30 selection:text-green-200 scroll-smooth ${isMenuOpen ? 'overflow-hidden' : ''}`}>
      <Menu isOpen={isMenuOpen} toggleMenu={toggleMenu} />
      <main className="relative">
        <div className="fixed inset-0 z-0 pointer-events-none">
          <ParticleBackground color="255, 255, 255" particleCount={500} opacity={0.8} />
          <ParticleBackground color="123, 231, 139" particleCount={120} opacity={0.5} />
          <ShootingStars />
        </div>
        <div className="relative z-10">
          <Hero toggleMenu={toggleMenu} />
        <AboutMe />
        <Skills />
        <Projects />
        <Certificates />
        <Education />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
