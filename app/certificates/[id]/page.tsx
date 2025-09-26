"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, Share2, ArrowLeft, Award } from "lucide-react"
import Link from "next/link"

interface CertificatePageProps {
  params: {
    id: string
  }
}

export default function CertificatePage({ params }: CertificatePageProps) {
  const certificateRef = useRef<HTMLDivElement>(null)

  // Mock certificate data - in real app, this would come from database
  const certificateData = {
    id: params.id,
    studentName: "John Doe",
    courseName: "Full Stack Web Development",
    instructorName: "Dr. Sarah Johnson",
    completionDate: "December 15, 2023",
    issueDate: "December 16, 2023",
    certificateNumber: "CDA-2023-001234",
    grade: "A+",
    hours: "120",
  }

  const handleDownload = () => {
    // In a real application, this would generate a PDF
    window.print()
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Certificate - ${certificateData.courseName}`,
        text: `${certificateData.studentName} has completed ${certificateData.courseName}`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert("Certificate link copied to clipboard!")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/dashboard">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
            <div className="flex items-center space-x-2">
              <Award className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold">Certificate</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Certificate Preview */}
          <Card className="mb-8">
            <CardContent className="p-0">
              <div
                ref={certificateRef}
                className="certificate-container bg-gradient-to-br from-background to-card p-12 print:p-8"
                style={{ aspectRatio: "1.414/1" }} // A4 ratio
              >
                {/* Certificate Content */}
                <div className="h-full flex flex-col justify-between border-4 border-primary/20 rounded-lg p-8 relative overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-4 left-4 w-32 h-32 border-2 border-primary rounded-full"></div>
                    <div className="absolute top-8 right-8 w-24 h-24 border-2 border-primary rounded-full"></div>
                    <div className="absolute bottom-8 left-8 w-20 h-20 border-2 border-primary rounded-full"></div>
                    <div className="absolute bottom-4 right-4 w-28 h-28 border-2 border-primary rounded-full"></div>
                  </div>

                  {/* Header */}
                  <div className="text-center relative z-10">
                    <div className="flex items-center justify-center mb-4">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mr-4">
                        <Award className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <div>
                        <h1 className="text-3xl font-bold text-foreground">Cyberdata Automations</h1>
                        <p className="text-lg text-muted-foreground">Limited</p>
                      </div>
                    </div>
                    <div className="w-32 h-1 bg-primary mx-auto mb-6"></div>
                    <h2 className="text-4xl font-bold text-primary mb-2">Certificate of Completion</h2>
                    <p className="text-lg text-muted-foreground">This is to certify that</p>
                  </div>

                  {/* Main Content */}
                  <div className="text-center relative z-10 flex-1 flex flex-col justify-center">
                    <h3 className="text-5xl font-bold text-foreground mb-6 border-b-2 border-primary/30 pb-4 inline-block mx-auto px-8">
                      {certificateData.studentName}
                    </h3>
                    <p className="text-xl text-muted-foreground mb-4">has successfully completed the course</p>
                    <h4 className="text-3xl font-bold text-primary mb-6">{certificateData.courseName}</h4>
                    <p className="text-lg text-muted-foreground mb-2">
                      under the instruction of <span className="font-semibold">{certificateData.instructorName}</span>
                    </p>
                    <p className="text-lg text-muted-foreground mb-6">
                      with a grade of <span className="font-bold text-primary">{certificateData.grade}</span>
                    </p>
                    <div className="flex justify-center space-x-8 mb-6">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Completion Date</p>
                        <p className="font-semibold">{certificateData.completionDate}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Course Hours</p>
                        <p className="font-semibold">{certificateData.hours} hours</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-end relative z-10">
                    <div className="text-center">
                      <div className="w-48 h-0.5 bg-border mb-2"></div>
                      <p className="text-sm font-semibold">{certificateData.instructorName}</p>
                      <p className="text-xs text-muted-foreground">Course Instructor</p>
                    </div>
                    <div className="text-center">
                      <Badge variant="outline" className="mb-4">
                        Certificate No: {certificateData.certificateNumber}
                      </Badge>
                      <p className="text-xs text-muted-foreground">Issued on {certificateData.issueDate}</p>
                    </div>
                    <div className="text-center">
                      <div className="w-48 h-0.5 bg-border mb-2"></div>
                      <p className="text-sm font-semibold">Admin Officer</p>
                      <p className="text-xs text-muted-foreground">Cyberdata Automations Ltd.</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Certificate Details */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4">Certificate Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Student Name</p>
                  <p className="font-semibold">{certificateData.studentName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Course Name</p>
                  <p className="font-semibold">{certificateData.courseName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Instructor</p>
                  <p className="font-semibold">{certificateData.instructorName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Grade Achieved</p>
                  <p className="font-semibold">{certificateData.grade}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Completion Date</p>
                  <p className="font-semibold">{certificateData.completionDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Certificate Number</p>
                  <p className="font-semibold">{certificateData.certificateNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Course Duration</p>
                  <p className="font-semibold">{certificateData.hours} hours</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Issue Date</p>
                  <p className="font-semibold">{certificateData.issueDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <style jsx>{`
        @media print {
          .certificate-container {
            width: 210mm;
            height: 297mm;
            margin: 0;
            padding: 20mm;
            box-shadow: none;
            border-radius: 0;
          }
          
          header,
          .container > *:not(.certificate-container) {
            display: none !important;
          }
          
          body {
            margin: 0;
            padding: 0;
          }
        }
      `}</style>
    </div>
  )
}
