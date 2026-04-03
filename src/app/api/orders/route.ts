import { NextResponse } from "next/server";

type OrderRequestBody = {
  customer?: {
    customerName?: string;
    phone?: string;
    fulfillmentType?: "pickup" | "delivery";
    pickupSlot?: string;
    notes?: string;
  };
  items?: Array<{
    id: string;
    name: string;
    quantity: number;
    priceHKD: number;
    priceCNY: number;
  }>;
  totals?: {
    hkd?: number;
    cny?: number;
  };
};

export async function POST(request: Request) {
  const body = (await request.json()) as OrderRequestBody;

  if (!body.customer?.customerName || !body.customer.phone) {
    return NextResponse.json(
      { message: "联系人信息不完整。" },
      { status: 400 }
    );
  }

  if (!body.items?.length) {
    return NextResponse.json(
      { message: "订单中至少需要一件商品。" },
      { status: 400 }
    );
  }

  const orderNumber = `SC-${Date.now().toString().slice(-8)}`;

  return NextResponse.json({
    orderNumber,
    fulfillmentType: body.customer.fulfillmentType ?? "pickup",
    paymentStatus: "pending",
    totals: body.totals ?? { hkd: 0, cny: 0 },
    message: "本地订单创建成功，等待下一步支付。",
  });
}
