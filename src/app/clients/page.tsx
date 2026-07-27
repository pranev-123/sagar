"use client"

import React from "react"
import { motion } from "framer-motion"
import { Building2, Train, Factory as FactoryIcon, Zap, GraduationCap, Globe, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const Clients = () => {
  const clientCategories = [
    {
      title: "Government Organizations",
      icon: <Building2 className="w-12 h-12" />,
      description: "Trusted by various government departments and public sector undertakings",
      clients: ["Indian Railways", "Metro Rail Projects", "State Electricity Boards", "Public Works Department"],
    },
    {
      title: "Railways",
      icon: <Train className="w-12 h-12" />,
      description: "Specialized electrical solutions for railway infrastructure",
      clients: ["Southern Railway", "Integral Coach Factory", "Rail Vikas Nigam", "Metro Rail Corporations"],
    },
    {
      title: "Industries & Factories",
      icon: <FactoryIcon className="w-12 h-12" />,
      description: "Powering manufacturing units across various sectors",
      clients: ["Automotive Industry", "Textile Mills", "Chemical Plants", "Engineering Industries"],
    },
    {
      title: "Power Plants",
      icon: <Zap className="w-12 h-12" />,
      description: "Critical electrical equipment for power generation and distribution",
      clients: ["Thermal Power Plants", "Hydro Power Stations", "Solar Power Farms", "Wind Energy Projects"],
    },
    {
      title: "Private Companies",
      icon: <Globe className="w-12 h-12" />,
      description: "Serving leading private sector enterprises",
      clients: ["Tata Group", "L&T Construction", "Adani Enterprises", "Reliance Industries"],
    },
    {
      title: "Educational Institutions",
      icon: <GraduationCap className="w-12 h-12" />,
      description: "Electrical solutions for educational campuses",
      clients: ["IIT Madras", "Anna University", "Engineering Colleges", "Research Institutions"],
    },
  ]

  const testimonials = [
    {
      name: "Rajesh Kumar",
      company: "Indian Railways",
      text: "Ramyaa Electro has been our trusted partner for railway electrical equipment. Their quality and reliability are unmatched.",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      company: "Tata Steel",
      text: "Outstanding service and support. Their control panels have significantly improved our operational efficiency.",
      rating: 5,
    },
    {
      name: "Venkatesh Iyer",
      company: "L&T Construction",
      text: "Professional team with excellent technical expertise. Always deliver on time with superior quality.",
      rating: 5,
    },
    {
      name: "Anand Patel",
      company: "State Electricity Board",
      text: "Their transformers and stabilizers have proven to be highly reliable in our distribution network.",
      rating: 5,
    },
  ]

  const achievements = [
    { number: "300+", label: "Happy Clients" },
    { number: "5000+", label: "Projects Delivered" },
    { number: "50+", label: "Cities Served" },
    { number: "25+", label: "Years Experience" },
  ]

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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Clients</h1>
            <p className="text-xl md:text-2xl opacity-90">
              Trusted by industry leaders across India
            </p>
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2">{achievement.number}</div>
                <p className="text-muted-foreground">{achievement.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Categories */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Providing electrical solutions across diverse sectors
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clientCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-primary/20">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{category.title}</h3>
                    <p className="text-muted-foreground mb-4">{category.description}</p>
                    <div className="space-y-2">
                      {category.clients.map((client, i) => (
                        <div key={i} className="flex items-center text-sm">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                          {client}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Feedback from our valued partners
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-accent">★</span>
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6 italic text-sm">&ldquo;{testimonial.text}&rdquo;</p>
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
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
            <h2 className="text-4xl font-bold mb-6">Become Our Client</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join our growing family of satisfied clients. Let us power your business with our electrical solutions.
            </p>
            <button className="bg-white text-secondary hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg">
              Get Started Today
            </button>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Clients
