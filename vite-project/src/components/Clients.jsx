import { Package, SquareSquare, RotateCw, Globe } from "lucide-react";

function Clients() {
  return (
    <div className="bg-[#F6F6F4] px-20 py-16">
      <div className="flex items-center justify-between text-gray-500">

        {/* Left Text */}
        <div className="text-[#034538] font-semibold text-2xl leading-tight">
          <h2>
            More than 100+ <br />
            companies partner
          </h2>
        </div>

        {/* Companies */}
        <div className="flex items-center gap-16 text-2xl">

          <div>HubSpot</div>

          <div className="flex items-center gap-2">
            <Package size={24} />
            <span>Dropbox</span>
          </div>

          <div className="flex items-center gap-2">
            <SquareSquare size={24} />
            <span>Square</span>
          </div>

          <div className="flex items-center gap-2">
            <Globe size={24} />
            <span>INTERCOM</span>
          </div>

          <div className="flex items-center gap-2">
            <RotateCw size={24} />
            <span>Grammarly</span>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Clients;