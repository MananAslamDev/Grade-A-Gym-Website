"use client"

import { motion } from "framer-motion"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Users, Award, Clock, Target } from "lucide-react"
import Image from "next/image"

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in everything we do, from our equipment to our service.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building a supportive community where everyone feels welcome and motivated.",
  },
  {
    icon: Award,
    title: "Results",
    description: "We are committed to helping you achieve real, lasting results.",
  },
  {
    icon: Clock,
    title: "Dedication",
    description: "Our dedication to your success drives everything we do.",
  },
]

const team = [
  {
    name: "Sarah Johnson",
    role: "Head Trainer & Founder",
    image: "/placeholder.svg?height=400&width=300",
    bio: "10+ years of experience in fitness training and nutrition.",
  },
  {
    name: "Mike Chen",
    role: "Strength & Conditioning Coach",
    image: "/placeholder.svg?height=400&width=300",
    bio: "Former professional athlete with expertise in strength training.",
  },
  {
    name: "Emma Davis",
    role: "Yoga & Wellness Instructor",
    image: "/placeholder.svg?height=400&width=300",
    bio: "Certified yoga instructor specializing in mindfulness and flexibility.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About <span className="text-gradient">FitWell</span>
            </h1>
            <p className="text-xl text-gray-300">
              We're more than just a gym. We're a community dedicated to transforming lives through fitness, nutrition,
              and unwavering support.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
              <p className="text-gray-300 mb-6">
                Founded in 2003, FitWell began as a small neighborhood gym with a big vision: to create a space where
                people of all fitness levels could come together to achieve their goals. Over the years, we've grown
                into a premier fitness destination, but our core values remain the same.
              </p>
              <p className="text-gray-300 mb-8">
                We believe that fitness is not just about physical transformation—it's about building confidence,
                creating healthy habits, and fostering a sense of community. Every day, we're inspired by the incredible
                journeys of our members.
              </p>
              <Button className="bg-primary text-black hover:bg-primary/90">Join Our Community</Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-lg overflow-hidden"
            >
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="FitWell Gym Interior"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Our Values</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              These core values guide everything we do and shape the experience we create for our members.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Meet Our Team</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Our certified trainers and wellness experts are here to guide you on your fitness journey.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-black rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="aspect-[4/5] relative">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-400 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
