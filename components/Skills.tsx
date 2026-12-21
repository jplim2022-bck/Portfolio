export default function Skills() {
  const services = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>
        </svg>
      ),
      title: "Business Operations",
      description:
        "Data management, inventory tracking, recordkeeping, online research, data verification, spreadsheet management, task coordination, and process improvement with strong attention to detail.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
        </svg>
      ),
      title: "AI & Automation",
      description:
        "AI-assisted development using ChatGPT, Claude, and Google Gemini for code implementation, debugging, refactoring, documentation, and workflow optimization.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
        </svg>
      ),
      title: "Administrative Support",
      description:
        "Remote operations and task management with expertise in maintaining organized records, meeting deadlines, and coordinating multiple responsibilities independently.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
        </svg>
      ),
      title: "Technical Skills",
      description:
        "React.js, TypeScript, Next.js, Node.js, Laravel, Flutter, .NET, Supabase, SQL, Database Management, Git, Linux, software troubleshooting, and testing.",
    },
  ];

  return (
    <section id="skills" className="py-12 md:py-32 bg-theme relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-theme-glow rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-theme-glow rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-8 md:mb-20 scroll-animate">
          <p className="text-theme-muted text-xs md:text-sm tracking-widest uppercase font-semibold mb-2 md:mb-4">
            WHAT I CAN BUILD WITH YOU
          </p>
          <h2 className="text-3xl md:text-7xl font-bold text-theme mb-4 md:mb-8">
            Services
          </h2>
          <div className="w-20 h-1 bg-theme"></div>
        </div>

        <div className="mb-8 md:mb-16 max-w-2xl scroll-animate">
          <p className="text-theme-secondary text-sm md:text-lg leading-relaxed">
            From an early idea to a complete digital product, I create solutions shaped
            around the problem—not a generic template.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass p-5 md:p-8 rounded-2xl transition-all duration-300 group cursor-pointer scroll-animate"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 md:mb-6 text-theme group-hover:text-theme-secondary transition-colors">
                {service.icon}
              </div>
              <h3 className="text-base md:text-xl font-bold text-theme mb-2 md:mb-4">
                {service.title}
              </h3>
              <p className="text-theme-muted text-xs md:text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
