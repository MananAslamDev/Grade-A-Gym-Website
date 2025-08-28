"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Users, Dumbbell, Heart, Trophy } from "lucide-react"
import Image from "next/image"

const features = [
  {
    icon: Users,
    title: "Personal Trainer",
    description: "Achieve your fitness goals with the guidance of our certified trainers.",
  },
  {
    icon: Heart,
    title: "Cardio Programs",
    description: "From steady-state runs to interval sprints, we have programs.",
  },
  {
    icon: Dumbbell,
    title: "Quality Equipment",
    description: "Our gym is equipped with the latest cardio & strength machines.",
  },
  {
    icon: Trophy,
    title: "Healthy Nutritions",
    description: "Fuel your fitness journey with customized meal plans for you.",
  },
]

export default function AboutSection() {
  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[4/5] relative rounded-lg overflow-hidden">
                  <Image
                    src="/placeholder.svg?height=400&width=300"
                    alt="Fitness Training"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden">
                  <Image
                    src="/placeholder.svg?height=300&width=300"
                    alt="Cardio Training"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-8">
                <div className="aspect-[4/5] relative rounded-lg overflow-hidden">
                  <Image
                    src="/placeholder.svg?height=500&width=300"
                    alt="Gym Equipment"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-primary text-sm font-semibold mb-4">ABOUT US</div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              EMPOWERING YOU TO ACHIEVE
              <br />
              <span className="text-gradient">YOUR FITNESS GOALS</span>
            </h2>
            <p className="text-gray-300 mb-8">
              We believe fitness is more than just a workout—it's a lifestyle. With top-of- the-line facilities,
              certified trainers, and a supportive community, we're here to inspire and guide you every step of the way.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-3"
                >
                  <div className="bg-primary/20 p-2 rounded-lg">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-400">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Button className="bg-primary text-black hover:bg-primary/90">More About Us</Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
