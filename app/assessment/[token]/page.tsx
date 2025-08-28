"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ClipboardList, CheckCircle, Clock, ArrowRight, ArrowLeft } from "lucide-react"

// Mock data for demonstration
const mockAssessmentSet = {
  id: "1",
  name: "초기 평가 세트",
  clientName: "김○○",
  counselorName: "김상담",
  centerName: "마음건강 상담센터",
  expiresAt: "2024-01-27",
  assessments: [
    {
      id: "1",
      name: "PHQ-9 우울 검사",
      description: "지난 2주간의 우울 증상을 평가하는 검사입니다.",
      estimatedTime: "5-10분",
      questions: [
        {
          id: 1,
          text: "일 또는 여가활동을 하는데 흥미나 즐거움을 느끼지 못함",
          type: "likert",
          scale: 4,
          options: ["전혀 없음", "며칠 동안", "일주일 이상", "거의 매일"],
        },
        {
          id: 2,
          text: "기분이 가라앉거나, 우울하거나, 절망적임",
          type: "likert",
          scale: 4,
          options: ["전혀 없음", "며칠 동안", "일주일 이상", "거의 매일"],
        },
        {
          id: 3,
          text: "잠들기 어렵거나 자주 깨거나 너무 많이 잠",
          type: "likert",
          scale: 4,
          options: ["전혀 없음", "며칠 동안", "일주일 이상", "거의 매일"],
        },
      ],
      completed: false,
    },
    {
      id: "2",
      name: "GAD-7 불안 검사",
      description: "일반화된 불안장애 선별을 위한 검사입니다.",
      estimatedTime: "5-10분",
      questions: [
        {
          id: 1,
          text: "초조하거나 불안하거나 조마조마함을 느낌",
          type: "likert",
          scale: 4,
          options: ["전혀 없음", "며칠 동안", "일주일 이상", "거의 매일"],
        },
        {
          id: 2,
          text: "걱정하는 것을 멈추거나 조절할 수 없음",
          type: "likert",
          scale: 4,
          options: ["전혀 없음", "며칠 동안", "일주일 이상", "거의 매일"],
        },
      ],
      completed: false,
    },
    {
      id: "3",
      name: "ORS (결과 척도)",
      description: "치료 결과를 측정하는 간단한 척도입니다.",
      estimatedTime: "2-3분",
      questions: [
        {
          id: 1,
          text: "개인적 안녕감 (개인적으로 어떻게 지내고 계십니까?)",
          type: "visual_analog",
          minLabel: "전혀 좋지 않음",
          maxLabel: "매우 좋음",
        },
        {
          id: 2,
          text: "대인관계 (가족, 친구들과의 관계는 어떻습니까?)",
          type: "visual_analog",
          minLabel: "전혀 좋지 않음",
          maxLabel: "매우 좋음",
        },
      ],
      completed: false,
    },
  ],
}

interface Question {
  id: number
  text: string
  type: "likert" | "multiple_choice" | "visual_analog"
  scale?: number
  options?: string[]
  minLabel?: string
  maxLabel?: string
}

interface LikertQuestionProps {
  question: Question
  value: number | null
  onChange: (value: number) => void
}

function LikertQuestion({ question, value, onChange }: LikertQuestionProps) {
  return (
    <div className="space-y-4">
      <p className="text-lg text-foreground leading-relaxed">{question.text}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {question.options?.map((option, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onChange(index)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              value === index
                ? "border-primary bg-primary/10 text-primary"
                : "border-border hover:border-primary/50 bg-card text-card-foreground"
            }`}
          >
            <div className="font-medium text-sm mb-1">{index}점</div>
            <div className="text-sm">{option}</div>
          </button>
        ))}
      </div>
    </div>
  )
}

interface VisualAnalogQuestionProps {
  question: Question
  value: number | null
  onChange: (value: number) => void
}

function VisualAnalogQuestion({ question, value, onChange }: VisualAnalogQuestionProps) {
  return (
    <div className="space-y-6">
      <p className="text-lg text-foreground leading-relaxed">{question.text}</p>
      <div className="space-y-4">
        <div className="relative">
          <input
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={value || 0}
            onChange={(e) => onChange(Number.parseFloat(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>{question.minLabel}</span>
            <span>{question.maxLabel}</span>
          </div>
        </div>
        <div className="text-center">
          <span className="text-2xl font-bold text-primary">{value?.toFixed(1) || "0.0"}</span>
          <span className="text-muted-foreground ml-1">/ 10.0</span>
        </div>
      </div>
    </div>
  )
}

export default function AssessmentPage() {
  const params = useParams()
  const token = params.token as string

  const [currentAssessmentIndex, setCurrentAssessmentIndex] = useState(0)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, Record<number, number>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)

  const currentAssessment = mockAssessmentSet.assessments[currentAssessmentIndex]
  const currentQuestion = currentAssessment?.questions[currentQuestionIndex]
  const totalQuestions = mockAssessmentSet.assessments.reduce((sum, assessment) => sum + assessment.questions.length, 0)
  const answeredQuestions = Object.values(answers).reduce(
    (sum, assessmentAnswers) => sum + Object.keys(assessmentAnswers).length,
    0,
  )
  const progress = (answeredQuestions / totalQuestions) * 100

  const handleAnswer = (value: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentAssessment.id]: {
        ...prev[currentAssessment.id],
        [currentQuestion.id]: value,
      },
    }))
  }

  const getCurrentAnswer = () => {
    return answers[currentAssessment.id]?.[currentQuestion.id] ?? null
  }

  const canGoNext = () => {
    return getCurrentAnswer() !== null
  }

  const handleNext = () => {
    if (currentQuestionIndex < currentAssessment.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    } else if (currentAssessmentIndex < mockAssessmentSet.assessments.length - 1) {
      setCurrentAssessmentIndex((prev) => prev + 1)
      setCurrentQuestionIndex(0)
    } else {
      // All assessments completed
      handleSubmit()
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    } else if (currentAssessmentIndex > 0) {
      setCurrentAssessmentIndex((prev) => prev - 1)
      setCurrentQuestionIndex(mockAssessmentSet.assessments[currentAssessmentIndex - 1].questions.length - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate API submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    console.log("Submitting answers:", answers)
    setIsCompleted(true)
    setIsSubmitting(false)
  }

  const isFirstQuestion = currentAssessmentIndex === 0 && currentQuestionIndex === 0
  const isLastQuestion =
    currentAssessmentIndex === mockAssessmentSet.assessments.length - 1 &&
    currentQuestionIndex === currentAssessment.questions.length - 1

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="glass max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">검사 완료</h2>
            <p className="text-muted-foreground mb-6">
              모든 검사를 성공적으로 완료하였습니다. 결과는 담당 상담사가 검토 후 안내드릴 예정입니다.
            </p>
            <div className="text-sm text-muted-foreground">
              <p>{mockAssessmentSet.centerName}</p>
              <p>담당 상담사: {mockAssessmentSet.counselorName}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass-strong border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <ClipboardList className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">{mockAssessmentSet.name}</h1>
                <p className="text-sm text-muted-foreground">{mockAssessmentSet.centerName}</p>
              </div>
            </div>
            <Badge variant="outline" className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>만료: {mockAssessmentSet.expiresAt}</span>
            </Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Progress */}
        <Card className="glass mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">진행률</span>
              <span className="text-sm text-muted-foreground">
                {answeredQuestions} / {totalQuestions} 문항
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        {/* Current Assessment Info */}
        <Card className="glass mb-6">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{currentAssessment.name}</CardTitle>
              <Badge variant="secondary">{currentAssessment.estimatedTime}</Badge>
            </div>
            <CardDescription>{currentAssessment.description}</CardDescription>
          </CardHeader>
        </Card>

        {/* Question */}
        <Card className="glass mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">
                문항 {currentQuestionIndex + 1} / {currentAssessment.questions.length}
              </CardTitle>
              <Badge variant="outline">
                {currentAssessmentIndex + 1} / {mockAssessmentSet.assessments.length} 검사
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {currentQuestion.type === "likert" && (
              <LikertQuestion question={currentQuestion} value={getCurrentAnswer()} onChange={handleAnswer} />
            )}
            {currentQuestion.type === "visual_analog" && (
              <VisualAnalogQuestion question={currentQuestion} value={getCurrentAnswer()} onChange={handleAnswer} />
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button variant="outline" onClick={handlePrevious} disabled={isFirstQuestion} className="bg-transparent">
            <ArrowLeft className="w-4 h-4 mr-2" />
            이전
          </Button>

          <Button onClick={handleNext} disabled={!canGoNext() || isSubmitting} className="flex items-center space-x-2">
            <span>{isLastQuestion ? (isSubmitting ? "제출 중..." : "제출하기") : "다음"}</span>
            {!isLastQuestion && <ArrowRight className="w-4 h-4" />}
          </Button>
        </div>

        {/* Instructions */}
        <Card className="glass mt-8">
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground space-y-2">
              <p className="font-medium text-foreground">안내사항</p>
              <ul className="space-y-1 ml-4">
                <li>• 각 문항을 신중히 읽고 가장 적절한 답변을 선택해주세요</li>
                <li>• 정답이 있는 것이 아니므로 솔직하게 답변해주시면 됩니다</li>
                <li>• 모든 문항에 답변하셔야 다음으로 진행할 수 있습니다</li>
                <li>• 검사 중 문의사항이 있으시면 담당 상담사에게 연락해주세요</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
