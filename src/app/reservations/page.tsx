const events = [
  {
    title: "法式马卡龙基础课",
    date: "每周六 14:00",
    fee: "HKD 380 / CNY 350",
  },
  {
    title: "可可风味品鉴会",
    date: "每周日 16:00",
    fee: "HKD 280 / CNY 258",
  },
  {
    title: "季节限定甜品工作坊",
    date: "每月第一个周日",
    fee: "HKD 480 / CNY 440",
  },
];

export default function ReservationsPage() {
  return (
    <div className="w-full space-y-6">
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-amber-700">RESERVATIONS</p>
        <h1 className="text-3xl font-bold">课程与品鉴预约</h1>
        <p className="mt-2 max-w-2xl text-zinc-700">
          提供烘焙课程和门店品鉴活动的预约入口。后续可结合钱包签名、活动票券与到店核销流程继续增强。
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {events.map((event) => (
          <article key={event.title} className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="font-semibold">{event.title}</h2>
            <p className="mt-2 text-sm text-zinc-600">{event.date}</p>
            <p className="mt-2 text-sm text-amber-700">{event.fee}</p>
            <p className="mt-3 text-sm text-zinc-600">
              适合门店活动运营、品牌体验和会员互动。后续可为高价值活动补充链上门票凭证。
            </p>
            <button className="mt-4 rounded-full border px-4 py-2 text-sm hover:bg-black/5">
              立即预约
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
