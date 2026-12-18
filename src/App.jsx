import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X, Monitor, Cloud, Database, ShieldCheck, Headset, Network, BriefcaseBusiness, GraduationCap, ExternalLink, BookOpen, MapPin, Download, Mail, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const skills = [
  { icon: BriefcaseBusiness, name: "Business Applications", items: ["Dynamics 365 CRM", "Finance & Operations (F&O)", "Workflows", "Configuration"] },
  { icon: Cloud, name: "Microsoft 365", items: ["Exchange Online", "SharePoint", "OneDrive", "Teams", "Tenant & licence administration"] },
  { icon: ShieldCheck, name: "Identity & Endpoint", items: ["Entra ID", "Active Directory", "Intune", "MFA", "PowerShell"] },
  { icon: Database, name: "Database & Integrations", items: ["SQL Server", "Joins & subqueries", "Stored procedures", "REST APIs", "Postman", "Swagger"] },
  { icon: Monitor, name: "Cloud & Infrastructure", items: ["Azure", "Windows 10/11", "Windows Server", "macOS", "VMware", "Hyper-V", "RDS"] },
  { icon: Headset, name: "Service Desk & Monitoring", items: ["Halo PSA", "Jira Service Management", "RMM", "Backup", "Patching", "Endpoint protection"] },
  { icon: Network, name: "Networking", items: ["TCP/IP", "DNS", "DHCP", "Wi-Fi", "VPN", "Firewalls"] },
];
const experience = [
  { role: "Supermarket Assistant", company: "New World Te Rapa", location: "Hamilton, New Zealand", period: "Jul 2025 – Present", current: true, details: ["Support daily retail operations, stock control, pricing, merchandising and customer service."] },
  { role: "L2 Support Engineer", company: "Dogma Group", location: "Kathmandu, Nepal · Microsoft Partner and Managed Service Provider", period: "May 2022 – Feb 2024", details: [
    "Provided L2 support for Dynamics 365 CRM and Finance & Operations, resolving configuration and invoicing issues.",
    "Investigated transaction failures, API errors and business workflows using SQL, Postman and application logs.",
    "Reproduced application defects, tested fixes and upgrades, and worked with developers on technical investigations.",
    "Administered multiple Microsoft 365 tenants, user accounts, licences, shared mailboxes, groups and permissions.",
    "Configured Exchange Online mail flow rules, managed SharePoint sites, libraries and permissions, and resolved OneDrive sync and sharing issues.",
    "Used PowerShell for Microsoft 365 and Entra administration; supported Active Directory, Intune and MFA.",
    "Supported Azure applications, Windows Server, virtual environments and device/software deployments.",
    "Used RMM tools to investigate backup failures, check restores, monitor antivirus and carry out Windows security patching.",
    "Managed tickets and SLAs in Halo PSA and Jira; handled L1 escalations, guided technicians and maintained ticket notes.",
    "Provided remote and on-site support, worked with vendors, kept customers updated and wrote how-to guides."
  ] },
  { role: "Junior Technician", company: "Tulips Technologies Pvt Ltd", location: "Kathmandu, Nepal", period: "Aug 2020 – Mar 2022", details: [
    "Troubleshot computer hardware and software faults, installed operating systems and configured applications.",
    "Supported Windows desktops and servers, network configuration, printers and routine equipment maintenance."
  ] }
];
const education = [
  ["Master of Applied Information Technology", "Wintec Te Pūkenga, Hamilton", "Feb 2025 – Jun 2026 · Graduated"],
  ["Bachelor of Information Technology", "Lincoln University College, Kathmandu, Nepal", "2019 – 2023"],
  ["Diploma in Electronics Engineering", "Acme Engineering College, Kathmandu, Nepal", "2012 – 2016"]
];
const learning = ["Microsoft 365 administration", "Microsoft Azure fundamentals", "Microsoft Entra identity and access", "Dynamics 365 fundamentals"];
const links = [["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["Education", "#education"], ["CV", "#cv"]];
const chips = ["Dynamics 365 CRM", "Finance & Operations", "Microsoft 365", "Entra ID", "Azure", "SQL Server", "Intune", "PowerShell", "Halo PSA", "Jira"];
const primary = "inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold shadow-lg shadow-primary/25 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary";
const secondary = "inline-flex items-center justify-center gap-2 rounded-full glass px-6 py-3 font-medium hover:text-primary focus-visible:ring-2 focus-visible:ring-primary";

const email = "me.ishworkhatiwada@gmail.com";
const linkedIn = "https://www.linkedin.com/in/ishwor-khatiwada/";
const github = "https://github.com/ishwor12";
function downloadCV() {
  const clean = (s) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[–—]/g, "-").replace(/·/g, "|").replace(/[^\x20-\x7E]/g, "").replace(/[\\()]/g, "\\function App() {");
  const pages = []; let lines = []; let y = 795;
  const put = (s, size=10, bold=false) => { if (y < 50) { pages.push(lines.join("\n")); lines=[]; y=795; } lines.push("BT /"+(bold?"F2":"F1")+" "+size+" Tf 0.12 0.18 0.25 rg 48 "+y+" Td ("+clean(s)+") Tj ET"); y -= size+5; };
  const wrap = (s, prefix="") => { let line=prefix; for (const w of s.split(" ")) { if ((line+" "+w).length>94) { put(line); line="  "+w; } else line += (line?" ":"")+w; } if(line) put(line); };
  const heading = (s) => { y-=9; put(s,12,true); };
  put("Ishwor Khatiwada",24,true); put("L2 Support Associate | Dynamics 365 | Microsoft 365 & Azure",13,true); put("Hamilton, New Zealand | "+email,10); put("Full NZ work rights | Full NZ driver licence | Open to relocation",10);
  heading("PROFESSIONAL SUMMARY"); wrap("L2 Support Associate with 3 years of experience across service desk and field technician roles. Experienced in Dynamics 365 CRM and Finance & Operations, SQL Server investigations, Microsoft 365 tenant administration, identity and cloud support.");
  heading("TECHNICAL SKILLS"); skills.forEach(s=>wrap(s.name+": "+s.items.join(", ")));
  heading("PROFESSIONAL EXPERIENCE"); experience.forEach(j=>{ y-=6; put(j.role+" | "+j.company,11,true); wrap(j.period+" | "+j.location); j.details.forEach(d=>wrap(d,"-")); });
  heading("EDUCATION"); education.forEach(e=>{ put(e[0],11,true); wrap(e[1]+" | "+e[2]); });
  heading("PROFESSIONAL DEVELOPMENT | MICROSOFT LEARN"); learning.forEach(s=>wrap(s,"-")); y-=8; put("Professional references available on request."); pages.push(lines.join("\n"));
  const objects=["<< /Type /Catalog /Pages 2 0 R >>", "<< /Type /Pages /Kids ["+pages.map((_,i)=>(5+i*2)+" 0 R").join(" ")+"] /Count "+pages.length+" >>", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"];
  pages.forEach((p,i)=>{objects.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(6+i*2)+" 0 R >>", "<< /Length "+p.length+" >>\nstream\n"+p+"\nendstream");});
  let pdf="%PDF-1.4\n"; const offsets=[0]; objects.forEach((o,i)=>{ offsets.push(pdf.length); pdf+=(i+1)+" 0 obj\n"+o+"\nendobj\n"; }); const xref=pdf.length; pdf+="xref\n0 "+offsets.length+"\n0000000000 65535 f \n"+offsets.slice(1).map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n";
  const url=URL.createObjectURL(new Blob([pdf],{type:"application/pdf"})); const a=document.createElement("a"); a.href=url; a.download="Ishwor_Khatiwada_CV.pdf"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function ContactLinks() {
  const [showEmail,setShowEmail]=useState(false);
  return <div className="space-y-3"><div className="flex flex-wrap gap-3" aria-label="Professional profiles and contact"><a className={secondary} href={linkedIn} target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true"/> LinkedIn</a><a className={secondary} href={github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true"/> GitHub</a><button type="button" className={secondary} aria-expanded={showEmail} onClick={()=>setShowEmail(!showEmail)}><Mail className="w-5 h-5"/> Email me</button></div>{showEmail && <div className="glass rounded-xl p-4 break-all"><p className="text-sm text-muted-foreground mb-1">Email address</p><a className="text-primary underline" href={"mailto:"+email}>{email}</a></div>}</div>;
}

function App() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    document.title = "Ishwor Khatiwada | L2 Support Associate";
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive:true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="min-h-screen overflow-x-hidden">
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all ${scrolled || menu ? "glass-strong py-3" : "py-5"}`}>
        <nav className="container mx-auto px-6 flex items-center justify-between" aria-label="Main navigation">
          <a href="#home" className="text-xl font-bold tracking-tight">ISK<span className="text-primary">.</span></a>
          <div className="hidden md:flex glass rounded-full px-2 py-1 gap-1">{links.map(([name,href]) => <a key={href} href={href} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface">{name}</a>)}</div>
          <a className={primary + " hidden md:inline-flex text-sm px-4 py-2"} href="#cv">Download CV</a>
          <button aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} className="md:hidden p-2" onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
        </nav>
        {menu && <div className="md:hidden container mx-auto px-6 py-5 flex flex-col gap-4">{links.map(([name,href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{name}</a>)}</div>}
      </header>
      <main>
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0"><img src={import.meta.env.BASE_URL + "hero-bg.jpg"} alt="" className="w-full h-full object-cover opacity-40"/><div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background"/></div>
          <div className="container mx-auto px-6 pt-32 pb-24 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-7 animate-fade-in">
                <p className="text-sm uppercase tracking-wider text-primary font-semibold">IT Support · Business Applications</p>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">Ishwor <span className="text-primary glow-text">Khatiwada</span></h1>
                <h2 className="text-2xl md:text-3xl font-semibold">L2 Support Associate</h2>
                <p className="text-lg text-muted-foreground max-w-xl">Supporting Dynamics 365, Microsoft 365 and Azure — helping businesses resolve application issues and keep their IT systems running reliably.</p>
                <div className="flex gap-2 items-center text-muted-foreground"><MapPin className="w-4 h-4 text-primary"/>Hamilton, New Zealand</div>
                <div className="flex flex-wrap gap-4"><button type="button" className={primary} onClick={downloadCV}><Download className="w-5 h-5"/> Download CV (PDF)</button><a className={secondary} href="#experience">View experience <ArrowRight className="w-5 h-5"/></a></div>
                <ContactLinks/><p className="text-sm text-muted-foreground">Full NZ work rights · Full NZ driver licence · Open to relocation</p>
              </div>
              <div className="relative max-w-md mx-auto w-full animate-fade-in animation-delay-300">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse"/>
                <div className="relative glass rounded-3xl p-2 glow-border"><img src={import.meta.env.BASE_URL + "Profile_Image.png"} alt="Ishwor Khatiwada" className="w-full aspect-[4/5] object-cover rounded-2xl"/>
                  <div className="absolute -bottom-4 right-0 glass rounded-xl px-4 py-3 flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-500"/>Open to opportunities</div>
                  <div className="absolute -top-4 left-0 glass rounded-xl px-4 py-3"><div className="text-2xl font-bold text-primary">3 years</div><div className="text-xs text-muted-foreground">IT support experience</div></div>
                </div>
              </div>
            </div>
            <div className="mt-20 overflow-hidden relative"><div className="flex animate-marquee w-max">{[...chips,...chips].map((chip,i) => <span key={i} className="px-8 py-4 text-xl whitespace-nowrap font-semibold text-muted-foreground/70">{chip}</span>)}</div></div>
          </div>
          <a href="#about" aria-label="Scroll to about" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground"><ChevronDown className="animate-bounce"/></a>
        </section>
        <section id="cv" className="py-12 scroll-mt-20"><div className="container mx-auto px-6"><div className="glass rounded-3xl p-6 md:p-10 flex flex-wrap gap-6 items-center justify-between"><div className="flex items-start gap-4"><FileText className="w-10 h-10 text-primary shrink-0"/><div><h2 className="text-2xl md:text-3xl font-bold">Download my CV</h2><p className="text-muted-foreground mt-2">A recruiter-ready PDF covering my experience, technical skills and education.</p></div></div><button type="button" className={primary} onClick={downloadCV}><Download className="w-5 h-5"/> Download CV (PDF)</button></div></div></section>
        <section id="about" className="py-24 scroll-mt-16">
          <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-5"><p className="text-primary text-sm font-medium uppercase tracking-wider">About me</p><h2 className="text-4xl md:text-5xl font-bold">Reliable support for <span className="font-serif italic font-normal">business-critical systems.</span></h2>
              <p className="text-muted-foreground text-lg leading-relaxed">L2 Support Associate with 3 years of experience across service desk and field technician roles. Experienced in supporting Dynamics 365 CRM and Finance & Operations, investigating application errors, transactions and business workflows using SQL Server.</p>
              <p className="text-muted-foreground leading-relaxed">Hands-on experience administering Microsoft 365 client tenants, with knowledge of Exchange Online, SharePoint, Entra ID, Intune, Azure and PowerShell.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">{[[BriefcaseBusiness,"Application support","Resolve configuration, invoicing, transaction and workflow issues."],[Headset,"Service desk","Own tickets, handle escalations and keep customers updated."],[Cloud,"Microsoft cloud","Administer tenants, mail flow, SharePoint and Azure services."],[ShieldCheck,"IT operations","Support identity, endpoints, backups and security patching."]].map(([Icon,title,body]) => <article key={title} className="glass rounded-2xl p-6"><Icon className="text-primary w-7 h-7 mb-4"/><h3 className="font-semibold text-lg mb-2">{title}</h3><p className="text-sm text-muted-foreground">{body}</p></article>)}</div>
          </div>
        </section>
        <section id="skills" className="py-24 scroll-mt-16 relative"><div className="container mx-auto px-6">
          <div className="text-center mb-12"><h2 className="text-4xl md:text-5xl font-bold">Technical <span className="font-serif italic font-normal">skills</span></h2></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{skills.map(({icon:Icon,name,items}) => <article key={name} className="glass rounded-2xl p-6 hover:border-primary/50 transition-colors"><Icon className="w-7 h-7 text-primary mb-4"/><h3 className="text-xl font-semibold mb-4">{name}</h3><div className="flex flex-wrap gap-2">{items.map(item => <span key={item} className="px-3 py-1.5 rounded-full bg-surface text-sm text-muted-foreground border border-border/50">{item}</span>)}</div></article>)}</div>
        </div></section>
        <section id="experience" className="py-24 scroll-mt-16"><div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Professional <span className="font-serif italic font-normal">experience</span></h2>
          <div className="relative border-l border-primary/40 pl-6 md:pl-10 space-y-8">{experience.map(job => <article key={job.role} className="relative glass rounded-2xl p-6 md:p-8"><div className="absolute -left-[31px] md:-left-[47px] top-8 bg-primary w-3 h-3 rounded-full ring-4 ring-background"/><div className="flex flex-wrap gap-x-6 gap-y-2 items-start justify-between"><div><h3 className="text-2xl font-semibold">{job.role}</h3><p className="text-primary font-medium mt-1">{job.company}</p><p className="text-sm text-muted-foreground">{job.location}</p></div><span className="rounded-full px-3 py-1 bg-surface text-sm text-muted-foreground">{job.period}</span></div><ul className="mt-5 space-y-2 text-muted-foreground list-disc pl-5">{job.details.map(detail => <li key={detail}>{detail}</li>)}</ul></article>)}</div>
        </div></section>
        <section id="education" className="py-24 scroll-mt-16"><div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-10">Education & <span className="font-serif italic font-normal">development</span></h2>
          <div className="grid md:grid-cols-3 gap-5">{education.map(([degree,school,period]) => <article key={degree} className="glass p-6 rounded-2xl"><GraduationCap className="text-primary w-8 h-8 mb-4"/><p className="text-primary text-sm mb-2">{period}</p><h3 className="font-semibold text-xl mb-2">{degree}</h3><p className="text-muted-foreground">{school}</p></article>)}</div>
          <div className="glass p-6 md:p-8 rounded-2xl mt-8"><div className="flex items-center gap-3 mb-5"><BookOpen className="text-primary"/><h3 className="text-xl font-semibold">Professional development · Microsoft Learn</h3></div><p className="text-sm text-muted-foreground mb-4">Online, self-paced learning</p><ul className="grid sm:grid-cols-2 gap-4">{learning.map(topic => <li key={topic} className="bg-surface rounded-xl p-4 text-muted-foreground">{topic}</li>)}</ul></div>
          <p className="mt-8 text-muted-foreground">Professional references available on request.</p>
        </div></section>
      </main>
      <footer className="border-t border-border/50 py-8"><div className="container mx-auto px-6 flex flex-wrap justify-between items-center gap-4"><div><p className="font-semibold">Ishwor Khatiwada</p><p className="text-sm text-muted-foreground">L2 Support Associate · Dynamics 365 · Microsoft 365 & Azure</p></div><a href="#home" className="text-primary text-sm">Back to top ↑</a></div></footer>
    </div>
  );
}

export default App;
