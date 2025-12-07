import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    content:
      "WRIGHTECH built our entire SaaS platform from scratch. The multi-tenant architecture scaled flawlessly from 100 to 10,000 users. Stripe integration and subscription management work perfectly.",
    author: "Sarah Chen",
    role: "CEO & Founder",
    company: "CloudMetrics (B2B SaaS)",
    avatar: "/professional-woman-diverse.png",
    rating: 5,
  },
  {
    content:
      "Their customer success automation reduced our churn from 8% to 3% in 6 months. The health scoring system catches at-risk accounts before they cancel. ROI was immediate.",
    author: "Michael Rodriguez",
    role: "VP of Customer Success",
    company: "SalesFlow (CRM SaaS)",
    avatar: "/professional-man.png",
    rating: 5,
  },
  {
    content:
      "The native integrations they built (Salesforce, HubSpot, Slack) became our biggest differentiator. 85% of new customers cite integrations as a key buying factor.",
    author: "Emily Watson",
    role: "CTO",
    company: "DataSync (Integration Platform)",
    avatar: "/professional-woman-tech.png",
    rating: 5,
  },
  {
    content:
      "We went from zero to production-ready SaaS in 12 weeks. The platform handles billing, team management, and analytics out of the box. Best technical partner we've worked with.",
    author: "David Kim",
    role: "Head of Product",
    company: "TeamCollab (Project Management SaaS)",
    avatar: "/professional-asian-man.png",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="section-padding">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            What SaaS Founders Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Real feedback from SaaS companies we've helped scale
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 border-2 border-primary/10 hover:border-primary/20"
            >
              <CardContent className="space-y-4 p-0">
                {/* Rating */}
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>

                {/* Content */}
                <blockquote className="text-muted-foreground leading-relaxed">
                  "{testimonial.content}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center space-x-3 pt-4 border-t">
                  <Avatar>
                    <AvatarImage
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.author}
                    />
                    <AvatarFallback>
                      {testimonial.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
