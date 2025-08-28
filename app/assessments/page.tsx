"use client"

import { useState } from "react"
import Link from "next/link"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, ClipboardList, User, Calendar, LinkIcon, MoreVertical } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock data for demonstration
const mockAssessmentSets = [
  {
    id: "1",
    name: "초기 평가 세트",
    clientName: "김○○",
    clientId: "1",
    createdAt: "2024-01-20",
    expiresAt: "2024-01-27",
    status: "completed",
    assessmentTypes: ["PHQ-9 우울 검사", "GAD-7 불안 검사", "상담 만족도 검사"],
    accessToken: "abc123def456",
    completedAt: "2024-01-21",
  },
  {
    id: "2",
    name: "추적 검사",
    clientName: "이○○",
    clientId: "2",
    createdAt: "2024-01-18",
    expiresAt: "2024-01-25",
    status: "in_progress",
    assessmentTypes: ["PHQ-9 우울 검사", "ORS"],
    accessToken: "def456ghi789",
    completedAt: null,
  },
  {
    id: "3",
    name: "종합 심리검사",
    clientName: "박○○",
    clientId: "3",
    createdAt: "2024-01-15",
    expiresAt: "2024-01-22",
    status: "pending",
    assessmentTypes: ["PHQ-9 우울 검사", "Beck 우울 검사 (BDI-II)", "GAD-7 불안 검사"],
    accessToken: "ghi789jkl012",
    completedAt: null,
  },
]

export default function AssessmentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredSets, setFilteredSets] = useState(mockAssessmentSets)

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    if (term.trim() === "") {
      setFilteredSets(mockAssessmentSets)
    } else {
      const filtered = mockAssessmentSets.filter(
        (set) =>
          set.name.toLowerCase().includes(term.toLowerCase()) ||
          set.clientName.toLowerCase().includes(term.toLowerCase()),
      )
      setFilteredSets(filtered)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">완료</Badge>
      case "in_progress":
        return <Badge className="bg-blue-100 text-blue-800">진행중</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">대기</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const copyAssessmentLink = (token: string) => {
    const link = `${window.location.origin}/assessment/${token}`
    navigator.clipboard.writeText(link)
    // In a real app, you'd show a toast notification here
    alert("링크가 클립보드에 복사되었습니다!")
  }

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">검사 관리</h1>
            <p className="text-muted-foreground">심리검사 세트를 구성하고 관리하세요</p>
          </div>
          <Link href="/assessments/new">
            <Button className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>새 검사 세트 만들기</span>
            </Button>
          </Link>
        </div>

        {/* Search */}
        <Card className="glass mb-6">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="검사 세트명 또는 내담자명으로 검색..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{mockAssessmentSets.length}</p>
                  <p className="text-sm text-muted-foreground">총 검사 세트</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {mockAssessmentSets.filter((set) => set.status === "completed").length}
                  </p>
                  <p className="text-sm text-muted-foreground">완료</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {mockAssessmentSets.filter((set) => set.status === "in_progress").length}
                  </p>
                  <p className="text-sm text-muted-foreground">진행중</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {mockAssessmentSets.filter((set) => set.status === "pending").length}
                  </p>
                  <p className="text-sm text-muted-foreground">대기</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Assessment Sets List */}
        <Card className="glass">
          <CardHeader>
            <CardTitle>검사 세트 목록</CardTitle>
            <CardDescription>{filteredSets.length}개의 검사 세트가 검색되었습니다</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredSets.map((set) => (
                <div
                  key={set.id}
                  className="flex flex-col lg:flex-row lg:items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors gap-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-medium text-foreground">{set.name}</h3>
                      {getStatusBadge(set.status)}
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span>{set.clientName}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>생성: {set.createdAt}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>만료: {set.expiresAt}</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {set.assessmentTypes.map((type, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyAssessmentLink(set.accessToken)}
                      className="flex items-center space-x-2"
                    >
                      <LinkIcon className="w-4 h-4" />
                      <span>링크 복사</span>
                    </Button>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/clients/${set.clientId}`}>내담자 정보</Link>
                        </DropdownMenuItem>
                        {set.status === "completed" && (
                          <DropdownMenuItem asChild>
                            <Link href={`/results/${set.id}`}>결과 보기</Link>
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem>검사 세트 수정</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">삭제</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}

              {filteredSets.length === 0 && (
                <div className="text-center py-8">
                  <ClipboardList className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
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
