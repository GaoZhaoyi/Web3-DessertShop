import { PaymentClient } from "@/components/payment-client";

type PaymentPageProps = {
  params: Promise<{
    orderNumber: string;
  }>;
};

export default async function PaymentPage({ params }: PaymentPageProps) {
  const { orderNumber } = await params;

  return <PaymentClient orderNumber={orderNumber} />;
}
