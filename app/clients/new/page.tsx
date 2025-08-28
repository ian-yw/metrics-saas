"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Save, User } from "lucide-react"
import Link from "next/link"

export default function NewClientPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    notes: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In a real app, you would make an API call here
    console.log("Creating new client:", formData)

    setIsLoading(false)
    router.push("/clients")
  }

  const isFormValid = formData.name.trim() && formData.phone.trim() && formData.age

  return (
    <DashboardLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-6">
          <Link href="/clients">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              뒤로가기
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-semibold text-foreground">새 내담자 추가</h1>
            <p className="text-muted-foreground">새로운 내담자의 기본 정보를 입력하세요</p>
          </div>
        </div>

        <div className="max-w-2xl">
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>내담자 정보</span>
              </CardTitle>
              <CardDescription>
                내담자의 기본 정보를 정확히 입력해주세요. 모든 정보는 안전하게 보호됩니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    이름 <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="내담자의 이름을 입력하세요"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="glass-strong"
                    required
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    휴대전화번호 <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="010-0000-0000"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="glass-strong"
                    required
                  />
                  <p className="text-xs text-muted-foreground">검사 링크 전달 및 연락을 위해 사용됩니다</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age" className="text-sm font-medium">
                    나이 <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="나이를 입력하세요"
                    value={formData.age}
                    onChange={(e) => handleInputChange("age", e.target.value)}
                    className="glass-strong"
                    min="1"
                    max="120"
                    required
                  />
                  <p className="text-xs text-muted-foreground">연령대별 검사 해석을 위해 필요합니다</p>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-sm font-medium">
                    메모 (선택사항)
                  </Label>
                  <Textarea
                    id="notes"
                    placeholder="내담자에 대한 추가 정보나 특이사항을 입력하세요"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    className="glass-strong min-h-[100px]"
                    rows={4}
                  />
                </div>

                {/* Submit Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button type="submit" disabled={!isFormValid || isLoading} className="flex items-center space-x-2">
                    <Save className="w-4 h-4" />
                    <span>{isLoading ? "저장 중..." : "내담자 추가"}</span>
                  </Button>
                  <Link href="/clients">
                    <Button type="button" variant="outline" className="w-full sm:w-auto bg-transparent">
                      취소
                    </Button>
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Privacy Notice */}
          <Card className="glass mt-6">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">개인정보 보호 안내</p>
                  <p>
                    입력하신 모든 정보는 암호화되어 안전하게 저장되며, 심리검사 및 상담 목적으로만 사용됩니다. 개인정보
                    처리방침에 따라 엄격히 관리됩니다.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
