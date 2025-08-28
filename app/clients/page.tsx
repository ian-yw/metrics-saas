"use client"

import { useState } from "react"
import Link from "next/link"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Calendar, Phone, User, MoreVertical, ClipboardList, BarChart3 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock data for demonstration
const mockClients = [
  {
    id: "1",
    name: "김○○",
    phone: "010-1234-5678",
    birthDate: "1990-05-15",
    createdAt: "2024-01-15",
    lastAssessment: "2024-01-20",
    assessmentCount: 3,
    status: "active",
  },
  {
    id: "2",
    name: "이○○",
    phone: "010-2345-6789",
    birthDate: "1985-08-22",
    createdAt: "2024-01-10",
    lastAssessment: "2024-01-18",
    assessmentCount: 5,
    status: "active",
  },
  {
    id: "3",
    name: "박○○",
    phone: "010-3456-7890",
    birthDate: "1992-12-03",
    createdAt: "2024-01-05",
    lastAssessment: "2024-01-12",
    assessmentCount: 2,
    status: "inactive",
  },
  {
    id: "4",
    name: "최○○",
    phone: "010-4567-8901",
    birthDate: "1988-03-18",
    createdAt: "2023-12-20",
    lastAssessment: "2024-01-08",
    assessmentCount: 7,
    status: "active",
  },
]

export default function ClientsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredClients, setFilteredClients] = useState(mockClients)

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    if (term.trim() === "") {
      setFilteredClients(mockClients)
    } else {
      const filtered = mockClients.filter(
        (client) => client.name.toLowerCase().includes(term.toLowerCase()) || client.phone.includes(term),
      )
      setFilteredClients(filtered)
    }
  }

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

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">내담자 관리</h1>
            <p className="text-muted-foreground">내담자 정보를 검색하고 관리하세요</p>
          </div>
          <Link href="/clients/new">
            <Button className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>새 내담자 추가</span>
            </Button>
          </Link>
        </div>

        {/* Search */}
        <Card className="glass mb-6">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="이름 또는 전화번호로 검색..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{mockClients.length}</p>
                  <p className="text-sm text-muted-foreground">총 내담자</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {mockClients.reduce((sum, client) => sum + client.assessmentCount, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">총 검사 수</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {mockClients.filter((client) => client.status === "active").length}
                  </p>
                  <p className="text-sm text-muted-foreground">활성 내담자</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Client List */}
        <Card className="glass">
          <CardHeader>
            <CardTitle>내담자 목록</CardTitle>
            <CardDescription>{filteredClients.length}명의 내담자가 검색되었습니다</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredClients.map((client) => (
                <div
                  key={client.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">{client.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span className="flex items-center space-x-1">
                          <Phone className="w-3 h-3" />
                          <span>{client.phone}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{calculateAge(client.birthDate)}세</span>
                        </span>
                        <span>검사 {client.assessmentCount}회</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Badge variant={client.status === "active" ? "default" : "secondary"}>
                      {client.status === "active" ? "활성" : "비활성"}
                    </Badge>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/clients/${client.id}`}>상세 정보</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/assessments/new?clientId=${client.id}`}>검사 배정</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/results?clientId=${client.id}`}>결과 보기</Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}

              {filteredClients.length === 0 && (
                <div className="text-center py-8">
                  <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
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
