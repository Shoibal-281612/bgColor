import { useState } from 'react'

function App() {
  const [bgColor, setBgColor] = useState('bg-yellow-400')

  return (
    <div className={`min-h-screen min-w-screen flex flex-col ${bgColor} transition-colors duration-500 ease-in-out`}>

      <div className="flex-1 flex items-center justify-center">
        <h1 className="font-bold transition-opacity duration-500 text-4xl">
          Background Color Changer 🎨
        </h1>
      </div>

      <div className="p-4 flex justify-between gap-6">
        <button
          onClick={() => setBgColor('bg-red-900')}
          className="px-4 py-2 rounded-xl bg-red-900 text-white transition-transform duration-300 ease-in-out
  hover:scale-110"
        >
          Red
        </button>

        <button
          onClick={() => setBgColor('bg-blue-500')}
          className="px-4 py-2 rounded-xl bg-blue-500 text-white transition-transform duration-300 ease-in-out
  hover:scale-110"
        >
          Blue
        </button>

        <button
          onClick={() => setBgColor('bg-green-900')}
          className="px-4 py-2 rounded-xl bg-green-900 transition-transform duration-300 ease-in-out
  hover:scale-110"
        >
          Green
        </button>
        
        <button
          onClick={() => setBgColor('bg-pink-800')}
          className="px-4 py-2 rounded-xl bg-pink-800 transition-transform duration-300 ease-in-out
  hover:scale-110"
        >
          Magenta
        </button>
        
        <button
          onClick={() => setBgColor('bg-orange-900')}
          className="px-4 py-2 rounded-xl bg-orange-900 transition-transform duration-300 ease-in-out
  hover:scale-110"
        >
          Coral
        </button>
        
        <button
          onClick={() => setBgColor('bg-violet-900')}
          className="px-4 py-2 rounded-xl bg-violet-900 transition-transform duration-300 ease-in-out
  hover:scale-110"
        >
          Indigo
        </button>
        
        <button
          onClick={() => setBgColor('bg-yellow-600')}
          className="px-4 py-2 rounded-xl bg-yellow-600 transition-transform duration-300 ease-in-out
  hover:scale-110"
        >
          Amber
        </button>
        
        <button
          onClick={() => setBgColor('bg-gray-900')}
          className="px-4 py-2 rounded-xl bg-gray-900 transition-transform duration-300 ease-in-out
  hover:scale-110"
        >
          Gray
        </button>
      </div>

    </div>
  )
}

export default App
