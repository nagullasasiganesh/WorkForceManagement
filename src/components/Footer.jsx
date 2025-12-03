import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-800 py-6 mt-16">
      <p className="text-center text-gray-300">
        © {new Date().getFullYear()} WFM Portal. All Rights Reserved.
      </p>
    </footer>
  )
}

export default Footer