import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Clock, Users, TrendingUp, AlertTriangle } from "lucide-react";
import Link from "next/link";
import StatCards from "./_components/stat-cards";
import LiveFeed from "./_components/live-feed";
import AttendanceCharts from "./_components/attendance-charts";
import { SESSIONS } from "@/lib/placeholder-data";

export default function DashboardPage() {

  const recentSessions = SESSIONS.slice(0, 5);

  return (
    <div className="flex flex-col gap-8">
      <StatCards />
      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Live Attendance Feed</CardTitle>
            <CardDescription>
              Real-time updates as students are marked present.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LiveFeed />
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
            <AttendanceCharts />
        </div>
      </div>
      
      <Card>
        <CardHeader className="flex flex-row items-center">
          <div className="grid gap-2">
            <CardTitle>Recent Sessions</CardTitle>
            <CardDescription>
              A log of the most recent attendance marking sessions.
            </CardDescription>
          </div>
          <Button asChild size="sm" className="ml-auto gap-1">
            <Link href="/sessions">
              View All
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Session ID</TableHead>
                <TableHead className="hidden sm:table-cell">Department</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead>Total Present</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentSessions.map((session) => (
                <TableRow key={session.id}>
                  <TableCell>
                    <div className="font-medium">{session.sessionId}</div>
                    <div className="text-sm text-muted-foreground md:hidden">
                        {new Date(session.startedAt).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{session.department}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    {new Date(session.startedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </TableCell>
                  <TableCell>{session.totalPresent}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={session.status === 'closed' ? 'outline' : 'default'}>
                      {session.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
