import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";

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
    <>
      <div className="hidden sm:block rounded-md border overflow-hidden">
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

      <div className="sm:hidden space-y-4">
        {terms.map((term, index) => (
          <Card key={index} className="p-4">
            <h4 className="font-semibold text-base mb-2">{term.term}</h4>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Definition</p>
                <p className="text-sm leading-relaxed">{term.definition}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Example</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{term.example}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
