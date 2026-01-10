"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Users,
  Trophy,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Star,
  CheckCircle2,
  Building2,
  Microscope,
  Library,
  Wifi,
  Globe2,
  Award,
  Zap,
  TrendingUp,
  Cpu,
  Briefcase,
  Stethoscope,
  PenTool,
  Code2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import ParticlesBackground from "@/components/shared/ParticlesBackground";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";

// Counting Number Component
function CountingNumber({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Extract number and non-numeric parts
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""), 10);
  const suffix = value.replace(/[0-9,]/g, "");
  const hasComma = value.includes(",");

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    const num = Math.round(latest);
    return hasComma ? num.toLocaleString() : num;
  });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, numericValue, {
        duration: 2,
        ease: "easeOut",
      });
      return () => controls.stop();
    }
  }, [isInView, count, numericValue]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const pulseGlow = {
  scale: [1, 1.05, 1],
  boxShadow: [
    "0 0 0 0 rgba(6, 214, 160, 0.4)",
    "0 0 0 20px rgba(6, 214, 160, 0)",
    "0 0 0 0 rgba(6, 214, 160, 0)"
  ],
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

// Stats Data
const stats = [
  { number: "5,000+", label: "Students Enrolled", icon: Users },
  { number: "200+", label: "Expert Faculty", icon: GraduationCap },
  { number: "50+", label: "Courses Offered", icon: BookOpen },
  { number: "95%", label: "Placement Rate", icon: Trophy },
];

// Popular Courses
const popularCourses = [
  {
    title: "Computer Science",
    description: "Dive into the world of algorithms, AI, and software engineering. Build the future with cutting-edge technology.",
    duration: "4 Years",
    credits: 120,
    icon: Code2,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Business Admin",
    description: "Master strategic management, finance, and leadership skills designed for the modern global economy.",
    duration: "4 Years",
    credits: 120,
    icon: TrendingUp,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    title: "Mechanical Eng.",
    description: "Innovate and design complex systems. From robotics to thermodynamics, shape the physical world.",
    duration: "4 Years",
    credits: 128,
    icon: Zap,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    title: "Medicine",
    description: "Embark on a noble journey of healing. Comprehensive clinical training meets advanced medical research.",
    duration: "6 Years",
    credits: 180,
    icon: Stethoscope,
    color: "text-red-500",
    bg: "bg-red-500/10",
  },
  {
    title: "Architecture",
    description: "Blend art with engineering to create sustainable, aesthetic, and functional living spaces for tomorrow.",
    duration: "5 Years",
    credits: 150,
    icon: Building2,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    title: "Data Science & AI",
    description: "Unlock insights from data. Learn machine learning, big data analytics, and neural networks.",
    duration: "4 Years",
    credits: 120,
    icon: Cpu,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
];

// Facilities
const facilities = [
  { icon: Library, title: "Modern Library", description: "Access over 50,000 physical books and millions of digital resources in our state-of-the-art information center." },
  { icon: Microscope, title: "Research Labs", description: "Conduct groundbreaking research in our advanced laboratories equipped with the latest scientific instrumentation." },
  { icon: Building2, title: "Smart Classrooms", description: "Experience interactive learning in classrooms designed with smart projection and collaborative workspaces." },
  { icon: Wifi, title: "Gigabit Campus", description: "Stay connected anywhere with our seamless, high-speed campus-wide Wi-Fi 6 network coverage." },
];

// Testimonials
const testimonials = [
  {
    text: "This campus system revolutionized our operations, streamlining finance and student management. The cloud-based platform keeps us productive, even remotely.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    name: "Briana Patton",
    role: "Registrar Office",
  },
  {
    text: "Implementing this system was smooth and quick. The customizable, user-friendly interface made faculty training effortless.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    name: "Bilal Ahmed",
    role: "IT Director",
  },
  {
    text: "The student portal is exceptional, providing a one-stop-shop for grades, attendance, and fee payments. Extremely satisfied.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    name: "Saman Malik",
    role: "Senior Student",
  },
  {
    text: "A seamless integration that enhanced our departmental coordination and overall efficiency. Highly recommended for any institution.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    name: "Omar Raza",
    role: "Dean of Faculty",
  },
  {
    text: "Robust features for managing complex schedules and academic calendars. It has transformed our administrative workflow.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    name: "Zainab Hussain",
    role: "Academic Coordinator",
  },
  {
    text: "Exceeded our expectations in automating the admissions process. It streamlined student onboarding and record management.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    name: "Aliza Khan",
    role: "Admissions Head",
  },
  {
    text: "The real-time analytics dashboard provides invaluable insights for performance tracking and institutional growth.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    name: "Farhan Siddiqui",
    role: "Strategy Director",
  },
  {
    text: "A powerful tool that brings parents, students, and teachers together. Communication has never been this effective.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
    name: "Sana Sheikh",
    role: "Parent Association",
  },
  {
    text: "Digital transformation at its best. From online assignments to virtual exams, the system handles everything flawlessly.",
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop",
    name: "Hassan Ali",
    role: "Examinations Officer",
  },
];

// Partners
const partners = [
  { name: "Tervus", isSpecial: true, icon: Cpu, color: "text-purple-500", gradient: "from-purple-600 to-pink-500" },
  { name: "Univ. of Cape Town", icon: GraduationCap, color: "text-blue-600" },
  { name: "Univ. of Nairobi", icon: BookOpen, color: "text-emerald-600" },
  { name: "Cairo University", icon: Building2, color: "text-red-600" },
  { name: "Makerere Univ.", icon: Globe2, color: "text-blue-400" },
  { name: "Univ. of Lagos", icon: Library, color: "text-indigo-600" },
  { name: "Univ. of Ghana", icon: Award, color: "text-yellow-600" },
  { name: "Addis Ababa Univ.", icon: Zap, color: "text-rose-500" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-primary/20">
      <Navbar variant="public" />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-10 bg-[radial-gradient(circle_at_top_right,var(--muted)_0%,transparent_40%)]">
        <ParticlesBackground variant="landing" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center"
          >
            <motion.div variants={fadeInUp}>
              <Badge className="mb-8 px-6 py-2 text-sm md:text-base font-medium bg-primary/10 text-primary border-primary/20 shadow-lg shadow-primary/5 rounded-full backdrop-blur-sm animate-pulse">
                🎓 Admissions Open for 2026 Academic Year
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] drop-shadow-sm whitespace-nowrap"
            >
              Future Ready <span className="gradient-text inline-block">Education.</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed font-light"
            >
              Empowering the next generation of visionaries, innovators, and global leaders.
              Experience a transformative journey where academic excellence meets
              real-world application in a vibrant, inclusive community.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <Link href="/login">
                <motion.div animate={pulseGlow} whileHover={{ scale: 1.1 }}>
                  <Button size="xl" variant="gradient" className="group h-14 px-10 text-lg shadow-2xl shadow-primary/30 rounded-full">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="#courses">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="xl" variant="outline" className="h-14 px-10 text-lg backdrop-blur-sm bg-background/50 hover:bg-background/80 rounded-full border-2 transition-all">
                    Explore Courses
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2 bg-background/50 backdrop-blur-sm"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-primary" />
          </motion.div>
        </motion.div>
      </section>

      {/* Global Impact Section (New Premium Section) */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="outline" className="mb-4">Global Impact</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Creating a <span className="gradient-text">World of Difference</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our institution is more than just a place of learning; it is a hub of innovation and global connection.
                We collaborate with leading organizations worldwide to ensure our curriculum remains at the forefront of industry standards.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "International research collaborations",
                  "Student exchange programs with top universities",
                  "Industry-sponsored innovation labs",
                  "Sustainability initiatives and green campus"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="group rounded-full px-8">
                Learn About Our Mission
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-6 relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10" />
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="bg-background/80 backdrop-blur-xl border-primary/5 hover:border-primary/20 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 rounded-2xl">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                      <div className="mb-4 p-3 rounded-2xl bg-primary/10 text-primary">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="text-3xl font-bold mb-1 gradient-text">
                        <CountingNumber value={stat.number} />
                      </div>
                      <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section id="courses" className="py-24 relative overflow-hidden bg-background">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-3xl -z-10 transform translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp}>
              <Badge className="mb-4" variant="outline">Academic Excellence</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Explore Our <span className="gradient-text">Top Programs</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Choose from over 50 accredited programs designed to foster critical thinking, creativity,
                and technical proficiency.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {popularCourses.map((course, index) => {
              const Icon = course.icon;
              return (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="h-full hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2 group border-primary/5 bg-background shadow-lg rounded-2xl overflow-hidden">
                    <CardHeader className="pb-4">
                      <div className={`w-14 h-14 rounded-2xl ${course.bg} ${course.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-500 shadow-lg shadow-current/10`}>
                        <Icon className="h-7 w-7" />
                      </div>
                      <CardTitle className="group-hover:text-primary transition-colors text-xl font-bold">
                        {course.title}
                      </CardTitle>
                      <CardDescription className="text-base line-clamp-3 mt-2">{course.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border/50">
                        <div className="flex items-center gap-1.5 font-medium">
                          <Clock className="h-4 w-4 text-primary" />
                          {course.duration}
                        </div>
                        <div className="flex items-center gap-1.5 font-medium">
                          <BookOpen className="h-4 w-4 text-primary" />
                          {course.credits} Credits
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-muted/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center max-w-[540px] mx-auto text-center mb-16"
          >
            <Badge className="mb-4" variant="outline">Testimonials</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What our <span className="gradient-text">Users Say</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Discover how our platform is transforming the educational experience.
            </p>
          </motion.div>

          {/* Scrolling Testimonials Grid */}
          <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[740px] overflow-hidden">
            <TestimonialsColumn
              testimonials={testimonials.slice(0, 3)}
              duration={15}
            />
            <TestimonialsColumn
              testimonials={testimonials.slice(3, 6)}
              className="hidden md:block"
              duration={20}
              reverse={true}
            />
            <TestimonialsColumn
              testimonials={testimonials.slice(6, 9)}
              className="hidden lg:block"
              duration={18}
            />
          </div>
        </div>
      </section>

      {/* Trusted Partners (New) */}
      <section className="py-16 bg-background border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-12">
            Trusted by Industry Leaders & Institutions
          </p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20">
            {partners.map((partner, i) => {
              const Icon = partner.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="flex flex-col items-center gap-4 cursor-default group"
                >
                  {Icon && (
                    <div className={`p-4 rounded-2xl bg-card shadow-xl border border-primary/5 group-hover:border-primary/30 transition-all duration-300 animate-pulse`}>
                      <Icon className={`h-8 w-8 ${partner.color}`} />
                    </div>
                  )}
                  {partner.isSpecial ? (
                    <span className={`text-3xl font-black italic tracking-tighter bg-gradient-to-r ${partner.gradient} bg-clip-text text-transparent drop-shadow-sm`}>
                      {partner.name}
                    </span>
                  ) : (
                    <span className="text-lg font-bold text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      {partner.name}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.div variants={fadeInUp}>
              <Badge className="mb-4" variant="outline">Campus Life</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                World-Class <span className="gradient-text">Infrastructure</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Immerse yourself in a learning environment crafted for excellence.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="text-center h-full border-primary/5 bg-background shadow-lg hover:shadow-2xl transition-all duration-500 rounded-2xl group hover:-translate-y-2">
                    <CardContent className="pt-8 pb-8">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3 shadow-lg shadow-primary/5">
                        <Icon className="h-8 w-8" />
                      </div>
                      <h3 className="font-bold text-xl mb-3">{facility.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-sm">{facility.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Location Section with Glowing Map */}
      <section id="about" className="py-24 relative overflow-hidden bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <Badge className="mb-4" variant="outline">Our Location</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Connect from the <span className="gradient-text">Heart of the City</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Strategically positioned in the vibrant Education District, our campus offers the perfect balance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: MapPin, title: "Address", desc: "Tanzania Dar-es-salaam\nIlala Kinyamwezi" },
                  { icon: Phone, title: "Phone", desc: "+255 712 345 678" },
                  { icon: Mail, title: "Email", desc: "admissions@tervus.edu" },
                  { icon: Clock, title: "Hours", desc: "Mon - Fri: 8:00 AM - 6:00 PM\nSat: 9:00 AM - 1:00 PM" }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-muted/50 hover:bg-muted/80 transition-all border border-transparent hover:border-primary/10">
                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary shadow-sm">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-sm mb-1">{item.title}</h4>
                      <p className="text-[13px] text-muted-foreground whitespace-pre-line">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="relative w-full"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden border-8 border-background shadow-2xl shadow-black/10">
                <div className="w-full h-[350px] md:h-[500px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63412.3023847761!2d39.2272368!3d-6.822896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c49f87c1ac7f9%3A0xf68e61fb232f30b9!2sIlala%2C%20Dar%20es%20Salaam%2C%20Tanzania!5e0!3m2!1sen!2s!4v1704900000000!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Section (New) */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden p-1 bg-gradient-to-r from-primary via-blue-500 to-primary">
            <div className="bg-background rounded-[22px] p-8 md:p-16 text-center relative overflow-hidden">
              <ParticlesBackground variant="default" className="opacity-70" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Connected</h2>
                <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                  Subscribe to our newsletter to receive the latest updates on admissions, events, and academic breakthroughs.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <Input placeholder="Enter your email" className="h-12 bg-muted/50 border-border" />
                  <Button size="lg" className="h-12 px-8">Subscribe</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
