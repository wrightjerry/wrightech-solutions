"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Calendar,
  Clock,
  Shield,
  MessageSquare,
  Video,
} from "lucide-react";
import { motion } from "framer-motion";

export default function ContactInfo() {
  return (
    <div className="space-y-6 sticky top-24">
      {/* Quick Contact Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="border-primary/20">
          <CardContent className="p-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Direct Contact</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <a
                      href="mailto:support@wrightech.io"
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      support@wrightech.io
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">
                      Response Time
                    </p>
                    <p className="text-sm font-medium">Within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <Button className="w-full" size="lg" variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Discovery Call
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-2">
                30-min call to discuss your project
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* What to Expect Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/10">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">What Happens Next?</h3>
            <div className="space-y-3">
              {[
                {
                  icon: MessageSquare,
                  text: "I'll review your project details",
                },
                { icon: Video, text: "We'll schedule a discovery call" },
                { icon: Clock, text: "Receive custom proposal & timeline" },
                { icon: Shield, text: "Sign NDA if needed & start work" },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center flex-shrink-0">
                    <step.icon className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground pt-1">
                    {step.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Trust Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex flex-wrap gap-2"
      >
        <Badge variant="secondary" className="text-xs">
          <Shield className="w-3 h-3 mr-1" />
          NDA Available
        </Badge>
        <Badge variant="secondary" className="text-xs">
          100% Confidential
        </Badge>
        <Badge variant="secondary" className="text-xs">
          No Commitment
        </Badge>
      </motion.div>
    </div>
  );
}
