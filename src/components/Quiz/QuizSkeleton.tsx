export default function QuizSkeleton() {
  return (
    <div
      className="max-w-lg mx-auto flex flex-col gap-5 animate-pulse"
      role="status"
      aria-label="Carregando quiz"
    >
      <div className="flex justify-between text-sm">
        <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700" />
      </div>

      <div className="flex justify-center">
        <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-3xl bg-gray-200 dark:bg-gray-700" />
      </div>

      <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700" />

      <div className="grid grid-cols-1 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-[52px] rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800"
          />
        ))}
      </div>
    </div>
  )
}
