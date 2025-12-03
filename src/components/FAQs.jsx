import React from 'react'

const FAQs = () => {
  const faqList = [
    {
      q: "What is WFM?",
      a: "It's a system that manages scheduling, attendance, and productivity tracking."
    },
    {
      q: "Is the portal mobile-friendly?",
      a: "Yes, the portal is fully responsive and works on any device."
    },
    {
      q: "Can admins monitor employee performance?",
      a: "Yes, admins get real-time performance dashboards and reports."
    }
  ]

  return (
    <section className="bg-gray-50 py-16 px-6">
      <h3 className="text-3xl font-bold text-gray-800 text-center mb-10">
        Frequently Asked Questions
      </h3>

      <div className="max-w-4xl mx-auto space-y-6">
        {faqList.map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-md">
            <h4 className="font-bold text-gray-800">{item.q}</h4>
            <p className="text-gray-600 mt-2">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FAQs
