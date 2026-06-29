import Hero from './Hero'
import Clients from './Clients'
import Footer from './Footer'
import { Crown } from 'lucide-react';
function Navbar() {
  return (
    <>
      <div className="flex justify-between p-4 bg-[#F6F6F4]">
        <div className="flex gap-7">
            <div className="px-4 py-2"><Crown /></div>
            <div className="text-xl px-4 py-2">Clause</div>
            <div className="flex gap-5 px-4 py-2">
                <div>Solutions</div>
                <div>Customers</div>
                <div>Pricing</div>            
            </div>
        </div>
        <div className="flex gap-5 justify-end">
                <div className="flex gap-5">
                    <button className="bg-[#034538] text-[#89d839] px-4 py-2 rounded">Login</button>
                    <button className="bg-[#FFFFFF] text-[#080808] flex px-4 py-2 rounded items-center">Sign Up</button>
                </div>
        </div>
      </div>
      <div>
        <Hero />
        <Clients />
        <Footer />
      </div>
    </>
  )
}
export default Navbar;
