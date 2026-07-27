"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Search, ArrowRight, Zap, Factory, Battery, Wrench, Monitor, Shield, Cpu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("")

  const products = [
    {
      id: 1,
      name: "Transformers",
      description: "Distribution Transformers, Power Transformers, Isolation Transformers, Dry Type Transformers, Oil Cooled Transformers",
      icon: <Zap className="w-12 h-12" />,
      category: "Power Systems",
      slug: "transformers",
    },
    {
      id: 2,
      name: "Servo Controlled Stabilizer",
      description: "Precision voltage control stabilizers for industrial and commercial applications",
      icon: <Shield className="w-12 h-12" />,
      category: "Power Systems",
      slug: "servo-stabilizers",
    },
    {
      id: 3,
      name: "Constant Voltage Transformers",
      description: "CVT for stable voltage output and protection against voltage fluctuations",
      icon: <Zap className="w-12 h-12" />,
      category: "Power Systems",
      slug: "cvt",
    },
    {
      id: 4,
      name: "Rectifiers",
      description: "Industrial rectifiers for DC power supply applications",
      icon: <Cpu className="w-12 h-12" />,
      category: "Power Systems",
      slug: "rectifiers",
    },
    {
      id: 5,
      name: "Battery Chargers",
      description: "SCR Battery Chargers, Simplified Battery Chargers for industrial use",
      icon: <Battery className="w-12 h-12" />,
      category: "Power Systems",
      slug: "battery-chargers",
    },
    {
      id: 6,
      name: "Offline UPS",
      description: "Standby UPS systems for backup power protection",
      icon: <Shield className="w-12 h-12" />,
      category: "Power Systems",
      slug: "offline-ups",
    },
    {
      id: 7,
      name: "Online UPS",
      description: "Double-conversion online UPS for critical power applications",
      icon: <Shield className="w-12 h-12" />,
      category: "Power Systems",
      slug: "online-ups",
    },
    {
      id: 8,
      name: "Inverters",
      description: "Power inverters for DC to AC conversion",
      icon: <Zap className="w-12 h-12" />,
      category: "Power Systems",
      slug: "inverters",
    },
    {
      id: 9,
      name: "DC Power Supplies",
      description: "DC Regulated Power Supplies for industrial applications",
      icon: <Cpu className="w-12 h-12" />,
      category: "Power Systems",
      slug: "dc-power-supplies",
    },
    {
      id: 10,
      name: "Panel Boards",
      description: "Distribution panel boards for electrical distribution",
      icon: <Factory className="w-12 h-12" />,
      category: "Control Systems",
      slug: "panel-boards",
    },
    {
      id: 11,
      name: "MS Boxes",
      description: "Mild Steel boxes for electrical enclosures",
      icon: <Wrench className="w-12 h-12" />,
      category: "Control Systems",
      slug: "ms-boxes",
    },
    {
      id: 12,
      name: "Driver Desk",
      description: "DEMU Driver Desk for railway applications",
      icon: <Monitor className="w-12 h-12" />,
      category: "Railway",
      slug: "driver-desk",
    },
    {
      id: 13,
      name: "Phantom Loading Panel",
      description: "Testing panels for electrical equipment testing",
      icon: <Monitor className="w-12 h-12" />,
      category: "Testing",
      slug: "phantom-loading-panel",
    },
    {
      id: 14,
      name: "Mirror Light",
      description: "Gang Way Light Fitting, Night Light Fitting for railway applications",
      icon: <Zap className="w-12 h-12" />,
      category: "Railway",
      slug: "mirror-light",
    },
    {
      id: 15,
      name: "Switch Board Cabinet",
      description: "Change-Over Switch Boxes and switchboard cabinets",
      icon: <Factory className="w-12 h-12" />,
      category: "Control Systems",
      slug: "switch-board-cabinet",
    },
    {
      id: 16,
      name: "Annunciator",
      description: "Alarm annunciators for industrial monitoring systems",
      icon: <Monitor className="w-12 h-12" />,
      category: "Control Systems",
      slug: "annunciator",
    },
    {
      id: 17,
      name: "Railway Electrical Panels",
      description: "Specialized electrical panels for railway applications",
      icon: <Factory className="w-12 h-12" />,
      category: "Railway",
      slug: "railway-panels",
    },
    {
      id: 18,
      name: "Industrial Control Panels",
      description: "MLT Panels, RTDC Power Panels, Control System Panels",
      icon: <Factory className="w-12 h-12" />,
      category: "Control Systems",
      slug: "industrial-control-panels",
    },
    {
      id: 19,
      name: "Auto Transformers",
      description: "Auto transformers for voltage transformation",
      icon: <Zap className="w-12 h-12" />,
      category: "Power Systems",
      slug: "auto-transformers",
    },
    {
      id: 20,
      name: "Additional Smoothing Reactor",
      description: "Smoothing reactors for power quality improvement",
      icon: <Zap className="w-12 h-12" />,
      category: "Power Systems",
      slug: "smoothing-reactor",
    },
  ]

  const categories = ["All", "Power Systems", "Control Systems", "Railway", "Testing"]
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Products</h1>
            <p className="text-xl md:text-2xl opacity-90">
              Comprehensive range of industrial electrical solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-primary text-white" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-primary/20">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                      {product.icon}
                    </div>
                    <CardTitle className="text-xl">{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {product.category}
                      </span>
                      <Button variant="ghost" size="sm" className="text-primary">
                        View Details
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">No products found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-secondary to-secondary/90 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Need Custom Solutions?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              We specialize in custom-designed electrical solutions tailored to your specific requirements
            </p>
            <Button size="lg" className="bg-white text-secondary hover:bg-gray-100">
              Request Custom Quote
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Products
