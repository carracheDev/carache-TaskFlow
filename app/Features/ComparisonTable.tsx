'use client';

import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/ui/table";

interface ComparisonFeature {
  name: string;
  taskflow: "yes" | "partial" | "no";
  trello: "yes" | "partial" | "no";
  asana: "yes" | "partial" | "no";
}

const comparisonData: ComparisonFeature[] = [
  {
    name: "Collaboration",
    taskflow: "yes",
    trello: "yes",
    asana: "yes"
  },
  {
    name: "Automatisations avancées",
    taskflow: "yes",
    trello: "partial",
    asana: "partial"
  },
  {
    name: "Intégrations (50+)",
    taskflow: "yes",
    trello: "partial",
    asana: "yes"
  },
  {
    name: "Suivi du temps intégré",
    taskflow: "yes",
    trello: "no",
    asana: "partial"
  },
  {
    name: "OKRs & Objectifs",
    taskflow: "yes",
    trello: "no",
    asana: "yes"
  },
  {
    name: "API REST complète",
    taskflow: "yes",
    trello: "partial",
    asana: "partial"
  },
  {
    name: "Visioconférence intégrée",
    taskflow: "yes",
    trello: "no",
    asana: "partial"
  },
  {
    name: "Support IA (à venir)",
    taskflow: "yes",
    trello: "no",
    asana: "partial"
  }
];

const getStatusIcon = (status: "yes" | "partial" | "no") => {
  switch(status) {
    case "yes":
      return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
    case "partial":
      return <AlertCircle className="w-5 h-5 text-amber-500" />;
    case "no":
      return <XCircle className="w-5 h-5 text-red-500" />;
  }
};


export default function FeaturesGrid() {
  return (
    <section className="section bg-surface/50">
      <div className="container flex flex-col gap-3">
        {/* Hero */}
        <div className="mb-12 text-center flex flex-col gap-1">
          <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
            TaskFlow vs Concurrents
          </h2>
          <p className="text-text-secondary text-md md:text-lg max-w-2xl mx-auto">
            Comparez les fonctionnalités et trouvez la meilleure solution
          </p>
        </div>

        {/* Mobile cards version (stacked) */}
        <div className="sm:hidden">
          {comparisonData.map((item) => (
            <div key={item.name} className="card mb-4 p-4">
              <h4 className="font-semibold mb-2">{item.name}</h4>
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div>
                  <span className="block font-medium">TaskFlow</span>
                  {getStatusIcon(item.taskflow)}
                </div>
                <div>
                  <span className="block font-medium">Trello</span>
                  {getStatusIcon(item.trello)}
                </div>
                <div>
                  <span className="block font-medium">Asana</span>
                  {getStatusIcon(item.asana)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Table (desktop) */}
        <div className="hidden sm:block overflow-x-auto rounded-lg border border-primary/10">
          <Table className="border-separate border-spacing-y-3 min-w-full card">

  <TableHeader>
    <TableRow className="bg-primary/10">
      <TableHead className="px-6 py-4 font-bold text-primary">
        Fonctionnalité
      </TableHead>
      <TableHead className="px-6 py-4 text-center font-bold text-primary">
        TaskFlow
      </TableHead>
      <TableHead className="px-6 py-4 text-center font-bold">
        Trello
      </TableHead>
      <TableHead className="px-6 py-4 text-center font-bold">
        Asana
      </TableHead>
    </TableRow>
  </TableHeader>

  <TableBody>
    {comparisonData.map((item) => (
      <TableRow
        key={item.name}
        className="bg-background rounded-lg shadow-sm hover:shadow-md transition"
      >
        <TableCell className="px-6 py-4 font-semibold">
          {item.name}
        </TableCell>

        <TableCell className="px-6 py-4 text-center bg-primary/5 rounded-l-lg">
          {getStatusIcon(item.taskflow)}
        </TableCell>

        <TableCell className="px-6 py-4 text-center">
          {getStatusIcon(item.trello)}
        </TableCell>

        <TableCell className="px-6 py-4 text-center rounded-r-lg">
          {getStatusIcon(item.asana)}
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>

        </div>

        {/* Legend */}
        <div className="mt-8 flex flex-wrap justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span className="text-text-secondary">Supporté nativement</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            <span className="text-text-secondary">Support limité</span>
          </div>
          <div className="flex items-center gap-2">
            <XCircle className="w-5 h-5 text-red-500" />
            <span className="text-text-secondary">Non disponible</span>
          </div>
        </div>
      </div>
    </section>
  );
}