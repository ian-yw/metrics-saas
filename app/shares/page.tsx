"use client"

import { useState } from "react"
import Link from "next/link"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Share2, LinkIcon, Calendar, User, Copy, Plus, Eye, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock data for demonstration
const mockShares = [
  {
    id: "1",
    clientName: "김○○",
    clientId: "1",
    resultId: "1",
    assessmentName: "초기 평가 세트",
    shareToken: "share_abc123def456",
    createdAt: "2024-01-21",
    expiresAt: "2024-01-28",
    isActive: true,
    viewCount: 3,
    lastViewed: "2024-01-22",
  },
  {
    id: "2",
    clientName: "이○○",
    clientId: "2",
    resultId: "2",
    assessmentName: "추적 검사",
    shareToken: "share_def456ghi789",
    createdAt: "2024-01-20",
    expiresAt: "2024-01-27",
    isActive: true,
    viewCount: 1,
    lastViewed: "2024-01-20",
  },
  {
    id: "3",
    clientName: "박○○",
    clientId: "3",
    resultId: "3",
    assessmentName: "종합 심리검사",
    shareToken: "share_ghi789jkl012",
    createdAt: "2024-01-19",
    expiresAt: "2024-01-26",
    isActive: false,
    viewCount: 0,
    lastViewed: null,
  },
]

const mockResults = [
  { id: "1", clientName: "김○○", assessmentName: "초기 평가 세트", completedAt: "2024-01-21" },
  { id: "2", clientName: "이○○", assessmentName: "추적 검사", completedAt: "2024-01-20" },
  { id: "4", clientName: "최○○", assessmentName: "정기 검사", completedAt: "2024-01-18" },
]

export default function SharesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredShares, setFilteredShares] = useState(mockShares)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newShare, setNewShare] = useState({
    resultId: "",
    expirationDays: "7",
  })

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    if (term.trim() === "") {
      setFilteredShares(mockShares)
    } else {
      const filtered = mockShares.filter(
        (share) =>
          share.clientName.toLowerCase().includes(term.toLowerCase()) ||
          share.assessmentName.toLowerCase().includes(term.toLowerCase()),
      )
      setFilteredShares(filtered)
    }
  }

  const copyShareLink = (token: string) => {
    const link = `${window.location.origin}/share/${token}`
    navigator.clipboard.writeText(link)
    alert("공유 링크가 클립보드에 복사되었습니다!")
  }

  const handleCreateShare = () => {
    // In a real app, this would make an API call
    const newToken = `share_${Math.random().toString(36).substring(2, 15)}`
    console.log("Creating new share:", { ...newShare, token: newToken })
    setIsCreateDialogOpen(false)
    setNewShare({ resultId: "", expirationDays: "7" })
  }

  const getStatusBadge = (share: (typeof mockShares)[0]) => {
    if (!share.isActive) {
      return <Badge variant="secondary">비활성</Badge>
    }
    const expiresAt = new Date(share.expiresAt)
    const now = new Date()
    const isExpired = expiresAt < now

    if (isExpired) {
      return <Badge className="bg-red-100 text-red-800">만료됨</Badge>
    }

    const daysLeft = Math.ceil((expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    if (daysLeft <= 1) {
      return <Badge className="bg-orange-100 text-orange-800">곧 만료</Badge>
    }

    return <Badge className="bg-green-100 text-green-800">활성</Badge>
  }

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">결과 공유 관리</h1>
            <p className="text-muted-foreground">내담자와 결과를 안전하게 공유하세요</p>
          </div>

          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>새 공유 링크 생성</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>결과 공유 링크 생성</DialogTitle>
                <DialogDescription>내담자가 결과를 확인할 수 있는 안전한 링크를 생성합니다</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="result">공유할 결과 선택</Label>
                  <Select
                    value={newShare.resultId}
                    onValueChange={(value) => setNewShare((prev) => ({ ...prev, resultId: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="결과를 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockResults.map((result) => (
                        <SelectItem key={result.id} value={result.id}>
                          {result.clientName} - {result.assessmentName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expiration">만료 기간</Label>
                  <Select
                    value={newShare.expirationDays}
                    onValueChange={(value) => setNewShare((prev) => ({ ...prev, expirationDays: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">3일</SelectItem>
                      <SelectItem value="7">7일 (기본)</SelectItem>
                      <SelectItem value="14">14일</SelectItem>
                      <SelectItem value="30">30일</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    취소
                  </Button>
                  <Button onClick={handleCreateShare} disabled={!newShare.resultId}>
                    링크 생성
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <Card className="glass mb-6">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="내담자명 또는 검사명으로 검색..."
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
                  <Share2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{mockShares.length}</p>
                  <p className="text-sm text-muted-foreground">총 공유</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                  <LinkIcon className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {mockShares.filter((s) => s.isActive && new Date(s.expiresAt) > new Date()).length}
                  </p>
                  <p className="text-sm text-muted-foreground">활성 링크</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Eye className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {mockShares.reduce((sum, share) => sum + share.viewCount, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">총 조회수</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {
                      mockShares.filter((s) => {
                        const expiresAt = new Date(s.expiresAt)
                        const now = new Date()
                        const daysLeft = Math.ceil((expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
                        return daysLeft <= 1 && daysLeft > 0
                      }).length
                    }
                  </p>
                  <p className="text-sm text-muted-foreground">곧 만료</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Shares List */}
        <Card className="glass">
          <CardHeader>
            <CardTitle>공유 링크 목록</CardTitle>
            <CardDescription>{filteredShares.length}개의 공유 링크가 검색되었습니다</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredShares.map((share) => (
                <div
                  key={share.id}
                  className="flex flex-col lg:flex-row lg:items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors gap-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-medium text-foreground">{share.assessmentName}</h3>
                      {getStatusBadge(share)}
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span>{share.clientName}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>생성: {share.createdAt}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>만료: {share.expiresAt}</span>
                      </span>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>조회 {share.viewCount}회</span>
                      {share.lastViewed && <span>최근 조회: {share.lastViewed}</span>}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyShareLink(share.shareToken)}
                      className="flex items-center space-x-2 bg-transparent"
                    >
                      <Copy className="w-4 h-4" />
                      <span>링크 복사</span>
                    </Button>

                    <Link href={`/share/${share.shareToken}`} target="_blank">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </Link>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Calendar className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>만료일 연장</DropdownMenuItem>
                        <DropdownMenuItem>링크 비활성화</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" />
                          삭제
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}

              {filteredShares.length === 0 && (
                <div className="text-center py-8">
                  <Share2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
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
