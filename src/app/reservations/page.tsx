const events = [
  {
    title: "French Macaron Fundamentals",
    date: "Every Saturday, 14:00",
    fee: "HKD 380 / CNY 350",
  },
  {
    title: "Cocoa Flavor Tasting",
    date: "Every Sunday, 16:00",
    fee: "HKD 280 / CNY 258",
  },
  {
    title: "Seasonal Dessert Workshop",
    date: "First Sunday of every month",
    fee: "HKD 480 / CNY 440",
  },
];

export default function ReservationsPage() {
  return (
    <div className="w-full space-y-6">
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-amber-700">RESERVATIONS</p>
        <h1 className="text-3xl font-bold">Class and tasting reservations</h1>
        <p className="mt-2 max-w-2xl text-zinc-700">
          Reserve baking classes and in-store tasting events here. This flow can
          later be expanded with wallet signatures, event tickets, and in-store
          redemption.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {events.map((event) => (
          <article key={event.title} className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="font-semibold">{event.title}</h2>
            <p className="mt-2 text-sm text-zinc-600">{event.date}</p>
            <p className="mt-2 text-sm text-amber-700">{event.fee}</p>
            <p className="mt-3 text-sm text-zinc-600">
              Great for event operations, brand experiences, and member
              engagement. Premium events can later include on-chain ticket
              credentials.
            </p>
            <button className="mt-4 rounded-full border px-4 py-2 text-sm hover:bg-black/5">
              Reserve now
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
