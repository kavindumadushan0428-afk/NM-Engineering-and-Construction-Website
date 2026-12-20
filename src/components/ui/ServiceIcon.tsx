import {
  LuDraftingCompass,
  LuBox,
  LuHardHat,
  LuTrees,
  LuPaintRoller,
  LuCalculator,
} from "react-icons/lu";

export type ServiceSlug =
  | "engineering-consultancy"
  | "architectural-design"
  | "structural-drawings"
  | "interior-design"
  | "quantity-surveying"
  | "landscaping"
  | string;

interface ServiceIconProps {
  slug: ServiceSlug;
  className?: string;
  size?: number;
  strokeWidth?: number;
}

export default function ServiceIcon({
  slug,
  className = "",
  size = 24,
  strokeWidth = 1.75,
}: ServiceIconProps) {
  const iconProps = {
    size,
    strokeWidth,
    className,
    "aria-hidden": true,
  };

  switch (slug) {
    case "architectural-design":
      return <LuDraftingCompass {...iconProps} />;
    case "structural-drawings":
      return <LuBox {...iconProps} />;
    case "engineering-consultancy":
      return <LuHardHat {...iconProps} />;
    case "landscaping":
      return <LuTrees {...iconProps} />;
    case "interior-design":
      return <LuPaintRoller {...iconProps} />;
    case "quantity-surveying":
      return <LuCalculator {...iconProps} />;
    default:
      return <LuDraftingCompass {...iconProps} />;
  }
}
