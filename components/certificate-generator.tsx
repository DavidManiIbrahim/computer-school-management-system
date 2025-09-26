"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Award, Download, Eye } from "lucide-react"

interface CertificateData {
  studentName: string
  courseName: string
  instructorName: string
  completionDate: string
  grade: string
  hours: string
}

export default function CertificateGenerator() {
  const [certificateData, setCertificateData] = useState<CertificateData>({
    studentName: "",
    courseName: "",
    instructorName: "",
    completionDate: "",
    grade: "",
    hours: "",
  })

  const [isGenerating, setIsGenerating] = useState(false)

  const handleInputChange = (field: keyof CertificateData, value: string) => {
    setCertificateData((prev) => ({ ...prev, [field]: value }))
  }

  const handleGenerate = async () => {
    setIsGenerating(true)

    // Simulate certificate generation
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // In a real app, this would create a certificate record in the database
    const certificateId = `cert-${Date.now()}`

    // Redirect to certificate view
    window.open(`/certificates/${certificateId}`, "_blank")

    setIsGenerating(false)
  }

  const handlePreview = () => {
    // Generate preview with current data
    const certificateId = "preview"
    window.open(`/certificates/${certificateId}`, "_blank")
  }

  const isFormValid = Object.values(certificateData).every((value) => value.trim() !== "")

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Award className="w-6 h-6 text-primary" />
          <CardTitle>Certificate Generator</CardTitle>
        </div>
        <CardDescription>Generate completion certificates for students</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="studentName">Student Name</Label>
            <Input
              id="studentName"
              placeholder="Enter student's full name"
              value={certificateData.studentName}
              onChange={(e) => handleInputChange("studentName", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="courseName">Course Name</Label>
            <Select
              value={certificateData.courseName}
              onValueChange={(value) => handleInputChange("courseName", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select course" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Full Stack Web Development">Full Stack Web Development</SelectItem>
                <SelectItem value="Data Science & Analytics">Data Science & Analytics</SelectItem>
                <SelectItem value="Cybersecurity Fundamentals">Cybersecurity Fundamentals</SelectItem>
                <SelectItem value="Cloud Computing (AWS)">Cloud Computing (AWS)</SelectItem>
                <SelectItem value="Mobile App Development">Mobile App Development</SelectItem>
                <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="instructorName">Instructor Name</Label>
            <Select
              value={certificateData.instructorName}
              onValueChange={(value) => handleInputChange("instructorName", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select instructor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Dr. Sarah Johnson">Dr. Sarah Johnson</SelectItem>
                <SelectItem value="Dr. Michael Chen">Dr. Michael Chen</SelectItem>
                <SelectItem value="Alex Rodriguez">Alex Rodriguez</SelectItem>
                <SelectItem value="Emily Davis">Emily Davis</SelectItem>
                <SelectItem value="John Smith">John Smith</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="completionDate">Completion Date</Label>
            <Input
              id="completionDate"
              type="date"
              value={certificateData.completionDate}
              onChange={(e) => handleInputChange("completionDate", e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="grade">Grade</Label>
            <Select value={certificateData.grade} onValueChange={(value) => handleInputChange("grade", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select grade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="A+">A+ (95-100%)</SelectItem>
                <SelectItem value="A">A (90-94%)</SelectItem>
                <SelectItem value="A-">A- (85-89%)</SelectItem>
                <SelectItem value="B+">B+ (80-84%)</SelectItem>
                <SelectItem value="B">B (75-79%)</SelectItem>
                <SelectItem value="B-">B- (70-74%)</SelectItem>
                <SelectItem value="C+">C+ (65-69%)</SelectItem>
                <SelectItem value="C">C (60-64%)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="hours">Course Hours</Label>
            <Input
              id="hours"
              placeholder="e.g., 120"
              value={certificateData.hours}
              onChange={(e) => handleInputChange("hours", e.target.value)}
            />
          </div>
        </div>

        <div className="flex space-x-4">
          <Button variant="outline" onClick={handlePreview} disabled={!isFormValid} className="flex-1 bg-transparent">
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Button onClick={handleGenerate} disabled={!isFormValid || isGenerating} className="flex-1">
            <Download className="w-4 h-4 mr-2" />
            {isGenerating ? "Generating..." : "Generate Certificate"}
          </Button>
        </div>

        {!isFormValid && (
          <p className="text-sm text-muted-foreground text-center">
            Please fill in all fields to generate a certificate
          </p>
        )}
      </CardContent>
    </Card>
  )
}
