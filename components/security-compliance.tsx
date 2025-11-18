import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, FileCheck, Eye } from "lucide-react"

export default function SecurityCompliance() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Security & Compliance</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Enterprise-grade security practices and compliance standards built into every project.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center">
            <CardHeader>
              <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Data Protection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                GDPR compliant data handling with encryption at rest and in transit.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Lock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">API Security</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Secure API key management, role-based access control, and authentication.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <FileCheck className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Audit Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Comprehensive logging and monitoring for compliance and debugging.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Eye className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Privacy First</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Privacy by design with minimal data collection and transparent practices.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
