export default function MembershipPage() {
  return (
    <div className="w-full space-y-6">
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-amber-700">MEMBERSHIP & COLLECTIBLES</p>
        <h1 className="text-3xl font-bold">会员与数字权益</h1>
        <p className="mt-2 max-w-2xl text-zinc-700">
          连接 MetaMask 后，顾客可以查看会员等级、活动资格、数字徽章与后续可扩展的链上权益。
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "消费积分",
            description: "MVP 阶段先做链下积分账本，后续可扩展成可验证的会员成长记录。",
          },
          {
            title: "活动徽章 NFT",
            description: "节日限定、周年庆和联名活动可以发放数字徽章，沉淀品牌互动资产。",
          },
          {
            title: "钱包绑定礼包",
            description: "完成钱包绑定后，可领取新客券、预约资格或优先购买权益。",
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
          <p className="text-sm text-zinc-500">示例会员等级</p>
          <div className="mt-4 space-y-4">
            {[
              ["Sugar Seed", "新用户入会，享受首单礼遇和预约提醒。"],
              ["Cream Club", "累计消费后解锁优先预订和节日礼盒折扣。"],
              ["Gold Pastry", "高阶会员可获得专属活动席位和联名藏品资格。"],
            ].map(([title, description]) => (
              <div key={title} className="rounded-2xl bg-orange-50 p-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-zinc-600">{description}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-zinc-500">设计原则</p>
          <ul className="mt-4 space-y-3 text-sm text-zinc-700">
            <li>会员身份可以与钱包绑定，但手机号、地址等敏感资料继续保留在链下。</li>
            <li>积分先走本地账本，避免在 MVP 阶段引入过重的代币化复杂度。</li>
            <li>高价值权益如预约资格、活动票券、纪念徽章再逐步迁移到链上。</li>
          </ul>
        </article>
      </section>
    </div>
  );
}
