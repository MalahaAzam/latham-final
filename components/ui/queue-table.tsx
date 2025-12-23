import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function QueueTable({ data }: { data: any[] }) {
  if (!data || data.length === 0) return null

  return (
    <div className="rounded-xl bg-white shadow-sm">
      <div className="p-4 text-lg font-semibold">
        Overall Queue
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {Object.keys(data[0]).map((key) => (
                <TableHead key={key}>{key}</TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {data.slice(0, 9).map((row, index) => (
              <TableRow key={index}>
                {Object.values(row).map((value, i) => (
                  <TableCell key={i}>
                    {String(value)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between p-4 text-sm text-muted-foreground">
        Showing 09 from 50 data
        <div className="flex items-center gap-2">
          <button className="px-2">‹</button>
          <button className="font-semibold">1</button>
          <button>2</button>
          <button>3</button>
          <button className="px-2">›</button>
        </div>
      </div>
    </div>
  )
}
