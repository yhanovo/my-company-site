export default function SoftwareCompanyWebsite() {
  const products = [
    {
      name: 'Sketch',
      desc: 'Professional UI/UX design workflows for digital teams and creators.'
    },
    {
      name: 'SketchUp',
      desc: 'Advanced 3D modeling tools for architecture and visualization.'
    },
    {
      name: 'Corel VideoStudio',
      desc: 'Creative video editing software for creators and businesses.'
    },
    {
      name: 'Final Cut Pro',
      desc: 'High-performance video production software for professionals.'
    },
    {
      name: 'CleanMyMac',
      desc: 'Optimize and maintain macOS performance with intelligent tools.'
    },
    {
      name: 'Autodesk',
      desc: 'Industry-leading engineering and design software solutions.'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="px-6 py-24 text-center bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Professional Creative Software Solutions
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Empowering creators, designers, architects, and video professionals with trusted software products and enterprise solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
              Explore Products
            </button>

            <button className="border border-gray-500 px-8 py-4 rounded-2xl hover:bg-gray-900 transition">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Trusted Software Distribution Partner
            </h2>

            <p className="text-gray-300 text-lg leading-8 mb-6">
              We provide premium software solutions for creative professionals, digital agencies, architects, filmmakers, and enterprise teams worldwide.
            </p>

            <p className="text-gray-400 leading-8">
              Our mission is to simplify access to powerful productivity and creative applications while delivering professional support and secure licensing services.
            </p>
          </div>

          <div className="bg-gray-900 rounded-3xl p-10 border border-gray-800">
            <div className="grid grid-cols-2 gap-6 text-center">
              <div>
                <h3 className="text-4xl font-bold">10K+</h3>
                <p className="text-gray-400 mt-2">Clients</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold">50+</h3>
                <p className="text-gray-400 mt-2">Countries</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold">24/7</h3>
                <p className="text-gray-400 mt-2">Support</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold">99%</h3>
                <p className="text-gray-400 mt-2">Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="px-6 py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              Featured Software Products
            </h2>

            <p className="text-gray-400 text-lg">
              Industry-leading creative and productivity applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-3xl p-8 hover:border-gray-600 transition"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {product.name}
                </h3>

                <p className="text-gray-400 leading-7 mb-6">
                  {product.desc}
                </p>

                <button className="bg-white text-black px-5 py-3 rounded-xl font-medium hover:scale-105 transition">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            Why Choose Us
          </h2>

          <p className="text-gray-400 text-lg">
            Reliable software delivery with enterprise-level support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-900 p-8 rounded-3xl border border-gray-800">
            <h3 className="text-2xl font-semibold mb-4">Secure Licensing</h3>
            <p className="text-gray-400 leading-7">
              Authentic software licenses with trusted activation and long-term reliability.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-3xl border border-gray-800">
            <h3 className="text-2xl font-semibold mb-4">Enterprise Support</h3>
            <p className="text-gray-400 leading-7">
              Dedicated support team helping businesses deploy and manage creative software efficiently.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-3xl border border-gray-800">
            <h3 className="text-2xl font-semibold mb-4">Global Delivery</h3>
            <p className="text-gray-400 leading-7">
              Fast and secure digital software delivery for clients around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 py-24 bg-gradient-to-t from-gray-900 to-black text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold mb-6">
            Ready to Grow Your Creative Business?
          </h2>

          <p className="text-gray-300 text-xl mb-10">
            Contact our team today to explore professional software solutions tailored for your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
              Get Started
            </button>

            <button className="border border-gray-500 px-8 py-4 rounded-2xl hover:bg-gray-900 transition">
              Email Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-8 text-center text-gray-500">
        <p>
          © 2026 Creative Software Solutions. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
