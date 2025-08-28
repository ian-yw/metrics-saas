"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, User, ClipboardList, Calendar } from "lucide-react"

// Mock data for available assessment types
const availableAssessments = [
  {
    id: "1",
    name: "PHQ-9 우울 검사",
    category: "depression",
    description: "지난 2주간의 우울 증상을 평가하는 검사입니다.",
    estimatedTime: "5-10분",
  },
  {
    id: "2",
    name: "Beck 우울 검사 (BDI-II)",
    category: "depression",
    description: "Beck 우울 척도로 우울 증상의 심각도를 측정합니다.",
    estimatedTime: "10-15분",
  },
  {
    id: "3",
    name: "GAD-7 불안 검사",
    category: "anxiety",
    description: "일반화된 불안장애 선별을 위한 검사입니다.",
    estimatedTime: "5-10분",
  },
  {
    id: "4",
    name: "상담 만족도 검사",
    category: "satisfaction",
    description: "상담 서비스에 대한 만족도를 평가합니다.",
    estimatedTime: "3-5분",
  },
  {
    id: "5",
    name: "ORS (Outcome Rating Scale)",
    category: "ors",
    description: "치료 결과를 측정하는 간단한 척도입니다.",
    estimatedTime: "2-3분",
  },
]

// Mock clients data
const mockClients = [
  { id: "1", name: "김○○" },
  { id: "2", name: "이○○" },
  { id: "3", name: "박○○" },
  { id: "4", name: "최○○" },
]

export default function NewAssessmentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const preselectedClientId = searchParams.get("clientId")

  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    clientId: preselectedClientId || "",
    selectedAssessments: [] as string[],
    expirationDays: "7",
  })

  const handleAssessmentToggle = (assessmentId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      selectedAssessments: checked
        ? [...prev.selectedAssessments, assessmentId]
        : prev.selectedAssessments.filter((id) => id !== assessmentId),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Generate access token (in real app, this would be done server-side)
    const accessToken = Math.random().toString(36).substring(2, 15)

    console.log("Creating assessment set:", { ...formData, accessToken })

    setIsLoading(false)
    router.push("/assessments")
  }

  const isFormValid = formData.name.trim() && formData.clientId && formData.selectedAssessments.length > 0

  const selectedClient = mockClients.find((client) => client.id === formData.clientId)
  const totalEstimatedTime = formData.selectedAssessments.reduce((total, assessmentId) => {
    const assessment = availableAssessments.find((a) => a.id === assessmentId)
    if (assessment) {
      const timeRange = assessment.estimatedTime.split("-")
      const avgTime = (Number.parseInt(timeRange[0]) + Number.parseInt(timeRange[1] || timeRange[0])) / 2
      return total + avgTime
    }
    return total
  }, 0)

  const categoryGroups = availableAssessments.reduce(
    (groups, assessment) => {
      const category = assessment.category
      if (!groups[category]) {
        groups[category] = []
      }
      groups[category].push(assessment)
      return groups
    },
    {} as Record<string, typeof availableAssessments>,
  )

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case "depression":
        return "우울 검사"
      case "anxiety":
        return "불안 검사"
      case "satisfaction":
        return "만족도 검사"
      case "ors":
        return "결과 척도"
      default:
        return category
    }
  }

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-6">
          <Link href="/assessments">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              뒤로가기
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-semibold text-foreground">새 검사 세트 만들기</h1>
            <p className="text-muted-foreground">내담자를 위한 심리검사 세트를 구성하세요</p>
          </div>
        </div>

        <div className="max-w-4xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <Card className="glass">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ClipboardList className="w-5 h-5" />
                  <span>기본 정보</span>
                </CardTitle>
                <CardDescription>검사 세트의 기본 정보를 입력하세요</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      검사 세트명 <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="예: 초기 평가 세트"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      className="glass-strong"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="client">
                      내담자 선택 <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.clientId}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, clientId: value }))}
                      required
                    >
                      <SelectTrigger className="glass-strong">
                        <SelectValue placeholder="내담자를 선택하세요" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockClients.map((client) => (
                          <SelectItem key={client.id} value={client.id}>
                            {client.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expiration">만료 기간</Label>
                  <Select
                    value={formData.expirationDays}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, expirationDays: value }))}
                  >
                    <SelectTrigger className="glass-strong w-full md:w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">3일</SelectItem>
                      <SelectItem value="7">7일 (기본)</SelectItem>
                      <SelectItem value="14">14일</SelectItem>
                      <SelectItem value="30">30일</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">내담자가 검사를 완료할 수 있는 기간을 설정합니다</p>
                </div>
              </CardContent>
            </Card>

            {/* Assessment Selection */}
            <Card className="glass">
              <CardHeader>
                <CardTitle>검사 선택</CardTitle>
                <CardDescription>
                  포함할 심리검사를 선택하세요 ({formData.selectedAssessments.length}개 선택됨)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {Object.entries(categoryGroups).map(([category, assessments]) => (
                    <div key={category}>
                      <h3 className="font-medium text-foreground mb-3">{getCategoryTitle(category)}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {assessments.map((assessment) => (
                          <div
                            key={assessment.id}
                            className="flex items-start space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                          >
                            <Checkbox
                              id={assessment.id}
                              checked={formData.selectedAssessments.includes(assessment.id)}
                              onCheckedChange={(checked) => handleAssessmentToggle(assessment.id, checked as boolean)}
                              className="mt-1"
                            />
                            <div className="flex-1">
                              <Label htmlFor={assessment.id} className="font-medium text-foreground cursor-pointer">
                                {assessment.name}
                              </Label>
                              <p className="text-sm text-muted-foreground mt-1">{assessment.description}</p>
                              <p className="text-xs text-muted-foreground mt-1 flex items-center space-x-1">
                                <Calendar className="w-3 h-3" />
                                <span>예상 소요시간: {assessment.estimatedTime}</span>
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Summary */}
            {(selectedClient || formData.selectedAssessments.length > 0) && (
              <Card className="glass">
                <CardHeader>
                  <CardTitle>검사 세트 요약</CardTitle>
                  <CardDescription>생성될 검사 세트의 요약 정보입니다</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedClient && (
                      <div className="flex items-center space-x-3">
                        <User className="w-5 h-5 text-muted-foreground" />
                        <span className="text-foreground">내담자: {selectedClient.name}</span>
                      </div>
                    )}

                    {formData.selectedAssessments.length > 0 && (
                      <div className="flex items-start space-x-3">
                        <ClipboardList className="w-5 h-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-foreground mb-2">선택된 검사: {formData.selectedAssessments.length}개</p>
                          <div className="flex flex-wrap gap-2">
                            {formData.selectedAssessments.map((assessmentId) => {
                              const assessment = availableAssessments.find((a) => a.id === assessmentId)
                              return assessment ? (
                                <span
                                  key={assessmentId}
                                  className="px-2 py-1 bg-secondary/20 text-secondary-foreground rounded text-xs"
                                >
                                  {assessment.name}
                                </span>
                              ) : null
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {totalEstimatedTime > 0 && (
                      <div className="flex items-center space-x-3">
                        <Calendar className="w-5 h-5 text-muted-foreground" />
                        <span className="text-foreground">예상 총 소요시간: 약 {Math.round(totalEstimatedTime)}분</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Submit Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button type="submit" disabled={!isFormValid || isLoading} className="flex items-center space-x-2">
                <Save className="w-4 h-4" />
                <span>{isLoading ? "생성 중..." : "검사 세트 생성"}</span>
              </Button>
              <Link href="/assessments">
                <Button type="button" variant="outline" className="w-full sm:w-auto bg-transparent">
                  취소
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}
