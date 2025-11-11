import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface KeyTerm {
  term: string;
  definition: string;
  example: string;
}

interface KeyTermsTableProps {
  terms: KeyTerm[];
}

export function KeyTermsTable({ terms }: KeyTermsTableProps) {
  return (
    <div className="rounded-md border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[25%] font-semibold">Term</TableHead>
            <TableHead className="w-[45%] font-semibold">Definition</TableHead>
            <TableHead className="w-[30%] font-semibold">Example</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {terms.map((term, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium align-top">{term.term}</TableCell>
              <TableCell className="align-top text-sm leading-relaxed">
                {term.definition}
              </TableCell>
              <TableCell className="align-top text-sm leading-relaxed text-muted-foreground">
                {term.example}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
