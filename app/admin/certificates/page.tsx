import CertificateGenerator from "@/components/certificate-generator"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, ArrowLeft, Download, Eye } from "lucide-react"
import Link from "next/link"

export default function AdminCertificatesPage() {
  // Mock data for issued certificates
  const issuedCertificates = [
    {
      id: "cert-001",
      studentName: "John Doe",
      courseName: "Full Stack Web Development",
      instructor: "Dr. Sarah Johnson",
      issueDate: "2024-01-15",
      grade: "A+",
      status: "issued",
    },
    {
      id: "cert-002",
      studentName: "Jane Smith",
      courseName: "Data Science & Analytics",
      instructor: "Dr. Michael Chen",
      issueDate: "2024-01-12",
      grade: "A",
      status: "issued",
    },
    {
      id: "cert-003",
      studentName: "Mike Wilson",
      courseName: "Cybersecurity Fundamentals",
      instructor: "Alex Rodriguez",
      issueDate: "2024-01-10",
      grade: "A-",
      status: "pending",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/dashboard">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
            <div className="flex items-center space-x-2">
              <Award className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold">Certificate Management</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Certificate Generator */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Generate New Certificate</h2>
            <CertificateGenerator />
          </div>

          {/* Issued Certificates */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Issued Certificates</h2>
            <Card>
              <CardHeader>
                <CardTitle>Certificate History</CardTitle>
                <CardDescription>View and manage all issued certificates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {issuedCertificates.map((cert) => (
                    <div
                      key={cert.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold">{cert.studentName}</h4>
                          <Badge variant={cert.status === "issued" ? "default" : "secondary"}>{cert.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{cert.courseName}</p>
                        <p className="text-xs text-muted-foreground">
                          Instructor: {cert.instructor} • Grade: {cert.grade} • Issued: {cert.issueDate}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" asChild>
                          <Link href={`/certificates/${cert.id}`}>
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Link>
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
