'use client'

import { useState, useEffect } from 'react'
import {
  Home,
  Lightbulb,
  Thermometer,
  Droplets,
  Lock,
  Camera,
  Power,
  Fan,
  Wind,
  TrendingUp,
  Activity
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface Device {
  id: string
  name: string
  type: string
  status: boolean
  value?: number
  unit?: string
  icon: any
  room: string
}

interface HistoricalData {
  time: string
  temperature: number
  humidity: number
}

export default function Dashboard() {
  const [devices, setDevices] = useState<Device[]>([
    { id: '1', name: 'Luz Principal', type: 'light', status: true, icon: Lightbulb, room: 'Sala' },
    { id: '2', name: 'Luz Cocina', type: 'light', status: false, icon: Lightbulb, room: 'Cocina' },
    { id: '3', name: 'Luz Habitación', type: 'light', status: true, icon: Lightbulb, room: 'Habitación' },
    { id: '4', name: 'Termostato', type: 'thermostat', status: true, value: 22, unit: '°C', icon: Thermometer, room: 'Sala' },
    { id: '5', name: 'Humedad', type: 'humidity', status: true, value: 65, unit: '%', icon: Droplets, room: 'Sala' },
    { id: '6', name: 'Cerradura Puerta', type: 'lock', status: true, icon: Lock, room: 'Entrada' },
    { id: '7', name: 'Cámara Frontal', type: 'camera', status: true, icon: Camera, room: 'Entrada' },
    { id: '8', name: 'Ventilador', type: 'fan', status: false, icon: Fan, room: 'Habitación' },
    { id: '9', name: 'Aire Acondicionado', type: 'ac', status: false, value: 24, unit: '°C', icon: Wind, room: 'Habitación' },
  ])

  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([])
  const [energyUsage, setEnergyUsage] = useState(0)

  useEffect(() => {
    // Simular datos históricos
    const generateData = () => {
      const now = new Date()
      return Array.from({ length: 24 }, (_, i) => ({
        time: `${23 - i}h`,
        temperature: 20 + Math.random() * 8,
        humidity: 55 + Math.random() * 20,
      })).reverse()
    }
    setHistoricalData(generateData())

    // Simular actualizaciones en tiempo real
    const interval = setInterval(() => {
      setDevices(prev => prev.map(device => {
        if (device.type === 'thermostat') {
          return { ...device, value: 18 + Math.random() * 10 }
        }
        if (device.type === 'humidity') {
          return { ...device, value: 50 + Math.random() * 30 }
        }
        return device
      }))

      setHistoricalData(prev => {
        const newData = [...prev.slice(1)]
        newData.push({
          time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
          temperature: 20 + Math.random() * 8,
          humidity: 55 + Math.random() * 20,
        })
        return newData
      })

      // Calcular consumo energético basado en dispositivos activos
      setDevices(currentDevices => {
        const activeDevices = currentDevices.filter(d => d.status).length
        setEnergyUsage(activeDevices * 0.15 + Math.random() * 0.5)
        return currentDevices
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const toggleDevice = (id: string) => {
    setDevices(prev =>
      prev.map(device =>
        device.id === id ? { ...device, status: !device.status } : device
      )
    )
  }

  const rooms = Array.from(new Set(devices.map(d => d.room)))
  const activeDevices = devices.filter(d => d.status).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Home className="w-10 h-10 text-purple-400" />
            <div>
              <h1 className="text-3xl font-bold text-white">Mi Casa Inteligente</h1>
              <p className="text-gray-400">Dashboard IoT en tiempo real</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-400">Dispositivos Activos</div>
            <div className="text-2xl font-bold text-purple-400">{activeDevices}/{devices.length}</div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Temperatura</p>
                <p className="text-3xl font-bold text-white">
                  {devices.find(d => d.type === 'thermostat')?.value?.toFixed(1)}°C
                </p>
              </div>
              <Thermometer className="w-12 h-12 text-orange-400" />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Humedad</p>
                <p className="text-3xl font-bold text-white">
                  {devices.find(d => d.type === 'humidity')?.value?.toFixed(0)}%
                </p>
              </div>
              <Droplets className="w-12 h-12 text-blue-400" />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Consumo</p>
                <p className="text-3xl font-bold text-white">{energyUsage.toFixed(2)} kW</p>
              </div>
              <Activity className="w-12 h-12 text-green-400" />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Habitaciones</p>
                <p className="text-3xl font-bold text-white">{rooms.length}</p>
              </div>
              <Home className="w-12 h-12 text-purple-400" />
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6" />
              Temperatura (24h)
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="time" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #475569',
                    borderRadius: '8px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="#fb923c"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Droplets className="w-6 h-6" />
              Humedad (24h)
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="time" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #475569',
                    borderRadius: '8px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="humidity"
                  stroke="#60a5fa"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Devices by Room */}
        {rooms.map(room => (
          <div key={room} className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">{room}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {devices.filter(d => d.room === room).map(device => {
                const Icon = device.icon
                return (
                  <div
                    key={device.id}
                    className={`bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 transition-all cursor-pointer hover:scale-105 ${
                      device.status ? 'ring-2 ring-purple-400' : ''
                    }`}
                    onClick={() => toggleDevice(device.id)}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <Icon className={`w-8 h-8 ${device.status ? 'text-purple-400' : 'text-gray-500'}`} />
                      <button
                        className={`p-2 rounded-full transition-colors ${
                          device.status ? 'bg-purple-500 text-white' : 'bg-gray-600 text-gray-300'
                        }`}
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleDevice(device.id)
                        }}
                      >
                        <Power className="w-5 h-5" />
                      </button>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-1">{device.name}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-400">
                        {device.status ? 'Encendido' : 'Apagado'}
                      </p>
                      {device.value !== undefined && (
                        <p className="text-xl font-bold text-white">
                          {device.value.toFixed(1)}{device.unit}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
