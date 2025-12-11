import React from 'react'
import { Link } from 'react-router-dom'

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-12 text-center border border-white/20">
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tight">
          Привет! 
        </h1>
        <p className="text-2xl md:text-3xl text-white/90 mb-12">
          Это твой новый крутой проект на React + TypeScript + React Router v6
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            to="about"
            className="px-10 py-5 bg-white text-purple-600 font-bold text-xl rounded-full hover:scale-105 transform transition-all duration-300 shadow-xl"
          >
            Перейти в на друую страницу
          </Link>

          <button className="px-10 py-5 bg-transparent border-4 border-white text-white font-bold text-xl rounded-full hover:bg-white hover:text-purple-600 transition-all duration-300">
            Просто кнопка
          </button>
        </div>

        <div className="mt-16 text-8xl animate-bounce">Down arrow</div>
      </div>
    </div>
  )
}

export default HomePage