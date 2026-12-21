import { Link } from 'react-router-dom';
import { companyData } from '../utils/Constant';
import { MapPin } from 'lucide-react';

const Footer = () => {

    return (
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                    <div className="lg:col-span-5">
                        <div className="max-w-md">
                            <div className="mb-5">
                                <Link to={"/"} onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex items-center gap-2 md:gap-3 cursor-pointer select-none active:scale-95 hover:opacity-90 transition-all" title="Return to Home">
                                    <div className="flex items-center gap-4">
                                        <div className="h-16 aspect-square flex items-center justify-center shrink-0">
                                            <img alt="Security Plus Electronics Logo" className="h-full w-full object-cover drop-shadow-[0_0_12px_rgba(255,255,255,0.4)] hover:drop-shadow-white transition-all duration-300" src={companyData.logo} referrerPolicy="no-referrer" />
                                        </div>
                                        <div>
                                            <h2 className="text-lg md:text-xl text-center focus:boder-0 focus:outline-0 font-extrabold text-white uppercase tracking-wider font-sans">
                                                Security Plus
                                            </h2>

                                            <div className="flex items-center gap-2">
                                                <span className="h-px w-8.5 md:w-11 bg-sky-700"></span>
                                                <span className="text-[9px] font-bold text-sky-400 uppercase tracking-[0.2em] font-sans">
                                                    CCTV Mall
                                                </span>
                                                <span className="h-px w-8.5 md:w-11 bg-sky-700"></span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </div>


                            {/* Description */}
                            <p className="text-sm text-slate-300 leading-6 font-sans max-w-lg">
                                Central India's premier destination for enterprise-grade
                                security systems, advanced surveillance optics, and
                                technology infrastructure.
                            </p>


                            {/* Location */}
                            <div className="inline-flex gap-2 mt-6">

                                <div className="h-11 aspect-square flex items-center justify-center rounded-lg bg-sky-700/10 border border-sky-500/20 ">
                                    <MapPin className="rounded-full text-sky-300" />
                                </div>

                                <span className="text-[12px] font-semibold text-slate-300 tracking-wide font-sans">
                                    {companyData?.address?.landmark}, {companyData?.address?.street}, {companyData?.address?.city}, {companyData?.address?.state}, (Pin Code - {companyData?.address?.pin})
                                </span>

                            </div>

                        </div>

                    </div>

                    {/* 
                    =========================================================
                NAVIGATION
            ========================================================= */}
                    <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">

                        {/* Solutions */}
                        <div>

                            <h3 className="text-[10px] font-bold text-sky-300 uppercase tracking-widest font-sans mb-5">
                                Solutions
                            </h3>

                            <div className="flex flex-col gap-3">

                                <Link to={"/products"} onClick={() => {
                                    window.scrollTo({
                                        top: 0,
                                        behavior: "smooth"
                                    });
                                }}
                                    className="group flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors font-sans"
                                >
                                    <span className="w-0 group-hover:w-2 h-px bg-sky-400 transition-all duration-200"></span>
                                    Surveillance Systems
                                </Link>
                                <Link to={"/products"} onClick={() => {
                                    window.scrollTo({
                                        top: 0,
                                        behavior: "smooth"
                                    });
                                }}
                                    className="group flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors font-sans"
                                >
                                    <span className="w-0 group-hover:w-2 h-px bg-sky-400 transition-all duration-200"></span>
                                    Home/ Office Automation
                                </Link>
                                <Link to={"/products"} onClick={() => {
                                    window.scrollTo({
                                        top: 0,
                                        behavior: "smooth"
                                    });
                                }}
                                    className="group flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors font-sans"
                                >
                                    <span className="w-0 group-hover:w-2 h-px bg-sky-400 transition-all duration-200"></span>
                                    Access Control Systems
                                </Link>
                                <Link to={"/products"} onClick={() => {
                                    window.scrollTo({
                                        top: 0,
                                        behavior: "smooth"
                                    });
                                }}
                                    className="group flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors font-sans"
                                >
                                    <span className="w-0 group-hover:w-2 h-px bg-sky-400 transition-all duration-200"></span>
                                    Biometric Locking
                                </Link>
                            </div>

                        </div>

                        {/* Company */}
                        <div>

                            <h3 className="text-[10px] font-bold text-sky-300 uppercase tracking-widest font-sans mb-5">
                                Company
                            </h3>

                            <div className="flex flex-col gap-3">

                                <Link
                                    to="/about-us"
                                    onClick={() => {
                                        window.scrollTo({
                                            top: 0,
                                            behavior: "smooth"
                                        });
                                    }}
                                    className="group flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer font-sans"
                                >
                                    <span className="w-0 group-hover:w-2 h-px bg-sky-400 transition-all duration-200"></span>
                                    About Us
                                </Link>

                                <Link
                                    to="/gallery"
                                    onClick={() => {
                                        window.scrollTo({
                                            top: 0,
                                            behavior: "smooth"
                                        });
                                    }}
                                    className="group flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer font-sans"
                                >
                                    <span className="w-0 group-hover:w-2 h-px bg-sky-400 transition-all duration-200"></span>
                                    Gallery
                                </Link>

                                <Link
                                    to="/career"
                                    onClick={() => {
                                        window.scrollTo({
                                            top: 0,
                                            behavior: "smooth"
                                        });
                                    }}
                                    className="group flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer font-sans"
                                >
                                    <span className="w-0 group-hover:w-2 h-px bg-sky-400 transition-all duration-200"></span>
                                    Careers
                                </Link>

                                <Link
                                    to="/articles"
                                    onClick={() => {
                                        window.scrollTo({
                                            top: 0,
                                            behavior: "smooth"
                                        });
                                    }}
                                    className="group flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer font-sans"
                                >
                                    <span className="w-0 group-hover:w-2 h-px bg-sky-400 transition-all duration-200"></span>
                                    Safety Blog
                                </Link>

                            </div>

                        </div>


                        {/* Legal */}
                        <div>

                            <h3 className="text-[10px] font-bold text-sky-300 uppercase tracking-widest font-sans mb-5">
                                Legal
                            </h3>

                            <div className="flex flex-col gap-3">

                                <Link
                                    to="/termandcondition"
                                    onClick={() => {
                                        window.scrollTo(0, 0);
                                    }}
                                    className="group flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors font-sans"
                                >
                                    <span className="w-0 group-hover:w-2 h-px bg-sky-400 transition-all duration-200"></span>
                                    Terms of Service
                                </Link>

                                <Link
                                    to={"#"}
                                    className="group flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors font-sans"
                                >
                                    <span className="w-0 group-hover:w-2 h-px bg-sky-400 transition-all duration-200"></span>
                                    SLA Agreements
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>


                {/* =========================================================
            DIVIDER
        ========================================================= */}
                <div className="mt-12 border-t border-slate-800"></div>


                {/* =========================================================
            BOTTOM BAR
        ========================================================= */}
                <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

                    {/* Copyright */}
                    <p
                        className="text-center md:text-left text-[9px] text-slate-300 hover:text-slate-500 transition-colors select-none font-sans"
                    >
                        © 2026{" "} Security Plus Electronics | CCTV Mall. ALL RIGHTS RESERVED.
                    </p>


                    {/* Status */}
                    <div className="flex items-center gap-3">

                        <div className="flex items-center gap-2">

                            <span className="relative flex h-2 w-2">

                                <span className="absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-50 animate-ping"></span>

                                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-700"></span>

                            </span>

                            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest font-sans">
                                System Online
                            </span>

                        </div>

                        <span className="text-slate-400">|</span>

                        <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest font-sans">
                            Powered by System Integrity
                        </span>

                    </div>

                </div>

            </div>

        </footer>
    )
}

export default Footer