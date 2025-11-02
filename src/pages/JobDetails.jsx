import React from 'react'
import { useParams } from "react-router-dom";
const JobDetails = () => {
      const { id } = useParams();

  return (
    <div className="max-w-3xl mx-auto bg-white/5 p-6 rounded-xl border border-gray-700 shadow-lg">
        <h1 className="text-2xl font-semibold mb-3">Job Details for ID: {id}</h1>
        <p className="text-gray-300">
        Here we will show full job description, requirements, company info, apply button, etc.
      </p>
    </div>
  )
}

export default JobDetails
