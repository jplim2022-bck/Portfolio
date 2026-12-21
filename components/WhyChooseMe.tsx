export default function WhyChooseMe() {
  const benefits = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      ),
      title: "Proven Track Record",
      description: "4 years of consistent remote work supporting U.S.-based operations with zero downtime"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
        </svg>
      ),
      title: "Fast Turnaround",
      description: "Efficient task management with attention to detail and commitment to deadlines"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
        </svg>
      ),
      title: "AI-Powered Efficiency",
      description: "Leveraging modern AI tools to optimize workflows and deliver superior results"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      ),
      title: "Flexible & Reliable",
      description: "Adaptable to your timezone and business needs with consistent availability"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
        </svg>
      ),
      title: "Detail-Oriented",
      description: "Meticulous accuracy in data management, research, and recordkeeping"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
      ),
      title: "Tech-Savvy",
      description: "Proficient with modern tools, software, and digital platforms for seamless collaboration"
    }
  ];

  return (
    <section className="py-12 md:py-32 bg-theme relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-theme-glow rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-20 scroll-animate">
          <p className="text-theme-muted text-xs md:text-sm tracking-widest uppercase font-semibold mb-2 md:mb-4">
            WHY WORK WITH ME
          </p>
          <h2 className="text-3xl md:text-6xl font-bold text-theme mb-4 md:mb-6">
            Your Reliable Remote Partner
          </h2>
          <p className="text-theme-secondary text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
            Combining years of experience with cutting-edge AI tools to deliver exceptional 
            virtual assistance and business operations support
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="glass p-6 md:p-8 rounded-2xl transition-all duration-300 group scroll-animate"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-theme mb-4 group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <h3 className="text-lg md:text-xl font-bold text-theme mb-3">
                {benefit.title}
              </h3>
              <p className="text-theme-muted text-sm md:text-base leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 md:mt-20 text-center scroll-animate">
          <div className="glass p-8 md:p-12 rounded-2xl max-w-3xl mx-auto shadow-theme-lg">
            <h3 className="text-2xl md:text-4xl font-bold text-theme mb-4">
              Ready to Work Together?
            </h3>
            <p className="text-theme-secondary mb-6 md:mb-8 text-sm md:text-lg">
              Let&apos;s discuss how I can help streamline your operations and boost productivity
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="px-6 py-3 md:px-8 md:py-4 bg-theme text-[var(--background)] rounded-lg hover:scale-105 transition-all shadow-theme hover:shadow-theme-lg transform duration-200 font-semibold text-sm md:text-base"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
