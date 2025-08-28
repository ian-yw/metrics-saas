"use client"

import { useState } from "react"
import Link from "next/link"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, BarChart3, TrendingUp, TrendingDown, Minus, User, Calendar, Download, Eye } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock data for demonstration
const mockResults = [
  {
    id: "1",
    clientName: "김○○",
    clientId: "1",
    assessmentName: "초기 평가 세트",
    completedAt: "2024-01-21",
    assessmentTypes: [
      { name: "PHQ-9", score: 12, level: "moderate", trend: "stable" },
      { name: "GAD-7", score: 8, level: "mild", trend: "improving" },
      { name: "만족도", score: 4.2, level: "high", trend: "improving" },
    ],
    overallRisk: "moderate",
    previousResults: 2,
  },
  {
    id: "2",
    clientName: "이○○",
    clientId: "2",
    assessmentName: "추적 검사",
    completedAt: "2024-01-20",
    assessmentTypes: [
      { name: "PHQ-9", score: 6, level: "mild", trend: "improving" },
      { name: "ORS", score: 28, level: "non_clinical", trend: "improving" },
    ],
    overallRisk: "low",
    previousResults: 4,
  },
  {
    id: "3",
    clientName: "박○○",
    clientId: "3",
    assessmentName: "종합 심리검사",
    completedAt: "2024-01-19",
    assessmentTypes: [
      { name: "PHQ-9", score: 18, level: "moderately_severe", trend: "worsening" },
      { name: "Beck", score: 25, level: "moderate", trend: "stable" },
      { name: "GAD-7", score: 15, level: "severe", trend: "worsening" },
    ],
    overallRisk: "high",
    previousResults: 1,
  },
  {
    id: "4",
    clientName: "최○○",
    clientId: "4",
    assessmentName: "정기 검사",
    completedAt: "2024-01-18",
    assessmentTypes: [
      { name: "PHQ-9", score: 3, level: "minimal", trend: "improving" },
      { name: "GAD-7", score: 2, level: "minimal", trend: "stable" },
    ],
    overallRisk: "low",
    previousResults: 6,
  },
]

export default function ResultsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [riskFilter, setRiskFilter] = useState("all")
  const [filteredResults, setFilteredResults] = useState(mockResults)

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    applyFilters(term, riskFilter)
  }

  const handleRiskFilter = (risk: string) => {
    setRiskFilter(risk)
    applyFilters(searchTerm, risk)
  }

  const applyFilters = (search: string, risk: string) => {
    let filtered = mockResults

    if (search.trim()) {
      filtered = filtered.filter(
        (result) =>
          result.clientName.toLowerCase().includes(search.toLowerCase()) ||
          result.assessmentName.toLowerCase().includes(search.toLowerCase()),
      )
    }

    if (risk !== "all") {
      filtered = filtered.filter((result) => result.overallRisk === risk)
    }

    setFilteredResults(filtered)
  }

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
      case "non_clinical":
        return "text-green-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">결과 분석</h1>
            <p className="text-muted-foreground">심리검사 결과를 확인하고 분석하세요</p>
          </div>
          <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
            <Download className="w-4 h-4" />
            <span>전체 결과 내보내기</span>
          </Button>
        </div>

        {/* Filters */}
        <Card className="glass mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="내담자명 또는 검사명으로 검색..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={riskFilter} onValueChange={handleRiskFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="위험도 필터" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체</SelectItem>
                  <SelectItem value="high">고위험</SelectItem>
                  <SelectItem value="moderate">중위험</SelectItem>
                  <SelectItem value="low">저위험</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{mockResults.length}</p>
                  <p className="text-sm text-muted-foreground">총 결과</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {mockResults.filter((r) => r.overallRisk === "high").length}
                  </p>
                  <p className="text-sm text-muted-foreground">고위험</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                  <Minus className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {mockResults.filter((r) => r.overallRisk === "moderate").length}
                  </p>
                  <p className="text-sm text-muted-foreground">중위험</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                  <TrendingDown className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {mockResults.filter((r) => r.overallRisk === "low").length}
                  </p>
                  <p className="text-sm text-muted-foreground">저위험</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results List */}
        <Card className="glass">
          <CardHeader>
            <CardTitle>검사 결과 목록</CardTitle>
            <CardDescription>{filteredResults.length}개의 결과가 검색되었습니다</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredResults.map((result) => (
                <div
                  key={result.id}
                  className="flex flex-col lg:flex-row lg:items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors gap-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-medium text-foreground">{result.assessmentName}</h3>
                      {getRiskBadge(result.overallRisk)}
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span>{result.clientName}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{result.completedAt}</span>
                      </span>
                      <span>이전 결과 {result.previousResults}회</span>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {result.assessmentTypes.map((assessment, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <span className="font-medium">{assessment.name}:</span>
                          <span className={`font-semibold ${getLevelColor(assessment.level)}`}>{assessment.score}</span>
                          {getTrendIcon(assessment.trend)}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Link href={`/results/${result.id}`}>
                      <Button variant="outline" size="sm" className="flex items-center space-x-2 bg-transparent">
                        <Eye className="w-4 h-4" />
                        <span>상세 보기</span>
                      </Button>
                    </Link>

                    <Link href={`/clients/${result.clientId}`}>
                      <Button variant="ghost" size="sm">
                        내담자 정보
                      </Button>
                    </Link>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>PDF 다운로드</DropdownMenuItem>
                        <DropdownMenuItem>Excel 내보내기</DropdownMenuItem>
                        <DropdownMenuItem>결과 공유 링크</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}

              {filteredResults.length === 0 && (
                <div className="text-center py-8">
                  <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">검색 결과가 없습니다</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
