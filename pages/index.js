import Link from "next/link";

export default function Home() {
  const profiles = [
    { slug: "saksham-arora", name: "Saksham Arora", details: "Male | 25 | He/Him", img: "/avatars/avatar1.png", height: 450 },
    { slug: "rohit-sharma", name: "Rohit Sharma", details: "Male | 28 | He/Him", img: "/avatars/avatar2.jpg", height: 437 },
    { slug: "priya-singh", name: "Priya Singh", details: "Female | 24 | She/Her", img: "/avatars/avatar3.jpg", height: 437 },
    { slug: "aman-gupta", name: "Aman Gupta", details: "Male | 30 | He/Him", img: "/avatars/avatar4.jpg", height: 450 },
    { slug: "neha-verma", name: "Neha Verma", details: "Female | 26 | She/Her", img: "/avatars/avatar5.jpg", height: 437 },
    { slug: "rahul-kumar", name: "Rahul Kumar", details: "Male | 27 | He/Him", img: "/avatars/avatar6.jpg", height: 437 },
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* Top Logo Bar */}
      <div className="w-full h-[139px] flex items-center justify-between px-[100px] bg-white">
        <img src="/logos/logo1.png" alt="TAPMI" className="w-[247px] h-[64px] object-contain" />
        <div className="flex items-center gap-[40px]">
          <img src="/logos/logo2.png" alt="PRME" className="w-[97px] h-[40px] object-contain" />
          <img src="/logos/logo3.png" alt="AACSB" className="w-[121px] h-[41px] object-contain" />
        </div>
      </div>

      {/* Profile Cards */}
      <div className="mt-[70px] mb-[60px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-[60px] gap-y-[60px] justify-items-center">
        {profiles.map((profile, index) => (
          <Link key={index} href={`/profile/${profile.slug}`} className="group">
            <div
              className="relative w-[400px] bg-[#F7F6F5] rounded-[20px] cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
              style={{ height: `${profile.height}px` }}
            >
              {/* Orange Top Section */}
              <div className="absolute w-[400px] h-[225px] top-[-26px] left-0 bg-[#F6893C] rounded-t-[20px]"></div>

              {/* Profile Image */}
              <img
                src={profile.img}
                alt={profile.name}
                className="w-[168.88px] h-[179.68px] rounded-full border-4 border-white absolute top-[109px] left-1/2 transform -translate-x-1/2 object-cover"
              />

              {/* Name & Details */}
              <div className="absolute top-[320px] w-full text-center">
                <h2 className="text-[32px] font-bold text-[#1D1D1F]">{profile.name}</h2>
                <p className="text-[15px] text-[#1D1D1F] opacity-90">{profile.details}</p>
              </div>

              {/* Download Resume Button */}
              <div className="absolute bottom-[9px] w-full flex justify-center">
                <span className="border border-white text-white px-6 py-2 rounded-full text-[16px] font-bold bg-transparent group-hover:bg-white group-hover:text-[#1D1D1F] transition">
                  Download My Resume
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
