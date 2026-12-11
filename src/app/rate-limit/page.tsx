import FormResultView from "@/views/FormResultView";

// Tela de resultado do formulário: fora do Google.
export const metadata = { robots: { index: false, follow: false } };

export default function RateLimitPage() {
  return <FormResultView locale="en" kind="limit" />;
}
