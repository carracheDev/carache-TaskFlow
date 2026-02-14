export interface Stat {
  value: string;
  label: string;
  suffix?: string;
  color?: string;
  pro:number
}

export const stats: Stat[] = [
  {
    value: "500000",
    label: "Utilisateurs actifs",
    suffix: "+",
    color: "text-primary",
    pro:80
  },
  {
    value: "1200",
    label: "Entreprises clientes",
    suffix: "+",
    color: "text-secondary",
    pro:60
  },
  {
    value: "99",
    label: "Satisfaction client",
    suffix: "%",
    color: "text-emerald-500",
    pro:95
  },
  {
    value: "24",
    label: "Support disponible",
    suffix: "/7",
    color: "text-amber-500",
    pro:100
  }
];

