import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, Award, Clock, Star, ChevronRight } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">Cyberdata Automations</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#courses" className="text-muted-foreground hover:text-foreground transition-colors">
              Courses
            </Link>
            <Link href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <Button variant="ghost" size="sm" asChild>
              <Link href="/auth/login">Log in</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/auth/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">Professional Computer Training</Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Master technology with <span className="text-primary">expert-led courses</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Join thousands of students learning cutting-edge computer skills through our comprehensive training
            programs. Get certified and advance your career.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8" asChild>
              <Link href="/auth/register">
                Browse Courses
                <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-card/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">5,000+</div>
              <div className="text-muted-foreground">Students Trained</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Expert Instructors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section id="courses" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-balance">Popular Courses</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Choose from our most in-demand programs designed by industry experts
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Full Stack Web Development",
                description: "Master modern web development with React, Node.js, and databases",
                duration: "12 weeks",
                students: "1,200+",
                rating: 4.9,
                price: "₦299,000",
                image: "/web-development-coding-screen.png",
              },
              {
                title: "Data Science & Analytics",
                description: "Learn Python, machine learning, and data visualization techniques",
                duration: "16 weeks",
                students: "800+",
                rating: 4.8,
                price: "₦399,000",
                image: "/data-science-charts-graphs.jpg",
              },
              {
                title: "Cybersecurity Fundamentals",
                description: "Protect systems and networks with comprehensive security training",
                duration: "10 weeks",
                students: "600+",
                rating: 4.9,
                price: "₦349,000",
                image: "/cybersecurity-shield-lock.jpg",
              },
              {
                title: "Cloud Computing (AWS)",
                description: "Master Amazon Web Services and cloud architecture principles",
                duration: "14 weeks",
                students: "900+",
                rating: 4.7,
                price: "₦449,000",
                image: "/cloud-computing-servers.jpg",
              },
              {
                title: "Mobile App Development",
                description: "Build iOS and Android apps with React Native and Flutter",
                duration: "12 weeks",
                students: "700+",
                rating: 4.8,
                price: "₦329,000",
                image: "/mobile-app-development-phone.jpg",
              },
              {
                title: "Digital Marketing",
                description: "Master SEO, social media, and online advertising strategies",
                duration: "8 weeks",
                students: "1,500+",
                rating: 4.6,
                price: "₦199,000",
                image: "/digital-marketing-analytics.png",
              },
            ].map((course, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border bg-card">
                <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {course.duration}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-muted-foreground">{course.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{course.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{course.students} enrolled</span>
                    </div>
                    <div className="text-2xl font-bold text-primary">{course.price}</div>
                  </div>
                  <Button className="w-full">Enroll Now</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-balance">Why Choose Cyberdata Automations?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              We provide comprehensive training with industry-recognized certifications
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="w-8 h-8 text-primary" />,
                title: "Industry Certifications",
                description: "Earn recognized certificates that boost your career prospects",
              },
              {
                icon: <Users className="w-8 h-8 text-primary" />,
                title: "Expert Instructors",
                description: "Learn from professionals with real-world industry experience",
              },
              {
                icon: <Clock className="w-8 h-8 text-primary" />,
                title: "Flexible Learning",
                description: "Study at your own pace with 24/7 access to course materials",
              },
              {
                icon: <BookOpen className="w-8 h-8 text-primary" />,
                title: "Hands-on Projects",
                description: "Build real projects that showcase your skills to employers",
              },
              {
                icon: <Star className="w-8 h-8 text-primary" />,
                title: "Career Support",
                description: "Get job placement assistance and career guidance",
              },
              {
                icon: <ChevronRight className="w-8 h-8 text-primary" />,
                title: "Lifetime Access",
                description: "Keep learning with lifetime access to course updates",
              },
            ].map((feature, index) => (
              <Card key={index} className="text-center p-6 border-border bg-card hover:bg-card/80 transition-colors">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-balance">Ready to advance your career?</h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Join thousands of successful graduates who have transformed their careers with our expert training
              programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8" asChild>
                <Link href="/auth/register">Start Learning Today</Link>
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">Cyberdata Automations</span>
              </div>
              <p className="text-muted-foreground">
                Empowering careers through comprehensive computer training and certification programs.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Courses</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Data Science
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Cybersecurity
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Cloud Computing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Instructors
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Student Portal
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Certificates
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Cyberdata Automations Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
