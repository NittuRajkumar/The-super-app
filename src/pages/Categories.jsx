import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useStore from '../store/useStore'
import CategoryCard from '../components/CategoryCard'
import ErrorMessage from '../components/ErrorMessage'

const categoryList = [
  'Action',
  'Comedy',
  'Drama',
  'Music',
  'Sports',
  'Thriller',
  'Fantasy',
  'Romance',
]

function Categories() {
  const navigate = useNavigate()
  const setCategories = useStore((state) => state.setCategories)
  const [selectedCategories, setSelectedCategories] = useState([])
  const [submitted, setSubmitted] = useState(false)

  const selectedCount = selectedCategories.length
  const hasMinimumSelection = selectedCount >= 3

  const description = useMemo(
    () => `Select at least 3 categories to personalize your dashboard and movie discovery experience. ${selectedCount} selected.`,
    [selectedCount]
  )

  function toggleCategory(category) {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    )
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)

    if (!hasMinimumSelection) {
      return
    }

    setCategories(selectedCategories)
    navigate('/dashboard')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-soft backdrop-blur-xl">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-400/80">Super App</p>
          <h1 className="mt-4 text-3xl font-semibold text-slate-100 sm:text-4xl">Choose your interests</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">Pick categories that match your taste. This helps shape your dashboard and movie discovery feed.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {categoryList.map((category) => (
              <CategoryCard
                key={category}
                label={category}
                selected={selectedCategories.includes(category)}
                onClick={() => toggleCategory(category)}
              />
            ))}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-400">{description}</p>
            <button
              type="submit"
              disabled={!hasMinimumSelection}
              className="inline-flex items-center justify-center rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition duration-300 hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-700"
            >
              Continue to dashboard
            </button>
          </div>

          {submitted && !hasMinimumSelection ? (
            <ErrorMessage message="Please select at least 3 categories before continuing." />
          ) : null}
        </form>
      </div>
    </main>
  )
}

export default Categories
