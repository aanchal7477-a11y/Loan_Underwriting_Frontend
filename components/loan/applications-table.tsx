"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Application {
  id: string
  applicant: string
  loanType: string
  amount: string
  status: string
  statusColor: string
}

interface ApplicationsTableProps {
  applications: Application[]
  selectedApplication?: Application
  onApplicationSelect: (application: Application) => void
  className?: string
}

export function ApplicationsTable({
  applications,
  selectedApplication,
  onApplicationSelect,
  className,
}: ApplicationsTableProps) {
  return (
    <Card className={cn("shadow-lg border p-0 rounded-sm border-slate-300  overflow-hidden", className)}>
      <CardContent className="p-0">
        <div className="overflow-hidden">
          <table className="w-full border-collapse text-sm">
            <thead className="font-bold bg-gray-50">
              <tr>
                {["Application No", "Applicant", "Loan Type", "Amount", "Status"].map((header) => (
                  <th
                    key={header}
                    className="text-left px-6 py-3 font-bold text-gray-600 uppercase tracking-wider text-xs"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {applications.length > 0 ? (
                applications.map((application, idx) => {
                  const isSelected = selectedApplication?.id === application.id
                  return (
                    <tr
                      key={application.id}
                      className={cn(
                        "transition-all duration-200 cursor-pointer transform hover:scale-[1.01]",
                        idx % 2 === 0 ? "bg-white" : "bg-gray-50",
                        isSelected
                          ? "bg-blue-50 border-l-4 border-blue-500 shadow-md"
                          : "hover:bg-blue-50"
                      )}
                      onClick={() => onApplicationSelect(application)}
                    >
                      <td className="px-6 py-4 font-semibold text-gray-900">{application.id}</td>
                      <td className="px-6 py-4 text-gray-800">{application.applicant}</td>
                      <td className="px-6 py-4 text-gray-700">{application.loanType}</td>
                      <td className="px-6 py-4 font-semibold text-gray-900">{application.amount}</td>
                      <td className="px-6 py-4">
                        <Badge
                          className={cn(
                            "px-3 py-1 rounded-full text-xs font-semibold shadow-sm",
                            application.statusColor,
                            "text-white"
                          )}
                        >
                          {application.status}
                        </Badge>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-gray-500 italic"
                  >
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
