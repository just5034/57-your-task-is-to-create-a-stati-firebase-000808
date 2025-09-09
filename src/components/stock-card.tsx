import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ArrowDown, ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"

type StockData = {
  ticker: string;
  companyName: string;
  price: number;
  change: number;
  changePercent: number;
};

interface StockCardProps {
  stock: StockData;
}

export function StockCard({ stock }: StockCardProps) {
  const isPositive = stock.change >= 0;

  return (
    <Card className="w-full transition-shadow hover:shadow-lg">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="space-y-1">
            <CardTitle className="font-headline text-xl font-bold">{stock.ticker}</CardTitle>
            <CardDescription>{stock.companyName}</CardDescription>
        </div>
        <div className="text-right">
            <p className="text-2xl font-bold">${stock.price.toFixed(2)}</p>
        </div>
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            "flex items-center text-sm font-medium",
            isPositive ? "text-positive" : "text-destructive"
          )}
        >
          {isPositive ? <ArrowUp className="h-4 w-4 mr-1 flex-shrink-0" /> : <ArrowDown className="h-4 w-4 mr-1 flex-shrink-0" />}
          <span>
            {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
            <span className="text-muted-foreground ml-2">Today</span>
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
