import { Testimonial } from "@/types/testimonial";
import Image from "next/image";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const TestimonialCard = ({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-2xl bg-white p-7 shadow-xs",
        className
      )}
    >
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} className="h-4 w-4 fill-secondarymain text-secondarymain" />
        ))}
      </div>

      <p className="mt-5 flex-1 text-sm leading-relaxed text-gray-600">
        &ldquo;{testimonial.message}&rdquo;
      </p>

      <div className="mt-6 flex items-center gap-3.5 border-t border-gray-100 pt-5">
        {testimonial.avatar ? (
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover ring-2 ring-secondarymain/25"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primarymain text-sm font-bold text-white ring-2 ring-secondarymain/25">
            {getInitials(testimonial.name)}
          </div>
        )}
        <div>
          <p className="text-sm font-bold text-gray-900">{testimonial.name}</p>
          {testimonial.designation && (
            <p className="text-xs text-gray-400">{testimonial.designation}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
