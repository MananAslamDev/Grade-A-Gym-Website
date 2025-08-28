"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Clock,
  Users,
  Calendar,
  Flame,
  Heart,
  Dumbbell,
  Zap,
  Target,
  User,
  Star,
} from "lucide-react";
import Image from "next/image";

const classCategories = [
  { id: "all", name: "All Classes", icon: Target },
  { id: "strength", name: "Strength", icon: Dumbbell },
  { id: "cardio", name: "Cardio", icon: Heart },
  { id: "hiit", name: "HIIT", icon: Zap },
  { id: "wellness", name: "Wellness", icon: User },
];

const classes = [
  {
    id: 1,
    name: "Beast Mode HIIT",
    category: "hiit",
    instructor: "David Rodriguez",
    duration: 45,
    intensity: "High",
    maxParticipants: 20,
    description:
      "High-intensity interval training that will push your limits and torch calories.",
    benefits: [
      "Burns up to 500 calories",
      "Improves cardiovascular health",
      "Builds lean muscle",
    ],
    image: "/placeholder.svg?height=300&width=400&text=HIIT+Class",
    schedule: [
      { day: "Monday", time: "6:00 AM", spots: 5 },
      { day: "Wednesday", time: "7:00 PM", spots: 12 },
      { day: "Friday", time: "6:00 AM", spots: 8 },
      { day: "Saturday", time: "9:00 AM", spots: 15 },
    ],
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: "Strength & Power",
    category: "strength",
    instructor: "Mike Chen",
    duration: 60,
    intensity: "High",
    maxParticipants: 15,
    description:
      "Build serious strength and power with compound movements and progressive overload.",
    benefits: [
      "Increases muscle mass",
      "Improves bone density",
      "Boosts metabolism",
    ],
    image: "/placeholder.svg?height=300&width=400&text=Strength+Training",
    schedule: [
      { day: "Tuesday", time: "6:30 AM", spots: 3 },
      { day: "Thursday", time: "6:30 PM", spots: 7 },
      { day: "Saturday", time: "10:00 AM", spots: 10 },
    ],
    rating: 4.9,
    reviews: 89,
  },
  {
    id: 3,
    name: "Yoga Flow",
    category: "wellness",
    instructor: "Emma Davis",
    duration: 75,
    intensity: "Low",
    maxParticipants: 25,
    description:
      "Find your inner peace while improving flexibility and mindfulness.",
    benefits: [
      "Reduces stress",
      "Improves flexibility",
      "Enhances mental clarity",
    ],
    image: "/placeholder.svg?height=300&width=400&text=Yoga+Class",
    schedule: [
      { day: "Monday", time: "7:00 AM", spots: 18 },
      { day: "Wednesday", time: "6:00 PM", spots: 22 },
      { day: "Friday", time: "7:00 AM", spots: 20 },
      { day: "Sunday", time: "9:00 AM", spots: 25 },
    ],
    rating: 5.0,
    reviews: 156,
  },
  {
    id: 4,
    name: "Cardio Blast",
    category: "cardio",
    instructor: "Sarah Johnson",
    duration: 50,
    intensity: "Medium",
    maxParticipants: 30,
    description: "Get your heart pumping with this energetic cardio workout.",
    benefits: ["Improves endurance", "Burns calories", "Boosts energy levels"],
    image: "/placeholder.svg?height=300&width=400&text=Cardio+Class",
    schedule: [
      { day: "Tuesday", time: "7:00 AM", spots: 25 },
      { day: "Thursday", time: "7:00 PM", spots: 28 },
      { day: "Sunday", time: "10:00 AM", spots: 30 },
    ],
    rating: 4.7,
    reviews: 203,
  },
  {
    id: 5,
    name: "Functional Fitness",
    category: "strength",
    instructor: "Alex Kim",
    duration: 55,
    intensity: "Medium",
    maxParticipants: 18,
    description:
      "Improve your everyday movement patterns with functional exercises.",
    benefits: [
      "Enhances daily activities",
      "Prevents injuries",
      "Improves balance",
    ],
    image: "/placeholder.svg?height=300&width=400&text=Functional+Training",
    schedule: [
      { day: "Monday", time: "6:30 PM", spots: 12 },
      { day: "Wednesday", time: "6:30 AM", spots: 15 },
      { day: "Friday", time: "6:30 PM", spots: 16 },
    ],
    rating: 4.8,
    reviews: 92,
  },
  {
    id: 6,
    name: "Spin Cycle",
    category: "cardio",
    instructor: "Lisa Thompson",
    duration: 45,
    intensity: "High",
    maxParticipants: 25,
    description:
      "High-energy indoor cycling class with motivating music and coaching.",
    benefits: [
      "Low-impact cardio",
      "Builds leg strength",
      "Great calorie burn",
    ],
    image: "/placeholder.svg?height=300&width=400&text=Spin+Class",
    schedule: [
      { day: "Tuesday", time: "6:00 AM", spots: 20 },
      { day: "Thursday", time: "6:00 AM", spots: 18 },
      { day: "Saturday", time: "8:00 AM", spots: 22 },
    ],
    rating: 4.6,
    reviews: 174,
  },
  {
    id: 7,
    name: "Core Crusher",
    category: "strength",
    instructor: "David Rodriguez",
    duration: 30,
    intensity: "Medium",
    maxParticipants: 20,
    description: "Targeted core workout to build a strong, stable midsection.",
    benefits: ["Strengthens core", "Improves posture", "Reduces back pain"],
    image: "/placeholder.svg?height=300&width=400&text=Core+Training",
    schedule: [
      { day: "Monday", time: "12:00 PM", spots: 15 },
      { day: "Wednesday", time: "12:00 PM", spots: 17 },
      { day: "Friday", time: "12:00 PM", spots: 19 },
    ],
    rating: 4.7,
    reviews: 87,
  },
  {
    id: 8,
    name: "Mindful Meditation",
    category: "wellness",
    instructor: "Emma Davis",
    duration: 30,
    intensity: "Low",
    maxParticipants: 30,
    description:
      "Guided meditation session to reduce stress and improve mental well-being.",
    benefits: ["Reduces anxiety", "Improves focus", "Better sleep quality"],
    image: "/placeholder.svg?height=300&width=400&text=Meditation+Class",
    schedule: [
      { day: "Tuesday", time: "8:00 PM", spots: 25 },
      { day: "Thursday", time: "8:00 PM", spots: 28 },
      { day: "Sunday", time: "6:00 PM", spots: 30 },
    ],
    rating: 4.9,
    reviews: 65,
  },
];

const intensityColors = {
  Low: "bg-green-500/20 text-green-400 border-green-500/30",
  Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  High: "bg-red-500/20 text-red-400 border-red-500/30",
};

const stats = [
  { number: "25+", label: "Different Classes" },
  { number: "150+", label: "Classes Per Week" },
  { number: "6", label: "Expert Instructors" },
  { number: "95%", label: "Satisfaction Rate" },
];

export default function ClassesPage() {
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
              Fitness <span className="text-gradient">Classes</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Join our dynamic group fitness classes led by expert instructors.
              From high-intensity workouts to mindful wellness sessions, we have
              something for everyone.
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
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Classes Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="all" className="w-full">
            {/* Category Tabs */}
            <div className="flex justify-center mb-12">
              <TabsList className="bg-black border border-gray-800 p-1 inline-flex flex-wrap justify-center">
                {classCategories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="flex items-center space-x-2 data-[state=active]:bg-primary"
                  >
                    <category.icon className="h-4 w-4" />
                    <span>{category.name}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* All Classes */}
            <TabsContent value="all">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {classes.map((classItem, index) => (
                  <ClassCard
                    key={classItem.id}
                    classItem={classItem}
                    index={index}
                  />
                ))}
              </div>
            </TabsContent>

            {/* Filtered Classes */}
            {classCategories.slice(1).map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {classes
                    .filter((classItem) => classItem.category === category.id)
                    .map((classItem, index) => (
                      <ClassCard
                        key={classItem.id}
                        classItem={classItem}
                        index={index}
                      />
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Class Benefits */}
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
              Why Join Our <span className="text-gradient">Group Classes</span>?
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Experience the power of group fitness and discover why our classes
              are the perfect way to achieve your goals.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                title: "Community Support",
                description:
                  "Train alongside like-minded individuals who motivate and inspire each other.",
              },
              {
                icon: User,
                title: "Expert Instruction",
                description:
                  "Learn proper form and technique from our certified fitness professionals.",
              },
              {
                icon: Flame,
                title: "Variety & Fun",
                description:
                  "Keep your workouts exciting with diverse class formats and energetic music.",
              },
              {
                icon: Target,
                title: "Structured Workouts",
                description:
                  "Follow professionally designed programs that deliver real results.",
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-400">{benefit.description}</p>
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
              Ready to Join Our{" "}
              <span className="text-gradient">Fitness Community</span>?
            </h2>
            <p className="text-gray-300 mb-8">
              Don't work out alone. Join our supportive community and experience
              the motivation, energy, and results that come from group fitness
              classes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-primary text-white hover:bg-primary/90"
              >
                Book Your First Class
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-white hover:bg-primary hover:text-[#84ff00] bg-transparent"
              >
                View Class Schedule
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

// Class Card Component
function ClassCard({ classItem, index }: { classItem: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Card className="bg-black border-gray-800 hover:border-primary/50 transition-all duration-300 h-full group">
        {/* Class Image */}
        <div className="aspect-video relative overflow-hidden rounded-t-lg">
          <Image
            src={classItem.image || "/placeholder.svg"}
            alt={classItem.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          {/* Intensity Badge */}
          <div className="absolute top-4 left-4">
            <Badge
              className={`${
                intensityColors[
                  classItem.intensity as keyof typeof intensityColors
                ]
              } border`}
            >
              {classItem.intensity} Intensity
            </Badge>
          </div>

          {/* Rating */}
          <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1">
            <Star className="h-3 w-3 text-yellow-400 fill-current" />
            <span className="text-white text-xs font-semibold">
              {classItem.rating}
            </span>
          </div>

          {/* Duration */}
          <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
            <Clock className="h-4 w-4 text-primary" />
            <span className="text-white text-sm font-semibold">
              {classItem.duration} min
            </span>
          </div>
        </div>

        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-white text-xl mb-1">
                {classItem.name}
              </CardTitle>
              <CardDescription className="text-primary font-semibold">
                with {classItem.instructor}
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="text-gray-400 text-sm flex items-center">
                <Users className="h-4 w-4 mr-1" />
                {classItem.maxParticipants}
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Description */}
          <p className="text-gray-400 text-sm">{classItem.description}</p>

          {/* Benefits */}
          <div>
            <h4 className="text-white font-semibold mb-2 text-sm">Benefits</h4>
            <ul className="space-y-1">
              {classItem.benefits
                .slice(0, 2)
                .map((benefit: string, idx: number) => (
                  <li
                    key={idx}
                    className="text-gray-400 text-xs flex items-center"
                  >
                    <div className="w-1 h-1 bg-primary rounded-full mr-2" />
                    {benefit}
                  </li>
                ))}
            </ul>
          </div>

          {/* Next Classes */}
          <div>
            <h4 className="text-white font-semibold mb-2 text-sm flex items-center">
              <Calendar className="h-4 w-4 mr-1 text-primary" />
              Upcoming Classes
            </h4>
            <div className="space-y-1">
              {classItem.schedule
                .slice(0, 2)
                .map((session: any, idx: number) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center text-xs"
                  >
                    <span className="text-gray-400">
                      {session.day} {session.time}
                    </span>
                    <Badge
                      variant="outline"
                      className="text-xs border-gray-600 text-gray-400"
                    >
                      {session.spots} spots left
                    </Badge>
                  </div>
                ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2 pt-2">
            <Button
              size="sm"
              className="flex-1 bg-primary text-white hover:bg-primary/90"
            >
              Book Class
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
            >
              View Schedule
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
