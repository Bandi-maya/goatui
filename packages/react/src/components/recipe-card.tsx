import * as React from "react";
import { cn } from "../lib/utils";
import { DietaryTags, type DietaryTag } from "./dietary-tags";
import { DishRating } from "./dish-rating";
import { RecipeMeta, type RecipeMetaProps } from "./recipe-meta";

export interface RecipeCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  /** Makes the title a link to the recipe page. */
  href?: string;
  rating?: number;
  ratingCount?: number;
  tags?: readonly DietaryTag[];
  meta?: Pick<RecipeMetaProps, "prepMinutes" | "cookMinutes" | "servings" | "difficulty">;
  /** Slot in the image corner, e.g. a save button. */
  action?: React.ReactNode;
}

/** Recipe summary with image, title, rating, timings and dietary tags. */
const RecipeCard = React.forwardRef<HTMLElement, RecipeCardProps>(({ title, description, imageSrc, imageAlt = "", href, rating, ratingCount, tags, meta, action, className, ...props }, ref) => (
  <article ref={ref} className={cn("relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground", className)} {...props}>
    {imageSrc ? <img src={imageSrc} alt={imageAlt} loading="lazy" className="h-44 w-full object-cover" /> : <div aria-hidden className="h-24 w-full bg-muted" />}
    {action && <div className="absolute right-2 top-2">{action}</div>}
    <div className="space-y-2 p-4">
      <h3 className="text-base font-semibold leading-snug">{href ? <a href={href} className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{title}</a> : title}</h3>
      {rating !== undefined && <DishRating readOnly value={rating} count={ratingCount} />}
      {description && <p className="line-clamp-2 text-sm text-muted-foreground">{description}</p>}
      {meta && <RecipeMeta {...meta} />}
      {tags && tags.length > 0 && <DietaryTags tags={tags} max={4} />}
    </div>
  </article>
));
RecipeCard.displayName = "RecipeCard";

export { RecipeCard };
