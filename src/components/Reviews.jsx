import React from 'react'

const Reviews = () => {
  const data = [
    {
      name: "Aakash Menon",
      review: "WFM Portal made scheduling so much easier. Our team efficiency improved drastically!"
    },
    {
      name: "Priya Sharma",
      review: "The attendance tracking and analytics features are incredibly accurate and helpful."
    },
    {
      name: "Rahul Verma",
      review: "The interface is clean and easy to use. Highly recommended for any company."
    }
  ]

  return (
    <section className="max-w-6xl mx-auto py-16 px-6">
      <h3 className="text-3xl font-bold text-gray-800 text-center mb-10">
        What Users Say
      </h3>

      <div className="grid md:grid-cols-3 gap-8">
        {data.map((item, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-md">
            <p className="text-gray-600 italic mb-4">"{item.review}"</p>
            <h4 className="font-semibold text-gray-800 text-right">- {item.name}</h4>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Reviews