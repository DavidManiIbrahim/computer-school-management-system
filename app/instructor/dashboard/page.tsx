"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { BookOpen, Users, Award, TrendingUp, MessageSquare, Plus, Edit, Eye, LogOut, Bell, Search } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

export default function InstructorDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  // Mock data
  const instructorData = {
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@cyberdata.com",
    avatar: "/placeholder.svg?height=40&width=40",
    totalCourses: 4,
    totalStudents: 1250,
    avgRating: 4.8,
    totalEarnings: 15420000,
  }

  const courses = [
    {
      id: 1,
      title: "Full Stack Web Development",
      students: 450,
      rating: 4.9,
      progress: 85,
      status: "active",
      revenue: 6750,
      image: "/web-development-coding-screen.png",
      lastUpdated: "2 days ago",
    },
    {
      id: 2,
      title: "Advanced React Patterns",
      students: 320,
      rating: 4.8,
      progress: 70,
      status: "active",
      revenue: 4800,
      image: "/placeholder.svg?height=200&width=300",
      lastUpdated: "1 week ago",
    },
    {
      id: 3,
      title: "JavaScript Fundamentals",
      students: 380,
      rating: 4.7,
      progress: 100,
      status: "completed",
      revenue: 2850,
      image: "/placeholder.svg?height=200&width=300",
      lastUpdated: "3 weeks ago",
    },
    {
      id: 4,
      title: "Node.js Backend Development",
      students: 100,
      rating: 4.6,
      progress: 30,
      status: "draft",
      revenue: 1020,
      image: "/placeholder.svg?height=200&width=300",
      lastUpdated: "5 days ago",
    },
  ]

  const recentMessages = [
    {
      student: "John Doe",
      course: "Full Stack Web Development",
      message: "Could you explain the difference between props and state?",
      time: "2 hours ago",
      unread: true,
    },
    {
      student: "Jane Smith",
      course: "Advanced React Patterns",
      message: "Thank you for the detailed feedback on my project!",
      time: "5 hours ago",
      unread: false,
    },
    {
      student: "Mike Wilson",
      course: "Full Stack Web Development",
      message: "I'm having trouble with the authentication module.",
      time: "1 day ago",
      unread: true,
    },
  ]

  const upcomingTasks = [
    {
      title: "Grade Assignment: React Portfolio Projects",
      course: "Full Stack Web Development",
      dueDate: "Today",
      priority: "high",
      count: 25,
    },
    {
      title: "Live Session: Advanced Hooks",
      course: "Advanced React Patterns",
      dueDate: "Tomorrow",
      priority: "medium",
      count: 1,
    },
    {
      title: "Update Course Materials",
      course: "Node.js Backend Development",
      dueDate: "Jan 20",
      priority: "low",
      count: 3,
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
            <Badge variant="secondary">Instructor Portal</Badge>
          </div>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Button variant="ghost" size="sm">
              <Bell className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Search className="w-4 h-4" />
            </Button>
            <div className="flex items-center space-x-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src={instructorData.avatar || "/placeholder.svg"} />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{instructorData.name}</span>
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
          <h1 className="text-3xl font-bold mb-2">Welcome back, {instructorData.name}!</h1>
          <p className="text-muted-foreground">Manage your courses and engage with students</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{instructorData.totalCourses}</div>
                  <p className="text-xs text-muted-foreground">2 active, 1 completed</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{instructorData.totalStudents}</div>
                  <p className="text-xs text-muted-foreground">+12% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
                  <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{instructorData.avgRating}</div>
                  <p className="text-xs text-muted-foreground">Based on 450 reviews</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₦{instructorData.totalEarnings.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">This month: ₦2,340,000</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Messages */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Messages</CardTitle>
                  <CardDescription>Latest student inquiries</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentMessages.map((message, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 border border-border rounded-lg">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback>
                          {message.student
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium">{message.student}</p>
                          {message.unread && <div className="w-2 h-2 bg-primary rounded-full"></div>}
                        </div>
                        <p className="text-xs text-muted-foreground">{message.course}</p>
                        <p className="text-sm text-muted-foreground truncate">{message.message}</p>
                        <p className="text-xs text-muted-foreground">{message.time}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full bg-transparent">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    View All Messages
                  </Button>
                </CardContent>
              </Card>

              {/* Upcoming Tasks */}
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Tasks</CardTitle>
                  <CardDescription>Things that need your attention</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingTasks.map((task, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{task.title}</p>
                        <p className="text-xs text-muted-foreground">{task.course}</p>
                        {task.count > 1 && <p className="text-xs text-muted-foreground">{task.count} items</p>}
                      </div>
                      <div className="text-right">
                        <Badge
                          variant={
                            task.priority === "high"
                              ? "destructive"
                              : task.priority === "medium"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {task.dueDate}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="courses" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">My Courses</h2>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create New Course
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {courses.map((course) => (
                <Card key={course.id} className="group hover:shadow-lg transition-all duration-300">
                  <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                    <img
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{course.title}</CardTitle>
                      <Badge
                        variant={
                          course.status === "active"
                            ? "default"
                            : course.status === "completed"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {course.status}
                      </Badge>
                    </div>
                    <CardDescription>Last updated: {course.lastUpdated}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold text-primary">{course.students}</div>
                        <div className="text-xs text-muted-foreground">Students</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-primary">{course.rating}</div>
                        <div className="text-xs text-muted-foreground">Rating</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-primary">₦{course.revenue * 1000}</div>
                        <div className="text-xs text-muted-foreground">Revenue</div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Course Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>

                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Users className="w-4 h-4 mr-2" />
                        Students
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Student Management</CardTitle>
                <CardDescription>View and manage your students across all courses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Input placeholder="Search students..." className="flex-1" />
                    <Button variant="outline">Filter</Button>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        name: "John Doe",
                        course: "Full Stack Web Development",
                        progress: 75,
                        lastActive: "2 hours ago",
                      },
                      { name: "Jane Smith", course: "Advanced React Patterns", progress: 90, lastActive: "1 day ago" },
                      {
                        name: "Mike Wilson",
                        course: "Full Stack Web Development",
                        progress: 45,
                        lastActive: "3 days ago",
                      },
                      {
                        name: "Sarah Brown",
                        course: "JavaScript Fundamentals",
                        progress: 100,
                        lastActive: "1 week ago",
                      },
                    ].map((student, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <Avatar>
                            <AvatarFallback>
                              {student.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{student.name}</p>
                            <p className="text-sm text-muted-foreground">{student.course}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-1">
                            <Progress value={student.progress} className="w-20 h-2" />
                            <span className="text-sm">{student.progress}%</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Active: {student.lastActive}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="messages" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Messages & Communication</CardTitle>
                <CardDescription>Communicate with your students</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentMessages.map((message, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback>
                              {message.student
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{message.student}</p>
                            <p className="text-sm text-muted-foreground">{message.course}</p>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">{message.time}</span>
                      </div>
                      <p className="text-sm mb-3">{message.message}</p>
                      <div className="flex space-x-2">
                        <Button size="sm">Reply</Button>
                        <Button variant="outline" size="sm">
                          Mark as Read
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Course Completion Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">78%</div>
                  <p className="text-xs text-muted-foreground">+5% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Student Satisfaction</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">4.8/5</div>
                  <p className="text-xs text-muted-foreground">Based on 450 reviews</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Monthly Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">₦2,340,000</div>
                  <p className="text-xs text-muted-foreground">+15% from last month</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">New Enrollments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">45</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Course Performance</CardTitle>
                <CardDescription>Detailed analytics for your courses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courses
                    .filter((c) => c.status === "active")
                    .map((course) => (
                      <div key={course.id} className="p-4 border border-border rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">{course.title}</h4>
                          <Badge>{course.students} students</Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Completion Rate:</span>
                            <div className="font-medium">72%</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Avg. Rating:</span>
                            <div className="font-medium">{course.rating}/5</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Revenue:</span>
                            <div className="font-medium">₦{course.revenue * 1000}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
