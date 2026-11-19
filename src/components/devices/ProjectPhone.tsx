import MediaSlot from "../MediaSlot";
import PhoneMockup from "./PhoneMockup";

type Props = {
  image: string;
  label: string;
  variant?: "modern" | "retro";
  className?: string;
  fit?: "cover" | "contain";
};

/** A phone with a screenshot slot. Swap `image` once the real screen exists. */
export default function ProjectPhone({ image, label, variant = "modern", className, fit }: Props) {
  return (
    <PhoneMockup variant={variant} className={className}>
      <MediaSlot src={image} alt={label} kind="Screen" tone={variant === "retro" ? "retro" : "dark"} fit={fit} />
    </PhoneMockup>
  );
}
