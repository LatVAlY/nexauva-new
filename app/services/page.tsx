import type { Metadata } from "next"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { OffersSection } from "@/components/sections/offers-section"
import { ArrowRight, Code, Compass, FlaskConical, SearchCheck, Target, Workflow } from "lucide-react"

const title = "Services – Nexauva"
const description = "AI strategy, diagnostics, agents, prototypes, custom software and monthly advisory."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", type: "website", images: ["/meta-link-share.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/meta-link-share.png"] },
}

const services = [
  {
    icon: Target,
    title: "AI Strategy",
    description:
      "Decide with your leadership where AI fits. From “what is possible” to a prioritised list of use cases for your company.",
    features: [
      "Tailored to your industry and tools",
      "Based on your real processes",
      "On-site or remote, in English, French, German or Arabic",
    ],
  },
  {
    icon: SearchCheck,
    title: "AI Diagnostic",
    description:
      "Find where AI saves time and money, and where it doesn't, before you invest.",
    features: [
      "Process and data review",
      "Savings and cost per use case",
      "90-day roadmap",
    ],
  },
  {
    icon: Workflow,
    title: "AI Agents & Automation",
    description:
      "Working AI agents and automations connected to your existing tools.",
    features: [
      "RAG assistants on your own documents",
      "Agentic workflows for operations, sales and support",
      "Integration with your systems and APIs",
    ],
  },
  {
    icon: FlaskConical,
    title: "AI R&D & Prototyping",
    description:
      "Applied research for problems without an off-the-shelf answer.",
    features: [
      "Proofs of concept and technical feasibility studies",
      "Model and vendor evaluation, benchmarks",
      "Prototypes for new AI products",
      "Technical partner for funded R&D projects",
    ],
  },
  {
    icon: Code,
    title: "AI Product & Software Development",
    description:
      "Custom AI-powered software, from architecture to launch.",
    features: [
      "Web and mobile apps with AI built in",
      "Scalable cloud architecture (Azure, AWS, Kubernetes)",
      "Production-ready, documented, handed over",
    ],
  },
  {
    icon: Compass,
    title: "AI Advisory",
    description:
      "An independent AI engineer at your side, monthly.",
    features: [
      "Architecture and vendor reviews",
      "Decision papers for management",
      "Support with AI adoption",
    ],
  },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl lg:text-6xl font-light mb-6 text-balance">
            From first idea to <span className="font-serif italic text-muted-foreground">AI in production</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Pick where you are: set the direction, find the value, build it, or explore what's next.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-8 bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors">
                <service.icon className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="text-2xl font-medium mb-4">{service.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="mt-[7px] w-1.5 h-1.5 shrink-0 rounded-full bg-foreground" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <OffersSection />

        {/* CTA Section */}
        <div className="text-center">
          <Card className="p-12 bg-card/50 backdrop-blur-sm border-border max-w-3xl mx-auto">
            <h2 className="text-3xl font-light mb-8">Not sure where to start?</h2>
            <Button size="lg" className="gap-2 bg-white text-background hover:bg-white/90" asChild>
              <a href="https://calendly.com/hello-nexauva/30min" target="_blank" rel="noopener noreferrer">
                Book a free 30-min call
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </Card>
          <p className="mt-12 text-sm text-muted-foreground">
            GDPR-aware by design. You decide where your data is processed.
          </p>
        </div>
      </div>
    </main>
  )
}
