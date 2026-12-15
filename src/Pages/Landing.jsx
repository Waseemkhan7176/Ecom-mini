
import React from 'react'
import { Link } from 'react-router-dom'

const Landing = () => {

  const features = [
    {
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600",
      title: "Easy Task Management",
      description: "Create, organize and manage your daily tasks in one place."
    },
    {
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600",
      title: "Stay Focused",
      description: "Focus on your priorities and complete your work efficiently."
    },
    {
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600",
      title: "Track Your Progress",
      description: "Monitor your productivity and achieve your daily goals."
    }
  ]

  return (
    <div className="bg-[#FAFAFF] text-gray-900 overflow-hidden">

      {/* Hero Section */}
      <section className="px-6 md:px-16 py-20 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold">
            ✨ Your Productivity Partner
          </span>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-7">
            Organize Your Work.
            <span className="text-indigo-600"> Simplify Your Life.</span>
          </h1>

          <p className="text-gray-500 text-lg mt-6 leading-relaxed">
            Take control of your daily activities. Manage your
            tasks, stay focused and achieve more every day
            with a simple productivity platform.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <Link
              to="/todo"
              className="bg-indigo-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
            >
              Get Started →
            </Link>

            <Link
              to="/"
              className="border border-gray-300 px-7 py-3.5 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Explore More
            </Link>
          </div>

          <div className="flex gap-6 mt-10 text-sm text-gray-500">
            <span>✓ Easy to Use</span>
            <span>✓ Clean Interface</span>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-300 blur-3xl opacity-30 rounded-full"></div>

          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000"
            alt="Productivity workspace"
            className="relative w-full h-87.5 md:h-120 object-cover rounded-3xl shadow-2xl"
          />

          <div className="absolute bottom-6 left-6 bg-white p-5 rounded-2xl shadow-xl">
            <p className="text-gray-500 text-sm">Your daily progress</p>
            <h2 className="text-2xl font-bold text-indigo-600 mt-1">
              Stay Productive ✨
            </h2>
          </div>
        </div>

      </section>


      {/* Statistics Section */}
      <section className="px-6 md:px-16 py-12 bg-white">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-indigo-600">100%</h2>
            <p className="text-gray-500 mt-2">Simple Management</p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-indigo-600">24/7</h2>
            <p className="text-gray-500 mt-2">Task Access</p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-indigo-600">Easy</h2>
            <p className="text-gray-500 mt-2">To Get Started</p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-indigo-600">Smart</h2>
            <p className="text-gray-500 mt-2">Productivity</p>
          </div>

        </div>

      </section>


      {/* Features Section */}
      <section className="px-6 md:px-16 py-24">

        <div className="text-center max-w-2xl mx-auto">

          <span className="text-indigo-600 font-bold text-sm">
            OUR FEATURES
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mt-4">
            Everything You Need to Stay Productive
          </h2>

          <p className="text-gray-500 mt-5 leading-relaxed">
            Manage your everyday activities with simple
            tools designed to make your life easier.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >

              <img
                src={feature.image}
                alt={feature.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-7">

                <h3 className="text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="text-gray-500 mt-4 leading-relaxed">
                  {feature.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </section>


      {/* Productivity Section */}
      <section className="bg-white px-6 md:px-16 py-24">

        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1000"
              alt="Organized workspace"
              className="w-full h-87.5 md:h-107.5 object-cover rounded-3xl shadow-xl"
            />
          </div>

          <div>

            <span className="text-indigo-600 font-bold text-sm">
              WORK SMARTER
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-5 leading-tight">
              Make Your Daily Work More Organized
            </h2>

            <p className="text-gray-500 mt-6 leading-relaxed">
              Don't let your important tasks get lost.
              Keep everything organized and make progress
              toward your goals with a better workflow.
            </p>

            <div className="space-y-5 mt-8">

              <div className="flex gap-4 items-center">
                <span className="bg-indigo-100 text-indigo-600 rounded-full p-3">✓</span>
                <p className="font-semibold">Create and manage tasks easily</p>
              </div>

              <div className="flex gap-4 items-center">
                <span className="bg-indigo-100 text-indigo-600 rounded-full p-3">✓</span>
                <p className="font-semibold">Keep your daily work organized</p>
              </div>

              <div className="flex gap-4 items-center">
                <span className="bg-indigo-100 text-indigo-600 rounded-full p-3">✓</span>
                <p className="font-semibold">Focus on achieving your goals</p>
              </div>

            </div>

            <Link
              to="/todo"
              className="inline-block mt-9 bg-indigo-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition"
            >
              Start Now →
            </Link>

          </div>

        </div>

      </section>


      {/* How It Works */}
      <section className="px-6 md:px-16 py-24">

        <div className="text-center">
          <span className="text-indigo-600 font-bold text-sm">
            SIMPLE PROCESS
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mt-4">
            How It Works
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
            <div className="text-4xl">📝</div>
            <h3 className="text-xl font-bold mt-6">Create Tasks</h3>
            <p className="text-gray-500 mt-4">
              Add your tasks with titles and descriptions.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
            <div className="text-4xl">📋</div>
            <h3 className="text-xl font-bold mt-6">Manage Tasks</h3>
            <p className="text-gray-500 mt-4">
              Organize your activities and manage your work.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
            <div className="text-4xl">🏆</div>
            <h3 className="text-xl font-bold mt-6">Achieve Goals</h3>
            <p className="text-gray-500 mt-4">
              Complete your tasks and improve productivity.
            </p>
          </div>

        </div>

      </section>


      {/* CTA Section */}
      <section className="px-6 md:px-16 py-16">

        <div className="relative overflow-hidden bg-indigo-600 rounded-3xl p-10 md:p-20 text-center text-white">

          <div className="absolute w-64 h-64 bg-indigo-400 rounded-full blur-3xl opacity-30 -top-20 -left-20"></div>

          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold">
              Ready to Get Things Done?
            </h2>

            <p className="text-indigo-100 mt-6 max-w-xl mx-auto">
              Start organizing your daily tasks today.
              Take the first step towards a more productive life.
            </p>

            <Link
              to="/todo"
              className="inline-block bg-white text-indigo-700 px-9 py-4 rounded-xl font-bold mt-9 hover:bg-indigo-50 transition"
            >
              Get Started Today →
            </Link>
          </div>

        </div>

      </section>


      {/* Footer */}
      

    </div>
  )
}

export default Landing

