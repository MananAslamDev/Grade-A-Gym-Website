"use client"

import { motion } from "framer-motion"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, User, Dumbbell, Heart, Apple, Clock, CheckCircle } from "lucide-react"
import Image from "next/image"

const services = [
  {
    icon: User,
    title: "Personal Training",
    description: "One-on-one training sessions with certified personal trainers.",
    features: ["Customized workout plans", "Nutrition guidance", "Progress tracking", "Flexible scheduling"],
    price: "From $80/session",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    icon: Users,
    title: "Group Classes",
    description: "High-energy group fitness classes for all levels.",
    features: ["Variety of class types", "Expert instructors", "Motivating environment", "All fitness levels"],
    price: "From $25/class",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    icon: Apple,
    title: "Nutrition Coaching",
    description: "Personalized nutrition plans and dietary guidance.",
    features: ["Custom meal plans", "Supplement advice", "Regular check-ins", "Recipe suggestions"],
    price: "From $60/session",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    icon: Heart,
    title: "Wellness Programs",
    description: "Holistic wellness programs for mind and body.",
    features: ["Stress management", "Sleep optimization", "Mental health support", "Lifestyle coaching"],
    price: "From $100/month",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    icon: Dumbbell,
    title: "Strength Training",
    description: "Specialized strength and conditioning programs.",
    features: ["Progressive overload", "Form correction", "Injury prevention", "Performance tracking"],
    price: "From $70/session",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    icon: Clock,
    title: "24/7 Gym Access",
    description: "Round-the-clock access to our fully equipped facility.",
    features: ["24/7 access", "State-of-the-art equipment", "Secure facility", "Locker rooms"],
    price: "From $50/month",
    image: "/placeholder.svg?height=300&width=400",
  },
]

export default function ServicesPage() {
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
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl text-gray-300">
              Comprehensive fitness solutions tailored to your goals. From personal training to group classes, we have
              everything you need to succeed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-black border-gray-800 hover:border-primary/50 transition-all duration-300 h-full">
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="bg-primary/20 p-2 rounded-lg">
                        <service.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-white">{service.title}</CardTitle>
                    </div>
                    <CardDescription className="text-gray-400">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center space-x-2 text-sm text-gray-300">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between">
                      <span className="text-primary font-bold">{service.price}</span>
                      <Button size="sm" className="bg-primary text-black hover:bg-primary/90">
                        Learn More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to Start Your <span className="text-gradient">Fitness Journey</span>?
            </h2>
            <p className="text-gray-300 mb-8">
              Choose the service that best fits your goals and let our expert team guide you to success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-primary bg-transparent">
                Book a Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:text-[#84ff00] bg-transparent"
              >
                View Pricing Plans
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
