import { useState } from 'react'

function App() {
  const [bgColor, setBgColor] = useState('bg-yellow-400')

  return (
    <div className={`min-h-screen min-w-screen flex flex-col ${bgColor} transition-colors duration-500 ease-in-out`}>

      <div className="flex-2 flex items-center justify-center">
        <h1 className="font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl transition-opacity duration-500">
          Background Color Changer 🎨
        </h1>
      </div>

      <div className="p-4 flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6">
        {[
          ['Red', 'bg-red-900'],
          ['Blue', 'bg-blue-500'],
          ['Green', 'bg-green-900'],
          ['Magenta', 'bg-pink-800'],
          ['Coral', 'bg-orange-900'],
          ['Indigo', 'bg-violet-900'],
          ['Amber', 'bg-yellow-600'],
          ['Gray', 'bg-gray-900'],
        ].map(([name, color]) => (
          <button
            key={name}
            onClick={() => setBgColor(color)}
            className={`rounded-xl text-white
              px-3 py-1.5 text-sm
              sm:px-4 sm:py-2 sm:text-base
              md:px-5 md:py-2.5
              ${color}
              transition-transform duration-300 hover:scale-110`}
          >
            {name}
          </button>
        ))}
      </div>

    </div>
  )
}

export default App
