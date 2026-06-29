import { Zap } from "lucide-react";

function Hero() {
  return (
    <>
      <div className="bg-[#F6F6F4] min-h-screen flex flex-col justify-center items-center gap-8 px-6">

        {/* Tag */}
        <div className="bg-white px-5 py-2 rounded-full flex items-center gap-2 shadow-sm">
          <Zap size={16} />
          <p className="font-medium">CREATE FOR FAST</p>
        </div>

        {/* Heading */}
        <div className="max-w-5xl text-center">
          <h1 className="text-7xl font-bold text-[#034538] leading-tight">
            One tool to manage <br />
            contracts and your team
          </h1>
        </div>

        {/* Paragraph */}
        <div className="max-w-3xl text-center text-gray-600 text-xl leading-relaxed">
          <p>
            Clause helps legal teams work faster, smarter and more efficiently,
            delivering visibility and data-driven insights to mitigate risk and
            ensure compliance.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-5">
          <button className="bg-[#034538] text-[#D9F548] px-10 py-4 rounded-2xl font-semibold">
            Start for Free
          </button>

          <button className="bg-white text-[#080808] px-10 py-4 rounded-2xl shadow-sm font-semibold">
            Get a Demo
          </button>
        </div>
      </div>
    </>
  );
}

export default Hero;