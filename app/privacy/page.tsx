"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, Download, Trash2, Eye, Lock, AlertTriangle } from "lucide-react"

export default function PrivacyPage() {
  const { data: session } = useSession()
  const [loading, setLoading] = useState(false)
  const [exportStatus, setExportStatus] = useState("")
  const [deleteConfirm, setDeleteConfirm] = useState(false)

  const exportData = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/privacy/export", {
        method: "POST",
      })

      if (response.ok) {
        const data = await response.json()
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `engagex-data-export-${new Date().toISOString().split("T")[0]}.json`
        a.click()
        setExportStatus("Data exported successfully")
      }
    } catch (error) {
      setExportStatus("Export failed")
    } finally {
      setLoading(false)
    }
  }

  const deleteAccount = async () => {
    if (!deleteConfirm) return

    setLoading(true)
    try {
      const response = await fetch("/api/privacy/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirmDeletion: true }),
      })

      if (response.ok) {
        alert("Account anonymized successfully. You will be signed out.")
        window.location.href = "/auth/signin"
      }
    } catch (error) {
      alert("Account deletion failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">E</span>
                </div>
                <span className="text-xl font-bold">EngageX</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" asChild>
                <a href="/">Home</a>
              </Button>
              <Button variant="ghost" asChild>
                <a href="/dashboard">Dashboard</a>
              </Button>
              <Button variant="outline" className="bg-green-600 hover:bg-green-700">
                Privacy & Security
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Privacy & Security</h1>
          <p className="text-slate-400">Manage your data, privacy settings, and security preferences.</p>
        </div>

        <Tabs defaultValue="privacy" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800">
            <TabsTrigger value="privacy">Privacy Controls</TabsTrigger>
            <TabsTrigger value="security">Security Settings</TabsTrigger>
            <TabsTrigger value="data">Data Management</TabsTrigger>
          </TabsList>

          <TabsContent value="privacy" className="space-y-6">
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Eye className="h-6 w-6 text-blue-500" />
                  <div>
                    <CardTitle>Data Processing Consent</CardTitle>
                    <CardDescription>Control how your data is processed and used</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Essential Data Processing</p>
                    <p className="text-sm text-slate-400">Required for core platform functionality</p>
                  </div>
                  <Switch checked disabled />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Analytics & Performance</p>
                    <p className="text-sm text-slate-400">Help us improve the platform</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Marketing Communications</p>
                    <p className="text-sm text-slate-400">Receive updates and promotional content</p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Third-party Integrations</p>
                    <p className="text-sm text-slate-400">Share data with connected services</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <CardTitle>Privacy Settings</CardTitle>
                <CardDescription>Control your profile visibility and data sharing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Profile visibility</span>
                  <Badge variant="outline">Public</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Activity status</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span>Show in team matching</span>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <span>Analytics participation</span>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Shield className="h-6 w-6 text-green-500" />
                  <div>
                    <CardTitle>Account Security</CardTitle>
                    <CardDescription>Protect your account with additional security measures</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-slate-400">Add an extra layer of security</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Enable 2FA
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Login Notifications</p>
                    <p className="text-sm text-slate-400">Get notified of new sign-ins</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Session Management</p>
                    <p className="text-sm text-slate-400">View and manage active sessions</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Manage Sessions
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Lock className="h-6 w-6 text-yellow-500" />
                  <div>
                    <CardTitle>Encryption Status</CardTitle>
                    <CardDescription>Your data protection status</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Data at rest</span>
                  <Badge className="bg-green-600">Encrypted</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Data in transit</span>
                  <Badge className="bg-green-600">TLS 1.3</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Chat messages</span>
                  <Badge className="bg-green-600">End-to-end</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>File uploads</span>
                  <Badge className="bg-green-600">Encrypted</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Download className="h-6 w-6 text-blue-500" />
                  <div>
                    <CardTitle>Data Export</CardTitle>
                    <CardDescription>Download a copy of your data (GDPR Article 20)</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-400">
                  Export all your personal data including profile information, event history, messages, and analytics
                  data in JSON format.
                </p>

                <Button onClick={exportData} disabled={loading} className="bg-blue-600 hover:bg-blue-700">
                  {loading ? "Exporting..." : "Export My Data"}
                </Button>

                {exportStatus && (
                  <Alert>
                    <AlertDescription>{exportStatus}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-700 border-red-500/50">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Trash2 className="h-6 w-6 text-red-500" />
                  <div>
                    <CardTitle className="text-red-400">Account Deletion</CardTitle>
                    <CardDescription>Permanently delete your account and data (GDPR Article 17)</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert className="border-red-500/50 bg-red-500/10">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription className="text-red-400">
                    This action cannot be undone. Your account will be anonymized and all personal data will be removed.
                  </AlertDescription>
                </Alert>

                <div className="flex items-center space-x-2">
                  <Switch checked={deleteConfirm} onCheckedChange={setDeleteConfirm} />
                  <span className="text-sm">I understand this action is permanent</span>
                </div>

                <Button onClick={deleteAccount} disabled={!deleteConfirm || loading} variant="destructive">
                  {loading ? "Deleting..." : "Delete My Account"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
