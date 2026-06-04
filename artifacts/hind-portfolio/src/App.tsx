import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Mail, Phone, Instagram, BarChart3, PenTool, Search, Layout, Target, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <span className="font-serif font-bold text-2xl text-primary tracking-tight">هند.</span>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">النبذة</a>
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">الخدمات</a>
            <a href="#portfolio" className="text-sm font-medium hover:text-primary transition-colors">الأعمال</a>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">الخطط</a>
          </div>
          <Button asChild className="rounded-full px-6 font-bold">
            <a href="#contact">تواصل معي</a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 flex items-center justify-center min-h-[90vh]">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/50 to-background z-10" />
          <img 
            src="/hero-bg.png" 
            alt="Digital Marketing Background" 
            className="w-full h-full object-cover object-center opacity-40 mix-blend-multiply dark:mix-blend-screen"
          />
        </div>
        
        <div className="container max-w-5xl mx-auto text-center relative z-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.div variants={fadeInUp} className="inline-block mb-4">
              <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold border border-primary/20">
                شريكتك الاستراتيجية في النمو الرقمي
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-serif font-black leading-tight text-foreground">
              حوّل أفكارك إلى <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                حضور رقمي قوي
              </span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              أنا هند محمد، مسوّقة رقمية محترفة أجمع بين الإبداع والبيانات لتحقيق أهدافك. أبني علامات تجارية تصنع الفارق وتحقق نتائج فعلية ملموسة.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="pt-8 flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" className="rounded-full px-8 text-base h-14 bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/25" asChild>
                <a href="#contact">ابدأ مشروعك الآن <ArrowLeft className="ml-2 w-5 h-5 mr-2" /></a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 text-base h-14 font-bold border-2 border-primary/20 hover:bg-primary/5" asChild>
                <a href="#portfolio">شاهد أعمالي</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-muted/50">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">النبذة الشخصية</h2>
            <div className="bg-background rounded-3xl p-8 md:p-12 shadow-xl border border-border/50 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-primary to-secondary" />
              <p className="text-xl md:text-2xl leading-relaxed text-foreground/80 font-medium">
                بخبرة تزيد عن <span className="text-primary font-bold">٥ سنوات</span> في عالم التسويق الرقمي، أعمل كشريك استراتيجي للعلامات التجارية الطموحة. تكمن خبرتي في بناء استراتيجيات وسائل التواصل الاجتماعي، صناعة محتوى إبداعي يلامس الجمهور، وإدارة حملات إعلانية مدفوعة (عبر منصات Meta و Google) تركز بشكل صارم على العائد على الاستثمار (ROI). أؤمن بأن التسويق الناجح هو فن مدعوم بلغة الأرقام والتحليلات الدقيقة.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">خدماتي</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">حلول تسويقية متكاملة مصممة خصيصاً لدفع نمو أعمالك</p>
          </div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {[
              { icon: Target, title: "إدارة التواصل الاجتماعي", desc: "بناء مجتمع متفاعل وإدارة قنواتك بفعالية واحترافية" },
              { icon: BarChart3, title: "إعلانات ميتا وجوجل", desc: "حملات مدفوعة موجهة ومحسنة لتحقيق أعلى عائد (ROI)" },
              { icon: PenTool, title: "تسويق المحتوى", desc: "صناعة محتوى جذاب يعكس هوية علامتك ويجذب جمهورك" },
              { icon: Layout, title: "بناء الهوية البصرية", desc: "تطوير هوية بصرية قوية ومتماسكة تبرز قيمتك التنافسية" },
              { icon: Search, title: "تحسين محركات البحث", desc: "استراتيجيات SEO متقدمة لرفع تصنيفك وزيادة الزيارات العضوية" },
              { icon: LineChart, title: "التقارير والتحليلات", desc: "قراءة دقيقة للبيانات وتقديم تقارير دورية لقياس الأداء" }
            ].map((service, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="p-8 h-full hover:shadow-lg transition-shadow border-border/50 group bg-background">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold font-serif mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">أعمالي</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">قصص نجاح من واقع الأرقام والنتائج</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            {[
              {
                title: "زيادة المبيعات لمتجر إلكتروني",
                metric: "+١٨٠٪",
                metricLabel: "نمو في المبيعات",
                brandType: "تجارة إلكترونية (أزياء)",
                desc: "إعادة هيكلة حملات الأداء على منصة Meta واستخدام استراتيجيات إعادة الاستهداف الديناميكي."
              },
              {
                title: "بناء مجتمع تفاعلي",
                metric: "٥٠ ألف",
                metricLabel: "متابع جديد",
                brandType: "تطبيق تقني",
                desc: "إطلاق حملة تسويق بالمحتوى والتعاون مع المؤثرين لزيادة الوعي وتحميلات التطبيق خلال ٣ أشهر."
              },
              {
                title: "تخفيض تكلفة الاستحواذ",
                metric: "-٤٠٪",
                metricLabel: "تكلفة العميل (CPA)",
                brandType: "خدمات صحية",
                desc: "تحسين شامل لحملات إعلانات شبكة البحث (Google Search) وتطوير صفحات الهبوط لزيادة التحويل."
              },
              {
                title: "إطلاق علامة تجارية جديدة",
                metric: "٣ مليون",
                metricLabel: "مشاهدة (Reach)",
                brandType: "قطاع الأغذية",
                desc: "تصميم وتنفيذ استراتيجية إطلاق متكاملة أدت إلى تحقيق مبيعات تفوق المتوقع بنسبة ٦٠٪."
              }
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="p-8 h-full border-border/50 hover:border-primary/50 transition-colors relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full -z-10 group-hover:bg-secondary/10 transition-colors" />
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-sm font-bold text-secondary mb-2 block">{item.brandType}</span>
                      <h3 className="text-2xl font-bold font-serif">{item.title}</h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-8">{item.desc}</p>
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-black text-primary font-serif">{item.metric}</span>
                    <span className="text-sm text-foreground/80 font-medium mb-1">{item.metricLabel}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">الخطط التسويقية</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">خيارات مرنة تتناسب مع حجم ومرحلة نمو عملك</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {[
              {
                name: "خطة البداية",
                desc: "مثالية للمشاريع الناشئة التي تبحث عن بناء حضور أولي.",
                features: ["إدارة حسابين تواصل اجتماعي", "٨ منشورات شهرياً", "ردود أساسية", "تقرير شهري مبسط"]
              },
              {
                name: "خطة النمو",
                desc: "للأعمال التي تسعى لتوسيع قاعدة عملائها وزيادة مبيعاتها.",
                popular: true,
                features: ["إدارة ٣ حسابات", "١٥ منشور شهرياً", "إدارة حملة إعلانية واحدة", "تصميم الهوية البصرية للحسابات", "تقرير أداء تفصيلي"]
              },
              {
                name: "الخطة المتكاملة",
                desc: "حلول شاملة للعلامات التجارية التي تستهدف الهيمنة على السوق.",
                features: ["إدارة قنوات غير محدودة", "محتوى يومي مبتكر", "إدارة حملات Meta و Google", "استراتيجية SEO متكاملة", "تقارير أسبوعية وجلسات استشارية"]
              }
            ].map((plan, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className={`p-8 h-full flex flex-col relative ${plan.popular ? 'border-primary shadow-xl scale-105 z-10' : 'border-border/50'}`}>
                  {plan.popular && (
                    <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-primary to-secondary" />
                  )}
                  {plan.popular && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                      الأكثر طلباً
                    </span>
                  )}
                  <h3 className="text-2xl font-bold font-serif mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-8 min-h-[3rem]">{plan.desc}</p>
                  
                  <ul className="space-y-4 mb-8 flex-grow">
                    {plan.features.map((feat, fi) => (
                      <li key={fi} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        <span className="font-medium text-foreground/90">{feat}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className="w-full font-bold h-12 text-base rounded-xl" 
                    variant={plan.popular ? "default" : "outline"}
                  >
                    اطلب الخطة
                  </Button>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">شركاء النجاح</h2>
          </div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {[
              {
                text: "هند لم تكن مجرد مسوقة، بل شريك حقيقي اهتم بنجاح مشروعنا كأنه مشروعها. تضاعفت مبيعاتنا خلال ٤ أشهر فقط.",
                author: "أحمد العتيبي",
                role: "المدير التنفيذي، متجر روعة"
              },
              {
                text: "دقة في تحليل البيانات وقدرة مذهلة على قراءة توجهات السوق. استراتيجياتها غيّرت مسار تواجدنا الرقمي بالكامل.",
                author: "سارة فهد",
                role: "مؤسسة تطبيق مسار"
              },
              {
                text: "العمل مع هند تجربة استثنائية. الإبداع في المحتوى والاحترافية في إدارة الحملات الإعلانية جعلتها خيارنا الأول والوحيد.",
                author: "خالد عبدالرحمن",
                role: "مدير التسويق، مجموعة الآفاق"
              }
            ].map((testimonial, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="p-8 h-full bg-white/10 border-white/20 backdrop-blur-sm text-white">
                  <div className="flex gap-1 mb-6 text-accent">
                    {[1,2,3,4,5].map(star => (
                      <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-lg leading-relaxed mb-6 font-medium">"{testimonial.text}"</p>
                  <div>
                    <h4 className="font-bold font-serif text-lg">{testimonial.author}</h4>
                    <p className="text-white/70 text-sm">{testimonial.role}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 bg-card border border-border/50 rounded-3xl p-8 md:p-12 shadow-2xl"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">لنبدأ قصة نجاح جديدة</h2>
              <p className="text-muted-foreground text-lg mb-10">
                سواء كنت تمتلك فكرة مشروع أو ترغب في تطوير أعمالك الحالية، أنا هنا لمساعدتك. تواصل معي ودعنا نناقش كيف يمكننا تحقيق أهدافك.
              </p>
              
              <div className="space-y-6">
                <a href="#" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">hello@hindmohammed.com</span>
                </a>
                <a href="#" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">+966 50 123 4567</span>
                </a>
                <a href="#" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">@hind.marketing</span>
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">الاسم</Label>
                <Input id="name" placeholder="أدخل اسمك الكريم" className="h-12 bg-muted/50 border-border/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <Input id="email" type="email" placeholder="example@domain.com" className="h-12 bg-muted/50 border-border/50 text-left" dir="ltr" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">رسالتك</Label>
                <Textarea id="message" placeholder="حدثني عن مشروعك وأهدافك..." className="min-h-[120px] bg-muted/50 border-border/50 resize-y" />
              </div>
              <Button className="w-full h-12 text-base font-bold rounded-xl" size="lg">
                إرسال الرسالة
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground py-12 text-center text-white border-t border-white/10">
        <div className="container mx-auto px-4 flex flex-col items-center">
          <span className="font-serif font-black text-3xl mb-4 text-white">هند.</span>
          <p className="text-white/60 mb-8 max-w-md mx-auto">شريكتك الاستراتيجية في بناء العلامات التجارية وتحقيق النتائج الفعلية.</p>
          <p className="text-white/40 text-sm">جميع الحقوق محفوظة &copy; {new Date().getFullYear()} هند محمد</p>
        </div>
      </footer>
    </div>
  );
}