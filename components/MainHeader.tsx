"use client"
 
import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
 import Link from "next/link"
import { Button } from "./ui/button"
import { Plus } from "lucide-react"

const MainHeader = () => {
  const router = useRouter()
  const pathname = usePathname()
  const [activeTab, setActiveTab] = useState("/")
 
  const tabs = [
    { name: "QA Analysis", path: "/" },
    { name: "Synthesis", path: "/synthesis" },
  ]
 
  // Sync active tab with URL
  useEffect(() => {
    const currentTab = tabs.find((tab) => tab.path === pathname)
    setActiveTab(currentTab ? currentTab.path : "/")
  }, [pathname])
 
  const handleTabChange = (path: string) => {
    setActiveTab(path)
    router.push(path)
  }
 
  return (
    <div className="bg-sidebar  overflow-hidden bg-blue-500 border-b border-gray-300 p-2 px-4 flex items-center justify-between sticky top-0 z-50">
      {/* Sidebar Title */}
      <h1 className="text-3xl font-bold text-gray-900">Loan Applications</h1>
          <Link href="/create-application">
            <Button className="bg-blue-600 hover:bg-blue-700 shadow-sm">
              <Plus className="w-4 h-4 mr-2" />
              Create New Application
            </Button>
          </Link>
     
    </div>
 
 
  )
}
 
 
 
export default MainHeader