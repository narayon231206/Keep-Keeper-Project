import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import toast from 'react-hot-toast'
import { RiDeleteBinLine, RiNotificationSnoozeLine } from 'react-icons/ri'
import { HiOutlineArchiveBox } from 'react-icons/hi2'
import { BiPhoneCall } from 'react-icons/bi'
import { MdOutlineTextsms } from 'react-icons/md'
import { PiVideoCameraLight } from 'react-icons/pi'

const FriendDetails = () => {
  const { id } = useParams()
  const [friend, setFriend] = useState(null)

  useEffect(() => {
    fetch('/friends.json')
      .then((res) => res.json())
      .then((data) => setFriend(data.find((f) => f.id === parseInt(id))))
  }, [id])

  const logInteraction = (type) => {
    const entry = {
      friendName: friend.name,
      type,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      title: `${type} with ${friend.name}`,
    }

    const timeline = JSON.parse(localStorage.getItem('timeline')) || []
    localStorage.setItem('timeline', JSON.stringify([entry, ...timeline]))
    toast.success(`${type} interaction logged!`)
  }

  if (!friend) return null

  return (
    <div className="container mx-auto p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
      <div className="space-y-6">
        <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-50 text-center">
          <img
            src={friend.picture}
            className="w-32 h-32 rounded-full mx-auto mb-6 "
            alt={friend.name}
          />
          <h2 className="text-2xl font-bold mb-2">{friend.name}</h2>
          <div className="mb-4">
            <span className="px-4 py-1 bg-red-500 text-white rounded-full text-xs font-bold uppercase">
              {friend.status}
            </span>
          </div>
          <div className="flex justify-center gap-2 mb-4">
            {friend.tags.map((t) => (
              <span
                key={t}
                className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold uppercase"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="text-gray-400 italic">"{friend.bio}"</p>
          <p className="text-gray-400 italic">Email : {friend.email}</p>
        </div>
        <div className="flex flex-col gap-3">
          <button className="flex items-center justify-center gap-1 border border-gray-50 p-5  bg-white shadow rounded-xl text-lg font-semibold">
            <RiNotificationSnoozeLine /> Snooze 2 Weeks
          </button>

          <button className="flex items-center justify-center gap-1 border border-gray-50 p-5  bg-white shadow rounded-xl text-lg font-semibold">
            <HiOutlineArchiveBox /> Archive
          </button>

          <button className="flex items-center justify-center gap-1 border border-gray-50 p-5  bg-white shadow rounded-xl text-lg font-semibold text-red-400">
            <RiDeleteBinLine /> Delete
          </button>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-50 text-center">
            <h4 className="text-3xl font-bold">{friend.days_since_contact}</h4>
            <p className="text-gray-400 text-xs mt-2 uppercase font-bold ">Days Since Contact</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-50 text-center">
            <h4 className="text-3xl font-bold">{friend.goal}</h4>
            <p className="text-gray-400 text-xs mt-2 uppercase font-bold tracking-wider">
              Goal (Days)
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-50 text-center">
            <h4 className="text-2xl font-bold">{friend.next_due_date}</h4>
            <p className="text-gray-400 text-xs mt-2 uppercase font-bold tracking-wider">
              Next Due
            </p>
          </div>
        </div>

        <div className="flex  justify-between bg-white shadow-sm p-10 rounded-xl">
          <div className="space-y-3 text-xl">
            <p className="font-semibold">Relationship Goal</p>
            <p>
              Connect every <span className="font-bold">{friend.goal} days</span>
            </p>
          </div>
          <button className="btn">Edit</button>
        </div>

        <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-50">
          <h3 className="font-bold text-2xl mb-6">Quick Check-In</h3>
          <div className="grid grid-cols-3 gap-6">
            {['Call', 'Text', 'Video'].map((type) => (
              <button
                key={type}
                onClick={() => logInteraction(type)}
                className="flex flex-col items-center py-10 bg-slate-50 rounded-xl hover:bg-emerald-50 transition border border-transparent hover:border-emerald-200"
              >
                <div className="text-3xl mb-3 text-gray-700">
                  {type === 'Call' ? (
                    <BiPhoneCall />
                  ) : type === 'Text' ? (
                    <MdOutlineTextsms />
                  ) : (
                    <PiVideoCameraLight />
                  )}
                </div>
                <span className="font-bold text-gray-800">{type}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
export default FriendDetails
