import React from 'react'

function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div>{children}</div>
  )
}

export default DashboardLayout