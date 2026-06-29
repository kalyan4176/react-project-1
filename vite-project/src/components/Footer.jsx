function Footer() {
  return (
    <>
      <div className="w-full">
        <div className="bg-[#244543] text-white px-20 py-16 flex justify-between items-center">
          <div className="max-w-lg">
            <h1 className="text-5xl font-semibold leading-tight">
              Discover full scale of
              <br />
              Clause capabilities
            </h1>
          </div>

          <div className="flex gap-5">
            <button className="bg-white text-[#244543] px-8 py-4 rounded-2xl font-semibold">
              Get a Demo
            </button>

            <button className="bg-[#D8F14A] text-[#244543] px-8 py-4 rounded-2xl font-semibold">
              Start for Free
            </button>
          </div>
        </div>

        <div className="bg-[#071B1A] text-white px-20 py-16">
            <div className="text-xl flex justify-center gap-50">
                <div className="leading-loose">
                    <p>Clause</p>
                    <p>hello@clause.com</p>
                    <p>+23456789234</p>
                </div>
                <div className="leading-loose">
                    <p>Solution</p>
                    <p>Why Cequence</p>
                    <p>Features</p>
                    <p>Open AI</p>
                    <p>Technology</p>
                    <p>Security</p>
                </div>
                <div className="leading-loose">
                    <p>Customers</p>
                    <p>Procurement</p>
                    <p>Sales</p>
                    <p>Legal</p>
                    <p>Medium</p>
                    <p>Enterprise</p>
                </div>
                <div className="leading-loose">
                    <p>Resources</p>
                    <p>Pricing</p>
                    <p>Contact sales</p>
                    <p>Changelog</p>
                    <p>Blog</p>
                </div>
            </div>
        </div>
      </div>
    </>
  );
}

export default Footer;