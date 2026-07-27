"use client"

import React, { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Search, X, ZoomIn } from "lucide-react"
import { Input } from "@/components/ui/input"

const Gallery = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const categories = [
    "All",
    "Manufacturing Facility",
    "CNC Machines",
    "Laser Cutting Machines",
    "Hydraulic Press Brake",
    "Workshop",
    "Factory Floor",
    "Assembly Area",
    "Fabrication Shop",
    "Industrial Production",
    "Welding Equipment",
    "Welding Machines",
    "TIG Welding",
    "MIG Welding",
    "Industrial Welding",
    "Arc Welding",
    "Testing Laboratory",
    "Oscilloscope",
    "Voltage Test Bench",
    "Current Testing",
    "Electrical Measuring Instruments",
    "Clamp Meter",
    "Digital Multimeter",
    "Testing Equipment",
    "Transformer Testing",
    "Power Supply Testing",
    "Calibration Instruments",
    "Industrial Measurement Devices",
    "Precision Measuring Instruments",
    "Micrometer",
    "Voltage Meter",
    "Current Meter",
    "Watt Meter",
    "Electrical Measuring Devices",
    "Calibration Equipment",
    "Industrial Tools",
    "Industrial Tools",
    "Hydraulic Crimping Tools",
    "Cable Cutters",
    "Electrical Tool Kits",
    "Maintenance Tools",
    "Industrial Tool Sets",
    "Manufacturing Equipment",
    "Coil Winding",
    "Transformer Oil Equipment",
    "Vacuum Equipment",
    "Electrical Production Machines",
    "Industrial Machines",
    "Electrical Products",
    "Control Panels",
    "Switch Board Cabinets",
    "LT Panels",
    "HT Panels",
    "MCC Panels",
    "PCC Panels",
    "Distribution Boards",
    "Annunciator",
    "Mirror Light",
    "Driver Desk",
    "Panel Boards",
    "DC Power Supplies",
    "MS Boxes",
    "Railway Electrical Panels",
    "Power Cabinets",
    "Control Consoles",
    "Industrial Automation Panels",
    "Transformer Products",
    "Distribution Transformers",
    "Power Transformers",
    "Isolation Transformers",
    "Dry Type Transformers",
    "Oil Cooled Transformers",
    "Constant Voltage Transformers",
    "Railway Transformers",
    "Industrial Transformers",
    "Company Activities",
    "Factory Engineers",
    "Assembly Team",
    "Customer Visits",
    "Inspection",
    "Quality Testing",
    "Installation",
    "Completed Projects",
    "Employee Photos",
  ]

  // Sample gallery items using existing images
  const galleryItems = [
    { id: 1, src: "/CNC-CUTTING-MACHINE-495x400.webp", category: "CNC Machines", title: "CNC Cutting Machine" },
    { id: 2, src: "/CNC-SHEET-BENDING-MACHINE-495x400.webp", category: "Hydraulic Press Brake", title: "CNC Sheet Bending Machine" },
    { id: 3, src: "/HYDRAULIC-PRESS--495x400.webp", category: "Hydraulic Press Brake", title: "Hydraulic Press" },
    { id: 4, src: "/WELDING-MACHINE-1-495x400.webp", category: "Welding Machines", title: "Welding Machine" },
    { id: 5, src: "/WINDING-MACINE-1-495x400.webp", category: "Manufacturing Equipment", title: "Winding Machine" },
    { id: 6, src: "/Digital-oscilloscope-495x400.webp", category: "Testing Laboratory", title: "Digital Oscilloscope" },
    { id: 7, src: "/TESTING-EQUIPMENTS-495x400.webp", category: "Testing Equipment", title: "Testing Equipment" },
    { id: 8, src: "/METERS-1-495x400.webp", category: "Electrical Measuring Instruments", title: "Testing Meters" },
    { id: 9, src: "/MICRO-METER-495x400.webp", category: "Precision Measuring Instruments", title: "Micrometer" },
    { id: 10, src: "/CRIMPING-TOOLS-1-495x400.webp", category: "Industrial Tools", title: "Crimping Tools" },
    { id: 11, src: "/MLT-Panel-495x400.webp", category: "Control Panels", title: "MLT Panel" },
    { id: 12, src: "/RTDC-Power-Panel-495x400.webp", category: "Control Panels", title: "RTDC Power Panel" },
    { id: 13, src: "/50-KVA-DA-Set-Power-Panel-495x400.webp", category: "Control Panels", title: "50 KVA DA Set Power Panel" },
    { id: 14, src: "/DEMU-DRIVER-DESK-450x311.webp", category: "Railway Electrical Panels", title: "DEMU Driver Desk" },
    { id: 15, src: "/SCR-Battery-Charger.webp", category: "Electrical Products", title: "SCR Battery Charger" },
    { id: 16, src: "/DC-REQULATED-POWER-SUPPLY-495x400.webp", category: "DC Power Supplies", title: "DC Regulated Power Supply" },
    { id: 17, src: "/IMPREGNATION-PLANT-1-495x400.webp", category: "Manufacturing Equipment", title: "Impregnation Plant" },
    { id: 18, src: "/AUTO-TRANSFORMER-495x400.webp", category: "Transformer Products", title: "Auto Transformer" },
  ]

  const filteredItems = galleryItems.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Gallery</h1>
            <p className="text-xl md:text-2xl opacity-90">
              Explore our manufacturing facility, products, and activities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search gallery..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2 max-w-2xl">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white dark:bg-gray-800 dark:border-gray-600"
              >
                {categories.slice(0, 20).map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
                onClick={() => setSelectedImage(item.src)}
              >
                <div className="aspect-square bg-gray-200 relative">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <p className="font-bold">{item.title}</p>
                    <p className="text-sm opacity-80">{item.category}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>
              </motion.div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">No images found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-full max-h-full w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Gallery image"
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Gallery
