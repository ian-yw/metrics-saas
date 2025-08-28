import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, ClipboardList, BarChart3, Plus, Search } from "lucide-react"
import Link from "next/link"

export default function CounselorDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="glass-strong border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <ClipboardList className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Metrics</h1>
                <p className="text-sm text-muted-foreground">메트릭스 플랫폼</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">상담사: 김상담</span>
              <Button variant="outline" size="sm">
                로그아웃
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-foreground mb-2">대시보드</h2>
          <p className="text-muted-foreground">내담자 관리 및 심리검사를 효율적으로 진행하세요.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Link href="/clients/new">
            <Card className="glass hover:glass-strong transition-all duration-200 cursor-pointer group">
              <CardHeader className="pb-3">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-secondary/20 transition-colors">
                  <Plus className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle className="text-lg">새 내담자 추가</CardTitle>
                <CardDescription>새로운 내담자를 등록합니다</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/clients">
            <Card className="glass hover:glass-strong transition-all duration-200 cursor-pointer group">
              <CardHeader className="pb-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                  <Search className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">내담자 관리</CardTitle>
                <CardDescription>내담자 검색 및 검사 관리</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>

        {/* Recent Activity & Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Clients */}
          <Card className="glass lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>최근 내담자</span>
              </CardTitle>
              <CardDescription>최근에 추가되거나 활동한 내담자 목록</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "김○○", lastActivity: "2시간 전", status: "검사 완료" },
                  { name: "이○○", lastActivity: "1일 전", status: "검사 진행중" },
                  { name: "박○○", lastActivity: "3일 전", status: "검사 대기" },
                  { name: "최○○", lastActivity: "1주 전", status: "검사 완료" },
                ].map((client, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div>
                      <p className="font-medium text-foreground">{client.name}</p>
                      <p className="text-sm text-muted-foreground">{client.lastActivity}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        client.status === "검사 완료"
                          ? "bg-green-100 text-green-800"
                          : client.status === "검사 진행중"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {client.status}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Link href="/clients">
                  <Button variant="outline" className="w-full bg-transparent">
                    모든 내담자 보기
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5" />
                <span>통계</span>
              </CardTitle>
              <CardDescription>이번 달 활동 요약</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">24</div>
                  <p className="text-sm text-muted-foreground">총 내담자</p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">완료된 검사</span>
                    <span className="font-semibold text-foreground">18</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">진행중인 검사</span>
                    <span className="font-semibold text-foreground">6</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">이번 주 신규</span>
                    <span className="font-semibold text-foreground">3</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <Link href="/clients">
                    <Button variant="secondary" size="sm" className="w-full">
                      <Users className="w-4 h-4 mr-2" />
                      내담자별 분석 보기
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
