import React, { useState, useEffect } from 'react'
import { BsPlusLg } from 'react-icons/bs'
import { Link } from 'react-router-dom'

const Home = () => {
  const [friends, setFriends] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/friends.json')
      .then((res) => res.json())
      .then((data) => {
        setFriends(data)
        setLoading(false)
      })
  }, [])

  if (loading)
    return <div className="h-screen flex items-center justify-center"><span className="loading loading-spinner loading-xl h-20"></span></div>

  return (
    <div className="pb-20 bg-white">
      <section className="bg-white py-24 px-4 text-center">
        <h1 className="text-6xl font-black text-green-700 mb-6 tracking-tight">
          Friends to keep close in your life
        </h1>
        <p className="text-gray-500 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships
          that matter most.
        </p>

        <button className="btn bg-green-700 font-semibold text-[17px] p-6 border-none text-white">
          {' '}
          <BsPlusLg /> Add a Friend
        </button>
      </section>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-4 container mx-auto mb-10">
        <div className="text-center border shadow border-gray-100 rounded-md p-10 ">
          <p className="font-bold text-3xl">12</p>
          <p>Total Friends </p>
        </div>
        <div className="text-center border border-gray-100 rounded-md p-10 shadow">
          <p className="font-bold text-3xl">3</p>
          <p>On Track </p>
        </div>
        <div className="text-center border border-gray-100 rounded-md p-10 shadow">
          <p className="font-bold text-3xl">6</p>
          <p>Need Attention </p>
        </div>
        <div className="text-center border border-gray-100 rounded-md p-10 shadow">
          <p className="font-bold text-3xl">12</p>
          <p>Interactions This Month </p>
        </div>
      </div>
      <div className="border-t container mx-auto border-gray-200 my-10"></div>

      <div className="container mx-auto ">
        <h3 className="text-3xl font-bold mb-8">Your Friends</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {friends.map((friend) => (
            <Link
              to={`/friend/${friend.id}`}
              key={friend.id}
              className=" p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition"
            >
              <img
                src={friend.picture}
                className="w-24 h-24 rounded-full mb-4 object-cover"
                alt={friend.name}
              />
              <h4 className="text-xl font-bold">{friend.name}</h4>
              <p className="text-gray-400 text-sm mb-4">{friend.days_since_contact}d ago</p>
              <div className="flex gap-2 mb-4">
                {friend.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold uppercase"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div
                className={`px-5 py-1.5 rounded-full text-xs font-bold text-white uppercase ${friend.status === 'overdue' ? 'bg-red-500' : friend.status === 'almost-due' ? 'bg-orange-400' : 'bg-emerald-600'}`}
              >
                {friend.status.replace('_', ' ')}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
export default Home
