"use client"

import { motion } from "framer-motion"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, X } from "lucide-react"

const plans = [
  {
    name: "Basic",
    price: 29,
    period: "month",
    description: "Perfect for getting started with your fitness journey",
    features: [
      "Gym access during peak hours",
      "Basic equipment usage",
      "Locker room access",
      "Free fitness assessment",
    ],
    notIncluded: ["Personal training sessions", "Group classes", "24/7 access", "Nutrition coaching"],
    popular: false,
  },
  {
    name: "Premium",
    price: 59,
    period: "month",
    description: "Most popular choice for serious fitness enthusiasts",
    features: [
      "24/7 gym access",
      "All equipment usage",
      "Unlimited group classes",
      "Locker room & shower access",
      "2 personal training sessions/month",
      "Nutrition consultation",
      "Progress tracking app",
    ],
    notIncluded: ["Unlimited personal training", "Massage therapy"],
    popular: true,
  },
  {
    name: "Elite",
    price: 99,
    period: "month",
    description: "Complete fitness solution with premium perks",
    features: [
      "Everything in Premium",
      "Unlimited personal training",
      "Priority class booking",
      "Massage therapy (2 sessions/month)",
      "Supplement discounts",
      "Guest passes (4/month)",
      "Dedicated parking spot",
      "Towel service",
    ],
    notIncluded: [],
    popular: false,
  },
]

const addOns = [
  { name: "Personal Training Session", price: 80, unit: "session" },
  { name: "Nutrition Coaching", price: 60, unit: "session" },
  { name: "Massage Therapy", price: 90, unit: "session" },
  { name: "Guest Pass", price: 15, unit: "day" },
]

export default function PricingPage() {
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
              Choose Your <span className="text-gradient">Plan</span>
            </h1>
            <p className="text-xl text-gray-300">
              Flexible membership options designed to fit your lifestyle and budget. Start your transformation today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <Card
                  className={`bg-black border-gray-800 h-full ${
                    plan.popular ? "border-primary shadow-lg shadow-primary/20 scale-105" : ""
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-black font-semibold px-4 py-1">Most Popular</Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-8">
                    <CardTitle className="text-2xl text-white mb-2">{plan.name}</CardTitle>
                    <CardDescription className="text-gray-400 mb-4">{plan.description}</CardDescription>
                    <div className="text-center">
                      <span className="text-4xl font-bold text-primary">${plan.price}</span>
                      <span className="text-gray-400">/{plan.period}</span>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                      {plan.notIncluded.map((feature) => (
                        <li key={feature} className="flex items-center space-x-3">
                          <X className="h-5 w-5 text-gray-600 flex-shrink-0" />
                          <span className="text-gray-500 text-sm line-through">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full ${
                        plan.popular
                          ? "bg-gray-800 text-white hover:bg-gray-700"
                          : "bg-gray-800 text-white hover:bg-gray-700"
                      }`}
                    >
                      Choose {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              <span className="text-gradient">Add-On</span> Services
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Enhance your membership with additional services tailored to your specific needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {addOns.map((addon, index) => (
              <motion.div
                key={addon.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gray-900 border-gray-800 hover:border-primary/50 transition-all duration-300">
                  <CardHeader className="text-center">
                    <CardTitle className="text-lg text-white mb-2">{addon.name}</CardTitle>
                    <div className="text-2xl font-bold text-primary">
                      ${addon.price}
                      <span className="text-sm text-gray-400">/{addon.unit}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="outline"
                      className="w-full border-primary text-primary hover:bg-primary hover:text-black bg-transparent"
                    >
                      Add to Plan
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "Can I cancel my membership anytime?",
                answer: "Yes, you can cancel your membership with 30 days notice. No cancellation fees apply.",
              },
              {
                question: "Is there a joining fee?",
                answer:
                  "New members pay a one-time joining fee of $50, which includes your welcome package and initial fitness assessment.",
              },
              {
                question: "Can I freeze my membership?",
                answer:
                  "Yes, you can freeze your membership for up to 3 months per year for medical reasons or extended travel.",
              },
              {
                question: "Do you offer student discounts?",
                answer: "Yes, we offer a 20% discount for full-time students with valid student ID.",
              },
            ].map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-black border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400">{faq.answer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
