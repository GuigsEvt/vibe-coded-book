export default function Page() {
  const useMock =
    (process.env.ORDER_BOOK_USE_MOCK ?? "true").toLowerCase() === "true";
  const restOrderBookUrl =
    process.env.REST_API_URL ??
    process.env.REST_ORDER_BOOK_URL ??
    "http://localhost:9090";
  const wsOrderBookUrl =
    process.env.WS_ORDER_BOOK_URL ?? "http://localhost:8081";

  const src =
    "/orderbook.html?" +
    new URLSearchParams({
      mock: useMock ? "1" : "0",
      restOrderBookUrl,
      wsOrderBookUrl,
    }).toString();

  return (
    <iframe
      src={src}
      style={{ width: "100%", height: "100vh", border: "none" }}
      title="Order Book Demo"
    />
  )
}
