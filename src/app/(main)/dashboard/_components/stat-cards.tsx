import { AlertTriangle, Clock, TrendingUp, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const statCardsData = [
    {
      title: "Total Students Enrolled",
      value: "1,254",
      icon: Users,
      change: "+2.5%",
      description: "from last month",
      color: "text-indigo-500",
    },
    {
      title: "Sessions Today",
      value: "16",
      icon: Clock,
      change: "+5",
      description: "compared to yesterday",
      color: "text-violet-500",
    },
    {
      title: "Today's Attendance Rate",
      value: "92.3%",
      icon: TrendingUp,
      change: "-1.2%",
      description: "from yesterday",
      color: "text-green-500",
    },
    {
      title: "Unknown Faces Today",
      value: "3",
      icon: AlertTriangle,
      change: "+1",
      description: "needs review",
      color: "text-amber-500",
    },
  ];

export default function StatCards() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {statCardsData.map((card, index) => (
            <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                <card.icon className={`h-5 w-5 text-muted-foreground ${card.color}`} />
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <p className="text-xs text-muted-foreground">
                    <span className={card.change && card.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>{card.change}</span> {card.description}
                </p>
                </CardContent>
            </Card>
            ))}
        </div>
    )
}
