import { lazy, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { Camera, Network, Fingerprint, Home, Store, Building2, Landmark, Handshake, CheckCircle2, HelpCircle, ChevronDown, MapPin, ShoppingBag } from "lucide-react";
const BrandCarousel = lazy(() => import("../components/BrandCarousel"));
const SectionHeading = lazy(() => import("../components/SectionHeading"));

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

const solutions = [
  {
    icon: Camera,
    title: "Complete CCTV, Security & Surveillance Solutions",
    paragraphs: [
      "Security is more than installing cameras. It requires the right combination of equipment, system design, connectivity, power backup and ongoing technical support. At Security Plus Electronics, we help customers identify suitable products and build security solutions around their actual requirements.",
      "Our product portfolio includes a wide range of CCTV surveillance cameras, including Wi-Fi cameras, IP cameras, analogue cameras, outdoor security cameras, smart cameras and specialised surveillance solutions. We also offer DVR and NVR recording systems, CCTV combo kits, storage devices, SMPS power supplies, adapters, cables and essential installation accessories.",
      "Whether you are looking for home security cameras, CCTV cameras for shops and offices, commercial surveillance systems or large-scale institutional security infrastructure, our team helps you explore suitable products and configurations."
    ]
  },
  {
    icon: Network,
    title: "Networking, IT Infrastructure & Power Solutions",
    paragraphs: [
      "A dependable surveillance system needs a reliable network and uninterrupted power supply. Our solutions extend beyond CCTV to include networking and IT infrastructure products designed for residential, commercial and enterprise environments.",
      "Our range includes Cat6 networking cables, Ethernet switches, routers, connectivity accessories, storage solutions, computer peripherals, monitors, laptops and other IT hardware. We also provide power solutions ranging from mini UPS systems and adapters to inverters and larger UPS systems, helping customers select appropriate power backup equipment for their applications.",
      "From small office networks to larger business environments, we support customers with products for connectivity, data storage, power management and technology infrastructure."
    ]
  },
  {
    icon: Fingerprint,
    title: "Biometrics, Access Control & Automation",
    paragraphs: [
      "Modern security involves controlling not only what is monitored but also who can enter a facility and when. Security Plus Electronics offers biometric attendance systems, fingerprint devices, access control solutions, video door phones, parking and barrier solutions, and office automation products.",
      "We also cater to smart home and automation requirements with relevant devices and technology products. These solutions help homes, offices, commercial properties and institutions improve access management, operational convenience and security."
    ]
  }
];

const audiences = [
  { icon: Home, title: "Residential customers", text: "Home CCTV cameras, Wi-Fi cameras, video door phones and smart security products." },
  { icon: Store, title: "Retail and commercial businesses", text: "Shop surveillance cameras, DVR/NVR systems, networking products and access control solutions." },
  { icon: Building2, title: "Corporate offices and enterprises", text: "Integrated surveillance, structured networking, IT hardware and power backup solutions." },
  { icon: Landmark, title: "Government and institutional organisations", text: "Security infrastructure, specialised surveillance products, biometrics and access management solutions." },
  { icon: Handshake, title: "Dealers and system integrators", text: "Product availability, competitive distribution pricing, bulk supply and business support." }
];

const brands = [
  "CP PLUS", "Honeywell", "TP-Link", "Tapo", "Tiandy", "Secureye", "Dahua", "Hikvision", "OTEK", "LG", "Dell", "Lapcare", "HP", "Daichi", "Kyiro", "Microtek", "D-Link", "Zebion", "Mantra", "AOC", "WD", "Seagate", "Toshiba", "Trueview", "Gobbler", "LetsTrack", "Trion", "Imou"
];

const reasons = [
  { title: "Nearly 20 Years of Experience", text: "Industry experience in security, surveillance, networking and IT products." },
  { title: "One-Stop Technology Destination", text: "A broad product portfolio covering CCTV, biometrics, networking, automation, IT hardware and power solutions." },
  { title: "Leading Brands", text: "Access to products from established brands across multiple technology categories." },
  { title: "Competitive Pricing", text: "Value-driven pricing for retail customers, dealers and business partners." },
  { title: "Bulk Supply Capability", text: "Product sourcing and supply support for dealers, system integrators and corporate requirements." },
  { title: "Product Knowledge & Guidance", text: "Assistance in understanding product features and selecting suitable solutions." },
  { title: "After-Sales Support", text: "Customer-focused assistance beyond the initial purchase." }
];


function AboutUs() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const faqs = [
    {
      question: "What is Security Plus Electronics known for?",
      answer:
        "Security Plus Electronics is Central India's Biggest CCTV Mall, located in Nagpur, Maharashtra. We offer a comprehensive range of CCTV cameras, DVR and NVR systems, networking products, biometric devices, access control systems, power solutions, IT hardware, office automation products and security accessories. With nearly 20 years of industry experience, we serve homeowners, businesses, dealers, system integrators and institutional customers."
    },
    {
      question: "Where is Security Plus Electronics located in Nagpur?",
      answer:
        "Security Plus Electronics is located at Sitabuldi Main Road, Nagpur, Maharashtra – 440012, near P.S. Home Appliances and opposite Naresh Hardware. Our showroom brings together a wide selection of CCTV cameras, surveillance systems, networking equipment, biometrics, IT products and other technology solutions under one roof."
    },
    {
      question: "What types of CCTV cameras and security products do you offer?",
      answer:
        "We offer a wide range of surveillance products, including IP cameras, analogue CCTV cameras, Wi-Fi security cameras, outdoor cameras, smart cameras, DVRs, NVRs, CCTV combo kits, SMPS power supplies, storage devices, cables and installation accessories. Product availability and specifications vary by model. Our team can help you identify suitable products for home security, shops, offices, commercial buildings and institutional applications."
    },
    {
      question: "Do you provide CCTV cameras for homes, shops and businesses?",
      answer:
        "Yes. We offer CCTV cameras and surveillance equipment for residential, retail, commercial and enterprise applications. Whether you need Wi-Fi cameras for your home, outdoor security cameras for a shop, or a multi-camera DVR/NVR surveillance system for an office or business, we can help you explore suitable products based on your coverage, recording, connectivity and budget requirements."
    },
    {
      question: "Which CCTV and technology brands are available at Security Plus Electronics?",
      answer:
        "We work with leading brands across security, surveillance, networking, IT hardware and power solutions. Our brand portfolio includes CP PLUS, Hikvision, Dahua, Honeywell, TP-Link, Tapo, Tiandy, Secureye, D-Link, Microtek, Mantra, HP, Dell, LG, AOC, WD, Seagate, Toshiba, Imou and several others. We also offer our own brand, WO'STON. Availability depends on the product category and current stock."
    },
    {
      question: "Do you supply CCTV cameras and networking products to dealers and system integrators?",
      answer:
        "Yes. Security Plus Electronics supports dealers, CCTV installers, system integrators, resellers and business partners with a broad range of security and networking products. Our strengths include product knowledge, competitive pricing, bulk supply capabilities, product availability and business-focused support. We welcome distribution and business enquiries from partners across Nagpur and Central India."
    },
    {
      question: "Do you provide networking, IT hardware and power backup solutions?",
      answer:
        "Yes. Beyond CCTV and surveillance, we offer networking and IT infrastructure products such as Cat6 cables, routers, Ethernet switches, storage solutions, computer peripherals, monitors, laptops and related accessories. Our power solutions include adapters, SMPS units, mini UPS systems, inverters and larger UPS solutions to support different residential, commercial and business requirements."
    },
    {
      question: "Do you offer biometric attendance and access control systems?",
      answer:
        "Yes. We offer biometric attendance machines, fingerprint devices, access control products, video door phones, parking and barrier solutions, and related office automation equipment. These products help organisations manage employee attendance, entry permissions and premises access across offices, commercial buildings, institutions and industrial facilities."
    },
    {
      question: "Does Security Plus Electronics provide installation and technical support?",
      answer:
        "Our team provides product guidance and assistance to help customers understand their security and technology requirements. Installation and technical support availability depends on the product, project scope and service arrangement. For larger CCTV, networking, biometric and enterprise requirements, contact our team to discuss the scope of work and available support."
    },
    {
      question: "What warranty and after-sales support do you provide?",
      answer:
        "Warranty coverage depends on the manufacturer, product category and individual model. Products supplied through authorised channels are covered by the applicable manufacturer's warranty terms. Our team can guide customers regarding warranty eligibility, service procedures and available after-sales assistance. We recommend checking the warranty details for the specific product before purchase."
    },
    {
      question: "Do you serve customers outside Nagpur?",
      answer:
        "Yes. Based in Nagpur, Maharashtra, Security Plus Electronics serves customers and business partners across Central India. We support dealers, system integrators, businesses and institutional buyers with security, surveillance, networking and IT products. Contact us with your location and product requirements to discuss supply and availability."
    },
    {
      question: "Why choose Security Plus Electronics for CCTV and security products in Nagpur?",
      answer:
        "With nearly two decades of industry experience, Security Plus Electronics offers a wide product range, established technology brands, competitive pricing, bulk supply capabilities and customer-focused support. As Central India's Biggest CCTV Mall, we bring CCTV cameras, security systems, networking equipment, biometrics, automation and IT solutions together under one roof, making it easier for customers and business partners to find the products they need."
    }
  ];



  return (
    <motion.div {...fadeInUp} aria-label="About us" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <section className="py-16 px-8 bg-slate-50 min-h-screen">
        <div className="max-w-6xl mx-auto space-y-16">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" id="spe-about-story-grid">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-sky-600 mb-4">
                <span className="w-5 h-px bg-sky-700" />
                BRAND STORY
                <span className="w-5 h-px bg-sky-700" />
              </span>
              {/* <span className="font-sans text-[10px] text-primary tracking-widest uppercase block font-semibold">BRAND STORY </span> */}
              <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-slate-900 uppercase">Nagpur's Landmark Security Mall</h2>
              <div className="h-0.5 w-24 bg-primary"></div>
              <p className="text-xs text-primary font-bold uppercase leading-relaxed">THE CORE SECURITY SOURCE</p>

              <p className="text-sm text-slate-600 leading-relaxed">
                Founded in 2006 in Nagpur, Maharashtra, <strong> Security Plus Electronics (CCTV MALL)</strong> has grown into one of Central India's leading destinations for CCTV cameras, security surveillance systems, networking products, automation solutions and IT infrastructure. Recognised as Central India's Biggest CCTV Mall, we bring a comprehensive range of security and technology products together under one roof, serving individuals, businesses, dealers, system integrators, corporate organisations and government institutions.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                With nearly two decades of industry experience, we have built our reputation on product knowledge, dependable solutions, competitive pricing and customer-focused support. Our objective is to make reliable security and technology accessible to every customer, whether they need a CCTV camera for their home, a surveillance system for a retail store, an integrated security solution for a commercial facility or a scalable IT infrastructure for an enterprise.
              </p>
            </div>

            <div className="bg-white border-4 border-slate-200 p-1 overflow-hidden space-y-4 rounded-2xl shadow-sm relative">
              <img className="h-full w-full" src={new URL("../assets/certificate.avif", import.meta.url).href} alt="Certificarte" />
            </div>
          </div>

          <div className="bg-[#0B1F4D] text-white rounded-2xl p-8 md:p-12 shadow-sm space-y-5" id="spe-about-vision">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-sky-300">Our Vision</span>
            <h3 className="font-sans text-2xl md:text-3xl font-extrabold uppercase tracking-wide max-w-3xl">A leading security and technology partner in India</h3>
            <div className="space-y-3 max-w-3xl">
              <p className="text-sm text-slate-200 leading-relaxed">
                Our vision is to grow into a leading security and technology solutions organisation in India by bringing quality products, dependable service and practical technology expertise together. We aim to build lasting relationships with customers, dealers, system integrators and institutional partners through trust, product availability and consistent business support.
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">
                At Security Plus Electronics, we do not simply sell CCTV cameras and electronic products. We help customers find the right technology for safer homes, smarter businesses and better-connected workplaces.
              </p>
            </div>

          </div>

          <div className=" overflow-hidden rounded-2xl shadow-sm">
            <BrandCarousel />
          </div>

          <div className="space-y-6" id="spe-about-solutions">
            <SectionHeading
              tagline="What We Offer"
              title="Security, Networking & Access"
              description="Products and guidance for homes, shops, offices, institutions and the partners who install them."
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {solutions.map(({ icon: Icon, title, paragraphs }) => (
                <article key={title} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-sans text-sm font-bold uppercase tracking-wide text-slate-900 leading-snug pt-2">{title}</h3>
                  </div>
                  <div className="space-y-3">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-sm text-slate-600 leading-relaxed">{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-8" id="spe-about-audiences">
            <SectionHeading
              tagline="Who We Serve"
              title="Homes, Businesses, Dealers & Institutions"
              description="Our customers come from diverse sectors, each with different security and technology requirements."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {audiences.map(({ icon: Icon, title, text }) => (
                <article key={title} className={`bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex gap-4 ${title.startsWith("Dealers") ? "md:col-span-2" : ""}`}>
                  <span className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-primary border border-slate-100">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{text}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed max-w-4xl">
              Our experience across these segments helps us understand different project requirements and recommend products suited to the application, scale and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6" id="spe-about-brands">
            <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-5">
              <div className="space-y-2">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-sky-600">Brand Portfolio</span>
                <h3 className="font-sans text-xl font-bold text-slate-900 uppercase tracking-wide">Trusted Brands</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We work with a broad portfolio of established national and international brands across CCTV, networking, IT hardware, power solutions, biometrics and related technology categories.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <li key={brand} className="text-[11px] font-semibold uppercase tracking-wide text-slate-700 bg-slate-50 border border-slate-200 rounded-full px-3 py-1.5">{brand}</li>
                ))}
                <li className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 bg-slate-50 border border-dashed border-slate-300 rounded-full px-3 py-1.5">and many more</li>
              </ul>
            </div>
            <aside className="lg:col-span-2 bg-[#0B1F4D] text-white rounded-2xl p-6 md:p-8 shadow-sm flex flex-col justify-center gap-4">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-sky-300">Our Own Brand</span>

              <Link to={"https://woston.in"} target="_blank" className="hidden md:flex mx-auto">
                <img src={new URL(`../assets/images/woston-logo-light.avif`, import.meta.url).href} alt="Woston Logo" className="h-14" loading="eager" />
              </Link>

              <p className="text-sm text-slate-200 leading-relaxed">
                Alongside these brands, we offer products under our own brand, <strong> Wo&apos;ston</strong>, covering technology, security and networking product categories. Our focus is on delivering dependable products that offer practical value for customers, dealers and business partners.
              </p>
            </aside>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start" id="spe-about-approach">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-sky-600">How We Work</span>
              <h3 className="font-sans text-xl font-bold text-slate-900 uppercase tracking-wide">The Right Products, the Right Guidance</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We believe that choosing security and technology products should be an informed decision. Different locations and applications require different camera specifications, recording capacities, network configurations, storage requirements and power backup arrangements.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                That is why we emphasise product understanding and practical guidance rather than simply selling equipment. We help customers compare available options, understand product capabilities and identify solutions that align with their operational requirements.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 border border-slate-100 rounded-xl p-4">
                For larger installations and enterprise environments, effective system planning may involve network architecture, suitable switching infrastructure, fibre-optic connectivity, VLAN-based network segmentation, appropriate storage capacity and redundant power backup. These considerations can contribute to a more reliable, manageable and scalable security infrastructure.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-sans text-xl font-bold text-slate-900 uppercase tracking-wide">Why Choose Security Plus Electronics?</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {reasons.map((reason) => (
                  <li key={reason.title} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2">
                    <div className="flex items-start gap-2 text-primary">
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-xs font-bold uppercase tracking-wide text-slate-900">{reason.title}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{reason.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Collapsible FAQ Section */}
          <div className="space-y-8 pt-8 border-t border-slate-200" id="spe-about-faq-sec">
            <SectionHeading tagline={"Service Operation"} title={"Deployment & Support FAQs"} description={"Addressing common engineering queries about our physical installation processes, SLA warranties, and Nagpur fleet coverage."} />
            <div className="max-w-4xl mx-auto space-y-4">
              {faqs.slice(0, 5).map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (<div key={idx} className={`border transition-all duration-300 rounded-2xl bg-white ${isOpen ? "border-primary shadow-md shadow-sky-50" : "border-slate-200 hover:border-slate-300"}`}>
                  <button type='button' id='faqBtn' aria-label="FAQ Button" onClick={() => setOpenFaqIndex(isOpen ? null : idx)} className="w-full text-left p-5 flex items-center justify-between font-bold text-xs text-slate-800 tracking-wide cursor-pointer select-none">
                    <span className="flex items-center gap-3">
                      <HelpCircle className={`h-4 w-4 shrink-0 transition-colors ${isOpen ? "text-primary" : "text-slate-400"}`} />
                      {faq.question}
                    </span>
                    <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : "text-slate-400"}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeInOut" }} className="overflow-hidden">
                      <div className="px-5 pb-5 pt-1 text-xs text-slate-500 leading-relaxed border-t border-slate-100 space-y-3 font-sans">
                        {faq.answer.split("\n\n").map((para, pIdx) => {
                          const parts = para.split(/(\*\*.*?\*\*)/g);
                          return (<p key={pIdx}>
                            {parts.map((part, partIdx) => {
                              if (part.startsWith("**") && part.endsWith("**")) {
                                return (<strong key={partIdx} className="text-slate-800 font-extrabold">
                                  {part.slice(2, -2)}
                                </strong>);
                              }
                              return part;
                            })}
                          </p>);
                        })}
                      </div>
                    </motion.div>)}
                  </AnimatePresence>
                </div>);
              })}
            </div>
          </div>


        </div>
      </section>
    </motion.div>
  );
}
export default AboutUs