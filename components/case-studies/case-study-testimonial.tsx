import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

interface CaseStudyTestimonialProps {
  testimonial: {
    content: string;
    author: string;
    role: string;
    company: string;
    avatar?: string;
  };
}

export function CaseStudyTestimonial({
  testimonial,
}: CaseStudyTestimonialProps) {
  return (
    <section className="py-12 sm:py-16">
      <div className="container px-4">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Client Testimonial
            </h2>
            <p className="text-lg text-muted-foreground">
              What our client had to say about the project
            </p>
          </div>

          <Card className="relative p-8">
            <div className="absolute top-4 left-4 text-accent/20">
              <Quote className="h-12 w-12" />
            </div>
            <CardContent className="space-y-6 p-0">
              {/* Rating */}
              <div className="flex justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-xl text-center text-muted-foreground leading-relaxed italic">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.author}
                  />
                  <AvatarFallback className="text-lg">
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center">
                  <div className="font-semibold text-lg">
                    {testimonial.author}
                  </div>
                  <div className="text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
