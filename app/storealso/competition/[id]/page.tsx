"use client"
import axios from 'axios'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import Compition from '../../components/Competion'

const Compage = () => {
  const { id } = useParams()

  const [store, setStore] = useState(null)
  const [businessType, setBusinessType] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    const load = async () => {
      try {
        const [storeRes, typeRes] = await Promise.all([
          axios.post("/api/getstoreanybyid", { id }),
          axios.get("/api/bustype"),
        ])
        setStore(storeRes.data)
        setBusinessType(
          (typeRes.data.businessType ?? "").trim().toLowerCase().replace(/\s+/g, "_")
        )
      } catch (err) {
        console.error(err)
        setError("Could not load data")
      }
    }
    load()
  }, [id])

  if (error) return <p className="p-5 text-red-500">{error}</p>
  if (!store || businessType === null) return <p className="p-5">Loading...</p>
  if (!businessType) return <p className="p-5">Please add your business type in your profile.</p>

  const lat = Number(store.latitude)
  const lng = Number(store.longitude)

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return <p className="p-5">This store has no valid location.</p>
  }

  return (
    <div className="md:px-5 px-2 py-5 w-full">
      <Compition lat={lat} lng={lng} businessType={businessType} />
    </div>
  )
}

export default Compage