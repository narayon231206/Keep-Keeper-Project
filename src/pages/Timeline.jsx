import React, { useState, useEffect } from 'react'
import { BiPhoneCall } from 'react-icons/bi'

import { MdOutlineTextsms } from 'react-icons/md'
import { PiVideoCameraLight } from 'react-icons/pi'

const Timeline = () => {
  const [activities, setActivities] = useState([])
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('timeline')) || []
    setActivities(data)
  }, [])

  const filteredData =
    filter === 'All' ? activities : activities.filter((item) => item.type === filter)

  return (
    <div className="max-w-4xl mx-auto py-16 px-6 min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Timeline</h1>

      <select
        onChange={(e) => setFilter(e.target.value)}
        className="mb-10 p-5 bg-white border border-gray-200 rounded-xl outline-none shadow-sm text-gray-600 font-medium"
      >
        <option value="All">Filter timeline</option>
        <option value="Call">Call</option>
        <option value="Text">Text</option>
        <option value="Video">Video</option>
      </select>

      <div className="space-y-4">
        {filteredData.length > 0 ? (
          filteredData.map((item,index) => (
            <div
              key={index}
              className="flex items-center gap-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
            >
              <div className="p-4 bg-slate-50 rounded-2xl text-gray-500 text-2xl">
                {item.type === 'Call' && <BiPhoneCall />}
                {item.type === 'Text' && <MdOutlineTextsms />}
                {item.type === 'Video' && <PiVideoCameraLight />}
              </div>
              <div>
                <h4 className="font-bold text-xl text-gray-800">{item.title}</h4>
                <p className="text-gray-400 font-medium">{item.date}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-center py-20">No interactions logged yet.</p>
        )}
      </div>
    </div>
  )
}

export default Timeline
