import { HugeiconsIcon } from "@hugeicons/react";
import {
  Bug01Icon,
  IncognitoIcon,
  Activity02Icon,
  AiScanIcon,
  FileKeyIcon,
  CloudServerIcon,
  Certificate01Icon,
  Compass01Icon,
  LaptopCheckIcon,
  AlertDiamondIcon,
  PuzzleIcon,
  DashboardBrowsingIcon,
  SquareLock02Icon,
  ApiIcon,
  WorkflowCircle02Icon,
  Layers01Icon,
  Database02Icon,
  FingerPrintScanIcon,
  ShieldKeyIcon,
  CubeIcon,
  AiBookIcon,
  GroupLayersIcon,
} from "@hugeicons/core-free-icons";

const ICON_MAP = {
  Bug01Icon,
  IncognitoIcon,
  Activity02Icon,
  AiScanIcon,
  FileKeyIcon,
  CloudServerIcon,
  Certificate01Icon,
  Compass01Icon,
  LaptopCheckIcon,
  AlertDiamondIcon,
  PuzzleIcon,
  DashboardBrowsingIcon,
  SquareLock02Icon,
  ApiIcon,
  WorkflowCircle02Icon,
  Layers01Icon,
  Database02Icon,
  FingerPrintScanIcon,
  ShieldKeyIcon,
  CubeIcon,
  AiBookIcon,
  GroupLayersIcon,
};

export default function IconBadge({ name, size = 22, className = "" }) {
  const iconData = ICON_MAP[name] || ShieldKeyIcon;
  return (
    <HugeiconsIcon
      icon={iconData}
      size={size}
      strokeWidth={1.35}
      className={className}
    />
  );
}
