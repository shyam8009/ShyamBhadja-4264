import { useState } from "react";
import { Mail, Download, ChevronDown, ExternalLink, CheckCircle, TrendingUp, Users, Zap, BarChart2, Globe, Bot, Layers, ArrowRight, Menu, X } from "lucide-react";

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:shyambhadja@gmail.com?subject=Hi Shyam — from ${formData.name}&body=${encodeURIComponent(formData.message + "\n\nFrom: " + formData.name + "\nEmail: " + formData.email)}`;
    window.location.href = mailtoLink;
    setContactSent(true);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="font-poppins bg-white text-gray-900 min-h-screen">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-bold text-xl text-[#0A66C2]">Shyam Bhadja</span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <button onClick={() => scrollTo("about")} className="hover:text-[#0A66C2] transition-colors">About</button>
            <button onClick={() => scrollTo("expertise")} className="hover:text-[#0A66C2] transition-colors">Expertise</button>
            <button onClick={() => scrollTo("results")} className="hover:text-[#0A66C2] transition-colors">Results</button>
            <button onClick={() => scrollTo("contact")} className="hover:text-[#0A66C2] transition-colors">Contact</button>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <a href="/resume.pdf" download className="flex items-center gap-2 px-4 py-2 border border-[#0A66C2] text-[#0A66C2] rounded-lg text-sm font-medium hover:bg-[#E8F0FB] transition-colors">
              <Download size={15} /> Resume
            </a>
            <button onClick={() => scrollTo("contact")} className="flex items-center gap-2 px-4 py-2 bg-[#0A66C2] text-white rounded-lg text-sm font-medium hover:bg-[#084E96] transition-colors">
              <Mail size={15} /> Contact Me
            </button>
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4 text-sm font-medium text-gray-600">
            <button onClick={() => scrollTo("about")}>About</button>
            <button onClick={() => scrollTo("expertise")}>Expertise</button>
            <button onClick={() => scrollTo("results")}>Results</button>
            <button onClick={() => scrollTo("contact")}>Contact</button>
            <button onClick={() => scrollTo("contact")} className="bg-[#0A66C2] text-white px-4 py-2 rounded-lg text-center">Contact Me</button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-[#F8FAFF] via-white to-[#EBF3FF]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 animate-fadeInUp">
            <div className="inline-flex items-center gap-2 bg-[#E8F0FB] text-[#0A66C2] text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wide">
              <Zap size={12} /> Digital Marketer & Growth Strategist
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900 mb-5">
              Hi, I'm <span className="text-[#0A66C2]">Shyam</span><br />
              I Turn Data Into<br />
              <span className="text-[#0A66C2]">Growth.</span>
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
              Helping B2B brands scale with performance marketing, AI-powered automation, and full-funnel growth systems that actually convert.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => scrollTo("contact")} className="flex items-center gap-2 px-6 py-3 bg-[#0A66C2] text-white rounded-xl font-semibold hover:bg-[#084E96] transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300">
                <Mail size={17} /> Contact Me <ArrowRight size={16} />
              </button>
              <a
                href="mailto:shyambhadja@gmail.com?subject=Resume Request"
                className="flex items-center gap-2 px-6 py-3 border-2 border-[#0A66C2] text-[#0A66C2] rounded-xl font-semibold hover:bg-[#E8F0FB] transition-all"
              >
                <Download size={17} /> Download Resume
              </a>
            </div>
            <div className="flex flex-wrap gap-6 mt-10">
              {[
                { label: "Years Experience", value: "5+" },
                { label: "Campaigns Run", value: "100+" },
                { label: "Revenue Generated", value: "$2M+" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-extrabold text-[#0A66C2]">{stat.value}</div>
                  <div className="text-xs text-gray-400 font-medium mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center md:justify-end animate-fadeIn">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 border-white shadow-2xl shadow-blue-100">
                <img src="/shyam-photo.png" alt="Shyam Bhadja" className="w-full h-full object-cover object-top" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold text-gray-700">Open to Opportunities</span>
              </div>
              <div className="absolute -top-4 -right-4 bg-[#0A66C2] text-white rounded-xl shadow-lg px-3 py-2 text-xs font-bold">
                📈 Growth-First
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-16">
          <button onClick={() => scrollTo("about")} className="text-gray-400 hover:text-[#0A66C2] transition-colors animate-bounce">
            <ChevronDown size={28} />
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#0A66C2] font-semibold text-sm uppercase tracking-wider">About Me</span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-6 text-gray-900">
                Growth Isn't Luck.<br />It's <span className="text-[#0A66C2]">Systems.</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-5">
                I'm a Digital Marketer and Growth Strategist with hands-on experience building end-to-end marketing ecosystems — from paid media and SEO to AI automation workflows and CRM operations.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                My work sits at the intersection of marketing strategy, data analytics, and technology — connecting platforms, automating operations, and turning insights into scalable growth for B2B brands.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  "Full-funnel B2B growth strategy",
                  "AI & automation-powered marketing ops",
                  "Performance marketing across paid channels",
                  "Data-driven decision making & reporting",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-[#0A66C2] flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: TrendingUp, title: "Growth Marketing", desc: "Paid, organic & lifecycle campaigns that scale" },
                { icon: Bot, title: "AI & Automation", desc: "Workflow automation & AI-powered marketing ops" },
                { icon: BarChart2, title: "Analytics & Data", desc: "Dashboards, attribution & performance insights" },
                { icon: Globe, title: "Digital Strategy", desc: "End-to-end digital transformation & GTM" },
              ].map((card) => (
                <div key={card.title} className="bg-[#F8FAFF] border border-[#E2E8F0] rounded-2xl p-5 hover:border-[#0A66C2] hover:shadow-md transition-all group">
                  <div className="w-10 h-10 bg-[#E8F0FB] rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#0A66C2] transition-colors">
                    <card.icon size={20} className="text-[#0A66C2] group-hover:text-white transition-colors" />
                  </div>
                  <div className="font-semibold text-gray-900 text-sm mb-1">{card.title}</div>
                  <div className="text-xs text-gray-400 leading-relaxed">{card.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE / TOOLS */}
      <section id="expertise" className="py-20 bg-[#F8FAFF]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-[#0A66C2] font-semibold text-sm uppercase tracking-wider">Tech Stack & Tools</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 text-gray-900">
              The Platforms I <span className="text-[#0A66C2]">Work With</span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-xl mx-auto text-sm">Fully connected marketing stack — from acquisition to retention, all automated and data-driven.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: TrendingUp,
                category: "Paid & Performance",
                tools: ["Google Ads", "Meta Ads", "LinkedIn Ads", "YouTube Ads", "Programmatic Display"],
                color: "#0A66C2",
              },
              {
                icon: Bot,
                category: "AI & Automation",
                tools: ["ChatGPT / OpenAI", "Make (Integromat)", "Zapier", "n8n", "HubSpot Workflows"],
                color: "#0A66C2",
              },
              {
                icon: BarChart2,
                category: "Analytics & Reporting",
                tools: ["Google Analytics 4", "Looker Studio", "HubSpot CRM", "Salesforce", "Mixpanel"],
                color: "#0A66C2",
              },
              {
                icon: Globe,
                category: "SEO & Content",
                tools: ["Ahrefs", "SEMrush", "Screaming Frog", "WordPress", "Webflow"],
                color: "#0A66C2",
              },
              {
                icon: Layers,
                category: "CRM & Email",
                tools: ["HubSpot", "Mailchimp", "ActiveCampaign", "Klaviyo", "Apollo.io"],
                color: "#0A66C2",
              },
              {
                icon: Users,
                category: "B2B & Demand Gen",
                tools: ["LinkedIn Sales Nav", "ZoomInfo", "Outreach.io", "Clearbit", "6sense"],
                color: "#0A66C2",
              },
            ].map((stack) => (
              <div key={stack.category} className="bg-white border border-[#E2E8F0] rounded-2xl p-6 hover:shadow-lg hover:border-[#0A66C2]/30 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#E8F0FB] flex items-center justify-center">
                    <stack.icon size={18} className="text-[#0A66C2]" />
                  </div>
                  <span className="font-semibold text-gray-900 text-sm">{stack.category}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {stack.tools.map((tool) => (
                    <span key={tool} className="text-xs bg-[#F0F4FF] text-[#0A66C2] px-2.5 py-1 rounded-full font-medium border border-[#D0E1F9]">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Workflow Diagram */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8">
            <div className="text-center mb-6">
              <h3 className="font-bold text-gray-900 text-lg">How My Marketing Stack Works Together</h3>
              <p className="text-xs text-gray-400 mt-1">A connected, automated growth operation</p>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3">
              {[
                { label: "Paid Ads", sub: "Google · Meta · LinkedIn", bg: "#EBF3FF" },
                { label: "→", sub: "", bg: "transparent" },
                { label: "CRM / Lead Capture", sub: "HubSpot · Apollo", bg: "#EBF3FF" },
                { label: "→", sub: "", bg: "transparent" },
                { label: "AI Enrichment", sub: "OpenAI · Clearbit", bg: "#EBF3FF" },
                { label: "→", sub: "", bg: "transparent" },
                { label: "Automation", sub: "Make · Zapier", bg: "#EBF3FF" },
                { label: "→", sub: "", bg: "transparent" },
                { label: "Reporting", sub: "GA4 · Looker", bg: "#EBF3FF" },
              ].map((node, i) =>
                node.label === "→" ? (
                  <ArrowRight key={i} size={20} className="text-[#0A66C2] flex-shrink-0" />
                ) : (
                  <div key={i} className="flex flex-col items-center bg-[#EBF3FF] border border-[#C4D9F5] rounded-xl px-4 py-3 text-center min-w-[110px]">
                    <span className="text-sm font-semibold text-[#0A66C2]">{node.label}</span>
                    <span className="text-xs text-gray-400 mt-0.5">{node.sub}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section id="results" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-[#0A66C2] font-semibold text-sm uppercase tracking-wider">Impact & Results</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 text-gray-900">
              Numbers That <span className="text-[#0A66C2]">Speak.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { value: "3.5x", label: "ROAS Achieved", sub: "Paid Media Campaigns" },
              { value: "60%", label: "Lead Cost Reduction", sub: "Via automation workflows" },
              { value: "40%", label: "Pipeline Growth", sub: "B2B demand generation" },
              { value: "10K+", label: "Leads Generated", sub: "Across all channels" },
            ].map((stat) => (
              <div key={stat.label} className="bg-gradient-to-br from-[#0A66C2] to-[#084E96] text-white rounded-2xl p-6 text-center shadow-lg shadow-blue-100">
                <div className="text-4xl font-extrabold mb-1">{stat.value}</div>
                <div className="font-semibold text-sm mb-1">{stat.label}</div>
                <div className="text-xs text-blue-200">{stat.sub}</div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "B2B Demand Generation",
                result: "Built a full inbound funnel from scratch — SEO + paid + content — generating 40% more qualified pipeline in 6 months.",
                tag: "Demand Gen",
              },
              {
                title: "AI-Powered Lead Nurturing",
                result: "Automated the entire lead enrichment and nurturing workflow using AI + HubSpot, cutting manual effort by 70% and improving conversion rates.",
                tag: "AI Automation",
              },
              {
                title: "Performance Campaign Scale",
                result: "Scaled Google and Meta ad campaigns to achieve consistent 3.5x ROAS while reducing CPL by 60% through smart audience segmentation.",
                tag: "Paid Media",
              },
            ].map((item) => (
              <div key={item.title} className="bg-[#F8FAFF] border border-[#E2E8F0] rounded-2xl p-6 hover:shadow-md hover:border-[#0A66C2]/30 transition-all">
                <span className="text-xs bg-[#E8F0FB] text-[#0A66C2] px-2.5 py-1 rounded-full font-semibold border border-[#D0E1F9]">{item.tag}</span>
                <h3 className="font-bold text-gray-900 mt-4 mb-3 text-base">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BANNER SLIDES SHOWCASE */}
      <section className="py-20 bg-[#F8FAFF]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-[#0A66C2] font-semibold text-sm uppercase tracking-wider">My Story</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-2 text-gray-900">
              Swipe Through <span className="text-[#0A66C2]">My Journey</span>
            </h2>
            <p className="text-gray-400 mt-2 text-sm">A visual walkthrough of my marketing ecosystem & expertise</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="rounded-xl overflow-hidden border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all hover:scale-105 cursor-pointer">
                <img src={`/slide${n}.png`} alt={`Slide ${n}`} className="w-full h-auto object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-[#0A66C2] font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-5 text-gray-900">
                Let's Build Something <span className="text-[#0A66C2]">Together.</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Whether you need a growth strategy, a performance campaign, or want to explore a full marketing partnership — I'd love to hear about it.
              </p>
              <div className="flex flex-col gap-4">
                <a href="mailto:shyambhadja@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-[#E8F0FB] flex items-center justify-center group-hover:bg-[#0A66C2] transition-colors">
                    <Mail size={20} className="text-[#0A66C2] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Email</div>
                    <div className="text-sm font-semibold text-gray-800">shyambhadja@gmail.com</div>
                  </div>
                </a>
                <a
                  href="mailto:shyambhadja@gmail.com?subject=Resume Request — Please send your CV"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E8F0FB] flex items-center justify-center group-hover:bg-[#0A66C2] transition-colors">
                    <Download size={20} className="text-[#0A66C2] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Resume</div>
                    <div className="text-sm font-semibold text-gray-800">Request my CV via email</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-[#F8FAFF] border border-[#E2E8F0] rounded-2xl p-8">
              {contactSent ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <CheckCircle size={48} className="text-[#0A66C2] mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Opening your email app!</h3>
                  <p className="text-gray-500 text-sm">Your message is pre-filled. Just hit send.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Send a Message</h3>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Smith"
                      className="w-full px-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#0A66C2] focus:ring-2 focus:ring-[#0A66C2]/10 bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#0A66C2] focus:ring-2 focus:ring-[#0A66C2]/10 bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Shyam, I'd love to..."
                      className="w-full px-4 py-2.5 border border-[#E2E8F0] rounded-xl text-sm focus:outline-none focus:border-[#0A66C2] focus:ring-2 focus:ring-[#0A66C2]/10 bg-white transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#0A66C2] text-white rounded-xl font-semibold text-sm hover:bg-[#084E96] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-100"
                  >
                    <Mail size={16} /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0A66C2] text-white py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-bold text-xl">Shyam Bhadja</div>
            <div className="text-blue-200 text-sm mt-0.5">Digital Marketer & Growth Strategist</div>
          </div>
          <div className="flex items-center gap-6 text-sm text-blue-200">
            <a href="mailto:shyambhadja@gmail.com" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Mail size={14} /> shyambhadja@gmail.com
            </a>
            <a href="https://linkedin.com/in/shyambhadja" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
              <ExternalLink size={14} /> LinkedIn
            </a>
          </div>
          <div className="text-blue-300 text-xs">© 2025 Shyam Bhadja</div>
        </div>
      </footer>
    </div>
  );
}
