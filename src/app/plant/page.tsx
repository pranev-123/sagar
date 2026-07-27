"use client"

import React from "react"
import { motion } from "framer-motion"
import { Factory, Settings, Wrench, Zap, Cpu, Shield, Truck, HardHat } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const Plant = () => {
  const machinery = [
    {
      id: 1,
      name: "Laser Cutting Machine",
      description: "High-precision laser cutting for sheet metal fabrication with CNC control",
      icon: <Settings className="w-12 h-12" />,
      category: "Fabrication",
      specs: ["CNC Controlled", "High Precision", "Various Materials"],
    },
    {
      id: 2,
      name: "CNC Machine",
      description: "Computer Numerical Control machines for precision manufacturing",
      icon: <Cpu className="w-12 h-12" />,
      category: "Machining",
      specs: ["Multi-axis", "Automated", "High Speed"],
    },
    {
      id: 3,
      name: "Press Brake",
      description: "Hydraulic press brake for sheet metal bending and forming",
      icon: <Factory className="w-12 h-12" />,
      category: "Fabrication",
      specs: ["Hydraulic", "CNC Backgauge", "High Capacity"],
    },
    {
      id: 4,
      name: "Sheet Metal Fabrication",
      description: "Complete sheet metal fabrication facility for enclosures and panels",
      icon: <Wrench className="w-12 h-12" />,
      category: "Fabrication",
      specs: ["Shearing", "Punching", "Bending"],
    },
    {
      id: 5,
      name: "Industrial Welding",
      description: "TIG, MIG, and Arc welding equipment for precision welding",
      icon: <Zap className="w-12 h-12" />,
      category: "Welding",
      specs: ["TIG/MIG", "Spot Welding", "Robotic"],
    },
    {
      id: 6,
      name: "Coil Winding",
      description: "Automatic coil winding machines for transformer manufacturing",
      icon: <Cpu className="w-12 h-12" />,
      category: "Assembly",
      specs: ["Automatic", "Precision", "Various Gauges"],
    },
    {
      id: 7,
      name: "Transformer Manufacturing",
      description: "Complete transformer assembly and testing facility",
      icon: <Factory className="w-12 h-12" />,
      category: "Assembly",
      specs: ["Dry Type", "Oil Cooled", "Custom Design"],
    },
    {
      id: 8,
      name: "Assembly Shop",
      description: "Modern assembly shop for control panels and electrical equipment",
      icon: <HardHat className="w-12 h-12" />,
      category: "Assembly",
      specs: ["Clean Environment", "Test Equipment", "Quality Control"],
    },
    {
      id: 9,
      name: "Panel Manufacturing",
      description: "Dedicated panel manufacturing with automated processes",
      icon: <Settings className="w-12 h-12" />,
      category: "Assembly",
      specs: ["Automated", "Quality Assured", "Custom Panels"],
    },
    {
      id: 10,
      name: "Testing Laboratory",
      description: "In-house testing laboratory for quality assurance",
      icon: <Shield className="w-12 h-12" />,
      category: "Testing",
      specs: ["Voltage Testing", "Load Testing", "Calibration"],
    },
    {
      id: 11,
      name: "Fabrication Unit",
      description: "Complete fabrication unit for custom metal work",
      icon: <Wrench className="w-12 h-12" />,
      category: "Fabrication",
      specs: ["Custom Design", "Precision Work", "Quick Turnaround"],
    },
    {
      id: 12,
      name: "Quality Inspection",
      description: "Rigorous quality inspection at every stage",
      icon: <Shield className="w-12 h-12" />,
      category: "Quality",
      specs: ["Multi-stage", "Documentation", "Certified"],
    },
    {
      id: 13,
      name: "Power Testing",
      description: "High voltage and load testing capabilities",
      icon: <Zap className="w-12 h-12" />,
      category: "Testing",
      specs: ["High Voltage", "Load Banks", "Safety Certified"],
    },
    {
      id: 14,
      name: "Oil Processing",
      description: "Transformer oil processing and filtration plant",
      icon: <Factory className="w-12 h-12" />,
      category: "Processing",
      specs: ["Filtration", "Testing", "Quality Assured"],
    },
    {
      id: 15,
      name: "Industrial Workshop",
      description: "Fully equipped industrial workshop for all manufacturing needs",
      icon: <HardHat className="w-12 h-12" />,
      category: "General",
      specs: ["Complete Setup", "Skilled Staff", "Modern Equipment"],
    },
  ]

  const categories = ["All", "Fabrication", "Machining", "Welding", "Assembly", "Testing", "Quality", "Processing", "General"]
  const [selectedCategory, setSelectedCategory] = React.useState("All")

  const filteredMachinery = machinery.filter((item) =>
    selectedCategory === "All" || item.category === selectedCategory
  )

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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Plant & Machinery</h1>
            <p className="text-xl md:text-2xl opacity-90">
              State-of-the-art manufacturing facility with advanced equipment
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold mb-6">Our Manufacturing Excellence</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Our manufacturing facility is equipped with the latest machinery and technology to ensure 
              precision, quality, and efficiency in every product we manufacture. From laser cutting to 
              testing, we have complete in-house capabilities to deliver world-class electrical solutions.
            </p>
            <div className="grid md:grid-cols-4 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Factory className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold mb-2">Modern Facility</h3>
                <p className="text-sm text-muted-foreground">State-of-the-art equipment</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold mb-2">Quality Assured</h3>
                <p className="text-sm text-muted-foreground">ISO certified processes</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Cpu className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold mb-2">Advanced Tech</h3>
                <p className="text-sm text-muted-foreground">CNC & automation</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HardHat className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold mb-2">Skilled Team</h3>
                <p className="text-sm text-muted-foreground">Expert technicians</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-primary text-white"
                    : "bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Machinery Grid */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMachinery.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-primary/20">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                      {item.icon}
                    </div>
                    <CardTitle className="text-xl">{item.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{item.description}</p>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-primary">Specifications:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {item.specs.map((spec, i) => (
                          <li key={i} className="flex items-center">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-4 pt-4 border-t">
                      <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {item.category}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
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
            <h2 className="text-4xl font-bold mb-6">Visit Our Facility</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              See our manufacturing capabilities firsthand. Schedule a visit to our plant.
            </p>
            <button className="bg-white text-secondary hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg">
              Schedule a Visit
            </button>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Plant
