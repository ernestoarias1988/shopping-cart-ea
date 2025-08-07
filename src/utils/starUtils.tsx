import { Star } from "lucide-react";

/**
 * Renders star rating components based on a numeric rating
 * @param rating - The rating value (e.g., 4.5)
 * @returns Array of Star components representing the rating
 */
export const renderStars = (rating: number) => {
  return renderStarsWithSize(rating, "w-4 h-4");
};

/**
 * Renders star rating with custom size
 * @param rating - The rating value (e.g., 4.5)
 * @param size - Size class for the stars (default: "w-4 h-4")
 * @returns Array of Star components with custom size
 */
export const renderStarsWithSize = (
  rating: number,
  size: string = "w-4 h-4"
) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  // Render full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <Star key={i} className={`${size} text-amber-400 fill-current`} />
    );
  }

  // Render half star if needed
  if (hasHalfStar) {
    stars.push(
      <div key="half" className="relative">
        <Star className={`${size} text-muted-foreground/30`} />
        <Star
          className={`${size} text-amber-400 fill-current absolute top-0 left-0`}
          style={{ clipPath: "inset(0 50% 0 0)" }}
        />
      </div>
    );
  }

  // Render empty stars
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <Star key={`empty-${i}`} className={`${size} text-muted-foreground/30`} />
    );
  }

  return stars;
};
