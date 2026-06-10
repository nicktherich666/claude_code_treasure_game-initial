import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface ScoreHistoryProps {
  history: Array<{ score: number; played_at: string }>;
}

export default function ScoreHistory({ history }: ScoreHistoryProps) {
  return (
    <Card className="w-full max-w-md border-2 border-amber-300 shadow-lg mt-6">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg text-amber-900">Recent Games</CardTitle>
      </CardHeader>
      <CardContent>
        {history.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-4">No games played yet</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-amber-700 w-8">#</TableHead>
                <TableHead className="text-amber-700">Score</TableHead>
                <TableHead className="text-amber-700">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((entry, i) => (
                <TableRow key={i}>
                  <TableCell className="text-amber-600">{i + 1}</TableCell>
                  <TableCell className={entry.score >= 0 ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                    {entry.score >= 0 ? '+' : ''}${entry.score}
                  </TableCell>
                  <TableCell className="text-amber-700 text-sm">
                    {new Date(entry.played_at).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
