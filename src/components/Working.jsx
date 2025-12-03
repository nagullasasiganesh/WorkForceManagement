import React from 'react'

const Working = () => {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <h3 className="text-3xl font-bold text-gray-800 text-center mb-10">
        How It Works
      </h3>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        <div className="p-6 bg-white rounded-xl shadow-md text-center">
          <h4 className="text-xl font-semibold mb-2">1. Employee Scheduling</h4>
          <p className="text-gray-600">
            Auto-generate efficient shift schedules for employees based on availability and workload.
          </p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow-md text-center">
          <h4 className="text-xl font-semibold mb-2">2. Attendance Tracking</h4>
          <p className="text-gray-600">
            Track login hours, breaks, shift completion, and real-time attendance reports.
          </p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow-md text-center">
          <h4 className="text-xl font-semibold mb-2">3. Performance Insights</h4>
          <p className="text-gray-600">
            Get analytics on employee productivity, hours worked, and efficiency metrics.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Working