export default function Header() {
    return (
        <header>
            {<header className="w-full">

                {/* Top Bar */}
                <div className="bg-[#e8e3ef] border-b text-[13px] font-semibold tracking-normal">
                    <div className="max-w-[1800px] mx-auto px-4">

                        <div className="flex flex-wrap items-center justify-between py-4 gap-4">

                            <div className="flex flex-wrap items-center gap-6 text-[14px] font-semibold text-[#7d4296]">

                                <a href="#" className="hover:text-purple-900">
                                    🎓 UNIVERSITY ORDINANCE
                                </a>

                                <a href="#" className="hover:text-purple-900">
                                    🔬 RESEARCH
                                </a>

                                <a href="#" className="hover:text-purple-900">
                                    👥 UGC MANDATORY DISCLOSURES
                                </a>

                                <a href="#" className="hover:text-purple-900">
                                    📝 ONLINE ADMISSION PROCESS
                                </a>

                                <a href="#" className="hover:text-purple-900">
                                    🎓 AICTE SCHOLARSHIP
                                </a>

                            </div>

                            <div className="flex items-center gap-4">

                                <a
                                    href="#"
                                    className="px-6 py-3 rounded-full border border-[#7d4296] text-[#7d4296] font-semibold"
                                >
                                    LNCT CET ↗
                                </a>

                                <a
                                    href="#"
                                    className="px-6 py-3 rounded-full border border-[#7d4296] text-[#7d4296] font-semibold"
                                >
                                    ADMISSIONS OPEN 2026-27 ↗
                                </a>

                            </div>

                        </div>

                    </div>
                </div>  

                {/* Main Navigation */}
                <div className="bg-[#ebe0db]" >

                    <div className="max-w-[1800px] mx-auto px-4">

                        <div className="flex items-center justify-between h-[80px] ">

                            {/* Logo */}

                            <img
                                src="https://cyan-weasel-571767.hostingersite.com/wp-content/uploads/2026/06/Final-LNCTU-Black-Logo-10.webp"
                                alt="LNCT University"
                                className="w-[140px]"
                            />

                            {/* Menu */}

                            <nav className="hidden lg:block">

                                <ul className="flex items-center gap-8   text-[15px] font-semibold tracking-[0.1px]">

                                    <li><a href="#">ABOUT</a></li>

                                    <li><a href="#">ACADEMICS</a></li>

                                    <li><a href="#">MEDICAL COLLEGE</a></li>

                                    <li><a href="#">FACILITIES</a></li>

                                    <li><a href="#">ADMISSIONS</a></li>

                                    <li><a href="#">EXAMINATION</a></li>

                                    <li><a href="#">STUDENT CELL</a></li>

                                    <li><a href="#">LOGIN</a></li>

                                    <li><a href="#">CONTACT</a></li>

                                </ul>

                            </nav>

                            {/* Mobile Menu Button */}

                            <button className="lg:hidden text-3xl">
                                ☰
                            </button>

                        </div>

                    </div>

                </div>

            </header>}
        </header>
    );
}