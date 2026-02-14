import { Link } from "react-router-dom";
import { Star, Clock, Users, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
  thumbnail?: string;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  duration: string;
  lessons: number;
  students: number;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  category: string;
  isBestseller?: boolean;
  isNew?: boolean;
}

const CourseCard = ({
  id,
  title,
  instructor,
  thumbnail,
  rating,
  reviewCount,
  price,
  originalPrice,
  duration,
  lessons,
  students,
  level,
  category,
  isBestseller,
  isNew,
}: CourseCardProps) => {
  const discount = originalPrice 
    ? Math.round((1 - price / originalPrice) * 100) 
    : 0;

  const getLevelColor = (level: string) => {
    const colors: Record<string, string> = {
      Beginner: "bg-success/10 text-success border-success/20",
      Intermediate: "bg-info/10 text-info border-info/20",
      Advanced: "bg-warning/10 text-warning border-warning/20",
      "All Levels": "bg-muted text-muted-foreground border-muted",
    };
    return colors[level] || colors["All Levels"];
  };

  return (
    <Link 
      to={`/course/${id}`}
      className="group flex flex-col bg-card rounded-xl border border-border/50 overflow-hidden hover:border-primary/30 hover:shadow-card-hover transition-all duration-300"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <BookOpen className="h-12 w-12 text-primary/50" />
          </div>
        )}
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {isBestseller && (
            <Badge className="bg-accent text-accent-foreground font-medium">
              Bestseller
            </Badge>
          )}
          {isNew && (
            <Badge className="bg-success text-success-foreground font-medium">
              New
            </Badge>
          )}
        </div>

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-3 right-3">
            <Badge variant="destructive" className="font-bold">
              {discount}% OFF
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Category & Level */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-primary font-medium">{category}</span>
          <span className="text-muted-foreground">•</span>
          <Badge variant="outline" className={`text-xs ${getLevelColor(level)}`}>
            {level}
          </Badge>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Instructor */}
        <p className="text-sm text-muted-foreground mb-3">
          {instructor}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{lessons} lessons</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            <span>{students.toLocaleString()}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-accent fill-accent" />
            <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            ({reviewCount.toLocaleString()} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-xl font-bold text-foreground">
            ${price.toFixed(2)}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
