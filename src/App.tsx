import { motion, AnimatePresence } from "motion/react";
import { 
  School, 
  History, 
  MapPin, 
  Users, 
  ChevronRight, 
  Globe, 
  Cpu, 
  Zap,
  BookOpen,
  Award
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const HARVARD_SCHOOLS = [
  { name: "Harvard College", year: 1636, desc: "Bakalavr ta'limi markazi." },
  { name: "Harvard Business School", year: 1908, desc: "Dunyoning yetakchi biznes maktabi." },
  { name: "Harvard Law School", year: 1817, desc: "Huquq sohasidagi eng qadimgi maktab." },
  { name: "Harvard Medical School", year: 1782, desc: "Tibbiyot tadqiqotlari markazi." },
  { name: "Harvard School of Engineering", year: 2007, desc: "Kelajak texnologiyalari markazi." },
];

const ALUMNI = [
  { name: "Barack Obama", role: "AQSHning 44-prezidenti", img: "https://picsum.photos/seed/obama/200/200" },
  { name: "Bill Gates", role: "Microsoft asoschisi", img: "https://picsum.photos/seed/gates/200/200" },
  { name: "Mark Zuckerberg", role: "Meta asoschisi", img: "https://picsum.photos/seed/zuck/200/200" },
  { name: "Natalie Portman", role: "Oskar mukofoti sovrindori", img: "https://picsum.photos/seed/portman/200/200" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen grid-bg relative">
      <div className="scanline" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-harvard-crimson rounded-sm flex items-center justify-center neon-border">
            <span className="text-white font-bold text-xl">H</span>
          </div>
          <span className="font-mono font-bold tracking-tighter text-xl hidden sm:block">HARVARD_OS v2.0</span>
        </div>
        <div className="flex gap-4">
          <Button variant="ghost" className="text-xs font-mono hover:text-harvard-neon" onClick={() => setActiveTab("home")}>[ HOME ]</Button>
          <Button variant="ghost" className="text-xs font-mono hover:text-harvard-neon" onClick={() => setActiveTab("data")}>[ DATA_CORE ]</Button>
        </div>
      </nav>

      <main className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === "home" ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Hero Section */}
              <section className="text-center space-y-6 py-12">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="inline-block"
                >
                  <Badge variant="outline" className="border-harvard-neon text-harvard-neon px-4 py-1 font-mono animate-pulse">
                    ESTABLISHED 1636
                  </Badge>
                </motion.div>
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter neon-glow">
                  HARVARD<br />UNIVERSITY
                </h1>
                <p className="text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed">
                  Dunyoning eng qadimgi va nufuzli ta'lim dargohi. Kelajak intellektual poydevori shu yerda quriladi.
                </p>
                <div className="flex justify-center gap-4 pt-4">
                  <Button className="bg-harvard-crimson hover:bg-harvard-neon text-white px-8 py-6 text-lg rounded-none neon-border transition-all" onClick={() => setActiveTab("data")}>
                    TIZIMGA KIRISH <ChevronRight className="ml-2" />
                  </Button>
                </div>
              </section>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: <Users />, label: "TALABALAR", value: "23,000+" },
                  { icon: <Globe />, label: "MAMLAKATLAR", value: "150+" },
                  { icon: <Award />, label: "NOBEL MUKOFOTI", value: "161" },
                ].map((stat, i) => (
                  <Card key={i} className="glass-panel border-white/10 overflow-hidden group">
                    <CardContent className="p-8 flex items-center gap-6">
                      <div className="p-4 bg-white/5 rounded-full text-harvard-neon group-hover:scale-110 transition-transform">
                        {stat.icon}
                      </div>
                      <div>
                        <p className="text-xs font-mono text-white/40 tracking-widest">{stat.label}</p>
                        <p className="text-3xl font-bold">{stat.value}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="data"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <Cpu className="text-harvard-neon w-8 h-8" />
                <h2 className="text-3xl font-bold tracking-tight font-mono">CENTRAL_DATABASE</h2>
              </div>

              <Tabs defaultValue="history" className="w-full">
                <TabsList className="bg-white/5 border border-white/10 p-1 mb-8">
                  <TabsTrigger value="history" className="data-[state=active]:bg-harvard-crimson font-mono text-xs">HISTORY</TabsTrigger>
                  <TabsTrigger value="schools" className="data-[state=active]:bg-harvard-crimson font-mono text-xs">SCHOOLS</TabsTrigger>
                  <TabsTrigger value="campus" className="data-[state=active]:bg-harvard-crimson font-mono text-xs">CAMPUS</TabsTrigger>
                  <TabsTrigger value="alumni" className="data-[state=active]:bg-harvard-crimson font-mono text-xs">ALUMNI</TabsTrigger>
                </TabsList>

                <TabsContent value="history">
                  <Card className="glass-panel border-white/10">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <History className="text-harvard-neon" /> TARIXIY TIMELINE
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-[400px] pr-4">
                        <div className="space-y-8 relative before:absolute before:left-4 before:top-0 before:bottom-0 before:w-px before:bg-white/10">
                          {[
                            { year: "1636", event: "Harvard kolleji tashkil etildi. Bu AQSHdagi eng birinchi oliy ta'lim muassasasi." },
                            { year: "1780", event: "Massachusets konstitutsiyasi bilan universitet maqomini oldi." },
                            { year: "1817", event: "Harvard huquq maktabi (Law School) ochildi." },
                            { year: "1908", event: "Harvard biznes maktabi (Business School) tashkil etildi." },
                            { year: "2020", event: "Raqamli transformatsiya davri: Onlayn ta'lim va AI tadqiqotlari kuchaytirildi." },
                          ].map((item, i) => (
                            <div key={i} className="relative pl-12 group">
                              <div className="absolute left-3 top-1.5 w-2 h-2 rounded-full bg-harvard-neon group-hover:scale-150 transition-transform shadow-[0_0_8px_var(--color-harvard-neon)]" />
                              <h3 className="text-xl font-bold text-harvard-neon font-mono">{item.year}</h3>
                              <p className="text-white/70 mt-1">{item.event}</p>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="schools">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {HARVARD_SCHOOLS.map((school, i) => (
                      <Card key={i} className="glass-panel border-white/10 hover:border-harvard-neon/50 transition-colors">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <School className="text-harvard-neon mb-2" />
                            <Badge variant="secondary" className="font-mono text-[10px]">{school.year}</Badge>
                          </div>
                          <CardTitle className="text-lg">{school.name}</CardTitle>
                          <CardDescription className="text-white/50">{school.desc}</CardDescription>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="campus">
                  <Card className="glass-panel border-white/10 overflow-hidden">
                    <div className="h-64 bg-[url('https://picsum.photos/seed/harvard-campus/1200/400')] bg-cover bg-center relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                      <div className="absolute bottom-6 left-6">
                        <Badge className="bg-harvard-neon mb-2">CAMBRIDGE, MA</Badge>
                        <h3 className="text-3xl font-bold">KAMPUS HAYOTI</h3>
                      </div>
                    </div>
                    <CardContent className="p-8">
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1" className="border-white/10">
                          <AccordionTrigger className="hover:text-harvard-neon">Harvard Yard</AccordionTrigger>
                          <AccordionContent className="text-white/60">
                            Universitetning eng qadimgi qismi. Bu yerda birinchi kurs talabalari yashaydi va mashhur Jon Harvard haykali joylashgan.
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2" className="border-white/10">
                          <AccordionTrigger className="hover:text-harvard-neon">Kutubxonalar</AccordionTrigger>
                          <AccordionContent className="text-white/60">
                            Harvard kutubxonalar tizimi dunyodagi eng yirik akademik kutubxona hisoblanadi (20 milliondan ortiq jild).
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3" className="border-white/10">
                          <AccordionTrigger className="hover:text-harvard-neon">Laboratoriyalar</AccordionTrigger>
                          <AccordionContent className="text-white/60">
                            Eng zamonaviy kvant hisoblash va biotexnologiya laboratoriyalari butun dunyodan olimlarni jalb qiladi.
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="alumni">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {ALUMNI.map((person, i) => (
                      <motion.div 
                        key={i}
                        whileHover={{ y: -10 }}
                        className="text-center space-y-4"
                      >
                        <div className="relative inline-block">
                          <img 
                            src={person.img} 
                            alt={person.name} 
                            className="w-32 h-32 rounded-full border-2 border-white/10 grayscale hover:grayscale-0 transition-all duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-harvard-crimson rounded-full flex items-center justify-center border-2 border-black">
                            <Zap className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">{person.name}</h4>
                          <p className="text-xs text-white/40 uppercase tracking-tighter">{person.role}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/10 py-12 px-4 glass-panel">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-harvard-crimson rounded-sm" />
              <span className="font-bold tracking-tighter">HARVARD UNIVERSITY</span>
            </div>
            <p className="text-xs text-white/30 font-mono">© 2026 QUANTUM_EDITION. ALL RIGHTS RESERVED.</p>
          </div>
          <div className="flex gap-8 text-xs font-mono text-white/40">
            <a href="#" className="hover:text-harvard-neon transition-colors">[ PRIVACY_POLICY ]</a>
            <a href="#" className="hover:text-harvard-neon transition-colors">[ SYSTEM_STATUS ]</a>
            <a href="#" className="hover:text-harvard-neon transition-colors">[ CONTACT_NODE ]</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
