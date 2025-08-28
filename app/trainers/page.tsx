"use client"

import { motion } from "framer-motion"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Award, Calendar, Users, Instagram, Twitter, Linkedin } from "lucide-react"
import Image from "next/image"

const trainers = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Head Trainer & Founder",
    specialties: ["Strength Training", "Weight Loss", "Nutrition"],
    experience: "10+ Years",
    rating: 4.9,
    reviews: 127,
    image: "/placeholder.svg?height=400&width=300&text=Sarah+Johnson",
    bio: "Sarah is a certified personal trainer with over 10 years of experience helping clients achieve their fitness goals. She specializes in strength training and has helped hundreds of clients transform their lives.",
    certifications: ["NASM-CPT", "Precision Nutrition", "FMS Level 2"],
    achievements: ["Fitness Trainer of the Year 2023", "500+ Client Transformations"],
    social: {
      instagram: "#",
      twitter: "#",
      linkedin: "#",
    },
  },
  {
    id: 2,
    name: "Mike Chen",
    role: "Strength & Conditioning Coach",
    specialties: ["Powerlifting", "Athletic Performance", "Injury Prevention"],
    experience: "8+ Years",
    rating: 4.8,
    reviews: 89,
    image: "/placeholder.svg?height=400&width=300&text=Mike+Chen",
    bio: "Former professional athlete turned trainer, Mike brings elite-level training methods to help clients reach peak performance. His expertise in strength and conditioning is unmatched.",
    certifications: ["CSCS", "USAW Level 2", "FRC Mobility Specialist"],
    achievements: ["Former Olympic Weightlifter", "Coached 50+ Athletes to Competition"],
    social: {
      instagram: "#",
      twitter: "#",
      linkedin: "#",
    },
  },
  {
    id: 3,
    name: "Emma Davis",
    role: "Yoga & Wellness Instructor",
    specialties: ["Yoga", "Mindfulness", "Flexibility"],
    experience: "6+ Years",
    rating: 5.0,
    reviews: 156,
    image: "/placeholder.svg?height=400&width=300&text=Emma+Davis",
    bio: "Emma combines traditional yoga practices with modern wellness techniques to help clients find balance in both body and mind. Her classes are known for their transformative power.",
    certifications: ["RYT-500", "Meditation Teacher", "Reiki Level 2"],
    achievements: ["1000+ Hours Teaching", "Wellness Workshop Leader"],
    social: {
      instagram: "#",
      twitter: "#",
      linkedin: "#",
    },
  },
  {
    id: 4,
    name: "David Rodriguez",
    role: "HIIT & Cardio Specialist",
    specialties: ["HIIT", "Cardio", "Fat Loss"],
    experience: "7+ Years",
    rating: 4.7,
    reviews: 203,
    image: "/placeholder.svg?height=400&width=300&text=David+Rodriguez",
    bio: "David's high-energy training sessions are designed to maximize calorie burn and improve cardiovascular health. His motivational coaching style keeps clients coming back for more.",
    certifications: ["ACSM-CPT", "TRX Certified", "Kettlebell Specialist"],
    achievements: ["Marathon Runner", "Group Fitness Instructor of the Year"],
    social: {
      instagram: "#",
      twitter: "#",
      linkedin: "#",
    },
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "Nutrition & Wellness Coach",
    specialties: ["Nutrition Planning", "Weight Management", "Lifestyle Coaching"],
    experience: "9+ Years",
    rating: 4.9,
    reviews: 174,
    image: "/placeholder.svg?height=400&width=300&text=Lisa+Thompson",
    bio: "Lisa helps clients develop sustainable nutrition habits that support their fitness goals. Her holistic approach addresses both physical and mental aspects of wellness.",
    certifications: ["Registered Dietitian", "Precision Nutrition Coach", "Behavior Change Specialist"],
    achievements: ["Published Nutrition Author", "Corporate Wellness Consultant"],
    social: {
      instagram: "#",
      twitter: "#",
      linkedin: "#",
    },
  },
  {
    id: 6,
    name: "Alex Kim",
    role: "Functional Movement Specialist",
    specialties: ["Functional Training", "Mobility", "Rehabilitation"],
    experience: "5+ Years",
    rating: 4.8,
    reviews: 92,
    image: "/placeholder.svg?height=400&width=300&text=Alex+Kim",
    bio: "Alex focuses on improving movement quality and helping clients overcome physical limitations. His background in physical therapy brings a unique perspective to fitness training.",
    certifications: ["DPT", "SFMA Certified", "Graston Technique"],
    achievements: ["Physical Therapy Background", "Movement Screen Specialist"],
    social: {
      instagram: "#",
      twitter: "#",
      linkedin: "#",
    },
  },
]

const stats = [
  { number: "12+", label: "Certified Trainers" },
  { number: "500+", label: "Client Transformations" },
  { number: "15+", label: "Years Combined Experience" },
  { number: "98%", label: "Client Satisfaction Rate" },
]

export default function TrainersPage() {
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
              Meet Our <span className="text-gradient">Expert Trainers</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Our certified fitness professionals are here to guide, motivate, and support you on your journey to better
              health and fitness.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-black border-gray-800 hover:border-primary/50 transition-all duration-300 h-full group">
                  {/* Trainer Image */}
                  <div className="aspect-[4/5] relative overflow-hidden rounded-t-lg">
                    <Image
                      src={trainer.image || "/placeholder.svg"}
                      alt={trainer.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Social Links Overlay */}
                    <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <a
                        href={trainer.social.instagram}
                        className="bg-black/50 p-2 rounded-full text-white hover:text-primary transition-colors"
                      >
                        <Instagram className="h-4 w-4" />
                      </a>
                      <a
                        href={trainer.social.twitter}
                        className="bg-black/50 p-2 rounded-full text-white hover:text-primary transition-colors"
                      >
                        <Twitter className="h-4 w-4" />
                      </a>
                      <a
                        href={trainer.social.linkedin}
                        className="bg-black/50 p-2 rounded-full text-white hover:text-primary transition-colors"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </div>

                    {/* Rating Badge */}
                    <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-white text-sm font-semibold">{trainer.rating}</span>
                      <span className="text-gray-300 text-sm">({trainer.reviews})</span>
                    </div>
                  </div>

                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-white text-xl mb-1">{trainer.name}</CardTitle>
                        <CardDescription className="text-primary font-semibold">{trainer.role}</CardDescription>
                      </div>
                      <Badge variant="outline" className="border-primary text-primary">
                        {trainer.experience}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Specialties */}
                    <div>
                      <h4 className="text-white font-semibold mb-2 text-sm">Specialties</h4>
                      <div className="flex flex-wrap gap-1">
                        {trainer.specialties.map((specialty) => (
                          <Badge key={specialty} variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-gray-400 text-sm line-clamp-3">{trainer.bio}</p>

                    {/* Certifications */}
                    <div>
                      <h4 className="text-white font-semibold mb-2 text-sm flex items-center">
                        <Award className="h-4 w-4 mr-1 text-primary" />
                        Certifications
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {trainer.certifications.map((cert) => (
                          <Badge key={cert} variant="outline" className="text-xs border-gray-600 text-gray-400">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-2">
                      <Button size="sm" className="flex-1 bg-primary text-black hover:bg-primary/90">
                        <Calendar className="h-4 w-4 mr-1" />
                        Book Session
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                      >
                        <Users className="h-4 w-4 mr-1" />
                        View Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Trainers */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Why Choose Our <span className="text-gradient">Trainers</span>?
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Our trainers are more than just fitness experts—they're your partners in transformation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Certified Professionals",
                description: "All our trainers hold recognized certifications and continue their education regularly.",
              },
              {
                icon: Users,
                title: "Personalized Approach",
                description: "Each trainer tailors their methods to your unique goals, fitness level, and preferences.",
              },
              {
                icon: Star,
                title: "Proven Results",
                description: "Our trainers have helped hundreds of clients achieve their fitness goals successfully.",
              },
              {
                icon: Calendar,
                title: "Flexible Scheduling",
                description: "Book sessions that fit your schedule with our convenient online booking system.",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to Work with Our <span className="text-gradient">Expert Trainers</span>?
            </h2>
            <p className="text-gray-300 mb-8">
              Take the first step towards your fitness goals. Book a consultation with one of our certified trainers
              today and discover what you're truly capable of achieving.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90">
                Book Free Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-white hover:bg-primary hover:text-[#84ff00] bg-transparent"
              >
                View Training Packages
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
