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
    <Card className={cn("shadow-sm border rounded-xl", className)}>
      <CardContent className="p-0">
        <div className="overflow-x-auto rounded-xl">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left px-6 py-3 font-semibold text-gray-600 uppercase tracking-wider text-xs">
                  Application No
                </th>
                <th className="text-left px-6 py-3 font-semibold text-gray-600 uppercase tracking-wider text-xs">
                  Applicant
                </th>
                <th className="text-left px-6 py-3 font-semibold text-gray-600 uppercase tracking-wider text-xs">
                  Loan Type
                </th>
                <th className="text-left px-6 py-3 font-semibold text-gray-600 uppercase tracking-wider text-xs">
                  Amount
                </th>
                <th className="text-left px-6 py-3 font-semibold text-gray-600 uppercase tracking-wider text-xs">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {applications.length > 0 ? (
                applications.map((application, idx) => (
                  <tr
                    key={application.id}
                    className={cn(
                      "border-b transition-colors duration-150 cursor-pointer",
                      idx % 2 === 0 ? "bg-white" : "bg-gray-50",
                      "hover:bg-blue-50/50",
                      selectedApplication?.id === application.id
                        ? "bg-blue-50 border-l-4 border-blue-500"
                        : ""
                    )}
                    onClick={() => onApplicationSelect(application)}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">{application.id}</td>
                    <td className="px-6 py-4 text-gray-800">{application.applicant}</td>
                    <td className="px-6 py-4 text-gray-700">{application.loanType}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{application.amount}</td>
                    <td className="px-6 py-4">
                      <Badge
                        className={cn(
                          "px-3 py-1 rounded-full text-xs font-medium shadow-sm",
                          application.statusColor,
                          "text-white"
                        )}
                      >
                        {application.status}
                      </Badge>
                    </td>
                  </tr>
                ))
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
