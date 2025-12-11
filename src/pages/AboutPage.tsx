import React from 'react'
import { Link } from 'react-router-dom'

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 overflow-hidden relative">
      {/* Фоновые неоновые линии (декор) */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-pink-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-4xl w-full">
        {/* Центральная карточка */}
        <div className="bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-3xl overflow-hidden shadow-2xl 
                        transform transition-all duration-700 hover:scale-[1.02] hover:shadow-cyan-500/20">
          
          <div className="p-10 md:p-16 text-center">
            {/* Аватарка с неоновой обводкой */}
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-cyan-400 to-pink-500 p-1">
              <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-6xl">
                Smile
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-pink-500">
              Юнус
            </h1>

            <p className="text-2xl md:text-3xl text-gray-300 mb-3">
              Frontend Developer
            </p>

            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Создаю быстрые, красивые и современные интерфейсы на React + TypeScript. 
              Люблю анимации, Tailwind и идеальный код.
            </p>

            {/* Скиллы в виде чипов */}
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              {['React', 'TypeScript', 'Tailwind', 'Next.js', 'Framer Motion', 'Vite'].map(skill => (
                <span
                  key={skill}
                  className="px-6 py-3 bg-gray-800 border border-gray-700 rounded-full text-sm font-medium 
                             hover:bg-cyan-900/50 hover:border-cyan-500 transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Кнопки действий */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 bg-cyan-500 text-black font-bold text-lg rounded-full 
                           hover:bg-cyan-400 transform hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-cyan-500/50"
              >
                GitHub
              </a>

              <Link
                to="/"
                className="px-10 py-4 border-2 border-pink-500 text-pink-500 font-bold text-lg rounded-full 
                           hover:bg-pink-500 hover:text-black transition-all duration-300"
              >
                ← На главную
              </Link>
            </div>
          </div>

          {/* Нижняя полоса с эффектом */}
          <div className="h-2 bg-gradient-to-r from-cyan-500 via-pink-500 to-purple-500"></div>
        </div>

        {/* Маленький декор снизу */}
        <p className="text-center text-gray-600 mt-10 text-sm">
          Powered by React Router v6+ • Сделано с любовью
        </p>
      </div>
    </div>
  )
}

export default AboutPage