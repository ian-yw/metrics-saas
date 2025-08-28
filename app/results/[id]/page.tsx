"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Download,
  Share2,
  User,
  Calendar,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
} from "lucide-react"

// Mock data for demonstration
const mockResult = {
  id: "1",
  clientName: "김○○",
  clientId: "1",
  assessmentName: "초기 평가 세트",
  completedAt: "2024-01-21T14:30:00",
  counselorName: "김상담",
  assessmentDetails: [
    {
      name: "PHQ-9 우울 검사",
      score: 12,
      maxScore: 27,
      level: "moderate",
      levelText: "중등도 우울",
      trend: "stable",
      interpretation: "중등도 수준의 우울 증상이 관찰됩니다. 지속적인 모니터링과 상담이 필요한 상태입니다.",
      recommendations: [
        "정기적인 상담 세션 유지",
        "일상 활동 패턴 점검",
        "수면 패턴 개선 방안 논의",
        "사회적 지지체계 강화",
      ],
      previousScores: [
        { date: "2024-01-15", score: 14 },
        { date: "2024-01-08", score: 16 },
        { date: "2024-01-01", score: 18 },
      ],
    },
    {
      name: "GAD-7 불안 검사",
      score: 8,
      maxScore: 21,
      level: "mild",
      levelText: "경미한 불안",
      trend: "improving",
      interpretation: "경미한 수준의 불안 증상이 있으나 이전 대비 개선되고 있는 상태입니다.",
      recommendations: ["이완 기법 연습 지속", "스트레스 관리 전략 적용", "규칙적인 운동 권장", "충분한 휴식 취하기"],
      previousScores: [
        { date: "2024-01-15", score: 11 },
        { date: "2024-01-08", score: 13 },
        { date: "2024-01-01", score: 15 },
      ],
    },
    {
      name: "상담 만족도 검사",
      score: 4.2,
      maxScore: 5.0,
      level: "high",
      levelText: "높은 만족도",
      trend: "improving",
      interpretation: "상담 서비스에 대해 높은 만족도를 보이고 있으며, 치료적 관계가 잘 형성되어 있습니다.",
      recommendations: ["현재 상담 접근법 유지", "내담자 피드백 지속 수렴", "치료 목표 재점검", "진전 사항 정기 검토"],
      previousScores: [
        { date: "2024-01-15", score: 3.8 },
        { date: "2024-01-08", score: 3.5 },
      ],
    },
  ],
  overallRisk: "moderate",
  overallInterpretation:
    "전반적으로 중등도 수준의 심리적 어려움을 경험하고 있으나, 상담에 대한 높은 만족도와 일부 영역에서의 개선 추세를 보이고 있습니다. 지속적인 상담과 모니터링을 통해 긍정적인 변화를 기대할 수 있습니다.",
  recommendations: [
    "주 1회 개인상담 지속",
    "우울 증상에 대한 집중적 개입",
    "불안 관리 기법 강화",
    "4주 후 추적 검사 실시",
  ],
}

export default function ResultDetailPage() {
  const params = useParams()
  const resultId = params.id as string

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "high":
        return <Badge className="bg-red-100 text-red-800">고위험</Badge>
      case "moderate":
        return <Badge className="bg-yellow-100 text-yellow-800">중위험</Badge>
      case "low":
        return <Badge className="bg-green-100 text-green-800">저위험</Badge>
      default:
        return <Badge variant="secondary">{risk}</Badge>
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "improving":
        return <TrendingUp className="w-4 h-4 text-green-600" />
      case "worsening":
        return <TrendingDown className="w-4 h-4 text-red-600" />
      case "stable":
        return <Minus className="w-4 h-4 text-gray-600" />
      default:
        return null
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "minimal":
        return "text-green-600"
      case "mild":
        return "text-yellow-600"
      case "moderate":
        return "text-orange-600"
      case "moderately_severe":
      case "severe":
        return "text-red-600"
      case "high":
        return "text-green-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/results">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                결과 목록
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-foreground">{mockResult.assessmentName}</h1>
              <p className="text-muted-foreground">검사 결과 상세 분석</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <Share2 className="w-4 h-4" />
              <span>결과 공유</span>
            </Button>
            <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
              <Download className="w-4 h-4" />
              <span>PDF 다운로드</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Summary */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>기본 정보</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">내담자</p>
                  <p className="font-medium text-foreground">{mockResult.clientName}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">담당 상담사</p>
                  <p className="font-medium text-foreground">{mockResult.counselorName}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">검사 완료일</p>
                  <p className="font-medium text-foreground flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(mockResult.completedAt).toLocaleString("ko-KR")}</span>
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">전체 위험도</p>
                  <div className="mt-1">{getRiskBadge(mockResult.overallRisk)}</div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5" />
                  <span>종합 권장사항</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {mockResult.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{rec}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Results */}
          <div className="lg:col-span-3 space-y-6">
            {/* Overall Interpretation */}
            <Card className="glass">
              <CardHeader>
                <CardTitle>종합 해석</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{mockResult.overallInterpretation}</p>
              </CardContent>
            </Card>

            {/* Individual Assessment Results */}
            {mockResult.assessmentDetails.map((assessment, index) => (
              <Card key={index} className="glass">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-3">
                      <span>{assessment.name}</span>
                      <Badge variant="outline" className={getLevelColor(assessment.level)}>
                        {assessment.levelText}
                      </Badge>
                      {getTrendIcon(assessment.trend)}
                    </CardTitle>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-foreground">{assessment.score}</div>
                      <div className="text-sm text-muted-foreground">/ {assessment.maxScore}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Score Progress */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>점수</span>
                      <span>{Math.round((assessment.score / assessment.maxScore) * 100)}%</span>
                    </div>
                    <Progress value={(assessment.score / assessment.maxScore) * 100} className="h-2" />
                  </div>

                  {/* Interpretation */}
                  <div>
                    <h4 className="font-medium text-foreground mb-2">해석</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{assessment.interpretation}</p>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h4 className="font-medium text-foreground mb-2">권장사항</h4>
                    <ul className="space-y-1">
                      {assessment.recommendations.map((rec, recIndex) => (
                        <li key={recIndex} className="flex items-start space-x-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Trend Chart */}
                  {assessment.previousScores.length > 0 && (
                    <div>
                      <h4 className="font-medium text-foreground mb-3">점수 추이</h4>
                      <div className="space-y-2">
                        {[...assessment.previousScores, { date: "2024-01-21", score: assessment.score }].map(
                          (score, scoreIndex, array) => (
                            <div key={scoreIndex} className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">{score.date}</span>
                              <div className="flex items-center space-x-2">
                                <span className="font-medium">{score.score}</span>
                                <div className="w-20 bg-muted rounded-full h-2">
                                  <div
                                    className="bg-primary h-2 rounded-full transition-all"
                                    style={{ width: `${(score.score / assessment.maxScore) * 100}%` }}
                                  />
                                </div>
                                {scoreIndex === array.length - 1 && <Badge variant="outline">최신</Badge>}
                              </div>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
