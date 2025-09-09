import { StockCard } from "@/components/stock-card";

const stocks = [
  { ticker: "AAPL", companyName: "Apple Inc.", price: 172.29, change: 0.91, changePercent: 0.53 },
  { ticker: "GOOGL", companyName: "Alphabet Inc.", price: 175.12, change: -1.82, changePercent: -1.03 },
  { ticker: "MSFT", companyName: "Microsoft Corp.", price: 430.83, change: 2.76, changePercent: 0.65 },
  { ticker: "AMZN", companyName: "Amazon.com, Inc.", price: 183.12, change: -1.88, changePercent: -1.02 },
  { ticker: "TSLA", companyName: "Tesla, Inc.", price: 177.48, change: 2.50, changePercent: 1.43 },
];

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-12">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight text-primary sm:text-5xl lg:text-6xl">
            MarketWatch Static
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground sm:text-xl">
            A static display of stock market data.
          </p>
        </header>
        <div className="flex flex-col items-center space-y-4 max-w-3xl mx-auto">
          {stocks.map((stock) => (
            <StockCard key={stock.ticker} stock={stock} />
          ))}
        </div>
      </main>
    </div>
  );
}
