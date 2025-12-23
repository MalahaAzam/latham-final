import { ProgressRing } from "./progress-ring"

const cards = [
  {
    title: "Overall Queue",
    value: 225,
    bg: "bg-purple-500 text-white",
  },
  {
    title: "Intake Queue",
    value: 55,
    bg: "bg-white border",
  },
  {
    title: "Processor",
    value: 25,
    bg: "bg-amber-200",
  },
  {
    title: "Reviewer",
    value: 73,
    bg: "bg-white border border-blue-400",
  },
  {
    title: "Designer & Plotter",
    value: 85,
    bg: "bg-indigo-600 text-white",
  },
]

export function DashboardCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`rounded-xl p-5 shadow-sm ${card.bg}`}
        >
          <div className="flex items-center gap-4">
            <ProgressRing value={card.value} />
            <div>
              <p className="text-sm opacity-80">{card.title}</p>
              <p className="text-2xl font-bold">{card.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
