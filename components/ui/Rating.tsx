import { common } from "@/data";

export function Rating({ value }: { value: number }) {
  return (
    <div className="text-gold" role="img" aria-label={`${value} ${common.Labels.ratingAria}`}>
      {common.Icons.star.repeat(value)}
    </div>
  );
}
