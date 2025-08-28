"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

const classes = [
  {
    title: "MUSCLE BUILDING",
    description: "Build lean muscle mass with our strength training programs.",
    image: "/placeholder.svg?height=400&width=300",
    color: "from-red-500 to-orange-500",
  },
  {
    title: "NUTRITION PLANS",
    description: "Customized meal plans to fuel your fitness journey.",
    image: "/placeholder.svg?height=400&width=300",
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "GROUP WORKOUT",
    description: "Join our energetic group classes for motivation and fun.",
    image: "/placeholder.svg?height=400&width=300",
    color: "from-blue-500 to-cyan-500",
  },
]

export default function ClassesSection() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-primary text-sm font-semibold mb-4">FITNESS GOALS</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            TRANSFORM YOUR BODY WITH OUR
            <br />
            <span className="text-gradient">DYNAMIC FITNESS</span> CLASSES
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {classes.map((classItem, index) => (
            <motion.div
              key={classItem.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-lg bg-gray-900 hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="aspect-[4/5] relative">
                <Image
                  src={classItem.image || "/placeholder.svg"}
                  alt={classItem.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${classItem.color} opacity-60`} />
                <div className="absolute inset-0 bg-black/40" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-2">{classItem.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{classItem.description}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-primary text-primary hover:bg-primary hover:text-black bg-transparent"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-300 mb-4">
            Expert guidance for your fitness journey.{" "}
            <span className="text-primary font-semibold">Join Us Today And Start Transforming!</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
