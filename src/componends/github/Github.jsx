import React, { useState, useEffect } from 'react'

function Github() {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch("https://api.github.com/users/UditVanjare")
            .then((res) => res.json())
            .then((data) => {
                setData(data)
                setLoading(false)
            })
    }, [])

    if (loading) return <div className="text-center p-8 text-gray-500">Loading...</div>

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
            <div className="bg-gray-800 rounded-2xl p-8 w-full max-w-sm shadow-lg text-white">

                {/* Avatar */}
                <div className="flex flex-col items-center mb-6">
                    <img
                        src={data.avatar_url}
                        alt="profile"
                        className="w-28 h-28 rounded-full border-4 border-gray-600 mb-4"
                    />
                    <h1 className="text-2xl font-bold">{data.name || "No name set"}</h1>
                    <p className="text-gray-400 text-sm text-center mt-1">
                        {data.bio || "No bio available"}
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-gray-700 rounded-xl p-3 text-center">
                        <p className="text-2xl font-bold text-indigo-400">{data.followers}</p>
                        <p className="text-xs text-gray-400 mt-1">Followers</p>
                    </div>
                    <div className="bg-gray-700 rounded-xl p-3 text-center">
                        <p className="text-2xl font-bold text-indigo-400">{data.public_repos}</p>
                        <p className="text-xs text-gray-400 mt-1">Public Repos</p>
                    </div>
                </div>

                {/* Details */}
                <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3 bg-gray-700 rounded-lg px-4 py-3">
                        <span className="text-gray-400">📧</span>
                        <span>{data.email || "Email not public"}</span>
                    </div>
                    <a
                        href={data.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg px-4 py-3 transition-colors"
                    >
                        <span>🔗</span>
                        <span>View GitHub Profile</span>
                    </a>
                </div>

            </div>
        </div>
    )
}

export default Github