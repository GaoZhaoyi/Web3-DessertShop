export default function MembershipPage() {
  return (
    <div className="w-full space-y-6">
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-amber-700">MEMBERSHIP & COLLECTIBLES</p>
        <h1 className="text-3xl font-bold">Membership and digital perks</h1>
        <p className="mt-2 max-w-2xl text-zinc-700">
          After connecting MetaMask, customers can review membership tiers,
          event eligibility, digital badges, and future expandable on-chain
          benefits.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Reward points",
            description:
              "The MVP starts with an off-chain points ledger and can later expand into a verifiable membership growth record.",
          },
          {
            title: "Event badge NFTs",
            description:
              "Holiday drops, anniversaries, and collaborations can issue digital badges that preserve brand interaction as reusable assets.",
          },
          {
            title: "Wallet binding rewards",
            description:
              "After a wallet is linked, customers can unlock welcome coupons, reservation access, or priority purchase perks.",
          },
        ].map((item) => (
          <article key={item.title} className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-zinc-600">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <article className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-zinc-500">Example membership tiers</p>
          <div className="mt-4 space-y-4">
            {[
              [
                "Sugar Seed",
                "New members receive a first-order treat and reservation reminders.",
              ],
              [
                "Cream Club",
                "Unlocked after cumulative spending, with priority reservations and holiday gift box discounts.",
              ],
              [
                "Gold Pastry",
                "Higher-tier members get exclusive event seats and access to collaboration collectibles.",
              ],
            ].map(([title, description]) => (
              <div key={title} className="rounded-2xl bg-orange-50 p-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-zinc-600">{description}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-zinc-500">Design principles</p>
          <ul className="mt-4 space-y-3 text-sm text-zinc-700">
            <li>
              Membership identity can be linked to a wallet, while sensitive
              details like phone numbers and addresses stay off-chain.
            </li>
            <li>
              Points remain in a local ledger first to avoid adding unnecessary
              tokenization complexity during the MVP stage.
            </li>
            <li>
              Higher-value perks such as reservation access, event tickets, and
              commemorative badges can migrate on-chain gradually.
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}
