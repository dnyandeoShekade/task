import React from 'react';

const Footer = () => {
  const footerSections = [
    {
      title: "Buy",
      links: [
        { label: "Buy", href: "#" },
        { label: "Exclusives", href: "#" }
      ]
    },
    {
      title: "Sell",
      links: [
        { label: "Request an offer", href: "#" },
        { label: "Reviews", href: "#" },
        { label: "Customer stories", href: "#" }
      ]
    },
    {
      title: "Agents",
      links: [
        { label: "Make an offer", href: "#" },
        { label: "Request an offer", href: "#" }
      ]
    },
    {
      title: "About",
      links: [
        { label: "Company", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "#" },
        { label: "Investors", href: "#" }
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-r from-gray-100 to-gray-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left Section - Newsletter & Contact */}
          <div className="lg:col-span-2">
            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2D2D2D] mb-6 leading-tight">
              The better way to<br />buy and sell
            </h2>

            {/* Newsletter Signup */}
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-3">
                Sign up to get the latest from Heavenly
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  className="flex-1 px-4 py-2.5 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8B1538] focus:border-transparent text-sm bg-white"
                />
                <button className="px-6 py-2.5 bg-[#8B1538] text-white rounded-full font-medium text-sm hover:bg-[#6B0F2A] transition-colors">
                  Sign up
                </button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">Call Us :</p>
                <p className="text-lg font-bold text-[#2D2D2D]">888-457-5478</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Email Us :</p>
                <p className="text-base font-semibold text-[#2D2D2D]">hallo@musemind.agency</p>
              </div>
            </div>
          </div>

          {/* Right Section - Footer Links */}
          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-8">
            {footerSections.map((section, index) => (
              <div key={index}>
                <h3 className="text-base font-bold text-[#2D2D2D] mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2.5">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="text-sm text-gray-600 hover:text-[#8B1538] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
