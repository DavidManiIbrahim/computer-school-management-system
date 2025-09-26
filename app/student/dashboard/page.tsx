"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BookOpen, Clock, Award, Play, CheckCircle, Calendar, Download, LogOut, Bell, Search } from "lucide-react"
import Link from "next/link"

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  // Mock data
  const studentData = {
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: "/placeholder.svg?height=40&width=40",
    enrolledCourses: 3,
    completedCourses: 1,
    totalHours: 45,
    certificates: 1,
  }

  const enrolledCourses = [
    {
      id: 1,
      title: "Full Stack Web Development",
      instructor: "Sarah Johnson",
      progress: 75,
      totalLessons: 24,
      completedLessons: 18,
      nextLesson: "React Hooks Deep Dive",
      dueDate: "2024-01-15",
      image: "/web-development-coding-screen.png",
    },
    {
      id: 2,
      title: "Data Science & Analytics",
      instructor: "Dr. Michael Chen",
      progress: 45,
      totalLessons: 32,
      completedLessons: 14,
      nextLesson: "Machine Learning Basics",
      dueDate: "2024-01-20",
      image: "/data-science-charts-graphs.jpg",
    },
    {
      id: 3,
      title: "Cybersecurity Fundamentals",
      instructor: "Alex Rodriguez",
      progress: 20,
      totalLessons: 20,
      completedLessons: 4,
      nextLesson: "Network Security Protocols",
      dueDate: "2024-01-25",
      image: "/cybersecurity-shield-lock.jpg",
    },
  ]

  const recentActivity = [
    {
      type: "lesson_completed",
      title: "Completed: Advanced React Patterns",
      course: "Full Stack Web Development",
      time: "2 hours ago",
    },
    {
      type: "assignment_submitted",
      title: "Submitted: Portfolio Project",
      course: "Full Stack Web Development",
      time: "1 day ago",
    },
    {
      type: "quiz_passed",
      title: "Passed: JavaScript Fundamentals Quiz",
      course: "Full Stack Web Development",
      time: "3 days ago",
    },
  ]

  const upcomingDeadlines = [
    {
      title: "React Project Submission",
      course: "Full Stack Web Development",
      dueDate: "2024-01-15",
      type: "assignment",
    },
    {
      title: "Data Analysis Quiz",
      course: "Data Science & Analytics",
      dueDate: "2024-01-18",
      type: "quiz",
    },
    {
      title: "Security Assessment",
      course: "Cybersecurity Fundamentals",
      dueDate: "2024-01-22",
      type: "exam",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Cyberdata</span>
            </div>
            <Badge variant="secondary">Student Portal</Badge>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Bell className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Search className="w-4 h-4" />
            </Button>
            <div className="flex items-center space-x-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src={studentData.avatar || "/placeholder.svg"} />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{studentData.name}</span>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/auth/login">
                <LogOut className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {studentData.name}!</h1>
          <p className="text-muted-foreground">Continue your learning journey</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{studentData.enrolledCourses}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Completed</CardTitle>
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{studentData.completedCourses}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Study Hours</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{studentData.totalHours}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Certificates</CardTitle>
                  <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{studentData.certificates}</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Your latest learning activities</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.title}</p>
                        <p className="text-xs text-muted-foreground">{activity.course}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Upcoming Deadlines */}
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Deadlines</CardTitle>
                  <CardDescription>Don't miss these important dates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingDeadlines.map((deadline, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div>
                        <p className="text-sm font-medium">{deadline.title}</p>
                        <p className="text-xs text-muted-foreground">{deadline.course}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant={deadline.type === "exam" ? "destructive" : "secondary"}>{deadline.type}</Badge>
                        <p className="text-xs text-muted-foreground mt-1">{deadline.dueDate}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="courses" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {enrolledCourses.map((course) => (
                <Card key={course.id} className="group hover:shadow-lg transition-all duration-300">
                  <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                    <img
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{course.title}</CardTitle>
                    <CardDescription>Instructor: {course.instructor}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">
                        {course.completedLessons} of {course.totalLessons} lessons completed
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium">Next Lesson:</p>
                      <p className="text-sm text-muted-foreground">{course.nextLesson}</p>
                    </div>

                    <div className="flex space-x-2">
                      <Button className="flex-1">
                        <Play className="w-4 h-4 mr-2" />
                        Continue
                      </Button>
                      <Button variant="outline" size="sm">
                        <Calendar className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Learning Progress</CardTitle>
                <CardDescription>Track your progress across all courses</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{course.title}</h4>
                      <span className="text-sm text-muted-foreground">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-3" />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{course.completedLessons} lessons completed</span>
                      <span>{course.totalLessons - course.completedLessons} remaining</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Study Statistics</CardTitle>
                <CardDescription>Your learning analytics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">45</div>
                    <div className="text-sm text-muted-foreground">Hours Studied</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">36</div>
                    <div className="text-sm text-muted-foreground">Lessons Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">12</div>
                    <div className="text-sm text-muted-foreground">Assignments Done</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">8</div>
                    <div className="text-sm text-muted-foreground">Quizzes Passed</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certificates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Certificates</CardTitle>
                <CardDescription>Download and share your achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-2 border-primary/20">
                    <CardHeader>
                      <div className="flex items-center space-x-2">
                        <Award className="w-6 h-6 text-primary" />
                        <CardTitle className="text-lg">JavaScript Fundamentals</CardTitle>
                      </div>
                      <CardDescription>Completed on December 15, 2023</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex space-x-2">
                        <Button size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm">
                          Share
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-dashed border-2 border-muted-foreground/20">
                    <CardContent className="flex items-center justify-center h-40">
                      <div className="text-center">
                        <Award className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                        <p className="text-muted-foreground">Complete more courses to earn certificates</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
