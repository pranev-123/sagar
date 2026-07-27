import React from "react"
import Link from "next/link"
import { Facebook, Twitter, Linkedin, Youtube, Mail, Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Plant & Machinery", href: "/plant" },
    { name: "Gallery", href: "/gallery" },
    { name: "Clients", href: "/clients" },
    { name: "Contact", href: "/contact" },
  ]

  const products = [
    { name: "Transformers", href: "/products/transformers" },
    { name: "Servo Stabilizers", href: "/products/servo-stabilizers" },
    { name: "Control Panels", href: "/products/control-panels" },
    { name: "UPS Systems", href: "/products/ups-systems" },
    { name: "Battery Chargers", href: "/products/battery-chargers" },
    { name: "Railway Equipment", href: "/products/railway-equipment" },
  ]

  const contactInfo = [
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Office Address",
      content: "Block No. 2, Shed No. 3, SIDCO Electronic Complex, Guindy, Chennai – 600032, Tamil Nadu, India",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: "Phone",
      content: "+91 9840107644 | +91 9840324298",
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: "Email",
      content: "selvapothiraj@gmail.com",
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Working Hours",
      content: "Mon - Sat: 9:00 AM - 6:00 PM",
    },
  ]

  return (
    <footer className="bg-primary text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-xl">R</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Ramyaa Electro Gear</h3>
                <p className="text-sm text-gray-300">Pvt. Ltd.</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Leading manufacturer of industrial electrical equipment with 25+ years of excellence. 
              Powering industries with precision engineering and innovative solutions.
            </p>
            <div className="flex space-x-4">
              <Button variant="outline" size="icon" className="border-white/30 text-white hover:bg-white hover:text-primary">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="border-white/30 text-white hover:bg-white hover:text-primary">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="border-white/30 text-white hover:bg-white hover:text-primary">
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="border-white/30 text-white hover:bg-white hover:text-primary">
                <Youtube className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Products</h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product.name}>
                  <Link
                    href={product.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="text-accent mt-1">{item.icon}</div>
                  <div>
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="text-gray-300 text-xs mt-1">{item.content}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-300">
              © {currentYear} Ramyaa Electro Gear Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy-policy" className="text-gray-300 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-300 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap" className="text-gray-300 hover:text-white transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
