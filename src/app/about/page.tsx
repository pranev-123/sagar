"use client"

import React from "react"
import { motion } from "framer-motion"
import { Award, Target, Eye, Users, Factory, Zap, Shield, Clock, Calendar, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const About = () => {
  const timeline = [
    { year: "1998", title: "Company Founded", description: "Ramyaa Electro Gear Pvt. Ltd. was established in Chennai with a vision to provide quality electrical solutions." },
    { year: "2005", title: "Expansion", description: "Expanded manufacturing facilities and added new product lines including transformers and control panels." },
    { year: "2010", title: "ISO Certification", description: "Achieved ISO 9001:2008 certification for quality management systems." },
    { year: "2015", title: "Railway Division", description: "Started specialized manufacturing for railway electrical equipment." },
    { year: "2020", title: "Modern Facility", description: "Upgraded to state-of-the-art manufacturing facility with advanced testing laboratory." },
    { year: "2024", title: "Pan India Presence", description: "Expanded service network across India with 300+ satisfied clients." },
  ]

  const values = [
    { icon: <Shield className="w-8 h-8" />, title: "Quality First", description: "Uncompromising commitment to quality in every product we manufacture" },
    { icon: <Zap className="w-8 h-8" />, title: "Innovation", description: "Continuous innovation in technology and manufacturing processes" },
    { icon: <Users className="w-8 h-8" />, title: "Customer Focus", description: "Dedicated to exceeding customer expectations with superior service" },
    { icon: <Factory className="w-8 h-8" />, title: "Integrity", description: "Building trust through transparency and ethical business practices" },
  ]

  const leadership = [
    { name: "Selva Pothiraj", role: "Founder & Managing Director", description: "Visionary leader with 25+ years of experience in electrical manufacturing industry" },
    { name: "Senior Management Team", role: "Operations & Technical", description: "Experienced engineers and technical experts ensuring operational excellence" },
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About Us</h1>
            <p className="text-xl md:text-2xl opacity-90">
              25+ Years of Excellence in Industrial Electrical Manufacturing
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Ramyaa Electro Gear Pvt. Ltd. has been a pioneer in the industrial electrical manufacturing sector since 1998. 
                Founded with a vision to provide high-quality electrical solutions, we have grown into a trusted name serving 
                industries across India.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our commitment to excellence, innovation, and customer satisfaction has driven us to continuously expand our 
                product portfolio and enhance our manufacturing capabilities. Today, we are proud to be a preferred partner 
                for leading industries, railways, and government organizations.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="flex items-center space-x-3">
                  <Factory className="w-8 h-8 text-primary" />
                  <div>
                    <p className="font-bold">25+ Years</p>
                    <p className="text-sm text-muted-foreground">Experience</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-8 h-8 text-primary" />
                  <div>
                    <p className="font-bold">300+ Clients</p>
                    <p className="text-sm text-muted-foreground">Nationwide</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-white">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 bg-white/10 rounded-lg">
                    <p className="text-4xl font-bold text-accent">5000+</p>
                    <p className="text-sm mt-2">Projects Completed</p>
                  </div>
                  <div className="text-center p-6 bg-white/10 rounded-lg">
                    <p className="text-4xl font-bold text-accent">50+</p>
                    <p className="text-sm mt-2">Cities Served</p>
                  </div>
                  <div className="text-center p-6 bg-white/10 rounded-lg">
                    <p className="text-4xl font-bold text-accent">100+</p>
                    <p className="text-sm mt-2">Employees</p>
                  </div>
                  <div className="text-center p-6 bg-white/10 rounded-lg">
                    <p className="text-4xl font-bold text-accent">ISO</p>
                    <p className="text-sm mt-2">Certified</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-2 border-primary/20">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg text-muted-foreground">
                    To be the most trusted and innovative manufacturer of industrial electrical solutions, 
                    delivering superior quality products that exceed customer expectations and contribute 
                    to the advancement of industries across India and beyond.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full border-2 border-primary/20">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Eye className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg text-muted-foreground">
                    To become a global leader in electrical manufacturing, recognized for innovation, 
                    quality, and sustainability. We envision powering the future with cutting-edge 
                    technology while maintaining our commitment to environmental responsibility.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-lg transition-shadow h-full">
                  <CardContent className="p-6">
                    <div className="text-primary mb-4 flex justify-center">{value.icon}</div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Key milestones in our growth story
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary hidden md:block"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className="flex-1 md:text-right md:pr-12">
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center md:justify-end space-x-3 mb-3">
                          <Calendar className="w-5 h-5 text-primary" />
                          <span className="text-2xl font-bold text-primary">{item.year}</span>
                        </div>
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold z-10 my-4 md:my-0">
                    {index + 1}
                  </div>
                  <div className="flex-1 md:pl-12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Leadership Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experienced leaders driving our success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {leadership.map((leader, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Users className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{leader.name}</h3>
                    <p className="text-primary font-medium mb-4">{leader.role}</p>
                    <p className="text-muted-foreground">{leader.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Excellence */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/90 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Manufacturing Excellence</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              State-of-the-art facilities and processes ensuring superior quality
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-white/10 rounded-lg backdrop-blur"
            >
              <Factory className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="text-xl font-bold mb-3">Modern Infrastructure</h3>
              <p className="opacity-90">
                Advanced manufacturing facility with latest equipment and technology
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-6 bg-white/10 rounded-lg backdrop-blur"
            >
              <Shield className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="text-xl font-bold mb-3">Quality Control</h3>
              <p className="opacity-90">
                Rigorous testing and quality assurance at every stage of production
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-6 bg-white/10 rounded-lg backdrop-blur"
            >
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="text-xl font-bold mb-3">Continuous Improvement</h3>
              <p className="opacity-90">
                Constant innovation and process optimization for better results
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
