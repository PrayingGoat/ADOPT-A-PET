import { Star } from "lucide-react";

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <div
      className="animate-fade-up"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className="fill-lime-500 text-lime-500"
          />
        ))}
      </div>

      <p className="text-warm-700 leading-relaxed mb-6 italic font-light text-lg">
        "{testimonial.text}"
      </p>

      <div className="border-t border-warm-100 pt-4">
        <p className="font-display text-lg font-normal text-forest-900">
          {testimonial.name}
        </p>
        <p className="text-xs text-warm-500 mt-0.5">
          A adopte {testimonial.animal}
        </p>
      </div>
    </div>
  );
}
