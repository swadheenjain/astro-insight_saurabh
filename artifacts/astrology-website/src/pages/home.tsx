import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Star, Moon, Sun, Compass, Sparkles, BookOpen, Users, Award, MoveRight, ChevronDown, Phone, Mail, MapPin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { CosmicCharts } from "@/components/cosmic-charts";

const bookingSchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  phone: z.string().min(7, { message: "Phone number is required" }),
  service: z.string().min(1, { message: "Please select a service" }),
  dob: z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/, { message: "Enter date as DD/MM/YYYY" }),
  timeOfBirth: z.string().min(1, { message: "Time of birth is required" }),
  ampm: z.enum(["AM", "PM"]),
  placeOfBirth: z.string().min(2, { message: "Place of birth is required" }),
  state: z.string().min(2, { message: "State is required" }),
  country: z.string().min(2, { message: "Country is required" }),
  message: z.string().min(10, { message: "Please provide some context" }),
});

export default function Home() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof bookingSchema>>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "birth-chart",
      dob: "",
      timeOfBirth: "",
      ampm: "AM",
      placeOfBirth: "",
      state: "",
      country: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof bookingSchema>) {
    try {
      await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
    } catch {
      // Silently continue — WhatsApp still opens even if DB save fails
    }

    const message = [
      `*New Consultation Request — Saurabh Ajmera Astrology*`,
      ``,
      `*Name:* ${values.name}`,
      `*Email:* ${values.email}`,
      `*Phone:* ${values.phone}`,
      ``,
      `*Service Requested:* ${values.service.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}`,
      ``,
      `*Date of Birth:* ${values.dob}`,
      `*Time of Birth:* ${values.timeOfBirth} ${values.ampm}`,
      `*Place of Birth:* ${values.placeOfBirth}`,
      `*State:* ${values.state}`,
      `*Country:* ${values.country}`,
      ``,
      `*Message:*`,
      values.message,
    ].join("\n");

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/917838091470?text=${encoded}`, "_blank");
  }

  const services = [
    { title: "Birth Chart Analysis", icon: Moon, desc: "A comprehensive reading of your natal chart — uncovering your personality, destiny, life purpose, and karmic blueprint." },
    { title: "Career & Finance Guidance", icon: Compass, desc: "Strategic planetary insights to navigate career transitions, business timing, financial growth, and professional milestones." },
    { title: "Marriage & Relationship Guidance", icon: Star, desc: "Compatibility analysis, timing of marriage, and harmony in relationships using synastry and composite chart techniques." },
    { title: "Muhurat", icon: Sun, desc: "Selection of auspicious dates and times for weddings, business launches, property purchases, travel, and all important beginnings." },
    { title: "Education Counselling", icon: BookOpen, desc: "Identify your strongest fields of study, the right timing for exams and admissions, and the academic path aligned with your chart." },
    { title: "Annual Horoscope", icon: Sparkles, desc: "A detailed year-ahead forecast based on planetary transits and dashas — revealing opportunities, challenges, and key life themes." },
    { title: "Gem Stone & Rudraksha Recommendation", icon: Award, desc: "Personalised recommendations for gemstones and Rudraksha beads based on your natal chart to strengthen beneficial planetary energies." },
    { title: "Prashna Kundli", icon: Users, desc: "Instant answers to your burning questions using the ancient Prashna (Horary) system — no birth details required." },
  ];

  return (
    <main className="min-h-screen bg-background overflow-hidden selection:bg-primary/30">
      
      {/* Top Contact Bar */}
      <div className="relative z-50 bg-background/95 border-b border-primary/20 backdrop-blur-sm">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-x-6 gap-y-1 py-2 text-xs text-muted-foreground">
            <a href="tel:+917838091470" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Phone size={11} className="text-primary/70" />
              +91-7838091470
            </a>
            <a href="mailto:saurabhajmera86@gmail.com" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Mail size={11} className="text-primary/70" />
              saurabhajmera86@gmail.com
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin size={11} className="text-primary/70 shrink-0" />
              Alpha Corp Gurgaon One, Sector 84, Gurgaon – 122004, India
            </span>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 mix-blend-screen opacity-40">
        <img src="/images/parchment.png" alt="" className="w-full h-full object-cover" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[100svh] flex flex-col justify-center pt-20 pb-32 z-10 overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: yBg }}
        >
          <img src="/images/hero-bg.png" alt="Celestial Background" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        </motion.div>

        <div className="container relative z-10 mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ opacity: opacityHero }}
            className="max-w-4xl flex flex-col items-center"
          >
            <div className="mb-6 relative w-32 h-32 md:w-40 md:h-40">
              <img src="/images/mandala.png" alt="Sacred Geometry" className="w-full h-full object-contain animate-[spin_60s_linear_infinite]" />
            </div>
            
            <p className="text-primary tracking-[0.2em] uppercase text-sm md:text-base mb-4 font-sans">
              Vedic Astrology Consultant
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-gradient-gold mb-6 leading-tight">
              Saurabh Ajmera
            </h1>
            <p className="text-lg md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              Bridging ancient Vedic wisdom with the challenges of modern life. Find clarity in your career, relationships, and soul's purpose.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-serif tracking-widest uppercase px-8 h-14 text-sm w-full sm:w-auto" onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}>
                Book Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 font-serif tracking-widest uppercase px-8 h-14 text-sm w-full sm:w-auto backdrop-blur-sm" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
                Meet Saurabh
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary/50 animate-bounce"
        >
          <ChevronDown size={32} strokeWidth={1} />
        </motion.div>
      </section>

      {/* Stats / Social Proof Strip */}
      <section className="relative z-20 border-y border-primary/20 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-primary/10">
            <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.1 }}>
              <div className="text-4xl font-serif text-primary mb-2">10+</div>
              <div className="text-xs tracking-widest uppercase text-muted-foreground">Years Experience</div>
            </motion.div>
            <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.2 }}>
              <div className="text-4xl font-serif text-primary mb-2">1000+</div>
              <div className="text-xs tracking-widest uppercase text-muted-foreground">Clients Guided</div>
            </motion.div>
            <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.3 }}>
              <div className="text-4xl font-serif text-primary mb-2">Vedic</div>
              <div className="text-xs tracking-widest uppercase text-muted-foreground">Specialization</div>
            </motion.div>
            <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.4 }}>
              <div className="text-4xl font-serif text-primary mb-2">Global</div>
              <div className="text-xs tracking-widest uppercase text-muted-foreground">Client Base</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative z-10 py-32 bg-background" id="services">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-serif text-gradient-gold mb-4">Areas of Guidance</h2>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.6 }}
              >
                <Card className="bg-secondary/50 border-primary/10 hover:border-primary/30 transition-colors duration-500 overflow-hidden group h-full">
                  <CardContent className="p-8 relative h-full flex flex-col">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                      <service.icon size={100} />
                    </div>
                    <service.icon className="text-primary mb-6" size={32} strokeWidth={1.5} />
                    <h3 className="text-xl font-serif text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground font-light leading-relaxed">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CosmicCharts />

      {/* About Section */}
      <section className="relative z-10 py-32 overflow-hidden" id="about">
        <div className="absolute inset-0 bg-secondary/30" />
        <div className="container relative mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-sm overflow-hidden relative border border-primary/20 p-2">
                <div className="absolute inset-0 bg-primary/10" />
                <img src="/images/saurabh.jpeg" alt="Saurabh Ajmera" className="w-full h-full object-cover object-top" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 opacity-30 pointer-events-none">
                <img src="/images/mandala.png" alt="" className="animate-[spin_40s_linear_infinite]" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-5xl font-serif text-gradient-gold mb-6">The Journey to the Stars</h2>
              <p className="text-lg text-muted-foreground font-light mb-5 leading-relaxed">
                For over a decade, the stars have guided my journey — and through them, I've helped thousands find clarity in theirs.
              </p>
              <p className="text-lg text-muted-foreground font-light mb-5 leading-relaxed">
                My tryst with astrology began not in a classroom, but in a moment of wonder. Years ago, a pandit ji prepared my birth Kundali. What struck me wasn't just the chart itself — it was how accurate it was. Event after event, phase after phase, my life seemed to be unfolding almost exactly as the stars had mapped it out. It puzzled me deeply. How could planetary positions at the time of my birth hold such precise answers about my personality, my struggles, my path?
              </p>
              <p className="text-lg text-muted-foreground font-light mb-8 leading-relaxed italic">
                That curiosity became an obsession. And that obsession became a calling.
              </p>

              <h3 className="font-serif text-2xl text-primary mb-4">My Approach — More Than Predictions</h3>
              <p className="text-lg text-muted-foreground font-light mb-6 leading-relaxed">
                Over 10+ years and 1,000+ consultations, I've come to believe that astrology is not about telling you what will happen — it's about helping you understand <em>why</em>, and what to do with it.
              </p>
              <p className="text-lg text-muted-foreground font-light mb-8 leading-relaxed">
                Every session with me begins with deep study of your chart. I don't rush. I sit with your Kundali, understand the interplay of planets, houses, and dashas — before I say a single word to you.
              </p>

              <p className="text-sm uppercase tracking-widest text-primary/70 mb-5">Here's what you can expect from a consultation with Saurabh:</p>

              <div className="space-y-6 mb-8">
                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/10 p-2 rounded-full h-fit shrink-0">
                    <Star size={18} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-foreground mb-1">Karma Alignment</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">Your chart is a map of your karmic blueprint. I help you understand which actions, habits, and choices are naturally aligned with your planetary energy — and which ones are working against you. Small shifts in alignment can create profound changes in outcomes.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/10 p-2 rounded-full h-fit shrink-0">
                    <BookOpen size={18} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-foreground mb-1">Identifying Your Flourishing Zones</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">Every chart has areas of natural strength and abundance — career, relationships, creativity, wealth. I help you identify these clearly so you can invest your energy where the universe is already rooting for you.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/10 p-2 rounded-full h-fit shrink-0">
                    <Award size={18} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-foreground mb-1">Honest Conversations About Difficult Areas</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">No chart is without its challenges. Where there are difficult planetary combinations, I don't hide them — but I also don't leave you in fear. My job is to prepare you mentally and emotionally, so that when a tough phase arrives, you meet it with awareness and not panic. Forewarned is forearmed.</p>
                  </div>
                </div>
              </div>

              <h3 className="font-serif text-2xl text-primary mb-4">Why People Come Back to Saurabh</h3>
              <p className="text-lg text-muted-foreground font-light mb-5 leading-relaxed">
                My clients often tell me that what sets my consultations apart is that they leave feeling <em>equipped</em>, not just informed. Astrology, in my practice, is a tool for self-awareness — not a fatalistic verdict.
              </p>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                Whether you're at a crossroads in career, navigating relationships, or simply trying to understand why life feels stuck — your Kundali holds answers that are uniquely yours. I'm here to help you read them.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 py-32 bg-secondary/20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-serif text-gradient-gold mb-4">The Consultation Process</h2>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto mb-6"></div>
            <p className="text-muted-foreground font-light max-w-2xl mx-auto">A structured, deeply personalized approach to understanding your cosmic blueprint.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-px bg-primary/20" />
            
            {[
              { step: "01", title: "Submit Details", desc: "Share your exact birth details (date, time, and place) along with your current concerns.", onClick: () => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' }) },
              { step: "02", title: "Chart Analysis", desc: "Saurabh spends time meditating and deeply analyzing your natal chart and current planetary periods before you meet.", onClick: undefined },
              { step: "03", title: "Live Session", desc: "A focused 30-minute virtual consultation offering clarity, timing, and actionable remedies. ₹1,100 per session.", onClick: undefined }
            ].map((process, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className={`relative text-center ${process.onClick ? 'cursor-pointer group' : ''}`}
                onClick={process.onClick}
              >
                <div className={`w-24 h-24 mx-auto bg-background border border-primary/30 rounded-full flex items-center justify-center font-serif text-2xl text-primary mb-6 relative z-10 shadow-[0_0_30px_rgba(212,175,55,0.1)] ${process.onClick ? 'group-hover:bg-primary/10 group-hover:shadow-[0_0_40px_rgba(212,175,55,0.25)] transition-all duration-300' : ''}`}>
                  {process.step}
                </div>
                <h3 className={`text-xl font-serif mb-3 ${process.onClick ? 'text-primary group-hover:underline underline-offset-4' : 'text-foreground'}`}>{process.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">{process.desc}</p>
                {process.onClick && <p className="text-xs text-primary/60 mt-2 tracking-wide uppercase">Click to book →</p>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-5xl font-serif text-gradient-gold mb-16">Voices of Clarity</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "Saurabh's reading of my career transit was unnervingly accurate. He advised me to wait 3 months before starting my business, and it made all the difference.", author: "Vikram S.", role: "Entrepreneur" },
              { text: "I approached him during a severe marriage crisis. His calm, non-judgmental analysis of our charts gave us a completely new perspective on our karmic ties.", author: "Priya M.", role: "Architect" },
              { text: "Unlike other astrologers who induce fear, Saurabh brings peace. His session felt like therapy guided by the stars. Truly profound experience.", author: "Amit D.", role: "Software Engineer" }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-secondary/30 p-8 border border-primary/10 relative"
              >
                <div className="text-primary text-4xl font-serif absolute top-4 left-6 opacity-20">"</div>
                <p className="text-muted-foreground italic mb-6 relative z-10">"{testimonial.text}"</p>
                <div className="border-t border-primary/20 pt-4 mt-auto">
                  <div className="font-serif text-foreground">{testimonial.author}</div>
                  <div className="text-xs text-primary uppercase tracking-wider">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking / Contact */}
      <section className="relative z-10 py-32 border-t border-primary/20" id="booking">
        <div className="absolute inset-0 bg-background" />
        <div className="container relative mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="bg-secondary/50 border border-primary/20 p-8 md:p-16 rounded-sm shadow-2xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif text-gradient-gold mb-4">Seek Cosmic Counsel</h2>
              <p className="text-muted-foreground">Request a private consultation. Sessions are conducted virtually worldwide.</p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary font-serif tracking-widest uppercase text-xs">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" className="bg-background/50 border-primary/20 focus-visible:ring-primary h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary font-serif tracking-widest uppercase text-xs">Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="your@email.com" className="bg-background/50 border-primary/20 focus-visible:ring-primary h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary font-serif tracking-widest uppercase text-xs">Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="+91 98765 43210" className="bg-background/50 border-primary/20 focus-visible:ring-primary h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {/* Birth Details */}
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="dob"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary font-serif tracking-widest uppercase text-xs">Date of Birth</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="DD/MM/YYYY"
                            maxLength={10}
                            className="bg-background/50 border-primary/20 focus-visible:ring-primary h-12"
                            {...field}
                            onChange={(e) => {
                              let v = e.target.value.replace(/\D/g, "");
                              if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
                              if (v.length >= 6) v = v.slice(0, 5) + "/" + v.slice(5, 9);
                              field.onChange(v);
                            }}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div>
                    <label className="text-primary font-serif tracking-widest uppercase text-xs block mb-2">Time of Birth</label>
                    <div className="flex gap-2">
                      <FormField
                        control={form.control}
                        name="timeOfBirth"
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <Input
                                placeholder="HH:MM"
                                maxLength={5}
                                className="bg-background/50 border-primary/20 focus-visible:ring-primary h-12"
                                {...field}
                                onChange={(e) => {
                                  let v = e.target.value.replace(/\D/g, "");
                                  if (v.length >= 3) v = v.slice(0, 2) + ":" + v.slice(2, 4);
                                  field.onChange(v);
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="ampm"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <select
                                className="h-12 rounded-md border border-primary/20 bg-background/50 px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary w-20"
                                {...field}
                              >
                                <option value="AM">AM</option>
                                <option value="PM">PM</option>
                              </select>
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <FormField
                    control={form.control}
                    name="placeOfBirth"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary font-serif tracking-widest uppercase text-xs">Place of Birth</FormLabel>
                        <FormControl>
                          <Input placeholder="City / Town" className="bg-background/50 border-primary/20 focus-visible:ring-primary h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary font-serif tracking-widest uppercase text-xs">State</FormLabel>
                        <FormControl>
                          <Input placeholder="State / Province" className="bg-background/50 border-primary/20 focus-visible:ring-primary h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-primary font-serif tracking-widest uppercase text-xs">Country</FormLabel>
                        <FormControl>
                          <Input placeholder="Country" className="bg-background/50 border-primary/20 focus-visible:ring-primary h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary font-serif tracking-widest uppercase text-xs">Area of Focus</FormLabel>
                      <FormControl>
                        <select 
                          className="flex h-12 w-full rounded-md border border-primary/20 bg-background/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          {...field}
                        >
                          <option value="birth-chart">Birth Chart Analysis</option>
                          <option value="career-finance">Career & Finance Guidance</option>
                          <option value="marriage-relationship">Marriage & Relationship Guidance</option>
                          <option value="muhurat">Muhurat</option>
                          <option value="education">Education Counselling</option>
                          <option value="annual-horoscope">Annual Horoscope</option>
                          <option value="gemstone-rudraksha">Gem Stone & Rudraksha Recommendation</option>
                          <option value="prashna-kundli">Prashna Kundli</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary font-serif tracking-widest uppercase text-xs">Brief Context</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Briefly describe what you are seeking guidance on..." 
                          className="bg-background/50 border-primary/20 focus-visible:ring-primary min-h-[120px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="pt-4 flex justify-center">
                  <Button type="submit" size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-serif tracking-widest uppercase px-12 h-14 w-full md:w-auto">
                    Request Booking <MoveRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-primary/10 py-12 bg-background z-20 relative">
        <div className="container mx-auto px-6 text-center">
          <div className="w-16 h-16 mx-auto mb-6 opacity-50">
             <img src="/images/mandala.png" alt="" />
          </div>
          <div className="font-serif text-2xl text-gradient-gold mb-2">Saurabh Ajmera</div>
          <div className="text-muted-foreground text-sm tracking-widest uppercase mb-8">Vedic Astrology Consultant</div>
          <div className="text-muted-foreground/50 text-xs">
            © {new Date().getFullYear()} Saurabh Ajmera. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}