"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const industries = ["All Industries", "E-commerce", "Healthcare", "Real Estate", "Finance", "Education", "Technology"]
const services = ["All Services", "AI Chatbots", "Full-Stack Development", "Automation", "Multi-Agent Systems"]

export function CaseStudiesFilter() {
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries")
  const [selectedService, setSelectedService] = useState("All Services")

  return (
    <div className="mb-12 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold">Filter Case Studies</h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Select Industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map((industry) => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedService} onValueChange={setSelectedService}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Select Service" />
            </SelectTrigger>
            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service} value={service}>
                  {service}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Active Filters */}
      {(selectedIndustry !== "All Industries" || selectedService !== "All Services") && (
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {selectedIndustry !== "All Industries" && (
            <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedIndustry("All Industries")}>
              {selectedIndustry} ×
            </Badge>
          )}
          {selectedService !== "All Services" && (
            <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedService("All Services")}>
              {selectedService} ×
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-xs"
            onClick={() => {
              setSelectedIndustry("All Industries")
              setSelectedService("All Services")
            }}
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  )
}
