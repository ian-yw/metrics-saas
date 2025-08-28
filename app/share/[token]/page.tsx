"use client"

import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ClipboardList, Calendar, User, TrendingUp, TrendingDown, Minus, CheckCircle } from "lucide-react"

// Mock data for demonstration
const mockSharedResult = {
  clientName: "김○○",
  assessmentName: "초기 평가 세트",
  completedAt: "2024-01-21T14:30:00",
  counselorName: "김상담",
  centerName: "마음건강 상담센터",
  assessmentDetails: [
    {
      name: "우울 검사 (PHQ-9)",
      score: 12,
      maxScore: 27,
      level: "moderate",
      levelText: "중등도",
      levelDescription: "중등도 수준의 우울 증상이 관찰됩니다.",
      trend: "stable",
      clientFriendlyInterpretation:
        "현재 중등도 수준의 우울감을 경험하고 계십니다. 이는 일상생활에 어느 정도 영향을 미칠 수 있는 수준이지만, 적절한 관리와 상담을 통해 충분히 개선될 수 있습니다.",
      recommendations: [
        "규칙적인 생활 패턴 유지하기",
        "충분한 수면과 휴식 취하기",
        "가벼운 운동이나 산책하기",
        "가족이나 친구들과 시간 보내기",
      ],
    },
    {
      name: "불안 검사 (GAD-7)",
      score: 8,
      maxScore: 21,
      level: "mild",
      levelText: "경미함",
      levelDescription: "경미한 수준의 불안 증상이 있습니다.",
      trend: "improving",
      clientFriendlyInterpretation:
        "경미한 수준의 불안감을 느끼고 계시며, 이전보다 개선되고 있는 상태입니다. 현재 상태를 잘 유지하시면서 스트레스 관리에 신경 쓰시면 좋겠습니다.",
      recommendations: [
        "깊은 호흡이나 명상 연습하기",
        "스트레스 상황 미리 준비하기",
        "충분한 휴식 시간 갖기",
        "걱정되는 일은 상담사와 이야기하기",
      ],
    },
    {
      name: "상담 만족도",
      score: 4.2,
      maxScore: 5.0,
      level: "high",
      levelText: "높음",
      levelDescription: "상담에 대해 높은 만족도를 보이고 있습니다.",
      trend: "improving",
      clientFriendlyInterpretation:
        "상담 서비스에 대해 높은 만족도를 보여주고 계십니다. 상담사와의 관계가 잘 형성되어 있어 앞으로도 긍정적인 변화를 기대할 수 있습니다.",
      recommendations: [
        "현재 상담 과정 지속하기",
        "상담에서 배운 내용 일상에 적용하기",
        "궁금한 점이나 어려운 점 솔직하게 이야기하기",
        "작은 변화도 상담사와 공유하기",
      ],
    },
  ],
  overallMessage:
    "전반적으로 현재 상태는 관리 가능한 수준이며, 상담에 대한 높은 만족도를 보이고 있어 긍정적입니다. 지속적인 상담과 일상에서의 자기관리를 통해 더욱 좋아질 수 있을 것으로 기대됩니다.",
  nextSteps: [
    "다음 상담 일정 지키기",
    "일상에서 권장사항 실천하기",
    "변화나 어려움이 있을 때 상담사에게 연락하기",
    "4주 후 추적 검사 예정",
  ],
}

export default function SharedResultPage() {
  const params = useParams()
  const token = params.token as string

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
        return "bg-green-100 text-green-800"
      case "mild":
        return "bg-yellow-100 text-yellow-800"
      case "moderate":
        return "bg-orange-100 text-orange-800"
      case "moderately_severe":
      case "severe":
        return "bg-red-100 text-red-800"
      case "high":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass-strong border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <ClipboardList className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-foreground">{mockSharedResult.assessmentName}</h1>
                <p className="text-sm text-muted-foreground">{mockSharedResult.centerName}</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
              <span className="flex items-center space-x-1">
                <User className="w-4 h-4" />
                <span>담당: {mockSharedResult.counselorName}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>검사일: {new Date(mockSharedResult.completedAt).toLocaleDateString("ko-KR")}</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Welcome Message */}
        <Card className="glass mb-8">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-3">검사 결과를 확인하세요</h2>
            <p className="text-muted-foreground leading-relaxed">{mockSharedResult.overallMessage}</p>
          </CardContent>
        </Card>

        {/* Assessment Results */}
        <div className="space-y-6 mb-8">
          {mockSharedResult.assessmentDetails.map((assessment, index) => (
            <Card key={index} className="glass">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-3">
                    <span>{assessment.name}</span>
                    <Badge className={getLevelColor(assessment.level)}>{assessment.levelText}</Badge>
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
                  <Progress value={(assessment.score / assessment.maxScore) * 100} className="h-3" />
                </div>

                {/* Client-Friendly Interpretation */}
                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="font-medium text-foreground mb-2">결과 해석</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {assessment.clientFriendlyInterpretation}
                  </p>
                </div>

                {/* Recommendations */}
                <div>
                  <h4 className="font-medium text-foreground mb-3">도움이 되는 방법들</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {assessment.recommendations.map((rec, recIndex) => (
                      <div key={recIndex} className="flex items-start space-x-3 p-3 bg-secondary/10 rounded-lg">
                        <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-foreground">{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Next Steps */}
        <Card className="glass">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>앞으로 해야 할 일</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockSharedResult.nextSteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/30">
                  <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-medium text-primary">{index + 1}</span>
                  </div>
                  <span className="text-sm text-foreground">{step}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="glass mt-8">
          <CardContent className="p-6 text-center">
            <h3 className="font-medium text-foreground mb-2">문의사항이 있으시면</h3>
            <p className="text-sm text-muted-foreground mb-4">
              검사 결과에 대해 궁금한 점이나 상담이 필요하시면 언제든지 연락해주세요.
            </p>
            <div className="text-sm text-muted-foreground">
              <p className="font-medium text-foreground">{mockSharedResult.centerName}</p>
              <p>담당 상담사: {mockSharedResult.counselorName}</p>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Notice */}
        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>이 결과는 개인정보보호법에 따라 안전하게 관리되며, 본인만 확인할 수 있습니다.</p>
          <p>링크를 다른 사람과 공유하지 마시고, 사용 후에는 브라우저를 닫아주세요.</p>
        </div>
      </main>
    </div>
  )
}
