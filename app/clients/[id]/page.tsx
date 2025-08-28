"use client"
import { useParams } from "next/navigation"
import Link from "next/link"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Phone,
  Calendar,
  User,
  ClipboardList,
  BarChart3,
  Plus,
  Edit,
  TrendingUp,
  Share2,
} from "lucide-react"

// Mock data for demonstration
const mockClient = {
  id: "1",
  name: "김○○",
  phone: "010-1234-5678",
  birthDate: "1990-05-15",
  createdAt: "2024-01-15",
  notes: "초기 상담에서 불안 증상 호소. 직장 스트레스가 주요 원인으로 보임.",
  status: "active",
  assessments: [
    {
      id: "1",
      name: "우울/불안 종합검사",
      date: "2024-01-20",
      status: "completed",
      types: ["PHQ-9", "GAD-7", "상담 만족도"],
      scores: {
        "PHQ-9": { score: 12, severity: "중등도", date: "2024-01-20" },
        "GAD-7": { score: 8, severity: "경도", date: "2024-01-20" },
        "상담 만족도": { score: 85, severity: "만족", date: "2024-01-20" },
      },
    },
    {
      id: "2",
      name: "추적 검사",
      date: "2024-01-18",
      status: "completed",
      types: ["PHQ-9", "ORS"],
      scores: {
        "PHQ-9": { score: 15, severity: "중등도", date: "2024-01-18" },
        ORS: { score: 22, severity: "보통", date: "2024-01-18" },
      },
    },
    {
      id: "3",
      name: "초기 평가",
      date: "2024-01-15",
      status: "completed",
      types: ["PHQ-9", "GAD-7", "Beck 우울검사"],
      scores: {
        "PHQ-9": { score: 18, severity: "중등도", date: "2024-01-15" },
        "GAD-7": { score: 12, severity: "중등도", date: "2024-01-15" },
        "Beck 우울검사": { score: 24, severity: "중등도", date: "2024-01-15" },
      },
    },
  ],
}

export default function ClientDetailPage() {
  const params = useParams()
  const clientId = params.id as string

  const calculateAge = (birthDate: string) => {
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "경도":
        return "bg-yellow-100 text-yellow-800"
      case "중등도":
        return "bg-orange-100 text-orange-800"
      case "중증":
        return "bg-red-100 text-red-800"
      case "만족":
        return "bg-green-100 text-green-800"
      case "보통":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTestTrend = (testType: string) => {
    const scores = mockClient.assessments
      .filter((assessment) => assessment.scores[testType])
      .map((assessment) => assessment.scores[testType])
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

    if (scores.length < 2) return null

    const latest = scores[scores.length - 1].score
    const previous = scores[scores.length - 2].score
    const change = latest - previous

    return {
      change,
      trend: change > 0 ? "증가" : change < 0 ? "감소" : "유지",
      color: change > 0 ? "text-red-600" : change < 0 ? "text-green-600" : "text-gray-600",
    }
  }

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/clients">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                내담자 목록
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-foreground">{mockClient.name}</h1>
              <p className="text-muted-foreground">내담자 상세 정보</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button>
              <Plus className="w-4 h-4 mr-2" />새 검사 배정
            </Button>
            <Button variant="outline">
              <Edit className="w-4 h-4 mr-2" />
              정보 수정
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Client Information */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>기본 정보</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-10 h-10 text-primary" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">이름</p>
                    <p className="font-medium text-foreground">{mockClient.name}</p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">연락처</p>
                    <p className="font-medium text-foreground flex items-center space-x-2">
                      <Phone className="w-4 h-4" />
                      <span>{mockClient.phone}</span>
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">나이</p>
                    <p className="font-medium text-foreground flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{calculateAge(mockClient.birthDate)}세</span>
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">등록일</p>
                    <p className="font-medium text-foreground">{mockClient.createdAt}</p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground">상태</p>
                    <Badge variant={mockClient.status === "active" ? "default" : "secondary"}>
                      {mockClient.status === "active" ? "활성" : "비활성"}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notes */}
            <Card className="glass">
              <CardHeader>
                <CardTitle>메모</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {mockClient.notes || "등록된 메모가 없습니다."}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Assessment History & Results */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <ClipboardList className="w-5 h-5" />
                    <span>검사 이력 및 결과 분석</span>
                  </CardTitle>
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4 mr-2" />
                    결과 공유 관리
                  </Button>
                </div>
                <CardDescription>총 {mockClient.assessments.length}회의 검사를 완료했습니다</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {mockClient.assessments.map((assessment) => (
                    <div key={assessment.id} className="p-4 rounded-lg bg-muted/30">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium text-foreground">{assessment.name}</h3>
                        <Badge variant="outline">{assessment.date}</Badge>
                      </div>

                      <div className="space-y-3">
                        {assessment.types.map((type, index) => {
                          const score = assessment.scores[type]
                          const trend = getTestTrend(type)

                          return (
                            <div
                              key={index}
                              className="flex items-center justify-between p-3 rounded-lg bg-background/50"
                            >
                              <div className="flex items-center space-x-3">
                                <Badge variant="secondary" className="text-xs">
                                  {type}
                                </Badge>
                                <div>
                                  <p className="text-sm font-medium">점수: {score.score}</p>
                                  <Badge className={`text-xs ${getSeverityColor(score.severity)}`}>
                                    {score.severity}
                                  </Badge>
                                </div>
                              </div>

                              <div className="flex items-center space-x-2">
                                {trend && (
                                  <div className={`text-xs ${trend.color} flex items-center space-x-1`}>
                                    <TrendingUp className="w-3 h-3" />
                                    <span>
                                      {trend.change > 0 ? "+" : ""}
                                      {trend.change} ({trend.trend})
                                    </span>
                                  </div>
                                )}
                                <Button variant="ghost" size="sm">
                                  <BarChart3 className="w-4 h-4 mr-1" />
                                  상세 분석
                                </Button>
                              </div>
                            </div>
                          )
                        })}
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/50">
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          완료
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Share2 className="w-4 h-4 mr-1" />이 검사 결과 공유
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle>빠른 작업</CardTitle>
                <CardDescription>이 내담자를 위한 주요 기능들</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <ClipboardList className="w-4 h-4 mr-2" />새 검사 배정
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    동일 검사 추세 분석
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Share2 className="w-4 h-4 mr-2" />
                    결과 공유 링크 생성
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    종합 결과 리포트
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
