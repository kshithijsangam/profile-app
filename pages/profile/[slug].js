import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import profiles from "../../data/profiles";

export default function ProfilePage() {
  const router = useRouter();
  const { slug } = router.query;
  const profile = profiles[slug];

  // Hooks must always run before any conditional return
  const [activeTab, setActiveTab] = useState("Case Studies");
  const [currentIndex, setCurrentIndex] = useState(0);

  const items = [
    { title: "ONDC Case Study", img: "/project/project1.jpg" },
    { title: "Jal Jeevan Mission Case Study", img: "/project/project2.jpg" },
    { title: "FinEasy Case Study", img: "/project/project3.jpg" },
    { title: "Extra Case Study", img: "/project/project1.jpg" },
    { title: "Another Case Study", img: "/project/project2.jpg" },
  ];

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const visibleItems = [
    items[currentIndex],
    items[(currentIndex + 1) % items.length],
    items[(currentIndex + 2) % items.length],
  ];

  // If profile not ready yet
  if (!profile) {
    return <div className="p-10 text-center text-gray-500">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Top Logo Bar */}
      <div className="w-full h-[139px] flex items-center justify-between px-[100px] bg-white">
        <img
          src="/logos/logo1.png"
          alt="TAPMI"
          className="w-[247px] h-[64px] object-contain"
        />
        <div className="flex items-center gap-[40px]">
          <img
            src="/logos/logo2.png"
            alt="PRME"
            className="w-[97px] h-[40px] object-contain"
          />
          <img
            src="/logos/logo3.png"
            alt="AACSB"
            className="w-[121px] h-[41px] object-contain"
          />
        </div>
      </div>

      {/* Hero Section */}
      <div
        className="relative w-full h-[315px] rounded-b-[28px] flex flex-col justify-end"
        style={{
          backgroundImage: `url('/mask.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Back Button */}
        <div className="px-6 pt-6">
          <button
            onClick={() => router.push("/")}
            className="absolute top-4 left-6 bg-white text-[#F58232] px-4 py-2 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            ← Back
          </button>
        </div>

        {/* Bottom Row */}
        <div className="max-w-6xl mx-auto w-full flex items-center justify-between px-6 pb-6">
          <div className="flex items-center gap-6 text-white">
            <div>📧 {profile.email}</div>
            <div>📞 {profile.phone}</div>
          </div>

          <a
            href={profile.resume}
            className="bg-transparent border border-white rounded-full px-6 py-2 flex items-center gap-2 hover:bg-white hover:text-orange-500 transition"
            download
          >
            <img
              src="/Group 100.png"
              alt="Download Icon"
              className="w-[18px] h-[18px]"
            />
            <span className="text-white">Download My Resume</span>
          </a>
        </div>

        {/* Profile Picture */}
        <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-156px]">
          <img
            src="/Ellipse 9.png"
            alt="Half Circle"
            className="absolute -top-[20px] left-1/2 transform -translate-x-1/2 w-[300px] h-auto z-0"
          />
          <div className="w-[312px] h-[312px] rounded-full border-[5px] border-white overflow-hidden shadow-lg relative z-10">
            <img
              src={profile.img}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Name & Details */}
      <div className="mt-[190px] text-center">
        <h1 className="text-[32px] font-bold">{profile.name}</h1>
        <p className="text-[18px] text-gray-700">{profile.details}</p>
        <button
          onClick={() => window.open(profile.videoUrl, "_blank")}
          className="mt-4 inline-flex items-center gap-2 bg-[#F58232] text-white font-semibold px-6 py-2 rounded-full hover:bg-orange-600 transition"
        >
          <img src="/icons/play.png" alt="Play" className="w-5 h-5" />
          Watch my Visual Resume Now
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap justify-center gap-4 px-4">
        {[
          "Core Skills & Technical Proficiencies",
          "Professional Journey & Internship Roles",
          "Case Insights & Key Projects",
          "Learning & Academic Milestones",
          "Endorsements from Mentors & Peers",
        ].map((tab, index) => (
          <button
            key={index}
            className="px-5 py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Description */}
      <div
        className="mx-auto text-center px-6"
        style={{
          maxWidth: "1240px",
          fontFamily: "'Helvetica Neue', sans-serif",
          fontWeight: 400,
          fontSize: "24px",
          lineHeight: "33px",
          letterSpacing: "0.196px",
          color: "#6E6E73",
        }}
      >
        {profile.description.split("\n").map((para, i) => (
          <p key={i} style={{ marginBottom: "20px" }}>
            {para}
          </p>
        ))}
      </div>

      {/* Skills */}
      <div className="mt-12 flex flex-wrap justify-center gap-12 px-4">
        {Array.from({ length: 8 }, (_, i) => (
          <img
            key={i}
            src={`/icons/ps${i + 1}.png`}
            alt={`Skill ${i + 1}`}
            className="w-[64px] h-auto opacity-80 hover:opacity-100 transition"
          />
        ))}
      </div>

      {/* Carousel */}
      <div className="max-w-[1429px] mx-auto px-6 py-12 relative">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-bold text-[48px] leading-[60px]">
            Case Insights & Key Projects
          </h2>
          <div className="flex border border-[#E8E8ED] rounded-full overflow-hidden">
            {["Case Studies", "Projects"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 font-bold text-[16px] ${
                  activeTab === tab
                    ? "bg-[#E8E8ED] text-[#666668]"
                    : "bg-transparent text-[#666668]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {visibleItems.map((p, i) => (
              <div
                key={i}
                className="rounded-[20px] overflow-hidden border-2 border-[#F7F6F5] shadow-sm"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-[317px] object-cover"
                />
                <div className="py-4 px-2 font-bold text-[26.9px]">
                  {p.title}
                </div>
              </div>
            ))}
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 right-0 flex flex-col gap-3">
            <button
              onClick={prevSlide}
              className="w-[36px] h-[36px] bg-[#E8E8ED] rounded-full flex items-center justify-center hover:opacity-80"
            >
              ←
            </button>
            <button
              onClick={nextSlide}
              className="w-[36px] h-[36px] bg-[#E8E8ED] rounded-full flex items-center justify-center hover:opacity-80"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Visual Resume */}
      <div className="max-w-[1254px] mx-auto px-6 py-12">
        <h2 className="mb-8 text-center font-bold text-[48px] leading-[60px]">
          Visual Resume
        </h2>
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: "28px",
            overflow: "hidden",
            width: "100%",
            height: "676px",
          }}
        >
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/dUfsHMFGocI?autoplay=1&mute=1&rel=0&modestbranding=1"
            title="Visual Resume Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      {/* Footer */}
     {/* Footer */}
<div className="bg-[#F7F6F5] pt-12 pb-6 mt-16 relative">
  <div className="flex flex-col items-center relative">
    <img
      src="/Mask.png"
      alt="Footer Mask"
      className="w-[1254px] h-[254px] object-cover rounded-[28px]"
    />
    <h2
      className="absolute"
      style={{
        fontFamily: 'Helvetica Now Display',
        fontStyle: 'normal',
        fontWeight: 700,
        fontSize: '48px',
        lineHeight: '60px',
        letterSpacing: '-0.28px',
        textAlign: 'center',
        color: '#FFFFFF',
        top: '80px',
      }}
    >
      Connect with {profile.name}
    </h2>
    <a
      href={profile.resume}
      download
      className="absolute flex items-center justify-center gap-3 bg-white font-bold text-[#F58232]"
      style={{
        width: '239px',
        height: '48px',
        top: '170px',
        borderRadius: '23.8267px',
      }}
    >
      <img
        src="/icons/download.png"
        alt="Download Icon"
        className="w-[28px] h-[23px]"
      />
      Download My Resume
    </a>
  </div>

  <div className="mt-[120px] flex flex-col md:flex-row justify-between items-center px-8">
    <div className="flex flex-row gap-6 text-gray-700">
      <span>📧 {profile.email}</span>
      <span>📞 {profile.phone}</span>
    </div>
    <div className="flex gap-6 mt-4 md:mt-0">
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-700 hover:text-orange-500"
      >
        GitHub
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-700 hover:text-orange-500"
      >
        LinkedIn
      </a>
    </div>
  </div>

  <div className="border-t border-gray-300 mt-6 pt-4 text-center text-gray-500 text-sm">
    © {new Date().getFullYear()} Kshithij Sangam
  </div>
</div>

    </div>
  );
}
